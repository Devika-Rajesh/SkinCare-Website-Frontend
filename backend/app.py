from flask import Flask, request, jsonify
import pandas as pd
import joblib
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)

# Load the vectorizer and TF-IDF matrix
vectorizer = joblib.load('model/vectorizer.pkl')
tfidf_matrix = joblib.load('model/tfidf_matrix.pkl')

# Load the cleaned product data
products_df = pd.read_csv('model/products_cleaned.csv')

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.json

    # Combine user inputs into a single string
    user_input = ' '.join([
        data.get('skinType', ''),
        ' '.join(data.get('skinConcerns', [])),
        ' '.join(data.get('skinGoals', [])),
        data.get('currentRoutine', ''),
        data.get('age', ''),
        data.get('budget', ''),
        data.get('additionalInfo', '')
    ])

    # Transform the user input using the vectorizer
    user_vec = vectorizer.transform([user_input])

    # Compute cosine similarity between user input and product data
    similarities = cosine_similarity(user_vec, tfidf_matrix)

    # Get indices of top 5 similar products
    top_indices = similarities[0].argsort()[-5:][::-1]

    # Prepare the recommendation results
    results = []
    for idx in top_indices:
        product = products_df.iloc[idx]
        results.append({
            'name': product['name'],
            'label': product.get('label', ''),
            'skinTypes': product.get('Matched_Skin_Types', ''),
            'price': product.get('price', ''),
            'image': product.get('image_url', ''),
            'url': product.get('product_url', '')
        })

    return jsonify({'recommendations': results})

if __name__ == '__main__':
    app.run(debug=True)
