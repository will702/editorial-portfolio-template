import { useEffect } from 'react';
import { site } from '../data/site';

interface DocumentMeta {
  title?: string;
  description?: string;
}

/**
 * Sets document.title and the meta description for the current route.
 * Pass no title to fall back to the default site SEO title.
 */
export function useDocumentMeta({ title, description }: DocumentMeta = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${site.name}` : site.seo.title;
    document.title = fullTitle;

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (metaDesc) {
      metaDesc.content = description ?? site.seo.description;
    }
  }, [title, description]);
}
