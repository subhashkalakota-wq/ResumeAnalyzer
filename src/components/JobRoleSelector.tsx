import React from 'react';
import { Search, ChevronDown } from 'lucide-react';

const PREDEFINED_ROLES = [
  "Software Developer",
  "Data Analyst",
  "Java Developer",
  "AI Engineer",
  "Product Manager",
  "UI/UX Designer",
  "DevOps Engineer",
  "Marketing Specialist"
];

interface JobRoleSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export const JobRoleSelector: React.FC<JobRoleSelectorProps> = ({ value, onChange }) => {
  const [isCustom, setIsCustom] = React.useState(false);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <label className="block text-sm font-semibold text-slate-700 uppercase tracking-wider">
        Target Job Role
      </label>
      
      <div className="relative group">
        {!isCustom ? (
          <div className="relative">
            <select
              value={value}
              onChange={(e) => {
                if (e.target.value === "custom") {
                  setIsCustom(true);
                  onChange("");
                } else {
                  onChange(e.target.value);
                }
              }}
              className="w-full p-4 bg-white border-2 border-slate-200 rounded-2xl appearance-none focus:border-brand-500 outline-none transition-all cursor-pointer font-medium text-slate-800 pr-12"
            >
              <option value="" disabled>Select a role...</option>
              {PREDEFINED_ROLES.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
              <option value="custom">+ Enter Custom Role</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
          </div>
        ) : (
          <div className="relative flex gap-2">
            <div className="relative flex-1">
              <input
                autoFocus
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="e.g. Senior Cloud Architect"
                className="w-full p-4 pl-12 bg-white border-2 border-brand-500 rounded-2xl outline-none transition-all font-medium text-slate-800"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-500" size={20} />
            </div>
            <button
              onClick={() => {
                setIsCustom(false);
                onChange("");
              }}
              className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
            >
              Back to list
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
