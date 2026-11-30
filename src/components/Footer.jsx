import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock } from 'lucide-react';
import Logo from './Logo';
import { useApk } from '../context/ApkContext';

export default function Footer() {
  const { apkInfo, downloadUrl, triggerDownload } = useApk();

  return (
    <footer className="bg-slate-900 text-slate-350 border-t border-slate-800 mt-auto py-12 md:py-16 text-xs font-medium">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-zinc-800/80">

          {/* Column 1: Brand details */}
          <div className="md:col-span-6 space-y-4 text-center md:text-left">
            <Link to="/" className="inline-flex items-center gap-2 group justify-center md:justify-start">
              <Logo className="h-8 w-8" />
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-white tracking-tight text-sm leading-none">SUPER STAR</span>
                <span className="text-[#C89B3C] font-semibold text-[10px] tracking-widest mt-0.5 leading-none">CAFE</span>
              </div>
            </Link>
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
              <li><Link to="/whats-new" className="text-zinc-400 hover:text-white transition-colors">What's New</Link></li>
              <li><Link to="/#install" className="text-zinc-400 hover:text-white transition-colors">Installation Guide</Link></li>
              <li><Link to="/#features" className="text-zinc-400 hover:text-white transition-colors">Features List</Link></li>
            </ul>
          </div>

          {/* Column 3: Legal & Help */}
          <div className="md:col-span-3 text-center md:text-left space-y-3">
            <h4 className="font-bold text-white text-[10px] uppercase tracking-widest text-[#C89B3C]">Legal & Support</h4>
            <ul className="space-y-2">
              <li><Link to="/#contact" className="text-zinc-400 hover:text-white transition-colors">Contact Support</Link></li>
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
  );
}
