import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Globe, Mail, Menu, X } from 'lucide-react';
import ApplicationFormModal from './common/ApplicationFormModal';
import natureImg from '../assets/images/real_nature_trees.png';
import hitasLogoIcon from '../assets/hitas-logo.svg';

const JobCard = ({ title, location, type, department, experience, delay, onApply }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="group relative p-8 rounded-[2rem] bg-white border border-slate-100 shadow-xl shadow-indigo-100/20 hover:shadow-2xl hover:shadow-indigo-200/40 hover:-translate-y-1 transition-all duration-300"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-bl-[100px] opacity-50 group-hover:scale-110 transition-transform origin-top-right" />

    <div className="relative z-10">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-bold tracking-widest uppercase mb-2">
            {department}
          </span>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {title}
          </h3>
        </div>
      </div>

      <div className="flex items-center gap-4 text-slate-500 text-sm mb-8 font-medium">
        <div className="flex items-center gap-1.5">
          <Globe size={14} className="text-indigo-400" />
          <span>{location}</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-slate-300" />
        <span>{type}</span>
        {experience && (
          <>
            <div className="w-1 h-1 rounded-full bg-slate-300" />
            <span>{experience}</span>
          </>
        )}
      </div>

      <button
        type="button"
        onClick={() => onApply(title)}
        className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20 group-hover:shadow-indigo-500/30"
      >
        Apply Now <ArrowRight size={16} />
      </button>
    </div>
  </motion.div>
);

export default function CareersPage({ onNavigate }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleApply = (jobTitle) => {
    setSelectedJob(jobTitle);
    setIsFormOpen(true);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden flex flex-col">
      {/* Background Decorations */}
      <div className="fixed top-0 left-0 w-[50vw] h-full bg-indigo-50/50 blur-[150px] -translate-x-1/2 pointer-events-none" />
      <div className="fixed top-0 right-0 w-[50vw] h-[80vh] bg-purple-50/50 blur-[150px] translate-x-1/2 pointer-events-none" />

      {/* Header */}
      <header className="relative w-full p-4 sm:p-6 lg:p-8 grid grid-cols-3 items-center gap-4 border-b border-slate-100 bg-white/85 backdrop-blur-md sticky top-0 z-30">
        <div className="justify-self-start flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <nav className="hidden lg:flex items-center gap-6 px-6 py-2 rounded-full bg-white border border-slate-200/80 text-sm font-medium shadow-[0_2px_16px_rgba(15,23,42,0.04)]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-slate-500 hover:text-slate-950 transition-colors"
            >
              Products
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="text-slate-500 hover:text-slate-950 transition-colors"
            >
              About
            </a>
            <a
              href="/careers"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/careers');
              }}
              className="text-slate-950 font-semibold"
            >
              Careers
            </a>
          </nav>
        </div>

        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="justify-self-center flex items-center gap-3 shrink-0"
        >
          <img
            src={hitasLogoIcon}
            alt="HITAS Core"
            className="w-[40px] h-[40px] sm:w-[45px] sm:h-[45px] object-contain"
          />
          <span className="text-lg sm:text-xl font-semibold tracking-tight text-black whitespace-nowrap">
            HITAS CORE
          </span>
        </a>

        <a
          href="mailto:Support@hitascore.com"
          className="justify-self-end flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200/90 text-sm font-medium text-slate-900 shadow-[0_2px_12px_rgba(15,23,42,0.05)] transition-all shrink-0"
        >
          <Mail className="w-4 h-4 text-slate-600" />
          <span className="hidden sm:inline">Contact</span>
        </a>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden absolute top-full left-4 right-4 mt-2 p-3 rounded-2xl bg-white border border-slate-200 shadow-xl flex flex-col gap-1 z-40"
            >
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onNavigate('/');
                }}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              >
                Products
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onNavigate('/about');
                }}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              >
                About
              </a>
              <a
                href="/careers"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onNavigate('/careers');
                }}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 text-slate-950"
              >
                Careers
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-20 px-6 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* Text Side */}
          <div className="pl-4 lg:pl-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <span className="w-12 h-[2px] bg-indigo-600"></span>
                <span className="text-indigo-600 font-bold tracking-[0.2em] uppercase text-sm">
                  Join the Collective
                </span>
              </div>

              <h1 className="text-4xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.9]">
                Build the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                  Impossible.
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-slate-500 leading-relaxed mb-12 max-w-xl font-medium">
                We architect the sovereign digital infrastructure that will define the next era of human intelligence.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#openings"
                  className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold text-lg hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-900/20 hover:shadow-indigo-600/30"
                >
                  View Open Positions
                </a>
              </div>
            </motion.div>
          </div>

          {/* Abstract Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-lg aspect-square">
              {/* Main Blob */}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse" />
              <div className="absolute inset-8 bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[3rem] shadow-2xl p-2 flex items-center justify-center overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-700">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 opacity-80" />

                {/* Inner Shape with Nature Image */}
                <div className="relative w-full h-full bg-slate-900 rounded-[2.5rem] overflow-hidden group">
                  <img
                    src={natureImg}
                    alt="Nature"
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Gradient Overlay for Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />

                  <div className="absolute bottom-8 left-8 right-8 z-10">
                    <div className="text-white text-5xl font-black leading-none mb-2">35+</div>
                    <div className="text-indigo-200 font-medium">Global Minds</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* OPENINGS SECTION */}
      <section id="openings" className="py-16 md:py-32 px-6 relative z-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight">
                Open Roles
              </h2>
              <p className="text-slate-500 text-xl max-w-xl">
                Find your place in our ecosystem. We&apos;re looking for visionaries.
              </p>
            </div>
            <div className="h-px flex-1 bg-slate-100 hidden md:block mx-12 mb-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <JobCard
              title="Senior Frontend Engineer"
              department="Engineering"
              location="Bengaluru"
              type="Full-time"
              experience="5+ Years"
              delay={0.1}
              onApply={handleApply}
            />
            <JobCard
              title="Product Designer (UI/UX)"
              department="Design"
              location="Bengaluru"
              type="Full-time"
              experience="2+ Years"
              delay={0.2}
              onApply={handleApply}
            />
            <JobCard
              title="AI Research Scientist"
              department="R&D"
              location="Bengaluru"
              type="Full-time"
              experience="Fresher / PhD"
              delay={0.3}
              onApply={handleApply}
            />
            <JobCard
              title="DevOps Architect"
              department="Engineering"
              location="Remote"
              type="Full-time"
              experience="5+ Years"
              delay={0.4}
              onApply={handleApply}
            />
            <JobCard
              title="Backend Developer"
              department="Engineering"
              location="Bengaluru"
              type="Full-time"
              experience="Fresher"
              delay={0.5}
              onApply={handleApply}
            />
            <JobCard
              title="Strategic Account Director"
              department="Sales"
              location="Bengaluru"
              type="Full-time"
              experience="5+ Years"
              delay={0.6}
              onApply={handleApply}
            />
          </div>
        </div>
      </section>

      {/* INTERNSHIPS SECTION */}
      <section id="internships" className="py-16 md:py-32 px-6 bg-slate-50 border-t border-slate-100 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-bold tracking-widest uppercase mb-6">
              Early Talent Program
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
              Internships
            </h2>
            <p className="text-slate-500 text-xl max-w-2xl mx-auto">
              Start your journey where the future is being built. Mentorship, real projects, and massive impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <JobCard
              title="Frontend Engineer Intern"
              department="Engineering"
              location="Bengaluru"
              type="Internship"
              delay={0.1}
              onApply={handleApply}
            />
            <JobCard
              title="Backend Engineering Intern"
              department="Engineering"
              location="Bengaluru"
              type="Internship"
              delay={0.15}
              onApply={handleApply}
            />
            <JobCard
              title="AI Research Intern"
              department="R&D"
              location="Bengaluru"
              type="Internship"
              delay={0.2}
              onApply={handleApply}
            />
            <JobCard
              title="Data Science Intern"
              department="Data"
              location="Bengaluru"
              type="Internship"
              delay={0.25}
              onApply={handleApply}
            />
            <JobCard
              title="Cloud Infrastructure Intern"
              department="DevOps"
              location="Remote"
              type="Internship"
              delay={0.3}
              onApply={handleApply}
            />
            <JobCard
              title="Product Design Intern"
              department="Design"
              location="Bengaluru"
              type="Internship"
              delay={0.35}
              onApply={handleApply}
            />
          </div>
        </div>
      </section>

      {/* Massive Background Watermark */}
      <div className="fixed bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.03] z-0">
        <div className="text-[25vw] font-black text-slate-900 leading-none tracking-tighter whitespace-nowrap text-center select-none">
          CAREERS
        </div>
      </div>

      <ApplicationFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        jobTitle={selectedJob}
      />
    </div>
  );
}
