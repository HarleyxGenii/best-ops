import React from 'react';
import { 
  X, 
  Home, 
  Shield, 
  ClipboardList, 
  Folder, 
  MapPin, 
  MessageSquare, 
  Settings, 
  HelpCircle,
  FileText 
} from 'lucide-react';

const SideDrawer = ({ isOpen, onClose, onNavigate }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'admin', label: 'Admin Dashboard', icon: Shield },
    { id: 'help_hub', label: 'Get Help', icon: HelpCircle }, // Employee facing
    { id: 'hr_templates', label: 'HR Templates', icon: MessageSquare }, // Admin facing
    { id: 'procedures', label: 'Procedures', icon: ClipboardList },
    { id: 'records', label: 'Records', icon: Folder },
    { id: 'locations', label: 'Work Locations', icon: MapPin },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleItemClick = (screenId) => {
    onNavigate(screenId);
    onClose();
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <div 
        className={`fixed inset-y-0 left-0 w-72 bg-[#0B1221] border-r border-slate-800 shadow-2xl z-50 transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="font-semibold text-lg tracking-tight flex items-center gap-2">
            <span className="text-white font-bold tracking-tighter">BEST</span>
            <span className="text-[#F6C445] text-[10px] uppercase tracking-[0.2em] font-medium mt-0.5">Ops</span>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition p-1"
          >
            <X size={20} />
          </button>
        </div>

        <div className="py-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className="w-full flex items-center gap-4 px-6 py-4 text-left group hover:bg-[#151E32] transition border-l-2 border-transparent hover:border-[#F6C445]"
              >
                <Icon 
                  size={18} 
                  className="text-slate-400 group-hover:text-[#F6C445] transition" 
                />
                <span className="text-sm font-medium text-slate-200 group-hover:text-white tracking-wide">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-slate-800">
            <p className="text-[10px] text-slate-600 uppercase tracking-widest text-center">
                v1.1.0 • Enterprise Build
            </p>
        </div>
      </div>
    </>
  );
};

export default SideDrawer;