import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaBitcoin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="gradient-bg w-8 h-8 rounded-lg flex items-center justify-center text-white">
                                <FaBitcoin size={18} />
                            </div>
                            <span className="font-poppins font-bold text-xl text-white">
                                Crypto<span className="text-[var(--color-primary-light)]">Edu</span>
                            </span>
                        </Link>
                        <p className="text-sm text-slate-400 mb-6">
                            Empowering individuals with the knowledge to navigate and succeed in the world of cryptocurrency and blockchain technology.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><FaFacebook size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><FaTwitter size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><FaInstagram size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><FaLinkedin size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/" className="text-sm hover:text-[var(--color-primary-light)] transition-colors">Home</Link></li>
                            <li><Link to="/about" className="text-sm hover:text-[var(--color-primary-light)] transition-colors">About Us</Link></li>
                            <li><Link to="/course" className="text-sm hover:text-[var(--color-primary-light)] transition-colors">Curriculum</Link></li>
                            <li><Link to="/register" className="text-sm hover:text-[var(--color-primary-light)] transition-colors">Enroll</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Legal</h4>
                        <ul className="space-y-3">
                            <li><Link to="#" className="text-sm hover:text-[var(--color-primary-light)] transition-colors">Privacy Policy</Link></li>
                            <li><Link to="#" className="text-sm hover:text-[var(--color-primary-light)] transition-colors">Terms & Conditions</Link></li>
                            <li><Link to="#" className="text-sm hover:text-[var(--color-primary-light)] transition-colors">Refund Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Contact</h4>
                        <ul className="space-y-3 text-sm">
                            <li>support@cryptoedu.in</li>
                            <li>+91 98765 43210</li>
                            <li>Pune, Maharashtra, India</li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-slate-800 text-center md:flex md:justify-between md:text-left">
                    <p className="text-sm text-slate-500">
                        &copy; 2026 CryptoEdu. All rights reserved.
                    </p>
                    <p className="text-sm text-slate-500 mt-2 md:mt-0 items-center flex justify-center">
                        Designed for the future <FaBitcoin className="ml-1 text-[var(--color-primary-light)]" />
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
