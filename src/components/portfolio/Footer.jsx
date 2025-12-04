import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/50 relative">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a href="#home" className="text-2xl font-bold text-white mb-2 block">
              <span className="text-emerald-400">R</span>akesh
            </a>
            <p className="text-slate-500 text-sm">
              Software Developer crafting digital experiences
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/rakesh-tasupilli-61986b254/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:rakeshtasupilli@gmail.com"
              className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="tel:+918919382928"
              className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-all"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-all"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800/50 text-center">
          <p className="text-slate-500 text-sm flex items-center justify-center gap-1">
            © {new Date().getFullYear()} Tasupilli Rakesh. Built with
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            and React
          </p>
        </div>
      </div>
    </footer>
  );
}