import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaBuilding, FaHandshake, FaGavel, FaTrademark, 
  FaFileContract, FaUsers, FaBalanceScale, FaGraduationCap, 
  FaTimes, FaArrowLeft, FaShieldAlt 
} from 'react-icons/fa';

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  // مصفوفة البيانات المستخرجة بدقة من المستند المرسل
  const servicesData = [
    {
      id: 1,
      title: "تأسيس الشركات والاستشارات الاستثمارية",
      icon: <FaBuilding className="w-7 h-7" />,
      desc: "تقديم الدعم القانوني الكامل لتأسيس الشركات بمختلف أنواعها، وإعداد الهياكل القانونية المناسبة، وصياغة العقود والاتفاقيات التجارية، بما يتوافق مع القوانين المصرية والأنظمة ذات الصلة."
    },
    {
      id: 2,
      title: "قانون الشركات والمعاملات التجارية",
      icon: <FaHandshake className="w-7 h-7" />,
      desc: "تقديم الاستشارات القانونية للشركات والمؤسسات، وإدارة الجوانب القانونية للأعمال والعقود والشراكات التجارية وحوكمة الشركات."
    },
    {
      id: 3,
      title: "التحكيم التجاري والوساطة",
      icon: <FaGavel className="w-7 h-7" />,
      desc: "تقديم حلول احترافية لتسوية النزاعات التجارية والمدنية من خلال التحكيم والوساطة القانونية، بما يحقق السرعة، السرية، وحماية المصالح التجارية للأطراف."
    },
    {
      id: 4,
      title: "الملكية الفكرية والعلامات التجارية",
      icon: <FaTrademark className="w-7 h-7" />,
      desc: "حماية الحقوق الفكرية والتجارية من خلال تسجيل العلامات التجارية، حماية حقوق النشر، ومتابعة النزاعات المتعلقة بالملكية الفكرية، بما يدعم نمو العلامات التجارية والمشروعات الحديثة داخل السوق المصري وخارجه."
    },
    {
      id: 5,
      title: "صياغة ومراجعة العقود",
      icon: <FaFileContract className="w-7 h-7" />,
      desc: "إعداد وصياغة العقود التجارية والمدنية والاستثمارية باحترافية قانونية دقيقة، مع مراجعة البنود بما يضمن حماية الحقوق وتقليل المخاطر القانونية."
    },
    {
      id: 6,
      title: "قضايا الأحوال الشخصية والأسرة",
      icon: <FaUsers className="w-7 h-7" />,
      desc: "تقديم خدمات قانونية متخصصة في قضايا الأسرة والأحوال الشخصية، بما يشمل النفقة، الحضانة، الميراث، وتسوية النزاعات الأسرية، مع الحفاظ الكامل على الخصوصية والسرية."
    },
    {
      id: 7,
      title: "التقاضي والمنازعات",
      icon: <FaBalanceScale className="w-7 h-7" />,
      desc: "تمثيل العملاء أمام الجهات القضائية بمختلف درجاتها، وإدارة القضايا المدنية والتجارية والإدارية بكفاءة واحترافية."
    },
    {
      id: 8,
      title: "الاستشارات القانونية",
      icon: <FaShieldAlt className="w-7 h-7" />,
      desc: "تقديم استشارات قانونية متخصصة للأفراد والشركات تساعد على اتخاذ القرارات بثقة، وتوفير حلول قانونية عملية تتماشى مع التطورات التشريعية ومتطلبات السوق."
    },
    {
      id: 9,
      title: "التدريب والتأهيل القانوني",
      icon: <FaGraduationCap className="w-7 h-7" />,
      desc: "إيماناً منا بأهمية تطوير الكفاءات القانونية، نقدم برامج تدريبية وتأهيل قانوني متخصص يستهدف المحامين والمتدربين وطلاب كليات الحقوق، بهدف تنمية المهارات العملية وربط الدراسة الأكاديمية بمتطلبات سوق العمل القانوني الحديث."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 90 } }
  };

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
          <h1 className="text-5xl font-serif font-bold text-white tracking-wide mb-2">خدمتنا</h1>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
          <p className="text-gray-300 mt-3 text-base md:text-lg font-light max-w-xl px-4">
            منظومة قانونية متكاملة تجمع بين الخبرة المهنية والرؤية الحديثة
          </p>
        </motion.div>
      </div>

      {/* 2. المقدمة التعريفية للمؤسسة */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-4xl mx-auto text-center"
      >
        <p className="text-lg md:text-xl text-[#0B192C] font-semibold leading-relaxed mb-4">
          في <span className="text-[#D4AF37]">"احتكام" للمحاماة والاستشارات القانونية</span>، نقدم منظومة قانونية متكاملة تجمع بين الخبرة المهنية، الرؤية الحديثة، وفهم عميق لطبيعة السوق المصري والبيئة الاستثمارية العربية، مع شراكة مصرية سعودية تعزز قدرتنا على تقديم حلول قانونية أكثر شمولاً واحترافية للأفراد والشركات ورواد الأعمال.
        </p>
        <p className="text-gray-600 font-medium">
          نعمل على تقديم خدمات قانونية واستشارية متخصصة تغطي مختلف المجالات القانونية، مع الالتزام بأعلى معايير السرية، الدقة، والاحترافية، بما يضمن حماية مصالح عملائنا ودعم نمو أعمالهم بثقة واستقرار.
        </p>
        <div className="mt-6 inline-block bg-[#0B192C] text-[#D4AF37] px-6 py-2 rounded-full font-bold text-sm shadow-sm">
          تـشـمـل خـدمـاتـنـا
        </div>
      </motion.div>

      {/* 3. شبكة عرض الخدمات */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {servicesData.map((service) => (
          <motion.div
            key={service.id}
            variants={itemVariants}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => setSelectedService(service)}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-[#D4AF37]/50 hover:shadow-md transition-all flex flex-col justify-between items-start gap-4 cursor-pointer group"
          >
            <div className="w-full">
              <div className="p-3 bg-[#0B192C]/5 text-[#1E3E62] group-hover:bg-[#0B192C] group-hover:text-[#D4AF37] rounded-xl w-fit transition-all duration-300 mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-[#0B192C] mb-2 group-hover:text-[#1E3E62] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 font-medium">
                {service.desc}
              </p>
            </div>
            
            <span className="text-[#D4AF37] font-bold text-xs flex items-center gap-1 mt-2 self-end group-hover:underline">
              تفاصيل الخدمة
              <FaArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* 4. الخاتمة المؤسسية */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-4 pt-8 border-t border-gray-200 text-center max-w-3xl mx-auto flex flex-col gap-3"
      >
        <p className="text-[#0B192C] font-bold text-lg">
          في <span className="text-[#D4AF37]">"احتكام"</span>، نعمل على تقديم تجربة قانونية متكاملة تجمع بين المعرفة القانونية، التطوير المهني، والرؤية الحديثة، لنكون شريكاً قانونياً موثوقاً يدعم نجاح عملائنا بخبرة وثقة.
        </p>
        <span className="text-xl font-extrabold text-[#0B192C] tracking-wide mt-2">
          احتكام <span className="text-[#D4AF37]">... حيث تبدأ الثقة القانونية</span>
        </span>
      </motion.div>

      {/* 5. النافذة المنبثقة التفصيلية التفاعلية (Modal) */}
      <AnimatePresence>
        {selectedService && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-lg w-full relative border border-gray-100 shadow-2xl text-right cursor-default"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-4 left-4 p-2 text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              >
                <FaTimes className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-4 border-b border-gray-100 pb-4 mb-5">
                <div className="p-3 bg-[#0B192C] text-[#D4AF37] rounded-xl">
                  {selectedService.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#0B192C]">
                  {selectedService.title}
                </h3>
              </div>

              <p className="text-gray-700 leading-relaxed font-medium text-base mb-6">
                {selectedService.desc}
              </p>

              <div className="flex justify-end">
                <button 
                  onClick={() => setSelectedService(null)}
                  className="bg-[#0B192C] text-white hover:bg-[#1E3E62] font-semibold px-6 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  إغلاق النافذة
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}