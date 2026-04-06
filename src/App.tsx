/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Rocket, 
  LayoutDashboard, 
  Share2, 
  Video, 
  Calendar, 
  Target, 
  Send, 
  Loader2, 
  Copy, 
  Check,
  Sparkles,
  Megaphone,
  ArrowRight,
  ChevronRight,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { generateMarketingContent, MarketingInput } from './services/geminiService';

type Format = MarketingInput['format'];

interface SavedContent {
  id: string;
  input: MarketingInput;
  output: string;
  timestamp: number;
}

export default function App() {
  const [input, setInput] = useState<MarketingInput>({
    businessName: '',
    productService: '',
    targetAudience: '',
    tone: 'Professional & Persuasive',
    platform: 'Instagram',
    goal: 'Brand Awareness',
    additionalDetails: '',
    format: 'social_post'
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<SavedContent[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const content = await generateMarketingContent(input);
      setResult(content);
      const newEntry: SavedContent = {
        id: Date.now().toString(),
        input: { ...input },
        output: content,
        timestamp: Date.now()
      };
      setHistory(prev => [newEntry, ...prev].slice(0, 10));
    } catch (error) {
      console.error(error);
      setResult("### Error\nSomething went wrong while generating your content. Please check your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formats: { id: Format; label: string; icon: React.ReactNode }[] = [
    { id: 'social_post', label: 'Social Post', icon: <Share2 className="w-4 h-4" /> },
    { id: 'ad_copy', label: 'Ad Copy', icon: <Megaphone className="w-4 h-4" /> },
    { id: 'video_script', label: 'Video Script', icon: <Video className="w-4 h-4" /> },
    { id: 'content_calendar', label: 'Content Calendar', icon: <Calendar className="w-4 h-4" /> },
    { id: 'campaign_strategy', label: 'Campaign Strategy', icon: <Target className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-white border-r border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-10">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">AdVantage</h1>
        </div>

        <nav className="space-y-1 flex-1">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Marketing Tools</p>
          {formats.map((f) => (
            <button
              key={f.id}
              onClick={() => setInput({ ...input, format: f.id })}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                input.format === f.id 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {f.icon}
              {f.label}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => setShowHistory(!showHistory)}
          className="mt-auto flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all"
        >
          <History className="w-4 h-4" />
          Recent Activity
        </button>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <Rocket className="w-5 h-5 text-indigo-600" />
          <span className="font-bold text-slate-900">AdVantage</span>
        </div>
        <button onClick={() => setShowHistory(!showHistory)} className="p-2 text-slate-600">
          <History className="w-5 h-5" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* Header Section */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                <Sparkles className="w-3 h-3" />
                AI-Powered Marketing Engine
              </div>
              <h2 className="text-3xl font-bold text-slate-900">
                {formats.find(f => f.id === input.format)?.label} Generator
              </h2>
              <p className="text-slate-500 max-w-2xl">
                Create high-converting marketing content tailored to your brand, audience, and goals in seconds.
              </p>
            </div>

            {/* Mobile Tool Selector */}
            <div className="md:hidden flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {formats.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setInput({ ...input, format: f.id })}
                  className={`whitespace-nowrap flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    input.format === f.id 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {f.icon}
                  {f.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Form Section */}
              <div className="lg:col-span-5 space-y-6">
                <form onSubmit={handleGenerate} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Business Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Bloom & Co. Florals"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                        value={input.businessName}
                        onChange={(e) => setInput({...input, businessName: e.target.value})}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Product or Service</label>
                      <textarea 
                        required
                        rows={2}
                        placeholder="What are you selling? (e.g. Organic skincare for sensitive skin)"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm resize-none"
                        value={input.productService}
                        onChange={(e) => setInput({...input, productService: e.target.value})}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Platform</label>
                        <select 
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm bg-white"
                          value={input.platform}
                          onChange={(e) => setInput({...input, platform: e.target.value})}
                        >
                          <option>Instagram</option>
                          <option>Facebook</option>
                          <option>TikTok</option>
                          <option>LinkedIn</option>
                          <option>Twitter / X</option>
                          <option>Email</option>
                          <option>Website / Blog</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tone</label>
                        <select 
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm bg-white"
                          value={input.tone}
                          onChange={(e) => setInput({...input, tone: e.target.value})}
                        >
                          <option>Professional</option>
                          <option>Witty & Fun</option>
                          <option>Inspirational</option>
                          <option>Urgent / Salesy</option>
                          <option>Minimalist</option>
                          <option>Educational</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Target Audience</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Busy moms aged 25-40"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                        value={input.targetAudience}
                        onChange={(e) => setInput({...input, targetAudience: e.target.value})}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Campaign Goal</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Drive sales for Mother's Day"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                        value={input.goal}
                        onChange={(e) => setInput({...input, goal: e.target.value})}
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all group"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Generating Magic...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        Generate Content
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Output Section */}
              <div className="lg:col-span-7">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm min-h-[500px] flex flex-col relative overflow-hidden">
                  <div className="border-b border-slate-100 p-4 flex items-center justify-between bg-slate-50/50">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                      <LayoutDashboard className="w-4 h-4" />
                      Output Preview
                    </div>
                    {result && (
                      <button 
                        onClick={copyToClipboard}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-slate-200 hover:bg-slate-50 transition-all text-slate-600"
                      >
                        {copied ? (
                          <><Check className="w-3 h-3 text-green-500" /> Copied</>
                        ) : (
                          <><Copy className="w-3 h-3" /> Copy Text</>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                    <AnimatePresence mode="wait">
                      {loading ? (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="h-full flex flex-col items-center justify-center text-center space-y-4"
                        >
                          <div className="relative">
                            <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                            <Sparkles className="w-6 h-6 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">Crafting your content...</p>
                            <p className="text-sm text-slate-500">Applying marketing frameworks & psychology</p>
                          </div>
                        </motion.div>
                      ) : result ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="markdown-body"
                        >
                          <Markdown>{result}</Markdown>
                        </motion.div>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-slate-400">
                          <div className="bg-slate-50 p-6 rounded-full">
                            <Megaphone className="w-12 h-12" />
                          </div>
                          <div className="max-w-xs">
                            <p className="font-medium text-slate-600">No content generated yet</p>
                            <p className="text-sm">Fill out the form on the left to generate high-converting marketing materials.</p>
                          </div>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* History Sidebar/Drawer */}
      <AnimatePresence>
        {showHistory && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistory(false)}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl z-50 flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <History className="w-5 h-5 text-indigo-600" />
                  Recent Activity
                </h3>
                <button onClick={() => setShowHistory(false)} className="p-2 hover:bg-slate-100 rounded-lg transition-all">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {history.length === 0 ? (
                  <div className="text-center py-12 text-slate-400">
                    <History className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No recent activity yet.</p>
                  </div>
                ) : (
                  history.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setResult(item.output);
                        setInput(item.input);
                        setShowHistory(false);
                      }}
                      className="w-full text-left p-4 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                          {item.input.format.replace('_', ' ')}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="font-semibold text-slate-900 text-sm mb-1 line-clamp-1">{item.input.businessName}</p>
                      <p className="text-xs text-slate-500 line-clamp-2">{item.input.productService}</p>
                      <div className="mt-3 flex items-center text-indigo-600 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        View Content <ChevronRight className="w-3 h-3 ml-1" />
                      </div>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
