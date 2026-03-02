import { Link } from 'react-router-dom';
import { FaGraduationCap, FaStar, FaClock, FaCheckCircle, FaChartLine, FaUserTie, FaLaptopCode, FaInfinity } from 'react-icons/fa';

const Home = () => {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
                <div className="absolute top-0 right-0 -z-10 w-full h-full bg-gradient-to-br from-blue-50 to-white"></div>
                <div className="absolute top-20 right-10 -z-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute top-40 left-10 -z-10 w-72 h-72 bg-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-800">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
                        <span className="gradient-text">Master Crypto</span> in 90 Days
                    </h1>
                    <p className="mt-4 text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-10 font-light">
                        From Blockchain Fundamentals to Professional Trading — A complete structured master course.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/register" className="btn-primary !text-white text-lg px-8 py-4 shadow-lg shadow-blue-500/30">
                            Enroll Now – ₹4,999
                        </Link>
                        <Link to="/course" className="btn-secondary !text-slate-900 text-lg px-8 py-4">
                            View Curriculum
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
                        <div className="p-4 flex flex-col items-center justify-center">
                            <FaGraduationCap className="text-[var(--color-primary)] text-4xl mb-4" />
                            <div className="text-4xl font-bold text-slate-900 mb-2">10,000+</div>
                            <div className="text-slate-500 font-medium">Students</div>
                        </div>
                        <div className="p-4 flex flex-col items-center justify-center">
                            <FaStar className="text-yellow-400 text-4xl mb-4" />
                            <div className="text-4xl font-bold text-slate-900 mb-2">4.9 ⭐</div>
                            <div className="text-slate-500 font-medium">Rating</div>
                        </div>
                        <div className="p-4 flex flex-col items-center justify-center">
                            <FaClock className="text-sky-500 text-4xl mb-4" />
                            <div className="text-4xl font-bold text-slate-900 mb-2">90 Days</div>
                            <div className="text-slate-500 font-medium">Program</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Structured Learning Path Section */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">3-Level Curriculum</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">A step-by-step roadmap to transform you from a beginner to a pro.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Level 1 */}
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover-card relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-bl-lg">4 Weeks</div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">Level 1</h3>
                            <p className="text-[var(--color-primary)] font-semibold mb-6">Foundation</p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> Blockchain Basics
                                </li>
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> Crypto Wallets & Keys
                                </li>
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> Security Best Practices
                                </li>
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> Bitcoin & Altcoins
                                </li>
                            </ul>
                        </div>

                        {/* Level 2 (Popular) */}
                        <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-[var(--color-primary)] hover-card relative transform md:-translate-y-4">
                            <div className="absolute top-0 right-0 gradient-bg text-white text-xs font-bold px-4 py-1 rounded-bl-lg uppercase tracking-wide">Most Popular</div>
                            <div className="absolute top-0 left-0 bg-[var(--color-primary-light)] text-white text-xs font-bold px-3 py-1 rounded-br-lg">4 Weeks</div>

                            <h3 className="text-2xl font-bold text-slate-900 mb-2 mt-2">Level 2</h3>
                            <p className="text-[var(--color-primary)] font-semibold mb-6">Intermediate</p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> Technical Analysis
                                </li>
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> Candlestick Patterns
                                </li>
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> Risk Management
                                </li>
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> Portfolio Strategy
                                </li>
                            </ul>
                        </div>

                        {/* Level 3 */}
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover-card relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-bl-lg">2 Weeks</div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">Level 3</h3>
                            <p className="text-[var(--color-primary)] font-semibold mb-6">Advanced</p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> Futures Trading
                                </li>
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> DeFi & Web3
                                </li>
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> NFTs & Smart Contracts
                                </li>
                                <li className="flex items-center gap-3 text-slate-700">
                                    <FaCheckCircle className="text-green-500 shrink-0" /> Career Guidance
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Choose Us</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">We provide the best tools and support for your journey.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover-card text-center">
                            <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                <FaGraduationCap className="text-3xl text-[var(--color-primary)]" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Automated Certification</h3>
                            <p className="text-slate-600 text-sm">Get certified instantly upon completing all modules and assignments.</p>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover-card text-center">
                            <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                <FaChartLine className="text-3xl text-[var(--color-primary)]" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Progress Dashboard</h3>
                            <p className="text-slate-600 text-sm">Track your learning journey with our intuitive user dashboard.</p>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover-card text-center">
                            <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                <FaUserTie className="text-3xl text-[var(--color-primary)]" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Expert Mentorship</h3>
                            <p className="text-slate-600 text-sm">Learn directly from traders with over 5+ years of market experience.</p>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover-card text-center">
                            <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                <FaInfinity className="text-3xl text-[var(--color-primary)]" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Lifetime Access</h3>
                            <p className="text-slate-600 text-sm">Pay once and get access to all future course updates forever.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="gradient-bg rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full pattern-bg opacity-10"></div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Ready to Start Your Crypto Journey?</h2>
                        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto relative z-10">
                            Join 10,000+ students and take control of your financial future today.
                        </p>
                        <Link to="/register" className="bg-white !text-blue-600 text-lg px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-colors shadow-lg inline-block relative z-10 hover:-translate-y-1 transform duration-300">
                            Enroll Now – ₹4,999
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
