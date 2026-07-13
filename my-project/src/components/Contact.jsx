import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Contact() {
  return (
    <div className="w-full flex flex-col gap-12 pb-12 text-right">
      
      {/* 1. البانر العلوي (Hero Banner) */}
      <div className="relative h-[35vh] w-full flex items-center justify-center rounded-2xl overflow-hidden shadow-lg border border-[#1E3E62]">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat filter brightness-[0.25]"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80')` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/90 via-transparent to-transparent"></div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center"
        >
          <h1 className="text-5xl font-serif font-bold text-white tracking-wide mb-2">اتصل بنا</h1>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
          <p className="text-gray-300 mt-3 text-base md:text-lg font-light max-w-xl px-4">
            يسعدنا تواصلكم معنا للاستشارات والخدمات القانونية
          </p>
        </motion.div>
      </div>

      <div className="max-w-3xl mx-auto w-full px-4 flex flex-col gap-6">
        
        <div className="text-center md:text-right mb-4">
          <h2 className="text-2xl font-bold text-[#0B192C] mb-2">يمكنكم التواصل عن طريق:</h2>
          <div className="w-16 h-1 bg-[#D4AF37] rounded-full md:mr-0 mx-auto"></div>
        </div>

        <motion.a 
          whileHover={{ y: -4 }}
          href="tel:01227576077" 
          className="flex items-center gap-4 bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:border-[#1E3E62] hover:shadow-md transition-all group"
        >
          <div className="p-3 bg-[#0B192C]/5 text-[#1E3E62] group-hover:bg-[#0B192C] group-hover:text-white rounded-xl transition-all">
            <FaPhoneAlt className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-xs text-gray-400 font-medium mb-1">الاتصال تليفونياً:</span>
            <span className="text-xl font-bold text-[#0B192C] font-mono tracking-wide">01227576077</span>
          </div>
        </motion.a>

        <motion.a 
          whileHover={{ y: -4 }}
          href="https://wa.me/201227576077" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center gap-4 bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:border-green-500 hover:shadow-md transition-all group"
        >
          <div className="p-3 bg-green-50 text-green-500 group-hover:bg-green-500 group-hover:text-white rounded-xl transition-all">
            <FaWhatsapp className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-xs text-gray-400 font-medium mb-1">او عن طريق الواتس اب:</span>
            <span className="text-xl font-bold text-[#0B192C] font-mono tracking-wide">01227576077</span>
          </div>
        </motion.a>

        <motion.a 
          whileHover={{ y: -4 }}
          href="mailto:info@ehtekam.com" 
          className="flex items-center gap-4 bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:border-[#D4AF37] hover:shadow-md transition-all group"
        >
          <div className="p-3 bg-amber-50 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-white rounded-xl transition-all">
            <FaEnvelope className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-xs text-gray-400 font-medium mb-1">او عبر البريد الالكتروني:</span>
            <span className="text-xl font-bold text-[#0B192C] font-mono">info@ehtekam.com</span>
          </div>
        </motion.a>

        <motion.a 
          whileHover={{ y: -4 }}
          href="https://maps.app.goo.gl/gujzGKyfposKA5oD7" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center gap-4 bg-[#0B192C] p-6 rounded-xl shadow-lg hover:bg-[#1E3E62] transition-all group"
        >
          <div className="p-3 bg-white/10 text-[#D4AF37] rounded-xl">
            <FaMapMarkerAlt className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <span className="block text-xs text-gray-300 font-light mb-1">location:</span>
            <span className="text-sm md:text-base font-bold text-white underline break-all font-mono">
              https://maps.app.goo.gl/gujzGKyfposKA5oD7
            </span>
          </div>
        </motion.a>

      </div>

    </div>
  );
}