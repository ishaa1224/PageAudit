import React from 'react';

export function Footer() {
  return (
    <footer className="w-full border-t border-[#E3D9CC] bg-[#F6F2EA] py-8 sm:py-10 px-6 relative z-10">
      <div className="max-w-5xl mx-auto text-center flex items-center justify-center">
        <p className="text-sm sm:text-base font-sans text-[#6E665F] font-light tracking-wide">
          Built for{' '}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1E1A17] font-medium hover:text-[#9B7B4A] hover:underline underline-offset-4 decoration-[#9B7B4A] transition-colors duration-300 cursor-pointer"
          >
            Digital Heroes
          </a>{' '}
          Training Task
        </p>
      </div>
    </footer>
  );
}
