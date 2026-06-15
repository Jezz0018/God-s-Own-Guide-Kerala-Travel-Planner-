import pandas as pd
import numpy as np
from sklearn.neighbors import NearestNeighbors
from sklearn.preprocessing import StandardScaler

class RecommendationEngine:
    def __init__(self, destinations_df):
        self.destinations_df = destinations_df
        self.prepare_knn()

    def prepare_knn(self):
        # Feature engineering for KNN
        # categorical to numeric
        self.knn_data = self.destinations_df.copy()
        
        # Mapping categories to numbers
        categories = self.knn_data['category'].unique()
        self.category_map = {cat: i for i, cat in enumerate(categories)}
        self.knn_data['category_num'] = self.knn_data['category'].map(self.category_map)

        # Features: average_cost, category_num, rating
        features = ['average_cost', 'category_num', 'rating']
        self.scaler = StandardScaler()
        scaled_features = self.scaler.fit_transform(self.knn_data[features])
        
        # Adjust n_neighbors to not exceed dataset size
        n_samples = len(self.knn_data)
        n_neighbors = min(5, n_samples)
        
        self.knn_model = NearestNeighbors(n_neighbors=n_neighbors, metric='euclidean')
        self.knn_model.fit(scaled_features)

    def recommend_knn(self, budget, travel_style, duration, season):
        # Map travel_style to category_num if possible, else use default
        style_num = self.category_map.get(travel_style, 0)
        
        # Input features for recommendation
        input_features = np.array([[budget, style_num, 4.5]]) # Default rating 4.5 for recommendations
        scaled_input = self.scaler.transform(input_features)
        
        distances, indices = self.knn_model.kneighbors(scaled_input)
        
        recommendations = self.destinations_df.iloc[indices[0]]
        return recommendations.to_dict(orient='records')

    def recommend_collaborative(self, user_ratings_df, user_id):
        # Simplified collaborative filtering (Item-based)
        if user_ratings_df.empty:
            return []
            
        pivot_table = user_ratings_df.pivot_table(index='user_id', columns='destination_id', values='rating').fillna(0)
        
        if user_id not in pivot_table.index:
            return []
            
        user_vector = pivot_table.loc[user_id].values.reshape(1, -1)
        
        # Calculate similarity between users (or use item-item)
        # For simplicity, let's just return destinations liked by similar users
        # This is a placeholder for a more complex implementation
        return []

    def calculate_distance(self, lat1, lon1, lat2, lon2):
        # Haversine formula to calculate distance between two points on Earth
        import math
        R = 6371 # Earth radius in km
        dlat = math.radians(lat2 - lat1)
        dlon = math.radians(lon2 - lon1)
        a = math.sin(dlat / 2) * math.sin(dlat / 2) + math.cos(math.radians(lat1)) \
            * math.cos(math.radians(lat2)) * math.sin(dlon / 2) * math.sin(dlon / 2)
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
        return R * c

    def hybrid_recommendation(self, user_id, preferences):
        interests = preferences.get('interests', [])
        budget = float(preferences.get('budget', 5000))
        
        category_map = {
            'Temple': ['Pilgrimage'],
            'Hill Station': ['Hill Station'],
            'Beach': ['Beach', 'City/Coastal'],
            'Backwaters': ['Backwaters'],
            'Wildlife': ['Wildlife', 'Nature/Wildlife'],
            'Waterfalls': ['Waterfalls'],
            'Culture': ['Pilgrimage', 'City/Coastal'],
            'Adventure': ['Hill Station', 'Waterfalls']
        }
        
        expanded_interests = []
        for i in interests:
            expanded_interests.append(i)
            if i in category_map:
                expanded_interests.extend(category_map[i])
        
        # Step 1: Score all destinations
        scored_destinations = []
        for _, dest in self.destinations_df.iterrows():
            score = 0
            interest_match = False
            
            if dest['category'] in expanded_interests:
                score += 30 
                interest_match = True
            
            for interest in interests:
                if interest.lower() in dest['description'].lower():
                    score += 10
                    interest_match = True
            
            if interests and not interest_match:
                score -= 100 # Heavily penalize non-matching destinations
            
            cost_diff = abs(dest['average_cost'] - budget)
            score += max(0, 10 - (cost_diff / 500))
            score += (dest['rating'] * 2)

            scored_destinations.append({
                **dest.to_dict(),
                'ai_score': score,
                'is_relevant': interest_match
            })
            
        # Step 2: Select candidates (top matches)
        candidates = sorted(scored_destinations, key=lambda x: x['ai_score'], reverse=True)[:6]
        
        # Step 3: Proximity-based Routing (Start from Kochi)
        # Find Kochi in candidates or add it if not present (as a transport hub)
        kochi = next((c for c in scored_destinations if c['name'] == 'Kochi'), None)
        
        route = []
        remaining = [c for c in candidates if c['name'] != 'Kochi']
        
        # Always start from Kochi
        if kochi:
            current = kochi
            current['explanation'] = "Kochi is your starting hub. It was selected for its excellent connectivity (Airport/Railway) and rich colonial heritage."
            route.append(current)
        else:
            # Fallback if Kochi not found (unlikely)
            current = candidates[0]
            route.append(current)
            remaining = candidates[1:]

        # Sequence remaining by proximity
        while remaining:
            next_dest = min(remaining, key=lambda d: self.calculate_distance(current['latitude'], current['longitude'], d['latitude'], d['longitude']))
            
            dist = self.calculate_distance(current['latitude'], current['longitude'], next_dest['latitude'], next_dest['longitude'])
            
            # Generate reasoning including distance
            reasoning = f"{next_dest['name']} was chosen to minimize your travel time ({int(dist)}km from {current['name']}). "
            if next_dest.get('is_relevant'):
                reasoning += f"It aligns perfectly with your interest in {next_dest['category']}."
            else:
                reasoning += "It is a highly-rated stop that fits smoothly into your route."
            
            next_dest['explanation'] = reasoning
            route.append(next_dest)
            remaining.remove(next_dest)
            current = next_dest
            
        return route[:5] # Return top 5 optimized route stops
