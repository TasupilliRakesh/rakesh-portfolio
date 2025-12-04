import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play, ShoppingCart, Building2, FileText } from 'lucide-react';
import { Badge } from '../ui/badge';

const projects = [
  {
    title: 'YKcinemaas',
    subtitle: 'OTT Streaming Platform',
    description: 'Developed a full-featured streaming platform with video playback, user subscriptions, and content management. Integrated secure payment gateways for premium content access.',
    icon: Play,
    color: 'from-red-500 to-orange-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
    tech: ['React.js', 'MUI', 'Redux', 'REST APIs', 'Payment Gateway'],
    highlights: [
      'Enhanced platform performance',
      'Implemented new streaming features',
      'Integrated payment systems',
      'Improved UI/UX design'
    ]
  },
  {
    title: 'Waymaart',
    subtitle: 'E-commerce Platform',
    description: 'Built a responsive e-commerce solution with product catalog, shopping cart, and checkout flow. Designed multiple UI pages optimized for conversion and user experience.',
    icon: ShoppingCart,
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    tech: ['React.js', 'Tailwind CSS', 'Redux', 'REST APIs'],
    highlights: [
      'Responsive design implementation',
      'Performance optimization',
      'Seamless API integration',
      'Enhanced user experience'
    ]
  },
  {
    title: 'Hotel Management',
    subtitle: 'Room Booking System',
    description: 'Created an intuitive hotel booking system with real-time availability, reservation management, and secure payment processing for seamless guest experiences.',
    icon: Building2,
    color: 'from-blue-500 to-indigo-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    tech: ['React.js', 'Tailwind CSS', 'Redux', 'REST APIs', 'Payment Gateway'],
    highlights: [
      'Real-time availability updates',
      'Secure payment integration',
      'Reservation management UI',
      'Check-in/out workflows'
    ]
  },
  {
    title: 'Exam Portal',
    subtitle: 'Full-Stack Application',
    description: 'Developed a comprehensive exam management system handling student registrations, exam scheduling, and result processing with real-time updates.',
    icon: FileText,
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    tech: ['Java Servlets', 'JSP', 'MySQL', 'JDBC'],
    highlights: [
      'Full-stack architecture',
      'Real-time data updates',
      'Optimized performance',
      'Intuitive admin dashboard'
    ]
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-slate-950 relative">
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
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured Projects
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A showcase of applications I've built, from streaming platforms to enterprise solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative rounded-2xl bg-slate-900/50 border ${project.borderColor} overflow-hidden hover:border-opacity-60 transition-all duration-300`}
            >
              {/* Gradient overlay */}
              <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${project.color} opacity-5 blur-3xl group-hover:opacity-10 transition-opacity`} />
              
              <div className="p-8 relative">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-xl ${project.bgColor} flex items-center justify-center`}>
                    <project.icon className={`w-7 h-7 bg-gradient-to-br ${project.color} bg-clip-text text-transparent`} style={{ color: project.color.includes('red') ? '#ef4444' : project.color.includes('emerald') ? '#10b981' : project.color.includes('blue') ? '#3b82f6' : '#a855f7' }} />
                  </div>
                  <ExternalLink className="w-5 h-5 text-slate-600 group-hover:text-slate-400 transition-colors" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                <p className="text-slate-500 text-sm mb-4">{project.subtitle}</p>
                <p className="text-slate-400 leading-relaxed mb-6">{project.description}</p>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-800"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <ul className="space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-500">
                        <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.color}`} />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}