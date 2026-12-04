import { headers, cookies } from 'next/headers';
import type { UaLocale } from '@/data/uaCourseConfig';

/**
 * Resolves regional/user display language:
 * 1. Explicit `?lang=vi` or `?lang=en` query parameter
 * 2. Stored `ua_locale` cookie preference
 * 3. Edge geo header (`x-vercel-ip-country === 'VN'`)
 * 4. Browser `Accept-Language` header containing `vi`
 * 5. Default Global English (`en`)
 */
export async function resolveUaLocale(explicitLang?: string | null): Promise<{
  locale: UaLocale;
  detectedRegion: 'VN' | 'GLOBAL';
}> {
  const hdrs = await headers();
  const cookieStore = await cookies();

  const country = (hdrs.get('x-vercel-ip-country') || '').toUpperCase();
  const acceptLang = (hdrs.get('accept-language') || '').toLowerCase();
  const detectedRegion: 'VN' | 'GLOBAL' = country === 'VN' || acceptLang.includes('vi') ? 'VN' : 'GLOBAL';

  if (explicitLang === 'vi' || explicitLang === 'en') {
    return { locale: explicitLang, detectedRegion };
  }

  const cookieLocale = cookieStore.get('ua_locale')?.value;
  if (cookieLocale === 'vi' || cookieLocale === 'en') {
    return { locale: cookieLocale, detectedRegion };
  }

  return {
    locale: detectedRegion === 'VN' ? 'vi' : 'en',
    detectedRegion,
  };
}
