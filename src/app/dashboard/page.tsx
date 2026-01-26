import { ArrowUpRight, ArrowDownLeft, Plus } from 'lucide-react';

export default function DashboardPage() {
	return (
		<div className='space-y-8'>
			{/* Balance Card */}
			<div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
				<div className='lg:col-span-2 p-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl text-white shadow-xl shadow-blue-200 relative overflow-hidden'>
					<div className='relative z-10'>
						<p className='text-blue-100 font-medium'>Total Balance</p>
						<h2 className='text-5xl font-bold mt-2'>$24,560.00</h2>
						<div className='flex gap-4 mt-8'>
							<button className='bg-white text-blue-700 px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-50 transition'>
								<Plus size={18} /> Add Money
							</button>
							<button className='bg-blue-500/30 text-white border border-white/20 px-6 py-2 rounded-xl font-bold hover:bg-blue-500/50 transition'>
								Transfer
							</button>
						</div>
					</div>
					<div className='absolute top-0 right-0 p-8 opacity-20'>
						<div className='w-32 h-32 border-4 border-white rounded-full -mr-16 -mt-16' />
					</div>
				</div>

				<div className='bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between'>
					<p className='text-slate-500 font-medium'>Quick Statistics</p>
					<div className='space-y-4'>
						<div className='flex justify-between items-center text-green-600 font-bold'>
							<span>Income</span>
							<span className='flex items-center gap-1'>
								+$4,200 <ArrowDownLeft size={16} />
							</span>
						</div>
						<div className='flex justify-between items-center text-red-600 font-bold'>
							<span>Expenses</span>
							<span className='flex items-center gap-1'>
								-$1,840 <ArrowUpRight size={16} />
							</span>
						</div>
					</div>
					<button className='w-full py-2 bg-slate-50 text-slate-600 rounded-xl font-semibold border border-slate-200 mt-4'>
						View Reports
					</button>
				</div>
			</div>

			{/* Transaction History */}
			<div className='bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden'>
				<div className='p-6 border-b border-slate-100 flex justify-between items-center'>
					<h3 className='font-bold text-slate-800'>Recent Transactions</h3>
					<button className='text-blue-600 text-sm font-semibold hover:underline'>
						See All
					</button>
				</div>
				<div className='divide-y divide-slate-50'>
					<TransactionItem
						title='Electricity Bill'
						category='Utilities'
						amount='-120.00'
						date='Jan 24, 2026'
						type='debit'
					/>
					<TransactionItem
						title='Salary Deposit'
						category='Income'
						amount='+5,000.00'
						date='Jan 20, 2026'
						type='credit'
					/>
					<TransactionItem
						title='Amazon Purchase'
						category='Shopping'
						amount='-45.90'
						date='Jan 18, 2026'
						type='debit'
					/>
				</div>
			</div>
		</div>
	);
}

function TransactionItem({ title, category, amount, date, type }: any) {
	return (
		<div className='flex items-center justify-between p-6 hover:bg-slate-50 transition cursor-pointer'>
			<div className='flex items-center gap-4'>
				<div
					className={`w-12 h-12 rounded-2xl flex items-center justify-center ${type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
					{type === 'credit' ? (
						<ArrowDownLeft size={24} />
					) : (
						<ArrowUpRight size={24} />
					)}
				</div>
				<div>
					<p className='font-bold text-slate-800'>{title}</p>
					<p className='text-sm text-slate-400'>
						{category} • {date}
					</p>
				</div>
			</div>
			<span
				className={`font-bold text-lg ${type === 'credit' ? 'text-green-600' : 'text-slate-800'}`}>
				{amount}
			</span>
		</div>
	);
}
