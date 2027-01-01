/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * KAUSHAL SETU — ADAPTIVE QUIZ ENGINE (PHASE 5B)
 * Dynamically adapts question difficulty and grades answers authoritatively on the server.
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  PublicQuestionItem,
  QuestionDifficulty,
  AssessmentLengthMode,
  GradeAnswerResult,
} from '../../data/assessmentTypes';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Code,
  Layers,
  Check,
  Loader2,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useViewMode } from '../../context/ViewModeContext';
import { AssessmentProgressBar } from './AssessmentProgressBar';
import { GOneQuestionHint } from './GOneQuestionHint';

interface AdaptiveQuizEngineProps {
  questions: PublicQuestionItem[];
  skillId: string;
  skillName: string;
  category?: string;
  lengthMode: AssessmentLengthMode;
  onGradeAnswer: (payload: {
    skillId: string;
    questionId: string;
    selectedAnswer: unknown;
    skillName?: string;
    category?: string;
  }) => Promise<GradeAnswerResult>;
  onComplete: (answers: {
    [questionId: string]: {
      selectedAnswer: any;
      isCorrect: boolean;
      timeSpentSeconds: number;
      questionRef: PublicQuestionItem;
    };
  }) => void;
  onCancel?: () => void;
}

export function AdaptiveQuizEngine({
  questions,
  skillId,
  skillName,
  category,
  lengthMode,
  onGradeAnswer,
  onComplete,
  onCancel,
}: AdaptiveQuizEngineProps) {
  const { isMinimal } = useViewMode();

  const targetQuestionCount = useMemo(() => {
    if (lengthMode === 'quick') return Math.min(5, questions.length);
    if (lengthMode === 'deep') return Math.min(15, questions.length);
    return Math.min(8, questions.length);
  }, [lengthMode, questions.length]);

  const questionsByDifficulty = useMemo(() => {
    const groups: { [key in QuestionDifficulty]: PublicQuestionItem[] } = {
      Foundation: [],
      Developing: [],
      Intermediate: [],
      Strong: [],
      Advanced: [],
    };
    questions.forEach((q) => {
      const diff = q.difficulty || 'Developing';
      if (groups[diff]) {
        groups[diff].push(q);
      } else {
        groups.Developing.push(q);
      }
    });
    return groups;
  }, [questions]);

  const [currentDifficulty, setCurrentDifficulty] = useState<QuestionDifficulty>('Developing');
  const [answeredQuestionIds, setAnsweredQuestionIds] = useState<string[]>([]);
  const [answersState, setAnswersState] = useState<{
    [questionId: string]: {
      selectedAnswer: any;
      isCorrect: boolean;
      timeSpentSeconds: number;
      questionRef: PublicQuestionItem;
    };
  }>({});

  const [currentQuestion, setCurrentQuestion] = useState<PublicQuestionItem | null>(null);
  const [currentSelectedAnswer, setCurrentSelectedAnswer] = useState<any>(null);
  const [multiSelectAnswers, setMultiSelectAnswers] = useState<string[]>([]);
  const [orderingAnswers, setOrderingAnswers] = useState<number[]>([]);
  const [shortAnswerText, setShortAnswerText] = useState('');
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [isCheckingAnswer, setIsCheckingAnswer] = useState(false);
  const [gradeResult, setGradeResult] = useState<GradeAnswerResult | null>(null);
  const [gradeError, setGradeError] = useState<string | null>(null);
  const [questionTimer, setQuestionTimer] = useState(0);
  const [showWhy, setShowWhy] = useState(false);

  const difficultyLadder: QuestionDifficulty[] = [
    'Foundation',
    'Developing',
    'Intermediate',
    'Strong',
    'Advanced',
  ];

  const selectNextQuestion = (
    nextDifficulty: QuestionDifficulty,
    usedIds: string[]
  ): PublicQuestionItem | null => {
    let candidates = (questionsByDifficulty[nextDifficulty] || []).filter(
      (q) => !usedIds.includes(q.id)
    );
    if (candidates.length > 0) {
      return candidates[Math.floor(Math.random() * candidates.length)];
    }

    const currentIdx = difficultyLadder.indexOf(nextDifficulty);
    for (let offset = 1; offset < difficultyLadder.length; offset++) {
      const upIdx = currentIdx + offset;
      if (upIdx < difficultyLadder.length) {
        candidates = (questionsByDifficulty[difficultyLadder[upIdx]] || []).filter(
          (q) => !usedIds.includes(q.id)
        );
        if (candidates.length > 0) return candidates[0];
      }
      const downIdx = currentIdx - offset;
      if (downIdx >= 0) {
        candidates = (questionsByDifficulty[difficultyLadder[downIdx]] || []).filter(
          (q) => !usedIds.includes(q.id)
        );
        if (candidates.length > 0) return candidates[0];
      }
    }

    const remaining = questions.filter((q) => !usedIds.includes(q.id));
    return remaining.length > 0 ? remaining[0] : null;
  };

  useEffect(() => {
    const firstQ = selectNextQuestion('Developing', []);
    if (firstQ) {
      setCurrentQuestion(firstQ);
      setCurrentSelectedAnswer(null);
      setMultiSelectAnswers([]);
      setShortAnswerText('');
      setIsAnswerSubmitted(false);
      setIsCheckingAnswer(false);
      setGradeResult(null);
      setGradeError(null);
      setQuestionTimer(0);
      setAnsweredQuestionIds([]);
      setAnswersState({});
      if (firstQ.type === 'ordering' && firstQ.options) {
        setOrderingAnswers(firstQ.options.map((_, i) => i));
      }
    }
  }, [questions, lengthMode]);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuestionTimer((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [currentQuestion?.id]);

  const handleCheckAnswer = async () => {
    if (!currentQuestion || isCheckingAnswer) return;

    let finalAnswer: unknown = currentSelectedAnswer;
    if (currentQuestion.type === 'multi_select') {
      finalAnswer = multiSelectAnswers;
    } else if (currentQuestion.type === 'ordering') {
      finalAnswer = orderingAnswers;
    } else if (currentQuestion.type === 'short_answer') {
      finalAnswer = shortAnswerText;
    }

    setIsCheckingAnswer(true);
    setGradeError(null);
    try {
      const result = await onGradeAnswer({
        skillId,
        questionId: currentQuestion.id,
        selectedAnswer: finalAnswer,
        skillName,
        category,
      });

      const updatedAnswers = {
        ...answersState,
        [currentQuestion.id]: {
          selectedAnswer: finalAnswer,
          isCorrect: result.isCorrect,
          timeSpentSeconds: questionTimer,
          questionRef: currentQuestion,
        },
      };

      setGradeResult(result);
      setAnswersState(updatedAnswers);
      setIsAnswerSubmitted(true);
    } catch (err) {
      setGradeError(
        err instanceof Error
          ? err.message
          : 'Unable to check your answer right now. Please try again.'
      );
    } finally {
      setIsCheckingAnswer(false);
    }
  };

  const handleNextQuestion = () => {
    if (!currentQuestion) return;

    const newUsedIds = [...answeredQuestionIds, currentQuestion.id];
    setAnsweredQuestionIds(newUsedIds);

    if (newUsedIds.length >= targetQuestionCount) {
      onComplete(answersState);
      return;
    }

    const lastAnswerCorrect = answersState[currentQuestion.id]?.isCorrect;
    const currentDiffIdx = difficultyLadder.indexOf(currentDifficulty);
    let nextDiff = currentDifficulty;

    if (lastAnswerCorrect) {
      if (currentDiffIdx < difficultyLadder.length - 1) {
        nextDiff = difficultyLadder[currentDiffIdx + 1];
      }
    } else if (currentDiffIdx > 0) {
      nextDiff = difficultyLadder[currentDiffIdx - 1];
    }

    setCurrentDifficulty(nextDiff);
    const nextQ = selectNextQuestion(nextDiff, newUsedIds);

    if (!nextQ) {
      onComplete(answersState);
      return;
    }

    setCurrentQuestion(nextQ);
    setCurrentSelectedAnswer(null);
    setMultiSelectAnswers([]);
    setShortAnswerText('');
    setIsAnswerSubmitted(false);
    setGradeResult(null);
    setGradeError(null);
    setQuestionTimer(0);

    if (nextQ.type === 'ordering' && nextQ.options) {
      setOrderingAnswers(nextQ.options.map((_, i) => i));
    }
  };

  const moveOrderingItem = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= orderingAnswers.length) return;
    const updated = [...orderingAnswers];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    setOrderingAnswers(updated);
  };

  if (!currentQuestion) {
    return (
      <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
        <Sparkles className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3 animate-pulse" />
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">
          Preparing Assessment Engine...
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Calibrating adaptive difficulty for {skillName}...
        </p>
      </div>
    );
  }

  const currentStep = answeredQuestionIds.length + 1;
  const revealedCorrectAnswer = isAnswerSubmitted ? gradeResult?.correctAnswer : undefined;

  return (
    <div className="space-y-4">
      <AssessmentProgressBar
        currentStep={currentStep}
        totalSteps={targetQuestionCount}
        skillName={skillName}
        category={category}
        difficulty={currentQuestion.difficulty}
        timeSpentSeconds={questionTimer}
        lengthMode={lengthMode}
        stage="quiz"
        hasPracticalTask={true}
        onExit={onCancel}
      />

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {!isMinimal && currentQuestion.competency ? (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium self-start">
                <Layers className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span>Competency: {currentQuestion.competency}</span>
              </div>
            ) : (
              <div />
            )}

            <div className="self-start sm:self-auto">
              <GOneQuestionHint
                question={currentQuestion}
                skillName={skillName}
                category={category}
                isAnswerSubmitted={isAnswerSubmitted}
              />
            </div>
          </div>

          {currentQuestion.scenarioContext && (
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200 text-sm leading-relaxed">
              <div className="font-semibold mb-1 flex items-center gap-1.5 text-xs text-amber-800 dark:text-amber-300 uppercase tracking-wider">
                <AlertCircle className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" /> Realistic Scenario Context
              </div>
              {currentQuestion.scenarioContext}
            </div>
          )}

          {currentQuestion.codeSnippet && (
            <div className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 pb-2 mb-2 border-b border-slate-800">
                <span className="flex items-center gap-1">
                  <Code className="w-3.5 h-3.5" /> Code Reference
                </span>
              </div>
              <pre>{currentQuestion.codeSnippet}</pre>
            </div>
          )}

          <div className="space-y-2">
            <h3 className="text-base md:text-lg font-heading font-bold text-slate-900 dark:text-white leading-snug">
              {currentQuestion.question}
            </h3>

            <div className="pt-0.5">
              <button
                type="button"
                onClick={() => setShowWhy(!showWhy)}
                className="text-xs text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 inline-flex items-center gap-1.5 transition-colors"
              >
                <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                <span>Why are we asking this?</span>
              </button>
              {showWhy && (
                <div className="mt-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 leading-relaxed animate-in fade-in duration-200">
                  This question evaluates practical comprehension in{' '}
                  <strong>{currentQuestion.competency || skillName}</strong> to benchmark capability
                  against industry vocational standards and verify genuine project readiness.
                </div>
              )}
            </div>
          </div>

          {/* 1. Multiple Choice & Scenario */}
          {(currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'scenario') &&
            currentQuestion.options && (
              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = currentSelectedAnswer === option;
                  const isCorrectOpt = isAnswerSubmitted && option === revealedCorrectAnswer;
                  const isWrongOpt =
                    isAnswerSubmitted && isSelected && option !== revealedCorrectAnswer;

                  return (
                    <button
                      key={idx}
                      disabled={isAnswerSubmitted || isCheckingAnswer}
                      onClick={() => setCurrentSelectedAnswer(option)}
                      className={cn(
                        'w-full text-left p-4 rounded-xl border text-sm font-medium transition-all flex items-start justify-between gap-3',
                        isSelected &&
                          !isAnswerSubmitted &&
                          'border-blue-600 bg-blue-50/60 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 shadow-xs ring-1 ring-blue-600',
                        !isSelected &&
                          !isAnswerSubmitted &&
                          'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200',
                        isCorrectOpt &&
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500',
                        isWrongOpt &&
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 ring-1 ring-rose-500'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={cn(
                            'w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold shrink-0 mt-0.5',
                            isSelected
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300',
                            isCorrectOpt && 'bg-emerald-600 text-white',
                            isWrongOpt && 'bg-rose-600 text-white'
                          )}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="leading-relaxed">{option}</span>
                      </div>

                      {isAnswerSubmitted && isCorrectOpt && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      )}
                      {isAnswerSubmitted && isWrongOpt && (
                        <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

          {/* 2. True / False */}
          {currentQuestion.type === 'true_false' && (
            <div className="grid grid-cols-2 gap-4">
              {['True', 'False'].map((val) => {
                const isSelected = currentSelectedAnswer === val;
                const isCorrectOpt =
                  isAnswerSubmitted &&
                  String(revealedCorrectAnswer).toLowerCase() === val.toLowerCase();
                const isWrongOpt = isAnswerSubmitted && isSelected && !isCorrectOpt;

                return (
                  <button
                    key={val}
                    disabled={isAnswerSubmitted || isCheckingAnswer}
                    onClick={() => setCurrentSelectedAnswer(val)}
                    className={cn(
                      'p-5 rounded-xl border text-center font-bold text-base transition-all',
                      isSelected &&
                        !isAnswerSubmitted &&
                        'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 ring-1 ring-blue-600',
                      !isSelected &&
                        !isAnswerSubmitted &&
                        'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200',
                      isCorrectOpt &&
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500',
                      isWrongOpt &&
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 ring-1 ring-rose-500'
                    )}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          )}

          {/* 3. Multi-Select */}
          {currentQuestion.type === 'multi_select' && currentQuestion.options && (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Select all options that apply:
              </p>
              {currentQuestion.options.map((option, idx) => {
                const isChecked = multiSelectAnswers.includes(option);
                const isOptionCorrect =
                  isAnswerSubmitted &&
                  Array.isArray(revealedCorrectAnswer) &&
                  (revealedCorrectAnswer as unknown[]).includes(option);

                return (
                  <button
                    key={idx}
                    disabled={isAnswerSubmitted || isCheckingAnswer}
                    onClick={() => {
                      if (isChecked) {
                        setMultiSelectAnswers(multiSelectAnswers.filter((o) => o !== option));
                      } else {
                        setMultiSelectAnswers([...multiSelectAnswers, option]);
                      }
                    }}
                    className={cn(
                      'w-full text-left p-4 rounded-xl border text-sm font-medium transition-all flex items-center justify-between gap-3',
                      isChecked &&
                        !isAnswerSubmitted &&
                        'border-blue-600 bg-blue-50/50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 ring-1 ring-blue-600',
                      !isChecked &&
                        !isAnswerSubmitted &&
                        'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200',
                      isAnswerSubmitted &&
                        isOptionCorrect &&
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200',
                      isAnswerSubmitted &&
                        isChecked &&
                        !isOptionCorrect &&
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'w-5 h-5 rounded border flex items-center justify-center text-xs',
                          isChecked
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900',
                          isAnswerSubmitted && isOptionCorrect && 'bg-emerald-600 border-emerald-600 text-white'
                        )}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <span>{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* 4. Ordering Sequence */}
          {currentQuestion.type === 'ordering' && currentQuestion.options && (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Arrange into the correct sequential order (use arrows to reorder):
              </p>
              {orderingAnswers.map((optIndex, position) => (
                <div
                  key={optIndex}
                  className={cn(
                    'p-3.5 rounded-xl border flex items-center justify-between gap-3 bg-white dark:bg-slate-950/60 text-sm font-medium',
                    isAnswerSubmitted
                      ? 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50'
                      : 'border-slate-200 dark:border-slate-700 shadow-xs'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center justify-center">
                      {position + 1}
                    </span>
                    <span className="text-slate-800 dark:text-slate-100">
                      {currentQuestion.options![optIndex]}
                    </span>
                  </div>

                  {!isAnswerSubmitted && !isCheckingAnswer && (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => moveOrderingItem(position, position - 1)}
                        disabled={position === 0}
                        className="p-1 rounded text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                        title="Move Up"
                      >
                        ▲
                      </button>
                      <button
                        onClick={() => moveOrderingItem(position, position + 1)}
                        disabled={position === orderingAnswers.length - 1}
                        className="p-1 rounded text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                        title="Move Down"
                      >
                        ▼
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 5. Short Answer */}
          {currentQuestion.type === 'short_answer' && (
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Enter your concise technical answer:
              </label>
              <input
                type="text"
                disabled={isAnswerSubmitted || isCheckingAnswer}
                value={shortAnswerText}
                onChange={(e) => setShortAnswerText(e.target.value)}
                placeholder="Type your explanation or keyword..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm font-medium"
              />
            </div>
          )}

          {/* Grading Error Notice */}
          {gradeError && (
            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{gradeError}</span>
            </div>
          )}

          {/* Explanation Banner (Returned by server after submitting answer) */}
          {isAnswerSubmitted && gradeResult && (
            <div
              className={cn(
                'p-4 rounded-xl border text-sm leading-relaxed space-y-2 animate-fadeIn',
                gradeResult.isCorrect
                  ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100'
              )}
            >
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider">
                {gradeResult.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-800 dark:text-emerald-300">Correct Answer</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span className="text-slate-800 dark:text-slate-200">
                      Explanation & Concept Rule
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm font-medium">{gradeResult.explanation}</p>
            </div>
          )}

          {/* Action Controls */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
            {onCancel && (
              <button
                onClick={onCancel}
                className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Exit Assessment
              </button>
            )}

            <div className="ml-auto flex items-center gap-3">
              {!isAnswerSubmitted ? (
                <button
                  disabled={
                    isCheckingAnswer ||
                    ((currentQuestion.type === 'multiple_choice' ||
                      currentQuestion.type === 'scenario' ||
                      currentQuestion.type === 'true_false') &&
                      !currentSelectedAnswer) ||
                    (currentQuestion.type === 'multi_select' && multiSelectAnswers.length === 0) ||
                    (currentQuestion.type === 'short_answer' && shortAnswerText.trim().length === 0)
                  }
                  onClick={() => void handleCheckAnswer()}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm inline-flex items-center gap-2"
                >
                  {isCheckingAnswer && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{isCheckingAnswer ? 'Checking...' : 'Submit Answer'}</span>
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white font-semibold text-sm hover:bg-slate-800 dark:hover:bg-blue-700 transition-all flex items-center gap-2 shadow-sm"
                >
                  <span>
                    {currentStep >= targetQuestionCount
                      ? lengthMode === 'quick'
                        ? 'Complete Assessment'
                        : 'Proceed to Practical Task'
                      : 'Next Question'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
