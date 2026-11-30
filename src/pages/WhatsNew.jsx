import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { Download, Sparkles, ChevronDown, CheckCircle, Smartphone, ShieldCheck, ArrowDown } from 'lucide-react';
import { useApk } from '../context/ApkContext';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { PAGE_META } from '../seo';
import { releases } from '../data/updates';

// "2026-07-30" -> "30 Jul 2026" (parsed as a local date so it never shifts a day)
const formatReleaseDate = (ymd) => {
  const [y, m, d] = String(ymd).split('-').map(Number);
  if (!y || !m || !d) return ymd;
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const formatIsoDate = (iso) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const releaseId = (version) => `v-${String(version).replace(/[^a-zA-Z0-9]+/g, '-')}`;

const UPDATE_STEPS = [
  {
    title: 'Download the new app',
    text: 'Tap "Update now" to download the latest version.'
  },
  {
    title: 'Install over the old app',
    text: 'Open the file and tap Install. No need to uninstall the old app.'
  },
  {
    title: 'Blocked by Android?',
    text: 'Allow "Install unknown apps" for your browser in Settings, then try again.'
  }
];

// Glowing "NEW" tag for the newest release
function NewBadge() {
  return (
    <span className="relative inline-flex">
      <span className="absolute inset-0 rounded-full bg-[#D32F2F] blur-md opacity-60 motion-safe:animate-pulse" aria-hidden="true" />
      <span className="relative inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#D32F2F] text-white text-[10px] font-extrabold tracking-wider shadow-md shadow-red-500/30">
        <Sparkles className="h-3 w-3 text-amber-200" aria-hidden="true" />
        NEW
      </span>
    </span>
  );
}

function ReleaseCard({ release, isNewest, isLatest, isOpen, isHighlighted, onToggle }) {
  const id = releaseId(release.version);
  const panelId = `${id}-details`;
  const highlights = release.highlights || [];
  const fixes = release.fixes || [];

  return (
    <li className="relative pl-8 sm:pl-12">
      {/* Timeline dot */}
      <span
        className={`absolute left-0 top-7 h-4 w-4 rounded-full border-2 border-white ${
          isNewest ? 'bg-[#D32F2F] ring-4 ring-red-100' : 'bg-slate-300 ring-4 ring-slate-100'
        }`}
        aria-hidden="true"
      />

      <motion.article
        id={id}
        aria-labelledby={`${id}-title`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className={`scroll-mt-28 bg-white rounded-3xl border shadow-lg shadow-slate-100/50 transition-all duration-500 ${
          isHighlighted ? 'border-[#C89B3C] ring-4 ring-[#C89B3C]/30' : isNewest ? 'border-red-100' : 'border-slate-100'
        }`}
      >
        <h2 className="m-0">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={panelId}
            className="w-full text-left p-5 sm:p-7 flex items-start justify-between gap-4 rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D32F2F]"
          >
            <span className="flex-1 min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-50 text-[#D32F2F] text-xs font-bold border border-red-100/50">
                  v{release.version}
                </span>
                {isNewest && <NewBadge />}
                {isLatest && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50 text-[#8A6420] text-[10px] font-bold tracking-wider uppercase border border-amber-200">
                    Latest
                  </span>
                )}
                <time dateTime={release.date} className="text-xs font-semibold text-slate-500">
                  {formatReleaseDate(release.date)}
                </time>
              </span>
              <span id={`${id}-title`} className="block mt-3 text-lg sm:text-2xl font-extrabold text-slate-900 leading-snug">
                {release.title}
              </span>
            </span>
            <ChevronDown
              className={`h-5 w-5 mt-1 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#D32F2F]' : 'text-slate-400'}`}
              aria-hidden="true"
            />
          </button>
        </h2>

        {release.summary && (
          <p className="px-5 sm:px-7 -mt-2 pb-5 sm:pb-7 text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            {release.summary}
          </p>
        )}

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-5 sm:px-7 pb-6 sm:pb-8 pt-5 border-t border-slate-100 space-y-6">
                {highlights.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {highlights.map((item, i) => (
                      <li
                        key={`${item.title}-${i}`}
                        className="flex gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-red-100 transition-colors"
                      >
                        <span className="flex-shrink-0 h-11 w-11 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-2xl" aria-hidden="true">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-bold text-slate-900 text-sm sm:text-base">{item.title}</h3>
                          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-1">{item.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {fixes.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold tracking-widest text-[#C89B3C] uppercase">Fixes & improvements</h3>
                    <ul className="mt-3 space-y-2">
                      {fixes.map((fix, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600 font-medium">
                          <CheckCircle className="h-4 w-4 mt-0.5 text-emerald-500 flex-shrink-0" aria-hidden="true" />
                          {fix}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </li>
  );
}

export default function WhatsNew() {
  useDocumentMeta(PAGE_META.whatsNew);

  const { apkInfo, manifestLoaded, downloadUrl, formatSize, triggerDownload } = useApk();
  const [searchParams] = useSearchParams();
  const requestedVersion = searchParams.get('v');

  const newestVersion = releases[0]?.version;
  // Newest release starts expanded, older ones collapsed
  const [openVersions, setOpenVersions] = useState(() => new Set(newestVersion ? [newestVersion] : []));
  const [highlighted, setHighlighted] = useState(null);

  // Deep link: /whats-new?v=1.2.0 -> open, scroll to and highlight that release
  useEffect(() => {
    if (!requestedVersion) return;
    const match = releases.find(r => r.version === requestedVersion);
    if (!match) return; // unknown version: just show the page normally

    setOpenVersions(prev => new Set(prev).add(match.version));
    setHighlighted(match.version);

    // wait for the expand animation before scrolling
    const scrollTimer = setTimeout(() => {
      document.getElementById(releaseId(match.version))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 350);
    const clearTimer = setTimeout(() => setHighlighted(null), 4000);
    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(clearTimer);
    };
  }, [requestedVersion]);

  const toggle = (version) => {
    setOpenVersions(prev => {
      const next = new Set(prev);
      if (next.has(version)) next.delete(version);
      else next.add(version);
      return next;
    });
  };

  const manifestDate = manifestLoaded ? formatIsoDate(apkInfo.lastModified) : null;

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex-1 w-full">

        {/* HERO */}
        <section className="pt-8 pb-12 md:pt-16 md:pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-50 text-[#D32F2F] text-xs font-bold tracking-wider uppercase border border-red-100/50 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C89B3C] fill-[#C89B3C]" aria-hidden="true" />
            App Updates
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]"
          >
            What's New in <span className="text-[#D32F2F] relative inline-block">
              Super Star Cafe
              <span className="absolute bottom-0 left-0 w-full h-1 bg-[#C89B3C] rounded-full opacity-60" aria-hidden="true"></span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-xl mx-auto text-slate-600 text-base sm:text-lg font-medium"
          >
            Every new feature we've added to the app, newest first. Update to enjoy them all!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-7 flex flex-col items-center gap-4"
          >
            {/* Latest version badge — only when the manifest loaded */}
            {manifestLoaded && (
              <div className="glass-card shadow-md rounded-2xl px-4 py-2.5 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-slate-700 border !border-amber-500/20">
                <span className="inline-flex items-center gap-1.5 text-[#D32F2F]">
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                  Latest: v{apkInfo.version}
                </span>
                <span className="text-slate-300" aria-hidden="true">•</span>
                <span>{formatSize(apkInfo.sizeBytes)}</span>
                {manifestDate && (
                  <>
                    <span className="text-slate-300" aria-hidden="true">•</span>
                    <span>{manifestDate}</span>
                  </>
                )}
              </div>
            )}

            <a
              href={downloadUrl}
              download={apkInfo.filename}
              onClick={triggerDownload}
              className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-full bg-[#D32F2F] text-white font-bold hover:bg-[#B71C1C] transition-all duration-300 shadow-xl shadow-red-500/20 active:scale-95 border-b-2 border-red-900 group focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D32F2F]"
            >
              <Download className="h-5 w-5 group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
              Update now (Download APK)
            </a>

            <a href="#how-to-update" className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#D32F2F] transition-colors">
              How to update <ArrowDown className="h-3 w-3" aria-hidden="true" />
            </a>
          </motion.div>
        </section>

        {/* RELEASES TIMELINE */}
        <section aria-label="App releases" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {releases.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-lg p-8 sm:p-10 text-center">
              <div className="text-4xl" aria-hidden="true">🍔</div>
              <h2 className="mt-3 text-xl font-extrabold text-slate-900">Updates are cooking!</h2>
              <p className="mt-2 text-slate-500 text-sm">
                There's nothing to show here yet. Check back soon to see what's new in the app.
              </p>
            </div>
          ) : (
            <ol className="relative space-y-8 before:absolute before:left-[7px] before:top-8 before:bottom-8 before:w-0.5 before:bg-gradient-to-b before:from-red-200 before:via-amber-200 before:to-slate-200">
              {releases.map((release, index) => (
                <ReleaseCard
                  key={release.version}
                  release={release}
                  isNewest={index === 0}
                  isLatest={manifestLoaded && release.version === apkInfo.version}
                  isOpen={openVersions.has(release.version)}
                  isHighlighted={highlighted === release.version}
                  onToggle={() => toggle(release.version)}
                />
              ))}
            </ol>
          )}
        </section>

        {/* HOW TO UPDATE */}
        <section id="how-to-update" className="py-14 bg-slate-100/40 border-y border-slate-200/20 scroll-mt-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-2 mb-8">
              <span className="text-xs font-bold tracking-widest text-[#D32F2F] uppercase">How to Update</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Update in 3 quick steps</h2>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {UPDATE_STEPS.map((step, i) => (
                <li key={step.title} className="flex sm:flex-col items-start sm:items-center gap-4 sm:gap-3 bg-white p-5 rounded-2xl shadow-md border border-slate-100 sm:text-center">
                  <span className={`flex-shrink-0 w-10 h-10 rounded-full text-white flex items-center justify-center font-black ${
                    ['bg-[#D32F2F]', 'bg-[#C89B3C]', 'bg-emerald-600'][i]
                  }`} aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">{step.title}</h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-1">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-500 font-semibold">
              <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              Always download updates from this official website.
            </p>
          </div>
        </section>

      </main>
    </MotionConfig>
  );
}
