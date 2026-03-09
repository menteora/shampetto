
import { navigate } from 'vike/client/router';
import { NavigationContract } from './navigationContract';

export const vikeNavigation: NavigationContract = {
  goHome: () => navigate('/'),
  goPrivacy: () => navigate('/privacy'),
  goCookie: () => navigate('/cookie'),
  goSection: (id: string) => {
    // Se siamo già in home, scrolliamo. Altrimenti navighiamo all'ancora.
    if (window.location.pathname !== '/') {
      navigate(`/#${id}`);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  }
};
