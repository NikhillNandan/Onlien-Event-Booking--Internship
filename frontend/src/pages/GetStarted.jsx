import { useNavigate } from 'react-router-dom';
import { Rocket, Shield, Users, CheckCircle, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const GetStarted = () => {
  const navigate = useNavigate();

  const steps = [
    {
      title: "Create Account",
      desc: "Register with your professional details to access our exclusive platform modules.",
      icon: <Users className="text-blue-400" size={24} />,
      btn: "Sign Up Now",
      path: "/register"
    },
    {
      title: "Browse Events",
      desc: "Explore a curated list of high-impact workshops, webinars, and cultural activities.",
      icon: <Rocket className="text-purple-400" size={24} />,
      btn: "Explore Directory",
      path: "/"
    },
    {
      title: "Secure Booking",
      desc: "Our atomic transaction layer ensures your registration is confirmed in seconds.",
      icon: <Shield className="text-indigo-400" size={24} />,
      btn: "Book Your Spot",
      path: "/"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-32">
      <Navbar />
      
      <div className="pt-40 max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
          Your Journey Starts <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
            Right Here.
          </span>
        </h1>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-20 font-medium">
          Whether you're looking for professional growth or cultural enrichment, we provide the platform to connect you with world-class opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="glass p-10 rounded-[40px] border-white/5 bg-slate-900/40 text-left hover:border-blue-500/30 transition-all group">
              <div className="p-4 bg-slate-800/60 rounded-2xl w-fit mb-8 shadow-xl group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{step.title}</h3>
              <p className="text-slate-400 font-medium leading-relaxed mb-8">{step.desc}</p>
              <button 
                onClick={() => navigate(step.path)}
                className="flex items-center gap-2 text-blue-400 font-bold hover:gap-4 transition-all"
              >
                {step.btn} <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-24 glass p-12 rounded-[50px] border-white/5 bg-gradient-to-br from-blue-600/10 to-purple-600/10 flex flex-col items-center">
          <CheckCircle size={48} className="text-blue-500 mb-6" />
          <h2 className="text-3xl font-black mb-4 tracking-tight">Ready to transform your future?</h2>
          <p className="text-slate-400 max-w-lg mb-10 font-medium italic">"The best way to predict the future is to create it. Join thousands of users who have already taken the first step."</p>
          <button 
            onClick={() => navigate('/register')}
            className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-[25px] font-black text-lg shadow-2xl shadow-blue-500/20 active:scale-95 transition-all"
          >
            Launch My Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
