import os
import json
import re
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_recall_fscore_support
from sklearn.decomposition import TruncatedSVD

def slugify(text):
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[\s_-]+', '-', text)
    return text

def train_and_export():
    train_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../data/train.csv'))
    output_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '../src/data/course_nlp_embeddings.json'))

    print(f"Loading dataset from: {train_path}")
    df = pd.read_csv(train_path)
    print(f"Dataset shape: {df.shape}")

    # 1. 80/20 Train/Validation Split
    train_df, val_df = train_test_split(
        df, test_size=0.2, random_state=42, stratify=df['Course']
    )
    print(f"Train split size: {len(train_df)} | Validation split size: {len(val_df)}")

    # 2. TF-IDF Feature Extraction
    print("Vectorizing review text using TF-IDF (10,000 features)...")
    vectorizer = TfidfVectorizer(
        max_features=10000,
        ngram_range=(1, 2),
        stop_words='english',
        sublinear_tf=True
    )

    X_train = vectorizer.fit_transform(train_df['Reviews'])
    y_train = train_df['Course']
    X_val = vectorizer.transform(val_df['Reviews'])
    y_val = val_df['Course']

    # 3. Train Classifier (Logistic Regression Baseline)
    print("Training Logistic Regression baseline classifier...")
    clf = LogisticRegression(max_iter=1000, C=1.0, random_state=42)
    clf.fit(X_train, y_train)

    # 4. Evaluate Baseline Performance
    print("Evaluating baseline model on validation set...")
    val_preds = clf.predict(X_val)
    acc = accuracy_score(y_val, val_preds)
    precision, recall, f1, _ = precision_recall_fscore_support(y_val, val_preds, average='macro')

    print(f"--- BASELINE VALIDATION RESULTS ---")
    print(f"Accuracy : {acc:.4f} ({acc * 100:.2f}%)")
    print(f"Precision: {precision:.4f}")
    print(f"Recall   : {recall:.4f}")
    print(f"F1-Score : {f1:.4f}")

    # 5. Extract Compact Course-Level Signatures (80 courses)
    feature_names = np.array(vectorizer.get_feature_names_out())
    classes = clf.classes_

    # Fit SVD for 32-dim compact dense embeddings per course
    svd = TruncatedSVD(n_components=32, random_state=42)
    X_all = vectorizer.transform(df['Reviews'])
    X_all_svd = svd.fit_transform(X_all)
    df['svd_emb'] = list(X_all_svd)

    courses_dict = {}
    for i, course_name in enumerate(classes):
        course_slug = slugify(course_name)
        # Top 25 distinctive keywords based on Logistic Regression coefficient weights
        coefs = clf.coef_[i]
        top_indices = coefs.argsort()[-25:][::-1]
        top_keywords = [
            {"word": feature_names[idx], "weight": round(float(coefs[idx]), 4)}
            for idx in top_indices if coefs[idx] > 0
        ]

        # Compute mean 32-dim dense embedding centroid for course
        course_reviews = df[df['Course'] == course_name]
        centroid = np.mean(np.vstack(course_reviews['svd_emb']), axis=0)
        norm_centroid = (centroid / (np.linalg.norm(centroid) + 1e-9)).tolist()
        norm_centroid = [round(float(v), 5) for v in norm_centroid]

        courses_dict[course_slug] = {
            "title": course_name,
            "slug": course_slug,
            "sampleCount": len(course_reviews),
            "topKeywords": top_keywords,
            "embedding": norm_centroid
        }

    artifact = {
        "metadata": {
            "modelName": "TF-IDF + Logistic Regression Baseline",
            "evaluatedOn": "20% Validation Split (21,956 reviews)",
            "metrics": {
                "accuracy": round(float(acc), 4),
                "precision": round(float(precision), 4),
                "recall": round(float(recall), 4),
                "f1Score": round(float(f1), 4)
            },
            "vocabSize": len(feature_names),
            "embeddingDimension": 32,
            "totalCourses": len(courses_dict)
        },
        "courses": courses_dict
    }

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(artifact, f, indent=2)

    print(f"\nSuccessfully generated compact course intelligence artifact:")
    print(f"Path: {output_path}")
    print(f"Size: {os.path.getsize(output_path) / 1024:.2f} KB (80 courses compact signatures)")

if __name__ == '__main__':
  train_and_export()
