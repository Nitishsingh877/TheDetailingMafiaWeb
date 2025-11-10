import { useState, useRef, useCallback } from 'react';

export const useSpeechRecording = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);

  // 🎤 Start Recording + Visualizer
  const startRecording = useCallback(() => {
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        streamRef.current = stream;
        const audioContext = new AudioContext();
        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.3;
        source.connect(analyser);
        analyserRef.current = analyser;

        // 📊 Visualizer setup
        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        function updateBars() {
          analyser.getByteTimeDomainData(dataArray);
          let sum = 0;
          for (let i = 0; i < dataArray.length; i++) {
            const amplitude = Math.abs(dataArray[i] - 128);
            sum += amplitude;
          }
          const average = sum / dataArray.length;
          setAudioLevel(average / 128);
          animationRef.current = requestAnimationFrame(updateBars);
        }
        updateBars();

        // 🎧 Setup MediaRecorder for WebM/Opus
        const mediaRecorder = new MediaRecorder(stream, {
          mimeType: 'audio/webm;codecs=opus',
          audioBitsPerSecond: 128000
        });

        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) {
            audioChunksRef.current.push(e.data);
          }
        };

        mediaRecorder.start();
        mediaRecorderRef.current = mediaRecorder;
        setIsRecording(true);
      })
      .catch(err => console.error('Mic access error:', err));
  }, []);

  // ⏹ Stop Recording + Send to Backend
  const stopRecording = useCallback(async () => {
    if (!isRecording) return '';

    setIsRecording(false);
    setAudioLevel(0);

    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    if (mediaRecorderRef.current) mediaRecorderRef.current.stop();
    if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());

    // Wait for recorder to finish and send audio
    return new Promise<string>((resolve) => {
      if (!mediaRecorderRef.current) return resolve('');

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        audioChunksRef.current = [];

        const formData = new FormData();
        formData.append('file', audioBlob, 'recording.webm');

        try {
          const response = await fetch('http://localhost:8080/api/ai/speech-to-text', {
            method: 'POST',
            body: formData
          });
          const text = await response.text();
          console.log('🧠 Transcribed Text:', text);
          resolve(text.replace('📝 Transcribed text: ', ''));
        } catch (error) {
          console.error('Speech to text error:', error);
          resolve('');
        }
      };
    });
  }, [isRecording]);

  return { isRecording, audioLevel, startRecording, stopRecording };
};
