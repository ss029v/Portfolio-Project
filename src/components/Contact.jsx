import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Send, Loader2, CheckCircle, AlertTriangle } from "lucide-react";
import { PERSONAL_DETAILS } from '../data';

export const Contact = () => {
  const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ isSubmitting: false, result: null });

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.isSubmitting) return;
    if (!WEB3FORMS_ACCESS_KEY) { setStatus({ isSubmitting: false, result: "error" }); return; }
    
    setStatus({ isSubmitting: true, result: null });
    const data = JSON.stringify({ ...formData, access_key: WEB3FORMS_ACCESS_KEY, subject: `Portfolio: ${formData.name}` });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: data
      });
      const result = await response.json();
      if (result.success) {
        setStatus({ isSubmitting: false, result: "success" });
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus(prev => ({ ...prev, result: null })), 5000);
      } else { setStatus({ isSubmitting: false, result: "error" }); }
    } catch { setStatus({ isSubmitting: false, result: "error" }); }
  };

  const inputClasses = "w-full bg-void-800 border-b border-white/10 px-0 py-4 text-white placeholder-gray-600 focus:border-scarlet-500 focus:outline-none transition-all";

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="glass-panel rounded-3xl overflow-hidden p-10 md:p-16">
          
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-black text-white mb-6">{PERSONAL_DETAILS.contact.heading}</h2>
              <p className="text-gray-400 mb-12 text-lg">{PERSONAL_DETAILS.contact.subHeading}</p>
              
              <div className="flex flex-col space-y-6">
                 <InfoItem icon={<Mail size={20} />} label="Email" link={`mailto:${PERSONAL_DETAILS.contact.email}`} text={PERSONAL_DETAILS.contact.email} />
                 <InfoItem icon={<Linkedin size={20} />} label="LinkedIn" link={PERSONAL_DETAILS.contact.linkedin} text={PERSONAL_DETAILS.contact.linkedinLabel} />
                 <InfoItem icon={<Github size={20} />} label="GitHub" link={PERSONAL_DETAILS.contact.github} text={PERSONAL_DETAILS.contact.githubLabel} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
               <div><input type="text" name="name" value={formData.name} onChange={handleChange} className={inputClasses} placeholder="NAME" required /></div>
               <div><input type="email" name="email" value={formData.email} onChange={handleChange} className={inputClasses} placeholder="EMAIL" required /></div>
               <div><textarea rows="4" name="message" value={formData.message} onChange={handleChange} className={`${inputClasses} resize-none`} placeholder="MESSAGE" required /></div>

               <button type="submit" disabled={status.isSubmitting} className="w-full bg-white text-void-900 font-bold py-4 px-8 rounded-lg hover:bg-scarlet-500 hover:text-white transition-all flex items-center justify-center gap-2 disabled:bg-gray-800 disabled:text-gray-500">
                  {status.isSubmitting ? <><Loader2 className="animate-spin" size={20} /> INITIALIZING...</> : <><Send size={18} /> TRANSMIT MESSAGE</>}
               </button>

               <AnimatePresence>
                  {status.result && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-4 rounded text-center font-bold ${status.result === "success" ? "text-green-400" : "text-red-400"}`}>
                      {status.result === "success" ? "TRANSMISSION SUCCESSFUL" : "TRANSMISSION FAILED"}
                    </motion.div>
                  )}
               </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const InfoItem = ({ icon, label, link, text }) => (
  <div className="flex items-center gap-4 group">
    <div className="p-3 bg-white/5 rounded-full text-gray-400 group-hover:bg-scarlet-500 group-hover:text-white transition-colors">{icon}</div>
    <div>
      <p className="text-xs text-gray-500 font-bold uppercase">{label}</p>
      <a href={link} target="_blank" rel="noopener noreferrer" className="text-white hover:text-scarlet-500 transition-colors font-medium">{text}</a>
    </div>
  </div>
);

export default Contact;