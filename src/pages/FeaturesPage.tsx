import { motion } from 'framer-motion';
import { Target, Brain, FileText, Zap, TrendingUp, BarChart3, MessageSquare, Shield, CheckCircle, Sparkles } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import GlassCard from '../components/GlassCard';
import AnimatedSection from '../components/AnimatedSection';
import { staggerContainer, staggerItem } from '../animations/variants';

const features = [
  {
    icon: Target,
    title: 'ATS Score Analysis',
    desc: 'Get a comprehensive ATS compatibility score that shows how well your resume performs against Applicant Tracking Systems used by 98% of Fortune 500 companies.',
    highlights: ['Keyword matching', 'Format compatibility', 'Section analysis', 'Score breakdown'],
  },
  {
    icon: FileText,
    title: 'Resume Parsing',
    desc: 'Our AI automatically extracts and categorizes information from your resume including experience, education, skills, and achievements.',
    highlights: ['Auto-extraction', 'Smart categorization', 'Section detection', 'Format detection'],
  },
  {
    icon: Brain,
    title: 'AI Skill Extraction',
    desc: 'Advanced NLP identifies both explicit and implicit skills from your resume, categorizing them into technical, soft, and domain-specific skills.',
    highlights: ['Implicit skill detection', 'Category grouping', 'Skill gap analysis', 'Industry mapping'],
  },
  {
    icon: BarChart3,
    title: 'Resume Scoring',
    desc: 'Multi-dimensional scoring that evaluates your resume across 15+ parameters including impact, clarity, relevance, and presentation.',
    highlights: ['15+ parameters', 'Weighted scoring', 'Industry benchmarks', 'Comparative analysis'],
  },
  {
    icon: TrendingUp,
    title: 'Career Recommendations',
    desc: 'Personalized career path suggestions based on your skills, experience, and market demand. Discover roles you might not have considered.',
    highlights: ['Role matching', 'Market demand data', 'Growth potential', 'Skill alignment'],
  },
  {
    icon: MessageSquare,
    title: 'Interview Preparation',
    desc: 'Get interview-ready with tailored question sets, answer frameworks, and mock interview scenarios based on your target role.',
    highlights: ['Role-specific questions', 'STAR framework', 'Mock interviews', 'Feedback loops'],
  },
  {
    icon: Zap,
    title: 'AI-Powered Guidance',
    desc: 'Receive contextual, actionable suggestions that go beyond generic advice. Our AI understands industry nuances and role-specific requirements.',
    highlights: ['Context-aware advice', 'Industry-specific', 'Actionable steps', 'Priority ranking'],
  },
  {
    icon: Shield,
    title: 'Job Readiness Analysis',
    desc: 'Comprehensive assessment of your overall job readiness including resume strength, skill gaps, market alignment, and interview preparedness.',
    highlights: ['Overall readiness score', 'Gap identification', 'Action plan', 'Timeline estimate'],
  },
];

export default function FeaturesPage() {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-950' : 'bg-white'}`}>
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }} transition={{ duration: 20, repeat: Infinity }} className="absolute -top-40 right-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl" />
        <motion.div animate={{ x: [0, -30, 30, 0], y: [0, 20, -30, 0] }} transition={{ duration: 18, repeat: Infinity }} className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      {/* Hero */}
      <section className="relative pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium ${
              isDark ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-blue-50 text-blue-600 border border-blue-200'
            }`}>
              <Sparkles className="w-4 h-4" /> Features
            </span>
            <h1 className={`mt-6 text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Powerful <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Features</span>
            </h1>
            <p className={`mt-4 text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Every tool you need to create a standout resume, prepare for interviews, and land your dream job.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {features.map(feature => (
              <motion.div key={feature.title} variants={staggerItem}>
                <GlassCard glow className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 flex items-center justify-center shrink-0">
                      <feature.icon className="w-6 h-6 text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {feature.title}
                      </h3>
                      <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {feature.desc}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {feature.highlights.map(h => (
                          <div key={h} className="flex items-center gap-1.5 text-xs">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Feature Highlight */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-5xl mx-auto">
            <div className={`p-8 md:p-12 rounded-3xl ${isDark ? 'bg-gradient-to-br from-blue-950 to-gray-900 border border-blue-500/20' : 'bg-gradient-to-br from-blue-600 to-cyan-500'}`}>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className={`text-2xl font-bold mb-4 text-white`}>How It Works</h2>
                  <div className="space-y-4">
                    {[
                      { step: '1', title: 'Upload Resume', desc: 'Drag and drop your PDF or DOCX file' },
                      { step: '2', title: 'AI Analysis', desc: 'Our engine parses and scores your resume' },
                      { step: '3', title: 'Get Feedback', desc: 'Receive detailed ATS score and suggestions' },
                      { step: '4', title: 'Improve & Apply', desc: 'Apply changes and land more interviews' },
                    ].map(item => (
                      <div key={item.step} className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
                          {item.step}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">{item.title}</div>
                          <div className="text-xs text-blue-100">{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="relative w-48 h-48">
                    <svg className="w-48 h-48 -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="10" />
                      <motion.circle
                        cx="60" cy="60" r="50" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"
                        strokeDasharray={`${0.92 * 314} 314`}
                        initial={{ strokeDasharray: '0 314' }}
                        whileInView={{ strokeDasharray: `${0.92 * 314} 314` }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, ease: 'easeOut' }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-bold text-white">92</span>
                      <span className="text-xs text-blue-100">ATS Score</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
