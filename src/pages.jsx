import React, { useEffect, useState } from 'react';
import App from './App';
import SignUp from './SignUp';

const pages = [
	{ path: '#/', label: 'Home', element: <App /> },
	{ path: '#/signup', label: 'Sign Up', element: <SignUp /> },
];

export function Navigation() {
	return (
		<nav>
			<ul className="nav">
				{pages.map((p) => (
					<li key={p.path} className="nav-item">
						<a href={p.path} className="nav-link text-white">{p.label}</a>
					</li>
				))}
			</ul>
		</nav>
	);
}

export function SiteRoutes() {
	const [route, setRoute] = useState(window.location.hash || '#/');

	useEffect(() => {
		const onHash = () => setRoute(window.location.hash || '#/');
		window.addEventListener('hashchange', onHash);
		return () => window.removeEventListener('hashchange', onHash);
	}, []);

	const page = pages.find((p) => p.path === route) || pages[0];
	return page.element;
}

export default pages;

