import React, { useState } from 'react';
import { Sparkles, Copy, RefreshCw, CheckCircle2, AlertTriangle } from 'lucide-react';
import Header from './components/Header';
import CorrectionCard from './components/CorrectionCard';
import TextEditor from './components/TextEditor';
import { checkDhivehiSpelling } from './services/geminiService';
import { AppState, SpellCheckResult } from './types';

const PLACEHOLDER_TEXT = "މިއީ ދިވެހި ބަހުން ލިޔެފައިވާ ޖުމްލައެކެވެ.";

export default function App() {
  const [inputText, setInputText] = useState('');
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<SpellCheckResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCheck = async () => {
    if (!inputText.trim()) return;

    setAppState(AppState.LOADING);
    setErrorMsg(null);
    setResult(null);

    try {
      const data = await checkDhivehiSpelling(inputText);
      setResult(data);
      setAppState(AppState.SUCCESS);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to check spelling. Please try again or check your connection.");
      setAppState(AppState.ERROR);
    }
  };

  const copyToClipboard = () => {
    if (result?.correctedText) {
      navigator.clipboard.writeText(result.correctedText);
      // Optional: Show toast
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-grow max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro Section */}
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Check your Dhivehi text
          </h2>
          <p className="text-slate-600 max-w-2xl">
            Paste your text below to correct spelling mistakes, grammar errors, and improve clarity using advanced AI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          
          {/* Input Column */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-end px-1">
              <span className="text-sm font-semibold text-slate-700">Editor</span>
            </div>
            
            <TextEditor 
              value={inputText}
              onChange={setInputText}
              placeholder={PLACEHOLDER_TEXT}
              disabled={appState === AppState.LOADING}
            />

            <button
              onClick={handleCheck}
              disabled={appState === AppState.LOADING || !inputText.trim()}
              className={`w-full py-3.5 px-4 rounded-xl flex items-center justify-center font-medium transition-all transform duration-200 ${
                appState === AppState.LOADING || !inputText.trim()
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-teal-600 hover:bg-teal-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]'
              }`}
            >
              {appState === AppState.LOADING ? (
                <>
                  <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Check Spelling
                </>
              )}
            </button>
          </div>

          {/* Results Column */}
          <div className="flex flex-col gap-4 h-full">
            {appState === AppState.IDLE && (
              <div className="h-[500px] border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-slate-400 p-8 text-center bg-slate-50/50">
                <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                  <Sparkles className="w-8 h-8 text-teal-200" />
                </div>
                <h3 className="text-lg font-medium text-slate-600 mb-1">Ready to optimize</h3>
                <p className="text-sm">Enter your Dhivehi text on the left and hit check to see improvements.</p>
              </div>
            )}

            {appState === AppState.ERROR && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 flex flex-col items-center justify-center text-center h-[200px]">
                <AlertTriangle className="w-10 h-10 text-red-500 mb-3" />
                <h3 className="font-semibold text-red-900 mb-1">Something went wrong</h3>
                <p className="text-sm text-red-700">{errorMsg}</p>
              </div>
            )}

            {appState === AppState.SUCCESS && result && (
              <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Corrected Text Output */}
                <div className="bg-white rounded-xl shadow-sm border border-teal-100 overflow-hidden ring-4 ring-teal-50/50">
                  <div className="bg-teal-50 px-4 py-3 border-b border-teal-100 flex justify-between items-center">
                    <span className="text-sm font-semibold text-teal-800 flex items-center">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Corrected Version
                    </span>
                    <button 
                      onClick={copyToClipboard}
                      className="text-teal-700 hover:text-teal-900 text-xs flex items-center transition-colors bg-white px-2 py-1 rounded border border-teal-200 hover:border-teal-300"
                    >
                      <Copy className="w-3 h-3 mr-1" /> Copy
                    </button>
                  </div>
                  <div dir="rtl" className="p-6 min-h-[160px] font-thaana text-2xl leading-loose text-slate-800 whitespace-pre-wrap">
                    {result.correctedText}
                  </div>
                </div>

                {/* Analysis Breakdown */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
                  <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wider text-xs px-1">
                    Analysis & Improvements ({result.corrections.length})
                  </h3>
                  
                  {result.corrections.length === 0 ? (
                    <div className="text-center py-8 text-slate-500">
                      <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-2 opacity-50" />
                      <p>Great job! No errors were found.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {result.corrections.map((correction, idx) => (
                        <CorrectionCard key={idx} correction={correction} />
                      ))}
                    </div>
                  )}

                  {result.suggestions && result.suggestions.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-slate-200">
                      <h4 className="text-xs font-semibold text-slate-500 uppercase mb-3">General Suggestions</h4>
                      <ul className="space-y-2">
                        {result.suggestions.map((sug, i) => (
                          <li key={i} className="text-sm text-slate-600 bg-white p-3 rounded border border-slate-200 flex items-start">
                            <span className="text-teal-500 mr-2">•</span> {sug}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-auto">
        <div className="max-w-5xl mx-auto px-4 text-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Bas Checker. Built with Gemini 3.</p>
        </div>
      </footer>
    </div>
  );
}