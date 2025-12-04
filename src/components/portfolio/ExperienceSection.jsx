import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Software Developer',
    organization: 'Nithish Software Solutions Pvt. Ltd',
    period: 'October 2024 - Present',
    description: 'Building scalable web applications for diverse clients including OTT platforms, e-commerce solutions, and hotel management systems.',
    highlights: [
      'Developed YKcinemaas OTT platform with React.js and Redux',
      'Built Waymaart e-commerce with optimized UI/UX',
      'Created hotel booking system with payment integration',
      'Collaborated with teams for timely project delivery'
    ]
  },
  {
    type: 'education',
    title: 'B.Tech in Mechanical Engineering',
    organization: 'Pragati Engineering College',
    period: 'August 2019 - May 2023',
    description: 'Completed undergraduate degree with a focus on engineering principles and systematic problem-solving.',
    highlights: [
      'CGPA: 7.79',
      'Self-taught programming alongside engineering coursework',
      'Developed analytical and problem-solving skills',
      'Transitioned to software development career'
    ]
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-slate-900 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
      
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-400 text-sm font-medium tracking-widest uppercase mb-4 block">
            Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Experience & Education
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500 via-slate-700 to-slate-800 hidden md:block" />
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500 via-slate-700 to-slate-800 md:hidden" />

            {experiences.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-emerald-500 border-4 border-slate-900 z-10" />

                {/* Content */}
                <div className={`flex-1 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div className="p-6 rounded-2xl bg-slate-950/50 border border-slate-800 hover:border-emerald-500/30 transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        item.type === 'work' ? 'bg-emerald-500/10' : 'bg-blue-500/10'
                      }`}>
                        {item.type === 'work' ? (
                          <Briefcase className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <GraduationCap className="w-5 h-5 text-blue-400" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                        <p className="text-slate-500 text-sm">{item.organization}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {item.period}
                      </span>
                    </div>

                    <p className="text-slate-400 mb-4 leading-relaxed">{item.description}</p>

                    <ul className="space-y-2">
                      {item.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-500">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}