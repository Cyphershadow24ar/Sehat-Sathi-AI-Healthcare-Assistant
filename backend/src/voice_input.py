import sounddevice as sd
import numpy as np
import speech_recognition as sr
import wavio

def capture_voice(lang="hi-IN", duration=5, fs=16000):
    """
    Records audio from the microphone for `duration` seconds,
    saves to a temp WAV, and runs speech recognition.
    """
    print(f"Recording for {duration} seconds...")
    recording = sd.rec(int(duration * fs), samplerate=fs, channels=1, dtype=np.int16)
    sd.wait()  # Wait until recording is finished

    # Save temp WAV file
    wavio.write("temp.wav", recording, fs, sampwidth=2)

    # Recognize using speech_recognition
    recognizer = sr.Recognizer()
    with sr.AudioFile("temp.wav") as source:
        audio = recognizer.record(source)

    try:
        text = recognizer.recognize_google(audio, language=lang)
        print("Recognized:", text)
        return text
    except sr.UnknownValueError:
        return "Could not understand audio"
    except sr.RequestError as e:
        return f"API error: {e}"

