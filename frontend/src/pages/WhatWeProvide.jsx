import { FaVideo, FaComments, FaCodeBranch, FaCertificate, FaTelegramPlane, FaSyncAlt } from 'react-icons/fa';

const WhatWeProvide = () => {
    const provisions = [
        {
            icon: <FaVideo />,
            title: "Recorded Video Lessons",
            desc: "High-quality, step-by-step video modules that you can access anywhere, anytime. Covering theory, charting, and live executions.",
            color: "text-red-500",
            bg: "bg-red-50"
        },
        {
            icon: <FaComments />,
            title: "Live Doubt Sessions",
            desc: "Weekly interactive Zoom sessions dedicated entirely to answering your questions and reviewing current market setups together.",
            color: "text-blue-500",
            bg: "bg-blue-50"
        },
        {
            icon: <FaCodeBranch />,
            title: "Trading Practice Assignments",
            desc: "Apply what you learn immediately. We provide specific chart analysis tasks and paper-trading scenarios to build muscle memory.",
            color: "text-green-500",
            bg: "bg-green-50"
        },
        {
            icon: <FaCertificate />,
            title: "Certificate After Completion",
            desc: "Receive a verifiable digital certificate upon successful completion of the course and final assessment to boost your resume.",
            color: "text-yellow-500",
            bg: "bg-yellow-50"
        },
        {
            icon: <FaTelegramPlane />,
            title: "VIP Telegram Community Access",
            desc: "Join our exclusive, noise-free community of alumni and mentors. Discuss setups, share news, and network with like-minded traders.",
            color: "text-sky-500",
            bg: "bg-sky-50"
        },
        {
            icon: <FaSyncAlt />,
            title: "Lifetime Updates",
            desc: "The crypto market moves fast. Once enrolled, you get free access to all future course material updates and new module additions forever.",
            color: "text-purple-500",
            bg: "bg-purple-50"
        }
    ];

    return (
        <div className="w-full bg-white min-h-screen pb-20">
            <section className="bg-slate-900 py-20 text-white text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">What We Provide</h1>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto px-4">
                    A comprehensive toolkit designed to support every aspect of your learning experience.
                </p>
            </section>

            <section className="py-20 px-4 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {provisions.map((item, i) => (
                        <div key={i} className="flex gap-6 group">
                            <div className={`w-16 h-16 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center shrink-0 text-2xl shadow-sm transition-transform duration-300 group-hover:-translate-y-2`}>
                                {item.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[var(--color-primary)] transition-colors">{item.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="max-w-4xl mx-auto px-4 pb-20">
                <div className="bg-[var(--color-royal-50)] rounded-3xl p-8 md:p-12 border border-[var(--color-royal-100)] text-center">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to access all these benefits?</h3>
                    <p className="text-slate-600 mb-8 max-w-xl mx-auto">Enrollment for the upcoming batch is currently open. Secure your spot before pricing increases.</p>
                    <a href="/register" className="btn-primary">Claim Your Spot Now</a>
                </div>
            </section>
        </div>
    );
};

export default WhatWeProvide;
