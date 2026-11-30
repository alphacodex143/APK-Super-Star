import { useEffect } from 'react';

function setMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

// Sets the page title, meta description and Open Graph / Twitter tags for the current page.
export default function useDocumentMeta({ title, description }) {
  useEffect(() => {
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'twitter:title', title);
    setMeta('property', 'twitter:description', description);
  }, [title, description]);
}
