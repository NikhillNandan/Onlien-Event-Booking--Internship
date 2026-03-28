import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast, Toaster } from 'react-hot-toast';
import { Mail, Lock, User, ShieldCheck, Sparkles, UserPlus } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    // Name: Only letters and spaces, min 3 chars
    if (!/^[a-zA-Z\s]{3,}$/.test(formData.name)) {
      toast.error('Name must be at least 3 characters and contain only letters.');
      return false;
    }

    // Email: Standard regex
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address.');
      return false;
    }

    // Password: Min 8 chars, at least one letter and one number
    if (formData.password.length < 8 || !/(?=.*[a-zA-Z])(?=.*[0-9])/.test(formData.password)) {
      toast.error('Password must be at least 8 characters long and include both letters and numbers.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      await register(formData.name, formData.email, formData.password, formData.role);
      toast.success('Registration successful!', {
        icon: '🚀',
        style: {
          borderRadius: '16px',
          background: '#1e293b',
          color: '#fff',
        },
      });
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <Toaster position="top-center" />
      <div className="w-full max-w-lg glass p-10 rounded-[40px] border-white/10 relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 right-0 h-1 w-32 bg-gradient-to-l from-blue-500 to-indigo-600 rounded-b-full shadow-lg shadow-blue-500/20" />
        
        <header className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-500 animate-bounce-subtle">
            <UserPlus size={32} />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">Join EventFlow</h1>
          <p className="text-slate-400">Experience world-class events</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5 flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="block w-full pl-12 pr-4 py-4 glass border-white/5 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium placeholder:text-slate-700"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Account Role</label>
              <div className="relative group flex flex-col h-full">
                <ShieldCheck size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 peer-focus-within:text-indigo-500 transition-colors pointer-events-none" />
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="block w-full h-full pl-12 pr-8 py-4 glass border-white/5 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold text-slate-300 appearance-none cursor-pointer"
                >
                  <option value="user" className="bg-slate-900">User</option>
                  <option value="admin" className="bg-slate-900">Admin</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-600">
                  <Sparkles size={14} />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 flex flex-col">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative group">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="block w-full pl-12 pr-4 py-4 glass border-white/5 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium placeholder:text-slate-700"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="space-y-1.5 flex flex-col">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Secure Password</label>
            <div className="relative group">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="block w-full pl-12 pr-4 py-4 glass border-white/5 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl text-white font-black text-lg transition-all shadow-xl shadow-blue-900/40 hover:shadow-blue-600/50 hover:-translate-y-1 active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Get Lifetime Access'}
          </button>
        </form>

        <footer className="mt-8 text-center text-sm text-slate-500">
          Already a member?{' '}
          <Link to="/login" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors underline underline-offset-4 decoration-indigo-500/30">
            Sign in here
          </Link>
        </footer>
      </div>
    </div>
  );
};

export default Register;
