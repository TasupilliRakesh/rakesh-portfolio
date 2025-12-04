import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Rocket, Users, Zap } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable code that stands the test of time'
  },
  {
    icon: Rocket,
    title: 'Performance',
    description: 'Optimizing applications for speed and seamless user experiences'
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Working effectively with teams to deliver projects on time'
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Implementing cutting-edge features and modern solutions'
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-slate-950 relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-400 text-sm font-medium tracking-widest uppercase mb-4 block">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Passionate Developer
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-3xl blur-2xl" />
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700/50">
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  I'm <span className="text-emerald-400 font-semibold">Tasupilli Rakesh</span>, a Software Developer 
                  with a knack for transforming ideas into powerful digital experiences. My journey from 
                  Mechanical Engineering to software development has given me a unique perspective on 
                  problem-solving and systematic thinking.
                </p>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Currently at <span className="text-white">Nithish Software Solutions</span>, I've had the 
                  opportunity to work on diverse projects — from streaming platforms handling thousands of 
                  users to e-commerce solutions that drive business growth. I specialize in building 
                  responsive, performant applications using React.js, Redux, and modern UI frameworks.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  When I'm not coding, you'll find me exploring new technologies, contributing to 
                  open-source projects, or diving deep into the latest frontend trends. I believe in 
                  continuous learning and pushing the boundaries of what's possible on the web.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                  <item.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto"
        >
          {[
            { value: '4+', label: 'Projects Delivered' },
            { value: '1+', label: 'Year Experience' },
            { value: '10+', label: 'Technologies' },
            { value: '7.79', label: 'CGPA' }
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50"
            >
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">
                {stat.value}
              </div>
              <div className="text-slate-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}