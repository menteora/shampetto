
import React from 'react';
import { CookiePage } from '../../ui/pages/CookiePage';
import { vikeNavigation } from '../../core/vikeNavigation';
import { useCookieConsent } from '../../core/useCookieConsent';

export default function Page() {
  const { resetCookies } = useCookieConsent();
  return <CookiePage navigation={vikeNavigation} onResetCookies={resetCookies} />;
}
