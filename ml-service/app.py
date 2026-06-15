from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import sqlite3
import os
from dotenv import load_dotenv
from recommendation_engine import RecommendationEngine

load_dotenv()

app = Flask(__name__)
CORS(app)

def get_db_connection():
    # Point to the SQLite database in the backend folder
    db_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend', 'prisma', 'dev.db'))
    if os.path.exists(db_path):
        conn = sqlite3.connect(db_path)
        return conn
    else:
        print(f"Database not found at {db_path}")
    return None

def fetch_destinations():
    conn = get_db_connection()
    if conn:
        query = "SELECT * FROM Destination"
        df = pd.read_sql(query, conn)
        conn.close()
        return df
    return pd.DataFrame()

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.json
    user_id = data.get('user_id')
    preferences = data.get('preferences', {})
    
    destinations_df = fetch_destinations()
    if destinations_df.empty:
        return jsonify({"error": "No destinations found"}), 404
        
    engine = RecommendationEngine(destinations_df)
    recommendations = engine.hybrid_recommendation(user_id, preferences)
    
    return jsonify(recommendations)

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000)
