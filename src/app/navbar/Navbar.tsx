import Link from 'next/link';

export default function Navbar() {
	return (
		<nav className='flex gap-4'>
			<Link
				href='/dashboard'
				className='hover:text-blue-600'>
				Dashboard
			</Link>
			<Link
				href='/login'
				className='px-4 py-2 bg-blue-600 text-white rounded'>
				Login
			</Link>
		</nav>
	);
}
