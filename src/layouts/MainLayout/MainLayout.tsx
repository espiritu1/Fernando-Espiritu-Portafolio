import type { ReactNode } from 'react';
import { Navbar } from '../Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from '../../components/ScrollProgress';

export const MainLayout = ({ children }: { children: ReactNode }) => {
	return (
		<>
			<ScrollProgress />
			<Navbar />
			<main>{children}</main>
			<Footer />
		</>
	);
};
