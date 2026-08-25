import { useState, useEffect, useRef } from 'react';

export function cleanTextForSpeech(text: string): string {
  if (!text) return "";
  let t = text.trim();

  // 1. Skip dividers and horizontal rules
  if (t === '---' || t === '***' || t === '___') return "";

  // 2. Skip table rows (starts with or ends with a pipe, or has multiple pipes)
  if (t.startsWith('|') || (t.match(/\|/g) || []).length > 1) return "";

  // 3. Skip diagram/flowchart blocks that contain box-drawing or flowchart characters
  const flowchartChars = /[│▼┌┐┘└─├┤┬┴┼]/;
  if (flowchartChars.test(t)) return "";

  // 4. Clean citations like [120] or [330, 340]
  t = t.replace(/\[\d+(?:\s*,\s*\d+)*\]/g, '');
  // Clean other bracketed reference IDs or metadata
  t = t.replace(/\[.*?\]/g, '');

  // 5. Clean markdown headers indicators (e.g. ###, ##, #)
  t = t.replace(/^#{1,6}\s+/g, '');

  // 6. Clean bold / italic markdown markers (**word** or *word* or _word_ or __word__)
  t = t.replace(/\*\*|__|_|\*/g, '');

  // 7. Clean bullet list prefix indicators (e.g., "- ", "* ", "• ")
  t = t.replace(/^[-*•]\s+/g, '');
  // Clean numbered lists prefixes (e.g., "1. ", "2. ")
  t = t.replace(/^\d+\.\s+/g, '');

  // 8. Clean backticks for code blocks
  t = t.replace(/`/g, '');

  // 9. Clean special symbols or emojis that might sound strange in narrative voiceovers
  t = t.replace(/👁️|📜|⚔️|🏰|🌲|🛡️/g, '');

  // 10. Trim multiple whitespaces
  t = t.replace(/\s+/g, ' ').trim();

  return t;
}

export function useTTS() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState<number | null>(null);
  const [rate, setRate] = useState(1.0); // Perfect natural talking speed for a tour guide
  const [pitch, setPitch] = useState(1.05); // Elegant, bright, friendly female-oriented pitch
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);

  const paragraphsRef = useRef<string[]>([]);
  const currentIndexRef = useRef<number>(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Load available voices
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const loadVoices = () => {
      const allVoices = window.speechSynthesis.getVoices();
      setVoices(allVoices);

      // Try to find a premium/rich English female voice for our tour guide
      const tourGuideVoice = 
        allVoices.find(v => v.name.toLowerCase().includes('google uk english female')) ||
        allVoices.find(v => v.name.toLowerCase().includes('samantha')) ||
        allVoices.find(v => v.name.toLowerCase().includes('female')) ||
        allVoices.find(v => v.name.toLowerCase().includes('zira')) ||
        allVoices.find(v => v.name.toLowerCase().includes('karen')) ||
        allVoices.find(v => v.name.toLowerCase().includes('moira')) ||
        allVoices.find(v => v.name.toLowerCase().includes('tessa')) ||
        allVoices.find(v => v.name.toLowerCase().includes('hazel')) ||
        allVoices.find(v => v.lang.startsWith('en-GB') && !v.name.toLowerCase().includes('male')) ||
        allVoices.find(v => v.lang.startsWith('en-US') && !v.name.toLowerCase().includes('male')) ||
        allVoices.find(v => v.lang.startsWith('en')) ||
        allVoices[0];

      setSelectedVoice(tourGuideVoice || null);
    };

    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stop = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentParagraphIndex(null);
    currentIndexRef.current = 0;
  };

  const playNextParagraph = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();

    let idx = currentIndexRef.current;
    
    // Auto-advance through any non-readable blocks or empty paragraphs
    while (idx < paragraphsRef.current.length) {
      const cleanText = cleanTextForSpeech(paragraphsRef.current[idx]);
      if (cleanText.length > 0) {
        break;
      }
      idx++;
    }

    currentIndexRef.current = idx;

    if (idx >= paragraphsRef.current.length) {
      stop();
      return;
    }

    setCurrentParagraphIndex(idx);
    
    const rawText = cleanTextForSpeech(paragraphsRef.current[idx]); 
    const utterance = new SpeechSynthesisUtterance(rawText);
    utteranceRef.current = utterance;

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    utterance.rate = rate;
    utterance.pitch = pitch;

    utterance.onend = () => {
      if (currentIndexRef.current === idx) { // ensure we haven't skipped/stopped
        currentIndexRef.current += 1;
        playNextParagraph();
      }
    };

    utterance.onerror = (e) => {
      if (e.error !== 'interrupted') {
        console.error('SpeechSynthesis error:', e);
        stop();
      }
    };

    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
    setIsPaused(false);
  };

  const speak = (paragraphs: string[], startIndex: number = 0) => {
    paragraphsRef.current = paragraphs;
    currentIndexRef.current = startIndex;
    playNextParagraph();
  };

  const pause = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
  };

  const resume = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.resume();
    setIsPaused(false);
  };

  // Keep pitch and rate changes responsive in real time (stops and continues from active paragraph)
  const updateSettings = (newRate: number, newPitch: number) => {
    setRate(newRate);
    setPitch(newPitch);
    if (isPlaying && currentParagraphIndex !== null) {
      currentIndexRef.current = currentParagraphIndex;
      speak(paragraphsRef.current, currentParagraphIndex);
    }
  };

  const changeVoice = (voiceName: string) => {
    const voice = voices.find(v => v.name === voiceName) || null;
    setSelectedVoice(voice);
    if (isPlaying && currentParagraphIndex !== null) {
      currentIndexRef.current = currentParagraphIndex;
      // Start again with the new voice from the active paragraph
      setTimeout(() => {
        speak(paragraphsRef.current, currentParagraphIndex);
      }, 50);
    }
  };

  return {
    isPlaying,
    isPaused,
    currentParagraphIndex,
    voices,
    selectedVoice,
    rate,
    pitch,
    speak,
    pause,
    resume,
    stop,
    updateSettings,
    changeVoice
  };
}
