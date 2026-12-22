import React from 'react';

const BackgroundEffects: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
       {/* 
          Floating geometric shapes, sized down on phones so they don't crowd the page.
       */}

       {/* Top Right: Large Circle Outline */}
       <div className="absolute -top-10 -right-10 md:-top-20 md:-right-20 w-64 h-64 md:w-[30rem] md:h-[30rem] rounded-full border-[1.5px] border-indigo-300/40 dark:border-indigo-500/20 animate-float-slow"></div>
       
       {/* Top Right: Solid Accent Circle */}
       <div className="absolute top-10 right-10 md:top-20 md:right-20 w-32 h-32 md:w-80 md:h-80 rounded-full bg-indigo-100/50 dark:bg-indigo-900/10 blur-2xl"></div>
       
       {/* Bottom Left: Rotated Square Outline */}
       <div className="absolute -bottom-16 -left-16 md:-bottom-32 md:-left-20 w-56 h-56 md:w-96 md:h-96 border-[1.5px] border-blue-300/40 dark:border-blue-500/20 rotate-45 transform animate-float-medium"></div>
       
       {/* Bottom Left: Solid Accent Square */}
       <div className="absolute bottom-5 left-5 md:bottom-10 md:left-10 w-40 h-40 md:w-64 md:h-64 bg-blue-100/50 dark:bg-blue-900/10 rotate-12 transform blur-2xl"></div>
       
       {/* Floating Dashed Circle (Center-ish) */}
       <div className="absolute top-[20%] left-[10%] md:top-1/4 md:left-[32%] w-24 h-24 md:w-32 md:h-32 border-2 border-dashed border-slate-300/60 dark:border-slate-700/40 rounded-full animate-spin-slow"></div>

       {/* Geometric Decor Elements (Vectors/Points) */}
       <div className="absolute top-1/2 right-[10%] w-3 h-3 md:w-4 md:h-4 bg-indigo-400/30 rounded-full"></div>
       <div className="absolute top-1/2 right-[10%] w-px h-20 bg-indigo-400/20 -translate-y-10"></div>
       
       <div className="absolute bottom-[20%] left-[40%] w-2 h-2 bg-slate-400/30 rotate-45"></div>
       
       {/* Subtle Grid Overlay Texture */}
       <div className="absolute inset-0 opacity-[0.15] dark:opacity-[0.05]" 
            style={{ 
              backgroundImage: 'radial-gradient(#6366f1 0.5px, transparent 0.5px)', 
              backgroundSize: '24px 24px' 
            }}>
       </div>
    </div>
  );
};

export default BackgroundEffects;
