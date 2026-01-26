'use client';

import React, { useState } from 'react';
import {
	Search,
	Send,
	CheckCircle2,
	AlertCircle,
	ArrowRight,
	User,
} from 'lucide-react';

export default function TransferPage() {
	const [step, setStep] = useState(1);
	const [recipient, setRecipient] = useState({ name: '', account: '' });
	const [amount, setAmount] = useState('');

	const handleNext = () => setStep(2);
	const handleConfirm = () => {
		// Logic to hit your Transaction Service API goes here
		setStep(3);
	};

	return (
		<div className='max-w-2xl mx-auto space-y-6'>
			<div className='flex justify-between items-center mb-8'>
				{[1, 2, 3].map((s) => (
					<div
						key={s}
						className='flex items-center gap-2'>
						<div
							className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= s ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
							{s}
						</div>
						<span
							className={`text-sm font-medium ${step >= s ? 'text-blue-700' : 'text-slate-400'}`}>
							{s === 1 ? 'Details' : s === 2 ? 'Review' : 'Done'}
						</span>
						{s < 3 && <div className='w-12 h-[2px] bg-slate-200 mx-2' />}
					</div>
				))}
			</div>

			{step === 1 && (
				<div className='bg-white p-8 rounded-3xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-4'>
					<h2 className='text-xl font-bold mb-6'>Transfer Funds</h2>
					<div className='space-y-6'>
						<div>
							<label className='block text-sm font-medium text-slate-700 mb-2'>
								Recipient Account Number
							</label>
							<div className='relative'>
								<Search
									className='absolute left-3 top-3 text-slate-400'
									size={18}
								/>
								<input
									type='text'
									value={recipient.account}
									onChange={(e) =>
										setRecipient({ ...recipient, account: e.target.value })
									}
									className='w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none'
									placeholder='Enter 10-digit account no.'
								/>
							</div>
						</div>
						<div>
							<label className='block text-sm font-medium text-slate-700 mb-2'>
								Amount (USD)
							</label>
							<input
								type='number'
								value={amount}
								onChange={(e) => setAmount(e.target.value)}
								className='w-full px-4 py-3 border border-slate-200 rounded-xl text-2xl font-mono focus:ring-2 focus:ring-blue-100 outline-none'
								placeholder='0.00'
							/>
						</div>
						<button
							onClick={handleNext}
							disabled={!amount || !recipient.account}
							className='w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold transition flex items-center justify-center gap-2 disabled:opacity-50'>
							Continue <ArrowRight size={18} />
						</button>
					</div>
				</div>
			)}

			{step === 2 && (
				<div className='bg-white p-8 rounded-3xl border border-slate-200 shadow-sm animate-in fade-in zoom-in-95'>
					<h2 className='text-xl font-bold mb-6'>Review Transfer</h2>
					<div className='bg-slate-50 p-6 rounded-2xl space-y-4 mb-8'>
						<div className='flex justify-between border-b border-slate-200 pb-3'>
							<span className='text-slate-500'>From</span>
							<span className='font-semibold text-slate-800'>
								My Savings (..4921)
							</span>
						</div>
						<div className='flex justify-between border-b border-slate-200 pb-3'>
							<span className='text-slate-500'>To</span>
							<div className='text-right'>
								<p className='font-semibold text-slate-800'>Dilshika Bandara</p>
								<p className='text-xs text-slate-400'>{recipient.account}</p>
							</div>
						</div>
						<div className='flex justify-between pt-2'>
							<span className='text-slate-500 text-lg font-medium'>
								Total Amount
							</span>
							<span className='text-2xl font-bold text-blue-700'>
								${amount}
							</span>
						</div>
					</div>
					<div className='flex gap-4'>
						<button
							onClick={() => setStep(1)}
							className='flex-1 py-4 font-bold text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50'>
							Back
						</button>
						<button
							onClick={handleConfirm}
							className='flex-1 py-4 font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200'>
							Confirm & Send
						</button>
					</div>
				</div>
			)}

			{step === 3 && (
				<div className='bg-white p-12 rounded-3xl border border-slate-200 shadow-sm text-center animate-in zoom-in-90'>
					<div className='w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6'>
						<CheckCircle2 size={48} />
					</div>
					<h2 className='text-2xl font-bold text-slate-800'>
						Transfer Successful!
					</h2>
					<p className='text-slate-500 mt-2'>
						The amount has been deducted from your account and sent to the
						recipient.
					</p>
					<div className='mt-8 p-4 border border-dashed border-slate-200 rounded-xl inline-block text-sm font-mono text-slate-400'>
						Ref: TXN-829104820-Z
					</div>
					<button
						onClick={() => (window.location.href = '/dashboard')}
						className='w-full mt-8 py-4 font-bold text-blue-700 bg-blue-50 rounded-xl hover:bg-blue-100'>
						Back to Home
					</button>
				</div>
			)}
		</div>
	);
}
