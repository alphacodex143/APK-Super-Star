import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { PAGE_META } from './src/seo.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Custom script to find the latest APK in /apk/ and copy it to public/apk/
function copyLatestApk() {
  try {
    const apkDir = path.resolve(__dirname, 'apk')
    const publicApkDir = path.resolve(__dirname, 'public/apk')
    
    if (!fs.existsSync(apkDir)) {
      console.warn('Source apk directory does not exist')
      return
    }
    
    if (!fs.existsSync(publicApkDir)) {
      fs.mkdirSync(publicApkDir, { recursive: true })
    }
    
    const files = fs.readdirSync(apkDir)
    const apkFiles = files.filter(file => file.endsWith('.apk'))
    
    if (apkFiles.length === 0) {
      console.warn('No APK files found in source apk directory')
      return
    }
    
    // Sort files by stats.mtime to find the latest one
    const apkDetails = apkFiles.map(file => {
      const filePath = path.join(apkDir, file)
      const stats = fs.statSync(filePath)
      return { name: file, time: stats.mtime.getTime(), size: stats.size }
    })
    
    apkDetails.sort((a, b) => b.time - a.time)
    const latestApk = apkDetails[0].name
    const latestApkSize = apkDetails[0].size
    
    // Copy latest APK to public/apk/
    const srcPath = path.join(apkDir, latestApk)
    const destPath = path.join(publicApkDir, latestApk)
    
    fs.copyFileSync(srcPath, destPath)
    console.log(`[APK Scanner] Copied latest APK: ${latestApk} to public/apk/`)
    
    // Also write a JSON file to public/apk/manifest.json containing the filename and size
    const stats = fs.statSync(srcPath)
    const manifest = {
      filename: latestApk,
      sizeBytes: latestApkSize,
      lastModified: stats.mtime.toISOString(),
      version: '1.0.0'
    }
    fs.writeFileSync(path.join(publicApkDir, 'manifest.json'), JSON.stringify(manifest, null, 2))
    console.log(`[APK Scanner] Generated public/apk/manifest.json`)
  } catch (error) {
    console.error('[APK Scanner] Error copying APK:', error)
  }
}

// Execute copying on config load
copyLatestApk()

// Writes dist/whats-new/index.html with the What's New title/description baked in,
// so WhatsApp/Facebook link previews (which don't run JavaScript) show the right text.
// Separate from the APK Scanner above — it does not touch the APK files or manifest.
function whatsNewSharePage() {
  const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return {
    name: 'whats-new-share-page',
    apply: 'build',
    writeBundle(options) {
      const outDir = options.dir || path.resolve(__dirname, 'dist')
      const indexPath = path.join(outDir, 'index.html')
      if (!fs.existsSync(indexPath)) return
      const { title, description } = PAGE_META.whatsNew
      const t = escapeAttr(title)
      const d = escapeAttr(description)
      const html = fs.readFileSync(indexPath, 'utf8')
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
        .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${d}$2`)
        .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${t}$2`)
        .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${d}$2`)
        .replace(/(<meta\s+property="twitter:title"\s+content=")[^"]*(")/, `$1${t}$2`)
        .replace(/(<meta\s+property="twitter:description"\s+content=")[^"]*(")/, `$1${d}$2`)
      fs.mkdirSync(path.join(outDir, 'whats-new'), { recursive: true })
      fs.writeFileSync(path.join(outDir, 'whats-new', 'index.html'), html)
    }
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    whatsNewSharePage(),
  ],
})
