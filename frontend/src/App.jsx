import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import WhyChooseUs from './pages/WhyChooseUs.jsx';
import WhatWeProvide from './pages/WhatWeProvide.jsx';
import Course from './pages/Course.jsx';
import Registration from './pages/Registration.jsx';
import Contact from './pages/Contact.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ThankYou from './pages/ThankYou.jsx';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="why-choose-us" element={<WhyChooseUs />} />
                    <Route path="what-we-provide" element={<WhatWeProvide />} />
                    <Route path="course" element={<Course />} />
                    <Route path="register" element={<Registration />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="thank-you" element={<ThankYou />} />
                </Route>
                <Route path="/admin/*" element={<AdminDashboard />} />
            </Routes>
        </Router>
    );
}

export default App;
