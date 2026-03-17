"""
Voice input capture using sounddevice + Google Speech Recognition.
Optionally extend with VOSK for offline use.
"""

import os
import sounddevice as sd
import numpy as np
import speech_recognition as sr
import wavio
import tempfile

def capture_voice(lang: str = "hi-IN", duration: int = 5, fs: int = 16000) -> str:
    """
    Records audio from the microphone for `duration` seconds,
    saves to a temporary WAV, and runs speech recognition.

    :param lang: Language code (default hi-IN for Hindi, use en-IN for English-India)
    :param duration: Duration of recording in seconds
    :param fs: Sampling frequency
    :return: Recognized text or error message
    """
    try:
        print(f"🎙️ Recording for {duration} seconds...")
        recording = sd.rec(int(duration * fs), samplerate=fs, channels=1, dtype=np.int16)
        sd.wait()  # Wait until recording is finished
    except Exception as e:
        return f"❌ Microphone error: {e}"

    # Save to temporary WAV file
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmpfile:
            wavio.write(tmpfile.name, recording, fs, sampwidth=2)
            wav_path = tmpfile.name
    except Exception as e:
        return f"❌ Error saving WAV: {e}"

    recognizer = sr.Recognizer()
    try:
        with sr.AudioFile(wav_path) as source:
            audio = recognizer.record(source)

        text = recognizer.recognize_google(audio, language=lang)
        print(f"✅ Recognized: {text}")
        return text
    except sr.UnknownValueError:
        return "🤔 Could not understand audio"
    except sr.RequestError as e:
        return f"❌ API error: {e}"
    except Exception as e:
        return f"❌ Recognition error: {e}"
    finally:
        # cleanup temp file
        if os.path.exists(wav_path):
            os.remove(wav_path)
