import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';


import { motion } from 'framer-motion';
import { FaArrowLeft, FaShieldAlt, FaQuoteRight, FaBalanceScale } from 'react-icons/fa';
import About from './components/About';
import Services from './components/Services';
import Team from './components/Team';
import Contact from './components/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // إعدادات أنيميشن الظهور المتتالي
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="w-full flex flex-col gap-12">
            
            {/* 1. لوحة الواجهة الرئيسية (Hero Section) */}
            <div className="relative min-h-[65vh] flex items-center justify-center bg-[#0B192C] text-white overflow-hidden rounded-2xl shadow-2xl border border-[#1E3E62] w-full">
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
              <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#1E3E62] rounded-full filter blur-[120px] opacity-40"></div>
              <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#D4AF37] rounded-full filter blur-[150px] opacity-10"></div>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-4xl mx-auto px-6 text-center relative z-10 py-12"
              >
                <motion.div 
                  variants={itemVariants}
                  className="inline-flex p-4 rounded-full bg-[#1E3E62] text-[#D4AF37] mb-6 shadow-inner border border-[#1E3E62]/50"
                >
                  <FaShieldAlt className="w-12 h-12" />
                </motion.div>

                <motion.h1 
                  variants={itemVariants}
                  className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-wide"
                >
                  نحمي حقوقكم برؤية <span className="text-[#D4AF37]">قانونية راسخة</span> وخبرة ممتدة
                </motion.h1>

                <motion.p 
                  variants={itemVariants}
                  className="text-base md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
                >
                  مؤسسة إحتكام تجمع بين رصانة الخبرة والحلول القضائية المبتكرة. نؤمن بأن القانون شراكة حقيقية لبناء الأمان وحماية طموحاتكم الاستثمارية والشخصية.
                </motion.p>

                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-center gap-4 items-center">
                  <motion.button 
                    whileHover={{ scale: 1.05, backgroundColor: '#bfa032' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage('contact')}
                    className="w-full sm:w-auto bg-[#D4AF37] text-[#0B192C] font-bold px-8 py-4 rounded-lg shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    طلب استشارة قانونية
                    <FaArrowLeft className="w-4 h-4" />
                  </motion.button>
                  
                  <motion.button 
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage('services')}
                    className="w-full sm:w-auto border border-white/20 text-white font-medium px-8 py-4 rounded-lg cursor-pointer transition-all hover:border-white/40"
                  >
                    استعراض مجالات الاختصاص
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>

            {/* 2. قسم الرؤية ومقولة عبد الرزاق السنهوري (الجديد) */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-md border border-gray-100 w-full text-right"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* كرت الاقتباس الفخم */}
                <div className="lg:col-span-1 bg-[#F5F7F8] p-8 rounded-xl border-r-4 border-[#D4AF37] relative overflow-hidden">
                  <FaQuoteRight className="absolute -top-4 -left-4 text-gray-200/50 w-24 h-24 pointer-events-none" />
                  <p className="text-xl font-bold text-[#0B192C] leading-relaxed mb-4 relative z-10 italic">
                    "القانون ليس نصوصاً جامدة، بل روح تحقق العدالة"
                  </p>
                  <p className="text-[#D4AF37] font-semibold text-sm mr-2">— عبد الرزاق السنهوري</p>
                </div>

                {/* كرت محتوى الرؤية والأهداف */}
                <div className="lg:col-span-2 flex flex-col justify-center h-full gap-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#0B192C]/5 text-[#0B192C] p-3 rounded-lg mt-1 hidden sm:block">
                      <FaBalanceScale className="w-6 h-6 text-[#1E3E62]" />
                    </div>
                    <div>
                      <p className="text-lg text-gray-700 leading-relaxed font-medium">
                        نؤمن بأن النجاح يبدأ بثقة، لذلك نعمل على بناء شراكات قانونية طويلة الأمد ترتكز على الاحترافية، السرية، وفهم عميق لاحتياجات عملائنا، مع تقديم حلول قانونية بمعايير عربية ودولية تدعم الاستقرار والنمو.
                      </p>
                    </div>
                  </div>

                  <hr className="border-gray-100" />

                  <div className="flex items-start gap-4">
                    <div className="bg-[#0B192C]/5 text-[#0B192C] p-3 rounded-lg mt-1 hidden sm:block">
                      <FaShieldAlt className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="text-lg text-gray-700 leading-relaxed font-medium">
                        كما نحرص على تطوير الكفاءات القانونية عبر برامج تدريب وتأهيل متخصصة تسهم في إعداد جيل قانوني أكثر جاهزية واحترافية لسوق العمل الحديث.
                      </p>
                    </div>
                  </div>

                  {/* الشعار الختامي الأنيق للقسم */}
                  <div className="mt-4 pt-4 border-t border-gray-50 flex justify-end">
                    <span className="text-xl font-bold text-[#0B192C] tracking-wide">
                      احتكام <span className="text-[#D4AF37]">... حيث تبدأ الثقة القانونية</span>
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>

          </div>
        );
      
      // ربط باقي الصفحات بشكل مباشر ومنظم
      case 'about':
        return <About />;
        
      case 'services':
        return <Services />;
        
      case 'team':
        return <Team />;
        
      case 'contact':
        return <Contact />;

      default:
        return <About />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7F8] flex flex-col justify-between">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      
      <main className="pt-28 pb-12 max-w-7xl mx-auto px-4 sm:px-6 flex-grow w-full flex items-center justify-center">
        {renderPage()}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;