import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Code, Server, Database, Shield, Cloud, Briefcase, GraduationCap, BookOpen, Users, MessageSquare, PenTool, TrendingUp, Lightbulb, ChevronRight, Star, Target, Sparkles } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import GlassCard from '../components/GlassCard';
import AnimatedSection from '../components/AnimatedSection';
import { staggerContainer, staggerItem } from '../animations/variants';

const roadmaps = [
  {
    title: 'AI / ML Engineer',
    icon: Brain,
    color: 'from-blue-500 to-cyan-400',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'MLOps'],
    salary: '$120K - $180K',
    steps: ['Learn Python & Math', 'Master ML Algorithms', 'Build Projects', 'Deploy Models', 'Specialize in NLP/CV'],
  },
  {
    title: 'Frontend Developer',
    icon: Code,
    color: 'from-emerald-500 to-green-400',
    image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=400',
    skills: ['React', 'TypeScript', 'CSS', 'Testing', 'Performance', 'Accessibility'],
    salary: '$90K - $150K',
    steps: ['HTML/CSS/JS Basics', 'Learn a Framework', 'State Management', 'Build Portfolio', 'Master Testing'],
  },
  {
    title: 'Backend Developer',
    icon: Server,
    color: 'from-amber-500 to-yellow-400',
    image: 'https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=400',
    skills: ['Node.js', 'Python', 'Databases', 'APIs', 'Microservices', 'Security'],
    salary: '$95K - $160K',
    steps: ['Learn a Language', 'Understand Databases', 'API Design', 'System Architecture', 'Cloud Deployment'],
  },
  {
    title: 'Data Analyst',
    icon: Database,
    color: 'from-rose-500 to-pink-400',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=400',
    skills: ['SQL', 'Python', 'Tableau', 'Statistics', 'Excel', 'Storytelling'],
    salary: '$70K - $120K',
    steps: ['Learn SQL', 'Master Statistics', 'Visualization Tools', 'Business Acumen', 'Build Projects'],
  },
  {
    title: 'Cybersecurity',
    icon: Shield,
    color: 'from-red-500 to-orange-400',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400',
    skills: ['Network Security', 'Ethical Hacking', 'SIEM', 'Forensics', 'Compliance', 'Risk Analysis'],
    salary: '$100K - $170K',
    steps: ['Network Fundamentals', 'Security Concepts', 'Get Certified', 'Hands-on Labs', 'Specialize'],
  },
  {
    title: 'Cloud Engineer',
    icon: Cloud,
    color: 'from-sky-500 to-blue-400',
    image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=400',
    skills: ['AWS/Azure/GCP', 'Terraform', 'Docker', 'Kubernetes', 'CI/CD', 'Monitoring'],
    salary: '$110K - $175K',
    steps: ['Cloud Fundamentals', 'Get Certified', 'IaC Tools', 'Containerization', 'Architect Solutions'],
  },
];

const tips = [
  { icon: PenTool, title: 'Resume Tips', items: ['Use action verbs', 'Quantify achievements', 'Tailor per job', 'Keep to 1-2 pages', 'ATS-friendly format'] },
  { icon: Users, title: 'LinkedIn Tips', items: ['Professional photo', 'Compelling headline', 'Detailed experience', 'Get endorsements', 'Share content'] },
  { icon: Briefcase, title: 'Portfolio Tips', items: ['Show live projects', 'Include case studies', 'Clean design', 'Easy navigation', 'Contact info visible'] },
  { icon: GraduationCap, title: 'Internship Tips', items: ['Apply early', 'Network actively', 'Follow up', 'Prepare portfolio', 'Show enthusiasm'] },
];

const interviewTips = [
  { icon: MessageSquare, title: 'HR Interview', tips: ['Research the company', 'Prepare STAR stories', 'Ask insightful questions', 'Show cultural fit', 'Follow up with thank you'] },
  { icon: Code, title: 'Technical Interview', tips: ['Practice DSA', 'Think aloud', 'Ask clarifications', 'Write clean code', 'Handle edge cases'] },
  { icon: Users, title: 'Group Discussion', tips: ['Initiate topics', 'Listen actively', 'Build on others points', 'Stay respectful', 'Summarize well'] },
  { icon: Target, title: 'Aptitude Round', tips: ['Time management', 'Practice daily', 'Focus on accuracy', 'Skip difficult ones', 'Review mistakes'] },
];

const quotes = [
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'Your career is your business. It is time for you to manage it as a CEO.', author: 'Darren L. Johnson' },
  { text: 'Success is not the key to happiness. Happiness is the key to success.', author: 'Albert Schweitzer' },
];

export default function CareerGuidancePage() {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-950' : 'bg-white'}`}>
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div animate={{ x: [0, 30, -20, 0], y: [0, -20, 30, 0] }} transition={{ duration: 20, repeat: Infinity }} className="absolute -top-40 right-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl" />
        <motion.div animate={{ x: [0, -40, 20, 0], y: [0, 30, -20, 0] }} transition={{ duration: 25, repeat: Infinity }} className="absolute bottom-1/4 -left-40 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      {/* Hero */}
      <section className="relative pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium ${
              isDark ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-blue-50 text-blue-600 border border-blue-200'
            }`}>
              <Sparkles className="w-4 h-4" /> Career Roadmaps & Guidance
            </span>
            <h1 className={`mt-6 text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Navigate Your{' '}
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Career Path</span>
            </h1>
            <p className={`mt-4 text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Explore career roadmaps, get expert tips, and prepare for interviews with AI-powered guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Career Roadmaps */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-8">
            <h2 className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Career <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Roadmaps</span>
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {roadmaps.map(roadmap => (
              <motion.div key={roadmap.title} variants={staggerItem}>
                <GlassCard glow className="h-full overflow-hidden -m-6">
                  <div className="-mx-6 -mt-6 mb-4">
                    <img src={roadmap.image} alt={roadmap.title} className="w-full h-40 object-cover" />
                    <div className="absolute top-2 left-2">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${roadmap.color} flex items-center justify-center shadow-lg`}>
                        <roadmap.icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>

                  <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{roadmap.title}</h3>

                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm text-emerald-500 font-medium">{roadmap.salary}</span>
                  </div>

                  <div className="mt-3">
                    <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Key Skills</span>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {roadmap.skills.map(skill => (
                        <span key={skill} className={`px-2 py-0.5 rounded text-xs ${
                          isDark ? 'bg-white/5 text-gray-300 border border-white/10' : 'bg-gray-100 text-gray-700 border border-gray-200'
                        }`}>{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4">
                    <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Roadmap Steps</span>
                    <div className="mt-2 space-y-1.5">
                      {roadmap.steps.map((step, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold bg-gradient-to-r ${roadmap.color} text-white`}>
                            {i + 1}
                          </div>
                          <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tips Section */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className={`text-2xl md:text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Essential <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Tips</span>
            </h2>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {tips.map(tip => (
                <motion.div key={tip.title} variants={staggerItem}>
                  <GlassCard className="h-full">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 flex items-center justify-center mb-4">
                      <tip.icon className="w-5 h-5 text-blue-500" />
                    </div>
                    <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>{tip.title}</h3>
                    <ul className="space-y-1.5">
                      {tip.items.map((item, i) => (
                        <li key={i} className={`flex items-center gap-2 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          <ChevronRight className="w-3 h-3 text-blue-500" /> {item}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </AnimatedSection>

      {/* Interview Prep Section */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className={`text-2xl md:text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Interview <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Preparation</span>
            </h2>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-6"
            >
              {interviewTips.map(section => (
                <motion.div key={section.title} variants={staggerItem}>
                  <GlassCard className="h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 flex items-center justify-center">
                        <section.icon className="w-5 h-5 text-blue-500" />
                      </div>
                      <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{section.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {section.tips.map((tip, i) => (
                        <li key={i} className={`flex items-start gap-2 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          <Star className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5 fill-amber-500" /> {tip}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </AnimatedSection>

      {/* Placement & Higher Studies */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className={`text-2xl md:text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              More <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Resources</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <GlassCard>
                <BookOpen className="w-8 h-8 text-blue-500 mb-3" />
                <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Placement Preparation</h3>
                <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Comprehensive guide for campus placements including aptitude, coding, and interview rounds.
                </p>
                <ul className="space-y-1.5">
                  {['Aptitude & Reasoning', 'Coding Problems', 'Technical Concepts', 'HR Interview Prep', 'Company-specific prep'].map((item, i) => (
                    <li key={i} className={`flex items-center gap-2 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      <ChevronRight className="w-3 h-3 text-blue-500" /> {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>

              <GlassCard>
                <GraduationCap className="w-8 h-8 text-cyan-500 mb-3" />
                <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Higher Studies Guidance</h3>
                <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Navigate MS, MBA, and PhD options with guidance on exams, applications, and scholarships.
                </p>
                <ul className="space-y-1.5">
                  {['GRE / GMAT Prep', 'University Selection', 'SOP Writing', 'Scholarship Search', 'Application Timeline'].map((item, i) => (
                    <li key={i} className={`flex items-center gap-2 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      <ChevronRight className="w-3 h-3 text-cyan-500" /> {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Motivational Quotes */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className={`p-8 rounded-3xl text-center ${isDark ? 'bg-gradient-to-br from-blue-950 to-gray-900 border border-blue-500/20' : 'bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200'}`}>
              <Lightbulb className="w-10 h-10 text-amber-500 mx-auto mb-4" />
              <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Stay Motivated</h2>
              <div className="space-y-6">
                {quotes.map((quote, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                  >
                    <p className={`text-lg italic ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>"{quote.text}"</p>
                    <p className="text-sm text-blue-500 mt-1">-- {quote.author}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Ready to Start Your Journey?</h2>
            <Link to="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3.5 rounded-xl text-base font-semibold bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/25"
              >
                Analyze Your Resume Now
              </motion.button>
            </Link>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
