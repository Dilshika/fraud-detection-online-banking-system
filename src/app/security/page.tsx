'use client';

import React, { useState } from 'react';
import {
	ShieldCheck,
	Smartphone,
	Key,
	Monitor,
	ChevronRight,
	AlertTriangle,
	ShieldAlert,
} from 'lucide-react';

export default function SecurityPage() {
	const [isMfaEnabled, setIsMfaEnabled] = useState(true);

	return (
		// Outer wrapper for vertical centering within the dashboard view
		<div className='flex flex-col items-center justify-start min-h-screen py-8 px-4'>
			{/* Centered Container */}
			<div className='w-full max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500'>
				{/* Header Section */}
				<div className='text-center space-y-2'>
					<div className='inline-flex p-3 bg-blue-50 rounded-2xl text-blue-600 mb-2'>
						<ShieldAlert size={32} />
					</div>
					<h2 className='text-3xl font-extrabold text-slate-900 tracking-tight'>
						Security Center
					</h2>
					<p className='text-slate-500 max-w-md mx-auto'>
						Manage your account&apos;s digital vault. Monitor active sessions
						and control access methods.
					</p>
				</div>

				{/* 1. Authentication Card */}
				<div className='bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm transition-shadow hover:shadow-md'>
					<div className='p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30'>
						<div className='flex items-center gap-3'>
							<ShieldCheck
								className='text-blue-600'
								size={22}
							/>
							<h3 className='font-bold text-slate-800'>Identity Protection</h3>
						</div>
						<span className='text-[10px] font-black uppercase tracking-widest text-green-600 bg-green-100 px-2 py-1 rounded-full'>
							Level: High
						</span>
					</div>

					<div className='divide-y divide-slate-100'>
						<SecurityAction
							icon={<Smartphone className='text-blue-500' />}
							title='Two-Factor Authentication'
							desc='Requires a code from your mobile device to sign in.'
							action={
								<button
									onClick={() => setIsMfaEnabled(!isMfaEnabled)}
									className={`w-12 h-6 rounded-full transition-all relative ${isMfaEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}>
									<div
										className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${isMfaEnabled ? 'left-7' : 'left-1'}`}
									/>
								</button>
							}
						/>
						<SecurityAction
							icon={<Key className='text-orange-500' />}
							title='Master Password'
							desc='Last updated 3 months ago. We recommend updating every 6 months.'
							action={<ChevronRight className='text-slate-300' />}
						/>
					</div>
				</div>

				{/* 2. Sessions Card */}
				<div className='bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm'>
					<div className='p-6 border-b border-slate-100 flex items-center gap-3 bg-slate-50/30'>
						<Monitor
							className='text-slate-800'
							size={22}
						/>
						<h3 className='font-bold text-slate-800'>
							Where you&apos;re logged in
						</h3>
					</div>
					<div className='p-6 space-y-6'>
						<SessionItem
							device='Windows PC • Chrome'
							location='Colombo, LK'
							status='Current Session'
							isCurrent
						/>
						<SessionItem
							device='Mobile App • iOS'
							location='Kandy, LK'
							status='Active 45 mins ago'
						/>
						<button className='w-full py-3 text-sm font-bold text-red-600 bg-red-50 rounded-xl hover:bg-red-100 transition-colors'>
							Sign out from all other devices
						</button>
					</div>
				</div>

				{/* 3. Global Security Warning */}
				<div className='bg-amber-50 border border-amber-100 rounded-2xl p-5 flex gap-4'>
					<AlertTriangle
						className='text-amber-600 shrink-0'
						size={24}
					/>
					<p className='text-sm text-amber-900 leading-relaxed'>
						<strong>Security Alert:</strong> SecureBank will never contact you
						via SMS to ask for your PIN. Report suspicious links to our 24/7
						fraud hotline.
					</p>
				</div>
			</div>
		</div>
	);
}

// Sub-components remain similar but with refined styling
function SecurityAction({ icon, title, desc, action }: any) {
	return (
		<div className='p-6 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer group'>
			<div className='flex items-center gap-4'>
				<div className='w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform'>
					{icon}
				</div>
				<div>
					<p className='font-bold text-slate-800 text-sm leading-none mb-1'>
						{title}
					</p>
					<p className='text-xs text-slate-500 max-w-[240px] leading-normal'>
						{desc}
					</p>
				</div>
			</div>
			<div className='ml-4'>{action}</div>
		</div>
	);
}

function SessionItem({ device, location, status, isCurrent = false }: any) {
	return (
		<div className='flex items-center justify-between'>
			<div className='flex items-center gap-4'>
				<div
					className={`w-10 h-10 rounded-full flex items-center justify-center border ${isCurrent ? 'bg-blue-50 border-blue-100 text-blue-600' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
					<Monitor size={18} />
				</div>
				<div>
					<p className='text-sm font-bold text-slate-800'>{device}</p>
					<p className='text-xs text-slate-500 font-medium'>
						{location} • {status}
					</p>
				</div>
			</div>
			{!isCurrent && (
				<button className='text-xs font-bold text-slate-400 hover:text-red-600 transition-colors underline underline-offset-4'>
					Logout
				</button>
			)}
		</div>
	);
}
