import { Link } from 'react-router-dom';
import {
    FaBitcoin,
    FaShieldAlt,
    FaChartLine,
    FaEthereum,
    FaCertificate,
    FaTasks,
    FaRocket,
    FaCubes,
    FaGraduationCap,
    FaArrowRight,
    FaStar,
    FaUsers,
    FaPlayCircle,
} from 'react-icons/fa';
import { SiBlockchaindotcom } from 'react-icons/si';

function LandingPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* ===== NAVBAR ===== */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-royal-100/60">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <FaBitcoin className="text-3xl text-royal" />
                        <span className="text-xl font-extrabold text-royal">CryptoEdu</span>
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#curriculum" className="text-sm font-medium text-slate-body hover:text-royal transition-colors">Curriculum</a>
                        <a href="#features" className="text-sm font-medium text-slate-body hover:text-royal transition-colors">Features</a>
                        <a href="#testimonials" className="text-sm font-medium text-slate-body hover:text-royal transition-colors">Reviews</a>
                    </div>
                    <Link
                        to="/admin"
                        className="px-5 py-2.5 bg-royal text-white text-sm font-semibold rounded-xl hover:bg-royal-dark transition-all duration-300 hover:shadow-lg hover:shadow-royal/25"
                    >
                        Login
                    </Link>
                </div>
            </nav>

            {/* ===== HERO SECTION ===== */}
            <section className="pt-32 pb-20 px-6 relative overflow-hidden">
                {/* Background decorations */}
                <div className="absolute top-20 right-0 w-96 h-96 bg-royal-100/40 rounded-full blur-3xl -z-10"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-royal-50/60 rounded-full blur-3xl -z-10"></div>
                <div className="absolute top-40 left-1/4 w-64 h-64 bg-royal-200/20 rounded-full blur-3xl -z-10"></div>

                <div className="max-w-5xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-royal-50 border border-royal-200 rounded-full text-royal text-sm font-medium mb-8 animate-bounce-slow">
                        <FaRocket className="text-xs" />
                        <span>Limited Seats — Batch Starting Soon</span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl md:text-7xl font-extrabold text-slate-heading leading-tight mb-6 tracking-tight">
                        Master Crypto<br />
                        <span className="bg-gradient-to-r from-royal to-royal-light bg-clip-text text-transparent">
                            in 90 Days
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-lg md:text-xl text-slate-body max-w-2xl mx-auto mb-10 leading-relaxed">
                        From <strong className="text-slate-heading">Blockchain Fundamentals</strong> to <strong className="text-slate-heading">Professional Trading</strong> — a complete, structured master course designed for serious learners.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                        <button className="group px-8 py-4 bg-royal text-white font-bold text-lg rounded-2xl hover:bg-royal-dark transition-all duration-300 shadow-xl shadow-royal/25 hover:shadow-2xl hover:shadow-royal/35 hover:-translate-y-1 flex items-center gap-3">
                            <FaPlayCircle />
                            Buy Course — ₹4,999
                            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <a
                            href="#curriculum"
                            className="px-8 py-4 text-royal font-semibold text-lg rounded-2xl border-2 border-royal-200 hover:bg-royal-50 transition-all duration-300 hover:-translate-y-1"
                        >
                            View Curriculum
                        </a>
                    </div>

                    {/* Trust Stats */}
                    <div className="flex flex-wrap justify-center gap-10 md:gap-16">
                        <div className="text-center">
                            <div className="text-3xl font-extrabold text-slate-heading">10K+</div>
                            <div className="text-sm text-slate-muted mt-1 flex items-center gap-1 justify-center"><FaUsers className="text-royal" /> Students</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-extrabold text-slate-heading">4.9 ⭐</div>
                            <div className="text-sm text-slate-muted mt-1 flex items-center gap-1 justify-center"><FaStar className="text-royal" /> Rating</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-extrabold text-slate-heading">90</div>
                            <div className="text-sm text-slate-muted mt-1 flex items-center gap-1 justify-center"><FaGraduationCap className="text-royal" /> Day Program</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== CURRICULUM GRID ===== */}
            <section id="curriculum" className="py-24 px-6 bg-ice">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-royal font-semibold text-sm uppercase tracking-widest">Structured Learning Path</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-heading mt-3">
                            3-Level <span className="text-royal">Curriculum</span>
                        </h2>
                        <p className="text-slate-body mt-4 max-w-xl mx-auto">Each level builds on the last. Go from zero knowledge to confidently navigating the crypto world.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Level 1 */}
                        <div className="group bg-white rounded-3xl p-8 shadow-lg shadow-royal/5 border border-royal-100/50 hover:shadow-2xl hover:shadow-royal/10 hover:-translate-y-3 transition-all duration-500">
                            <div className="w-14 h-14 bg-royal-50 rounded-2xl flex items-center justify-center text-royal text-2xl mb-6 group-hover:bg-royal group-hover:text-white transition-colors duration-300">
                                <FaCubes />
                            </div>
                            <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-full uppercase tracking-wide mb-4">Level 1 — Foundation</span>
                            <h3 className="text-xl font-bold text-slate-heading mb-3">Blockchain Basics & Security</h3>
                            <ul className="space-y-2 text-sm text-slate-body">
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> What is Blockchain & How it Works</li>
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> Crypto Wallets & Keys</li>
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> Security Best Practices</li>
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> Understanding Bitcoin & Altcoins</li>
                            </ul>
                            <div className="mt-6 pt-4 border-t border-royal-100/50 text-xs text-slate-muted font-medium">30 Lessons · 4 Weeks</div>
                        </div>

                        {/* Level 2 */}
                        <div className="group bg-white rounded-3xl p-8 shadow-lg shadow-royal/5 border-2 border-royal hover:shadow-2xl hover:shadow-royal/15 hover:-translate-y-3 transition-all duration-500 relative">
                            <div className="absolute -top-3 right-6 px-3 py-1 bg-royal text-white text-xs font-bold rounded-full">MOST POPULAR</div>
                            <div className="w-14 h-14 bg-royal-50 rounded-2xl flex items-center justify-center text-royal text-2xl mb-6 group-hover:bg-royal group-hover:text-white transition-colors duration-300">
                                <FaChartLine />
                            </div>
                            <span className="inline-block px-3 py-1 bg-amber-50 text-amber-600 text-xs font-bold rounded-full uppercase tracking-wide mb-4">Level 2 — Intermediate</span>
                            <h3 className="text-xl font-bold text-slate-heading mb-3">Technical Analysis & Risk Management</h3>
                            <ul className="space-y-2 text-sm text-slate-body">
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> Chart Reading & Candlestick Patterns</li>
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> Support, Resistance & Indicators</li>
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> Risk/Reward & Position Sizing</li>
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> Portfolio Management Strategies</li>
                            </ul>
                            <div className="mt-6 pt-4 border-t border-royal-100/50 text-xs text-slate-muted font-medium">35 Lessons · 4 Weeks</div>
                        </div>

                        {/* Level 3 */}
                        <div className="group bg-white rounded-3xl p-8 shadow-lg shadow-royal/5 border border-royal-100/50 hover:shadow-2xl hover:shadow-royal/10 hover:-translate-y-3 transition-all duration-500">
                            <div className="w-14 h-14 bg-royal-50 rounded-2xl flex items-center justify-center text-royal text-2xl mb-6 group-hover:bg-royal group-hover:text-white transition-colors duration-300">
                                <FaEthereum />
                            </div>
                            <span className="inline-block px-3 py-1 bg-purple-50 text-purple-600 text-xs font-bold rounded-full uppercase tracking-wide mb-4">Level 3 — Advanced</span>
                            <h3 className="text-xl font-bold text-slate-heading mb-3">Futures, DeFi & Web3</h3>
                            <ul className="space-y-2 text-sm text-slate-body">
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> Futures & Leverage Trading</li>
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> DeFi Protocols & Yield Farming</li>
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> Web3, NFTs & Smart Contracts</li>
                                <li className="flex items-start gap-2"><span className="text-royal mt-0.5">✓</span> Building Your Crypto Career</li>
                            </ul>
                            <div className="mt-6 pt-4 border-t border-royal-100/50 text-xs text-slate-muted font-medium">25 Lessons · 2 Weeks</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== FEATURES ===== */}
            <section id="features" className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-royal font-semibold text-sm uppercase tracking-widest">Why CryptoEdu?</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-heading mt-3">
                            Built for <span className="text-royal">Results</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Feature 1 */}
                        <div className="group bg-white rounded-2xl p-6 border border-royal-100/50 hover:border-royal/30 hover:shadow-xl hover:shadow-royal/5 hover:-translate-y-2 transition-all duration-500 text-center">
                            <div className="w-12 h-12 bg-royal-50 rounded-xl flex items-center justify-center text-royal text-xl mb-4 mx-auto group-hover:bg-royal group-hover:text-white transition-colors duration-300">
                                <FaCertificate />
                            </div>
                            <h3 className="font-bold text-slate-heading mb-2">Automated Certification</h3>
                            <p className="text-sm text-slate-body">Earn a verified blockchain certificate upon completing each level.</p>
                        </div>

                        {/* Feature 2 */}
                        <div className="group bg-white rounded-2xl p-6 border border-royal-100/50 hover:border-royal/30 hover:shadow-xl hover:shadow-royal/5 hover:-translate-y-2 transition-all duration-500 text-center">
                            <div className="w-12 h-12 bg-royal-50 rounded-xl flex items-center justify-center text-royal text-xl mb-4 mx-auto group-hover:bg-royal group-hover:text-white transition-colors duration-300">
                                <FaTasks />
                            </div>
                            <h3 className="font-bold text-slate-heading mb-2">Progress Tracking</h3>
                            <p className="text-sm text-slate-body">Real-time dashboard to track your learning progress and milestones.</p>
                        </div>

                        {/* Feature 3 */}
                        <div className="group bg-white rounded-2xl p-6 border border-royal-100/50 hover:border-royal/30 hover:shadow-xl hover:shadow-royal/5 hover:-translate-y-2 transition-all duration-500 text-center">
                            <div className="w-12 h-12 bg-royal-50 rounded-xl flex items-center justify-center text-royal text-xl mb-4 mx-auto group-hover:bg-royal group-hover:text-white transition-colors duration-300">
                                <FaShieldAlt />
                            </div>
                            <h3 className="font-bold text-slate-heading mb-2">Expert Mentorship</h3>
                            <p className="text-sm text-slate-body">Learn from industry professionals with years of crypto experience.</p>
                        </div>

                        {/* Feature 4 */}
                        <div className="group bg-white rounded-2xl p-6 border border-royal-100/50 hover:border-royal/30 hover:shadow-xl hover:shadow-royal/5 hover:-translate-y-2 transition-all duration-500 text-center">
                            <div className="w-12 h-12 bg-royal-50 rounded-xl flex items-center justify-center text-royal text-xl mb-4 mx-auto group-hover:bg-royal group-hover:text-white transition-colors duration-300">
                                <FaGraduationCap />
                            </div>
                            <h3 className="font-bold text-slate-heading mb-2">Lifetime Access</h3>
                            <p className="text-sm text-slate-body">One-time payment, unlimited access. All future updates included.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== CTA BANNER ===== */}
            <section className="py-20 px-6">
                <div className="max-w-4xl mx-auto bg-gradient-to-br from-royal to-royal-dark rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl shadow-royal/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4 relative z-10">Ready to Start Your Crypto Journey?</h2>
                    <p className="text-white/80 max-w-lg mx-auto mb-8 relative z-10">Join 10,000+ students who have already mastered cryptocurrency trading and blockchain technology.</p>
                    <button className="group px-8 py-4 bg-white text-royal font-bold text-lg rounded-2xl hover:bg-royal-50 transition-all duration-300 shadow-xl hover:-translate-y-1 flex items-center gap-3 mx-auto relative z-10">
                        Enroll Now — ₹4,999
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </section>

            {/* ===== FOOTER ===== */}
            <footer className="py-10 px-6 border-t border-royal-100/50">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <FaBitcoin className="text-2xl text-royal" />
                        <span className="text-lg font-extrabold text-royal">CryptoEdu</span>
                    </div>
                    <p className="text-sm text-slate-muted">© 2026 CryptoEdu. All rights reserved.</p>
                    <div className="flex gap-6 text-sm text-slate-body">
                        <a href="#" className="hover:text-royal transition-colors">Privacy</a>
                        <a href="#" className="hover:text-royal transition-colors">Terms</a>
                        <a href="#" className="hover:text-royal transition-colors">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;
