
import React, { useState } from 'react';

interface ContactFormProps {
  onBack?: () => void;
}

interface FloatingInputProps {
  label: string;
  id: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}

const FloatingInput: React.FC<FloatingInputProps> = ({ label, id, value, onChange, type = 'text', placeholder = '' }) => {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <div className="relative mb-6">
      <input
        id={id}
        type={type}
        value={value}
        placeholder={isFocused ? placeholder : ''}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`w-full bg-white/50 dark:bg-white/5 border-b-2 outline-none py-4 px-1 transition-all duration-300 peer font-bold text-dark dark:text-white
          ${isFocused || value ? 'border-dark dark:border-purple-accent' : 'border-gray-200 dark:border-white/10'}
        `}
        required={id !== 'phone'}
      />
      <label
        htmlFor={id}
        className={`absolute left-1 transition-all duration-300 pointer-events-none font-bold uppercase tracking-widest text-[10px]
          ${isFocused || value 
            ? '-top-3 text-dark dark:text-purple-accent' 
            : 'top-4 text-gray-400 dark:text-gray-500'
          }
        `}
      >
        {label}
      </label>
    </div>
  );
};

const ContactForm: React.FC<ContactFormProps> = ({ onBack }) => {
  const [form, setForm] = useState({
    name: '',
    businessType: '',
    phone: '',
    goal: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Irfan!%0A%0A*Name:* ${form.name}%0A*Phone:* ${form.phone}%0A*Business Type:* ${form.businessType}%0A*Goal:* ${form.goal}%0A%0AI'd like to discuss a growth strategy for my business.`;
    window.open(`https://wa.me/919360721647?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-24 px-6 relative">
      <div className="fixed top-8 left-8 md:top-12 md:left-12 z-[50] flex items-center gap-8">
        <div className="text-left overflow-hidden cursor-pointer" onClick={onBack}>
          <span className="block text-3xl font-normal text-dark dark:text-white font-norican hover:text-purple-accent transition-colors duration-500 whitespace-nowrap">Irfan Basha</span>
          <div className="flex items-center gap-2 mt-1">
            <span className="block text-[8px] font-bold text-gray-400 dark:text-gray-500 tracking-[0.4em] uppercase">Growth Partner</span>
          </div>
        </div>
        
        {onBack && (
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-dark dark:hover:text-white transition-all group pt-2"
          >
            <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path d="M15 19l-7-7 7-7" /></svg>
            Back to Home
          </button>
        )}
      </div>

      <div className="max-w-4xl w-full">
        <div className="bg-white dark:bg-white/5 border-2 border-dark/5 dark:border-white/5 p-8 md:p-16 rounded-[3.5rem] shadow-2xl shadow-black/5 dark:shadow-purple-accent/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-accent/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          
          <div className="text-center mb-12 relative">
            <div className="inline-block p-4 bg-dark dark:bg-purple-accent text-white rounded-[2rem] mb-8 shadow-2xl shadow-black/20">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tight text-dark dark:text-white uppercase">Ready to scale?</h2>
            <p className="text-purple-accent font-black text-xs md:text-sm uppercase tracking-[0.4em] mb-12 animate-pulse">
              let's connect
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10 relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              <FloatingInput 
                id="name" 
                label="Your Name" 
                value={form.name} 
                onChange={(v: string) => setForm({...form, name: v})} 
              />
              <FloatingInput 
                id="businessType" 
                label="Business Name/Type" 
                value={form.businessType} 
                onChange={(v: string) => setForm({...form, businessType: v})} 
              />
            </div>

            <FloatingInput 
              id="phone" 
              label="Number (Optional)" 
              type="tel"
              placeholder="+91 00000 00000"
              value={form.phone} 
              onChange={(v: string) => setForm({...form, phone: v})} 
            />
            
            <FloatingInput 
              id="goal" 
              label="Tell me your growth goal" 
              value={form.goal} 
              onChange={(v: string) => setForm({...form, goal: v})} 
            />

            <button
              type="submit"
              className="w-full h-20 bg-dark dark:bg-purple-accent text-white rounded-3xl font-black text-xl uppercase tracking-[0.2em] hover:bg-purple-accent dark:hover:bg-white dark:hover:text-dark hover:scale-[1.01] active:scale-[0.98] transition-all shadow-2xl shadow-black/20 flex items-center justify-center gap-4 group"
            >
              Let's connect
              <svg className="w-6 h-6 transition-transform group-hover:translate-x-1" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.747-2.874-2.512-2.96-2.626-.087-.114-.694-.925-.694-1.769 0-.844.434-1.258.589-1.425.155-.167.339-.209.452-.209s.226.004.323.008c.105.004.244-.04.382.296.144.35.494 1.208.536 1.293.042.085.07.184.014.296-.056.113-.085.184-.17.282-.085.099-.177.221-.254.296-.085.085-.177.177-.077.35.101.17.447.737.958 1.192.658.585 1.21.767 1.38.852.17.085.269.071.37-.043.102-.113.438-.511.554-.682.114-.17.23-.142.386-.085.156.056.989.467 1.159.553.17.085.283.127.326.198.04.07.04.406-.104.811zM12.1 3c5.07 0 9.2 4.13 9.2 9.2s-4.13 9.2-9.2 9.2-9.2-4.13-9.2-9.2 4.13-9.2 9.2-9.2z" /></svg>
            </button>
            
            <p className="text-center text-[10px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-[0.4em]">
              Instant WhatsApp Redirect
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
