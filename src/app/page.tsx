import { ShieldCheck, ArrowRight, Landmark, Lock, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
	return (
		<div className='flex min-h-screen flex-col bg-white font-sans text-slate-900'>
			{/* 1. Simple Navigation Header */}
			<header className='flex items-center justify-between px-8 py-6 md:px-16'>
				<div className='flex items-center gap-2 text-xl font-bold text-blue-700'>
					<ShieldCheck size={28} />
					<span>SecureBank</span>
				</div>
				<div className='flex gap-4'>
					<Link
						href='/login'
						className='text-sm font-medium hover:text-blue-700'>
						Sign In
					</Link>
					<Link
						href='/register'
						className='rounded-full bg-blue-700 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800'>
						Open Account
					</Link>
				</div>
			</header>

			{/* 2. Hero Section */}
			<main className='flex flex-1 flex-col items-center justify-center px-6 text-center md:px-16 md:text-left lg:flex-row lg:gap-12'>
				<div className='max-w-2xl space-y-8'>
					<h1 className='text-5xl font-extrabold leading-tight tracking-tight md:text-6xl'>
						Banking made <span className='text-blue-700'>secure</span> and
						simple.
					</h1>
					<p className='text-lg leading-8 text-slate-600'>
						Manage your finances, transfer funds globally, and pay bills with
						industry-leading encryption and 24/7 fraud monitoring.
					</p>
					<div className='flex flex-col gap-4 sm:flex-row'>
						<Link
							href='/login'
							className='flex h-14 items-center justify-center gap-2 rounded-xl bg-slate-900 px-8 text-lg font-semibold text-white transition-all hover:bg-slate-800'>
							Get Started
							<ArrowRight size={20} />
						</Link>
						<Link
							href='/security-protocols'
							className='flex h-14 items-center justify-center rounded-xl border border-slate-200 px-8 text-lg font-semibold transition-colors hover:bg-slate-50'>
							View Security Protocols
						</Link>
					</div>
				</div>

				{/* 3. Feature Highlights (Visible on Desktop) */}
				<div className='mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-0'>
					<FeatureCard
						icon={<Lock className='text-blue-600' />}
						title='Multi-Factor Auth'
						desc='Biometric and 2MFA protection on every login.'
					/>
					<FeatureCard
						icon={<Zap className='text-blue-600' />}
						title='Instant Transfers'
						desc='Send money to anyone, anywhere, instantly.'
					/>
					<FeatureCard
						icon={<Landmark className='text-blue-600' />}
						title='Business Ready'
						desc='Multi-user access and corporate auditing.'
					/>
					<div className='rounded-2xl bg-blue-50 p-6'>
						<p className='text-sm font-bold text-blue-700 uppercase tracking-wider'>
							Trusted By
						</p>
						<p className='text-2xl font-semibold mt-2'>5M+ Users</p>
					</div>
				</div>
			</main>

			<footer className='py-8 text-center text-sm text-slate-500 border-t'>
				© 2026 SecureBank International. Licensed and Regulated.
			</footer>
		</div>
	);
}

function FeatureCard({
	icon,
	title,
	desc,
}: {
	icon: React.ReactNode;
	title: string;
	desc: string;
}) {
	return (
		<div className='rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md'>
			<div className='mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50'>
				{icon}
			</div>
			<h3 className='font-bold'>{title}</h3>
			<p className='text-sm text-slate-500'>{desc}</p>
		</div>
	);
}
