import { motion } from 'framer-motion';
import { FileSearch, Brain, Shield, Rocket, Heart, Eye, Target, Lightbulb, Github, Linkedin, Twitter } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import GlassCard from '../components/GlassCard';
import AnimatedSection from '../components/AnimatedSection';
import { staggerContainer, staggerItem } from '../animations/variants';

const team = [
  { name: 'Alex Rivera', role: 'Founder & CEO', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Sarah Chen', role: 'CTO', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Marcus Johnson', role: 'Head of AI', avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Priya Sharma', role: 'Lead Designer', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200' },
];

const timeline = [
  { year: '2023', title: 'Founded', desc: 'ResumeAnalyzer was born from the idea of democratizing career guidance.' },
  { year: '2024', title: 'AI Engine Launch', desc: 'Launched our proprietary AI engine for resume analysis and ATS scoring.' },
  { year: '2025', title: '10K Users', desc: 'Crossed 10,000 active users with 50K+ resumes analyzed.' },
  { year: '2026', title: 'Global Expansion', desc: 'Expanding to 20+ countries with multi-language support.' },
];

const values = [
  { icon: Eye, title: 'Vision', desc: 'A world where everyone has equal access to career guidance and opportunities.' },
  { icon: Target, title: 'Mission', desc: 'Empower job seekers with AI tools that make resumes stand out and careers flourish.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'Continuously pushing the boundaries of AI to deliver smarter career insights.' },
  { icon: Shield, title: 'Ethical AI', desc: 'Committed to fairness, transparency, and privacy in every AI decision we make.' },
];

export default function AboutPage() {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-950' : 'bg-white'}`}>
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }} transition={{ duration: 20, repeat: Infinity }} className="absolute -top-40 left-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      {/* Hero */}
      <section className="relative pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              About <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">ResumeAnalyzer</span>
            </h1>
            <p className={`mt-4 text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              We're on a mission to transform how people approach their careers using AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-5xl mx-auto">
            <div className={`p-8 md:p-12 rounded-3xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-gray-200'}`}>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-6">
                    <FileSearch className="w-8 h-8 text-white" />
                  </div>
                  <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Our Story</h2>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    ResumeAnalyzer was founded in 2023 with a simple belief: everyone deserves access to expert career guidance, regardless of their background or connections. We built an AI platform that analyzes resumes the way a professional recruiter would - identifying strengths, uncovering gaps, and providing actionable feedback to help you land your dream job.
                  </p>
                </div>
                <div>
                  <img src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Team collaboration" className="rounded-2xl w-full h-64 object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Values */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className={`text-2xl md:text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Our <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Values</span>
            </h2>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {values.map(value => (
                <motion.div key={value.title} variants={staggerItem}>
                  <GlassCard className="h-full text-center">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-6 h-6 text-blue-500" />
                    </div>
                    <h3 className={`text-base font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{value.title}</h3>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{value.desc}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </AnimatedSection>

      {/* AI Technology */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-5xl mx-auto">
            <div className={`p-8 md:p-12 rounded-3xl ${isDark ? 'bg-gradient-to-br from-blue-950 to-gray-900 border border-blue-500/20' : 'bg-gradient-to-br from-blue-600 to-cyan-500'}`}>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <Brain className="w-12 h-12 text-white mb-4" />
                  <h2 className={`text-2xl font-bold mb-4 text-white`}>AI-Powered Technology</h2>
                  <p className={`text-sm leading-relaxed text-blue-100`}>
                    Our platform uses cutting-edge natural language processing and machine learning models trained on millions of successful resumes. The AI understands context, industry jargon, and hiring trends to deliver personalized feedback that generic tools simply can't match.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Brain, label: 'NLP Engine' },
                      { icon: Rocket, label: 'Fast Analysis' },
                      { icon: Shield, label: 'Secure & Private' },
                      { icon: Heart, label: 'Personalized' },
                    ].map(item => (
                      <div key={item.label} className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                        <item.icon className="w-6 h-6 text-white mb-2" />
                        <div className="text-sm text-white font-medium">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Timeline */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className={`text-2xl md:text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Our <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Journey</span>
            </h2>

            <div className="relative">
              <div className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-px ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`} />
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className={`relative flex items-center mb-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`hidden md:block flex-1 ${i % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className={`inline-block p-4 rounded-xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}>
                      <div className="text-blue-500 font-bold text-sm">{item.year}</div>
                      <div className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.title}</div>
                      <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</div>
                    </div>
                  </div>
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-gray-950 z-10" />
                  <div className="md:hidden ml-10 p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-blue-500 font-bold text-sm">{item.year}</div>
                    <div className="font-semibold text-white">{item.title}</div>
                    <div className="text-xs mt-1 text-gray-400">{item.desc}</div>
                  </div>
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Team */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className={`text-2xl md:text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Our <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Team</span>
            </h2>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {team.map(member => (
                <motion.div key={member.name} variants={staggerItem}>
                  <GlassCard className="text-center">
                    <img src={member.avatar} alt={member.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover ring-2 ring-blue-500/30" />
                    <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{member.name}</h3>
                    <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{member.role}</p>
                    <div className="flex justify-center gap-3 mt-3">
                      {[Github, Linkedin, Twitter].map((Icon, i) => (
                        <a key={i} href="#" className={`p-1.5 rounded-lg ${isDark ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-gray-700'}`}>
                          <Icon className="w-4 h-4" />
                        </a>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </AnimatedSection>

      {/* Stats */}
      <AnimatedSection>
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className={`p-8 rounded-3xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-gray-200'}`}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {[
                  { value: '50K+', label: 'Resumes Analyzed' },
                  { value: '10K+', label: 'Active Users' },
                  { value: '95%', label: 'Satisfaction' },
                  { value: '20+', label: 'Countries' },
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">{stat.value}</div>
                    <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
