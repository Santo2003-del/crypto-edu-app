import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaBitcoin } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Course', path: '/course' },
        { name: 'Why Us', path: '/why-choose-us' },
        { name: 'What We Provide', path: '/what-we-provide' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/90 backdrop-blur-md py-4'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-12">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
                        <div className="gradient-bg w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg">
                            <FaBitcoin size={24} />
                        </div>
                        <span className="font-poppins font-bold text-xl text-[var(--color-secondary)]">
                            Crypto<span className="text-[var(--color-primary)]">Edu</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium transition-colors hover:text-[var(--color-primary)] ${location.pathname === link.path ? 'text-[var(--color-primary)] font-semibold' : 'text-slate-600'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link to="/register" className="btn-primary py-2 px-6 ml-4 text-sm mt-0">
                            Enroll Now
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className="text-slate-600 hover:text-[var(--color-primary)] focus:outline-none"
                        >
                            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={closeMenu}
                            className={`block px-3 py-3 rounded-md text-base font-medium ${location.pathname === link.path ? 'bg-[var(--color-royal-50)] text-[var(--color-primary)]' : 'text-slate-600 hover:bg-slate-50'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="/register"
                        onClick={closeMenu}
                        className="block text-center mt-4 mx-3 btn-primary"
                    >
                        Enroll Now
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
