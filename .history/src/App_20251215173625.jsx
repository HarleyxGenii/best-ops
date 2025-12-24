import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, Clock, UserPlus, Phone, MessageSquare, 
  ChevronLeft, Copy, Check, ExternalLink 
} from 'lucide-react';

// --- SHARED UI COMPONENTS ---

const Header = ({ title, onBack }) => (
  <div className="bg-best-navy text-white p-5 sticky top-0 z-10 shadow-lg flex items-center shrink-0">
    {onBack && (
      <button onClick={onBack} className="mr-3 p-2 hover:bg-white/10 rounded-full transition-colors">
        <ChevronLeft size={28} />
      </button>
    )}
    <h1 className="text-xl font-bold tracking-wide flex-1 truncate">{title}</h1>
    <div className="w-10 h-10 rounded-full bg-best-gold flex items-center justify-center text-best-navy font-bold text-sm shadow-sm ring-2 ring-white/20">
      B
    </div>
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-md border-l-4 border-best-navy p-5 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className = "" }) => {
  const baseStyle = "w-full py-4 rounded-xl font-bold text-lg active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm";
  const styles = {
    primary: "bg-best-gold text-best-navy hover:bg-yellow-400",
    secondary: "bg-best-navy text-white hover:bg-blue-900",
    outline: "border-2 border-best-navy text-best-navy bg-white hover:bg-gray-50",
  };
  return (
    <button onClick={onClick} className={`${baseStyle} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
};

// --- UTILITIES ---

const CopyButton = ({ text, label = "Copy" }) => {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy} 
      className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-sm border ${
        copied 
          ? 'bg-green-100 text-green-800 border-green-200' 
          : 'bg-gray-50 text-best-navy border-gray-200 hover:bg-gray-100'
      }`}
    >
      {copied ? <Check size={18}/> : <Copy size={18}/>}
      {copied ? 'Copied!' : label}
    </button>
  );
};

// --- SCREENS ---

const InjuryScreen = () => {
  const [data, setData] = useState({
    name: '', time: new Date().toLocaleTimeString(), location: '', part: '', desc: ''
  });

  const generateSummary = () => {
    return `INCIDENT REPORT\nName: ${data.name}\nTime: ${data.time}\nLoc: ${data.location}\nInjury: ${data.part}\nDetails: ${data.desc}`;
  };

  return (
    <div className="space-y-4 p-4 pb-32">
      <Card className="!border-l-red-500">
        <h2 className="text-red-600 font-bold text-lg mb-4 flex items-center gap-2">
          <AlertTriangle className="text-red-500" /> Immediate Checklist
        </h2>
        <div className="space-y-3">
          {['Is the area safe?', 'Is medical aid called?', 'Witnesses identified?'].map((item, i) => (
            <label key={i} className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
              <input type="checkbox" className="w-6 h-6 accent-red-600 rounded" />
              <span className="text-gray-800 font-medium">{item}</span>
            </label>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-bold text-best-navy mb-3 text-lg">Incident Details</h3>
        <div className="space-y-3">
          <input className="w-full p-4 border-2 border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:border-best-navy outline-none transition-colors" placeholder="Employee Name" value={data.name} onChange={e => setData({...data, name: e.target.value})} />
          <input className="w-full p-4 border-2 border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:border-best-navy outline-none transition-colors" placeholder="Location/Site" value={data.location} onChange={e => setData({...data, location: e.target.value})} />
          <input className="w-full p-4 border-2 border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:border-best-navy outline-none transition-colors" placeholder="Body Part" value={data.part} onChange={e => setData({...data, part: e.target.value})} />
          <textarea className="w-full p-4 border-2 border-gray-200 rounded-lg h-32 bg-gray-50 focus:bg-white focus:border-best-navy outline-none transition-colors" placeholder="Brief description of what happened..." value={data.desc} onChange={e => setData({...data, desc: e.target.value})} />
        </div>
        <div className="mt-4 bg-gray-800 text-gray-100 p-4 rounded-lg text-sm font-mono shadow-inner whitespace-pre-wrap">
          {generateSummary()}
        </div>
        <div className="mt-4">
           <Button onClick={() => navigator.clipboard.writeText(generateSummary())}>Copy Report Summary</Button>
        </div>
      </Card>
    </div>
  );
};

const ClockInScreen = () => {
  const [entries, setEntries] = useState(() => JSON.parse(localStorage.getItem('clockins')) || []);
  const [name, setName] = useState('');

  useEffect(() => localStorage.setItem('clockins', JSON.stringify(entries)), [entries]);

  const addEntry = () => {
    if(!name) return;
    setEntries([{ id: Date.now(), name, date: new Date().toLocaleDateString(), resolved: false }, ...entries]);
    setName('');
  };

  const toggleResolve = (id) => {
    setEntries(entries.map(e => e.id === id ? { ...e, resolved: !e.resolved } : e));
  };

  return (
    <div className="p-4 space-y-4 pb-32">
      <Card>
        <div className="flex gap-2">
          <input 
            className="flex-1 p-4 border-2 border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:border-best-navy outline-none" 
            placeholder="Employee Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={addEntry} className="bg-best-navy text-white px-6 rounded-lg font-bold hover:bg-blue-900 active:scale-95 transition-all">Add</button>
        </div>
        <div className="mt-6 pt-4 border-t border-gray-100 flex justify-center">
          <CopyButton text="Did you clock in today? Reply YES/NO." label="Copy Text Reminder" />
        </div>
      </Card>

      <div className="space-y-3">
        <h3 className="font-bold text-gray-500 text-sm uppercase tracking-wide ml-1">Tracker</h3>
        {entries.map(entry => (
          <div key={entry.id} className={`bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between transition-opacity ${entry.resolved ? 'opacity-50 grayscale' : ''}`}>
            <div>
              <p className="font-bold text-best-navy text-lg">{entry.name}</p>
              <p className="text-xs text-gray-500 font-medium">{entry.date}</p>
            </div>
            <button 
              onClick={() => toggleResolve(entry.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider ${entry.resolved ? 'bg-gray-100 text-gray-600' : 'bg-red-100 text-red-700'}`}
            >
              {entry.resolved ? 'DONE' : 'OPEN'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const ContactsScreen = () => {
  const [search, setSearch] = useState('');
  const contacts = [
    { name: 'Payroll (Susan)', phone: '555-0101', role: 'Internal' },
    { name: 'Dr. Smith (City Clinic)', phone: '555-0123', role: 'Clinic' },
    { name: 'Mike (Warehouse Site)', phone: '555-0199', role: 'Supervisor' },
    { name: 'Workers Comp Line', phone: '1-800-555-0000', role: 'Insurance' },
  ];

  const filtered = contacts.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 space-y-4 pb-32">
      <input 
        className="w-full p-4 border-2 border-gray-200 rounded-xl shadow-sm focus:border-best-navy outline-none" 
        placeholder="Search contacts..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      
      <div className="space-y-3">
        {filtered.map((c, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
              <p className="font-bold text-best-navy text-lg">{c.name}</p>
              <p className="text-sm text-gray-500 font-medium">{c.role}</p>
            </div>
            <div className="flex gap-3">
              <a href={`tel:${c.phone}`} className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors">
                <Phone size={20} />
              </a>
              <a href={`sms:${c.phone}`} className="w-12 h-12 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors">
                <MessageSquare size={20} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MessagesScreen = () => {
  const [lang, setLang] = useState('en');
  
  const messages = [
    { id: 1, label: 'Injury Check', en: 'Are you okay? Do you need medical attention?', es: '¿Estás bien? ¿Necesitas atención médica?', cr: 'Èske ou anfòm? Èske ou bezwen swen medikal?' },
    { id: 2, label: 'Clock In', en: 'Please clock in now.', es: 'Por favor, registre su entrada ahora.', cr: 'Tanpri revèy antre kounye a.' },
    { id: 3, label: 'Docs Needed', en: 'Send a photo of your ID.', es: 'Envía una foto de tu identificación.', cr: 'Voye yon foto idantite w.' },
  ];

  return (
    <div className="p-4 space-y-4 pb-32">
      <div className="flex p-1 bg-gray-200 rounded-xl">
        {['en', 'es', 'cr'].map(l => (
          <button 
            key={l}
            onClick={() => setLang(l)}
            className={`flex-1 py-3 font-bold uppercase rounded-lg text-sm transition-all ${lang === l ? 'bg-best-navy text-white shadow-md' : 'text-gray-500 hover:bg-gray-300'}`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {messages.map(m => (
          <Card key={m.id} className="relative">
            <p className="text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">{m.label}</p>
            <p className="text-xl text-best-navy font-medium mb-4 leading-relaxed">{m[lang]}</p>
            <div className="absolute top-4 right-4">
               <CopyButton text={m[lang]} label="Copy" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const OnboardingScreen = () => {
  return (
    <div className="p-4 space-y-4 pb-32">
      <Card className="!border-l-blue-500">
        <h3 className="font-bold text-best-navy mb-4 text-lg">Day 1 Checks</h3>
        {[ 'Employee arrived on time', 'Met with supervisor', 'Has proper PPE/Boots', 'Knows where to park'].map((item, i) => (
           <label key={i} className="flex items-center gap-4 p-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors cursor-pointer">
             <input type="checkbox" className="w-6 h-6 accent-blue-600 rounded" />
             <span className="text-gray-700 font-medium text-lg">{item}</span>
           </label>
        ))}
      </Card>
      
      <Button variant="outline" className="mt-4">
        <ExternalLink size={20} /> Open Onboarding Site
      </Button>
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState('home');

  const menu = [
    { id: 'injury', title: 'Injury at Work', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
    { id: 'clockin', title: 'Missed Clock-In', icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { id: 'onboarding', title: 'First Week Worker', icon: UserPlus, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'contacts', title: 'Who Do I Call', icon: Phone, color: 'text-green-600', bg: 'bg-green-50' },
    { id: 'messages', title: 'Quick Messages', icon: MessageSquare, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const renderScreen = () => {
    switch(screen) {
      case 'injury': return <InjuryScreen />;
      case 'clockin': return <ClockInScreen />;
      case 'contacts': return <ContactsScreen />;
      case 'messages': return <MessagesScreen />;
      case 'onboarding': return <OnboardingScreen />;
      default: return (
        <div className="p-4 grid gap-4 grid-cols-1 pb-32">
          {menu.map(item => (
            <button 
              key={item.id}
              onClick={() => setScreen(item.id)}
              className="bg-white p-6 rounded-2xl border-2 border-transparent hover:border-best-navy shadow-sm transition-all active:scale-95 flex items-center gap-5 text-left group"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center ${item.bg} ${item.color}`}>
                <item.icon size={28} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-best-navy group-hover:text-blue-800">{item.title}</h2>
                <p className="text-sm text-gray-400 font-medium">Tap to open</p>
              </div>
            </button>
          ))}
        </div>
      );
    }
  };

  const getTitle = () => {
    const item = menu.find(m => m.id === screen);
    return item ? item.title : 'BEST Ops Companion';
  };

  return (
    // THIS WRAPPER FORCES THE MOBILE LOOK
    <div className="min-h-screen w-full bg-slate-900 flex justify-center items-start pt-0 sm:pt-10">
      
      {/* PHONE CONTAINER */}
      <div className="w-full max-w-[420px] bg-best-bg min-h-screen sm:min-h-[800px] sm:max-h-[900px] sm:rounded-3xl sm:shadow-2xl sm:overflow-hidden relative flex flex-col font-sans border-0 sm:border-8 sm:border-gray-800">
        
        <Header 
          title={getTitle()} 
          onBack={screen !== 'home' ? () => setScreen('home') : null} 
        />
        
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          {renderScreen()}
        </main>

        {/* Home Indicator (Visual only) */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-1/3 h-1.5 bg-gray-300 rounded-full opacity-50 pointer-events-none"></div>

      </div>
    </div>
  );
}