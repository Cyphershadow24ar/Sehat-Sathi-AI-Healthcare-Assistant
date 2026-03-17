"""
Simple intent classifier using sklearn.
Trains on provided intents.json.
"""

import json
import os
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

# Path to intents.json
INTENTS_FILE = os.path.join(os.path.dirname(__file__), "..", "data", "intents.json")

class IntentClassifier:
    def __init__(self):
        self.pipeline = None
        self.labels = []
        self.responses = {}
        self._load_and_train()

    def _load_and_train(self):
        # Load intents
        with open(INTENTS_FILE, "r", encoding="utf-8") as f:
            intents = json.load(f)

        X, y = [], []
        for intent in intents["intents"]:
            name = intent["name"]
            self.responses[name] = intent.get("responses", ["I'm not sure I understand."])
            for ex in intent["examples"]:
                X.append(ex)
                y.append(name)

        # Train classifier
        self.pipeline = make_pipeline(TfidfVectorizer(), MultinomialNB())
        self.pipeline.fit(X, y)
        self.labels = list(set(y))

    def predict(self, text):
        label = self.pipeline.predict([text])[0]
        proba = max(self.pipeline.predict_proba([text])[0])
        return label, float(proba)

    def get_response(self, text):
        """Return chatbot response based on predicted intent."""
        print("the recieved text is: ", text)
        label, confidence = self.predict(text)
        responses = self.responses.get(label, ["I'm not sure I understand."])
        return {
            "intent": label,
            "confidence": confidence,
            "response": responses[0]  # pick first response
        }

# ✅ single instance for imports
intent_clf = IntentClassifier()

# ✅ function for FastAPI
def process_text(user_input: str) -> str:
    result = intent_clf.get_response(user_input)
    return f"{result['response']} (Intent: {result['intent']}, Confidence: {result['confidence']:.2f})"
