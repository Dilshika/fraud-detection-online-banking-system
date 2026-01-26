'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
	User,
	Mail,
	CreditCard,
	MapPin,
	ArrowRight,
	Loader2,
} from 'lucide-react';
import Link from 'next/link';

// 1. Validation Schema based on your SQL Schema
const RegisterSchema = z.object({
	user_name: z.string().min(3, 'Full name is required'),
	email: z.string().email('Invalid email address'),
	national_id_card: z.string().min(10, 'Valid NIC is required'),
	password: z.string().min(8, 'Password must be at least 8 characters'),
	// Address fields
	house_number: z.string().min(1, 'Required'),
	street1: z.string().min(1, 'Required'),
	city: z.string().min(1, 'Required'),
	country: z.string().min(1, 'Required'),
	postal_code: z.string().min(4, 'Required'),
});

type RegisterValues = z.infer<typeof RegisterSchema>;

export default function RegisterPage() {
	const [isLoading, setIsLoading] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<RegisterValues>({
		resolver: zodResolver(RegisterSchema),
	});

	const onSubmit = async (data: RegisterValues) => {
		setIsLoading(true);
		// Here you would call your Master-Data Service API
		console.log('Registering user...', data);
		setTimeout(() => setIsLoading(false), 2000);
	};

	return (
		<div className='min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8'>
			<div className='max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden'>
				<div className='bg-blue-700 p-8 text-white'>
					<h2 className='text-3xl font-bold'>Open Your Account</h2>
					<p className='text-blue-100 mt-2'>
						Join SecureBank and start managing your wealth today.
					</p>
				</div>

				<form
					onSubmit={handleSubmit(onSubmit)}
					className='p-8 space-y-8'>
					{/* Section 1: Personal Details */}
					<div>
						<h3 className='text-lg font-semibold text-slate-800 flex items-center gap-2 mb-4'>
							<User
								size={20}
								className='text-blue-600'
							/>{' '}
							Personal Information
						</h3>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<div className='space-y-1'>
								<label className='text-sm font-medium'>Full Name</label>
								<input
									{...register('user_name')}
									className='w-full p-2 border rounded-md'
									placeholder='Dilshika Bandara'
								/>
								{errors.user_name && (
									<p className='text-red-500 text-xs'>
										{errors.user_name.message}
									</p>
								)}
							</div>
							<div className='space-y-1'>
								<label className='text-sm font-medium'>Email Address</label>
								<input
									{...register('email')}
									className='w-full p-2 border rounded-md'
									placeholder='techwithdil@example.com'
								/>
								{errors.email && (
									<p className='text-red-500 text-xs'>{errors.email.message}</p>
								)}
							</div>
							<div className='space-y-1'>
								<label className='text-sm font-medium'>NIC Number</label>
								<input
									{...register('national_id_card')}
									className='w-full p-2 border rounded-md'
									placeholder='96xxxxxxxV'
								/>
								{errors.national_id_card && (
									<p className='text-red-500 text-xs'>
										{errors.national_id_card.message}
									</p>
								)}
							</div>
							<div className='space-y-1'>
								<label className='text-sm font-medium'>Password</label>
								<input
									type='password'
									{...register('password')}
									className='w-full p-2 border rounded-md'
									placeholder='••••••••'
								/>
								{errors.password && (
									<p className='text-red-500 text-xs'>
										{errors.password.message}
									</p>
								)}
							</div>
						</div>
					</div>

					<hr className='border-slate-100' />

					{/* Section 2: Address Details */}
					<div>
						<h3 className='text-lg font-semibold text-slate-800 flex items-center gap-2 mb-4'>
							<MapPin
								size={20}
								className='text-blue-600'
							/>{' '}
							Residential Address
						</h3>
						<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
							<div className='space-y-1'>
								<label className='text-sm font-medium'>House No.</label>
								<input
									{...register('house_number')}
									className='w-full p-2 border rounded-md'
								/>
							</div>
							<div className='md:col-span-2 space-y-1'>
								<label className='text-sm font-medium'>Street</label>
								<input
									{...register('street1')}
									className='w-full p-2 border rounded-md'
								/>
							</div>
							<div className='space-y-1'>
								<label className='text-sm font-medium'>City</label>
								<input
									{...register('city')}
									className='w-full p-2 border rounded-md'
								/>
							</div>
							<div className='space-y-1'>
								<label className='text-sm font-medium'>Country</label>
								<input
									{...register('country')}
									className='w-full p-2 border rounded-md'
								/>
							</div>
							<div className='space-y-1'>
								<label className='text-sm font-medium'>Postal Code</label>
								<input
									{...register('postal_code')}
									className='w-full p-2 border rounded-md'
								/>
							</div>
						</div>
					</div>

					<button
						disabled={isLoading}
						type='submit'
						className='w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2'>
						{isLoading ? (
							<Loader2 className='animate-spin' />
						) : (
							<>
								Complete Registration <ArrowRight size={18} />
							</>
						)}
					</button>
				</form>

				<div className='p-6 bg-slate-50 text-center border-t'>
					<p className='text-sm text-slate-600'>
						Already have an account?{' '}
						<Link
							href='/login'
							className='text-blue-700 font-bold'>
							Sign In
						</Link>
					</p>
				</div>
			</div>
		</div>
	);
}
