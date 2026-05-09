import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 bg-white dark:bg-[#0a0a0a] border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-400">
      <p>
        Designed & Built with <span className="text-red-500">♥</span> by Siri
      </p>
      <p className="mt-2">
        © {new Date().getFullYear()} All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
