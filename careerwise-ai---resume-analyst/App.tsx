
import React, { useState } from 'react';
import { analyzeResume } from './services/geminiService';
import { AnalysisResult, ExperienceLevel } from './types';
import { MatchGauge } from './components/MatchGauge';
import { RoadmapCard } from './components/RoadmapCard';

const App: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(ExperienceLevel.FRESHER);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!resumeText.trim() || !targetRole.trim()) {
      setError("Please provide both your resume text and a target role.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    try {
      const analysis = await analyzeResume(resumeText, targetRole, experienceLevel);
      setResult(analysis);
      // Scroll to result
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      setError(err.message || "Something went wrong during analysis. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 py-4 px-6 mb-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <i className="fas fa-briefcase text-white text-xl"></i>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              CareerWise AI
            </h1>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-500">
            <span className="hover:text-blue-600 cursor-pointer transition">Analyzer</span>
            <span className="hover:text-blue-600 cursor-pointer transition">Templates</span>
            <span className="hover:text-blue-600 cursor-pointer transition">Guide</span>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Input Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <i className="fas fa-magic text-blue-500"></i>
                Analysis Parameters
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Target Job Role</label>
                  <input
                    type="text"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    placeholder="e.g. Senior Frontend Engineer"
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Experience Level</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
                  >
                    <option value={ExperienceLevel.FRESHER}>Fresher (0-2 Years)</option>
                    <option value={ExperienceLevel.INTERMEDIATE}>Intermediate (2-5 Years)</option>
                    <option value={ExperienceLevel.EXPERIENCED}>Experienced (5+ Years)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Resume Content</label>
                  <textarea
                    rows={12}
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your resume text here..."
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none text-sm font-mono bg-slate-50"
                  />
                </div>

                {error && (
                  <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className={`w-full py-3 rounded-xl font-bold text-white transition flex items-center justify-center gap-2 shadow-lg shadow-blue-200 ${
                    isAnalyzing ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
                  }`}
                >
                  {isAnalyzing ? (
                    <>
                      <i className="fas fa-circle-notch animate-spin"></i>
                      Analyzing Resume...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-search"></i>
                      Run Analysis
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Support Box */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-2xl text-white shadow-xl">
              <h3 className="text-lg font-bold mb-2">Pro Tip!</h3>
              <p className="text-indigo-100 text-sm leading-relaxed">
                Try to be specific with the target job role. Instead of "Engineer", use "Cloud Infrastructure Engineer" or "Fullstack JS Developer" for better accuracy.
              </p>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-7" id="results-section">
            {!result && !isAnalyzing && (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-10 bg-slate-100 rounded-3xl border-2 border-dashed border-slate-300">
                <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mb-6">
                  <i className="fas fa-file-invoice text-slate-400 text-3xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-slate-700">Ready for Analysis</h3>
                <p className="text-slate-500 max-w-sm mt-2">
                  Paste your resume text and target role on the left to get a detailed breakdown of your job readiness.
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-10 bg-white rounded-3xl border border-slate-200">
                <div className="relative">
                   <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                      <i className="fas fa-brain text-blue-600 text-2xl animate-pulse"></i>
                   </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mt-8">Simulating Career Advisor...</h3>
                <p className="text-slate-500 mt-2 max-w-xs">
                  We are mapping your skills against industry standards for {targetRole || 'your target role'}.
                </p>
              </div>
            )}

            {result && !isAnalyzing && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                {/* Score Section */}
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-4">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase">Analysis Complete</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Overall Match</h3>
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-full md:w-1/3">
                      <MatchGauge percentage={result.matchPercentage} />
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {result.atsKeywords.map((kw, i) => (
                          <span key={i} className="px-3 py-1 bg-blue-50 text-blue-600 border border-blue-100 rounded-full text-xs font-semibold">
                            <i className="fas fa-tag mr-1 opacity-70"></i> {kw}
                          </span>
                        ))}
                      </div>
                      <p className="text-slate-600 text-sm italic">
                        "{result.matchPercentage > 75 ? "Your profile is a strong match. Focus on refining specialized skills." : 
                          result.matchPercentage > 40 ? "You have a solid foundation but need to bridge specific skill gaps." : 
                          "Significant skill building is required to be competitive for this role."}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Skills Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <i className="fas fa-check-circle text-green-500"></i> Matched Skills
                    </h4>
                    <ul className="space-y-2">
                      {result.matchedSkills.map((skill, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-700 text-sm font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <i className="fas fa-exclamation-triangle text-amber-500"></i> Skill Gaps
                    </h4>
                    <ul className="space-y-2">
                      {result.missingSkills.map((skill, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-700 text-sm font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Suggestions Card */}
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <i className="fas fa-lightbulb text-yellow-500"></i> Improvement Roadmap
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 mb-3">Key Action Items</h4>
                      <ul className="space-y-3">
                        {result.improvementSuggestions.map((suggestion, i) => (
                          <li key={i} className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl text-sm text-slate-700 border border-slate-100">
                            <span className="bg-white w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm text-blue-600 font-bold text-xs">{i+1}</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6 border-t border-slate-100">
                      <h4 className="text-sm font-bold text-slate-800 mb-4">30-Day Learning Path</h4>
                      <RoadmapCard roadmap={result.roadmap} />
                    </div>
                  </div>
                </div>

                {/* Mini Projects */}
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <i className="fas fa-code text-indigo-500"></i> Recommended Projects
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {result.miniProjects.map((project, i) => (
                      <div key={i} className="p-5 rounded-2xl border border-slate-100 bg-slate-50 hover:border-indigo-200 transition group">
                        <h4 className="font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition">{project.title}</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-20 border-t border-slate-200 py-10 text-center">
        <p className="text-slate-400 text-sm">
          &copy; 2024 CareerWise AI. Powered by Gemini 3.0.
        </p>
      </footer>
    </div>
  );
};

export default App;
