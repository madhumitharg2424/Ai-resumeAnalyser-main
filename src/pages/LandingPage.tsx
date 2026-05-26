import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileSearch, Zap, Target, TrendingUp, Shield, Brain, BarChart3, Upload, ChevronRight, Star, Quote, ArrowRight, Scale, Heart, Eye, Lock } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import GlassCard from '../components/GlassCard';
import AnimatedSection from '../components/AnimatedSection';
import { staggerContainer, staggerItem } from '../animations/variants';

const features = [
  { icon: Target, title: 'ATS Score Analysis', desc: 'Get your resume scored against Applicant Tracking Systems with detailed breakdown.' },
  { icon: Brain, title: 'AI Skill Extraction', desc: 'Our AI identifies and categorizes your skills, highlighting gaps and strengths.' },
  { icon: Zap, title: 'Instant Feedback', desc: 'Receive actionable suggestions to improve your resume in seconds.' },
  { icon: TrendingUp, title: 'Career Recommendations', desc: 'Get personalized career paths based on your skills and experience.' },
  { icon: Shield, title: 'Privacy First', desc: 'Your data stays secure. We never share or sell your personal information.' },
  { icon: BarChart3, title: 'Hiring Probability', desc: 'Know your chances of getting hired with our prediction model.' },
];

const ethicalFeatures = [
  { icon: TrendingUp, title: 'Utilitarian Analysis', desc: 'Measures overall hiring benefit and organizational impact based on skills, adaptability, and productivity potential.', color: 'from-blue-500 to-cyan-400' },
  { icon: Scale, title: 'Deontological Analysis', desc: 'Evaluates fairness, consistency, and rule-based hiring ethics independent of demographic characteristics.', color: 'from-emerald-500 to-green-400' },
  { icon: Heart, title: 'Virtue Ethics Analysis', desc: 'Measures professionalism, communication quality, integrity indicators, and career readiness.', color: 'from-rose-500 to-pink-400' },
  { icon: Eye, title: 'Fairness Score', desc: 'Ensures all candidates are evaluated on merit alone, with transparent scoring criteria.', color: 'from-amber-500 to-yellow-400' },
  { icon: Shield, title: 'Bias Detection', desc: 'Detects and eliminates demographic bias from hiring decisions, ensuring equal opportunity.', color: 'from-sky-500 to-blue-400' },
  { icon: Lock, title: 'Transparent Hiring', desc: 'Full explanation of every score and decision, so candidates understand how they were evaluated.', color: 'from-violet-500 to-purple-400' },
];

const stats = [
  { value: '50K+', label: 'Resumes Analyzed' },
  { value: '95%', label: 'Accuracy Rate' },
  { value: '92%', label: 'Fairness Score' },
  { value: '10K+', label: 'Active Users' },
];

const testimonials = [
  { name: 'Sarah Chen', role: 'Software Engineer', text: 'The ethical AI analysis gave me confidence that my resume was evaluated fairly. The bias detection feature is revolutionary!', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { name: 'Marcus Johnson', role: 'Data Analyst', text: 'Knowing my resume was analyzed without demographic bias made the entire process feel more equitable and trustworthy.', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { name: 'Priya Sharma', role: 'Product Manager', text: 'The transparency in scoring is unmatched. I could see exactly why each score was given and how to improve.', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100' },
];

export default function LandingPage() {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-950' : 'bg-white'}`}>
      {/* Animated background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div animate={{ x: [0, 50, -30, 0], y: [0, -40, 20, 0], scale: [1, 1.1, 0.9, 1] }} transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }} className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />
        <motion.div animate={{ x: [0, -60, 40, 0], y: [0, 30, -50, 0], scale: [1, 0.9, 1.1, 1] }} transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }} className="absolute top-1/2 -right-40 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <motion.div animate={{ x: [0, 40, -20, 0], y: [0, -30, 40, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} className="absolute -bottom-40 left-1/3 w-96 h-96 rounded-full bg-emerald-500/8 blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium ${
                  isDark ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-blue-50 text-blue-600 border border-blue-200'
                }`}>
                  <Shield className="w-4 h-4" /> Ethical AI + ATS Intelligence
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
                className={`mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}
              >
                AI Powered{' '}
                <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  Ethical Resume
                </span>{' '}
                Analyzer
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
                className={`mt-6 text-lg max-w-xl ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
              >
                Analyze resumes using ATS intelligence, ethical AI evaluation, fairness metrics, bias detection, and career guidance.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link to="/dashboard">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="px-8 py-3.5 rounded-xl text-base font-semibold bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow flex items-center gap-2"
                  >
                    Analyze Resume <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <Link to="/about">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className={`px-8 py-3.5 rounded-xl text-base font-semibold border transition-colors flex items-center gap-2 ${
                      isDark ? 'border-white/20 text-white hover:bg-white/5' : 'border-gray-300 text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Explore Ethical AI <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </Link>
              </motion.div>
            </div>

            {/* Hero illustration */}
            <div className="hidden lg:block relative">
              <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="relative">
                <div className={`w-full aspect-square max-w-md mx-auto rounded-3xl overflow-hidden ${
                  isDark ? 'bg-gradient-to-br from-gray-900 to-gray-800 border border-white/10' : 'bg-gradient-to-br from-blue-50 to-cyan-50 border border-gray-200'
                } p-8`}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                        <FileSearch className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Ethical AI Analysis</div>
                        <div className="text-xs text-blue-500">Bias-Free Evaluation</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-center py-4">
                      <div className="relative w-36 h-36">
                        <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
                          <circle cx="60" cy="60" r="50" fill="none" stroke={isDark ? '#1f2937' : '#e5e7eb'} strokeWidth="8" />
                          <motion.circle cx="60" cy="60" r="50" fill="none" stroke="url(#gradient)" strokeWidth="8" strokeLinecap="round"
                            strokeDasharray={`${0.85 * 314} 314`}
                            initial={{ strokeDasharray: '0 314' }} animate={{ strokeDasharray: `${0.85 * 314} 314` }}
                            transition={{ duration: 2, delay: 0.5, ease: 'easeOut' }}
                          />
                          <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#3b82f6" />
                              <stop offset="100%" stopColor="#22d3ee" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>85</span>
                          <span className="text-xs text-gray-500">Fairness</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {[
                        { label: 'Utilitarian', pct: 76, color: 'from-blue-500 to-cyan-400' },
                        { label: 'Deontology', pct: 82, color: 'from-emerald-500 to-green-400' },
                        { label: 'Virtue Ethics', pct: 71, color: 'from-rose-500 to-pink-400' },
                      ].map(item => (
                        <div key={item.label}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{item.label}</span>
                            <span className="text-blue-500">{item.pct}%</span>
                          </div>
                          <div className={`h-1.5 rounded-full ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`}>
                            <motion.div initial={{ width: 0 }} animate={{ width: `${item.pct}%` }} transition={{ duration: 1, delay: 1.2 }} className={`h-full rounded-full bg-gradient-to-r ${item.color}`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div animate={{ y: [-8, 8, -8] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute -top-4 -right-4 p-3 rounded-xl ${isDark ? 'bg-gray-800/80 border border-white/10' : 'bg-white border border-gray-200'} shadow-xl backdrop-blur-sm`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <div className={`text-xs font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Bias-Free</div>
                    <div className="text-xs text-emerald-500 font-semibold">92%</div>
                  </div>
                </div>
              </motion.div>

              <motion.div animate={{ y: [8, -8, 8] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute -bottom-4 -left-4 p-3 rounded-xl ${isDark ? 'bg-gray-800/80 border border-white/10' : 'bg-white border border-gray-200'} shadow-xl backdrop-blur-sm`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Upload className="w-4 h-4 text-blue-500" />
                  </div>
                  <div>
                    <div className={`text-xs font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>ATS Score</div>
                    <div className="text-xs text-blue-500 font-semibold">82%</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <AnimatedSection>
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className={`grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl ${
                isDark ? 'bg-white/5 border border-white/10' : 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-gray-200'
              }`}
            >
              {stats.map(stat => (
                <motion.div key={stat.label} variants={staggerItem} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">{stat.value}</div>
                  <div className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </AnimatedSection>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Powerful <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Features</span>
            </h2>
            <p className={`mt-4 text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Everything you need to optimize your resume and accelerate your career
            </p>
          </AnimatedSection>

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(feature => (
              <motion.div key={feature.title} variants={staggerItem}>
                <GlassCard glow className="h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-blue-500" />
                  </div>
                  <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{feature.title}</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{feature.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ETHICAL AI SECTION */}
      <AnimatedSection>
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium ${
                isDark ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
              }`}>
                <Shield className="w-4 h-4" /> Ethical AI Hiring
              </span>
              <h2 className={`mt-4 text-3xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Fair, Transparent & <span className="bg-gradient-to-r from-emerald-500 to-cyan-400 bg-clip-text text-transparent">Bias-Free</span>
              </h2>
              <p className={`mt-4 text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Our ethical AI framework ensures every resume is evaluated on merit alone, with full transparency and fairness guarantees.
              </p>
            </div>

            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ethicalFeatures.map(feature => (
                <motion.div key={feature.title} variants={staggerItem}>
                  <GlassCard glow className="h-full">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{feature.title}</h3>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{feature.desc}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>

            {/* Bias-free explanation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className={`mt-8 p-6 rounded-2xl ${isDark ? 'bg-blue-500/5 border border-blue-500/20' : 'bg-blue-50 border border-blue-200'}`}
            >
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Every evaluation is performed using technical and resume-based parameters only. Demographic attributes such as gender, religion, ethnicity, and age are completely excluded from our analysis. This ensures fair, merit-based hiring decisions for every candidate.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </AnimatedSection>

      {/* Testimonials Section */}
      <AnimatedSection>
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className={`text-3xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Loved by <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Thousands</span>
              </h2>
              <p className={`mt-4 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>See what our users say about their experience</p>
            </div>

            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-6">
              {testimonials.map(testimonial => (
                <motion.div key={testimonial.name} variants={staggerItem}>
                  <GlassCard className="h-full">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (<Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />))}
                    </div>
                    <Quote className={`w-6 h-6 mb-2 ${isDark ? 'text-white/20' : 'text-gray-300'}`} />
                    <p className={`text-sm mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>"{testimonial.text}"</p>
                    <div className="flex items-center gap-3 mt-auto">
                      <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <div className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{testimonial.name}</div>
                        <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{testimonial.role}</div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection>
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className={`p-12 rounded-3xl relative overflow-hidden ${
              isDark ? 'bg-gradient-to-br from-blue-950 to-gray-900 border border-blue-500/20' : 'bg-gradient-to-br from-blue-600 to-cyan-500'
            }`}>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-400/10" />
              <div className="relative">
                <h2 className={`text-3xl md:text-4xl font-bold text-white`}>
                  Fair Hiring Starts Here
                </h2>
                <p className={`mt-4 text-lg max-w-xl mx-auto ${isDark ? 'text-gray-300' : 'text-blue-100'}`}>
                  Join thousands of professionals who trust ethical AI for fair, transparent resume evaluation
                </p>
                <Link to="/signup">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="mt-8 px-8 py-3.5 rounded-xl text-base font-semibold bg-white text-blue-600 shadow-xl hover:shadow-2xl transition-shadow"
                  >
                    Get Started Free
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
