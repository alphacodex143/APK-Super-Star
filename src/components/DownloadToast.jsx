import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { useApk } from '../context/ApkContext';

// "Download Started" notification shown after any Download APK button is clicked
export default function DownloadToast() {
  const { showToast, apkInfo, formatSize } = useApk();

  return (
    <AnimatePresence>
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          role="status"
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
  );
}
