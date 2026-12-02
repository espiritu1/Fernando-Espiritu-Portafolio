import { useEffect, useRef } from 'react';

/**
 * Thin gradient bar fixed to the very top of the viewport that fills
 * according to how far the user has scrolled through the page.
 *
 * Updates the DOM transform directly (inside requestAnimationFrame)
 * instead of using React state, so scrolling never re-renders the app.
 */
export const ScrollProgress = () => {
	const barRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const bar = barRef.current;
		if (!bar) return;

		let frame = 0;

		const update = () => {
			frame = 0;
			const scrollTop = window.scrollY;
			const scrollable =
				document.documentElement.scrollHeight - window.innerHeight;
			const progress = scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0;

			bar.style.transform = `scaleX(${progress})`;
		};

		const onScroll = () => {
			if (frame) return;
			frame = window.requestAnimationFrame(update);
		};

		update();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			if (frame) window.cancelAnimationFrame(frame);
		};
	}, []);

	return (
		<div
			ref={barRef}
			aria-hidden="true"
			className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left will-change-transform bg-linear-to-r from-violet-500 via-fuchsia-500 to-amber-400"
			style={{ transform: 'scaleX(0)' }}
		/>
	);
};
