import { FaBullseye, FaMedal, FaUsers, FaChartLine, FaShieldAlt } from 'react-icons/fa';

const About = () => {
    return (
        <div className="w-full bg-slate-50 min-h-screen pb-20">
            {/* Header */}
            <section className="gradient-bg py-20 text-white text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">About CryptoEdu</h1>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto px-4">
                    Empowering traders with knowledge, discipline, and the right strategies to succeed in the dynamic world of cryptocurrency.
                </p>
            </section>

            {/* Section 1: About CryptoEdu */}
            <section className="py-16 px-4 max-w-7xl mx-auto">
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6 relative inline-block">
                            Who We Are
                            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[var(--color-primary)] rounded-full"></span>
                        </h2>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            CryptoEdu was founded with a singular mission: to provide high-quality, structured, and practical cryptocurrency education to aspiring traders and investors. We believe that financial literacy in the Web3 era is not just an option, but a necessity.
                        </p>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            Our team consists of experienced analysts and professional traders who have navigated multiple market cycles. We bring real market exposure directly into our curriculum, ensuring that our students learn concepts that actually work in live trading environments, rather than just theoretical jargon.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-slate-700 font-medium">
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[var(--color-primary)]"><FaMedal /></div>
                                Experienced Mentors
                            </li>
                            <li className="flex items-center gap-3 text-slate-700 font-medium">
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600"><FaChartLine /></div>
                                Real Market Exposure
                            </li>
                            <li className="flex items-center gap-3 text-slate-700 font-medium">
                                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600"><FaShieldAlt /></div>
                                Proven Strategies
                            </li>
                        </ul>
                    </div>
                    <div className="flex-1 w-full relative">
                        <div className="aspect-square bg-white rounded-3xl overflow-hidden relative shadow-lg border-4 border-white">
                            <img src="https://images.unsplash.com/photo-1621504450181-5d356f61d307?q=80&w=1000&auto=format&fit=crop" alt="Crypto Trading" className="w-full h-full object-cover" />
                            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100">
                                <h3 className="font-bold text-xl text-slate-900 mb-2 text-center">Our Mission</h3>
                                <p className="text-slate-600 text-sm text-center">To educate, equip, and empower 1 million traders globally.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2: Our Vision */}
            <section className="py-16 bg-white border-y border-slate-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <FaBullseye className="text-5xl text-[var(--color-primary)] mx-auto mb-6" />
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h2>
                    <p className="text-xl text-slate-600 leading-relaxed italic">
                        "To build a globally recognized educational platform that empowers students financially by demystifying blockchain technology and teaching sustainable, risk-managed trading protocols. We envision a world where anyone, regardless of their background, can confidently participate in the digital economy."
                    </p>
                </div>
            </section>

            {/* Section 3: Our Achievements */}
            <section className="py-20 px-4 max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900">Our Milestones</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover-card">
                        <div className="w-16 h-16 mx-auto bg-blue-50 rounded-full flex items-center justify-center mb-4">
                            <FaUsers className="text-3xl text-[var(--color-primary)]" />
                        </div>
                        <h3 className="text-4xl font-extrabold text-slate-900 mb-2">10,000+</h3>
                        <p className="text-slate-500 font-medium uppercase tracking-wider text-sm">Students Educated</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover-card">
                        <div className="w-16 h-16 mx-auto bg-yellow-50 rounded-full flex items-center justify-center mb-4">
                            <span className="text-3xl">⭐</span>
                        </div>
                        <h3 className="text-4xl font-extrabold text-slate-900 mb-2">4.9/5</h3>
                        <p className="text-slate-500 font-medium uppercase tracking-wider text-sm">Average Rating</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover-card">
                        <div className="w-16 h-16 mx-auto bg-green-50 rounded-full flex items-center justify-center mb-4">
                            <FaChartLine className="text-3xl text-green-500" />
                        </div>
                        <h3 className="text-4xl font-extrabold text-slate-900 mb-2">5+ Years</h3>
                        <p className="text-slate-500 font-medium uppercase tracking-wider text-sm">Market Experience</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
