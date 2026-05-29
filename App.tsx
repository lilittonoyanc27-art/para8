import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  BookOpen, 
  Gamepad2, 
  Languages, 
  Sparkles, 
  AlertCircle,
  Volume2, 
  VolumeX, 
  Eye, 
  EyeOff, 
  Clock, 
  CalendarDays, 
  CloudSun,
  Search,
  Layers,
  CheckCircle2,
  Play, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  ArrowRight,
  Sun,
  Snowflake,
  CloudRain,
  Thermometer,
  Wind,
  Trophy,
  HelpCircle,
  MessageCircle,
  Compass,
  Smile,
  Zap
} from 'lucide-react';

import {
  dialogues,
  vocabulary,
  grammarTips,
  game1Questions,
  game2Pairs,
  game3Questions,
  game4Questions,
  game5Questions,
  game6Questions
} from './data';

import { 
  Dialogue, 
  DialogueLine, 
  VocabularyItem, 
  GrammarTip,
  MatchPair
} from './types';

// ==========================================
// TEXT-TO-SPEECH (TTS) UTILITIES
// ==========================================

export function speakSpanish(text: string, onEnd?: () => void): SpeechSynthesisUtterance | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn("Speech Synthesis not supported in this environment / browser.");
    if (onEnd) onEnd();
    return null;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  // Clean up any metadata or Spanish punctuation from speech text
  const cleanText = text
    .replace(/[¿?¡!]/g, '') // remove upsidedown question/exclamation
    .trim();

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'es-ES'; // Spanish (Spain)
  utterance.rate = 0.85;     // slower for beginner A1 learning

  const voices = window.speechSynthesis.getVoices();
  const spanishVoice = voices.find(voice => 
    voice.lang.startsWith('es-') || voice.lang.includes('es')
  );
  if (spanishVoice) {
    utterance.voice = spanishVoice;
  }

  if (onEnd) {
    utterance.onend = () => onEnd();
    utterance.onerror = () => onEnd();
  }

  window.speechSynthesis.speak(utterance);
  return utterance;
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

// ==========================================
// DIALOGUE VIEWER COMPONENT
// ==========================================

function DialogueViewer() {
  const [activeDialogueId, setActiveDialogueId] = useState<string>('d1');
  const [revealedLines, setRevealedLines] = useState<Record<string, boolean>>({});
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState<boolean>(false);

  const activeDialogue = dialogues.find(d => d.id === activeDialogueId) || dialogues[0];

  const handleToggleLine = (lineId: string) => {
    setRevealedLines(prev => ({
      ...prev,
      [lineId]: !prev[lineId]
    }));
  };

  const handleSpeak = (lineId: string, text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (speakingId === lineId) {
      stopSpeaking();
      setSpeakingId(null);
    } else {
      setSpeakingId(lineId);
      speakSpanish(text, () => {
        setSpeakingId(null);
      });
    }
  };

  const handleToggleShowAll = () => {
    const nextShowAll = !showAll;
    setShowAll(nextShowAll);
    const updated: Record<string, boolean> = {};
    if (nextShowAll) {
      activeDialogue.lines.forEach(line => {
        updated[line.id] = true;
      });
    }
    setRevealedLines(updated);
  };

  const handleDialogueChange = (id: string) => {
    setActiveDialogueId(id);
    stopSpeaking();
    setSpeakingId(null);
    setShowAll(false);
    setRevealedLines({});
  };

  const getSpeakerStyle = (speaker: string) => {
    switch (speaker) {
      case 'Ana':
        return {
          containerClass: "bg-rose-50 border-rose-100 flex-row",
          nameClass: "text-rose-600 bg-rose-100/80",
          bubbleClass: "bg-white border-rose-100 text-slate-800",
          accentColor: "rose"
        };
      case 'Lucía':
        return {
          containerClass: "bg-fuchsia-50 border-fuchsia-100 flex-row",
          nameClass: "text-fuchsia-600 bg-fuchsia-100/80",
          bubbleClass: "bg-white border-fuchsia-100 text-slate-800",
          accentColor: "fuchsia"
        };
      case 'Carlos':
      default:
        return {
          containerClass: "bg-cyan-50 border-cyan-100 flex-row-reverse",
          nameClass: "text-cyan-700 bg-cyan-100/80",
          bubbleClass: "bg-slate-50 border-cyan-100 text-slate-800",
          accentColor: "cyan"
        };
    }
  };

  return (
    <div className="flex flex-col space-y-6" id="dialogue-viewer-root">
      
      {/* Dialogue Selection Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dialogues.map((d) => {
          const isActive = d.id === activeDialogueId;
          return (
            <button
              key={d.id}
              onClick={() => handleDialogueChange(d.id)}
              className={`p-5 rounded-2xl text-left transition-all duration-300 relative overflow-hidden border ${
                isActive 
                  ? 'bg-indigo-600/10 border-indigo-600 shadow-md shadow-indigo-600/5' 
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
              }`}
              id={`tab-btn-${d.id}`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-xl ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-500'}`}>
                  {d.id === 'd1' ? <Clock className="w-6 h-6" /> : <CalendarDays className="w-6 h-6" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold text-lg leading-snug ${isActive ? 'text-indigo-950 font-bold' : 'text-slate-800'}`}>
                    {d.titleEs}
                  </h3>
                  <p className="text-sm font-medium text-slate-500 mt-1 line-clamp-1 font-sans">
                    {d.titleHy}
                  </p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-1">
                    {d.descriptionHy}
                  </p>
                </div>
              </div>
              {isActive && (
                <div className="absolute right-0 bottom-0 top-0 w-1.5 bg-indigo-600" />
              )}
            </button>
          )
        })}
      </div>

      {/* Main Dialogue Box */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 overflow-hidden relative shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-5 mb-5 border-b border-slate-200/60 gap-4">
          <div>
            <span className="inline-block bg-indigo-100 text-indigo-700 font-mono font-bold text-xs px-2.5 py-1 rounded-md mb-1">
              A1 Բանավոր Խոսք
            </span>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              {activeDialogue.titleEs}
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-0.5">
              {activeDialogue.titleHy}
            </p>
          </div>

          <button
            onClick={handleToggleShowAll}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-medium transition-all cursor-pointer"
            id="toggle-all-trans-btn"
          >
            {showAll ? (
              <>
                <EyeOff className="w-4 h-4 text-indigo-300" />
                <span>Թաքցնել թարգմանությունը</span>
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 text-indigo-300" />
                <span>Ցույց տալ թարգմանությունները</span>
              </>
            )}
          </button>
        </div>

        {/* Tip Box */}
        <div className="bg-gradient-to-r from-indigo-50 to-indigo-50/20 border border-indigo-100/60 rounded-2xl p-4 mb-6 text-sm text-indigo-900 flex items-start gap-3 shadow-inner">
          <span className="text-xl">💡</span>
          <p>
            <strong>Ինչպես սովորել:</strong> Կտտացրու՛ր ցանկացած նախադասության վրա՝ նրա հայերեն թարգմանությունը բացելու համար։ Սեղմի՛ր բարձրախոսի կոճակը՝ իսպաներեն ճիշտ արտասանությունը լսելու համար։
          </p>
        </div>

        {/* Chat / Line sequence representation */}
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {activeDialogue.lines.map((line) => {
            const styles = getSpeakerStyle(line.speaker);
            const isRevealed = showAll || !!revealedLines[line.id];
            const isSpeaking = speakingId === line.id;
            const isCarlos = line.speaker === 'Carlos';

            return (
              <div
                key={line.id}
                onClick={() => handleToggleLine(line.id)}
                className={`flex w-full items-start gap-3 p-3 rounded-2xl transition-all border duration-200 cursor-pointer ${
                  isRevealed ? 'bg-slate-100/60 shadow-sm' : 'hover:bg-slate-100/30'
                } ${isCarlos ? 'flex-row-reverse' : 'flex-row'}`}
                id={`line-card-${line.id}`}
              >
                {/* Speaker Tag / Avatar */}
                <div className={`flex-shrink-0 flex flex-col items-center ${isCarlos ? 'items-end' : 'items-start'}`}>
                  <div className={`px-3 py-1.5 rounded-xl font-bold text-xs uppercase tracking-wide shadow-sm ${styles.nameClass}`}>
                    {line.speaker}
                  </div>
                </div>

                {/* Bubble Container */}
                <div className="flex-grow max-w-[80%] flex flex-col space-y-2">
                  <div className={`p-4 rounded-2xl border ${styles.bubbleClass} shadow-sm relative`}>
                    
                    {/* Top row with Spanish Text & Play trigger */}
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed font-sans select-all">
                        {line.spanish}
                      </p>
                      
                      {/* Audio Speaker trigger button */}
                      <button
                        onClick={(e) => handleSpeak(line.id, line.spanish, e)}
                        className={`p-2 rounded-xl transition-all ${
                          isSpeaking 
                            ? 'bg-red-100 text-red-600 animate-pulse' 
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800'
                        }`}
                        title="Լսել արտասանությունը"
                        id={`audio-trigger-${line.id}`}
                      >
                        {isSpeaking ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Armenian Translation */}
                    {isRevealed ? (
                      <div className="mt-3 pt-3 border-t border-slate-100 text-slate-600 text-sm font-medium font-sans">
                        <span className="text-xs text-slate-400 block mb-0.5">Թարգմանություն՝</span>
                        {line.armenian}
                      </div>
                    ) : (
                      <div className="mt-2 text-xs text-slate-400 italic flex items-center gap-1 opacity-60">
                        <span>🕵️‍♂️ Կտտացրեք՝ թարգմանությունը տեսնելու համար</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// VOCABULARY VIEWER COMPONENT
// ==========================================

function VocabularyViewer() {
  const [activeTab, setActiveTab] = useState<'vocab' | 'grammar'>('vocab');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const categories = ['all', ...Array.from(new Set(vocabulary.map(v => v.category)))];

  const filteredVocab = vocabulary.filter(item => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = 
      item.spanish.toLowerCase().includes(query) ||
      item.armenian.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSpeak = (id: string, text: string) => {
    if (speakingId === id) {
      stopSpeaking();
      setSpeakingId(null);
    } else {
      setSpeakingId(id);
      speakSpanish(text, () => {
        setSpeakingId(null);
      });
    }
  };

  return (
    <div className="flex flex-col space-y-6" id="vocabulary-viewer-root">
      
      {/* Navigation Inside Theory Module */}
      <div className="flex border-b border-slate-200 bg-white rounded-xl p-1 shadow-sm border">
        <button
          onClick={() => { setActiveTab('vocab'); stopSpeaking(); }}
          className={`flex-1 py-3 text-center text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'vocab'
              ? 'bg-indigo-600 text-white font-bold shadow-sm'
              : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50/50'
          }`}
          id="tab-vocab-toggle"
        >
          <Layers className="w-4 h-4" />
          <span>Օգտակար բառախմբեր (Vocabulario)</span>
        </button>
        <button
          onClick={() => { setActiveTab('grammar'); stopSpeaking(); }}
          className={`flex-1 py-3 text-center text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'grammar'
              ? 'bg-indigo-600 text-white font-bold shadow-sm'
              : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50/50'
          }`}
          id="tab-grammar-toggle"
        >
          <BookOpen className="w-4 h-4" />
          <span>Քերականական Կանոններ (Gramática)</span>
        </button>
      </div>

      {activeTab === 'vocab' ? (
        <div className="space-y-6">
          {/* Categories & Search Header */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
            
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Որոնել բառ կամ արտահայտություն..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 rounded-xl text-sm transition-all text-slate-700"
              />
            </div>

            {/* Category Buttons Pills */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                  id={`cat-pill-${cat}`}
                >
                  {cat === 'all' ? 'Բոլորը' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Vocabulary Grid */}
          {filteredVocab.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredVocab.map((item) => {
                const isSpeaking = speakingId === item.id;
                return (
                  <div
                    key={item.id}
                    className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-indigo-500 hover:shadow-md hover:shadow-indigo-500/5 transition-all flex flex-col justify-between group relative overflow-hidden"
                    id={`vocab-item-${item.id}`}
                  >
                    <div>
                      {/* Label Category */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="bg-slate-100 text-slate-500 font-bold text-[10px] px-2 py-0.5 rounded-md uppercase tracking-wide">
                          {item.category}
                        </span>
                        
                        {/* Audio play button */}
                        <button
                          onClick={() => handleSpeak(item.id, item.spanish)}
                          className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                            isSpeaking 
                              ? 'bg-red-50 text-red-600 animate-pulse' 
                              : 'bg-slate-50 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600'
                          }`}
                          id={`speak-btn-${item.id}`}
                        >
                          {isSpeaking ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      {/* Spanish Bold Text */}
                      <p className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors font-sans select-all">
                        {item.spanish}
                      </p>

                      {/* Armenian Translation */}
                      <p className="text-sm font-medium text-slate-600 mt-1">
                        {item.armenian}
                      </p>
                    </div>

                    {/* Sentence Example if exists */}
                    {item.exampleEs && (
                      <div className="mt-3.5 pt-3.5 border-t border-slate-100 text-xs flex flex-col space-y-1">
                        <span className="text-slate-400 font-semibold block uppercase tracking-wider text-[9px]">Օրինակ՝</span>
                        <p className="font-medium text-slate-700 font-sans italic">{item.exampleEs}</p>
                        <p className="text-slate-500">{item.exampleHy}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border border-slate-200">
              <p className="text-slate-400 font-medium">Համապատասխան բառ չգտնվեց 🔍</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 transition-all cursor-pointer"
              >
                Մաքրել ֆիլտրերը
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Grammar Section */
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {grammarTips.map((tip, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col space-y-4"
                id={`grammar-block-${idx}`}
              >
                {/* Header title */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-base">{tip.title}</h3>
                    <p className="text-xs text-slate-400 font-sans font-medium">{tip.spanish}</p>
                  </div>
                </div>

                {/* Armenian Explanation paragraph */}
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-600 text-xs font-medium leading-relaxed whitespace-pre-wrap font-sans">
                  {tip.explanation}
                </div>

                {/* Embedded Interactive Examples */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3" />
                    Կիրառական Օրինակներ
                  </h4>
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {tip.examples.map((ex, exIdx) => {
                      const exSpeakerId = `ex-${idx}-${exIdx}`;
                      const isSpeaking = speakingId === exSpeakerId;
                      return (
                        <div
                          key={exIdx}
                          className="p-3 bg-white hover:bg-indigo-50/20 border border-slate-200 transition-all rounded-xl text-xs flex items-start gap-2.5 group"
                        >
                          <button
                            onClick={() => handleSpeak(exSpeakerId, ex.es)}
                            className={`p-1 rounded-md mt-0.5 transition-all flex-shrink-0 cursor-pointer ${
                              isSpeaking 
                                ? 'bg-red-50 text-red-500 animate-pulse' 
                                : 'bg-slate-100 text-slate-400 group-hover:text-indigo-600 group-hover:bg-indigo-100/50'
                            }`}
                            id={`grammar-ex-speak-${idx}-${exIdx}`}
                          >
                            {isSpeaking ? (
                              <VolumeX className="w-3 h-3" />
                            ) : (
                              <Volume2 className="w-3 h-3" />
                            )}
                          </button>
                          <div className="flex-grow min-w-0">
                            <p className="font-bold text-slate-800 font-sans break-words select-all">{ex.es}</p>
                            <p className="text-slate-500 mt-0.5">{ex.hy}</p>
                            {ex.note && (
                              <span className="inline-block bg-emerald-50 text-emerald-700 text-[9px] px-1.5 py-0.5 rounded-md font-bold mt-1 tracking-wide">
                                📌 {ex.note}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// QUIZ GAMES COMPONENT
// ==========================================

type GameId = 1 | 2 | 3 | 4 | 5 | 6;

const weatherIcons: Record<string, any> = {
  Sun: Sun,
  Snowflake: Snowflake,
  CloudRain: CloudRain,
  Thermometer: Thermometer,
  Wind: Wind
};

function QuizGames() {
  const [activeGame, setActiveGame] = useState<GameId>(1);
  const [gameScore, setGameScore] = useState<number>(0);
  const [currentLevel, setCurrentLevel] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  // --- Game 1 Specific State: Sentence Builder --
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [shuffledPool, setShuffledPool] = useState<string[]>([]);
  const [g1Checked, setG1Checked] = useState<boolean>(false);
  const [g1IsCorrect, setG1IsCorrect] = useState<boolean>(false);

  // --- Game 2 Specific State: Conversation Connector ---
  const [connectorMatches, setConnectorMatches] = useState<Record<string, boolean>>({});
  const [connectorSelectedEs, setConnectorSelectedEs] = useState<string | null>(null);
  const [connectorSelectedHy, setConnectorSelectedHy] = useState<string | null>(null);
  const [connectorShakeCount, setConnectorShakeCount] = useState<number>(0);

  useEffect(() => {
    stopSpeaking();
    setIsAudioPlaying(false);
    setHasAnswered(false);
    setSelectedOption(null);

    if (activeGame === 1) {
      const q = game1Questions[currentLevel];
      if (q) {
        setShuffledPool([...q.shuffledWords]);
        setSelectedWords([]);
        setG1Checked(false);
        setG1IsCorrect(false);
      }
    }
  }, [activeGame, currentLevel]);

  const playCurrentAudio = (text: string) => {
    setIsAudioPlaying(true);
    speakSpanish(text, () => {
      setIsAudioPlaying(false);
    });
  };

  const handleResetGame = () => {
    setGameScore(0);
    setCurrentLevel(0);
    setIsCompleted(false);
    setHasAnswered(false);
    setSelectedOption(null);
    stopSpeaking();
    setIsAudioPlaying(false);
    
    if (activeGame === 1) {
      const q = game1Questions[0];
      setShuffledPool([...q.shuffledWords]);
      setSelectedWords([]);
      setG1Checked(false);
    } else if (activeGame === 2) {
      setConnectorMatches({});
      setConnectorSelectedEs(null);
      setConnectorSelectedHy(null);
    }
  };

  const navigateToGame = (id: GameId) => {
    setActiveGame(id);
    setGameScore(0);
    setCurrentLevel(0);
    setIsCompleted(false);
    setConnectorMatches({});
    setConnectorSelectedEs(null);
    setConnectorSelectedHy(null);
  };

  // --- GAME 1 LOGIC: Sentence Builder ---
  const handleWordClick = (word: string, fromPool: boolean) => {
    if (g1Checked) return;
    if (fromPool) {
      setSelectedWords(prev => [...prev, word]);
      setShuffledPool(prev => prev.filter(w => w !== word));
    } else {
      setShuffledPool(prev => [...prev, word]);
      setSelectedWords(prev => prev.filter(w => w !== word));
    }
  };

  const handleCheckSentence = () => {
    const q = game1Questions[currentLevel];
    const userAns = selectedWords.join(' ').trim().toLowerCase().replace(/[¿?¡!.,]/g, '');
    const correctAns = q.correctSentence.trim().toLowerCase().replace(/[¿?¡!.,]/g, '');

    const isMatch = userAns === correctAns;
    setG1IsCorrect(isMatch);
    setG1Checked(true);
    setHasAnswered(true);

    if (isMatch) {
      setGameScore(prev => prev + 1);
    }
    speakSpanish(q.correctSentence);
  };

  const handleNextSentence = () => {
    if (currentLevel < game1Questions.length - 1) {
      setCurrentLevel(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  // --- GAME 2 LOGIC: Conversation Connector ---
  const handlePairSelection = (id: string, text: string, type: 'es' | 'hy') => {
    if (connectorMatches[id]) return;

    if (type === 'es') {
      if (connectorSelectedEs === id) {
        setConnectorSelectedEs(null);
      } else {
        setConnectorSelectedEs(id);
        speakSpanish(text);
        if (connectorSelectedHy) {
          evaluateMatch(id, connectorSelectedHy);
        }
      }
    } else {
      if (connectorSelectedHy === id) {
        setConnectorSelectedHy(null);
      } else {
        setConnectorSelectedHy(id);
        if (connectorSelectedEs) {
          evaluateMatch(connectorSelectedEs, id);
        }
      }
    }
  };

  const evaluateMatch = (esId: string, hyId: string) => {
    if (esId === hyId) {
      setConnectorMatches(prev => ({ ...prev, [esId]: true }));
      setGameScore(prev => prev + 1);
      setConnectorSelectedEs(null);
      setConnectorSelectedHy(null);

      const totalPairs = game2Pairs.length;
      const matchedCount = Object.keys(connectorMatches).length + 1;
      if (matchedCount === totalPairs) {
        setIsCompleted(true);
      }
    } else {
      setConnectorShakeCount(prev => prev + 1);
      setTimeout(() => {
        setConnectorSelectedEs(null);
        setConnectorSelectedHy(null);
      }, 600);
    }
  };

  // --- MULTIPLE CHOICE LOGIC (GAMES 3, 4, 5, 6) ---
  const handleSelectOption = (idx: number, correctIdx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    setHasAnswered(true);
    
    const isCorrect = idx === correctIdx;
    if (isCorrect) {
      setGameScore(prev => prev + 1);
    }

    if (activeGame === 3) {
      speakSpanish(game3Questions[currentLevel].audioText);
    } else if (activeGame === 4) {
      speakSpanish(game4Questions[currentLevel].audioText);
    } else if (activeGame === 5) {
      speakSpanish(game5Questions[currentLevel].weatherState);
    }
  };

  const handleNextLevel = (totalLevels: number) => {
    if (currentLevel < totalLevels - 1) {
      setCurrentLevel(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6" id="games-root-container">
      
      {/* Sidebar Game List */}
      <div className="w-full lg:w-1/4 flex flex-col space-y-3">
        <h3 className="font-bold text-sm text-slate-400 uppercase tracking-wider px-2">
          Խաղասրահ (6 Խաղեր)
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
          {[
            { id: 1, name: "1. Շարահյուսություն", desc: "Հավաքի՛ր նախադասություններ", icon: Compass },
            { id: 2, name: "2. Զրուցարան", desc: "Միացրո՛ւ զրույցները", icon: MessageCircle },
            { id: 3, name: "3. Ժամեր (Աուդիո)", desc: "Լսի՛ր և նշի՛ր ժամերը", icon: Clock },
            { id: 4, name: "4. Եղանակ (Աուդիո)", desc: "Լսի՛ր և նշի՛ր եղանակը", icon: Zap },
            { id: 5, name: "5. Եղանակի Մատչեր", desc: "Իրադրական եղանակ", icon: Sun },
            { id: 6, name: "6. Երկխոսության Շղթա", desc: "Լրացրո՛ւ դերախաղը", icon: Smile }
          ].map((game) => {
            const IconComponent = game.icon;
            const isSelected = activeGame === game.id;
            return (
              <button
                key={game.id}
                onClick={() => navigateToGame(game.id as GameId)}
                className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer flex items-center space-x-3 ${
                  isSelected 
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/15' 
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900'
                }`}
                id={`game-btn-${game.id}`}
              >
                <div className={`p-2 rounded-lg ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-50 text-slate-400'}`}>
                  <IconComponent className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-xs leading-none">{game.name}</p>
                  <p className={`text-[10px] mt-1 ${isSelected ? 'text-indigo-100' : 'text-slate-400'}`}>{game.desc}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Game Stage */}
      <div className="flex-1 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm min-h-[480px] flex flex-col justify-between">
        
        {/* Game is Finish/Completed Screen */}
        {isCompleted ? (
          <div className="flex-grow flex flex-col items-center justify-center text-center py-10 space-y-6" id="success-screen">
            <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-4xl shadow-sm animate-bounce">
              🏆
            </div>
            <div>
              <span className="bg-indigo-100 text-indigo-800 font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full">
                Ավարտվեց՛
              </span>
              <h2 className="text-2xl font-black text-slate-800 mt-2">Հրաշալի՜ աշխատանք</h2>
              <p className="text-slate-500 text-sm mt-1 font-sans">
                Դուք հաջողությամբ ավարտեցիք այս զարգացնող խաղը:
              </p>
            </div>

            {/* Scorecard */}
            <div className="bg-slate-50 border border-slate-200 px-8 py-4 rounded-2xl flex items-center space-x-6 shadow-inner">
              <div>
                <span className="text-xs text-slate-400 block font-bold uppercase tracking-wider">Ընդհանուր միավորներ</span>
                <span className="text-3xl font-black text-slate-800">
                  {gameScore}
                </span>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <span className="text-xs text-slate-400 block font-bold uppercase tracking-wider">Դասընթացի մակարդակ</span>
                <span className="text-base font-bold text-indigo-600 flex items-center gap-1">
                  A1 Beginner <CheckCircle className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Completion motivation tip */}
            <p className="text-xs text-slate-400 italic max-w-sm font-sans">
              «Շարունակե՛ք մարզել լսողությունն ու քերականությունը մյուս խաղերի միջոցով։»
            </p>

            {/* Restart Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={handleResetGame}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Կրկին խաղալ</span>
              </button>
              
              {activeGame < 6 && (
                <button
                  onClick={() => navigateToGame((activeGame + 1) as GameId)}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Հաջորդ խաղը</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* ACTIVE GAME SCREENS */
          <div className="flex-grow flex flex-col justify-between space-y-6">
            
            {/* Game Stage Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="bg-slate-100 text-slate-500 font-bold text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                  ԽԱՂ {activeGame}
                </span>
                <h3 className="text-lg font-bold text-slate-800">
                  {activeGame === 1 && "Նախադասության կազմում (Sentence Builder)"}
                  {activeGame === 2 && "Զրույցների միացում (Conversation Connector)"}
                  {activeGame === 3 && "Ժամեր (Լսողական խաղ)"}
                  {activeGame === 4 && "Երկխոսություն և Եղանակ (Լսողական խաղ)"}
                  {activeGame === 5 && "Եղանակ և Աստիճաններ"}
                  {activeGame === 6 && "Դերախաղ-երկխոսություն"}
                </h3>
              </div>

              {/* Score indicator */}
              <div className="flex items-center gap-4 text-xs">
                <div className="text-slate-500">
                  Միավորներ՝ <strong className="text-slate-800">{gameScore}</strong>
                </div>
                {activeGame !== 2 && (
                  <div className="bg-slate-50 border border-slate-200/60 px-2 py-1 rounded-md text-slate-500 font-mono">
                    {currentLevel + 1} / {
                      activeGame === 1 ? game1Questions.length :
                      activeGame === 3 ? game3Questions.length :
                      activeGame === 4 ? game4Questions.length :
                      activeGame === 5 ? game5Questions.length :
                      activeGame === 6 ? game6Questions.length : 5
                    }
                  </div>
                )}
              </div>
            </div>

            {/* GAME 1 CONTENT SPECIFIC */}
            {activeGame === 1 && (
              <div className="space-y-6 flex-grow py-4" id="game1-container">
                <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-xs text-slate-400 uppercase tracking-widest font-bold font-sans">Կազմեք այս նախադասությունը իսպաներեն`</span>
                  <p className="text-xl font-bold text-slate-800 mt-1 font-sans">
                    {game1Questions[currentLevel]?.armenianPrompt}
                  </p>
                </div>

                {/* Selected Words Area (Workspace) */}
                <div className="p-4 min-h-[70px] bg-indigo-50 border border-dashed border-indigo-300 rounded-2xl flex flex-wrap gap-2 items-center justify-center shadow-inner">
                  {selectedWords.length === 0 ? (
                    <span className="text-xs text-slate-400 font-medium select-none">
                      Կտտացրեք ներքևի բառերին` նախադասությունը կազմելու համար
                    </span>
                  ) : (
                    selectedWords.map((word, wIdx) => (
                      <button
                        key={wIdx}
                        onClick={() => handleWordClick(word, false)}
                        className="px-3 py-2 bg-indigo-600 text-white rounded-xl shadow-sm text-sm font-semibold transition-all hover:scale-95 cursor-pointer"
                      >
                        {word}
                      </button>
                    ))
                  )}
                </div>

                {/* Shuffled pool of words */}
                <div className="flex flex-wrap gap-2 justify-center items-center p-3">
                  {shuffledPool.map((word, wIdx) => (
                    <button
                      key={wIdx}
                      onClick={() => handleWordClick(word, true)}
                      className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl text-sm text-slate-800 font-medium transition-all hover:scale-105"
                    >
                      {word}
                    </button>
                  ))}
                </div>

                {/* Submission & Explainer Segment */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  {!g1Checked ? (
                    <button
                      onClick={handleCheckSentence}
                      disabled={selectedWords.length === 0}
                      className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow cursor-pointer"
                    >
                      <CheckCircle className="w-5 h-5" />
                      <span>Ստուգել պատասխանը</span>
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <div className={`p-4 rounded-xl flex items-start gap-3 ${g1IsCorrect ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' : 'bg-red-50 border border-red-200 text-red-800'}`}>
                        {g1IsCorrect ? (
                          <>
                            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-extrabold text-sm">Ճիշտ է՛ (¡Correcto!)</p>
                              <p className="text-xs font-medium font-sans mt-1">
                                {game1Questions[currentLevel]?.explanationHy}
                              </p>
                            </div>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-extrabold text-sm">Սխալ է (Incorrecto)</p>
                              <p className="text-xs font-semibold mt-1">
                                Ճիշտ նախադասությունն է` <strong className="font-sans underline">{game1Questions[currentLevel]?.correctSentence}</strong>
                              </p>
                              <p className="text-xs font-medium font-sans mt-1">
                                {game1Questions[currentLevel]?.explanationHy}
                              </p>
                            </div>
                          </>
                        )}
                      </div>

                      <button
                        onClick={handleNextSentence}
                        className="w-full py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                      >
                        <span>{currentLevel < game1Questions.length - 1 ? 'Հաջորդ նախադասությունը' : 'Տեսնել արդյունքները'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* GAME 2 CONTENT SPECIFIC */}
            {activeGame === 2 && (
              <div className="space-y-6 flex-grow py-4" id="game2-container">
                <div className="text-xs text-slate-400 bg-slate-50 border border-slate-100 p-3 rounded-xl flex gap-1.5 items-center">
                  <span>💡</span>
                  <p>Միացրու՛ր իսպաներեն արտահայտությունը իր համապատասխան հայերեն թարգմանության հետ։</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Spanish Column */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Español</span>
                    {game2Pairs.map((pair) => {
                      const isMatched = !!connectorMatches[pair.id];
                      const isSelected = connectorSelectedEs === pair.id;
                      return (
                        <button
                          key={pair.id}
                          onClick={() => handlePairSelection(pair.id, pair.es, 'es')}
                          disabled={isMatched}
                          className={`p-3 text-sm text-left font-bold rounded-xl border transition-all cursor-pointer ${
                            isMatched
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-600 line-through opacity-50'
                              : isSelected
                                ? 'bg-indigo-600 text-white border-indigo-600 scale-102 font-sans'
                                : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 text-slate-800 font-sans shadow-sm'
                          }`}
                        >
                          {pair.es}
                        </button>
                      );
                    })}
                  </div>

                  {/* Armenian Column */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Armenio</span>
                    {[...game2Pairs]
                      .sort((a, b) => b.hy.localeCompare(a.hy))
                      .map((pair) => {
                        const isMatched = !!connectorMatches[pair.id];
                        const isSelected = connectorSelectedHy === pair.id;
                        return (
                          <button
                            key={pair.id}
                            onClick={() => handlePairSelection(pair.id, pair.hy, 'hy')}
                            disabled={isMatched}
                            className={`p-3 text-sm text-left font-semibold rounded-xl border transition-all cursor-pointer ${
                              isMatched
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-500 line-through opacity-50'
                                : isSelected
                                  ? 'bg-indigo-600 text-white border-indigo-600 scale-102'
                                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 text-slate-700 font-sans shadow-sm'
                            }`}
                          >
                            {pair.hy}
                          </button>
                        );
                      })}
                  </div>
                </div>
              </div>
            )}

            {/* AUDIO GAME INTERFACES (GAMES 3 & 4) */}
            {(activeGame === 3 || activeGame === 4) && (
              <div className="space-y-6 flex-grow py-4" id={`game${activeGame}-container`}>
                
                {/* Audio Trigger Section */}
                <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-150 space-y-4">
                  <div className="relative">
                    <button
                      onClick={() => playCurrentAudio(
                        activeGame === 3 
                          ? game3Questions[currentLevel].audioText 
                          : game4Questions[currentLevel].audioText
                      )}
                      className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all transform hover:scale-105 active:scale-95 cursor-pointer ${
                        isAudioPlaying 
                          ? 'bg-red-500 text-white animate-pulse' 
                          : 'bg-indigo-600 text-white hover:bg-indigo-700'
                      }`}
                      id={`game-volume-btn-${currentLevel}`}
                    >
                      {isAudioPlaying ? (
                        <VolumeX className="w-7 h-7" />
                      ) : (
                        <Volume2 className="w-7 h-7" />
                      )}
                    </button>
                    {isAudioPlaying && (
                      <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-red-500"></span>
                      </span>
                    )}
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Աուդիո Ձայնագրություն</p>
                    <p className="text-sm font-semibold text-slate-600 font-sans mt-0.5">
                      Սեղմեք կոճակը` արտասանությունը լսելու համար
                    </p>
                  </div>
                </div>

                {/* Digital Clock layout inside Game 3 */}
                {activeGame === 3 && game3Questions[currentLevel]?.displayClock && (
                  <div className="flex justify-center">
                    <div className="bg-slate-950 text-indigo-450 px-5 py-2.5 rounded-xl font-mono text-2xl font-bold border border-slate-800 tracking-wider shadow-inner">
                      ⏰ {game3Questions[currentLevel].displayClock}
                    </div>
                  </div>
                )}

                {/* The Quiz Question */}
                <div className="text-center">
                  <p className="text-base font-bold text-slate-800">
                    {activeGame === 3 ? game3Questions[currentLevel]?.questionHy : game4Questions[currentLevel]?.questionHy}
                  </p>
                </div>

                {/* Options List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-2">
                  {(activeGame === 3 ? game3Questions[currentLevel]?.options : game4Questions[currentLevel]?.options)?.map((opt, idx) => {
                    const corrIdx = activeGame === 3 ? game3Questions[currentLevel].correctIndex : game4Questions[currentLevel].correctIndex;
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === corrIdx;
                    
                    let btnClass = "bg-white border-slate-100 hover:border-slate-300 text-slate-775 hover:bg-slate-50";
                    if (hasAnswered) {
                      if (isCorrect) {
                        btnClass = "bg-teal-50 border-teal-300 text-teal-700 font-bold";
                      } else if (isSelected) {
                        btnClass = "bg-red-50 border-red-300 text-red-700";
                      } else {
                        btnClass = "opacity-40 border-slate-100 text-slate-400";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx, corrIdx)}
                        disabled={hasAnswered}
                        className={`p-3.5 text-left text-xs font-semibold rounded-xl border transition-all ${btnClass}`}
                        id={`audio-opt-${idx}`}
                      >
                        <div className="flex items-center space-x-3.5">
                          <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 font-mono text-[10px] flex items-center justify-center font-bold">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="flex-1">{opt}</span>
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Explainer Segment & Next level trigger */}
                {hasAnswered && (
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="p-4 bg-indigo-50/60 border border-indigo-100/65 rounded-xl text-xs text-indigo-955">
                      <p className="font-bold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                        Բացատրություն
                      </p>
                      <p className="mt-1 font-medium font-sans">
                        {activeGame === 3 ? game3Questions[currentLevel]?.explanationHy : game4Questions[currentLevel]?.explanationHy}
                      </p>
                    </div>

                    <button
                      onClick={() => handleNextLevel(activeGame === 3 ? game3Questions.length : game4Questions.length)}
                      className="w-full py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <span>{currentLevel < (activeGame === 3 ? game3Questions.length : game4Questions.length) - 1 ? 'Հաջորդ հարցը' : 'Տեսնել արդյունքները'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* GAME 5: Weather State Selector */}
            {activeGame === 5 && (
              <div className="space-y-6 flex-grow py-4" id="game5-container">
                
                {/* Weather graphic placeholder card */}
                <div className="p-6 bg-gradient-to-tr from-indigo-50/40 to-slate-100 border border-slate-200 rounded-3xl flex flex-col items-center justify-center shadow-inner">
                  {(() => {
                    const item = game5Questions[currentLevel];
                    const IconName = item?.iconName || 'Sun';
                    const ColorClass = 
                      IconName === 'Sun' ? 'text-amber-600 bg-amber-100/80' :
                      IconName === 'Snowflake' ? 'text-cyan-600 bg-cyan-100/80' :
                      IconName === 'CloudRain' ? 'text-slate-600 bg-slate-200/80' :
                      IconName === 'Thermometer' ? 'text-rose-600 bg-rose-100/80' : 'text-slate-450 bg-slate-100/80';
                    const CustomIcon = weatherIcons[IconName] || Sun;

                    return (
                      <div className="text-center space-y-3">
                        <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center ${ColorClass} shadow-sm`}>
                          <CustomIcon className="w-9 h-9" />
                        </div>
                        <div>
                          <span className="bg-white/80 border border-slate-200 text-slate-500 font-bold tracking-wider uppercase text-[10px] px-2 py-0.5 rounded-full shadow-sm">
                            Եղանակային պայման
                          </span>
                          <h4 className="text-xl font-bold text-slate-800 mt-1.5 font-sans select-all">
                            {item?.weatherState}
                          </h4>
                        </div>
                      </div>
                    )
                  })()}
                </div>

                <div className="text-center">
                  <p className="text-sm font-bold text-slate-800">
                    {game5Questions[currentLevel]?.armenianPrompt}
                  </p>
                </div>

                {/* Option Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {game5Questions[currentLevel]?.options.map((opt, idx) => {
                    const corrIdx = game5Questions[currentLevel].correctIndex;
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === corrIdx;

                    let btnClass = "bg-white border-slate-100 hover:border-slate-300 text-slate-755 hover:bg-slate-50";
                    if (hasAnswered) {
                      if (isCorrect) {
                        btnClass = "bg-teal-50 border-teal-300 text-teal-700 font-bold";
                      } else if (isSelected) {
                        btnClass = "bg-red-50 border-red-300 text-red-700";
                      } else {
                        btnClass = "opacity-40 border-slate-100 text-slate-400";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx, corrIdx)}
                        disabled={hasAnswered}
                        className={`p-3.5 text-left text-xs font-semibold rounded-xl border transition-all ${btnClass}`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>

                {/* Explainer */}
                {hasAnswered && (
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="p-4 bg-indigo-50/60 border border-indigo-100/60 rounded-xl text-xs text-indigo-955">
                      <p className="font-bold">💡 Քերականական Բացատրություն</p>
                      <p className="mt-1 font-sans">
                        {game5Questions[currentLevel]?.explanationHy}
                      </p>
                    </div>

                    <button
                      onClick={() => handleNextLevel(game5Questions.length)}
                      className="w-full py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <span>{currentLevel < game5Questions.length - 1 ? 'Հաջորդ հարցը' : 'Տեսնել արդյունքները'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* GAME 6: Dialogue sequence puzzle */}
            {activeGame === 6 && (
              <div className="space-y-6 flex-grow py-4" id="game6-container">
                
                {/* Visual Chat Screen Sequence */}
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl max-h-[190px] overflow-y-auto space-y-2 relative">
                  {game6Questions[currentLevel]?.dialogueContext.map((c, cIdx) => (
                    <div key={cIdx} className={`flex flex-col ${c.speaker === 'Carlos' ? 'items-end' : 'items-start'}`}>
                      <span className="text-[9px] text-slate-400 uppercase tracking-wide px-1 select-none">{c.speaker}</span>
                      <p className="px-3 py-1.5 rounded-xl bg-white text-slate-800 text-xs font-medium border border-slate-100 font-sans shadow-sm">
                        {c.text}
                      </p>
                    </div>
                  ))}

                  {/* The Missing Slot */}
                  <div className={`flex flex-col ${game6Questions[currentLevel]?.missingSpeaker === 'Carlos' ? 'items-end' : 'items-start'} animate-pulse`}>
                    <span className="text-[9px] text-indigo-600 font-black uppercase tracking-wide px-1 select-none">
                      {game6Questions[currentLevel]?.missingSpeaker} (Բացթողում)
                    </span>
                    <p className="px-3 py-1.5 rounded-xl bg-indigo-50 border border-dashed border-indigo-300 text-indigo-800 text-xs font-semibold">
                      💬 <span className="italic font-sans">լրացնել իսպաներեն թարգմանությունը...</span>
                    </p>
                  </div>
                </div>

                {/* Context Instruction Prompt */}
                <div className="text-slate-700">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider mb-0.5">Իրադրական Խնդիր`</span>
                  <p className="text-sm font-bold text-slate-800">
                    {game6Questions[currentLevel]?.missingPromptHy}
                  </p>
                </div>

                {/* Multiple Choices */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {game6Questions[currentLevel]?.options.map((opt, idx) => {
                    const corrIdx = game6Questions[currentLevel].correctIndex;
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === corrIdx;

                    let btnClass = "bg-white border-slate-100 hover:border-slate-300 text-slate-700 hover:bg-slate-50 font-sans";
                    if (hasAnswered) {
                      if (isCorrect) {
                        btnClass = "bg-teal-50 border-teal-300 text-teal-700 font-bold font-sans";
                      } else if (isSelected) {
                        btnClass = "bg-red-50 border-red-300 text-red-700 font-sans";
                      } else {
                        btnClass = "opacity-40 border-slate-100 text-slate-400 font-sans";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx, corrIdx)}
                        disabled={hasAnswered}
                        className={`p-3.5 text-left text-xs font-semibold rounded-xl border transition-all ${btnClass}`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>

                {/* Explanation / Next level trigger */}
                {hasAnswered && (
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="p-4 bg-indigo-50/60 border border-indigo-100/60 rounded-xl text-xs text-indigo-955">
                      <p className="font-bold">💡 Դիալոգի Բացատրություն</p>
                      <p className="mt-1 font-sans">
                        {game6Questions[currentLevel]?.explanationHy}
                      </p>
                    </div>

                    <button
                      onClick={() => handleNextLevel(game6Questions.length)}
                      className="w-full py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <span>{currentLevel < game6Questions.length - 1 ? 'Հաջորդ երկխոսությունը' : 'Տեսնել արդյունքները'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
            
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// MAIN APP COMPONENT ENTRY POINT
// ==========================================

type TabId = 'dialogue' | 'vocabulary' | 'games';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dialogue');

  // Simple progress calculator
  const progressPercent = activeTab === 'dialogue' ? 35 : activeTab === 'vocabulary' ? 65 : 100;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans" id="application-root">
      
      {/* Top Header Card conforming to Bento Grid Design template */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 p-4 sm:px-6 lg:px-8 shadow-sm" id="main-app-header">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          
          {/* Bento header Brand block */}
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shadow-md shadow-indigo-500/10">
              A1
            </div>
            <div>
              <h1 className="font-bold text-xl leading-tight text-slate-900 flex items-center gap-2">
                Aprende Español <span className="text-slate-400 font-normal">| Իսպաներեն</span>
              </h1>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                Unidad 1: El tiempo, los días y la hora
              </p>
            </div>
          </div>

          {/* Bento-style Progress indicator header widget */}
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-xs font-bold text-indigo-600">Առաջընթաց՝ {progressPercent}%</span>
              <div className="w-36 sm:w-48 h-2 bg-slate-100 rounded-full mt-1 overflow-hidden border border-slate-200/50">
                <div 
                  className="h-full bg-indigo-600 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
            <div className="bg-slate-900 text-white px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider hidden sm:block">
              A1 Beginner
            </div>
          </div>

        </div>
      </header>

      {/* Main Container Work Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Navigation Selector Tabs / Bento theme grid look */}
        <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-3 gap-1 grid-flow-row" id="main-navigation-pills">
          <button
            onClick={() => setActiveTab('dialogue')}
            className={`py-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 border cursor-pointer ${
              activeTab === 'dialogue'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/15'
                : 'bg-transparent border-transparent hover:bg-slate-50 text-slate-600'
            }`}
            id="nav-tab-dialogue"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">Երկխոսություններ</span>
            <span className="inline sm:hidden">Երկխոսություն</span>
          </button>

          <button
            onClick={() => setActiveTab('vocabulary')}
            className={`py-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 border cursor-pointer ${
              activeTab === 'vocabulary'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/15'
                : 'bg-transparent border-transparent hover:bg-slate-50 text-slate-600'
            }`}
            id="nav-tab-vocabulary"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Բառարան և Կանոններ</span>
            <span className="inline sm:hidden">Բառարան</span>
          </button>

          <button
            onClick={() => setActiveTab('games')}
            className={`py-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 border cursor-pointer ${
              activeTab === 'games'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/15'
                : 'bg-transparent border-transparent hover:bg-slate-50 text-slate-600'
            }`}
            id="nav-tab-games"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Խաղասրահ (6)</span>
          </button>
        </div>

        {/* Dynamic Display Board based on active tab state */}
        <div className="transition-all duration-350" id="tab-content-wrapper">
          {activeTab === 'dialogue' && <DialogueViewer />}
          {activeTab === 'vocabulary' && <VocabularyViewer />}
          {activeTab === 'games' && <QuizGames />}
        </div>

      </main>

      {/* Footer Area with Simple Attribution */}
      <footer className="border-t border-slate-200/60 bg-white py-6 mt-12 text-center text-xs text-slate-400 select-none">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
          <p>© 2026 Aprende Español - Ինտերակտիվ իսպաներենի դասախոսություններ հայերի համար։</p>
          <div className="flex items-center gap-1">
            <span>Ստեղծված է հատուկ</span> 
            <span className="text-rose-500 animate-pulse">❤️</span> 
            <span>սովորողների համար</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
