// A simple wrapper for localStorage to handle your app data
const KEYS = {
  INJURIES: 'best_injuries',
  TIMECLOCK: 'best_timeclock_issues',
  EMPLOYEES: 'best_onboarding_employees',
  CONTACTS: 'best_contacts',
  LIABILITY: 'best_property_risk_reports' // <--- NEW KEY
};

// Helper to get data
export const getData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

// Helper to save data
export const saveData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// INJURY HELPERS
export const saveInjury = (injury) => {
  const current = getData(KEYS.INJURIES);
  const newRecord = { 
    ...injury, 
    id: Date.now(), 
    createdAt: new Date().toISOString(),
    status: injury.status || 'Open' 
  };
  saveData(KEYS.INJURIES, [newRecord, ...current]);
  return newRecord;
};

// TIME CLOCK HELPERS
export const saveTimeClockIssue = (issue) => {
  const current = getData(KEYS.TIMECLOCK);
  const newRecord = {
    ...issue,
    id: Date.now(),
    createdAt: new Date().toISOString()
  };
  saveData(KEYS.TIMECLOCK, [newRecord, ...current]);
  return newRecord;
};

// ONBOARDING HELPERS
export const getEmployeeOnboarding = (name) => {
  const employees = getData(KEYS.EMPLOYEES);
  return employees.find(e => e.name.toLowerCase() === name.toLowerCase());
};

export const saveEmployeeOnboarding = (employeeData) => {
  const employees = getData(KEYS.EMPLOYEES);
  const filtered = employees.filter(e => e.name.toLowerCase() !== employeeData.name.toLowerCase());
  saveData(KEYS.EMPLOYEES, [...filtered, employeeData]);
};

// NEW: PROPERTY / RISK HELPER
export const saveLiabilityReport = (report) => {
  const current = getData(KEYS.LIABILITY);
  const newRecord = {
    ...report,
    id: Date.now(),
    createdAt: new Date().toISOString()
  };
  saveData(KEYS.LIABILITY, [newRecord, ...current]);
  return newRecord;
};