import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import DownloadToast from './DownloadToast';

// Shared page shell: background glows, toast, navbar, page content, footer
export default function Layout() {
  return (
    <div className="relative min-h-screen flex flex-col font-sans bg-slate-50 overflow-hidden">

      {/* Dynamic Background Blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-[30%] -left-20 w-[450px] h-[450px] bg-amber-500/8 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-100px] w-96 h-96 bg-red-500/8 rounded-full blur-[100px] pointer-events-none -z-10" />

      <DownloadToast />
      <Navbar />
      <Outlet />
      <Footer />

    </div>
  );
}
