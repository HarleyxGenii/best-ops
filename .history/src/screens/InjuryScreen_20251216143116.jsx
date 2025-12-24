import React, { useState } from 'react';

const InjuryScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    injuryType: 'Strain', // Feature 3: Dropdown default
    status: 'Clinic',     // Feature 3: Status selector
    witness: '',          // Feature 3: Witness
    supervisorNotified: false, // Feature 3: Toggle
    notes: '',
    photo: null           // Feature 3: Photo placeholder
  });

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFormData({ ...formData, photo: e.target.files[0].name });
    }
  };

  const generateReport = () => {
    const text = `INCIDENT REPORT\nName: ${formData.name}\nType: ${formData.injuryType}\nStatus: ${formData.status}\nWitness: ${formData.witness}\nSupervisor Notified: ${formData.supervisorNotified ? 'Yes' : 'No'}\nNotes: ${formData.notes}`;
    return text;
  };

  // Feature 4: Export Actions
  const handleEmail = () => {
    const subject = `Injury Report: ${formData.name}`;
    const body = encodeURIComponent(generateReport());
    window.location.href = `mailto:safety@best-ops.com?subject=${subject}&body=${body}`;
  };

  const handleSMS = () => {
     // Note: formatting depends on OS, usually 'sms:&body=' or 'sms:?body='
    const body = encodeURIComponent(generateReport());
    window.location.href = `sms:?&body=${body}`;
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([generateReport()], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${formData.name || 'incident'}_report.txt`;
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold">Injury Screen</h2>
      
      {/* Feature 3: Better Data Capture */}
      <input 
        className="w-full p-2 border rounded" 
        placeholder="Employee Name"
        value={formData.name}
        onChange={e => setFormData({...formData, name: e.target.value})}
      />

      <div className="grid grid-cols-2 gap-2">
        <select 
          className="p-2 border rounded"
          value={formData.injuryType}
          onChange={e => setFormData({...formData, injuryType: e.target.value})}
        >
          <option value="Strain">Strain</option>
          <option value="Sprain">Sprain</option>
          <option value="Cut">Cut/Laceration</option>
          <option value="Fall">Slip/Fall</option>
        </select>

        <select 
          className="p-2 border rounded"
          value={formData.status}
          onChange={e => setFormData({...formData, status: e.target.value})}
        >
          <option value="Sent Home">Sent Home</option>
          <option value="Clinic">Sent to Clinic</option>
          <option value="ER">Sent to ER</option>
        </select>
      </div>

      <input 
        className="w-full p-2 border rounded" 
        placeholder="Witness Name & Phone"
        value={formData.witness}
        onChange={e => setFormData({...formData, witness: e.target.value})}
      />

      <div className="flex items-center space-x-2">
        <input 
          type="checkbox" 
          id="supNotify"
          checked={formData.supervisorNotified}
          onChange={e => setFormData({...formData, supervisorNotified: e.target.checked})}
        />
        <label htmlFor="supNotify">Supervisor Notified?</label>
      </div>

      <div className="border-dashed border-2 p-4 text-center text-gray-500">
        <label className="cursor-pointer">
          {formData.photo ? `File Selected: ${formData.photo}` : "+ Upload Photo"}
          <input type="file" className="hidden" onChange={handleFileChange} />
        </label>
      </div>

      <textarea 
        className="w-full p-2 border rounded" 
        rows="3" 
        placeholder="Incident Details..."
        value={formData.notes}
        onChange={e => setFormData({...formData, notes: e.target.value})}
      />

      {/* Feature 4: Action Buttons */}
      <div className="flex gap-2">
        <button onClick={handleDownload} className="flex-1 bg-gray-200 p-2 rounded">⬇ .TXT</button>
        <button onClick={handleEmail} className="flex-1 bg-blue-100 p-2 rounded">✉ Email</button>
        <button onClick={handleSMS} className="flex-1 bg-green-100 p-2 rounded">💬 SMS</button>
      </div>
    </div>
  );
};

export default InjuryScreen;