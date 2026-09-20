import React, { useState, useEffect } from 'react';
import { 
  X, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Sparkles, 
  Lightbulb, 
  HelpCircle, 
  Bot,
  Send,
  Award
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { MockQuestion } from '../../types';

export const QuickMockModal: React.FC = () => {
  const { isMockModalOpen, setIsMockModalOpen, activeMockQuestion, setActiveMockQuestion, mockQuestions } = useCareer();
  
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [userAnswer, setUserAnswer] = useState('');
  const [isEvaluated, setIsEvaluated] = useState(false);
  const [showKeyPoints, setShowKeyPoints] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isRunning && isMockModalOpen) {
      interval = setInterval(() => {
        setTimerSeconds(s => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, isMockModalOpen]);

  if (!isMockModalOpen || !activeMockQuestion) return null;

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNextRandomQuestion = () => {
    const others = mockQuestions.filter(q => q.id !== activeMockQuestion.id);
    const nextQ = others[Math.floor(Math.random() * others.length)] || mockQuestions[0];
    setActiveMockQuestion(nextQ);
    setTimerSeconds(0);
    setUserAnswer('');
    setIsEvaluated(false);
    setShowKeyPoints(false);
    setIsRunning(true);
  };

  const handleEvaluate = () => {
    setIsRunning(false);
    setIsEvaluated(true);
  };

  return (
    <div id="mock-interview-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-100 text-base">CareerAI Live Mock Simulator</h3>
                <span className="rounded-full bg-indigo-950 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-400 border border-indigo-800">
                  {activeMockQuestion.category}
                </span>
              </div>
              <p className="text-xs text-slate-400">Answer out loud or type below to measure structured clarity</p>
            </div>
          </div>

          <button
            id="close-mock-modal-btn"
            onClick={() => setIsMockModalOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Question Body */}
        <div className="mt-5 rounded-xl border border-indigo-500/20 bg-indigo-950/20 p-4">
          <div className="flex items-center justify-between text-xs text-indigo-300 font-medium mb-1">
            <span>Interviewer Prompt</span>
            <div className="flex items-center gap-2 font-mono text-emerald-400 bg-slate-900/80 px-2.5 py-0.5 rounded-full border border-slate-800">
              <span>⏱ {formatTime(timerSeconds)}</span>
              <button 
                onClick={() => setIsRunning(!isRunning)} 
                className="hover:text-white"
                title={isRunning ? 'Pause Timer' : 'Resume Timer'}
              >
                {isRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              </button>
              <button 
                onClick={() => setTimerSeconds(0)} 
                className="hover:text-white"
                title="Reset Timer"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>
          </div>
          <p className="text-sm font-semibold text-slate-100 mt-2 leading-relaxed">
            "{activeMockQuestion.question}"
          </p>
        </div>

        {/* Answer input */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
            <span>Your Response / Structured Outline:</span>
            <button
              onClick={() => setShowKeyPoints(!showKeyPoints)}
              className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {showKeyPoints ? 'Hide Interviewer Rubric' : 'Peek Key Rubric Criteria'}
            </button>
          </div>
          <textarea
            id="mock-answer-textarea"
            rows={4}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Structure your answer (e.g. 1. Clarify constraints, 2. Naive approach & trade-offs, 3. Optimal algorithmic solution with O(V+E) complexity...)"
            className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {/* Peek Criteria / Rubric */}
        {showKeyPoints && (
          <div className="mt-3 rounded-xl border border-amber-500/20 bg-amber-950/20 p-3 text-xs text-amber-200">
            <p className="font-semibold mb-1 flex items-center gap-1.5 text-amber-300">
              <Award className="h-3.5 w-3.5" /> Interviewer Expectation Checklist:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-300 text-[11px]">
              {activeMockQuestion.expectedKeyPoints.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>
        )}

        {/* AI Evaluation View */}
        {isEvaluated && (
          <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                <Sparkles className="h-4 w-4" />
                <span>AI Hiring Committee Benchmark Answer</span>
              </div>
              <span className="text-[11px] font-mono text-emerald-300 bg-emerald-900/50 px-2 py-0.5 rounded">
                Tier-1 Standard
              </span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed italic bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
              {activeMockQuestion.sampleStrongAnswer}
            </p>
          </div>
        )}

        {/* Modal Actions */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
          <button
            id="next-mock-q-btn"
            onClick={handleNextRandomQuestion}
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            Next Question
          </button>

          <div className="flex items-center gap-2">
            {!isEvaluated ? (
              <button
                id="submit-mock-answer-btn"
                onClick={handleEvaluate}
                className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Evaluate Response
              </button>
            ) : (
              <button
                onClick={() => setIsMockModalOpen(false)}
                className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
              >
                Done & Close
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
