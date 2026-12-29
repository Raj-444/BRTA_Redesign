import React, { useState, useEffect } from 'react';
import { 
  Search, Globe, Accessibility, Type, Contrast, 
  CreditCard, FileText, Calendar, MapPin, 
  Download, ExternalLink, Phone, AlertCircle,
  Menu, X, ChevronRight, ChevronDown, User, Car, Bus, School
} from 'lucide-react';

// === Design System Mock / Tailwind Config Classes ===
// Note: We use Tailwind utility classes directly. 
// Theme variables: --primary: #006B3F (Green), --accent: #C8A951 (Gold)

const BRTAHomepage = () => {
  const [lang, setLang] = useState('bn'); // 'bn' | 'en'
  const [fontSize, setFontSize] = useState(1); // 0.875, 1, 1.125
  const [highContrast, setHighContrast] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const t = {
    bn: {
      gov: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার",
      portal: "জাতীয় তথ্য বাতায়ন",
      title: "বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (বিআরটিএ)",
      sub: "সড়ক পরিবহন ও মহাসড়ক বিভাগ",
      searchPlaceholder: "সার্ভিস, ফি বা নোটিশ খুঁজুন...",
      heroHeading: "আজ আপনি কি করতে চান?",
      quickTasks: [
        { id: 1, label: "লাইসেন্স আবেদন", icon: CreditCard, color: "bg-green-50" },
        { id: 2, label: "লাইসেন্স নবায়ন", icon: FileText, color: "bg-blue-50" },
        { id: 3, label: "ফি ক্যালকুলেটর", icon: Calculator, color: "bg-amber-50" },
        { id: 4, label: "ট্যাক্স টোকেন", icon: CreditCard, color: "bg-emerald-50" },
        { id: 5, label: "ফিটনেস অ্যাপয়েন্টমেন্ট", icon: Calendar, color: "bg-purple-50" },
        { id: 6, label: "পরীক্ষার ফলাফল", icon: FileText, color: "bg-indigo-50" },
        { id: 7, label: "মোটরযান নিবন্ধন", icon: Car, color: "bg-rose-50" },
        { id: 8, label: "মালিকানা বদলী", icon: User, color: "bg-orange-50" },
      ],
      nav: ["সেবা সমূহ", "ফি ও কর", "ফরম ও ডাউনলোড", "নোটিশ ও খবর", "বিআরটিএ সম্পর্কে", "যোগাযোগ"],
      quickTools: ["ফি ক্যালকুলেটর", "অবস্থান যাচাই", "অ্যাপয়েন্টমেন্ট", "ভাড়ার তালিকা", "সার্কেল অফিস"],
      notices: "সর্বশেষ নোটিশ",
      news: "খবর ও ইভেন্ট",
      viewAll: "সব দেখুন",
      stats: {
        vehicles: "মোট নিবন্ধিত মোটরযান",
        accidents: "সড়ক দুর্ঘটনা প্রতিবেদন",
        annual: "বার্ষিক প্রতিবেদন"
      },
      accountability: ["সিটিজেন্‌স চার্টার", "তথ্য অধিকার", "অভিযোগ প্রতিকার (GRS)", "উদ্ভাবনী কার্যক্রম"],
      emergency: "জরুরি সেবার নম্বর",
      appTitle: "বিআরটিএ সেবা (মোবাইল অ্যাপ)",
      footer: {
        address: "বিআরটিএ ভবন, এলানবাড়ি, তেজগাঁও, ঢাকা-১২১৫",
        hotline: "হটলাইন: ১৬১০৭, ০৯৬১০৯৯৯৯৯৯",
        links: ["গুরুত্বপূর্ণ লিংক", "সায়ট ম্যাপ", "ব্যবহারের শর্তাবলী", "গোপনীয়তা নীতি"]
      }
    },
    en: {
      gov: "Government of the People's Republic of Bangladesh",
      portal: "National Portal",
      title: "Bangladesh Road Transport Authority (BRTA)",
      sub: "Road Transport and Highways Division",
      searchPlaceholder: "Search services, fees or notices...",
      heroHeading: "What do you want to do today?",
      quickTasks: [
        { id: 1, label: "DL Apply", icon: CreditCard, color: "bg-green-50" },
        { id: 2, label: "DL Renew", icon: FileText, color: "bg-blue-50" },
        { id: 3, label: "Fee Calculator", icon: Calculator, color: "bg-amber-50" },
        { id: 4, label: "Tax Token", icon: CreditCard, color: "bg-emerald-50" },
        { id: 5, label: "Fitness Appointment", icon: Calendar, color: "bg-purple-50" },
        { id: 6, label: "Test Results", icon: FileText, color: "bg-indigo-50" },
        { id: 7, label: "Vehicle Reg", icon: Car, color: "bg-rose-50" },
        { id: 8, label: "Ownership Transfer", icon: User, color: "bg-orange-50" },
      ],
      nav: ["Services", "Fees & Tax", "Forms", "Notice & News", "About", "Contact"],
      quickTools: ["Fee Calc", "Status Check", "Appointment", "Fare List", "Circle Office"],
      notices: "Latest Notices",
      news: "News & Events",
      viewAll: "View All",
      stats: {
        vehicles: "Registered Vehicles",
        accidents: "Road Accident Reports",
        annual: "Annual Reports"
      },
      accountability: ["Citizen's Charter", "RTI", "GRS", "Innovation"],
      emergency: "Emergency Numbers",
      appTitle: "BRTA Sheba (Mobile App)",
      footer: {
        address: "BRTA Bhaban, Elanbari, Tejgaon, Dhaka-1215",
        hotline: "Hotline: 16107, 09610999999",
        links: ["Important Links", "Sitemap", "Terms", "Privacy"]
      }
    }
  }[lang];

  // Helper for Fee Calc icon (missing in Lucide direct import in snippet)
  const Calculator = ({size, className}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="16" y1="14" x2="16" y2="18" />
      <path d="M16 10h.01" />
      <path d="M12 10h.01" />
      <path d="M8 10h.01" />
      <path d="M12 14h.01" />
      <path d="M8 14h.01" />
      <path d="M12 18h.01" />
      <path d="M8 18h.01" />
    </svg>
  );

  return (
    <div 
      className={`min-h-screen font-sans ${highContrast ? 'bg-black text-yellow-400' : 'bg-neutral-50 text-neutral-800'}`}
      style={{ fontSize: `${fontSize}rem` }}
    >
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-amber-400 focus:text-black">
        {lang === 'bn' ? 'মূল কন্টেন্টে যান' : 'Skip to main content'}
      </a>

      {/* 1. Gov Identity Bar */}
      <div className={`border-b ${highContrast ? 'border-yellow-400' : 'border-neutral-200 bg-neutral-100'}`}>
        <div className="max-w-7xl mx-auto px-4 h-10 flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-4">
            <span className="font-bold flex items-center gap-1">
              <img src="https://upload.wikimedia.org/wikipedia/commons/8/84/Government_Seal_of_Bangladesh.svg" className="h-4 w-4" alt="BD Gov" />
              <span className="hidden sm:inline">{t.gov}</span>
            </span>
            <a href="#" className="hover:underline flex items-center gap-1">
              <Globe size={14} /> {t.portal}
            </a>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Accessibility Toolbar */}
            <div className="flex items-center border-r pr-3 border-neutral-300 gap-2">
              <button onClick={() => setFontSize(Math.max(0.875, fontSize - 0.125))} aria-label="Decrease font size" className="p-1 hover:bg-neutral-200 rounded">
                <Type size={14} />-
              </button>
              <button onClick={() => setFontSize(1)} aria-label="Reset font size" className="p-1 hover:bg-neutral-200 rounded">
                <Type size={16} />
              </button>
              <button onClick={() => setFontSize(Math.min(1.25, fontSize + 0.125))} aria-label="Increase font size" className="p-1 hover:bg-neutral-200 rounded">
                <Type size={14} />+
              </button>
              <button onClick={() => setHighContrast(!highContrast)} aria-label="Toggle high contrast" className="p-1 ml-2 hover:bg-neutral-200 rounded">
                <Contrast size={16} />
              </button>
            </div>
            {/* Lang Toggle */}
            <button 
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              className="font-bold hover:text-green-700 underline-offset-4 hover:underline"
            >
              {lang === 'bn' ? 'English' : 'বাংলা'}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Header */}
      <header className={`sticky top-0 z-40 shadow-sm ${highContrast ? 'bg-black border-b border-yellow-400' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="https://brta.gov.bd/themes/pms_default/images/logo.png" className="h-10 sm:h-12" alt="BRTA Logo" />
            <div className="leading-tight">
              <h1 className="font-bold text-lg sm:text-xl text-[#006B3F]">{t.title}</h1>
              <p className="text-[10px] sm:text-xs opacity-80">{t.sub}</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {t.nav.map((item, idx) => (
              <a key={idx} href="#" className="font-medium hover:text-[#006B3F] transition-colors">{item}</a>
            ))}
            <div className="relative group">
              <input 
                type="text" 
                placeholder={t.searchPlaceholder}
                className="pl-9 pr-4 py-2 border rounded-full text-sm w-48 focus:w-64 transition-all focus:ring-2 focus:ring-[#006B3F] outline-none"
              />
              <Search className="absolute left-3 top-2.5 text-neutral-400" size={16} />
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="lg:hidden border-t p-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2">
            <div className="relative">
              <input 
                type="text" 
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-4 py-3 border rounded-lg"
              />
              <Search className="absolute left-3 top-3.5 text-neutral-400" size={18} />
            </div>
            {t.nav.map((item, idx) => (
              <a key={idx} href="#" className="py-2 border-b font-medium">{item}</a>
            ))}
          </div>
        )}
      </header>

      <main id="main-content">
        {/* 3. Hero Section */}
        <section className={`relative overflow-hidden py-12 sm:py-20 ${highContrast ? 'bg-neutral-900' : 'bg-gradient-to-br from-[#E8F5EE] to-white'}`}>
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-black mb-6">{t.heroHeading}</h2>
              <div className="relative max-w-xl mx-auto">
                <input 
                  type="text" 
                  className="w-full px-6 py-4 sm:py-5 rounded-2xl shadow-xl border-2 border-transparent focus:border-[#006B3F] outline-none text-lg"
                  placeholder={t.searchPlaceholder}
                />
                <button className="absolute right-3 top-2 sm:top-2.5 bg-[#006B3F] text-white p-3 sm:p-4 rounded-xl hover:shadow-lg transition-transform active:scale-95">
                  <Search size={24} />
                </button>
              </div>
            </div>

            {/* 8 Primary Task Shortcuts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {t.quickTasks.map((task) => (
                <a 
                  key={task.id} 
                  href="#" 
                  className={`group p-4 sm:p-6 rounded-2xl border transition-all hover:scale-[1.02] hover:shadow-md flex flex-col items-center text-center gap-3 ${highContrast ? 'border-yellow-400 bg-black' : `${task.color} border-transparent bg-white shadow-sm`}`}
                >
                  <div className={`p-3 rounded-xl ${highContrast ? 'bg-yellow-400 text-black' : 'bg-[#006B3F] text-white group-hover:bg-[#C8A951]'}`}>
                    <task.icon size={28} />
                  </div>
                  <span className="font-bold text-sm sm:text-base leading-tight">{task.label}</span>
                </a>
              ))}
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
             <img src="https://brta.gov.bd/themes/pms_default/images/logo.png" className="w-64 h-64 grayscale" alt="" />
          </div>
        </section>

        {/* 4. Quick Tools Strip */}
        <div className={`py-4 border-y ${highContrast ? 'bg-neutral-800 border-yellow-400' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto no-scrollbar gap-8 items-center text-sm font-bold whitespace-nowrap">
            {t.quickTools.map((tool, idx) => (
              <a key={idx} href="#" className="flex items-center gap-2 hover:text-[#006B3F]">
                <div className="w-2 h-2 rounded-full bg-[#C8A951]"></div>
                {tool}
              </a>
            ))}
          </div>
        </div>

        {/* 5. Notices & News */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Notices (2/3 width) */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <AlertCircle className="text-red-600" /> {t.notices}
                </h3>
                <a href="#" className="text-[#006B3F] font-bold flex items-center gap-1 hover:underline">
                  {t.viewAll} <ChevronRight size={16} />
                </a>
              </div>
              <div className="space-y-4">
                {[
                  { date: '০৯-১২-২০২৬', tag: 'সাধারণ', title: 'পাসপোর্টের জন্য ছাড়পত্র (নং-২৫৮৯)' },
                  { date: '০২-১২-২০২৬', tag: 'অফিস আদেশ', title: 'বহিঃ বাংলাদেশ ছুটির অনুমতি প্রদান সংক্রান্ত' },
                  { date: '৩০-১১-২০২৬', tag: 'টেন্ডার', title: '২০২৬-২৭ অর্থবছরের বার্ষিক ক্রয় পরিকল্পনা' },
                ].map((notice, idx) => (
                  <div key={idx} className={`p-4 rounded-xl border flex items-center justify-between gap-4 group hover:border-[#006B3F] transition-colors ${highContrast ? 'border-yellow-400 bg-black' : 'bg-white'}`}>
                    <div className="flex gap-4 items-center">
                       <div className="text-center bg-neutral-100 p-2 rounded-lg min-w-[80px]">
                         <p className="text-[10px] uppercase font-bold text-neutral-500">Dec 2026</p>
                         <p className="text-lg font-black text-[#006B3F]">{notice.date.split('-')[0]}</p>
                       </div>
                       <div>
                         <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-200 mb-1 inline-block uppercase">{notice.tag}</span>
                         <h4 className="font-bold leading-tight group-hover:text-[#006B3F]">{notice.title}</h4>
                       </div>
                    </div>
                    <button className="p-3 bg-neutral-100 rounded-full hover:bg-green-100 text-neutral-600 hover:text-green-700">
                      <Download size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* News (1/3 width) */}
            <div>
              <h3 className="text-2xl font-bold mb-6">{t.news}</h3>
              <div className="space-y-6">
                <div className={`rounded-2xl overflow-hidden border shadow-sm group cursor-pointer ${highContrast ? 'border-yellow-400' : 'bg-white'}`}>
                  <div className="aspect-video bg-neutral-200 relative overflow-hidden">
                    <img src="https://www.brta.gov.bd/sites/default/files/news/images/banner.jpg" alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-neutral-500 mb-2 font-bold">২০ জুলাই ২০২৫</p>
                    <h4 className="font-bold leading-snug">সারাদেশে একযোগে মেয়াদোত্তীর্ণ বাস-ট্রাকের বিরুদ্ধে বিআরটিএ অভিযান</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Service Groups */}
        <section className={`py-16 ${highContrast ? 'bg-neutral-900 border-y border-yellow-400' : 'bg-neutral-100'}`}>
          <div className="max-w-7xl mx-auto px-4">
            <h3 className="text-3xl font-black text-center mb-12">লাইফ সিচুয়েশন ভিত্তিক সেবা</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: lang === 'bn' ? 'আমি একজন চালক' : 'I am a Driver', icon: CreditCard, links: ['শিক্ষানবিশ লাইসেন্স', 'লাইসেন্স নবায়ন', 'পরীক্ষার ফলাফল'] },
                { title: lang === 'bn' ? 'আমি একজন মালিক' : 'I am an Owner', icon: Car, links: ['মোটরযান নিবন্ধন', 'ট্যাক্স টোকেন', 'মালিকানা বদলী'] },
                { title: lang === 'bn' ? 'পরিবহন অপারেটর' : 'Transport Operator', icon: Bus, links: ['রুট পারমিট', 'ভাড়ার তালিকা', 'অফিস আদেশ'] },
                { title: lang === 'bn' ? 'ট্রেনিং স্কুল' : 'Training School', icon: School, links: ['স্কুল নিবন্ধন', 'ইন্সট্রাক্টর তালিকা', 'ট্রাফিক সাইন'] },
              ].map((group, idx) => (
                <div key={idx} className={`p-6 rounded-2xl border shadow-sm transition-all hover:bg-white ${highContrast ? 'border-yellow-400 bg-black' : 'bg-white/50'}`}>
                  <div className="w-12 h-12 bg-[#006B3F]/10 text-[#006B3F] rounded-xl flex items-center justify-center mb-4">
                    <group.icon size={24} />
                  </div>
                  <h4 className="font-black text-xl mb-4">{group.title}</h4>
                  <ul className="space-y-2">
                    {group.links.map((link, lidx) => (
                      <li key={lidx}>
                        <a href="#" className="flex items-center justify-between text-sm hover:text-[#006B3F] group">
                          {link} <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Stats & Transparency */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { label: t.stats.vehicles, value: "৬০,১২,৪৩৪", icon: Car },
              { label: t.stats.accidents, value: "সাপ্তাহিক আপডেট", icon: AlertCircle },
              { label: t.stats.annual, value: "২০২৩-২৪", icon: FileText },
            ].map((stat, idx) => (
              <div key={idx} className={`p-8 rounded-3xl border-2 flex flex-col items-center text-center gap-2 group hover:border-[#006B3F] transition-all ${highContrast ? 'border-yellow-400' : 'border-neutral-100 bg-white'}`}>
                <stat.icon size={32} className="text-[#C8A951] mb-2" />
                <p className="text-3xl font-black">{stat.value}</p>
                <p className="font-bold text-neutral-500 uppercase text-xs tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Accountability Row */}
        <section className={`border-t py-12 ${highContrast ? 'bg-black border-yellow-400' : 'bg-white'}`}>
           <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
             {t.accountability.map((item, idx) => (
               <a key={idx} href="#" className="flex flex-col items-center gap-3 text-center group">
                 <div className="w-16 h-16 rounded-full border-2 border-neutral-200 flex items-center justify-center group-hover:border-[#C8A951] group-hover:bg-amber-50 transition-colors">
                   <FileText size={24} className="text-[#006B3F]" />
                 </div>
                 <span className="font-bold text-sm leading-tight">{item}</span>
               </a>
             ))}
           </div>
        </section>

        {/* 9. Mobile App & Emergency */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-8">
            {/* App Promo */}
            <div className={`p-8 rounded-[2rem] flex flex-col sm:flex-row items-center gap-8 ${highContrast ? 'border-2 border-yellow-400' : 'bg-gradient-to-r from-[#006B3F] to-[#004026] text-white'}`}>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-2xl font-black mb-4">{t.appTitle}</h3>
                <p className="text-sm opacity-80 mb-6">এখনই ডাউনলোড করুন এবং বিআরটিএ-র সব সেবা পান আপনার হাতের মুঠোয়।</p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-4">
                  <button className="bg-white text-black px-4 py-2 rounded-lg font-bold flex items-center gap-2 text-sm shadow-xl">
                    Play Store
                  </button>
                  <button className="bg-white text-black px-4 py-2 rounded-lg font-bold flex items-center gap-2 text-sm shadow-xl">
                    App Store
                  </button>
                </div>
              </div>
              <div className="w-32 h-32 bg-white/20 rounded-2xl flex items-center justify-center p-4">
                <img src="https://play-lh.googleusercontent.com/yU7hR_12-T9_L9vYk6_7u6_5_8v_1_y_6_7_u_6_7_u_6_7_u_6_7_u_6" alt="App QR" className="w-full h-full grayscale brightness-200" />
              </div>
            </div>

            {/* Emergency Numbers */}
            <div className={`p-8 rounded-[2rem] border-2 flex flex-col justify-center ${highContrast ? 'border-yellow-400' : 'border-neutral-100 bg-white'}`}>
              <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                <Phone className="text-red-600" /> {t.emergency}
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { num: '৩৩৩', label: 'জাতীয় সেবা' },
                  { num: '৯৯৯', label: 'জরুরি সেবা' },
                  { num: '১০২', label: 'ফায়ার সার্ভিস' }
                ].map((item, idx) => (
                  <div key={idx} className="text-center p-4 bg-neutral-50 rounded-2xl border hover:border-[#C8A951] transition-colors cursor-pointer">
                    <p className="text-2xl font-black text-[#006B3F]">{item.num}</p>
                    <p className="text-[10px] font-bold text-neutral-500 uppercase">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10. Footer */}
      <footer className={`pt-16 pb-8 border-t ${highContrast ? 'bg-black text-yellow-400 border-yellow-400' : 'bg-neutral-900 text-neutral-400'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Column 1: Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6 grayscale brightness-200">
                <img src="https://brta.gov.bd/themes/pms_default/images/logo.png" className="h-10" alt="BRTA" />
                <h2 className="font-bold text-white text-lg">{lang === 'bn' ? 'বিআরটিএ' : 'BRTA'}</h2>
              </div>
              <p className="text-sm leading-relaxed mb-6 italic">নিরাপদ সড়ক আমাদের অঙ্গীকার।</p>
              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-2"><MapPin size={16} /> {t.footer.address}</p>
                <p className="flex items-center gap-2"><Phone size={16} /> {t.footer.hotline}</p>
              </div>
            </div>

            {/* Column 2: Links */}
            <div>
              <h4 className="font-bold text-white mb-6 underline decoration-[#C8A951] decoration-2 underline-offset-8 uppercase tracking-widest text-xs">{t.footer.links[0]}</h4>
              <ul className="space-y-3 text-sm">
                {['সড়ক পরিবহন ও মহাসড়ক বিভাগ', 'বিআরটিসি', 'ডিটিসিএ', 'জননিরাপত্তা বিভাগ'].map((link, idx) => (
                  <li key={idx}><a href="#" className="hover:text-white transition-colors flex items-center gap-1">{link} <ExternalLink size={12} /></a></li>
                ))}
              </ul>
            </div>

            {/* Column 3: Sitemap */}
            <div>
              <h4 className="font-bold text-white mb-6 underline decoration-[#C8A951] decoration-2 underline-offset-8 uppercase tracking-widest text-xs">{lang === 'bn' ? 'সাইট ম্যাপ' : 'Sitemap'}</h4>
              <ul className="space-y-3 text-sm">
                {t.nav.map((item, idx) => (
                  <li key={idx}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Column 4: Social */}
            <div>
              <h4 className="font-bold text-white mb-6 underline decoration-[#C8A951] decoration-2 underline-offset-8 uppercase tracking-widest text-xs">{lang === 'bn' ? 'সামাজিক যোগাযোগ' : 'Social Media'}</h4>
              <div className="flex gap-4 mb-6">
                <a href="https://www.facebook.com/brta.gob.bd" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#006B3F] transition-colors"><Globe size={20} /></a>
              </div>
              <p className="text-[10px] uppercase font-black tracking-widest opacity-40 mb-2">Technical Support</p>
              <div className="flex items-center gap-2 opacity-60">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/8/84/Government_Seal_of_Bangladesh.svg" className="h-6" alt="a2i" />
                 <span className="text-xs font-bold italic">Aspire to Innovate (a2i)</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:row items-center justify-between gap-4 text-[10px] sm:text-xs font-bold uppercase tracking-widest opacity-40">
            <p>© ২০২৬ বিআরটিএ, সর্বস্বত্ব সংরক্ষিত</p>
            <div className="flex gap-6">
               <a href="#">Security</a>
               <a href="#">Privacy</a>
               <a href="#">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BRTAHomepage;
