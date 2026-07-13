import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, Menu, X } from 'lucide-react';

export default function Navbar({ currentPage, setPage }) {
  // Logic لفتح وقفل قائمة الموبايل
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'about', label: 'من نحن' },
    { id: 'services', label: 'خدماتنا' },
    { id: 'team', label: 'فريق العمل' },
    { id: 'contact', label: 'اتصل بنا' },
  ];

  // دالة مشتركة لتغيير الصفحة وقفل القائمة في الموبايل
  const handleNavClick = (id) => {
    setPage(id);
    setIsOpen(false);
  };

  return (
    <nav className="bg-[#0B192C] text-white fixed top-0 left-0 right-0 z-50 shadow-md border-b border-[#1E3E62]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* اللوجو واسم المكتب */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => handleNavClick('home')}
        >
          <Scale className="text-[#D4AF37] w-8 h-8" />
          <span className="text-2xl font-bold tracking-wide">Ehtekam
</span>
        </motion.div>

        {/* أزرار التنقل للشاشات الكبيرة (Desktop) */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleNavClick(item.id)}
              className="text-lg font-medium relative py-2 cursor-pointer transition-colors hover:text-white"
              style={{ color: currentPage === item.id ? '#D4AF37' : '#D1D5DB' }}
            >
              {item.label}
              
              {/* أنيميشن الخط السفلي الذهبي عند التنقل */}
              {currentPage === item.id && (
                <motion.div 
                  layoutId="underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37]" 
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* زر القائمة للموبايل (Hamburger Menu) */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white cursor-pointer">
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل المنسدلة بالأنيميشن (Mobile Menu) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0B192C] border-t border-[#1E3E62] overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="text-right text-lg py-2 px-4 rounded-md transition-colors w-full cursor-pointer"
                  style={{ 
                    backgroundColor: currentPage === item.id ? '#1E3E62' : 'transparent',
                    color: currentPage === item.id ? '#D4AF37' : '#D1D5DB' 
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}