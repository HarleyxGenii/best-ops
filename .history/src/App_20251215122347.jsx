import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, Clock, UserPlus, Phone, MessageSquare, 
  ChevronLeft, Copy, Check, Save, ExternalLink 
} from 'lucide-react';

// --- SHARED UI COMPONENTS ---

const Header = ({ title, onBack }) => (
  <div className="bg-best-navy text-white p-4 sticky top-0 z-10 shadow-md flex items-center">
    {onBack && (
      <button onClick={onBack} className="mr-3 p-1 hover:bg-white/10 rounded-full">
        <ChevronLeft size={28} />
      </button>
    )}
    <h1 className="text-xl font-bold tracking-wide flex-1">{title}</h1>
    <div className="w-8 h-8 rounded-full bg-best-gold flex items-center justify-center text-best-navy font-bold text-xs">
      B
    </div>
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-5 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className = "" }) => {
  const baseStyle = "w-full py-4 rounded-lg font-bold text-lg active:scale-95 transition-transform flex items-center justify-center gap-2";
  const styles = {
    primary: "bg-best-gold text-best-navy shadow-sm hover:bg-yellow-400",
    secondary: "bg-best-navy text-white shadow-sm hover:bg-blue-900",
    outline: "border-2 border-best-navy text-best-navy hover:bg-gray-50",
    danger: "bg-red-100 text-red-700 border border-red-200"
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
      className={`px-3 py-2 rounded text-sm font-semibold flex items-center gap-2 transition-colors ${copied ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}
    >
      {copied ? <Check size={16}/> : <Copy size={16}/>}
      {copied ? 'Copied' : label}
    </button>
  );
};

// --- SCREENS ---

// 1. INJURY SCREEN
const InjuryScreen = () => {
  const [data, setData] = useState({
    name: '', time: new Date().toLocaleTimeString(), location: '', part: '', desc: ''
  });

  const generateSummary = () => {
    return `INCIDENT REPORT\nName: ${data.name}\nTime: ${data.time}\nLoc: ${data.location}\nInjury: ${data.part}\nDetails: ${data.desc}`;
  };

  return (
    <div className="space-y-4 p-4 pb-20">
      <Card>
        <h2 className="text-best-navy font-bold text-lg mb-4 flex items-center gap-2">
          <AlertTriangle className="text-red-500" /> Immediate Checklist
        </h2>
        <div className="space-y-3">
          {['Is the area safe?', 'Is medical aid called?', 'Witnesses identified?'].map((item, i) => (
            <label key={i} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
              <input type="checkbox" className="w-5 h-5 accent-best-navy" />
              <span className="text-best-text">{item}</span>
            </label>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-bold text-best-navy mb-3">Incident Details</h3>
        <div className="space-y-3">
          <input className="w-full p-3 border rounded-lg" placeholder="Employee Name" value={data.name} onChange={e => setData({...data, name: e.target.value})} />
          <input className="w-full p-3 border rounded-lg" placeholder="Location/Site" value={data.location} onChange={e => setData({...data, location: e.target.value})} />
          <input className="w-full p-3 border rounded-lg" placeholder="Body Part" value={data.part} onChange={e => setData({...data, part: e.target.value})} />
          <textarea className="w-full p-3 border rounded-lg h-24" placeholder="Brief description of what happened..." value={data.desc} onChange={e => setData({...data, desc: e.target.value})} />
        </div>
        <div className="mt-4 bg-gray-100 p-3 rounded text-sm font-mono text-gray-700 whitespace-pre-wrap">
          {generateSummary()}
        </div>
        <div className="mt-3">
           <Button onClick={() => navigator.clipboard.writeText(generateSummary())}>Copy Summary</Button>
        </div>
      </Card>

      <Card>
        <h3 className="font-bold text-best-navy mb-3">Quick Actions</h3>
        <div className="space-y-2">
          <CopyButton text="Are you safe right now? Reply YES/NO." label="Msg: Safety Check" />
          <CopyButton text="Please confirm you are at the clinic. Send photo of discharge papers." label="Msg: Clinic Check" />
        </div>
      </Card>
    </div>
  );
};

// 2. MISSED CLOCK-IN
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
    <div className="p-4 space-y-4 pb-20">
      <Card>
        <div className="flex gap-2">
          <input 
            className="flex-1 p-3 border rounded-lg" 
            placeholder="Employee Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={addEntry} className="bg-best-navy text-white px-4 rounded-lg font-bold">Add</button>
        </div>
        <div className="mt-4 pt-4 border-t">
          <CopyButton text="Did you clock in today? Reply YES/NO." label="Copy Reminder Text" />
        </div>
      </Card>

      <div className="space-y-2">
        <h3 className="font-bold text-gray-500 text-sm uppercase tracking-wide">Today's Issues</h3>
        {entries.map(entry => (
          <Card key={entry.id} className={`flex items-center justify-between p-3 ${entry.resolved ? 'opacity-60 bg-gray-50' : ''}`}>
            <div>
              <p className="font-bold text-best-text">{entry.name}</p>
              <p className="text-xs text-gray-500">{entry.date}</p>
            </div>
            <button 
              onClick={() => toggleResolve(entry.id)}
              className={`px-3 py-1 rounded-full text-xs font-bold ${entry.resolved ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
            >
              {entry.resolved ? 'RESOLVED' : 'OPEN'}
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
};

// 3. CONTACTS
const ContactsScreen = () => {
  const [search, setSearch] = useState('');
  // Seed data
  const contacts = [
    { name: 'Payroll (Susan)', phone: '555-0101', role: 'Internal' },
    { name: 'Dr. Smith (City Clinic)', phone: '555-0123', role: 'Clinic' },
    { name: 'Mike (Warehouse Site)', phone: '555-0199', role: 'Supervisor' },
    { name: 'Workers Comp Line', phone: '1-800-555-0000', role: 'Insurance' },
  ];

  const filtered = contacts.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 space-y-4 pb-20">
      <input 
        className="w-full p-3 border rounded-lg shadow-sm" 
        placeholder="Search contacts..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      
      <div className="space-y-3">
        {filtered.map((c, i) => (
          <Card key={i} className="flex items-center justify-between">
            <div>
              <p className="font-bold text-best-navy">{c.name}</p>
              <p className="text-sm text-gray-500">{c.role}</p>
            </div>
            <div className="flex gap-2">
              <a href={`tel:${c.phone}`} className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center">
                <Phone size={18} />
              </a>
              <a href={`sms:${c.phone}`} className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center">
                <MessageSquare size={18} />
              </a>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// 4. MESSAGES
const MessagesScreen = () => {
  const [lang, setLang] = useState('en');
  
  const messages = [
    { id: 1, label: 'Injury Check', en: 'Are you okay? Do you need medical attention?', es: '¿Estás bien? ¿Necesitas atención médica?', cr: 'Èske ou anfòm? Èske ou bezwen swen medikal?' },
    { id: 2, label: 'Clock In', en: 'Please clock in now.', es: 'Por favor, registre su entrada ahora.', cr: 'Tanpri revèy antre kounye a.' },
    { id: 3, label: 'Docs Needed', en: 'Send a photo of your ID.', es: 'Envía una foto de tu identificación.', cr: 'Voye yon foto idantite w.' },
  ];

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex p-1 bg-white rounded-lg border">
        {['en', 'es', 'cr'].map(l => (
          <button 
            key={l}
            onClick={() => setLang(l)}
            className={`flex-1 py-2 font-bold uppercase rounded ${lang === l ? 'bg-best-navy text-white' : 'text-gray-500'}`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {messages.map(m => (
          <Card key={m.id}>
            <p className="text-xs font-bold text-gray-400 uppercase mb-1">{m.label}</p>
            <p className="text-lg text-best-navy font-medium mb-3">{m[lang]}</p>
            <div className="flex gap-2">
               <CopyButton text={m[lang]} label="Copy Message" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// 5. FIRST WEEK
const OnboardingScreen = () => {
  return (
    <div className="p-4 space-y-4 pb-20">
      <Card className="bg-blue-50 border-blue-100">
        <h3 className="font-bold text-best-navy mb-2">Day 1 Checks</h3>
        {[ 'Employee arrived on time', 'Met with supervisor', 'Has proper PPE/Boots', 'Knows where to park'].map((item, i) => (
           <label key={i} className="flex items-center gap-3 p-2 border-b border-blue-100 last:border-0">
             <input type="checkbox" className="w-5 h-5 accent-best-navy" />
             <span className="text-best-text">{item}</span>
           </label>
        ))}
      </Card>
      
      <Button variant="outline">
        <ExternalLink size={20} /> Open Onboarding Site
      </Button>
    </div>
  );
};


// --- MAIN APP ORCHESTRATOR ---

export default function App() {
  const [screen, setScreen] = useState('home');

  const menu = [
    { id: 'injury', title: 'Injury at Work', icon: AlertTriangle, color: 'bg-red-50 text-red-600 border-red-100' },
    { id: 'clockin', title: 'Missed Clock-In', icon: Clock, color: 'bg-yellow-50 text-yellow-600 border-yellow-100' },
    { id: 'onboarding', title: 'First Week Worker', icon: UserPlus, color: 'bg-blue-50 text-blue-600 border-blue-100' },
    { id: 'contacts', title: 'Who Do I Call', icon: Phone, color: 'bg-green-50 text-green-600 border-green-100' },
    { id: 'messages', title: 'Quick Messages', icon: MessageSquare, color: 'bg-purple-50 text-purple-600 border-purple-100' },
  ];

  const renderScreen = () => {
    switch(screen) {
      case 'injury': return <InjuryScreen />;
      case 'clockin': return <ClockInScreen />;
      case 'contacts': return <ContactsScreen />;
      case 'messages': return <MessagesScreen />;
      case 'onboarding': return <OnboardingScreen />;
      default: return (
        <div className="p-4 grid gap-4 grid-cols-1 pb-20">
          {menu.map(item => (
            <button 
              key={item.id}
              onClick={() => setScreen(item.id)}
              className={`p-6 rounded-xl border-2 flex items-center gap-4 shadow-sm transition-transform active:scale-95 text-left ${item.color}`}
            >
              <item.icon size={32} />
              <div>
                <h2 className="text-xl font-bold text-best-navy">{item.title}</h2>
                <p className="text-sm opacity-80 text-gray-600">Tap to open tool</p>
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
    <div className="min-h-screen bg-best-bg text-best-text font-sans selection:bg-best-gold selection:text-best-navy">
      <Header 
        title={getTitle()} 
        onBack={screen !== 'home' ? () => setScreen('home') : null} 
      />
      <main className="max-w-md mx-auto">
        {renderScreen()}
      </main>
    </div>
  );
}