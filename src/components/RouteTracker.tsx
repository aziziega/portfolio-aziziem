import { useEffect } from "react";
import { useLocation } from "react-router-dom";

declare global {
  interface Window {
    goatcounter?: {
      count: (opts: { path: string; title?: string; event?: boolean }) => void;
    };
  }
}

/**
 * GoatCounter SPA route tracking.
 * count.js default hanya menghitung page load pertama; SPA navigation
 * (/, /myworks) tidak tercatat tanpa pemanggilan manual seperti ini.
 */
const RouteTracker = () => {
  const location = useLocation();

  useEffect(() => {
    window.goatcounter?.count({
      path: location.pathname,
      title: document.title,
    });
  }, [location]);

  return null;
};

export default RouteTracker;
