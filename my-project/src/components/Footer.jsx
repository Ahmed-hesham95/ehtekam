import React from 'react';
import { motion } from 'framer-motion';
import { FaRegClock, FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaPhoneAlt } from 'react-icons/fa';

export default function Footer() {
  const socialIcons = [
    { icon: <FaFacebookF className="w-5 h-5" />, link: "https://www.facebook.com/profile.php?id=61555821081842&mibextid=wwXIfr&rdid=1shJCOjrYp758uOf&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1GvmiGdikX%2F%3Fmibextid%3DwwXIfr#" },
    { icon: <FaInstagram className="w-5 h-5" />, link: "https://www.instagram.com/ehtekam_law_firm" },
    { icon: <FaTwitter className="w-5 h-5" />, link: "https://x.com/ehtekamjo" },
    { icon: <FaLinkedinIn className="w-5 h-5" />, link: "https://www.linkedin.com/in/ehtekam-law-firm-2b49b9364/" }
  ];

  return (
    <footer className="bg-[#0B192C] text-white border-t border-[#1E3E62] w-full">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 items-center text-center md:text-right">
        
        <div className="bg-[#D4AF37] text-[#0B192C] py-6 px-4 rounded-lg shadow-md h-full flex items-center justify-center">
          <h2 className="text-3xl font-serif font-bold tracking-wide">Ehtekam</h2>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 h-full border-b md:border-b-0 md:border-l border-[#1E3E62] pb-6 md:pb-0">
          <div className="bg-[#1E3E62] p-3 rounded-full text-[#D4AF37] flex items-center justify-center">
            <FaPhoneAlt className="w-5 h-5 transform" />
          </div>
          <div>
            <p className="text-[#D4AF37] text-sm font-semibold mb-1">Get Consultation</p>
            <a href="tel:+201227576077" className="text-xl font-bold hover:text-[#D4AF37] transition-colors tracking-wide">
              01227576077
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 h-full border-b md:border-b-0 md:border-l border-[#1E3E62] pb-6 md:pb-0">
          <div className="bg-[#1E3E62] p-3 rounded-full text-[#D4AF37] flex items-center justify-center">
            <FaRegClock className="w-5 h-5" />
          </div>
          <div className="text-right">
            <p className="text-[#D4AF37] text-sm font-semibold mb-1">Office Hours</p>
            <p className="text-lg font-medium tracking-wide">Sat-Thu 10:00 am - 10:00 pm</p>
          </div>
        </div>

        <div className="flex justify-center md:justify-end gap-3 h-full items-center">
          {socialIcons.map((item, idx) => (
            <motion.a
              key={idx}
              href={item.link}
              whileHover={{ scale: 1.1, backgroundColor: '#D4AF37', color: '#0B192C' }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 bg-white text-[#0B192C] rounded-md flex items-center justify-center shadow-sm cursor-pointer transition-colors"
            >
              {item.icon}
            </motion.a>
          ))}
        </div>

      </div>

      <div className="bg-[#07111E] py-4 text-center text-xs text-gray-400 border-t border-[#1E3E62]/50">
        <p>© ٢٠٢٦ إحتكام للمحاماة والاستشارات القانونية. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}