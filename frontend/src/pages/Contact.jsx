import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    return (
        <div className="w-full bg-slate-50 min-h-screen pb-20">
            <section className="gradient-bg py-20 text-white text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto px-4">
                    Have questions? Our support team is here to help you get started.
                </p>
            </section>

            <section className="max-w-7xl mx-auto px-4 py-20">
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden shadow-sm border border-slate-100 flex flex-col lg:flex-row">

                    {/* Contact Details */}
                    <div className="w-full lg:w-1/3 bg-slate-900 text-white p-10 flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-bold mb-8">Get in Touch</h3>
                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <FaEnvelope className="text-blue-400 text-xl mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-slate-300 mb-1">Email</h4>
                                        <a href="mailto:support@cryptoedu.in" className="hover:text-blue-400 transition-colors">support@cryptoedu.in</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <FaPhone className="text-blue-400 text-xl mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-slate-300 mb-1">Phone</h4>
                                        <a href="tel:+919876543210" className="hover:text-blue-400 transition-colors">+91 98765 43210</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <FaMapMarkerAlt className="text-blue-400 text-xl mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-slate-300 mb-1">Location</h4>
                                        <p className="leading-relaxed text-slate-400">Pune, Maharashtra,<br />India</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Map Placeholder */}
                        <div className="mt-12 h-48 bg-slate-800 rounded-xl relative overflow-hidden group border border-slate-700">
                            <div className="absolute inset-0 bg-blue-900/20 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center transition-all group-hover:backdrop-blur-none bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Pune,India&zoom=10&size=400x400&maptype=roadmap&key=YOUR_API_KEY_HERE')] bg-cover bg-center">
                                <FaMapMarkerAlt className="text-3xl text-red-500 mb-2 drop-shadow-lg" />
                                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded backdrop-blur-md">View on Google Maps</span>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="w-full lg:w-2/3 p-10 md:p-14">
                        <h3 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h3>
                        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Message sent successfully!"); }}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Message</label>
                                <textarea
                                    rows="5"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors resize-none"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>
                            <button type="submit" className="btn-primary py-4 px-8 text-lg hover:shadow-lg transition-all w-full md:w-auto">
                                Send Message
                            </button>
                        </form>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Contact;
