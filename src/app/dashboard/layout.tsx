import { Home, Send, FileText, Settings, LogOut, Bell } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className='flex min-h-screen bg-slate-50'>
			{/* Sidebar */}
			<aside className='w-64 bg-white border-r border-slate-200 hidden md:flex flex-col'>
				<div className='p-6 text-blue-700 font-bold text-xl flex items-center gap-2'>
					<div className='w-8 h-8 bg-blue-700 rounded-lg' /> SecureBank
				</div>
				<nav className='flex-1 px-4 space-y-2'>
					<SidebarItem
						icon={<Home size={20} />}
						label='Overview'
						href='/dashboard'
						active
					/>
					<SidebarItem
						icon={<Send size={20} />}
						label='Transfer'
						href='/dashboard/transfer'
					/>
					<SidebarItem
						icon={<FileText size={20} />}
						label='Bill Payments'
						href='/dashboard/bills'
					/>
					<SidebarItem
						icon={<Settings size={20} />}
						label='Settings'
						href='/dashboard/settings'
					/>
				</nav>
				<div className='p-4 border-t'>
					<button className='flex items-center gap-3 text-slate-600 hover:text-red-600 transition p-2 w-full'>
						<LogOut size={20} /> <span className='font-medium'>Logout</span>
					</button>
				</div>
			</aside>

			{/* Main Content Area */}
			<main className='flex-1 flex flex-col'>
				<header className='h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8'>
					<h1 className='font-semibold text-slate-800 text-lg'>Dashboard</h1>
					<div className='flex items-center gap-4'>
						<button className='p-2 text-slate-400 hover:text-blue-600 transition'>
							<Bell size={20} />
						</button>
						<div className='w-8 h-8 rounded-full bg-slate-200 border border-slate-300' />
					</div>
				</header>
				<div className='p-8'>{children}</div>
			</main>
		</div>
	);
}

function SidebarItem({ icon, label, href, active = false }: any) {
	return (
		<Link
			href={href}
			className={`flex items-center gap-3 p-3 rounded-lg transition ${active ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}>
			{icon} {label}
		</Link>
	);
}
