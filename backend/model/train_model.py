import pandas as pd
import os
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.neighbors import NearestNeighbors

# Load dataset
data_path = '/Users/devikarajesh/Downloads/skincarewebsite/backend/data/mapped_final.csv'
df = pd.read_csv(data_path)  # <-- ADD THIS LINE to load the CSV

# Clean column names
df.columns = df.columns.str.strip().str.replace(' ', '_')

# Ensure the needed column exists
if 'Matched_Skin_Concerns' not in df.columns:
    raise ValueError("❌ Column 'Matched_Skin_Concerns' not found in CSV.")

# Drop rows with empty skin concerns
df = df.dropna(subset=['Matched_Skin_Concerns'])

# Vectorize the skin concerns
vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(df['Matched_Skin_Concerns'])

# Build recommendation model
model = NearestNeighbors(n_neighbors=5, metric='cosine')
model.fit(X)

# Save model, vectorizer, and dataframe
with open('recommendation_model.pkl', 'wb') as f:
    pickle.dump((model, vectorizer, df), f)

print("✅ Model training complete. Model saved to model/model.pkl")
