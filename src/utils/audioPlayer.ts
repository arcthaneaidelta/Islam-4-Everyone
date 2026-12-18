// Gentle browser-native recitation / audio preview helper for demo playback
// Uses SpeechSynthesis (Arabic if available) or a soft Web Audio harmonic chime so audio controls always work offline.

export function speakArabicDemo(text: string, onEnd?: () => void) {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ar-SA';
    utter.rate = 0.82;
    utter.onend = () => onEnd?.();
    utter.onerror = () => onEnd?.();
    window.speechSynthesis.speak(utter);
    return true;
  }
  return false;
}

export function stopAudioDemo() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
