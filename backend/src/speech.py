"""
Speech capture helpers — uses VOSK (offline) if available,
otherwise falls back to Google Speech Recognition via SpeechRecognition.
"""

import os
import io
import speech_recognition as sr

USE_VOSK = os.getenv("USE_VOSK", "false").lower() in ("1", "true", "yes")
VOSK_MODEL_PATH = os.getenv("VOSK_MODEL_PATH")

r = sr.Recognizer()

def audio_to_text_wav_bytes(wav_bytes: bytes, language: str = "hi-IN") -> str:
    """
    Convert raw WAV bytes to text using VOSK (if enabled) or Google API.
    
    :param wav_bytes: Raw bytes of WAV file
    :param language: Language code (default "hi-IN" for Hindi)
    :return: Recognized text or empty string
    """
    try:
        with sr.AudioFile(io.BytesIO(wav_bytes)) as source:
            audio = r.record(source)

        # 🔹 Try VOSK if enabled
        if USE_VOSK and VOSK_MODEL_PATH:
            try:
                from vosk import Model, KaldiRecognizer
                import json

                model = Model(VOSK_MODEL_PATH)
                rec = KaldiRecognizer(model, source.SAMPLE_RATE)
                rec.AcceptWaveform(wav_bytes)
                result = rec.Result()
                text = json.loads(result).get("text", "")
                return text
            except Exception as e:
                print(f"❌ VOSK error, falling back to Google: {e}")

        # 🔹 Default: Google Speech Recognition
        text = r.recognize_google(audio, language=language)
        return text

    except Exception as e:
        print(f"❌ Speech recognition failed: {e}")
        return ""
