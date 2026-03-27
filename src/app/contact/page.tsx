"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail } from "lucide-react";

const contactCards = [
  { 
    id: "location",
    icon: <MapPin className="w-5 h-5 text-indigo-400" />, 
    title: "Location", 
    value: "st jsx academy" 
  },
  { 
    id: "phone",
    icon: <Phone className="w-5 h-5 text-indigo-400" />, 
    title: "Phone", 
    value: "0000011111" 
  },
  { 
    id: "email",
    icon: <Mail className="w-5 h-5 text-indigo-400" />, 
    title: "Email", 
    value: "admissions@institution.edu" 
  },
];

const CustomInput = ({ 
  id, 
  label, 
  type = "text", 
  placeholder, 
  isTextArea = false, 
  focusedField, 
  setFocusedField 
}: any) => {
  const isFocused = focusedField === id;

  return (
    <div className="relative flex flex-col gap-1 w-full">
      <label 
        htmlFor={id} 
        className={`text-xs uppercase tracking-wider font-semibold transition-colors duration-300 ${isFocused ? "text-indigo-400" : "text-white/40"}`}
      >
        {label}
      </label>
      {isTextArea ? (
        <textarea
          id={id}
          rows={4}
          onFocus={() => setFocusedField(id)}
          onBlur={() => setFocusedField(null)}
          placeholder={placeholder}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 resize-none shadow-inner"
        />
      ) : (
        <input
          id={id}
          type={type}
          onFocus={() => setFocusedField(id)}
          onBlur={() => setFocusedField(null)}
          placeholder={placeholder}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 shadow-inner"
        />
      )}
    </div>
  );
};

export default function ContactPage() {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-black pt-32 pb-24 px-4 overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-24 relative z-10">
        
        {/* Split Screen Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* LEFT SIDE: The Invitation & Cards */}
          <div className="flex flex-col">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs uppercase tracking-[0.3em] font-semibold text-indigo-400 mb-6"
            >
              Get in Touch
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-8"
            >
              Start Your Journey <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                With Us.
              </span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-lg font-light leading-relaxed mb-12 max-w-md"
            >
              Whether you have questions about our academic streams, want to visit the campus, or are ready to apply—our admissions team is here to guide you.
            </motion.p>

            {/* Elegant Contact Cards */}
            <div className="flex flex-col gap-4">
              {contactCards.map((card, idx) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-indigo-500/50 hover:bg-white/10 transition-colors duration-500 group flex items-center gap-5 cursor-default"
                >
                  <div className="w-12 h-12 rounded-full bg-black/50 border border-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1 tracking-wide">{card.title}</h3>
                    <p className="text-white/60 font-light text-sm">{card.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: The Portal (Magnetic Form) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
            className="w-full"
          >
            <div className="relative p-8 md:p-10 rounded-[2rem] bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
              
              <h2 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-6">
                Send an Inquiry
              </h2>

              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CustomInput id="firstName" label="First Name" placeholder="Jane" focusedField={focusedField} setFocusedField={setFocusedField} />
                  <CustomInput id="lastName" label="Last Name" placeholder="Doe" focusedField={focusedField} setFocusedField={setFocusedField} />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CustomInput id="email" label="Email Address" type="email" placeholder="jane@example.com" focusedField={focusedField} setFocusedField={setFocusedField} />
                  <CustomInput id="phone" label="Phone Number" type="tel" placeholder="0000011111" focusedField={focusedField} setFocusedField={setFocusedField} />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="course" className={`text-xs uppercase tracking-wider font-semibold transition-colors duration-300 ${focusedField === 'course' ? "text-indigo-400" : "text-white/40"}`}>
                    Course of Interest
                  </label>
                  <select 
                    id="course"
                    onFocus={() => setFocusedField('course')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 appearance-none shadow-inner"
                  >
                    <option value="" className="bg-slate-900">Select a course</option>
                    <option value="pcmb" className="bg-slate-900">Science (PCMB)</option>
                    <option value="pcmc" className="bg-slate-900">Science (PCMC)</option>
                    <option value="ceba" className="bg-slate-900">Commerce (CEBA)</option>
                  </select>
                </div>

                <CustomInput id="message" label="Your Message" isTextArea placeholder="How can we help you?" focusedField={focusedField} setFocusedField={setFocusedField} />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="mt-4 w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] transition-shadow duration-300 flex items-center justify-center gap-3 group"
                >
                  <span>Submit Application</span>
                  <motion.div
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  >
                    <Send className="w-4 h-4" />
                  </motion.div>
                </motion.button>
              </form>
            </div>
          </motion.div>

        </div>

        {/* BOTTOM SECTION: Full-width localized map */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full flex flex-col gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-[1px] bg-white/20" />
            <h3 className="text-xs uppercase tracking-widest text-white/50 font-semibold">
              Find Us on Campus
            </h3>
            <div className="flex-1 h-[1px] bg-white/10" />
          </div>
          
          <div className="w-full h-[500px] rounded-[2rem] overflow-hidden border border-white/10 relative group">
            {/* Dark overlay that fades on hover to reveal the map color */}
            <div className="absolute inset-0 pointer-events-none transition-opacity duration-700 bg-black/20 group-hover:bg-transparent z-10" />
            
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15555.27506259062!2d74.84779695!3d12.87196025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35a4bc0321a69%3A0x6331a982cbcc61bf!2sSt.%20Aloysius%20Pre-University%20College%20-%20Mangaluru!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="100%"
              className="absolute inset-0 transition-all duration-700 filter grayscale-[80%] contrast-120 group-hover:grayscale-0"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="st jsx academy"
            />
          </div>
        </motion.div>

      </div>
    </div>
  );
}
