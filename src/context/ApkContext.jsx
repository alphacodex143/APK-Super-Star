import React, { createContext, useContext, useEffect, useState } from 'react';

// Shared APK info for every page. Reads public/apk/manifest.json (written by the
// APK Scanner in vite.config.js) so every Download button points at the same file.

const ApkContext = createContext(null);

// Fallback used until (or if) the manifest loads — same as the original landing page.
const FALLBACK_APK = {
  filename: 'application-612c2b36-50cd-4c15-852b-5bc6e567bd18.apk',
  sizeBytes: 88652424,
  version: '1.0.0',
  lastModified: new Date().toISOString()
};

export const formatSize = (bytes) => {
  if (!bytes) return '84.5 MB';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
};

export function ApkProvider({ children }) {
  const [apkInfo, setApkInfo] = useState(FALLBACK_APK);
  // true only when the real manifest loaded (used for the "latest version" badge)
  const [manifestLoaded, setManifestLoaded] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    fetch('/apk/manifest.json')
      .then(res => {
        if (!res.ok) throw new Error('Manifest not found');
        return res.json();
      })
      .then(data => {
        if (data && data.filename) {
          setApkInfo(data);
          setManifestLoaded(true);
        }
      })
      .catch(err => {
        console.warn('Using local APK fallbacks. Manifest load omitted:', err.message);
      });
  }, []);

  const triggerDownload = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  const value = {
    apkInfo,
    manifestLoaded,
    downloadUrl: `/apk/${apkInfo.filename}`,
    formatSize,
    triggerDownload,
    showToast
  };

  return <ApkContext.Provider value={value}>{children}</ApkContext.Provider>;
}

export function useApk() {
  const ctx = useContext(ApkContext);
  if (!ctx) throw new Error('useApk must be used inside <ApkProvider>');
  return ctx;
}
