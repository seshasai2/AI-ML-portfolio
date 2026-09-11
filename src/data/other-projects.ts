import { OtherProject } from './types';

/** Resume-listed and audit-verified applied-ML / supporting projects — not featured portfolio pages. */
export const otherProjects: OtherProject[] = [
  {
    name: 'Pneumonia Detection',
    task: 'Chest X-ray classification',
    approach: 'ResNet18 transfer learning, mixed precision, Grad-CAM',
    note: 'Notebook — no committed numeric results',
    github: 'https://github.com/seshasai2/Pneumonia-Detection-ResNet18-main',
    onResume: true,
  },
  {
    name: 'Fraud Detection',
    task: 'Credit card fraud (0.17% positive class)',
    approach: 'XGBoost + SMOTE, threshold tuning, SHAP',
    note: 'Self-reported: ROC AUC 0.98, F1 0.89 at threshold ≈0.37',
    github: 'https://github.com/seshasai2/fraud_detection_full_pipeline-main',
    onResume: true,
  },
  {
    name: 'Sentiment Analysis',
    task: 'IMDB sentiment classification',
    approach: 'TF-IDF + chi² selection, calibrated LinearSVC stacking ensemble',
    note: 'Notebook — metrics written at runtime, not committed; on resume',
    github: 'https://github.com/seshasai2/sentiment_optimized_pipeline-main',
    onResume: true,
  },
  {
    name: 'House Price Prediction',
    task: 'Regression (Kaggle Ames)',
    approach: 'Ridge/Lasso/RF/XGBoost + OOF stacking with Ridge meta-model',
    note: 'Self-reported Kaggle public RMSE ~0.132',
    github: 'https://github.com/seshasai2/house_prices_full_pipeline-main',
    onResume: true,
  },
  {
    name: 'Health Predictor',
    task: 'Multi-disease classification (diabetes, heart disease, Parkinson\'s)',
    approach: 'sklearn classifiers + Streamlit',
    note: 'Live deployment verified',
    live: 'https://health-predictor-seshasai.streamlit.app',
    github: 'https://github.com/seshasai2/health_predictor',
  },
  {
    name: 'Instacart Reorder Prediction',
    task: 'Reorder prediction, 3M+ orders',
    approach: 'LightGBM, GroupKFold by user, ranking metrics',
    note: 'Self-reported: Recall@10 0.412, MAP@10 0.378',
    github: 'https://github.com/seshasai2/Instacart-Reorder-Prediction-End-to-End-Recommender-System-main',
  },
  {
    name: 'Walmart Sales Forecasting',
    task: 'Weekly sales forecasting',
    approach: 'Lag/rolling/seasonal features, RF/XGBoost, 12-week horizon',
    note: 'Forecast CSV committed; no error metrics in repo',
    github: 'https://github.com/seshasai2/walmart_sales_full_pipeline-main',
  },
  {
    name: 'Heart Disease Prediction',
    task: 'Heart disease (UCI)',
    approach: 'LogReg / RF / GBM, recall-optimised',
    note: 'Self-reported: RF ROC AUC 0.98, F1 0.91, Recall 0.90',
    github: 'https://github.com/seshasai2/heart_disease_full_pipeline-main',
  },
  {
    name: 'Revenue Machine',
    task: 'Concierge commerce + lead-discovery pipeline',
    approach: 'FastAPI, Dodo Payments webhooks, multi-tenant auth, Hunter pipeline (Places + DuckDuckGo)',
    note: 'Private — experimental ARM framing dropped; not an autonomous revenue engine',
    github: 'https://github.com/seshasai2/revenue-machine',
  },
];
