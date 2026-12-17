/* Remembers the ES / EN choice when a language link is used. The head script
   in BaseLayout reads it back on the next visit. */

import { normaliseLang } from '@/i18n/lang';
import { langCookie } from '@/lib/lang-cookie';

const siteHost = document.documentElement.dataset.siteHost ?? '';

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-lang-switch]') : null;
  if (!target) return;
  document.cookie = langCookie(normaliseLang(target.dataset.langSwitch), location.hostname, siteHost);
});
