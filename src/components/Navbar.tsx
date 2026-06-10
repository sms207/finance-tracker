import { NavLink } from 'react-router-dom'
import { LayoutDashboard, List, PiggyBank } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/transactions', label: 'Transactions', icon: List },
    { to: '/budget', label: 'Budget', icon: PiggyBank },
]

export default function Navbar() {
    return (
        <nav className="bg-white border-b shadow-sm sticky top-0 z-10">
            <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">

                <span className="font-bold text-lg text-indigo-600 tracking-tight">
                    💰 FinanceTracker
                </span>

                <div className="flex gap-1">
                    {links.map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                cn(
                                    'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                                    isActive
                                        ? 'bg-indigo-50 text-indigo-600'
                                        : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
                                )
                            }
                        >
                            <Icon size={15} />
                            {label}
                        </NavLink>
                    ))}
                </div>

            </div>
        </nav>
    )
}