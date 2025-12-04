import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="antialiased">
      <style>{`
        :root {
          --background: 2 6% 9%;
          --foreground: 0 0% 95%;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        body {
          background-color: #020617;
          color: #f8fafc;
        }
        
        ::selection {
          background-color: rgba(16, 185, 129, 0.3);
          color: #ffffff;
        }
        
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #0f172a;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}</style>
      {children}
    </div>
  );
}