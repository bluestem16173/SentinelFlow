import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest

# 1. Simulate embedding data (e.g., from a LLM or BERT)
# Normally you would use something like SentenceTransformer('all-MiniLM-L6-v2').encode(texts)
rng = np.random.RandomState(42)
normal_embeddings = 0.5 * rng.randn(100, 128)  # 100 normal points in 128D space
anomalous_embeddings = rng.uniform(low=-4, high=4, size=(5, 128))  # 5 extreme outliers
X = np.vstack([normal_embeddings, anomalous_embeddings])

# 2. Initialize and fit the Isolation Forest
# contamination: estimated % of anomalies in your data
model = IsolationForest(n_estimators=100, contamination=0.05, random_state=42)
model.fit(X)

# 3. Predict anomalies
# 1 = Normal, -1 = Anomaly
predictions = model.predict(X)
scores = model.decision_function(X)  # Lower/more negative means more anomalous

# 4. View results
results = pd.DataFrame(X).assign(anomaly=predictions, score=scores)
anomalies = results[results['anomaly'] == -1]
print(f"Detected {len(anomalies)} anomalies.")