import React, { useState, useEffect } from 'react';

const HomeScreen = () => {
  // Feature 10: Site Selector
  const [site, setSite] = useState('All');
  
  // Feature 7: Search Term
  const [search, setSearch] = useState('');

  // Feature 5: Contacts with Persistence
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem('best_contacts');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Safety Lead', phone: '555-0101', type: 'Work' },
      { id: 2, name: 'After Hours', phone: '555-0199', type: 'After-hours', isFavorite: true },
    ];
  });

  // Save contacts whenever they change
  useEffect(() => {
    localStorage.setItem('best_contacts', JSON.stringify(contacts));
  }, [contacts]);

  // Feature 6: Dashboard Mock Data
  const stats = {
    clockIns: 12,
    openInjuries: 2,
    lastAction: '10:42 AM'
  };

  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search)
  );

  return (
    <div className="p-4 space-y-4 pb-20"> {/* pb-20 for floating bar space */}
      
      {/* Feature 10: Header & Site Selector */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-black text-blue-900">BEST OPS</h1>
        <select 
          className="bg-gray-100 p-1 rounded text-sm font-bold"
          value={site}
          onChange={(e) => setSite(e.target.value)}
        >
          <option value="All">All Sites</option>
          <option value="Warehouse A">Warehouse A</option>
          <option value="Plant B">Plant B</option>
        </select>
      </div>

      {/* Feature 6: Today Dashboard */}
      <div className="bg-blue-900 text-white p-4 rounded-lg shadow-md flex justify-between text-center">
        <div>
          <div className="text-2xl font-bold">{stats.clockIns}</div>
          <div className="text-xs opacity-75">Clock-Ins</div>
        </div>
        <div className="border-l border-blue-700"></div>
        <div>
          <div className="text-2xl font-bold text-red-400">{stats.openInjuries}</div>
          <div className="text-xs opacity-75">Injuries</div>
        </div>
        <div className="border-l border-blue-700"></div>
        <div>
          <div className="text-lg font-bold">{stats.lastAction}</div>
          <div className="text-xs opacity-75">Last Active</div>
        </div>
      </div>

      {/* Feature 7: Global Search */}
      <input 
        type="text" 
        placeholder="🔍 Search employees, contacts..." 
        className="w-full p-3 rounded-lg border shadow-sm bg-gray-50"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Feature 5: Contacts Section */}
      <div>
        <h3 className="font-bold text-gray-700 mb-2">Key Contacts</h3>
        <div className="space-y-2">
          {filteredContacts.map(contact => (
            <div key={contact.id} className={`flex justify-between items-center p-3 rounded bg-white shadow-sm border-l-4 ${contact.type === 'After-hours' ? 'border-red-500' : 'border-blue-500'}`}>
              <div>
                <div className="font-bold">{contact.name} {contact.isFavorite && '⭐'}</div>
                <div className="text-sm text-gray-500">{contact.phone}</div>
              </div>
              <a href={`tel:${contact.phone}`} className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm font-bold">Call</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;