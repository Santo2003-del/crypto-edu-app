import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Registration = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        city: '',
        experienceLevel: '',
        reason: '',
        paymentMode: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error when user types
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    const validate = () => {
        let newErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.phone.trim()) {
            newErrors.phone = "Phone Number is required";
        } else if (formData.phone.length < 10) {
            newErrors.phone = "Phone Number is invalid";
        }
        if (!formData.city.trim()) newErrors.city = "City is required";
        if (!formData.experienceLevel) newErrors.experienceLevel = "Please select your experience level";
        if (!formData.reason.trim()) newErrors.reason = "Please enter your reason for joining";
        if (!formData.paymentMode) newErrors.paymentMode = "Please select a payment mode";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            // Simulate API call
            console.log("Form submitted successfully:", formData);
            navigate('/thank-you');
        }
    };

    return (
        <div className="w-full bg-slate-50 min-h-screen py-20 px-4 flex items-center justify-center">
            <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">

                {/* Left Side Info */}
                <div className="w-full md:w-2/5 gradient-bg text-white p-10 flex flex-col justify-between">
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Join CryptoEdu</h2>
                        <p className="text-blue-100 text-sm leading-relaxed mb-8">
                            Take the first step towards mastering the crypto markets. Fill out the application form to secure your spot in our upcoming batch.
                        </p>
                        <ul className="space-y-4 text-sm mt-8">
                            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-white"></span> 90 Days Program</li>
                            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-white"></span> Live Mentorship</li>
                            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-white"></span> Lifetime Access</li>
                        </ul>
                    </div>
                    <div className="mt-12 w-full p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                        <span className="block text-blue-100 text-xs uppercase tracking-wider mb-1">Course Fee</span>
                        <span className="text-3xl font-bold">₹4,999</span>
                    </div>
                </div>

                {/* Right Side Form */}
                <div className="w-full md:w-3/5 p-10">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">Application Form</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Full Name</label>
                            <input
                                type="text" name="fullName" value={formData.fullName} onChange={handleChange}
                                className={`w-full px-4 py-3 rounded-xl border ${errors.fullName ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors`}
                                placeholder="John Doe"
                            />
                            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Email Address</label>
                                <input
                                    type="email" name="email" value={formData.email} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors`}
                                    placeholder="john@example.com"
                                />
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Phone Number</label>
                                <input
                                    type="tel" name="phone" value={formData.phone} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors`}
                                    placeholder="+91 9876543210"
                                />
                                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">City</label>
                                <input
                                    type="text" name="city" value={formData.city} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.city ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors`}
                                    placeholder="Mumbai"
                                />
                                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Experience Level</label>
                                <select
                                    name="experienceLevel" value={formData.experienceLevel} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.experienceLevel ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors appearance-none`}
                                >
                                    <option value="" disabled>Select Level</option>
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">Intermediate</option>
                                    <option value="advanced">Advanced</option>
                                </select>
                                {errors.experienceLevel && <p className="text-red-500 text-xs mt-1">{errors.experienceLevel}</p>}
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Why do you want to join?</label>
                            <textarea
                                name="reason" value={formData.reason} onChange={handleChange} rows="3"
                                className={`w-full px-4 py-3 rounded-xl border ${errors.reason ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors resize-none`}
                                placeholder="I want to learn how to trade professionally..."
                            ></textarea>
                            {errors.reason && <p className="text-red-500 text-xs mt-1">{errors.reason}</p>}
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-medium text-slate-700">Payment Mode</label>
                            <div className="flex gap-4">
                                <label className={`flex-1 flex items-center justify-center gap-2 p-3 border rounded-xl cursor-pointer transition-colors ${formData.paymentMode === 'online' ? 'border-[var(--color-primary)] bg-[var(--color-royal-50)] text-[var(--color-primary)]' : 'border-slate-300 bg-white hover:bg-slate-50'}`}>
                                    <input type="radio" name="paymentMode" value="online" checked={formData.paymentMode === 'online'} onChange={handleChange} className="sr-only" />
                                    <span className="font-medium text-sm">Online (Full)</span>
                                </label>
                                <label className={`flex-1 flex items-center justify-center gap-2 p-3 border rounded-xl cursor-pointer transition-colors ${formData.paymentMode === 'emi' ? 'border-[var(--color-primary)] bg-[var(--color-royal-50)] text-[var(--color-primary)]' : 'border-slate-300 bg-white hover:bg-slate-50'}`}>
                                    <input type="radio" name="paymentMode" value="emi" checked={formData.paymentMode === 'emi'} onChange={handleChange} className="sr-only" />
                                    <span className="font-medium text-sm">EMI Option</span>
                                </label>
                            </div>
                            {errors.paymentMode && <p className="text-red-500 text-xs mt-1">{errors.paymentMode}</p>}
                        </div>

                        <button type="submit" className="w-full btn-primary py-4 text-lg mt-4 w-full">
                            Submit Application
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Registration;
