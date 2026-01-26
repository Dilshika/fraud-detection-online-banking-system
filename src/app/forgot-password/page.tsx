'use client';

import React, { useState } from 'react';
import {
	Mail,
	ArrowLeft,
	CheckCircle2,
	Loader2,
	ShieldQuestion,
} from 'lucide-react';
import Link from 'next/link';

export default function ForgotPassword() {
	const [email, setEmail] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [isSent, setIsSent] = useState(false);

	const handleResetRequest = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);

		// Logic: POST to Auth Service /auth/forgot-password
		console.log('Requesting reset for:', email);

		setTimeout(() => {
			setIsLoading(false);
			setIsSent(true);
		}, 1500);
	};

	return (
		<div className='min-h-screen flex items-center justify-center bg-slate-50 p-4'>
			<div className='max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-200 p-8 md:p-12'>
				{!isSent ? (
					<div className='animate-in fade-in slide-in-from-bottom-4'>
						<div className='w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6'>
							<ShieldQuestion size={32} />
						</div>

						<h1 className='text-2xl font-bold text-slate-800'>
							Forgot password?
						</h1>
						<p className='text-slate-500 mt-2 mb-8'>
							No worries, we&apos;ll send you reset instructions. For security,
							these links expire in 15 minutes.
						</p>

						<form
							onSubmit={handleResetRequest}
							className='space-y-6'>
							<div>
								<label className='block text-sm font-medium text-slate-700 mb-2'>
									Email Address
								</label>
								<div className='relative'>
									<Mail
										className='absolute left-3 top-3 text-slate-400'
										size={18}
									/>
									<input
										required
										type='email'
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										className='w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none transition'
										placeholder='name@example.com'
									/>
								</div>
							</div>

							<button
								disabled={isLoading || !email}
								type='submit'
								className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2'>
								{isLoading ? (
									<Loader2 className='animate-spin' />
								) : (
									'Send Reset Link'
								)}
							</button>
						</form>
					</div>
				) : (
					<div className='text-center animate-in zoom-in-95'>
						<div className='w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6'>
							<CheckCircle2 size={40} />
						</div>
						<h1 className='text-2xl font-bold text-slate-800'>
							Check your email
						</h1>
						<p className='text-slate-500 mt-3'>
							We&apos;ve sent a password reset link to <br />
							<span className='font-semibold text-slate-800'>{email}</span>
						</p>
						<div className='mt-8 p-4 bg-blue-50 rounded-xl text-sm text-blue-700'>
							Didn&apos;t receive the email? Check your spam folder or try
							another email address.
						</div>
					</div>
				)}

				<div className='mt-8 pt-6 border-t border-slate-100 text-center'>
					<Link
						href='/login'
						className='inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition'>
						<ArrowLeft size={16} /> Back to Login
					</Link>
				</div>
			</div>
		</div>
	);
}
