#"""Simple intent classifier trained on provided intents.json using sklearn (fast to run locally). Replace with Rasa/Transformers for production."""
import json
import os
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

INTENTS_FILE = os.path.join(os.path.dirname(__file__), '..', 'data', 'intents.json')

class IntentClassifier:
    def __init__(self):
        self.pipeline = None
        self.labels = []
        self._load_and_train()

    def _load_and_train(self):
        with open(INTENTS_FILE, 'r', encoding='utf-8') as f:
            intents = json.load(f)
        X = []
        y = []
        for intent in intents['intents']:
            for ex in intent['examples']:
                X.append(ex)
                y.append(intent['name'])
        self.pipeline = make_pipeline(TfidfVectorizer(), MultinomialNB())
        self.pipeline.fit(X, y)
        self.labels = list(set(y))

    def predict(self, text):
        label = self.pipeline.predict([text])[0]
        proba = max(self.pipeline.predict_proba([text])[0])
        return label, float(proba)

# single instance for import
intent_clf = IntentClassifier()