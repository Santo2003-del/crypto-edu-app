import { FaLayerGroup, FaChartPie, FaTasks, FaRoute, FaBriefcase } from 'react-icons/fa';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <FaLayerGroup className="text-4xl text-blue-600" />,
            title: "Structured Learning System",
            description: "Our carefully designed curriculum takes you step-by-step from foundational concepts to advanced algorithmic trading strategies. No more getting lost in scattered YouTube tutorials.",
            color: "bg-blue-50"
        },
        {
            icon: <FaChartPie className="text-4xl text-emerald-600" />,
            title: "Real-time Market Examples",
            description: "Theory is secondary. We focus heavily on live charts, current market trends, and historical data analysis to show you exactly how strategies behave in real market conditions.",
            color: "bg-emerald-50"
        },
        {
            icon: <FaTasks className="text-4xl text-purple-600" />,
            title: "Practical Assignments",
            description: "Learning by doing is the only way to master trading. Expect weekly assignments, paper trading exercises, and portfolio structuring tasks reviewed by experts.",
            color: "bg-purple-50"
        },
        {
            icon: <FaRoute className="text-4xl text-orange-600" />,
            title: "Beginner to Advanced Roadmap",
            description: "Whether you don't know what a blockchain is, or you're struggling to be consistently profitable with futures, our adaptive roadmap caters to your specific progression phase.",
            color: "bg-orange-50"
        },
        {
            icon: <FaBriefcase className="text-4xl text-pink-600" />,
            title: "Career Support & Guidance",
            description: "Looking to become a full-time proprietary trader or work in Web3? We provide guidance on passing prop firm challenges, resume building, and industry networking.",
            color: "bg-pink-50"
        }
    ];

    return (
        <div className="w-full bg-slate-50 min-h-screen pb-20">
            <section className="gradient-bg py-20 text-white text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Us?</h1>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto px-4">
                    Discover the unique advantages that set CryptoEdu apart and make us the leading choice for crypto education.
                </p>
            </section>

            <section className="py-20 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover-card relative overflow-hidden group">
                            <div className={`w-20 h-20 rounded-2xl ${feature.color} flex items-center justify-center mb-6 transform transition-transform group-hover:scale-110`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">
                                {feature.description}
                            </p>

                            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none transform translate-x-4 -translate-y-4 scale-150 transition-transform group-hover:scale-110">
                                {feature.icon}
                            </div>
                        </div>
                    ))}

                    <div className="bg-gradient-to-br from-blue-600 to-sky-500 rounded-3xl p-8 shadow-lg text-white flex flex-col justify-center items-center text-center">
                        <h3 className="text-2xl font-bold mb-4">Ready to Commit?</h3>
                        <p className="mb-8 text-blue-100">Join our next batch and start your journey towards financial freedom.</p>
                        <a href="/register" className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-md hover:bg-blue-50 transition duration-300 w-full">Enroll Today</a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default WhyChooseUs;
