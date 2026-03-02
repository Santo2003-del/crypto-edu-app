import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const ThankYou = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-3xl p-10 text-center shadow-xl border border-slate-100 hover-card">
                <div className="w-24 h-24 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-8 relative">
                    <FaCheckCircle className="text-5xl text-green-500 relative z-10 animate-bounce" />
                    <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Application Received!</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                    Thank you for applying to the CryptoEdu Master Course. Our team will review your application and get back to you securely via email within 24 hours.
                </p>
                <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100 text-sm text-slate-600 text-left">
                    <strong className="block text-slate-900 mb-2">Next Steps:</strong>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>Check your inbox for a confirmation email</li>
                        <li>Whitelist <span className="font-mono text-xs bg-slate-200 px-1 rounded">support@cryptoedu.in</span></li>
                        <li>Join our free telegram group while you wait</li>
                    </ul>
                </div>
                <Link to="/" className="btn-primary w-full shadow-lg">
                    Return to Home
                </Link>
            </div>
        </div>
    );
};

export default ThankYou;
