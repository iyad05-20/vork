import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function AuthPage() {
  const { signIn, signUp } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        await signUp(email, password);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden bg-[#0f0f12]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f12] via-[#0f0f12]/90 to-[#0f0f12]" />
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#a854f8]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-[#ec4899]/20 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-[420px] flex flex-col gap-6">
        <div className="text-center space-y-2 mb-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a854f8] to-[#ec4899] mb-4 shadow-[0_0_20px_rgba(168,84,248,0.3)]">
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white">VORK</h1>
          <p className="text-[#ab9cba] text-sm tracking-wide">PREMIUM ARTISAN MARKETPLACE</p>
        </div>

        <div className="bg-[#151118]/70 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
          <div className="flex p-1 bg-[#1a1520] rounded-2xl mb-8 border border-white/5">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                isLogin ? 'bg-[#2d2436] text-white shadow-sm' : 'text-[#ab9cba]'
              }`}
            >
              Log In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                !isLogin ? 'bg-[#2d2436] text-white shadow-sm' : 'text-[#ab9cba]'
              }`}
            >
              Sign Up
            </button>
          </div>

          <div className="flex flex-col gap-5">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-white/90 ml-1">Email or Phone Number</span>
              <div className="relative">
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#211b27]/80 text-white border border-[#483b54] rounded-2xl h-14 pl-11 pr-4 placeholder:text-[#ab9cba]/50 focus:border-[#a854f8] focus:ring-1 focus:ring-[#a854f8] focus:outline-none transition-all"
                  placeholder="user@example.com"
                />
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#ab9cba]">
                  <span className="text-xl">✉️</span>
                </div>
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-white/90 ml-1">Password</span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#211b27]/80 text-white border border-[#483b54] rounded-2xl h-14 pl-11 pr-12 placeholder:text-[#ab9cba]/50 focus:border-[#a854f8] focus:ring-1 focus:ring-[#a854f8] focus:outline-none transition-all"
                  placeholder="••••••••"
                />
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#ab9cba]">
                  <span className="text-xl">🔒</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#ab9cba] hover:text-white"
                >
                  <span className="text-xl">{showPassword ? '👁️' : '👁️‍🗨️'}</span>
                </button>
              </div>
            </label>

            {isLogin && (
              <div className="flex justify-end">
                <button type="button" className="text-sm font-medium text-[#a854f8] hover:text-[#ec4899] transition-colors">
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#a854f8] to-[#ec4899] text-white font-bold text-lg shadow-[0_0_20px_rgba(168,84,248,0.4)] hover:shadow-[0_0_30px_rgba(236,72,153,0.6)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 transition-all duration-300 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? 'Loading...' : (isLogin ? 'Log In →' : 'Sign Up →')}
            </button>
          </div>

          <div className="relative flex py-8 items-center">
            <div className="flex-grow border-t border-white/10" />
            <span className="flex-shrink-0 mx-4 text-xs font-medium text-[#ab9cba] uppercase tracking-wider">
              Or continue with
            </span>
            <div className="flex-grow border-t border-white/10" />
          </div>

          <div className="flex items-center justify-center">
            <button
              onClick={() => signUp('demo@vork.com', 'demo123')}
              className="w-14 h-14 rounded-2xl bg-[#211b27] border border-[#483b54] hover:border-white/30 hover:bg-[#2d2436] transition-all flex items-center justify-center"
            >
              <span className="text-2xl">🔍</span>
            </button>
          </div>
        </div>

        <div className="text-center">
          <p className="text-[#ab9cba] text-sm">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-white font-medium hover:text-[#a854f8] transition-colors"
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}