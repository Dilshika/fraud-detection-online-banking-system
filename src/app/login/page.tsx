'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Mail, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { LoginFormValues, LoginSchema } from '../schema';

export default function LoginPage() {
	const [showPassword, setShowPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<LoginFormValues>({
		resolver: zodResolver(LoginSchema),
	});

	const onSubmit = async (data: LoginFormValues) => {
		setIsLoading(true);
		// Simulate API Call to Auth Service
		console.log('Authenticating...', data);
		setTimeout(() => setIsLoading(false), 2000);
	};

	return (
		<div className='min-h-screen flex items-center justify-center bg-slate-50 p-4'>
			<div className='max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row'>
				{/* Left Side: Branding/Security Info */}
				<div className='hidden md:flex md:w-1/2 bg-blue-700 p-12 text-white flex-col justify-between'>
					<div>
						<div className='flex items-center gap-2 text-2xl font-bold mb-8'>
							<ShieldCheck size={32} />
							<span>SecureBank</span>
						</div>
						<h2 className='text-3xl font-semibold leading-tight'>
							Your security is our <br /> top priority.
						</h2>
						<p className='mt-4 text-blue-100'>
							We use multi-factor authentication and 256-bit encryption to keep
							your assets safe.
						</p>
					</div>
					<div className='text-sm text-blue-200'>
						© 2026 SecureBank International. Member FDIC.
					</div>
				</div>

				{/* Right Side: Login Form */}
				<div className='w-full md:w-1/2 p-8 md:p-12'>
					<div className='mb-8'>
						<h1 className='text-2xl font-bold text-slate-800'>Welcome Back</h1>
						<p className='text-slate-500'>
							Please enter your details to sign in.
						</p>
					</div>

					<form
						onSubmit={handleSubmit(onSubmit)}
						className='space-y-6'>
						{/* Email Field */}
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
									{...register('email')}
									type='email'
									className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition
                    ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'}`}
									placeholder='name@company.com'
								/>
							</div>
							{errors.email && (
								<p className='text-red-500 text-xs mt-1'>
									{errors.email.message}
								</p>
							)}
						</div>

						{/* Password Field */}
						<div>
							<div className='flex justify-between mb-2'>
								<label className='text-sm font-medium text-slate-700'>
									Password
								</label>
								<a
									href='/forgot-password'
									className='text-xs text-blue-600 hover:underline'>
									Forgot password?
								</a>
							</div>
							<div className='relative'>
								<Lock
									className='absolute left-3 top-3 text-slate-400'
									size={18}
								/>
								<input
									{...register('password')}
									type={showPassword ? 'text' : 'password'}
									className={`w-full pl-10 pr-12 py-2 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition
                    ${errors.password ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'}`}
									placeholder='••••••••'
								/>
								<button
									type='button'
									onClick={() => setShowPassword(!showPassword)}
									className='absolute right-3 top-3 text-slate-400 hover:text-slate-600'>
									{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
								</button>
							</div>
							{errors.password && (
								<p className='text-red-500 text-xs mt-1'>
									{errors.password.message}
								</p>
							)}
						</div>

						<button
							disabled={isLoading}
							type='submit'
							className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed'>
							{isLoading ? 'Verifying...' : 'Sign In'}
						</button>
					</form>

					<p className='mt-8 text-center text-sm text-slate-500'>
						Don&apos;t have an account?{' '}
						<a
							href='/register'
							className='text-blue-600 font-semibold hover:underline'>
							Apply now
						</a>
					</p>
				</div>
			</div>
		</div>
	);
}
