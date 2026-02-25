/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ResumeUploader } from './components/ResumeUploader';
import { JobRoleSelector } from './components/JobRoleSelector';
import { AnalysisResults } from './components/AnalysisResults';
import { analyzeResume } from './services/gemini';
import { AnalysisResult, ResumeData } from './types';
import { Sparkles, Loader2, RefreshCw, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [jobRole, setJobRole] = useState('');
  const [resumeData, setResumeData] = useState<ResumeData>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File | null, text: string) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        setResumeData({
          file: {
            data: base64,
            mimeType: file.type,
            name: file.name
          }
        });
      };
      reader.readAsDataURL(file);
    } else {
      setResumeData({ text });
    }
  };

  const handleAnalyze = async () => {
    if (!jobRole) {
      setError("Please select or enter a job role first.");
      return;
    }
    if (!resumeData.file && !resumeData.text) {
      setError("Please upload a resume or paste your resume text.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    try {
      const analysis = await analyzeResume(resumeData, jobRole);
      setResult(analysis);
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error(err);
      setError("Something went wrong during analysis. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setResult(null);
    setResumeData({});
    setJobRole('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-200">
              <Sparkles size={20} />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900">ResuMatch <span className="text-brand-600">AI</span></span>
          </div>
          {result && (
            <button 
              onClick={reset}
              className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-600 hover:text-brand-600 transition-colors"
            >
              <RefreshCw size={16} />
              Start New Analysis
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="setup"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-12"
            >
              {/* Hero Section */}
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                  Optimize your resume for <span className="text-brand-600 italic">any</span> role.
                </h1>
                <p className="text-xl text-slate-500 font-medium">
                  Get instant AI-powered feedback, ATS scoring, and keyword matching to land your dream job.
                </p>
              </div>

              {/* Input Section */}
              <div className="grid grid-cols-1 gap-12 max-w-4xl mx-auto">
                <JobRoleSelector value={jobRole} onChange={setJobRole} />
                <ResumeUploader onFileSelect={handleFileSelect} />
                
                <div className="flex flex-col items-center gap-4">
                  {error && (
                    <motion.p 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      className="text-rose-600 font-semibold text-sm bg-rose-50 px-4 py-2 rounded-full border border-rose-100"
                    >
                      {error}
                    </motion.p>
                  )}
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="group relative px-12 py-5 bg-slate-900 text-white rounded-[2rem] font-bold text-xl hover:bg-brand-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl shadow-slate-200 flex items-center gap-3"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="animate-spin" size={24} />
                        Analyzing Resume...
                      </>
                    ) : (
                      <>
                        Analyze Now
                        <ChevronRight className="group-hover:translate-x-1 transition-transform" size={24} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              id="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-12"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-8">
                <div>
                  <h2 className="text-sm font-bold text-brand-600 uppercase tracking-[0.2em] mb-2">Analysis Report</h2>
                  <h1 className="text-4xl font-black text-slate-900">{jobRole}</h1>
                </div>
                <div className="text-slate-500 font-medium">
                  Analyzed on {new Date().toLocaleDateString()}
                </div>
              </div>
              
              <AnalysisResults result={result} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 opacity-50">
            <Sparkles size={16} />
            <span className="text-sm font-bold tracking-widest uppercase">Powered by Gemini 3 Flash</span>
          </div>
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} ResuMatch AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
