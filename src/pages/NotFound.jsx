import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { PAGE_META } from '../seo';

export default function NotFound() {
  useDocumentMeta(PAGE_META.notFound);

  return (
    <main className="flex-1 w-full flex items-center justify-center px-4 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl border border-slate-100 shadow-xl p-8 sm:p-12 text-center max-w-md w-full"
      >
        <div className="text-5xl" aria-hidden="true">🍕</div>
        <p className="mt-4 text-xs font-bold tracking-widest text-[#C89B3C] uppercase">Error 404</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">Oops! This page isn't on the menu</h1>
        <p className="mt-3 text-slate-500 text-sm leading-relaxed">
          The page you're looking for doesn't exist or has moved. Let's get you back to something tasty.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D32F2F] text-white text-sm font-bold hover:bg-[#B71C1C] transition-all shadow-md shadow-red-500/20 active:scale-95"
          >
            Back to Home <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/whats-new"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-slate-800 text-sm font-bold border border-slate-200 hover:bg-slate-50 transition-all active:scale-95"
          >
            What's New
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
