
import React, { useState, useMemo } from 'react';
import { 
  Heart, 
  BarChart2, 
  MessageSquare, 
  Plus, 
  Sparkles, 
  ChevronRight,
  TrendingUp,
  Users,
  AlertCircle,
  Loader2,
  CheckCircle2,
  Info
} from 'lucide-react';
import { SurveyEntry, ActionPlan, MoodValue } from './types';
import { INITIAL_DATA, MOOD_EMOJIS, MOOD_LABELS, MOOD_COLORS } from './constants';
import MoodChart from './components/MoodChart';
import { generateActionPlan } from './services/geminiService';

const App: React.FC = () => {
  const [entries, setEntries] = useState<SurveyEntry[]>(INITIAL_DATA);
  const [activeTab, setActiveTab] = useState<'submit' | 'dashboard'>('submit');
  const [mood, setMood] = useState<MoodValue>(3);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [actionPlan, setActionPlan] = useState<ActionPlan | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const stats = useMemo(() => {
    const avg = entries.length > 0 
      ? entries.reduce((acc, curr) => acc + curr.mood, 0) / entries.length 
      : 0;
    return {
      averageMood: avg.toFixed(1),
      totalResponses: entries.length,
      latestMood: entries[0]?.mood || 3
    };
  }, [entries]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setIsSubmitting(true);
    
    // Simulate network delay for feel
    setTimeout(() => {
      const newEntry: SurveyEntry = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        mood,
        comment: comment.trim()
      };

      setEntries([newEntry, ...entries]);
      setComment('');
      setMood(3);
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 800);
  };

  const handleGenerateMagic = async () => {
    if (entries.length < 3) {
      alert("Please collect at least 3 feedback entries to generate a meaningful plan.");
      return;
    }
    
    setIsGenerating(true);
    try {
      const plan = await generateActionPlan(entries);
      setActionPlan(plan);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-lg mx-auto shadow-xl bg-white min-h-screen">
      {/* Header */}
      <header className="px-6 pt-10 pb-6 bg-pink-50 rounded-b-[40px] border-b border-pink-100">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-pink-500 rounded-xl">
            <Heart className="text-white h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-pink-900">CulturePulse</h1>
        </div>
        <p className="text-pink-700/80 text-sm">Empowering teams with anonymous feedback.</p>
      </header>

      {/* Navigation Tabs */}
      <nav className="flex px-6 -mt-6">
        <div className="flex bg-white/90 backdrop-blur shadow-sm rounded-2xl p-1.5 w-full border border-slate-100">
          <button 
            onClick={() => setActiveTab('submit')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'submit' 
                ? 'bg-pink-500 text-white shadow-md shadow-pink-200' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <Plus size={18} /> Share
          </button>
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'dashboard' 
                ? 'bg-pink-500 text-white shadow-md shadow-pink-200' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <BarChart2 size={18} /> Insights
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 px-6 pt-8 pb-24 overflow-y-auto">
        {activeTab === 'submit' ? (
          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                How are you today?
              </h2>
              <p className="text-slate-500 text-sm mb-6">Your identity remains 100% anonymous.</p>
              
              <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    onClick={() => setMood(num as MoodValue)}
                    className={`flex flex-col items-center gap-1 group transition-all transform active:scale-95 ${
                      mood === num ? 'scale-110' : 'opacity-40 grayscale'
                    }`}
                  >
                    <span className="text-3xl mb-1">{MOOD_EMOJIS[num]}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${
                      mood === num ? 'text-slate-800' : 'text-slate-400'
                    }`}>
                      {MOOD_LABELS[num]}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                  What's on your mind?
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us about your experience, suggestions, or concerns..."
                  className="w-full h-40 p-4 bg-white border border-slate-200 rounded-3xl focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 outline-none transition-all resize-none text-slate-700 placeholder:text-slate-400"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !comment.trim()}
                className={`w-full py-4 rounded-3xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all transform active:scale-[0.98] ${
                  isSubmitting || !comment.trim()
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-pink-500 text-white shadow-pink-200 hover:bg-pink-600'
                }`}
              >
                {isSubmitting ? <Loader2 className="animate-spin" /> : <MessageSquare size={18} />}
                {isSubmitting ? 'Sending...' : 'Submit Anonymously'}
              </button>
            </form>

            {showSuccess && (
              <div className="bg-pink-50 border border-pink-100 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
                <CheckCircle2 className="text-pink-500" />
                <p className="text-pink-800 text-sm font-medium">Feedback sent. Thank you for sharing!</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <header className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">Team Morale</h2>
              <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm text-xs font-semibold text-slate-600">
                <Users size={14} className="text-pink-500" />
                {stats.totalResponses} responses
              </div>
            </header>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={16} className="text-pink-500" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-tight">Average Mood</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-800">{stats.averageMood}</span>
                  <span className="text-sm text-slate-400">/ 5.0</span>
                </div>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Heart size={16} className="text-pink-500" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-tight">Recent Pulse</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{MOOD_EMOJIS[stats.latestMood as MoodValue]}</span>
                  <span className="text-sm font-bold text-slate-700">{MOOD_LABELS[stats.latestMood as MoodValue]}</span>
                </div>
              </div>
            </div>

            {/* Chart Area */}
            <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">Mood Distribution</h3>
              <MoodChart entries={entries} />
            </div>

            {/* Magic Action Plan Button */}
            <section className="relative overflow-hidden bg-indigo-600 p-6 rounded-[32px] text-white shadow-xl shadow-indigo-100">
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-1 flex items-center gap-2">
                  <Sparkles size={20} className="text-indigo-200" />
                  AI Strategy Engine
                </h3>
                <p className="text-indigo-100/80 text-xs mb-6">
                  Transform raw feedback into an actionable 3-point strategy for management.
                </p>
                
                <button
                  onClick={handleGenerateMagic}
                  disabled={isGenerating}
                  className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all transform active:scale-95 ${
                    isGenerating 
                      ? 'bg-indigo-400 cursor-not-allowed' 
                      : 'bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg'
                  }`}
                >
                  {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                  {isGenerating ? 'Generating Strategy...' : 'Generate Action Plan'}
                </button>
              </div>
              {/* Decorative blobs */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-500 rounded-full blur-3xl opacity-30"></div>
            </section>

            {/* AI Action Plan Results */}
            {actionPlan && (
              <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-md animate-in fade-in slide-in-from-top-4">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="text-pink-500" size={20} />
                  3-Point Action Plan
                </h3>
                <div className="space-y-4">
                  {actionPlan.points.map((point, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center text-pink-600 font-bold text-sm">
                        {i + 1}
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed pt-1">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Feedback Feed */}
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 px-1">Raw Feedback Feed</h3>
              {entries.slice(0, 5).map((entry) => (
                <div key={entry.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{MOOD_EMOJIS[entry.mood]}</span>
                      <span className="text-xs font-bold text-slate-400">
                        {new Date(entry.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <div 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: MOOD_COLORS[entry.mood] }}
                    />
                  </div>
                  <p className="text-slate-700 text-sm italic">"{entry.comment}"</p>
                </div>
              ))}
              {entries.length > 5 && (
                <button className="w-full py-3 text-slate-400 text-sm font-semibold hover:text-pink-500 transition-colors">
                  View all entries
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Floating Info (Optional) */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto pointer-events-none p-6">
        <div className="bg-white/80 backdrop-blur-md border border-slate-100/50 p-3 rounded-full shadow-2xl flex items-center justify-center gap-2 pointer-events-auto">
          <div className="flex -space-x-2">
            {[1,2,3].map(i => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                <img src={`https://picsum.photos/100/100?random=${i}`} alt="user" />
              </div>
            ))}
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">
            Stay Connected
          </span>
          <Info size={14} className="text-slate-300" />
        </div>
      </footer>
    </div>
  );
};

export default App;
