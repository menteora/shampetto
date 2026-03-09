
import React from 'react';
import { SiteShell } from '../ui/SiteShell';
import { useThemeState } from '../core/useThemeState';
import { useCookieConsent } from '../core/useCookieConsent';
import { vikeNavigation } from '../core/vikeNavigation';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { darkMode, setDarkMode } = useThemeState();
  const { cookiesAccepted, setCookiesAccepted, resetCookies } = useCookieConsent();

  return (
    <SiteShell
      navigation={vikeNavigation}
      darkMode={darkMode}
      onToggleDarkMode={setDarkMode}
      cookiesAccepted={cookiesAccepted}
      onAcceptCookies={setCookiesAccepted}
      onOpenCookiePrefs={() => vikeNavigation.goCookie()}
    >
      {children}
    </SiteShell>
  );
}
