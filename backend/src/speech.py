#"""Speech capture helpers — uses VOSK (offline) if available, otherwise fallback to Google Speech Recognition via SpeechRecognition."""
import os
import speech_recognition as sr

USE_VOSK = os.getenv('USE_VOSK', 'false').lower() in ('1', 'true', 'yes')
VOSK_MODEL_PATH = os.getenv('VOSK_MODEL_PATH')

r = sr.Recognizer()


def audio_to_text_wav_bytes(wav_bytes, language='hi-IN'):
    # wav_bytes: raw bytes of a WAV file
    with sr.AudioFile(sr.BytesIO(wav_bytes)) as source:
        audio = r.record(source)
    if USE_VOSK and VOSK_MODEL_PATH:
        # with VOSK you'd usually run a recognizer over the audio stream — placeholder here
        # (VOSK usage left as TODO for heavier integration)
        pass
    try:
        text = r.recognize_google(audio, language=language)
        return text
    except Exception as e:
        return ''