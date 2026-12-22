import React, { useState, useEffect } from 'react';
import { ArrowUpRight, MapPin, Briefcase, Linkedin, Github, Instagram, Heart, Sun, TrendingUp, Clock, FileText, CheckCircle2, ChevronDown, ChevronUp, Facebook, Youtube, Search, Bookmark, BookmarkCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import SmartLeadForm from '../components/SmartLeadForm';
import { XIcon, TikTokIcon } from '../components/SocialIcons';
import { useJobs } from '../hooks/useJobs';

const FAQS = [
  {
    q: "What is the workplace culture like at Middleton Funeral Services?",
    a: "We are a dedicated, compassionate, and family-first team. We honor dignity, reverence, and continuous professional development. Expect a caring, respectful environment where your contribution directly comforts families during their most meaningful moments."
  },
  {
    q: "How long does the hiring and credential review process take?",
    a: "Our recruitment process typically takes 2 to 3 weeks from initial submission through credential verification, licensing confirmation, and final offer."
  },
  {
    q: "Are licenses required for all positions?",
    a: "Licensed Funeral Director and Embalmer roles require an active Minnesota Department of Health Mortuary Science license (or reciprocal transfer eligibility). Supportive roles such as Family Care Concierge, Pre-Planning Counselors, and Administrative Specialists receive on-the-job mentorship."
  },
  {
    q: "What does the interview and appraisal process involve?",
    a: "The process includes an initial confidential screening conversation, an appraisal of professional qualifications and references, and a formal meeting with the Middleton leadership team."
  }
];

export default function Careers() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [viewMode, setViewMode] = useState<'all' | 'saved'>('all');
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('middleton_candidate_saved_jobs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { vacancies } = useJobs();
  const navigate = useNavigate();

  useEffect(() => {
    try {
      localStorage.setItem('middleton_candidate_saved_jobs', JSON.stringify(savedJobIds));
    } catch (e) {
      console.error(e);
    }
  }, [savedJobIds]);

  const toggleSaveJob = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedJobIds(prev => 
      prev.includes(id) ? prev.filter(jobId => jobId !== id) : [...prev, id]
    );
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const activeVacancies = vacancies.filter(v => {
    if (v.status !== 'Published' && (v.status as string) !== 'Open') return false;
    if (v.deadline && v.deadline < todayStr) return false;
    return true;
  });

  const departments = ['All', ...Array.from(new Set(activeVacancies.map(v => v.department).filter(Boolean)))];

  const filteredVacancies = activeVacancies.filter(job => {
    if (viewMode === 'saved' && !savedJobIds.includes(job.id)) return false;
    if (selectedDepartment !== 'All' && job.department !== selectedDepartment) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = job.title.toLowerCase().includes(q);
      const matchDept = job.department?.toLowerCase().includes(q);
      const matchLoc = job.location?.toLowerCase().includes(q);
      const matchRef = job.refNumber?.toLowerCase().includes(q);
      const matchSummary = job.summary?.toLowerCase().includes(q);
      if (!matchTitle && !matchDept && !matchLoc && !matchRef && !matchSummary) return false;
    }
    return true;
  });

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "https://www.facebook.com/MiddletonFuneralServices", label: "Facebook" },
    { icon: <Instagram className="w-5 h-5" />, href: "https://www.instagram.com/middletonfunerals", label: "Instagram" },
    { icon: <XIcon className="w-4 h-4" />, href: "https://x.com/MiddletonCare", label: "X" },
    { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/company/middleton-funeral-services", label: "LinkedIn" },
    { icon: <Youtube className="w-5 h-5" />, href: "#", label: "YouTube" }
  ];

  return (
    <main className="flex-grow bg-white pb-0">
      {/* Unified Hero Section */}
      <section className="bg-[#411548] py-16 lg:py-20 px-4 relative overflow-hidden text-white">
        <div className="container mx-auto px-4 max-w-7xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 text-white font-black text-[9px] tracking-[0.3em] uppercase mb-4 p-2.5 px-6 bg-white/10 rounded-full border border-white/20">
              <Heart size={12} className="text-white" /> Dedicated to Care &amp; Compassion
            </div>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl mb-4 uppercase font-black tracking-tight text-white">
              Careers at Middleton Funeral Services
            </h1>
            <p className="text-white/80 text-sm md:text-base font-light max-w-2xl mx-auto leading-relaxed mb-8">
              Join a distinguished team providing reverent funeral arrangements, dignified cremations, and unwavering bereavement support to Minnesota families.
            </p>
          </motion.div>

          {/* Social Media Integration */}
          <motion.div 
            className="flex justify-center items-center gap-4"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
          >
            {socialLinks.map((link, idx) => (
              <motion.a 
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center transition-colors hover:bg-white hover:text-[#411548]"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Recruiting KPIs */}
      <section className="max-w-6xl mx-auto px-6 py-12 -mt-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center border border-gray-100">
          <div>
            <p className="text-3xl font-serif font-black text-[#411548] mb-1">10 Days</p>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Avg Time to Offer</p>
          </div>
          <div>
            <p className="text-3xl font-serif font-black text-[#411548] mb-1">{activeVacancies.length}</p>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Open Positions</p>
          </div>
          <div>
            <p className="text-3xl font-serif font-black text-[#411548] mb-1">96%</p>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Offer Acceptance</p>
          </div>
          <div>
            <p className="text-3xl font-serif font-black text-[#411548] mb-1">Top Tier</p>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Career Stability</p>
          </div>
        </div>
      </section>

      {/* Impactful Mission Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="bg-[#411548] rounded-[3rem] p-10 lg:p-20 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/30 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>
          
          <div className="max-w-3xl relative z-10">
            <span className="inline-flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase text-white/70 mb-6">
              <span className="w-12 h-[1px] bg-white/40"></span> Our Sacred Calling <span className="w-12 h-[1px] bg-white/40"></span>
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-black uppercase mb-6 leading-[1.05] tracking-tight text-white">
              More Than A Career. A <span className="text-white italic font-light lowercase">calling</span> To Serve Families With Dignity.
            </h2>
            <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-10">
              At Middleton Funeral Services, our vocation centers on guiding families through grief with grace, peace, and unparalleled reverence. We provide modern mortuary facilities, personalized memorial planning, and enduring community support.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/20 pt-10">
              <div>
                <p className="text-4xl font-serif font-black text-white mb-2">5,000+</p>
                <p className="text-xs font-bold text-white/70 uppercase tracking-widest">Families Served</p>
              </div>
              <div>
                <p className="text-4xl font-serif font-black text-white mb-2">25+</p>
                <p className="text-xs font-bold text-white/70 uppercase tracking-widest">Years of Trust</p>
              </div>
              <div>
                <p className="text-4xl font-serif font-black text-white mb-2">MN</p>
                <p className="text-xs font-bold text-white/70 uppercase tracking-widest">Twin Cities &amp; Statewide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Steps: Hiring Process */}
      <section className="bg-gray-50 py-24 px-6 lg:px-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase text-[#411548] mb-4">
              <span className="w-12 h-[2px] bg-[#411548]"></span> Join Our Team <span className="w-12 h-[2px] bg-[#411548]"></span>
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-black text-[#411548] uppercase leading-[0.95] tracking-tight mb-6">
              Our <span className="text-black italic font-light lowercase">hiring process</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center relative">
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-0.5 bg-gray-200" />
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#411548] text-white flex items-center justify-center font-serif font-black text-xl mb-6 shadow-lg shadow-[#411548]/20">1</div>
              <h3 className="font-serif font-black text-lg text-[#411548] uppercase tracking-tight mb-2">Apply Online</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">Complete our secure application form and upload your CV.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#411548] text-white flex items-center justify-center font-serif font-black text-xl mb-6 shadow-lg shadow-[#411548]/20">2</div>
              <h3 className="font-serif font-black text-lg text-[#411548] uppercase tracking-tight mb-2">Credential Review</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">Verification of mortuary credentials, state license, and background.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#411548] text-white flex items-center justify-center font-serif font-black text-xl mb-6 shadow-lg shadow-[#411548]/20">3</div>
              <h3 className="font-serif font-black text-lg text-[#411548] uppercase tracking-tight mb-2">Interview</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">In-person or virtual interview with the Middleton executive team.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#411548] text-white flex items-center justify-center font-serif font-black text-xl mb-6 shadow-lg shadow-[#411548]/20">4</div>
              <h3 className="font-serif font-black text-lg text-[#411548] uppercase tracking-tight mb-2">Offer &amp; Onboarding</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">Welcome to the Middleton family with tailored orientation and support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions (Direct Job Portal) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-8 gap-6">
          <div>
            <span className="inline-flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase text-[#411548] mb-4">
              <span className="w-12 h-[2px] bg-[#411548]"></span> Explore Opportunities <span className="w-12 h-[2px] bg-[#411548]"></span>
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black text-[#411548] uppercase leading-[0.95] tracking-tight">
              Currently <span className="text-black italic font-light lowercase">open positions</span>
            </h2>
          </div>

          {/* View Toggle Tabs: Listed Posts vs Saved Posts */}
          <div className="flex items-center bg-gray-100 p-1.5 rounded-2xl border border-gray-200">
            <button
              onClick={() => setViewMode('all')}
              className={`px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-[#411548] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>All Listed Jobs ({activeVacancies.length})</span>
            </button>
            <button
              onClick={() => setViewMode('saved')}
              className={`px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                viewMode === 'saved'
                  ? 'bg-[#411548] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>Saved Jobs ({savedJobIds.length})</span>
            </button>
          </div>
        </div>

        {/* Filter and Search Bar */}
        {activeVacancies.length > 0 && (
          <div className="bg-white p-4 md:p-6 rounded-3xl border border-gray-200 shadow-xs mb-10 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jobs by title, department, location, or ref number..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-[#411548] focus:bg-white transition-all"
              />
            </div>
            
            {departments.length > 1 && (
              <div className="w-full md:w-64">
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full py-3 px-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:border-[#411548] focus:bg-white transition-all cursor-pointer"
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>Department: {dept}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        {filteredVacancies.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-[2.5rem] p-10 md:p-16 text-center max-w-3xl mx-auto shadow-xs">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#411548]/10 text-[#411548] flex items-center justify-center mb-6">
              {viewMode === 'saved' ? <Bookmark className="w-8 h-8 text-[#411548]" /> : <Briefcase className="w-8 h-8 text-[#411548]" />}
            </div>
            <h3 className="text-2xl font-black text-[#411548] mb-3 uppercase tracking-tight">
              {viewMode === 'saved' 
                ? 'No Saved Job Posts Yet' 
                : (searchQuery || selectedDepartment !== 'All') 
                  ? 'No Matching Jobs Found' 
                  : 'No Vacancies Currently Posted'}
            </h3>
            <p className="text-gray-600 font-medium leading-relaxed max-w-xl mx-auto mb-8 text-sm md:text-base">
              {viewMode === 'saved'
                ? 'You haven\'t saved or bookmarked any job listings yet. Click the bookmark icon on any active position to save it for later review.'
                : (searchQuery || selectedDepartment !== 'All')
                  ? 'Try broadening your search keywords or choosing a different department filter.'
                  : 'There are currently no active job openings or vacancies available at Middleton Funeral Services. We invite you to join our Talent Community below to be notified as soon as new positions open!'}
            </p>
            {viewMode === 'saved' ? (
              <button onClick={() => setViewMode('all')} className="inline-flex items-center gap-2 bg-[#411548] hover:bg-black text-white font-black py-3.5 px-8 rounded-full transition-all shadow-md text-xs uppercase tracking-widest cursor-pointer">
                View All Listed Jobs
              </button>
            ) : (
              <a href="#talent-network" className="inline-flex items-center gap-2 bg-[#411548] hover:bg-black text-white font-black py-3.5 px-8 rounded-full transition-all shadow-md text-xs uppercase tracking-widest">
                Join Talent Community Below
              </a>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {filteredVacancies.map((job) => {
              const isSaved = savedJobIds.includes(job.id);
              return (
                <div key={job.id} className="bg-white border border-gray-100 p-8 lg:p-10 rounded-[2.5rem] hover:shadow-[0_15px_40px_rgb(0,0,0,0.08)] transition-all duration-300 group flex flex-col justify-between border-t-4 border-t-[#411548] relative">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <span className="px-3 py-1 bg-[#411548]/10 text-[#411548] text-[10px] font-mono font-black rounded-full border border-[#411548]/20 uppercase block w-fit mb-2">
                          {job.refNumber}
                        </span>
                        <h3 className="text-2xl font-serif font-black text-gray-900 group-hover:text-[#411548] transition-colors uppercase tracking-tight">{job.title}</h3>
                      </div>
                      
                      <div className="flex items-center gap-2 shrink-0">
                        {job.isUrgent && (
                          <span className="px-2.5 py-1 bg-red-100 text-red-800 text-[10px] font-black rounded-full uppercase">
                            Urgent Slot
                          </span>
                        )}
                        <button
                          onClick={(e) => toggleSaveJob(job.id, e)}
                          title={isSaved ? "Remove from saved jobs" : "Save job post"}
                          className={`p-2.5 rounded-full transition-all border cursor-pointer ${
                            isSaved 
                              ? 'bg-[#411548]/10 border-[#411548] text-[#411548]' 
                              : 'bg-gray-50 border-gray-200 text-gray-400 hover:text-[#411548] hover:bg-gray-100'
                          }`}
                        >
                          {isSaved ? <BookmarkCheck className="w-5 h-5 fill-[#411548] text-[#411548]" /> : <Bookmark className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <p className="text-xs font-bold text-[#411548] uppercase tracking-wider mb-4">
                      {job.employmentType} ({job.workArrangement}) • {job.department}
                    </p>
                    <p className="text-gray-600 mb-8 leading-relaxed text-sm font-light">
                      {job.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-100 mt-auto">
                    <div className="grid grid-cols-2 gap-3 text-xs font-bold text-gray-700">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#411548]" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#411548]" />
                        <span>Deadline: {job.deadline}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button 
                        onClick={() => navigate(`/job-application?vacancyId=${job.id}`)} 
                        className="flex-1 bg-[#411548] hover:bg-black text-white px-6 py-3.5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-md text-center cursor-pointer flex items-center justify-center gap-2"
                      >
                        <span>Apply Online</span>
                        <ArrowUpRight className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Benefits and Perks */}
      <section className="bg-gray-50 py-24 px-6 lg:px-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase text-[#411548] mb-4">
              <span className="w-12 h-[2px] bg-[#411548]"></span> Why Middleton <span className="w-12 h-[2px] bg-[#411548]"></span>
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-black text-[#411548] uppercase leading-[0.95] tracking-tight mb-6">
              Your Career, <span className="text-black italic font-light lowercase">our commitment</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#411548]/5 flex items-center justify-center text-[#411548] mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-black text-lg text-[#411548] uppercase tracking-tight mb-2">Health &amp; Wellness</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">Comprehensive medical, dental, vision, and mental wellness coverage for you and your family.</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#411548]/5 flex items-center justify-center text-[#411548] mb-4">
                <Sun className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-black text-lg text-[#411548] uppercase tracking-tight mb-2">Paid Time Off</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">Generous PTO packages and personal rejuvenation days to support work-life balance.</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#411548]/5 flex items-center justify-center text-[#411548] mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-black text-lg text-[#411548] uppercase tracking-tight mb-2">Licensure &amp; CEUs</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">Full sponsorship of continuing education, mortuary licensing renewals, and leadership seminars.</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#411548]/5 flex items-center justify-center text-[#411548] mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-black text-lg text-[#411548] uppercase tracking-tight mb-2">Predictable Rotation</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">Equitable on-call scheduling and team rotation designed to prevent burnout in mortuary care.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase text-[#411548] mb-4">
            <span className="w-12 h-[2px] bg-[#411548]"></span> Questions &amp; Answers <span className="w-12 h-[2px] bg-[#411548]"></span>
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-[#411548] uppercase leading-[0.95] tracking-tight mb-6">
            Frequently Asked <span className="text-black italic font-light lowercase">questions</span>
          </h2>
        </div>
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-[2rem] overflow-hidden transition-colors shadow-sm ${openFaq === index ? 'border-[#411548] bg-[#411548]/5' : 'border-gray-100 bg-white hover:border-gray-200'}`}
            >
              <button 
                className="w-full px-8 py-6 text-left flex items-center justify-between gap-4 font-black text-[#411548] uppercase tracking-tight text-sm md:text-base cursor-pointer"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span>{faq.q}</span>
                <span className="w-9 h-9 rounded-full bg-[#411548] text-white flex items-center justify-center shrink-0">
                  {openFaq === index ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>
              {openFaq === index && (
                <div className="px-8 pb-6 text-gray-600 font-light leading-relaxed text-sm">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Talent Community CTA */}
      <section id="talent-network" className="bg-[#411548] text-white py-24 px-6 text-center rounded-t-[3rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/30 rounded-full blur-[80px] pointer-events-none"></div>
        
        <div className="relative z-10">
          <span className="inline-flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase text-white/70 mb-4">
            <span className="w-12 h-[1px] bg-white/40"></span> Stay Connected <span className="w-12 h-[1px] bg-white/40"></span>
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-black mb-6 tracking-tight text-white uppercase">
            Not Ready To <span className="text-white italic font-light lowercase">apply</span> Today?
          </h2>
          <p className="text-white/80 text-sm md:text-base mb-10 max-w-xl mx-auto font-light leading-relaxed">
            Join our Middleton Talent Community to stay informed on future vacancies, continuing mortuary education events, and company updates.
          </p>
          <div className="bg-white p-8 md:p-12 rounded-[3rem] max-w-lg mx-auto shadow-2xl relative">
            <SmartLeadForm 
              type="Volunteer"
              title=""
              description=""
              ctaText="Join Talent Community"
              fields={[
                { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Jane Doe', required: true },
                { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '(612) 555-0199', required: true },
                { name: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@example.com', required: true }
              ]}
              successMessage="Welcome to the Middleton Talent Community! We will keep you updated on upcoming career opportunities."
            />
          </div>
        </div>
      </section>
    </main>
  );
}
