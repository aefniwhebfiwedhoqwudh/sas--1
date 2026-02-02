import React, { useEffect } from 'https://esm.sh/react@18';
import { createRoot } from 'https://esm.sh/react-dom@18/client';

// Component that runs the hamburger menu logic (your code from lines 4-6)
function MenuToggle() {
  useEffect(() => {
    const hamburger = document.querySelector('.hamburger');
    const menuNav = document.querySelector('.menu-nav');
    if (!hamburger || !menuNav) return;

    const handler = function () {
      menuNav.classList.toggle('abierto');
    };
    hamburger.addEventListener('click', handler);
    return () => hamburger.removeEventListener('click', handler);
  }, []);

  return null;
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(React.createElement(MenuToggle));
}
