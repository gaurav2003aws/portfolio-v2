import { useEffect } from 'react';

declare global {
  interface Window {
    AOS: {
      init: (options?: any) => void;
    };
  }
}

export const useAOS = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.AOS) {
      window.AOS.init({
        duration: 1000,
        once: true,
        offset: 100
      });
    }
  }, []);
};
