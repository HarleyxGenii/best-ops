import React, { useState, useEffect } from 'react';
import { getData } from '../data/storage';

// ACCEPT THE PROP HERE
const HomeScreen = ({ setCurrentScreen }) => {
  const [site, setSite] = useState('All');
  const [search, setSearch] = useState('');
  const [stats, setStats] = useState({ clockIns: 0, openInjuries: 0, lastAction: 'None' });
  
  useEffect(() => {
    const injuries = getData('best_injuries');
    const timeIssues = getData('best_timeclock_issues');
    
    const openCount = injuries.filter(i => i.status !== 'Closed').length;
    const issueCount = timeIssues.length;

    const allDates = [...injuries, ...timeIssues].map(i => new Date(i.createdAt));
    let lastTime = 'None';
    if (allDates.length > 0) {
      const maxDate = new Date(Math.max.apply(null, allDates));
      lastTime = maxDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    setStats({ clockIns: issueCount, openInjuries: openCount, lastAction: lastTime });
  }, []);

  const [contacts] = useState(() => {
    const saved = localStorage.getItem('best_contacts');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Safety Lead', phone: '555-0101', type: 'Work' },
      { id: 2, name: 'After Hours', phone: '555-0199', type: 'After-hours', isFavorite: true },
    ];
  });

  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search)
  );

  return (
    <div className="p-4 space-y-4 pb-20"> 
      
      {/* HEADER WITH ADMIN BUTTON */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-black text-blue-400">BEST OPS</h1>
        
        <div className="flex gap-2">
            <select 
              className="bg-slate-800 text-slate-200 p-1 rounded text-sm font-bold border border-slate-700 outline-none"
              value={site}
              onChange={(e) => setSite(e.target.value)}
            >
              <option value="All">All Sites</option>
              <option value="Warehouse A">Warehouse A</option>
              <option value="Plant B">Plant B</option>
            </select>

            {/* NEW ADMIN BUTTON */}
            <button 
              onClick={() => setCurrentScreen('admin')}
              className="bg-slate-800 border border-slate-700 text-slate-400 p-1 px-2 rounded hover:text-white hover:border-slate-500 transition"
              title="Admin Login"
            >
              🔒
            </button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white p-4 rounded-lg shadow-lg border border-blue-800 flex justify-between text-center">
        <div>
          <div className="text-2xl font-bold text-amber-400">{stats.clockIns}</div>
          <div className="text-xs text-blue-200">Issues</div>
        </div>
        <div className="border-l border-blue-800"></div>
        <div>
          <div className="text-2xl font-bold text-red-400">{stats.openInjuries}</div>
          <div className="text-xs text-blue-200">Open Cases</div>
        </div>
        <div className="border-l border-blue-800"></div>
        <div>
          <div className="text-lg font-bold">{stats.lastAction}</div>
          <div className="text-xs text-blue-200">Last Active</div>
        </div>
      </div>

      <input 
        type="text" 
        placeholder="🔍 Search employees..." 
        className="w-full p-3 rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-500 shadow-sm focus:outline-none focus:border-blue-500"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        <h3 className="font-bold text-slate-500 mb-2 uppercase text-xs tracking-wider">Key Contacts</h3>
        <div className="space-y-2">
          {filteredContacts.map(contact => (
            <div key={contact.id} className={`flex justify-between items-center p-3 rounded bg-slate-800 border border-slate-700 shadow-sm border-l-4 ${contact.type === 'After-hours' ? 'border-l-red-500' : 'border-l-blue-500'}`}>
              <div>
                <div className="font-bold text-slate-200">{contact.name} {contact.isFavorite && '⭐'}</div>
                <div className="text-sm text-slate-400">{contact.phone}</div>
              </div>
              <a href={`tel:${contact.phone}`} className="bg-slate-700 text-green-400 px-3 py-1 rounded text-sm font-bold border border-slate-600">Call</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;