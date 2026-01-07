import React, { useState, useEffect, createContext, useContext } from 'react';

// ==========================================
// FIREBASE MOCK (Replace with real Firebase in your project)
// ==========================================
const mockFirebase = {
  auth: {
    onAuthStateChanged: (callback) => {
      const user = localStorage.getItem('vorkUser');
      setTimeout(() => callback(user ? JSON.parse(user) : null), 100);
      return () => {};
    },
    signInWithEmailAndPassword: async (email, password) => {
      const user = { uid: 'uid-' + Date.now(), email, displayName: 'Karim' };
      localStorage.setItem('vorkUser', JSON.stringify(user));
      return { user };
    },
    createUserWithEmailAndPassword: async (email, password) => {
      const user = { uid: 'uid-' + Date.now(), email, displayName: 'Karim' };
      localStorage.setItem('vorkUser', JSON.stringify(user));
      return { user };
    },
    signOut: async () => {
      localStorage.removeItem('vorkUser');
      window.location.reload();
    }
  }
};

// ==========================================
// AUTH CONTEXT
// ==========================================
const AuthContext = createContext();
const useAuth = () => useContext(AuthContext);

function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = mockFirebase.auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    signIn: mockFirebase.auth.signInWithEmailAndPassword,
    signUp: mockFirebase.auth.createUserWithEmailAndPassword,
    signOut: mockFirebase.auth.signOut
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

// ==========================================
// LOADING SCREEN
// ==========================================
function LoadingScreen() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a855f7] to-[#ec4899] flex items-center justify-center animate-pulse shadow-[0_0_30px_rgba(168,85,247,0.6)]">
          <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div className="text-3xl font-bold text-white">VORK</div>
      </div>
    </div>
  );
}

// ==========================================
// ROOT APP WITH PROVIDER
// ==========================================
export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

// ==========================================
// BOTTOM NAVIGATION
// ==========================================
function BottomNav({ currentPage, onNavigate }) {
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'bookings', icon: '📅', label: 'Bookings' },
    { id: 'add', icon: '➕', label: '', isCenter: true },
    { id: 'messages', icon: '💬', label: 'Messages' },
    { id: 'profile', icon: '👤', label: 'Profile' }
  ];

  return (
    <div className="fixed bottom-0 w-full max-w-md left-1/2 -translate-x-1/2 bg-[#0f172a]/95 backdrop-blur-xl border-t border-white/10 pt-2 pb-6 z-50 rounded-t-[32px] shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.5)]">
      <div className="flex justify-between items-end h-20 pb-4 px-2">
        {navItems.map((item) => {
          if (item.isCenter) {
            return (
              <div key={item.id} className="relative -top-6 flex items-center justify-center">
                <button 
                  onClick={() => onNavigate('requests')}
                  className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#ec4899] shadow-[0_0_30px_rgba(236,72,153,0.6)] flex items-center justify-center border-4 border-[#0f172a] hover:scale-110 active:scale-95 transition-transform duration-200"
                >
                  <span className="text-white text-4xl">{item.icon}</span>
                </button>
              </div>
            );
          }

          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1.5 w-16 group relative"
            >
              {isActive && (
                <div className="absolute bottom-[60px] w-10 h-1 bg-gradient-to-r from-[#a855f7] to-[#ec4899] rounded-full blur-[2px]" />
              )}
              <span className={`text-[26px] transition-all duration-200 ${
                isActive ? 'text-[#ec4899] scale-110' : 'text-gray-400 group-hover:text-white group-hover:scale-105'
              }`}>
                {item.icon}
              </span>
              <span className={`text-[10px] font-bold tracking-wide transition-colors duration-200 ${
                isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// AUTH PAGE
// ==========================================
function AuthPage() {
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

// ==========================================
// HOME PAGE
// ==========================================
function HomePage({ onNavigate }) {
  return (
    <div className="flex-1 pb-32">
      <div className="fixed top-0 left-0 right-0 h-44 bg-gradient-to-b from-[#0f172a] via-[#0f172a]/80 to-transparent z-40 pointer-events-none max-w-md mx-auto" />

      <header className="flex items-center justify-between px-5 pt-12 pb-4 sticky top-0 z-50 bg-[#0f172a]/85 backdrop-blur-xl border-b border-white/5">
        <div className="flex flex-col">
          <p className="text-gray-400 text-xs font-semibold tracking-wide uppercase">Bienvenue, Karim</p>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-[#ec4899] text-xl">📍</span>
            <h1 className="text-white text-lg font-extrabold">Guéliz, Marrakech</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-8 p-1 rounded-full bg-white/5 border border-white/10 flex items-center">
            <button className="h-full px-2.5 rounded-full bg-white/20 text-[10px] font-bold text-white">FR</button>
            <button className="h-full px-2.5 rounded-full text-[10px] font-bold text-gray-400 hover:text-white">AR</button>
          </div>
          <button onClick={() => onNavigate('profile')} className="w-9 h-9 bg-white/5 border border-white/10 rounded-full flex items-center justify-center relative hover:bg-white/10">
            <span className="text-xl">👤</span>
            <div className="absolute top-2 right-2 w-2 h-2 bg-[#10B981] rounded-full border border-black" />
          </button>
        </div>
      </header>

      <div className="px-5 py-4 relative z-10">
        <div className="flex w-full items-center rounded-2xl bg-white/5 border border-white/10 h-14 px-4">
          <span className="text-xl mr-3">🔍</span>
          <input className="w-full bg-transparent border-none p-0 text-white placeholder:text-gray-500 focus:ring-0 text-base outline-none" placeholder="Rechercher (ex. Plombier)" />
        </div>
      </div>

      <div className="pt-2 pb-2 relative z-10">
        <div className="flex items-center justify-between px-5 mb-4">
          <h3 className="text-lg font-bold text-white">Services</h3>
          <button className="text-xs font-bold text-[#3b82f6] hover:text-white uppercase">Tout voir</button>
        </div>
        <div className="flex overflow-x-auto px-5 gap-4 pb-4" style={{scrollbarWidth: 'none'}}>
          {['❄️ Climatisation', '💧 Plomberie', '⚡ Électricité', '🎨 Peinture'].map((service, i) => (
            <button key={i} className="flex flex-col items-center gap-3 min-w-[80px] group">
              <div className="w-[76px] h-[76px] rounded-[24px] bg-white/5 border border-white/10 flex items-center justify-center hover:border-purple-400 hover:bg-purple-400/10 transition-all">
                <span className="text-[32px] group-hover:scale-110 transition-transform">{service.split(' ')[0]}</span>
              </div>
              <span className="text-[11px] font-bold text-gray-300 group-hover:text-white text-center">{service.split(' ')[1]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="pt-6 relative z-10">
        <div className="px-5 mb-5">
          <h2 className="text-2xl font-extrabold text-white">Top Artisans</h2>
          <p className="text-gray-400 text-sm mt-1">Verified professionals nearby</p>
        </div>
        <div className="flex overflow-x-auto px-5 gap-6 pb-8" style={{scrollbarWidth: 'none'}}>
          {[
            { name: 'Youssef Benali', specialty: 'Maître Électricien • 8 ans exp', rating: 4.9 },
            { name: 'Ahmed Amrani', specialty: 'Plombier Expert • 12 ans exp', rating: 5.0 }
          ].map((artisan, i) => (
            <div key={i} className="min-w-[300px] bg-white/5 border border-white/10 rounded-[28px] overflow-hidden hover:bg-white/10 cursor-pointer">
              <div className="relative h-48 w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10" />
                <div className="w-full h-full bg-gradient-to-br from-purple-900 to-pink-900" />
                <div className="absolute top-4 left-4 z-20 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  <span className="text-yellow-400 text-lg">⭐</span>
                  <span className="text-xs font-bold text-white ml-1">{artisan.rating}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-xl text-white">{artisan.name}</h3>
                <div className="flex items-center gap-2 mt-2 mb-2">
                  <span className="text-emerald-500 text-xl">🛡️</span>
                  <span className="text-emerald-500 text-[10px] font-bold uppercase">Vérifié</span>
                </div>
                <p className="text-gray-400 text-sm">{artisan.specialty}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-28 right-5 z-50">
        <button className="bg-gradient-to-r from-emerald-500 to-teal-400 text-white px-8 py-4 rounded-[24px] shadow-[0_0_50px_rgba(16,185,129,0.5)] flex items-center gap-3 active:scale-95 border border-white/30 hover:scale-105 transition-all">
          <span className="text-2xl">⚡📸</span>
          <span className="font-bold text-lg">Urgent Repair</span>
        </button>
      </div>
    </div>
  );
}

// ==========================================
// PLACEHOLDER PAGE
// ==========================================
function PlaceholderPage({ title, onNavigate }) {
  return (
    <div className="flex-1">
      <header className="px-5 pt-12 pb-4 flex items-center justify-between bg-[#0f172a]/95 backdrop-blur-xl border-b border-white/5">
        <button onClick={() => onNavigate('home')} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
          <span className="text-xl">←</span>
        </button>
        <h1 className="text-lg font-bold">{title}</h1>
        <div className="w-10" />
      </header>
      <div className="px-5 py-8">
        <p className="text-gray-400">{title} page coming soon...</p>
      </div>
    </div>
  );
}

// ==========================================
// MAIN APP
// ==========================================
function MainApp() {
  const { currentUser } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');

  if (!currentUser) {
    return <AuthPage />;
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-white">
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] rounded-full bg-purple-500/20 blur-[100px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[250px] h-[250px] rounded-full bg-blue-500/20 blur-[80px]" />
      </div>

      <div className="relative flex flex-col min-h-screen max-w-md mx-auto bg-transparent shadow-2xl border-x border-white/5 z-10">
        {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'bookings' && <PlaceholderPage title="Mes Réservations" onNavigate={setCurrentPage} />}
        {currentPage === 'requests' && <PlaceholderPage title="Mes Demandes" onNavigate={setCurrentPage} />}
        {currentPage === 'messages' && <PlaceholderPage title="Messages" onNavigate={setCurrentPage} />}
        {currentPage === 'profile' && <PlaceholderPage title="Profil" onNavigate={setCurrentPage} />}

        <BottomNav currentPage={currentPage} onNavigate={setCurrentPage} />
      </div>
    </div>
  );
}