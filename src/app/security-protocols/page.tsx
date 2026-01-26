import {
	ShieldCheck,
	Lock,
	EyeOff,
	Cpu,
	Globe,
	Zap,
	ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';

export default function SecurityProtocols() {
	return (
		<div className='min-h-screen bg-white font-sans selection:bg-blue-100'>
			{/* Simple Navigation */}
			<nav className='p-6 md:px-16 border-b border-slate-50 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-50'>
				<Link
					href='/'
					className='flex items-center gap-2 text-blue-700 font-bold text-xl'>
					<ShieldCheck /> SecureBank
				</Link>
				<Link
					href='/'
					className='text-sm font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1'>
					<ArrowLeft size={16} /> Back to Home
				</Link>
			</nav>

			{/* Hero Section */}
			<header className='py-20 px-6 text-center bg-slate-50'>
				<div className='max-w-3xl mx-auto space-y-4'>
					<h1 className='text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight'>
						Bank-grade security, <br />
						built for the modern web.
					</h1>
					<p className='text-lg text-slate-600 leading-relaxed'>
						We employ a multi-layered defense strategy to ensure your data and
						funds remain inaccessible to unauthorized parties.
					</p>
				</div>
			</header>

			{/* Main Protocol Content */}
			<main className='max-w-4xl mx-auto py-20 px-6'>
				<div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
					<ProtocolSection
						icon={<Lock className='text-blue-600' />}
						title='End-to-End Encryption'
						description='All data transmitted between your browser and our microservices is encrypted using TLS 1.3. We use AES-256 at rest to protect your sensitive PII (Personally Identifiable Information).'
					/>

					<ProtocolSection
						icon={<EyeOff className='text-purple-600' />}
						title='Zero-Knowledge Architecture'
						description='We store only salted and peppered Argon2 hashes of your passwords. Our employees cannot access your original password, and your private keys never leave our secure hardware modules (HSM).'
					/>

					<ProtocolSection
						icon={<Cpu className='text-green-600' />}
						title='Adaptive Fraud Detection'
						description='Our AI-powered fraud engine monitors every transaction in real-time. It uses behavioral biometrics and IP geolocation to flag anomalies before funds leave your account.'
					/>

					<ProtocolSection
						icon={<Globe className='text-orange-600' />}
						title='Distributed Reliability'
						description='By utilizing a microservices architecture across multiple cloud availability zones, we ensure 99.99% uptime and data redundancy. Your money is never tied to a single point of failure.'
					/>
				</div>

				{/* Technical Specification Table */}
				<div className='mt-24'>
					<h3 className='text-2xl font-bold text-slate-900 mb-8 text-center'>
						Standard Compliance
					</h3>
					<div className='overflow-hidden border border-slate-200 rounded-3xl shadow-sm'>
						<table className='w-full text-left text-sm'>
							<thead className='bg-slate-50 border-b border-slate-200'>
								<tr>
									<th className='px-6 py-4 font-bold text-slate-700'>
										Protocol
									</th>
									<th className='px-6 py-4 font-bold text-slate-700'>
										Standard
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-slate-100'>
								<TableRow
									label='Transport Layer'
									value='TLS 1.3 / Perfect Forward Secrecy'
								/>
								<TableRow
									label='Password Hashing'
									value='Argon2id (OWASP Recommended)'
								/>
								<TableRow
									label='Database Encryption'
									value='AES-256-GCM'
								/>
								<TableRow
									label='Auth Mechanism'
									value='OpenID Connect / OAuth 2.0'
								/>
							</tbody>
						</table>
					</div>
				</div>
			</main>

			{/* CTA Footer */}
			<section className='bg-blue-700 py-20 px-6 text-center text-white'>
				<div className='max-w-2xl mx-auto space-y-8'>
					<h2 className='text-3xl font-bold'>Ready to bank with confidence?</h2>
					<div className='flex justify-center gap-4'>
						<Link
							href='/register'
							className='bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors'>
							Open An Account
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
}

function ProtocolSection({ icon, title, description }: any) {
	return (
		<div className='space-y-4'>
			<div className='w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center'>
				{icon}
			</div>
			<h4 className='text-xl font-bold text-slate-800'>{title}</h4>
			<p className='text-slate-600 leading-relaxed text-sm'>{description}</p>
		</div>
	);
}

function TableRow({ label, value }: { label: string; value: string }) {
	return (
		<tr>
			<td className='px-6 py-4 font-medium text-slate-600'>{label}</td>
			<td className='px-6 py-4 font-mono text-blue-600'>{value}</td>
		</tr>
	);
}
