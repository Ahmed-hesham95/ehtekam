import React from 'react';
import { motion } from 'framer-motion';
import { FaGavel, FaIdCard, FaCertificate, FaUserShield } from 'react-icons/fa';

export default function Team() {
  // مصفوفة بيانات أعضاء الفريق المستخرجة بدقة من المستند
  const teamMembers = [
    {
      id: 1,
      name: "المستشار / محمد يوسف ابراهيم",
      title: "المحامي بالنقض والإدارية العليا",
      membership: "عضو اتحاد المحامين العرب",
      icon: <FaUserShield className="w-12 h-12 text-[#D4AF37]" />
    },
    {
      id: 2,
      name: "المستشار / وائل ابو الحديد",
      title: "المحامي بالنقض والإدارية العليا",
      membership: "عضو اتحاد المحامين العرب",
      icon: <FaUserShield className="w-12 h-12 text-[#D4AF37]" />
    },
    {
      id: 3,
      name: "المستشار / حمدي الزيني",
      title: "المحامي بالنقض والإدارية العليا",
      membership: "عضو اتحاد المحامين العرب",
      extra: "محكم معتمد بمنازعات الملكية الفكرية",
      icon: <FaUserShield className="w-12 h-12 text-[#D4AF37]" />
    },
    {
      id: 4,
      name: "المستشارة / دعاء بدر الدين",
      title: "المحامية بالاستئناف العالي ومجلس الدولة",
      membership: "عضو اتحاد المحامين العرب",
      icon: <FaUserShield className="w-12 h-12 text-[#D4AF37]" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 70 } }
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
          <h1 className="text-5xl font-serif font-bold text-white tracking-wide mb-2">فريق العمل</h1>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
          <p className="text-gray-300 mt-3 text-base md:text-lg font-light max-w-xl px-4">
            نخبة من الكفاءات القانونية المعتمدة لتقديم الدعم والعدالة
          </p>
        </motion.div>
      </div>

      {/* 2. شبكة عرض مستشاري ومحامي المؤسسة */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto w-full px-4"
      >
        {teamMembers.map((member) => (
          <motion.div
            key={member.id}
            variants={cardVariants}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/40 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden group"
          >
            {/* تأثير خلفية الكارت اللطيف عند الحوم */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B192C]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* الأيقونة البديلة للصورة الشخصية بطابع فخم */}
            <div className="w-24 h-24 rounded-full bg-[#0B192C] flex items-center justify-center shadow-md mb-6 border-2 border-[#D4AF37] relative z-10 group-hover:scale-105 transition-transform duration-300">
              {member.icon}
            </div>

            {/* اسم المستشار */}
            <h3 className="text-2xl font-bold text-[#0B192C] mb-3 relative z-10 group-hover:text-[#1E3E62] transition-colors">
              {member.name}
            </h3>

            {/* تفاصيل المنصب والشهادات القانونية */}
            <div className="flex flex-col gap-2 relative z-10 w-full">
              <span className="text-[#1E3E62] font-semibold text-base flex items-center justify-center gap-2 bg-gray-50 py-1.5 px-4 rounded-lg border border-gray-100">
                <FaGavel className="w-4 h-4 text-[#D4AF37]" />
                {member.title}
              </span>

              <span className="text-gray-600 font-medium text-sm flex items-center justify-center gap-2">
                <FaIdCard className="w-4 h-4 text-gray-400" />
                {member.membership}
              </span>

              {/* إذا كان هناك منصب إضافي أو ميزة مثل مستشار حمدي */}
              {member.extra && (
                <span className="text-[#D4AF37] font-bold text-sm mt-1 flex items-center justify-center gap-2 bg-[#0B192C] px-3 py-1 rounded-full w-fit mx-auto shadow-sm animate-pulse">
                  <FaCertificate className="w-4 h-4" />
                  {member.extra}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 3. خاتمة كفاءة الفريق */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center text-gray-500 font-medium text-sm mt-8 border-t border-gray-100 pt-6"
      >
        جميع مستشارينا مقيدون بجدول المحامين المقبولين أمام محكمة النقض والإدارية العليا ومجلس الدولة المصري.
      </motion.div>

    </div>
  );
}