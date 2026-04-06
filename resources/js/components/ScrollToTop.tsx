import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls window to top on route change
 * Should be placed inside <BrowserRouter />
 * Usage: <ScrollToTop />
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth', // change to 'auto' if you want instant scroll
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
