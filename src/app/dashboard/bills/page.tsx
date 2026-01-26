'use client';

import React, { useState } from 'react';
import {
	Zap,
	Droplets,
	Wifi,
	Tv,
	Phone,
	ShieldCheck,
	ArrowRight,
	Loader2,
} from 'lucide-react';

const PROVIDERS = [
	{
		id: 'elec',
		name: 'Electricity Board',
		icon: <Zap />,
		color: 'bg-yellow-100 text-yellow-700',
	},
	{
		id: 'water',
		name: 'National Water',
		icon: <Droplets />,
		color: 'bg-blue-100 text-blue-700',
	},
	{
		id: 'isp',
		name: 'Fiber Internet',
		icon: <Wifi />,
		color: 'bg-purple-100 text-purple-700',
	},
	{
		id: 'cable',
		name: 'Cable TV',
		icon: <Tv />,
		color: 'bg-red-100 text-red-700',
	},
	{
		id: 'mobile',
		name: 'Mobile Postpaid',
		icon: <Phone />,
		color: 'bg-green-100 text-green-700',
	},
];

export default function BillPayments() {
	const [selectedProvider, setSelectedProvider] = useState<any>(null);
	const [isProcessing, setIsProcessing] = useState(false);
	const [status, setStatus] = useState<'idle' | 'success'>('idle');

	const handlePayment = (e: React.FormEvent) => {
		e.preventDefault();
		setIsProcessing(true);
		// Logic: POST to Transaction Service
		setTimeout(() => {
			setIsProcessing(false);
			setStatus('success');
		}, 2000);
	};

	if (status === 'success') {
		return (
			<div className='max-w-md mx-auto text-center p-12 bg-white rounded-3xl border shadow-sm'>
				<div className='w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6'>
					<ShieldCheck size={48} />
				</div>
				<h2 className='text-2xl font-bold'>Payment Successful</h2>
				<p className='text-slate-500 mt-2'>
					Your bill for {selectedProvider.name} has been settled.
				</p>
				<button
					onClick={() => {
						setStatus('idle');
						setSelectedProvider(null);
					}}
					className='w-full mt-8 py-3 bg-blue-600 text-white rounded-xl font-bold'>
					Pay Another Bill
				</button>
			</div>
		);
	}

	return (
		<div className='space-y-8'>
			<div>
				<h2 className='text-2xl font-bold text-slate-800'>Bill Payments</h2>
				<p className='text-slate-500'>
					Select a service provider to settle your monthly dues.
				</p>
			</div>

			<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4'>
				{PROVIDERS.map((provider) => (
					<button
						key={provider.id}
						onClick={() => setSelectedProvider(provider)}
						className={`p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 hover:shadow-md ${
							selectedProvider?.id === provider.id
								? 'border-blue-600 bg-blue-50 shadow-inner'
								: 'border-slate-100 bg-white'
						}`}>
						<div className={`p-4 rounded-xl ${provider.color}`}>
							{provider.icon}
						</div>
						<span className='font-semibold text-sm text-slate-700'>
							{provider.name}
						</span>
					</button>
				))}
			</div>

			{selectedProvider && (
				<div className='max-w-xl bg-white p-8 rounded-3xl border border-slate-200 shadow-sm animate-in slide-in-from-top-4'>
					<form
						onSubmit={handlePayment}
						className='space-y-6'>
						<div className='flex items-center gap-4 p-4 bg-slate-50 rounded-2xl'>
							<div className={`p-3 rounded-lg ${selectedProvider.color}`}>
								{selectedProvider.icon}
							</div>
							<div>
								<p className='text-xs text-slate-500 uppercase font-bold tracking-wider'>
									Paying To
								</p>
								<p className='font-bold text-slate-800'>
									{selectedProvider.name}
								</p>
							</div>
						</div>

						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<div className='space-y-2'>
								<label className='text-sm font-medium text-slate-700'>
									Account Number / Reference
								</label>
								<input
									required
									type='text'
									className='w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-100'
									placeholder='e.g. 1029384'
								/>
							</div>
							<div className='space-y-2'>
								<label className='text-sm font-medium text-slate-700'>
									Amount to Pay ($)
								</label>
								<input
									required
									type='number'
									className='w-full p-3 border rounded-xl font-mono text-lg outline-none focus:ring-2 focus:ring-blue-100'
									placeholder='0.00'
								/>
							</div>
						</div>

						<button
							disabled={isProcessing}
							type='submit'
							className='w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2'>
							{isProcessing ? (
								<Loader2 className='animate-spin' />
							) : (
								<>
									Pay Bill Now <ArrowRight size={18} />
								</>
							)}
						</button>
					</form>
				</div>
			)}
		</div>
	);
}
