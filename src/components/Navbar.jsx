import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { useApk } from '../context/ApkContext';

// Landing-page sections. Links are "/#id" so they work from every page.
const SECTION_LINKS = [
  { id: 'features', label: 'Features' },
  { id: 'install', label: 'How to Install' },
  { id: 'download', label: 'Download App' },
  { id: 'about', label: 'About Us' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' }
];

// Small red "new" dot next to the What's New link
const NewDot = () => (
  <>
    <span className="absolute -top-1 -right-2.5 h-2 w-2 rounded-full bg-[#D32F2F] ring-2 ring-white" aria-hidden="true" />
    <span className="sr-only">(new updates)</span>
  </>
);

export default function Navbar() {
  const { apkInfo, downloadUrl, formatSize, triggerDownload } = useApk();
  const { pathname } = useLocation();

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scrolled state for Navbar shadow and glass effect
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu whenever the page changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const goTop = () => {
    if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`sticky top-0 w-full z-40 transition-all duration-300 ${
      scrolled ? 'glass shadow-md py-3 border-b border-slate-200/50' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" onClick={goTop} className="flex items-center gap-2.5 group">
          <Logo className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-extrabold text-slate-900 tracking-tight text-lg leading-none">SUPER STAR</span>
            <span className="text-[#C89B3C] font-semibold text-xs tracking-widest mt-0.5 leading-none">CAFE</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {SECTION_LINKS.map(link => (
            <Link
              key={link.id}
              to={`/#${link.id}`}
              className="text-sm font-medium text-slate-600 hover:text-[#D32F2F] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <NavLink
            to="/whats-new"
            className={({ isActive }) => `relative text-sm transition-colors whitespace-nowrap ${
              isActive
                ? 'font-semibold text-[#D32F2F] after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#C89B3C]'
                : 'font-medium text-slate-600 hover:text-[#D32F2F]'
            }`}
          >
            What's New
            <NewDot />
          </NavLink>
        </div>

        {/* Download CTA Navbar Button */}
        <div className="hidden lg:block">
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
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D32F2F]"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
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
            className="lg:hidden glass border-b border-slate-200/50 absolute top-full left-0 w-full overflow-hidden shadow-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              <NavLink
                to="/whats-new"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => `flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold ${
                  isActive ? 'bg-red-50 text-[#D32F2F]' : 'text-slate-700 hover:bg-slate-100 hover:text-[#D32F2F]'
                }`}
              >
                <span>What's New</span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#D32F2F] text-white text-[10px] font-extrabold tracking-wider">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                  NEW
                </span>
              </NavLink>
              {SECTION_LINKS.map(link => (
                <Link
                  key={link.id}
                  to={`/#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#D32F2F]"
                >
                  {link.label}
                </Link>
              ))}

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
  );
}
