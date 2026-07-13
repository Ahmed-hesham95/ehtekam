import React from 'react';
import { motion } from 'framer-motion';
import { FaBalanceScale, FaBriefcase, FaGraduationCap, FaHandshake, FaAward } from 'react-icons/fa';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
  };

  return (
    <div className="w-full flex flex-col gap-16 pb-12 text-right">
      
      {/* 1. قسم البانر العلوي (Hero Banner) */}
      <div className="relative h-[40vh] w-full flex items-center justify-center rounded-2xl overflow-hidden shadow-xl border border-[#1E3E62]">
        {/* الصورة الخلفية مع عمل تأثير داكن فخم */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat filter brightness-[0.25] saturate-[0.8]"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80')` }}
        ></div>
        
        {/* تأثير الإضاءة الذهبية المتدرجة الناعمة */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/80 via-transparent to-transparent"></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative z-10 text-center"
        >
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white tracking-wide mb-3">من نحن</h1>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto rounded-full shadow-lg"></div>
          <p className="text-gray-300 mt-4 text-lg font-light">مؤسسة إحتكام للمحاماة والاستشارات القانونية</p>
        </motion.div>
      </div>

      {/* 2. شبكة كروت الرؤية والرسالة (Interactive Layout) */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {/* كارد التأسيس والهوية */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -8, transition: { duration: 0.2 } }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-[#D4AF37]/40 hover:shadow-md transition-all flex flex-col gap-4"
        >
          <div className="p-4 bg-[#0B192C]/5 text-[#0B192C] rounded-xl w-fit self-start">
            <FaBalanceScale className="w-8 h-8 text-[#1E3E62]" />
          </div>
          <h3 className="text-2xl font-bold text-[#0B192C]">منصتنا القانونية</h3>
          <p className="text-gray-600 leading-relaxed font-medium text-base">
            إحتكام للمحاماة والاستشارات القانونية هي منصة قانونية متكاملة تجمع بين الخبرة القانونية، الرؤية الحديثة، والاحترافية المؤسسية، بهدف تقديم حلول قانونية واستشارية تدعم الأفراد والشركات في مختلف القطاعات.
          </p>
        </motion.div>

        {/* كارد الشراكة والالتزام */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -8, transition: { duration: 0.2 } }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-[#D4AF37]/40 hover:shadow-md transition-all flex flex-col gap-4"
        >
          <div className="p-4 bg-[#0B192C]/5 text-[#1E3E62] rounded-xl w-fit self-start">
            <FaHandshake className="w-8 h-8 text-[#D4AF37]" />
          </div>
          <h3 className="text-2xl font-bold text-[#0B192C]">مفهوم العدالة والشراكة</h3>
          <p className="text-gray-600 leading-relaxed font-medium text-base">
            نؤمن بأن القانون ليس مجرد إجراءات ونصوص، بل شراكة حقيقية تقوم على حماية الحقوق، دعم الاستثمارات، وصناعة بيئة أكثر استقراراً وثقة، لذلك نعمل على تقديم خدمات قانونية بمعايير عالية من الدقة والالتزام، تجمع بين الخبرة المحلية والرؤية الإقليمية الحديثة.
          </p>
        </motion.div>

        {/* كارد مجالات الاختصاص الشاملة */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -8, transition: { duration: 0.2 } }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-[#D4AF37]/40 hover:shadow-md transition-all flex flex-col gap-4 lg:col-span-1 md:col-span-2 lg:md:col-span-1"
        >
          <div className="p-4 bg-[#0B192C]/5 text-[#0B192C] rounded-xl w-fit self-start">
            <FaBriefcase className="w-8 h-8 text-[#1E3E62]" />
          </div>
          <h3 className="text-2xl font-bold text-[#0B192C]">مجالات خدماتنا</h3>
          <p className="text-gray-600 leading-relaxed font-medium text-base mb-2">
            تمتد خدماتنا لتشمل مجالات متعددة، أبرزها: قانون الشركات، التحكيم التجاري، الملكية الفكرية، صياغة العقود، والاستشارات القانونية، بالإضافة إلى قضايا الأحوال الشخصية والأسرة، مع الالتزام الكامل بالسرية والاحترافية في جميع مراحل العمل.
          </p>
        </motion.div>

        {/* كارد بناء جيل المستقبل */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -8, transition: { duration: 0.2 } }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-[#D4AF37]/40 hover:shadow-md transition-all flex flex-col gap-4 md:col-span-2"
        >
          <div className="p-4 bg-[#0B192C]/5 text-[#0B192C] rounded-xl w-fit self-start">
            <FaGraduationCap className="w-8 h-8 text-[#1E3E62]" />
          </div>
          <h3 className="text-2xl font-bold text-[#0B192C]">تأهيل الكفاءات القانونية</h3>
          <p className="text-gray-600 leading-relaxed font-medium text-base">
            كما نؤمن بأهمية بناء جيل قانوني أكثر جاهزية للمستقبل، لذلك نحرص على تقديم برامج تدريب وتأهيل قانوني متخصصة تهدف إلى تطوير المهارات العملية والاحترافية للمحامين والمتدربين وطلاب القانون؛ بما يواكب التطورات الحديثة واحتياجات سوق العمل الحديث.
          </p>
        </motion.div>

        {/* كارد الرؤية والمستقبل (بلون متميز وعميق) */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
          className="bg-[#0B192C] p-8 rounded-2xl shadow-xl border border-[#1E3E62] text-white flex flex-col justify-between gap-4 lg:col-span-1 md:col-span-2 lg:md:col-span-1"
        >
          <div>
            <div className="p-4 bg-white/10 text-[#D4AF37] rounded-xl w-fit self-start mb-4">
              <FaAward className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-[#D4AF37] mb-2">رؤيتنا المستدامة</h3>
            <p className="text-gray-300 leading-relaxed font-light text-base">
              في "إحتكام"، نسعى إلى أن نكون أكثر من مجرد مكتب محاماة، بل شريكاً قانونياً موثوقاً يجمع بين المعرفة، التطوير، والرؤية القانونية الحديثة.
            </p>
          </div>
          <div className="text-left font-serif text-xl tracking-wider text-[#D4AF37]/80 italic mt-4">
            EHTEKAM FIRM
          </div>
        </motion.div>
      </motion.div>

    </div>
  );
}