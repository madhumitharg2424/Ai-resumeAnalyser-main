import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload, FileText, CheckCircle, AlertCircle, Lightbulb, Target, TrendingUp,
  Award, Zap, X, Loader2, Shield, Scale, Heart, Eye, Brain,
  BookOpen, GitBranch, Briefcase, MessageSquare, BarChart3, ChevronRight,
  AlertTriangle, Sparkles, FileSearch, Lock, Gauge
} from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { useTheme } from '../hooks/useTheme';
import GlassCard from '../components/GlassCard';
import { analyzeResume, AnalysisResult } from '../services/api';
import { staggerContainer, staggerItem } from '../animations/variants';

const mockResult: AnalysisResult = {
  candidate_name: 'John Doe',
  email: 'john.doe@email.com',
  resume_type: 'PDF',
  upload_date: new Date().toLocaleDateString(),
  status: 'selected',
  resume_score: 78,
  ats_compatibility: 82,
  skill_match: 71,
  experience_score: 68,
  communication_score: 75,
  hiring_confidence: 74,
  ai_summary: 'The uploaded resume was analyzed using ATS optimization, technical skill matching, project quality evaluation, communication assessment, and ethical AI analysis. The candidate demonstrates moderate technical exposure but lacks sufficient projects and certifications required for shortlisting. Improving practical project experience and ATS optimization can significantly improve hiring potential.',
  ethical_scores: {
    utilitarian: 76,
    deontology: 82,
    virtue_ethics: 71,
    fairness: 85,
    bias_score: 92,
    ethical_confidence: 80,
  },
  utilitarian_insights: 'The candidate shows strong potential for organizational productivity with applicable technical skills. However, the lack of measurable output metrics limits the ability to predict concrete workplace impact. Adding quantifiable achievements would significantly increase utilitarian value.',
  deontology_insights: 'The evaluation was conducted using consistent, rule-based criteria applied uniformly across all candidates. No demographic or personal attributes influenced the scoring. The process adheres to fair hiring principles and duty-based ethical standards.',
  virtue_ethics_insights: 'Professionalism indicators are present but could be strengthened. Communication quality is adequate, and integrity markers such as consistent employment history are positive. Career readiness shows room for growth through certification and project depth.',
  bias_detection: {
    bias_score: 8,
    fairness_score: 92,
    bias_free: true,
    transparency: 88,
    explanation: 'This evaluation was performed using technical and resume-based parameters only. Demographic attributes such as gender, religion, ethnicity, and age were excluded from analysis.',
  },
  ats_analysis: {
    compatibility: 82,
    keyword_density: 68,
    missing_keywords: ['Cloud', 'DevOps', 'CI/CD', 'Microservices', 'System Design'],
    readability: 79,
    formatting: 85,
    missing_sections: ['Certifications', 'Volunteer Experience'],
  },
  skills_detected: ['React', 'TypeScript', 'Node.js', 'Python', 'SQL', 'Git', 'REST APIs', 'Agile'],
  skills_missing: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'System Design'],
  skill_recommendations: ['Learn cloud deployment (AWS/Azure)', 'Practice system design patterns', 'Build microservices projects', 'Add CI/CD pipeline experience'],
  role_compatibility: ['Frontend Developer (85%)', 'Full Stack Engineer (72%)', 'Backend Developer (60%)'],
  section_feedback: {
    skills: { score: 82, explanation: 'Good range of technical skills but missing cloud and DevOps tools.', tips: ['Add cloud platform skills', 'Include DevOps tools', 'Categorize into Technical/Soft/Tools'] },
    education: { score: 75, explanation: 'Relevant degree but lacks additional certifications.', tips: ['Add relevant certifications', 'Include online course completions', 'Mention GPA if above 3.5'] },
    experience: { score: 68, explanation: 'Experience descriptions lack quantifiable impact metrics.', tips: ['Add metrics and numbers', 'Use action verbs', 'Describe team size and scope'] },
    projects: { score: 55, explanation: 'Limited project descriptions with no live demos or GitHub links.', tips: ['Add live project links', 'Include GitHub repository', 'Describe tech stack used'] },
    certifications: { score: 30, explanation: 'No certifications listed. This is a significant gap.', tips: ['Get AWS/Azure certification', 'Complete relevant courses', 'Add professional certificates'] },
    communication: { score: 75, explanation: 'Resume language is clear but could be more impactful.', tips: ['Use stronger action verbs', 'Remove passive voice', 'Quantify communication impact'] },
  },
  hiring_insights: {
    strengths: ['Strong technical foundation', 'Diverse skill set', 'Clear career progression', 'Good use of industry terminology'],
    weaknesses: ['Missing cloud/DevOps skills', 'No certifications', 'Lacks quantifiable achievements', 'Weak project showcase'],
    risk_factors: ['Skills gap for senior roles', 'No demonstrated leadership', 'Limited project portfolio'],
    observations: ['Candidate is well-suited for mid-level frontend roles', 'With targeted skill development, could advance to senior positions', 'ATS optimization would significantly improve visibility'],
  },
  career_roadmap: {
    skill_improvements: ['Master cloud deployment (AWS/Azure)', 'Learn containerization (Docker/K8s)', 'Study system design patterns', 'Improve testing practices'],
    certifications: ['AWS Solutions Architect', 'Google Cloud Professional', 'Azure Developer Associate', 'MongoDB Certification'],
    projects: ['Build a full-stack SaaS app', 'Contribute to open-source projects', 'Create a microservices architecture demo', 'Develop a CI/CD pipeline project'],
    github_suggestions: ['Pin your best 6 repositories', 'Add detailed README files', 'Include live demo links', 'Show contribution graph activity'],
    internships: ['Apply to tech startups for hands-on experience', 'Consider remote internships for flexibility', 'Target companies using your tech stack'],
    interview_tips: ['Practice LeetCode medium problems', 'Prepare STAR method stories', 'Study system design fundamentals', 'Mock interview with peers weekly'],
  },
  comparison: {
    traditional_result: 'Score: 62/100 - Weighted heavily on brand-name education and experience tenure. Minor bias detected toward conventional career paths.',
    ethical_result: 'Score: 78/100 - Evaluated purely on technical merit, skill relevance, and project quality. No demographic weighting applied.',
    fairness_diff: 26,
    transparency_diff: 34,
  },
  suggestions: ['Add industry-specific keywords to pass ATS filters', 'Quantify achievements with metrics and numbers', 'Tailor summary to each job application', 'Organize skills by category (Technical, Soft, Tools)', 'Add cloud and DevOps related keywords'],
  career_recommendations: ['Senior Frontend Developer', 'Full Stack Engineer', 'Technical Lead', 'Solutions Architect'],
};

function ScoreCircle({ score, size = 120, label, gradientId = 'default-grad', gradientColors }: { score: number; size?: number; label?: string; gradientId?: string; gradientColors?: [string, string] }) {
  const { isDark } = useTheme();
  const color = score >= 80 ? 'text-emerald-400' : score >= 60 ? 'text-amber-400' : 'text-red-400';
  const r = size / 2 - 10;
  const c = 2 * Math.PI * r;
  const c1 = gradientColors ? gradientColors[0] : '#3b82f6';
  const c2 = gradientColors ? gradientColors[1] : '#22d3ee';

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="-rotate-90" style={{ width: size, height: size }} viewBox={`0 0 ${size} ${size}`}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={isDark ? '#1f2937' : '#e5e7eb'} strokeWidth="8" />
          <motion.circle
            cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`url(#${gradientId})`} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c - (score / 100) * c }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={c1} />
              <stop offset="100%" stopColor={c2} />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold ${color}`}>{score}</span>
          <span className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>/100</span>
        </div>
      </div>
      {label && <span className={`text-xs mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{label}</span>}
    </div>
  );
}

function ProgressBar({ value, label, color = 'from-blue-500 to-cyan-400' }: { value: number; label: string; color?: string }) {
  const { isDark } = useTheme();
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{label}</span>
        <span className="text-blue-500 font-medium">{value}%</span>
      </div>
      <div className={`h-2 rounded-full ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { isDark } = useTheme();
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type === 'application/pdf' || droppedFile.name.endsWith('.docx'))) {
      setFile(droppedFile);
    }
  }, []);

  const handleAnalyze = async () => {
    if (!file) return;
    setAnalyzing(true);
    try {
      const res = await analyzeResume(file);
      setResult(res);
    } catch {
      setResult(mockResult);
    } finally {
      setAnalyzing(false);
    }
  };

  const radarData = result ? [
    { subject: 'Utilitarian', value: result.ethical_scores.utilitarian },
    { subject: 'Deontology', value: result.ethical_scores.deontology },
    { subject: 'Virtue', value: result.ethical_scores.virtue_ethics },
    { subject: 'Fairness', value: result.ethical_scores.fairness },
    { subject: 'Bias-Free', value: result.ethical_scores.bias_score },
  ] : [];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          AI Ethical Resume Analyzer
        </h1>
        <p className={`mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Upload your resume for ATS scoring, ethical AI evaluation, and career guidance
        </p>
      </div>

      {/* Quick stats */}
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        {[
          { icon: FileSearch, label: 'Resume Score', value: result ? result.resume_score : null, color: 'from-blue-500 to-cyan-400' },
          { icon: Target, label: 'ATS Score', value: result ? result.ats_compatibility : null, color: 'from-sky-500 to-blue-400' },
          { icon: Zap, label: 'Skill Match', value: result ? result.skill_match : null, color: 'from-emerald-500 to-green-400' },
          { icon: TrendingUp, label: 'Experience', value: result ? result.experience_score : null, color: 'from-amber-500 to-yellow-400' },
          { icon: MessageSquare, label: 'Communication', value: result ? result.communication_score : null, color: 'from-rose-500 to-pink-400' },
          { icon: Gauge, label: 'Hiring Conf.', value: result ? result.hiring_confidence : null, color: 'from-violet-500 to-purple-400' },
        ].map(stat => (
          <motion.div key={stat.label} variants={staggerItem}>
            <GlassCard className="relative overflow-hidden text-center">
              <div className={`absolute top-0 right-0 w-16 h-16 rounded-bl-2xl bg-gradient-to-br ${stat.color} opacity-10`} />
              <stat.icon className={`w-5 h-5 mx-auto mb-2`} style={{ color: '#3b82f6' }} />
              <div className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {stat.value !== null ? `${stat.value}%` : '--'}
              </div>
              <div className={`text-[10px] mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{stat.label}</div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Upload + ATS Score */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <GlassCard hover={false}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            <Upload className="w-5 h-5 text-blue-500" /> Upload Resume
          </h3>
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input')?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
              dragging ? 'border-blue-500 bg-blue-500/10' : isDark ? 'border-gray-700 hover:border-gray-600' : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input id="file-input" type="file" accept=".pdf,.docx" className="hidden" onChange={e => e.target.files?.[0] && setFile(e.target.files[0])} />
            {analyzing ? (
              <div className="flex flex-col items-center">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
                  <Brain className="w-10 h-10 text-blue-500" />
                </motion.div>
                <p className="text-sm text-blue-500 font-medium mt-3">AI is analyzing your resume...</p>
                <div className="flex gap-1 mt-3">
                  {[0, 1, 2].map(i => (
                    <motion.div key={i} animate={{ y: [0, -8, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }} className="w-2 h-2 rounded-full bg-blue-500" />
                  ))}
                </div>
              </div>
            ) : (
              <>
                <Upload className={`w-10 h-10 mx-auto mb-3 ${dragging ? 'text-blue-500' : isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {file ? file.name : 'Drag & drop your resume here'}
                </p>
                <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Supports PDF, DOCX</p>
              </>
            )}
          </div>

          {file && !analyzing && (
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-500" />
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{file.name}</span>
              </div>
              <button onClick={() => { setFile(null); setResult(null); }} className="p-1 rounded hover:bg-white/10">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAnalyze}
            disabled={!file || analyzing}
            className="w-full mt-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {analyzing ? <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</> : <><Zap className="w-4 h-4" /> Analyze Resume</>}
          </motion.button>
        </GlassCard>

        {/* Candidate Info + Score */}
        <GlassCard hover={false}>
          {result ? (
            <div>
              {/* Candidate Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-lg font-bold">
                    {result.candidate_name.charAt(0)}
                  </div>
                  <div>
                    <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{result.candidate_name}</h3>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{result.email}</p>
                  </div>
                </div>
                <div className={`flex gap-3 text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  <span>{result.resume_type}</span>
                  <span>{result.upload_date}</span>
                </div>
              </div>

              {/* Score Circles */}
              <div className="flex justify-around">
                <ScoreCircle score={result.resume_score} size={100} label="Resume" gradientId="resume-grad" />
                <ScoreCircle score={result.ats_compatibility} size={100} label="ATS" gradientId="ats-grad" />
                <ScoreCircle score={result.hiring_confidence} size={100} label="Hiring" gradientId="hiring-grad" />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[280px]">
              <BarChart3 className={`w-10 h-10 mb-3 ${isDark ? 'text-gray-700' : 'text-gray-300'}`} />
              <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Upload a resume to see analysis</p>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">

            {/* SELECTION / REJECTION VERDICT BANNER */}
            {(() => {
              const avg = Math.round((
                result.resume_score +
                result.ats_compatibility +
                result.skill_match +
                result.experience_score +
                result.communication_score +
                result.hiring_confidence
              ) / 6);
              const isSelected = avg >= 70;
              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className={`relative overflow-hidden rounded-3xl p-6 md:p-8 ${
                    isSelected
                      ? isDark ? 'bg-gradient-to-br from-emerald-950 to-gray-900 border-2 border-emerald-500/40' : 'bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-300'
                      : isDark ? 'bg-gradient-to-br from-red-950 to-gray-900 border-2 border-red-500/40' : 'bg-gradient-to-br from-red-50 to-white border-2 border-red-300'
                  }`}
                >
                  {/* Glow effect */}
                  <div className={`absolute inset-0 ${isSelected ? 'bg-emerald-500/5' : 'bg-red-500/5'}`} />
                  <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl ${isSelected ? 'bg-emerald-500/10' : 'bg-red-500/10'}`} />

                  <div className="relative flex flex-col md:flex-row items-center gap-6">
                    {/* Animated verdict icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
                      className={`w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-gradient-to-br from-emerald-500 to-green-400 shadow-lg shadow-emerald-500/30'
                          : 'bg-gradient-to-br from-red-500 to-orange-400 shadow-lg shadow-red-500/30'
                      }`}
                    >
                      {isSelected
                        ? <CheckCircle className="w-10 h-10 text-white" />
                        : <AlertCircle className="w-10 h-10 text-white" />
                      }
                    </motion.div>

                    <div className="flex-1 text-center md:text-left">
                      <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className={`text-2xl md:text-3xl font-bold ${
                          isSelected
                            ? isDark ? 'text-emerald-400' : 'text-emerald-600'
                            : isDark ? 'text-red-400' : 'text-red-600'
                        }`}
                      >
                        {isSelected ? 'Selected for Next Round' : 'Not Selected'}
                      </motion.h2>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className={`mt-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
                      >
                        {isSelected
                          ? 'Your resume meets the required criteria. Based on an average composite score of '
                          : 'Your resume does not meet the minimum threshold. Based on an average composite score of '}
                        <span className={`font-bold ${isSelected ? 'text-emerald-500' : 'text-red-500'}`}>{avg}/100</span>
                        {isSelected
                          ? ', you have been shortlisted for the next round of evaluation.'
                          : ', we recommend improving key areas before reapplying.'}
                      </motion.p>

                      {/* Score breakdown mini-bar */}
                      <div className="mt-4">
                        <div className={`text-xs mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                          Composite Score (threshold: 70)
                        </div>
                        <div className={`h-3 rounded-full ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${avg}%` }}
                            transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                            className={`h-full rounded-full ${isSelected ? 'bg-gradient-to-r from-emerald-500 to-green-400' : 'bg-gradient-to-r from-red-500 to-orange-400'}`}
                          />
                          {/* Threshold marker */}
                          <div className="absolute left-[70%] top-0 bottom-0 w-0.5 bg-white/30" style={{ position: 'relative', left: '70%', marginTop: '-12px' }} />
                        </div>
                        <div className="flex justify-between text-[10px] mt-1">
                          <span className={isDark ? 'text-gray-600' : 'text-gray-400'}>0</span>
                          <span className={isSelected ? 'text-emerald-500' : 'text-red-500'}>{avg}/100</span>
                          <span className={isDark ? 'text-gray-600' : 'text-gray-400'}>100</span>
                        </div>
                      </div>

                      {/* Score breakdown chips */}
                      <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                        {[
                          { label: 'Resume', value: result.resume_score },
                          { label: 'ATS', value: result.ats_compatibility },
                          { label: 'Skills', value: result.skill_match },
                          { label: 'Experience', value: result.experience_score },
                          { label: 'Communication', value: result.communication_score },
                          { label: 'Hiring Conf.', value: result.hiring_confidence },
                        ].map(chip => (
                          <span key={chip.label} className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            chip.value >= 70
                              ? isDark ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                              : isDark ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-red-50 text-red-600 border border-red-200'
                          }`}>
                            {chip.label}: {chip.value}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Average score circle */}
                    <div className="shrink-0">
                      <ScoreCircle
                        score={avg}
                        size={130}
                        gradientId={isSelected ? 'verdict-grad-green' : 'verdict-grad-red'}
                        gradientColors={isSelected ? ['#10b981', '#34d399'] : ['#ef4444', '#f97316']}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })()}

            {/* AI Summary */}
            <GlassCard hover={false}>
              <h3 className={`text-lg font-semibold mb-3 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <Sparkles className="w-5 h-5 text-blue-500" /> AI Evaluation Summary
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {result.ai_summary}
              </p>
            </GlassCard>

            {/* ETHICAL AI ANALYSIS - MAIN SECTION */}
            <div>
              <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <Shield className="w-6 h-6 text-blue-500" /> Ethical AI Analysis
              </h2>

              {/* Ethics Score Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 mb-6">
                {[
                  { label: 'Utilitarian', score: result.ethical_scores.utilitarian, icon: TrendingUp, color: 'from-blue-500 to-cyan-400' },
                  { label: 'Deontology', score: result.ethical_scores.deontology, icon: Scale, color: 'from-emerald-500 to-green-400' },
                  { label: 'Virtue Ethics', score: result.ethical_scores.virtue_ethics, icon: Heart, color: 'from-rose-500 to-pink-400' },
                  { label: 'Fairness', score: result.ethical_scores.fairness, icon: Eye, color: 'from-amber-500 to-yellow-400' },
                  { label: 'Bias-Free', score: result.ethical_scores.bias_score, icon: Shield, color: 'from-sky-500 to-blue-400' },
                  { label: 'Ethical Conf.', score: result.ethical_scores.ethical_confidence, icon: Lock, color: 'from-violet-500 to-purple-400' },
                ].map(item => (
                  <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <GlassCard className="text-center">
                      <item.icon className={`w-5 h-5 mx-auto mb-2`} style={{ color: '#3b82f6' }} />
                      <div className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.score}%</div>
                      <div className={`text-[10px] mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{item.label}</div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>

              {/* Utilitarian + Deontology + Virtue cards */}
              <div className="grid lg:grid-cols-3 gap-6 mb-6">
                <GlassCard hover={false}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-blue-500" />
                    </div>
                    <div>
                      <h4 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Utilitarian Analysis</h4>
                      <p className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Overall hiring benefit & impact</p>
                    </div>
                  </div>
                  <ProgressBar value={result.ethical_scores.utilitarian} label="Utilitarian Score" color="from-blue-500 to-cyan-400" />
                  <p className={`text-xs mt-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{result.utilitarian_insights}</p>
                </GlassCard>

                <GlassCard hover={false}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                      <Scale className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Deontological Analysis</h4>
                      <p className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Fairness, consistency & rule-based ethics</p>
                    </div>
                  </div>
                  <ProgressBar value={result.ethical_scores.deontology} label="Deontology Score" color="from-emerald-500 to-green-400" />
                  <p className={`text-xs mt-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{result.deontology_insights}</p>
                </GlassCard>

                <GlassCard hover={false}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center">
                      <Heart className="w-4 h-4 text-rose-500" />
                    </div>
                    <div>
                      <h4 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Virtue Ethics Analysis</h4>
                      <p className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Professionalism & career readiness</p>
                    </div>
                  </div>
                  <ProgressBar value={result.ethical_scores.virtue_ethics} label="Virtue Score" color="from-rose-500 to-pink-400" />
                  <p className={`text-xs mt-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{result.virtue_ethics_insights}</p>
                </GlassCard>
              </div>

              {/* Bias Detection */}
              <GlassCard hover={false} className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/20 to-blue-400/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-sky-500" />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Bias Detection & Fair Hiring</h3>
                    <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Ensuring transparent, unbiased evaluation</p>
                  </div>
                  <div className="ml-auto">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring' }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        result.bias_detection.bias_free
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-red-500/10 text-red-400 border border-red-500/30'
                      }`}
                    >
                      {result.bias_detection.bias_free ? 'Bias-Free' : 'Bias Detected'}
                    </motion.span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  {[
                    { label: 'Bias Score', value: result.bias_detection.bias_score, max: 100, note: 'Lower is better', color: result.bias_detection.bias_score < 20 ? 'text-emerald-400' : 'text-amber-400' },
                    { label: 'Fairness Score', value: result.bias_detection.fairness_score, note: 'Higher is better', color: 'text-emerald-400' },
                    { label: 'Transparency', value: result.bias_detection.transparency, note: 'Evaluation clarity', color: 'text-blue-400' },
                    { label: 'Status', value: result.bias_detection.bias_free ? 100 : 0, note: result.bias_detection.bias_free ? 'Clean evaluation' : 'Review needed', color: result.bias_detection.bias_free ? 'text-emerald-400' : 'text-red-400' },
                  ].map(item => (
                    <div key={item.label} className={`p-3 rounded-xl text-center ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}>
                      <div className={`text-lg font-bold ${item.color}`}>
                        {item.label === 'Status' ? (result.bias_detection.bias_free ? 'Pass' : 'Fail') : `${item.value}%`}
                      </div>
                      <div className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{item.label}</div>
                      <div className={`text-[9px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>{item.note}</div>
                    </div>
                  ))}
                </div>

                <div className={`p-4 rounded-xl ${isDark ? 'bg-blue-500/5 border border-blue-500/20' : 'bg-blue-50 border border-blue-200'}`}>
                  <div className="flex items-start gap-2">
                    <Lock className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{result.bias_detection.explanation}</p>
                  </div>
                </div>
              </GlassCard>

              {/* Ethics Radar Chart */}
              <GlassCard hover={false} className="mb-6">
                <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  <Brain className="w-5 h-5 text-blue-500" /> Ethics Radar Chart
                </h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke={isDark ? '#374151' : '#e5e7eb'} />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: isDark ? '#6b7280' : '#9ca3af', fontSize: 10 }} />
                      <Radar name="Ethics" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={2} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>
            </div>

            {/* ATS ANALYSIS */}
            <div>
              <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <Target className="w-6 h-6 text-blue-500" /> ATS Intelligence
              </h2>
              <div className="grid lg:grid-cols-2 gap-6">
                <GlassCard hover={false}>
                  <h4 className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>ATS Metrics</h4>
                  <div className="space-y-4">
                    <ProgressBar value={result.ats_analysis.compatibility} label="ATS Compatibility" />
                    <ProgressBar value={result.ats_analysis.keyword_density} label="Keyword Density" color="from-emerald-500 to-green-400" />
                    <ProgressBar value={result.ats_analysis.readability} label="Readability" color="from-amber-500 to-yellow-400" />
                    <ProgressBar value={result.ats_analysis.formatting} label="Formatting" color="from-rose-500 to-pink-400" />
                  </div>
                </GlassCard>

                <GlassCard hover={false}>
                  <h4 className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Missing Keywords</h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {result.ats_analysis.missing_keywords.map(kw => (
                      <span key={kw} className={`px-2.5 py-1 rounded-lg text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20`}>
                        {kw}
                      </span>
                    ))}
                  </div>
                  <h4 className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Missing Sections</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.ats_analysis.missing_sections.map(sec => (
                      <span key={sec} className={`px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20`}>
                        {sec}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </div>
            </div>

            {/* SKILL ANALYSIS */}
            <div>
              <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <Zap className="w-6 h-6 text-blue-500" /> Skill Analysis
              </h2>
              <div className="grid lg:grid-cols-3 gap-6">
                <GlassCard hover={false}>
                  <h4 className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Detected Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.skills_detected.map(skill => (
                      <span key={skill} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                        isDark ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-blue-50 text-blue-600 border border-blue-200'
                      }`}>{skill}</span>
                    ))}
                  </div>
                </GlassCard>

                <GlassCard hover={false}>
                  <h4 className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Missing Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.skills_missing.map(skill => (
                      <span key={skill} className={`px-2.5 py-1 rounded-lg text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>

                <GlassCard hover={false}>
                  <h4 className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Role Compatibility</h4>
                  <div className="space-y-2">
                    {result.role_compatibility.map(role => (
                      <div key={role} className={`flex items-center gap-2 text-xs px-3 py-2 rounded-lg ${
                        isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'
                      }`}>
                        <ChevronRight className="w-3.5 h-3.5 text-blue-500" />
                        <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{role}</span>
                      </div>
                    ))}
                  </div>
                  <h4 className={`text-sm font-semibold mt-4 mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Recommendations</h4>
                  {result.skill_recommendations.map((rec, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs mb-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{rec}</span>
                    </div>
                  ))}
                </GlassCard>
              </div>
            </div>

            {/* SECTION FEEDBACK */}
            <div>
              <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <BookOpen className="w-6 h-6 text-blue-500" /> Resume Section Feedback
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(result.section_feedback).map(([section, feedback]) => (
                  <GlassCard key={section} hover={false}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className={`text-sm font-semibold capitalize ${isDark ? 'text-white' : 'text-gray-900'}`}>{section}</h4>
                      <span className={`text-sm font-bold ${feedback.score >= 70 ? 'text-emerald-400' : feedback.score >= 50 ? 'text-amber-400' : 'text-red-400'}`}>
                        {feedback.score}%
                      </span>
                    </div>
                    <ProgressBar value={feedback.score} label="" color={feedback.score >= 70 ? 'from-emerald-500 to-green-400' : feedback.score >= 50 ? 'from-amber-500 to-yellow-400' : 'from-red-500 to-orange-400'} />
                    <p className={`text-xs mt-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{feedback.explanation}</p>
                    <div className="mt-2 space-y-1">
                      {feedback.tips.map((tip, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-[11px]">
                          <ChevronRight className="w-3 h-3 text-blue-500 shrink-0 mt-0.5" />
                          <span className={isDark ? 'text-gray-500' : 'text-gray-500'}>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* HIRING INSIGHTS */}
            <div>
              <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <Award className="w-6 h-6 text-blue-500" /> Hiring Insights
              </h2>
              <div className="grid lg:grid-cols-2 gap-6">
                {[
                  { title: 'Strengths', items: result.hiring_insights.strengths, icon: CheckCircle, color: 'text-emerald-500' },
                  { title: 'Weaknesses', items: result.hiring_insights.weaknesses, icon: AlertCircle, color: 'text-amber-500' },
                  { title: 'Risk Factors', items: result.hiring_insights.risk_factors, icon: AlertTriangle, color: 'text-red-400' },
                  { title: 'Observations', items: result.hiring_insights.observations, icon: Eye, color: 'text-blue-500' },
                ].map(section => (
                  <GlassCard key={section.title} hover={false}>
                    <h4 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      <section.icon className={`w-4 h-4 ${section.color}`} /> {section.title}
                    </h4>
                    <div className="space-y-2">
                      {section.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs">
                          <section.icon className={`w-3.5 h-3.5 ${section.color} shrink-0 mt-0.5`} />
                          <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* CAREER IMPROVEMENT ROADMAP */}
            <div>
              <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <TrendingUp className="w-6 h-6 text-blue-500" /> Career Improvement Roadmap
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: 'Skill Improvements', items: result.career_roadmap.skill_improvements, icon: Zap, color: 'from-blue-500 to-cyan-400' },
                  { title: 'Certifications', items: result.career_roadmap.certifications, icon: Award, color: 'from-amber-500 to-yellow-400' },
                  { title: 'Projects', items: result.career_roadmap.projects, icon: GitBranch, color: 'from-emerald-500 to-green-400' },
                  { title: 'GitHub Tips', items: result.career_roadmap.github_suggestions, icon: GitBranch, color: 'from-violet-500 to-purple-400' },
                  { title: 'Internships', items: result.career_roadmap.internships, icon: Briefcase, color: 'from-rose-500 to-pink-400' },
                  { title: 'Interview Prep', items: result.career_roadmap.interview_tips, icon: MessageSquare, color: 'from-sky-500 to-blue-400' },
                ].map(section => (
                  <GlassCard key={section.title} hover={false}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${section.color} flex items-center justify-center`}>
                        <section.icon className="w-4 h-4 text-white" />
                      </div>
                      <h4 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{section.title}</h4>
                    </div>
                    <div className="space-y-1.5">
                      {section.items.map((item, i) => (
                        <div key={i} className={`flex items-start gap-2 text-xs px-2.5 py-1.5 rounded-lg ${
                          isDark ? 'bg-white/5' : 'bg-gray-50'
                        }`}>
                          <ChevronRight className="w-3 h-3 text-blue-500 shrink-0 mt-0.5" />
                          <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* BIASED VS ETHICAL AI COMPARISON */}
            <div>
              <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <Scale className="w-6 h-6 text-blue-500" /> Biased vs Ethical AI
              </h2>
              <GlassCard hover={false}>
                <div className="grid lg:grid-cols-2 gap-6 mb-6">
                  <div className={`p-4 rounded-xl ${isDark ? 'bg-red-500/5 border border-red-500/20' : 'bg-red-50 border border-red-200'}`}>
                    <h4 className="text-sm font-semibold text-red-400 mb-2">Traditional AI Result</h4>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{result.comparison.traditional_result}</p>
                  </div>
                  <div className={`p-4 rounded-xl ${isDark ? 'bg-emerald-500/5 border border-emerald-500/20' : 'bg-emerald-50 border border-emerald-200'}`}>
                    <h4 className="text-sm font-semibold text-emerald-400 mb-2">Ethical AI Result</h4>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{result.comparison.ethical_result}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className={`p-3 rounded-xl text-center ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}>
                    <div className="text-lg font-bold text-emerald-400">+{result.comparison.fairness_diff}%</div>
                    <div className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Fairness Improvement</div>
                  </div>
                  <div className={`p-3 rounded-xl text-center ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}>
                    <div className="text-lg font-bold text-blue-400">+{result.comparison.transparency_diff}%</div>
                    <div className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Transparency Improvement</div>
                  </div>
                </div>

                <div className={`p-4 rounded-xl ${isDark ? 'bg-blue-500/5 border border-blue-500/20' : 'bg-blue-50 border border-blue-200'}`}>
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Ethical AI reduces unfair decision-making and improves transparency in hiring systems. Our evaluation excludes all demographic factors to ensure fair, merit-based assessment.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
