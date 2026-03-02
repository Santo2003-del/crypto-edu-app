import { useState } from 'react';
import { FaChevronDown, FaChevronUp, FaClock, FaBook, FaTrophy, FaChartLine } from 'react-icons/fa';

const Course = () => {
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const roadmaps = [
        {
            week: "Week 1-4",
            title: "Basics & Foundation",
            icon: <FaBook className="text-blue-500" />,
            topics: [
                "Introduction to Blockchain & Cryptography",
                "Understanding Wallets: Hot vs Cold Storage",
                "How to use Exchanges (CEX & DEX)",
                "Security, Seed Phrases & Phishing Scams",
                "The History of Bitcoin & Major Altcoins"
            ]
        },
        {
            week: "Week 5-8",
            title: "Technical Analysis (TA)",
            icon: <FaChartLine className="text-emerald-500" />, // Wait, I need to import FaChartLine. Let me fix the import.
            topics: [
                "Reading Japanese Candlesticks",
                "Support, Resistance & Trendlines",
                "Volume analysis and Order Books",
                "Indicators: RSI, MACD, Moving Averages",
                "Chart Patterns: Head & Shoulders, Flags, Wedges"
            ]
        },
        {
            week: "Week 9-12",
            title: "Futures, Advanced Concepts & Psychology",
            icon: <FaTrophy className="text-purple-500" />,
            topics: [
                "Leverage & Margin Trading safely",
                "Risk Management & Position Sizing",
                "Introduction to DeFi (Yield Farming, Staking)",
                "Trading Psychology & Emotional Control",
                "Final Assessment & Live Trading Sessions"
            ]
        }
    ];

    const faqs = [
        {
            q: "Is this course beginner friendly?",
            a: "Yes! Level 1 is specifically designed for complete beginners who have never bought a single cryptocurrency before. We start from the absolute basics."
        },
        {
            q: "Will I get a certificate?",
            a: "Yes, upon completely finishing all 3 levels and passing the final multiple-choice assessment, you will automatically be issued a verified digital certificate."
        },
        {
            q: "Do you provide mentorship?",
            a: "Absolutely. You will have access to our private community where our mentors actively review charts, answer questions, and host weekly live doubt-clearing sessions."
        },
        {
            q: "Is it lifetime access?",
            a: "Yes! Once you enroll, you get lifetime access to the recorded materials, including all future updates to the curriculum."
        }
    ];

    return (
        <div className="w-full bg-slate-50 min-h-screen pb-20">
            <section className="gradient-bg py-20 text-white text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Curriculum Outline</h1>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto px-4">
                    A structured 90-day roadmap designed to take you from a curious beginner to a confident trader.
                </p>
            </section>

            {/* Course Overview */}
            <section className="py-20 px-4 max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">The 90-Day Roadmap</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Our curriculum is broken down into three 4-week phases. Each phase builds upon the last, ensuring you have a solid foundation before moving to advanced concepts.
                    </p>
                </div>

                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                    {roadmaps.map((phase, index) => (
                        <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">

                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 transition-colors duration-200 group-hover:bg-[var(--color-primary)] group-hover:text-white">
                                <FaClock />
                            </div>

                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-slate-100 bg-white shadow-sm hover-card">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-sm font-bold text-[var(--color-primary)] uppercase tracking-wider">{phase.week}</span>
                                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-xl">{phase.icon}</div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">{phase.title}</h3>
                                <ul className="space-y-2">
                                    {phase.topics.map((topic, i) => (
                                        <li key={i} className="text-slate-600 text-sm flex items-start">
                                            <span className="text-[var(--color-primary)] mr-2">•</span> {topic}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 px-4 bg-white border-t border-slate-100">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-slate-900 mb-10">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 hover:border-blue-300">
                                <button
                                    className="w-full px-6 py-4 text-left flex justify-between items-center bg-white hover:bg-slate-50 focus:outline-none"
                                    onClick={() => toggleFaq(index)}
                                >
                                    <span className="font-semibold text-slate-900">{faq.q}</span>
                                    <span className="text-slate-400">
                                        {openFaq === index ? <FaChevronUp /> : <FaChevronDown />}
                                    </span>
                                </button>
                                <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-48 py-4 opacity-100 border-t border-slate-100' : 'max-h-0 opacity-0'}`}>
                                    <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Course;
