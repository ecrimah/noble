import React, { useState } from 'react';
import { LeadData } from '../types';

interface LeadFormProps {
  onSubmit: (data: LeadData) => void;
  onCancel: () => void;
}

const LeadForm: React.FC<LeadFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<LeadData>({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative group">
        <input
          type="text"
          placeholder="Complete Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:border-brand-gold focus:bg-white/10 focus:ring-1 focus:ring-brand-gold outline-none transition-all duration-300 font-light text-sm"
          required
        />
      </div>
      <div className="relative group">
        <input
          type="email"
          placeholder="Corporate Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:border-brand-gold focus:bg-white/10 focus:ring-1 focus:ring-brand-gold outline-none transition-all duration-300 font-light text-sm"
          required
        />
      </div>
      <div className="relative group">
        <textarea
          placeholder="Operational Requirements..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={3}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:border-brand-gold focus:bg-white/10 focus:ring-1 focus:ring-brand-gold outline-none resize-none transition-all duration-300 font-light text-sm"
          required
        />
      </div>
      <div className="flex gap-3 pt-4 w-full">
        <button
          type="button"
          onClick={onCancel}
          className="flex-shrink-0 w-24 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest text-white/50 border border-white/10 hover:bg-white/5 hover:text-white transition-all duration-300"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 bg-brand-gold text-brand-navy py-3.5 px-4 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-widest hover:bg-white hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(251,191,36,0.3)] transition-all duration-300"
        >
          Submit Protocol
        </button>
      </div>
    </form>
  );
};

export default LeadForm;

