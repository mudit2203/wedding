import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { leadByPath } from './src/data/lead.js'

/**
 * Writes each page's first big picture into index.html, with a tiny script
 * that asks for the current page's one straight away. The picture then
 * downloads alongside the site's code instead of after it. It goes at the end
 * of <head>, after the viewport tag, so phones pick the phone-sized file.
 */
function leadPictures() {
  const script = `window.__leadPictures=${JSON.stringify(leadByPath)};(function(){var p=window.__leadPictures[location.pathname.replace(/\\/+$/,'')||'/'];if(!p)return;var l=document.createElement('link');l.rel='preload';l.as='image';l.imageSrcset=p.srcSet;l.imageSizes=p.sizes;document.head.appendChild(l)})()`
  return {
    name: 'lead-pictures',
    transformIndexHtml: () => [{ tag: 'script', children: script, injectTo: 'head' }],
  }
}

// Older phones still in use (iPhones on iOS 14-16, older Android browsers and
// the in-app browsers of WhatsApp and Instagram) can't run the newest
// JavaScript and CSS, and would show a blank page or no animations. Build for
// them too; modern phones lose nothing.
const browsers = ['chrome80', 'edge88', 'firefox78', 'safari13.1', 'ios13.4']

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), leadPictures()],
  build: { target: browsers, cssTarget: browsers },
})
