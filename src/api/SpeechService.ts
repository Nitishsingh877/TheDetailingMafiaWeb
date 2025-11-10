const SPEECH_API_BASE = 'http://localhost:8080/api/ai';

export const speechService = {
  // Convert text to speech
  textToSpeech: async (text: string): Promise<void> => {
    await fetch(`${SPEECH_API_BASE}/text-to-speech`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: text
    });
    
    const audio = new Audio(`${SPEECH_API_BASE}/audio`);
    audio.play();
  },

  // Convert speech to text
  speechToText: async (audioFile: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', audioFile);
    
    const response = await fetch(`${SPEECH_API_BASE}/speech-to-text`, {
      method: 'POST',
      body: formData
    });
    
    return await response.text();
  }
};