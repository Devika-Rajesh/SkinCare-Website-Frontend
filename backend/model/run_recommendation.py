import pickle

# Load the saved model, vectorizer, and data
with open('recommendation_model.pkl', 'rb') as f:
    model, vectorizer, df = pickle.load(f)

# Example input: new skin profile features to recommend products for
new_profile = "oily acne sensitive"

# Convert input to vector using the saved vectorizer
new_vec = vectorizer.transform([new_profile])

# Find nearest neighbors (recommended products)
distances, indices = model.kneighbors(new_vec)

print("Recommended products:")

# Show top 3 recommendations from the original DataFrame
for idx in indices[0]:
    product = df.iloc[idx]
    print(f"- {product['product_name']} (Skin types: {product['skin_types']})")
