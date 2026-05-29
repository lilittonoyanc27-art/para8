export interface DialogueLine {
  id: string;
  speaker: string;
  spanish: string;
  armenian: string;
}

export interface Dialogue {
  id: string;
  titleEs: string;
  titleHy: string;
  descriptionEs: string;
  descriptionHy: string;
  lines: DialogueLine[];
}

export interface VocabularyItem {
  id: string;
  spanish: string;
  armenian: string;
  category: string;
  trsn?: string; // transcription or helper
  exampleEs?: string;
  exampleHy?: string;
}

export interface GrammarTip {
  title: string;
  spanish: string;
  armenian: string;
  explanation: string;
  examples: { es: string; hy: string; note?: string }[];
}

// Interactive Game interfaces
export interface BaseQuestion {
  id: string;
  explanationHy: string; // Armenian explanation of the solution
}

export interface SentenceBuilderQuestion extends BaseQuestion {
  armenianPrompt: string;
  correctSentence: string;
  shuffledWords: string[];
}

export interface MatchPair {
  id: string;
  es: string;
  hy: string;
}

export interface AudioTimeQuestion extends BaseQuestion {
  audioText: string; // Text to speak via TTS
  displayClock?: string; // e.g. "09:00"
  questionHy: string;
  options: string[];
  correctIndex: number;
}

export interface AudioConversationalQuestion extends BaseQuestion {
  audioText: string;
  questionHy: string;
  options: string[];
  correctIndex: number;
}

export interface WeatherMatchingQuestion extends BaseQuestion {
  weatherState: string; // e.g. "hace sol", "hace frío"
  iconName: string; // lucide icon identifier
  armenianPrompt: string;
  options: string[];
  correctIndex: number;
}

export interface DialogueChainQuestion extends BaseQuestion {
  dialogueContext: { speaker: string; text: string }[];
  missingSpeaker: string;
  missingPromptHy: string;
  options: string[];
  correctIndex: number;
}
