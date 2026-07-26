import React from 'react';

export default function AboutModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-primary/80 backdrop-blur-md animate-fade-in" onClick={onClose}>
      <div className="bg-primary border border-accent/20 p-8 sm:p-10 rounded-2xl max-w-md w-full shadow-2xl relative transform transition-all" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-6 right-6 text-accent/70 hover:text-accent transition-colors bg-primary/50 hover:bg-primary rounded-full p-1 z-10">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
        
        <div className="mb-6">
          <h3 className="text-2xl md:text-3xl font-bold text-accent mb-2">About ATS</h3>
          <div className="h-1 w-16 bg-accent/30 mb-4 rounded-full"></div>
        </div>

        <p className="text-accent/80 font-medium text-base leading-relaxed mb-8">
          AroundTheSites (ATS) is a curated directory built to gather the most unique, interesting, and interactive websites from all over the world, making them easily accessible for everyone to explore and enjoy.
        </p>
        
        <div className="pt-6 border-t border-accent/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-accent/60 font-semibold text-sm">Created By</span>
          <a href="https://github.com/akbar-kurnia1" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-accent text-primary font-bold rounded-xl hover:bg-accent/90 transition-colors duration-200 text-sm">
            @akbar-kurnia1
          </a>
        </div>
      </div>
    </div>
  );
}
