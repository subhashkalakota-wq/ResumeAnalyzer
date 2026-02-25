import React from 'react';
import { AnalysisResult } from '../types';
import { 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Briefcase, 
  ExternalLink,
  Award,
  Target,
  FileText
} from 'lucide-react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';

interface AnalysisResultsProps {
  result: AnalysisResult;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ result }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-rose-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-emerald-50 border-emerald-200';
    if (score >= 60) return 'bg-amber-50 border-amber-200';
    return 'bg-rose-50 border-rose-200';
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 pb-20">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-8 rounded-3xl border-2 flex flex-col items-center justify-center text-center ${getScoreBg(result.score)}`}
        >
          <Target className={`mb-2 ${getScoreColor(result.score)}`} size={32} />
          <span className="text-sm font-bold uppercase tracking-widest opacity-60">Relevance Score</span>
          <span className={`text-6xl font-black mt-2 ${getScoreColor(result.score)}`}>{result.score}%</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-8 rounded-3xl border-2 border-slate-200 bg-white flex flex-col items-center justify-center text-center"
        >
          <FileText className="mb-2 text-indigo-600" size={32} />
          <span className="text-sm font-bold uppercase tracking-widest opacity-60">ATS Compatibility</span>
          <span className="text-6xl font-black mt-2 text-indigo-600">{result.atsScore}%</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-8 rounded-3xl border-2 border-slate-200 bg-white flex flex-col items-center justify-center text-center"
        >
          <Award className="mb-2 text-violet-600" size={32} />
          <span className="text-sm font-bold uppercase tracking-widest opacity-60">Experience Level</span>
          <span className="text-3xl font-black mt-4 text-violet-600">{result.experienceLevel}</span>
        </motion.div>
      </div>

      {/* Keywords Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-4">
              <CheckCircle2 className="text-emerald-500" size={20} />
              Strong Keywords
            </h3>
            <div className="flex flex-wrap gap-2">
              {result.strongKeywords.map(kw => (
                <span key={kw} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium border border-emerald-100">
                  {kw}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-4">
              <AlertCircle className="text-rose-500" size={20} />
              Missing Keywords
            </h3>
            <div className="flex flex-wrap gap-2">
              {result.missingKeywords.map(kw => (
                <span key={kw} className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-sm font-medium border border-rose-100">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-6">
            <TrendingUp className="text-blue-500" size={20} />
            Improvement Suggestions
          </h3>
          <div className="markdown-body text-slate-600">
            <ReactMarkdown>{result.suggestions}</ReactMarkdown>
          </div>
        </div>
      </div>

      {/* Hiring Companies */}
      <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 blur-[100px] rounded-full" />
        <div className="relative z-10">
          <h3 className="flex items-center gap-3 text-2xl font-bold mb-8">
            <Briefcase className="text-brand-400" size={28} />
            Top Companies Hiring for this Role
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {result.hiringCompanies.map((company, idx) => (
              <motion.a
                key={company.name}
                href={company.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-lg group-hover:text-brand-400 transition-colors">{company.name}</h4>
                  <ExternalLink size={16} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{company.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
