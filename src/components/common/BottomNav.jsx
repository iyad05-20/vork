import React from 'react';

export default function BottomNav({ currentPage, onNavigate }) {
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