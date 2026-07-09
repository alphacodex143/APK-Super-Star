import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  Phone, 
  CheckCircle, 
  ShieldCheck, 
  Star, 
  Sparkles, 
  MapPin, 
  ChevronDown, 
  Menu, 
  X, 
  MessageSquare, 
  Mail, 
  ArrowRight, 
  Smartphone, 
  Lock
} from 'lucide-react';
import { CONTACT_INFO, FAQS } from './config';
import logoSvg from './assets/vit.svg';

function App() {
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Active FAQ state
  const [activeFaq, setActiveFaq] = useState(null);
  
  // Scrolled state for Navbar shadow and glass effect
  const [scrolled, setScrolled] = useState(false);
  
  // APK File info state (with fallbacks based on original list_dir details)
  const [apkInfo, setApkInfo] = useState({
    filename: 'application-612c2b36-50cd-4c15-852b-5bc6e567bd18.apk',
    sizeBytes: 88652424,
    version: '1.0.0',
    lastModified: new Date().toISOString()
  });
  
  // Download notice state
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    // Scroll event listener for navbar
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Fetch dynamic APK manifest
    fetch('/apk/manifest.json')
      .then(res => {
        if (!res.ok) throw new Error('Manifest not found');
        return res.json();
      })
      .then(data => {
        if (data && data.filename) {
          setApkInfo(data);
          console.log('Successfully loaded latest APK manifest:', data);
        }
      })
      .catch(err => {
        console.warn('Using local APK fallbacks. Manifest load omitted:', err.message);
      });
      
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const formatSize = (bytes) => {
    if (!bytes) return '84.5 MB';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  const downloadUrl = `/apk/${apkInfo.filename}`;

  const triggerDownload = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  // Toggle FAQ handler
  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Logo component — uses the official brand SVG imported from assets
  const Logo = ({ className = "h-9 w-9" }) => (
    <img
      src={logoSvg}
      alt="Super Star Cafe Logo"
      className={className}
      style={{ objectFit: 'contain' }}
    />
  );

  return (
    <div className="relative min-h-screen flex flex-col font-sans bg-slate-50 overflow-hidden">
      
      {/* Dynamic Background Blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-[30%] -left-20 w-[450px] h-[450px] bg-amber-500/8 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-100px] w-96 h-96 bg-red-500/8 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Toast Download Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-4 right-4 md:left-auto md:right-8 z-50 glass border border-green-500/20 shadow-2xl p-4 rounded-xl flex items-center gap-4 max-w-sm"
          >
            <div className="bg-green-500 text-white p-2 rounded-lg">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Download Started</h4>
              <p className="text-slate-500 text-xs mt-0.5">
                Downloading: {apkInfo.filename.slice(0, 18)}...apk ({formatSize(apkInfo.sizeBytes)})
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAVBAR */}
      <nav className={`sticky top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'glass shadow-md py-3 border-b border-slate-200/50' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <Logo className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-extrabold text-slate-900 tracking-tight text-lg leading-none">SUPER STAR</span>
              <span className="text-[#C89B3C] font-semibold text-xs tracking-widest mt-0.5 leading-none">CAFE</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-[#D32F2F] transition-colors">Features</a>
            <a href="#install" className="text-sm font-medium text-slate-600 hover:text-[#D32F2F] transition-colors">How to Install</a>
            <a href="#download" className="text-sm font-medium text-slate-600 hover:text-[#D32F2F] transition-colors">Download App</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-[#D32F2F] transition-colors">About Us</a>
            <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-[#D32F2F] transition-colors">FAQ</a>
            <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-[#D32F2F] transition-colors">Contact</a>
          </div>

          {/* Download CTA Navbar Button */}
          <div className="hidden md:block">
            <a 
              href={downloadUrl}
              download={apkInfo.filename}
              onClick={triggerDownload}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D32F2F] text-white text-xs font-semibold hover:bg-[#B71C1C] transition-all duration-300 shadow-md shadow-red-500/10 hover:shadow-red-500/20 active:scale-95"
            >
              <Download className="h-3.5 w-3.5" />
              Download App
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden glass border-b border-slate-200/50 absolute top-full left-0 w-full overflow-hidden shadow-lg"
            >
              <div className="px-4 pt-2 pb-6 space-y-3">
                <a 
                  href="#features" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#D32F2F]"
                >
                  Features
                </a>
                <a 
                  href="#install" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#D32F2F]"
                >
                  How to Install
                </a>
                <a 
                  href="#download" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#D32F2F]"
                >
                  Download App
                </a>
                <a 
                  href="#about" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#D32F2F]"
                >
                  About Us
                </a>
                <a 
                  href="#faq" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#D32F2F]"
                >
                  FAQ
                </a>
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#D32F2F]"
                >
                  Contact
                </a>
                
                <div className="pt-3 border-t border-slate-200/60">
                  <a 
                    href={downloadUrl}
                    download={apkInfo.filename}
                    onClick={() => {
                      triggerDownload();
                      setMobileMenuOpen(false);
                    }}
                    className="flex w-full items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D32F2F] text-white font-bold hover:bg-[#B71C1C] transition-all shadow-md active:scale-95 text-sm"
                  >
                    <Download className="h-4 w-4" />
                    Download APK ({formatSize(apkInfo.sizeBytes)})
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-8 pb-20 md:pt-16 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Promo Tag */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-50 text-[#D32F2F] text-xs font-bold tracking-wider uppercase border border-red-100/50 shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C89B3C] fill-[#C89B3C]" />
              Super Star Cafe Official App
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
            >
              Fresh Food Delivered <br className="hidden sm:inline" />
              Within <span className="text-[#D32F2F] relative inline-block">
                10 KM
                <span className="absolute bottom-1 left-0 w-full h-1 bg-[#C89B3C] rounded-full opacity-60"></span>
              </span>
            </motion.h1>

            {/* Subtitle list */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-xl mx-auto lg:mx-0 text-slate-600 text-base sm:text-lg space-y-2.5 font-medium"
            >
              <p>Order fresh and delicious food directly from Super Star Cafe.</p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-slate-500 font-semibold pt-1">
                <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-green-500" /> Fast Delivery</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-green-500" /> Cash On Delivery</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-green-500" /> Easy Ordering</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <a 
                href={downloadUrl}
                download={apkInfo.filename}
                onClick={triggerDownload}
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-full bg-[#D32F2F] text-white font-bold hover:bg-[#B71C1C] transition-all duration-300 shadow-xl shadow-red-500/20 active:scale-95 border-b-2 border-red-900 group"
              >
                <Download className="h-5 w-5 group-hover:translate-y-0.5 transition-transform" />
                Download APK ({formatSize(apkInfo.sizeBytes)})
              </a>
              <a 
                href={CONTACT_INFO.phoneLink}
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-800 font-bold border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 shadow-sm active:scale-95"
              >
                <Phone className="h-5 w-5 text-[#C89B3C]" />
                Call Cafe
              </a>
            </motion.div>
          </div>

          {/* Right Mockup Column */}
          <div className="lg:col-span-5 flex justify-center items-center relative mt-10 lg:mt-0">
            
            {/* Ambient glows behind device */}
            <div className="absolute w-72 h-72 bg-gradient-to-tr from-[#D32F2F]/20 to-[#C89B3C]/20 rounded-full blur-[60px] -z-10" />

            {/* Floating Food Badges */}
            <div className="absolute -left-4 top-1/4 animate-float-slow bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2.5 z-20">
              <div className="text-2xl">🍕</div>
              <div className="text-left">
                <div className="text-[10px] font-bold text-slate-400 leading-none">HOT PIZZA</div>
                <div className="text-xs font-bold text-slate-800 leading-none mt-1">₹149 onwards</div>
              </div>
            </div>

            <div className="absolute -right-4 top-10 animate-float-medium bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2.5 z-20">
              <div className="text-2xl">🍔</div>
              <div className="text-left">
                <div className="text-[10px] font-bold text-slate-400 leading-none">CRISPY BURGER</div>
                <div className="text-xs font-bold text-slate-800 leading-none mt-1">Free Delivery</div>
              </div>
            </div>

            <div className="absolute -right-8 bottom-1/4 animate-float-fast bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2.5 z-20">
              <div className="text-2xl">🥤</div>
              <div className="text-left">
                <div className="text-[10px] font-bold text-slate-400 leading-none">THICK SHAKES</div>
                <div className="text-xs font-bold text-slate-800 leading-none mt-1">Pure Freshness</div>
              </div>
            </div>

            {/* 3D Phone Mockup Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 50, delay: 0.2 }}
              className="relative w-[300px] h-[610px] bg-slate-950 rounded-[42px] p-3 shadow-2xl border-4 border-slate-800 flex-shrink-0"
              style={{
                boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(211, 47, 47, 0.08)'
              }}
            >
              {/* Camera punch-hole */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-900 rounded-full z-30 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-blue-950 rounded-full" />
              </div>

              {/* Speaker mesh */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-1 bg-slate-800 rounded-full z-30" />

              {/* Phone Screen Screen Glass Content */}
              <div className="relative w-full h-full bg-slate-50 rounded-[34px] overflow-hidden flex flex-col z-10 border border-slate-900/10">
                
                {/* Status Bar */}
                <div className="px-5 pt-3 pb-1 flex justify-between items-center text-[10px] font-bold text-slate-700 bg-white">
                  <span>9:41 AM</span>
                  <div className="flex items-center gap-1.5">
                    <span>5G</span>
                    <div className="w-4 h-2 border border-slate-700 rounded-sm p-0.5 flex items-center">
                      <div className="w-full h-full bg-slate-700" />
                    </div>
                  </div>
                </div>

                {/* App Header */}
                <div className="bg-white px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Logo className="h-6 w-6" />
                    <span className="font-extrabold text-[12px] text-slate-900 tracking-tight leading-none">SUPER STAR</span>
                  </div>
                  <div className="bg-red-50 text-[#D32F2F] text-[9px] font-bold px-2 py-0.5 rounded-full border border-red-100 flex items-center gap-0.5">
                    <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                    Open
                  </div>
                </div>

                {/* App Content Area */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-none">
                  
                  {/* Banner */}
                  <div className="bg-gradient-to-r from-[#D32F2F] to-red-800 text-white p-3 rounded-2xl relative overflow-hidden">
                    <div className="absolute -right-3 -bottom-3 opacity-10">
                      <Logo className="h-20 w-20" />
                    </div>
                    <div className="text-[10px] font-bold tracking-wider text-amber-300">WEEKEND SPECIAL</div>
                    <div className="text-sm font-extrabold mt-0.5 leading-tight">30% OFF ON ALL DESSERTS</div>
                    <div className="text-[9px] text-red-100 mt-2 font-semibold">Code: STAR30 | Min. ₹200 order</div>
                  </div>

                  {/* Categories Row */}
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 tracking-wider">POPULAR CATEGORIES</div>
                    <div className="flex gap-2 mt-1.5 overflow-x-auto pb-1 scrollbar-none">
                      <div className="flex-shrink-0 bg-white border border-slate-100 px-3 py-1.5 rounded-full flex items-center gap-1">
                        <span className="text-[11px]">🍕</span>
                        <span className="text-[9px] font-bold text-slate-700">Pizza</span>
                      </div>
                      <div className="flex-shrink-0 bg-red-50 border border-red-100 px-3 py-1.5 rounded-full flex items-center gap-1">
                        <span className="text-[11px]">🍔</span>
                        <span className="text-[9px] font-bold text-[#D32F2F]">Burgers</span>
                      </div>
                      <div className="flex-shrink-0 bg-white border border-slate-100 px-3 py-1.5 rounded-full flex items-center gap-1">
                        <span className="text-[11px]">🍟</span>
                        <span className="text-[9px] font-bold text-slate-700">Sides</span>
                      </div>
                    </div>
                  </div>

                  {/* Food List */}
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold text-slate-400 tracking-wider">RECOMMENDED FOOD</div>
                    
                    {/* Item 1 */}
                    <div className="bg-white p-2.5 rounded-2xl border border-slate-100 flex gap-2.5 shadow-sm">
                      <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center text-2xl font-bold flex-shrink-0">
                        🍔
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[11px] text-slate-800 block truncate">Double Cheese Cafe Burger</span>
                          <span className="font-extrabold text-[10px] text-[#D32F2F] flex-shrink-0">₹129</span>
                        </div>
                        <div className="text-[9px] text-slate-400 truncate mt-0.5">Classic double patty with melted cheddar.</div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[9px] text-amber-500 font-semibold flex items-center gap-0.5">
                            <Star className="h-2.5 w-2.5 fill-amber-500 stroke-none" /> 4.8 (120+)
                          </span>
                          <button className="bg-[#C89B3C] text-white font-bold text-[9px] px-2.5 py-1 rounded-lg hover:bg-amber-600">
                            ADD
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Item 2 */}
                    <div className="bg-white p-2.5 rounded-2xl border border-slate-100 flex gap-2.5 shadow-sm">
                      <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-2xl font-bold flex-shrink-0">
                        🍕
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[11px] text-slate-800 block truncate">Super Star Special Pizza</span>
                          <span className="font-extrabold text-[10px] text-[#D32F2F] flex-shrink-0">₹249</span>
                        </div>
                        <div className="text-[9px] text-slate-400 truncate mt-0.5">Paneer tikka, capsicum, golden corn & extra cheese.</div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[9px] text-amber-500 font-semibold flex items-center gap-0.5">
                            <Star className="h-2.5 w-2.5 fill-amber-500 stroke-none" /> 4.9 (240+)
                          </span>
                          <button className="bg-[#C89B3C] text-white font-bold text-[9px] px-2.5 py-1 rounded-lg hover:bg-amber-600">
                            ADD
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom App Navigation Mockup */}
                <div className="bg-white border-t border-slate-100 px-4 py-2.5 flex justify-between items-center text-slate-400">
                  <div className="flex flex-col items-center text-[#D32F2F]">
                    <span className="text-lg leading-none">🏠</span>
                    <span className="text-[8px] font-bold mt-0.5">Home</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-lg leading-none">🛍️</span>
                    <span className="text-[8px] font-semibold mt-0.5">Orders</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-lg leading-none">💬</span>
                    <span className="text-[8px] font-semibold mt-0.5">Support</span>
                  </div>
                </div>

                {/* Android Bottom Navigation Pill */}
                <div className="bg-white py-1 flex justify-center items-center">
                  <div className="w-24 h-1 bg-slate-300 rounded-full" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* OFFICIAL APP SECTION */}
      <section className="bg-slate-100/50 py-16 border-y border-slate-200/40 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card border border-amber-500/20 shadow-xl rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden"
          >
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#C89B3C]/5 rounded-bl-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#D32F2F]/5 rounded-tr-full pointer-events-none" />

            <div className="inline-flex items-center justify-center p-3 rounded-full bg-emerald-50 text-emerald-600 mb-4 border border-emerald-100 shadow-sm">
              <ShieldCheck className="h-8 w-8" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Official Android Application</h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto mt-3">
              This is the official mobile application of Super Star Cafe. Download exclusively from this page to guarantee a safe, secure, and ad-free experience.
            </p>

            {/* Badge Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-slate-200/50">
              
              <div className="flex items-center gap-2 p-3 bg-white/60 rounded-xl border border-slate-200/50 text-left">
                <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <span className="text-xs font-bold text-slate-800">Official Build</span>
              </div>
              
              <div className="flex items-center gap-2 p-3 bg-white/60 rounded-xl border border-slate-200/50 text-left">
                <ShieldCheck className="h-5 w-5 text-[#C89B3C] flex-shrink-0" />
                <span className="text-xs font-bold text-slate-800">Safe Download</span>
              </div>

              <div className="flex items-center gap-2 p-3 bg-white/60 rounded-xl border border-slate-200/50 text-left">
                <Sparkles className="h-5 w-5 text-[#D32F2F] flex-shrink-0" />
                <span className="text-xs font-bold text-slate-800">No Ads</span>
              </div>

              <div className="flex items-center gap-2 p-3 bg-white/60 rounded-xl border border-slate-200/50 text-left">
                <Lock className="h-5 w-5 text-indigo-500 flex-shrink-0" />
                <span className="text-xs font-bold text-slate-800">Secure APK</span>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-mt-10">
        
        <div className="max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-[#C89B3C] uppercase">Why Choose Us?</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Designed for a Premium Food Experience</h2>
          <p className="text-slate-600 text-sm sm:text-base">Enjoy a seamless ordering and delivery ecosystem engineered for local food enthusiasts.</p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Card 1 */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-100/50 text-left space-y-4 hover:border-red-100 transition-colors"
          >
            <div className="inline-flex p-3 rounded-2xl bg-rose-50 text-[#D32F2F]">
              <span className="text-3xl">🚚</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Fast Delivery</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Piping hot meals delivered directly to your location within minutes. Our smart dispatch riders ensure fresh food fast.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-100/50 text-left space-y-4 hover:border-amber-100 transition-colors"
          >
            <div className="inline-flex p-3 rounded-2xl bg-amber-50 text-[#C89B3C]">
              <span className="text-3xl">📍</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Live Order Tracking</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Never wonder where your food is. Real-time updates let you track prep, dispatch, and final arrival on your screen.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-100/50 text-left space-y-4 hover:border-green-100 transition-colors"
          >
            <div className="inline-flex p-3 rounded-2xl bg-emerald-50 text-emerald-600">
              <span className="text-3xl">🍔</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Fresh Food</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Prepared fresh in our clean, hygienic kitchen using locally-sourced ingredients, secret spices, and high culinary standards.
            </p>
          </motion.div>

          {/* Card 4 */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-100/50 text-left space-y-4 hover:border-indigo-100 transition-colors"
          >
            <div className="inline-flex p-3 rounded-2xl bg-indigo-50 text-indigo-600">
              <span className="text-3xl">💰</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Cash On Delivery</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Zero transaction anxiety. Place orders quickly from the app and pay with cash or UPI on-site upon delivery.
            </p>
          </motion.div>

          {/* Card 5 */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-100/50 text-left space-y-4 hover:border-amber-100 transition-colors"
          >
            <div className="inline-flex p-3 rounded-2xl bg-amber-50 text-[#C89B3C]">
              <span className="text-3xl">⭐</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Premium Experience</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Indulge in carefully-packaged meals, five-star customer support, and elite taste crafted with years of expertise.
            </p>
          </motion.div>

          {/* Card 6 */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-100/50 text-left space-y-4 hover:border-red-100 transition-colors"
          >
            <div className="inline-flex p-3 rounded-2xl bg-rose-50 text-[#D32F2F]">
              <span className="text-3xl">📱</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Easy Ordering</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              A light, super-fast Android app custom tailored for responsive, painless food discovery, custom adds, and quick checkout.
            </p>
          </motion.div>

        </div>
      </section>

      {/* HOW TO INSTALL */}
      <section id="install" className="py-20 bg-slate-100/40 border-y border-slate-200/20 scroll-mt-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold tracking-widest text-[#D32F2F] uppercase">Installation Guide</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">3 Easy Steps to Good Food</h2>
            <p className="text-slate-600 text-sm sm:text-base">Follow this quick procedure to configure our app and start browsing our premium menu.</p>
          </div>

          {/* Steps Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            
            {/* Desktop Connector Lines */}
            <div className="hidden md:block absolute top-14 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-red-200 via-amber-200 to-red-200 -z-10" />

            {/* Step 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4 flex flex-col items-center bg-white p-6 rounded-2xl shadow-md border border-slate-100 relative"
            >
              <div className="w-14 h-14 rounded-full bg-[#D32F2F] text-white flex items-center justify-center font-black text-xl shadow-lg shadow-red-500/10">
                1
              </div>
              <h3 className="font-bold text-lg text-slate-900 mt-2">Download APK</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Click any download button on this page. The official secure APK ({formatSize(apkInfo.sizeBytes)}) starts saving instantly.
              </p>
              <a 
                href={downloadUrl}
                download={apkInfo.filename}
                onClick={triggerDownload}
                className="inline-flex items-center gap-1 text-xs text-[#D32F2F] font-bold hover:underline"
              >
                Click to Start <ArrowRight className="h-3 w-3" />
              </a>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="space-y-4 flex flex-col items-center bg-white p-6 rounded-2xl shadow-md border border-slate-100"
            >
              <div className="w-14 h-14 rounded-full bg-[#C89B3C] text-white flex items-center justify-center font-black text-xl shadow-lg shadow-amber-500/10">
                2
              </div>
              <h3 className="font-bold text-lg text-slate-900 mt-2">Install Application</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Open the downloaded file. Toggle 'Allow from Unknown Sources' if prompted by Android security, and click install.
              </p>
              <span className="text-xs text-slate-400 font-semibold italic">Takes less than 15 seconds</span>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-4 flex flex-col items-center bg-white p-6 rounded-2xl shadow-md border border-slate-100"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-emerald-500/10">
                3
              </div>
              <h3 className="font-bold text-lg text-slate-900 mt-2">Enjoy Fresh Food</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Launch the Super Star Cafe app, configure your location, add delicious dishes to cart, and enjoy Cash on Delivery.
              </p>
              <span className="text-xs text-emerald-600 font-bold">✨ Fast delivery within 10 KM</span>
            </motion.div>

          </div>
        </div>
      </section>

      {/* DOWNLOAD SECTION */}
      <section id="download" className="py-20 md:py-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-slate-900 via-zinc-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 overflow-hidden shadow-2xl border border-zinc-800"
        >
          {/* Subtle grid patterns */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
          
          {/* Outer brand glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-red-600/15 rounded-full blur-[80px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left text */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950 text-red-400 text-xs font-bold tracking-wider uppercase border border-red-900/30">
                <Smartphone className="h-3.5 w-3.5" />
                Latest Stable Release
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Ready to Experience <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#C89B3C]">Super Star Cafe</span> App?
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Download the official APK file, safe from ads or spyware, and order freshly prepared meals with rapid delivery.
              </p>
              
              {/* Device metadata badges */}
              <div className="grid grid-cols-2 gap-3 pt-3">
                <div className="flex flex-col p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Version</span>
                  <span className="text-sm font-semibold text-zinc-200 mt-1">{apkInfo.version} (Stable)</span>
                </div>
                <div className="flex flex-col p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Package Size</span>
                  <span className="text-sm font-semibold text-zinc-200 mt-1">{formatSize(apkInfo.sizeBytes)}</span>
                </div>
                <div className="flex flex-col p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Compatibility</span>
                  <span className="text-sm font-semibold text-zinc-200 mt-1">Android 5.0+</span>
                </div>
                <div className="flex flex-col p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Security Checked</span>
                  <span className="text-sm font-semibold text-emerald-400 mt-1 flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4" /> Secure APK
                  </span>
                </div>
              </div>
            </div>

            {/* Right Download Button block */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-4">
              <a 
                href={downloadUrl}
                download={apkInfo.filename}
                onClick={triggerDownload}
                className="inline-flex flex-col items-center justify-center w-full max-w-xs py-7 px-8 rounded-3xl bg-gradient-to-b from-[#D32F2F] to-[#B71C1C] text-white hover:from-[#E53935] hover:to-[#C62828] transition-all duration-300 shadow-2xl shadow-red-600/30 active:scale-95 group border-b-4 border-red-950"
              >
                <div className="bg-red-950/40 p-3.5 rounded-full mb-3 group-hover:scale-110 transition-transform">
                  <Download className="h-8 w-8 text-[#C89B3C] animate-bounce" />
                </div>
                <span className="font-extrabold text-lg tracking-tight uppercase">Download APK</span>
                <span className="text-[11px] text-red-200 mt-1 font-medium">Size: {formatSize(apkInfo.sizeBytes)} | Secure Build</span>
              </a>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500 font-semibold">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Verified safe download by Play Protect
              </div>
            </div>

          </div>
        </motion.div>
      </section>

      {/* ABOUT US */}
      <section id="about" className="py-20 md:py-28 bg-slate-100/40 border-y border-slate-200/20 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Graphics/Logo */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative bg-white p-8 rounded-3xl shadow-xl border border-slate-200/50 flex flex-col items-center max-w-sm text-center"
              >
                {/* Decorative border */}
                <div className="absolute inset-2 border-2 border-dashed border-[#C89B3C]/30 rounded-2xl pointer-events-none" />
                
                <Logo className="h-28 w-28 drop-shadow-xl" />
                
                <h3 className="text-xl font-black text-slate-800 mt-5">SUPER STAR CAFE</h3>
                <p className="text-[#C89B3C] text-xs font-bold tracking-widest mt-1">MAHARASHTRA, INDIA</p>
                <div className="w-12 h-0.5 bg-red-200 my-4" />
                <p className="text-slate-500 text-xs leading-relaxed">
                  Crafting delicious memories and serving our local community with dedication, hygiene, and authentic recipes.
                </p>
                <div className="mt-6 flex items-center gap-1 text-[#C89B3C] font-semibold text-xs bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
                  <Star className="h-3.5 w-3.5 fill-[#C89B3C] stroke-none" /> Trusted Local Business
                </div>
              </motion.div>
            </div>

            {/* Right Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="text-xs font-bold tracking-widest text-[#D32F2F] uppercase">Our Story</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Proudly Serving Freshness</h2>
              <div className="text-slate-600 text-sm sm:text-base space-y-4 leading-relaxed font-medium">
                <p>
                  At Super Star Cafe, we believe that great food brings people together. As a trusted local cafe based in Maharashtra, we have built our reputation on high-quality service, excellent food packaging, and rich, delicious recipes.
                </p>
                <p>
                  To make ordering simple for our customers, we launched our official Android App. Now you can browse our freshly made beverages, pizzas, burgers, sides, and traditional snacks, customize your items, and order directly to your doorstep.
                </p>
              </div>

              {/* USP list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-left max-w-md mx-auto lg:mx-0">
                <div className="flex items-center gap-2.5">
                  <div className="p-1 rounded-full bg-red-100 text-[#D32F2F]">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-bold text-slate-700">100% Fresh Ingredients</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="p-1 rounded-full bg-red-100 text-[#D32F2F]">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-bold text-slate-700">Fast 10 KM Delivery Radius</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="p-1 rounded-full bg-red-100 text-[#D32F2F]">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-bold text-slate-700">Strict Kitchen Hygiene</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="p-1 rounded-full bg-red-100 text-[#D32F2F]">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-bold text-slate-700">Cash/UPI on Delivery</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-10">
        
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-[#C89B3C] uppercase">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Need Assistance? Contact Us</h2>
          <p className="text-slate-600 text-sm sm:text-base">We are here to help. Reach out via call, chat, email, or visit our physical cafe.</p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Call */}
          <a 
            href={CONTACT_INFO.phoneLink}
            className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-red-100 transition-colors shadow-md hover:shadow-lg flex flex-col items-center text-center space-y-3"
          >
            <div className="p-3 rounded-2xl bg-rose-50 text-[#D32F2F] group-hover:scale-105 transition-transform">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-base">Phone Call</h3>
            <p className="text-slate-500 text-xs">Direct support or phone orders.</p>
            <span className="text-sm font-bold text-[#D32F2F] mt-2 block">{CONTACT_INFO.phone}</span>
          </a>

          {/* Card 2: WhatsApp */}
          <a 
            href={CONTACT_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-emerald-100 transition-colors shadow-md hover:shadow-lg flex flex-col items-center text-center space-y-3"
          >
            <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:scale-105 transition-transform">
              <MessageSquare className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-base">WhatsApp</h3>
            <p className="text-slate-500 text-xs">Quick chat support & ordering.</p>
            <span className="text-sm font-bold text-emerald-600 mt-2 block">Chat with Cafe</span>
          </a>

          {/* Card 3: Email */}
          <a 
            href={CONTACT_INFO.emailLink}
            className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-[#C89B3C]/30 transition-colors shadow-md hover:shadow-lg flex flex-col items-center text-center space-y-3"
          >
            <div className="p-3 rounded-2xl bg-amber-50 text-[#C89B3C] group-hover:scale-105 transition-transform">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-base">Email Us</h3>
            <p className="text-slate-500 text-xs">General inquiries or partnerships.</p>
            <span className="text-sm font-bold text-[#C89B3C] mt-2 block truncate max-w-full">{CONTACT_INFO.email}</span>
          </a>

          {/* Card 4: Location */}
          <a 
            href={CONTACT_INFO.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-indigo-100 transition-colors shadow-md hover:shadow-lg flex flex-col items-center text-center space-y-3"
          >
            <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:scale-105 transition-transform">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-base">Our Location</h3>
            <p className="text-slate-500 text-xs">Find us on Google Maps.</p>
            <span className="text-sm font-bold text-indigo-600 mt-2 block">{CONTACT_INFO.location}</span>
          </a>

        </div>

        {/* Embedded Maps Map placeholder/graphic to look gorgeous */}
        <div className="mt-12 w-full h-80 rounded-3xl overflow-hidden shadow-lg border border-slate-200 relative bg-slate-100 flex items-center justify-center">
          {/* Subtle design styling representing maps */}
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:16px_16px] pointer-events-none" />
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10 text-center px-4">
            <div className="p-4 rounded-full bg-[#D32F2F] text-white shadow-xl shadow-red-500/30 mb-4 animate-bounce">
              <MapPin className="h-8 w-8" />
            </div>
            <h4 className="font-extrabold text-slate-800 text-lg">Super Star Cafe, Maharashtra</h4>
            <p className="text-slate-500 text-sm max-w-sm mt-1">Open Daily: 10:00 AM - 11:00 PM | Fast delivery active within 10 KM</p>
            <a 
              href={CONTACT_INFO.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-all shadow-sm active:scale-95"
            >
              Get Directions on Maps
            </a>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 md:py-28 bg-slate-100/40 border-t border-slate-200/20 scroll-mt-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
            <span className="text-xs font-bold tracking-widest text-[#D32F2F] uppercase">Frequently Asked Questions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Have Questions? We Have Answers</h2>
            <p className="text-slate-600 text-sm sm:text-base">Find answers to common questions about installing our app and placing orders.</p>
          </div>

          {/* Accordion Container */}
          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-2xl border border-slate-200/50 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D32F2F] transition-colors"
                  >
                    <span className="font-bold text-slate-800 text-sm sm:text-base">{faq.question}</span>
                    <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#D32F2F]' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-6 pb-5 pt-1 text-slate-500 text-xs sm:text-sm leading-relaxed border-t border-slate-100 whitespace-pre-line font-medium">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-350 border-t border-slate-800 mt-auto py-12 md:py-16 text-xs font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-zinc-800/80">
            
            {/* Column 1: Brand details */}
            <div className="md:col-span-6 space-y-4 text-center md:text-left">
              <a href="#" className="inline-flex items-center gap-2 group justify-center md:justify-start">
                <Logo className="h-8 w-8" />
                <div className="flex flex-col text-left">
                  <span className="font-extrabold text-white tracking-tight text-sm leading-none">SUPER STAR</span>
                  <span className="text-[#C89B3C] font-semibold text-[10px] tracking-widest mt-0.5 leading-none">CAFE</span>
                </div>
              </a>
              <p className="text-zinc-500 max-w-sm mx-auto md:mx-0">
                Fresh, hygienic, and mouth-watering dishes delivered to your doorsteps. Proudly serving delicious cafe food in Maharashtra.
              </p>
              <div className="text-zinc-500 font-semibold">
                Made with ❤️ in Maharashtra, India
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-3 text-center md:text-left space-y-3">
              <h4 className="font-bold text-white text-[10px] uppercase tracking-widest text-[#C89B3C]">Application</h4>
              <ul className="space-y-2">
                <li>
                  <a 
                    href={downloadUrl}
                    download={apkInfo.filename}
                    onClick={triggerDownload}
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    Download Latest APK
                  </a>
                </li>
                <li><a href="#install" className="text-zinc-400 hover:text-white transition-colors">Installation Guide</a></li>
                <li><a href="#features" className="text-zinc-400 hover:text-white transition-colors">Features List</a></li>
              </ul>
            </div>

            {/* Column 3: Legal & Help */}
            <div className="md:col-span-3 text-center md:text-left space-y-3">
              <h4 className="font-bold text-white text-[10px] uppercase tracking-widest text-[#C89B3C]">Legal & Support</h4>
              <ul className="space-y-2">
                <li><a href="#contact" className="text-zinc-400 hover:text-white transition-colors">Contact Support</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>

          </div>

          {/* Copyright Row */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-zinc-500 gap-4">
            <p>&copy; {new Date().getFullYear()} Super Star Cafe. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Play Protect Verified</span>
              <span>•</span>
              <span className="flex items-center gap-1.5"><Lock className="h-4 w-4 text-indigo-500" /> Secure SSL Connection</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;
