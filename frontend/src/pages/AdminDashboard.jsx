import { useState } from 'react';
import { FaBitcoin, FaUsers, FaBook, FaPlus, FaTrash, FaEdit, FaSignOutAlt, FaChartBar, FaLock } from 'react-icons/fa';

function AdminDashboard() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [activeTab, setActiveTab] = useState('dashboard');

    const handleLogin = (e) => {
        e.preventDefault();
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setEmail('');
        setPassword('');
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 p-10 hover-card">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-[var(--color-primary)]">
                            <FaLock size={24} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Admin Login</h2>
                        <p className="text-sm text-slate-500 mt-2">Enter your credentials to access the dashboard</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@cryptoedu.com"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors"
                            />
                        </div>
                        <button type="submit" className="w-full btn-primary py-3">
                            Sign In to Dashboard
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-slate-50 font-inter">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col transition-all duration-300">
                <div className="h-16 flex items-center px-6 border-b border-slate-800 shrink-0">
                    <FaBitcoin className="text-blue-500 text-2xl mr-2" />
                    <span className="font-poppins font-bold text-xl tracking-wide">CryptoEdu</span>
                </div>
                <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                    <button
                        className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                        onClick={() => setActiveTab('dashboard')}
                    >
                        <FaChartBar className="mr-3 text-lg" /> Dashboard
                    </button>
                    <button
                        className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeTab === 'courses' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                        onClick={() => setActiveTab('courses')}
                    >
                        <FaBook className="mr-3 text-lg" /> Courses
                    </button>
                    <button
                        className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeTab === 'users' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                        onClick={() => setActiveTab('users')}
                    >
                        <FaUsers className="mr-3 text-lg" /> Users
                    </button>
                </nav>
                <div className="p-4 border-t border-slate-800">
                    <button className="w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors" onClick={handleLogout}>
                        <FaSignOutAlt className="mr-3 text-lg" /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 shadow-sm z-10">
                    <h1 className="text-xl font-bold text-slate-900 capitalize font-poppins">{activeTab}</h1>
                    {activeTab === 'courses' && (
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
                            <FaPlus className="mr-2" /> Add Course
                        </button>
                    )}
                </header>

                <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
                    {activeTab === 'dashboard' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover-card flex items-center">
                                <div className="w-14 h-14 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center text-2xl mr-4 shrink-0"><FaBook /></div>
                                <div>
                                    <h3 className="text-3xl font-bold text-slate-900">12</h3>
                                    <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Total Courses</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover-card flex items-center">
                                <div className="w-14 h-14 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center text-2xl mr-4 shrink-0"><FaUsers /></div>
                                <div>
                                    <h3 className="text-3xl font-bold text-slate-900">1,234</h3>
                                    <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Total Users</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover-card flex items-center">
                                <div className="w-14 h-14 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center text-2xl mr-4 shrink-0"><FaChartBar /></div>
                                <div>
                                    <h3 className="text-3xl font-bold text-slate-900">8</h3>
                                    <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Published</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'courses' && (
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200">
                                        <th className="py-4 px-6 font-semibold text-sm text-slate-600 uppercase tracking-wider">Title</th>
                                        <th className="py-4 px-6 font-semibold text-sm text-slate-600 uppercase tracking-wider">Category</th>
                                        <th className="py-4 px-6 font-semibold text-sm text-slate-600 uppercase tracking-wider">Difficulty</th>
                                        <th className="py-4 px-6 font-semibold text-sm text-slate-600 uppercase tracking-wider">Status</th>
                                        <th className="py-4 px-6 font-semibold text-sm text-slate-600 uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="py-4 px-6 font-medium text-slate-900">Bitcoin Fundamentals</td>
                                        <td className="py-4 px-6 text-slate-600">Cryptocurrency</td>
                                        <td className="py-4 px-6"><span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold uppercase">Beginner</span></td>
                                        <td className="py-4 px-6"><span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-bold uppercase">Published</span></td>
                                        <td className="py-4 px-6 text-right">
                                            <button className="text-slate-400 hover:text-blue-600 transition-colors mr-3"><FaEdit /></button>
                                            <button className="text-slate-400 hover:text-red-600 transition-colors"><FaTrash /></button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="py-4 px-6 font-medium text-slate-900">Ethereum & Smart Contracts</td>
                                        <td className="py-4 px-6 text-slate-600">Blockchain</td>
                                        <td className="py-4 px-6"><span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full font-bold uppercase">Intermediate</span></td>
                                        <td className="py-4 px-6"><span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-bold uppercase">Published</span></td>
                                        <td className="py-4 px-6 text-right">
                                            <button className="text-slate-400 hover:text-blue-600 transition-colors mr-3"><FaEdit /></button>
                                            <button className="text-slate-400 hover:text-red-600 transition-colors"><FaTrash /></button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="py-4 px-6 font-medium text-slate-900">DeFi Masterclass</td>
                                        <td className="py-4 px-6 text-slate-600">DeFi</td>
                                        <td className="py-4 px-6"><span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-bold uppercase">Advanced</span></td>
                                        <td className="py-4 px-6"><span className="bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded-full font-bold uppercase">Draft</span></td>
                                        <td className="py-4 px-6 text-right">
                                            <button className="text-slate-400 hover:text-blue-600 transition-colors mr-3"><FaEdit /></button>
                                            <button className="text-slate-400 hover:text-red-600 transition-colors"><FaTrash /></button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'users' && (
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200">
                                        <th className="py-4 px-6 font-semibold text-sm text-slate-600 uppercase tracking-wider">Name</th>
                                        <th className="py-4 px-6 font-semibold text-sm text-slate-600 uppercase tracking-wider">Email</th>
                                        <th className="py-4 px-6 font-semibold text-sm text-slate-600 uppercase tracking-wider">Role</th>
                                        <th className="py-4 px-6 font-semibold text-sm text-slate-600 uppercase tracking-wider">Joined</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="py-4 px-6 font-medium text-slate-900">Admin User</td>
                                        <td className="py-4 px-6 text-slate-600">admin@cryptoedu.com</td>
                                        <td className="py-4 px-6"><span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full font-bold uppercase">Admin</span></td>
                                        <td className="py-4 px-6 text-slate-600">Jan 2026</td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="py-4 px-6 font-medium text-slate-900">John Doe</td>
                                        <td className="py-4 px-6 text-slate-600">john@example.com</td>
                                        <td className="py-4 px-6"><span className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded-full font-bold uppercase">User</span></td>
                                        <td className="py-4 px-6 text-slate-600">Feb 2026</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
