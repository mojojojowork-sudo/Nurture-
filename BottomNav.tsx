
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ICON_MAP } from '../constants';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/home', icon: ICON_MAP.Home },
    { label: 'Care', path: '/care', icon: ICON_MAP.Care },
    { label: 'Play', path: '/activities', icon: ICON_MAP.Activities },
    { label: 'History', path: '/progress', icon: ICON_MAP.Progress },
    { label: 'Insights', path: '/insights', icon: ICON_MAP.Insights },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-surface-base/95 border-t border-surface-divider px-1 py-3 pb-6 flex justify-around items-end z-40 backdrop-blur-xl">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center gap-1 min-w-[64px] transition-all"
          >
            <div className={`px-4 py-1.5 rounded-full transition-all duration-250 ${isActive ? 'bg-primary-container text-primary' : 'text-text-helper'}`}>
              <item.icon className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-medium transition-colors ${isActive ? 'text-primary' : 'text-text-helper'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
