// All values below are transcribed from the uploaded paper and project report.
export const TITLE = 'Longitudinal Mental-Health Category Profiling on Reddit: From Post-Level Classification to User-Level Trajectory Forecasting'
export const AUTHORS = ['Dr. Vishal Khatri (Assoc. Prof.)', 'Vansh Angra', 'Aman Vashisath', 'Harshit Khandelwal']
export const DEPT = 'Department of Computer Science and Engineering, Bhagwan Parshuram Institute of Technology, Delhi'

export const CATS = [
  { key: 'DA', name: 'Drug and Alcohol', color: '#f59e0b' },
  { key: 'EL', name: 'Early Life', color: '#8b5cf6' },
  { key: 'P', name: 'Personality', color: '#0ea5e9' },
  { key: 'TS', name: 'Trauma and Stress', color: '#10b981' }
]

export const STATS = [
  { label: 'Raw rows audited', value: 389387 },
  { label: 'Posts after cleaning', value: 379928 },
  { label: 'Authors', value: 205458 },
  { label: 'Labelled posts', value: 799 },
  { label: 'Longitudinal users', value: 2140 },
  { label: 'Cohort posts', value: 45285 },
  { label: 'Active user-months', value: 11555 },
  { label: 'Valid transitions', value: 7891 }
]

export const OBJECTIVES = [
  'Audit and clean eight months of Reddit data from five mental-health communities and document every defect found.',
  'Compare standard TF-IDF classifiers with a fine-tuned BERT encoder on a small labelled set, under the same split and metrics.',
  'Build monthly category profiles for a longitudinal user cohort and measure month-to-month profile change.',
  'Group users by trajectory stability and characterise each group.',
  'Forecast next-month profiles and judge the forecaster against naive persistence and a population-mean baseline.'
]

export const HIGHLIGHTS = [
  { title: 'Audited pipeline', text: 'Audit found three defects: a byte-identical copied June file, a whitespace-corrupted class label, and a "[deleted]" pseudo-user that was the most productive author.' },
  { title: 'BERT ≈ SVM at this scale', text: 'On 639 training posts, BERT\'s test F1 (0.7016) is only 0.0031 above the linear SVM (0.6985), about 0.09 standard errors.' },
  { title: 'Change is mostly sampling noise', text: 'A stationary multinomial null produces a mean change of 0.452 versus 0.497 observed: about 91% of observed change.' },
  { title: 'Forecast gain is mean reversion', text: 'Ridge cuts RMSE by 21.5% vs persistence, but the population-mean baseline already achieves 19.9%.' }
]

export const FUNNEL = [
  { stage: 'Raw rows (40 files)', n: 389387 },
  { stage: 'After de-duplication', n: 380520 },
  { stage: 'Minus "[deleted]"', n: 379928 },
  { stage: 'Cohort posts (2,140 users)', n: 45285 }
]

export const PROBLEM = 'Evaluate whether a pipeline can move from classifying individual mental-health-related posts to profiling and forecasting changes in contextual categories at the user-month level, and judge how much apparent change and forecasting gain is real versus produced by sparse posting and mean reversion.'
export const SCOPE = [
  'Five subreddits: r/Anxiety, r/depression, r/SuicideWatch, r/lonely, r/mentalhealth',
  'Four contextual classes with no "other" class',
  'January–August 2022 observation period',
  'Longitudinal users: at least 10 posts across at least 4 months',
  'Forecast target: next-month four-dimensional profile',
  'Research-only and non-clinical: categories are themes, not diagnoses'
]
export const RESEARCH_QUESTIONS = [
  'How do TF-IDF standard models compare with BERT?',
  'How much profile change is observed?',
  'How much is explained by sampling noise?',
  'Are trajectory groups behavioural or density-confounded?',
  'Does ridge outperform persistence and the population mean?'
]

export const LIT = [
  { ref: '[1]', cite: 'De Choudhury et al., 2013', strand: 'Foundational', method: 'Feature-based classifier', setting: 'Twitter, CES-D surveyed users', limit: 'Single binary label per user' },
  { ref: '[2]', cite: 'Coppersmith et al., 2014', strand: 'Foundational', method: 'Language models, LIWC', setting: 'Twitter, self-reported diagnoses', limit: 'Selection bias; static class' },
  { ref: '[3]', cite: 'Reece et al., 2017', strand: 'Temporal', method: 'Time-series / onset modelling', setting: 'Twitter, 204 users', limit: 'One condition at a time' },
  { ref: '[4]', cite: 'Devlin et al., 2019', strand: 'Detection', method: 'Transformer pre-training (BERT)', setting: 'General NLP benchmarks', limit: 'Costly without GPU' },
  { ref: '[5]', cite: 'Roy et al., 2020', strand: 'Temporal', method: 'Construct scoring + Random Forest', setting: 'Twitter', limit: 'Single event target (suicidal ideation)' },
  { ref: '[6]', cite: 'Authors n/a, 2023', strand: 'Temporal', method: 'Temporal emotion modelling', setting: 'Social media', limit: 'Details to verify (per paper)' },
  { ref: '[7]', cite: 'Low et al., 2020', strand: 'Community', method: 'NLP features, clustering', setting: 'Reddit, 15 subreddits', limit: 'Community level only' },
  { ref: '[8]', cite: 'Kanahuati-Ceballos & Valdivia, 2024', strand: 'Detection', method: 'RNN, LSTM, Random Forest', setting: 'Social media comments', limit: 'Binary; post level' },
  { ref: '[9]', cite: 'Authors n/a, 2024', strand: 'Detection', method: 'Transformer + auxiliary features', setting: 'Social media', limit: 'Post level' },
  { ref: '[10]', cite: 'Authors n/a, 2025', strand: 'Detection', method: 'Multi-modal attention BiLSTM', setting: 'Social media', limit: 'Post level' },
  { ref: '[11]', cite: 'Authors n/a, 2025', strand: 'Temporal', method: 'Temporal word embeddings', setting: 'Social media', limit: 'Details to verify (per paper)' },
  { ref: '[12]', cite: 'Authors n/a, 2025', strand: 'Detection', method: 'Opinion-enhanced BERT', setting: 'Social media', limit: 'Post level' },
  { ref: '[13]', cite: 'Authors n/a, 2025', strand: 'Temporal', method: 'Temporal forecasting', setting: 'Social media', limit: 'Baseline strength unreported' },
  { ref: '[14]', cite: 'Putra et al., 2026', strand: 'Detection', method: 'BiLSTM, XGBoost', setting: 'Social media', limit: 'Post level' }
]
export const GAP = 'No study the authors are aware of connects post-level grouping of contextual categories to user-level monthly profiles and then forecasts those profiles with baselines strong enough to separate individual-level signal from population-level mean reversion. The contribution of sampling noise to measured profile change has also not been quantified.'

export const PIPELINE = [
  { name: 'Data Audit Layer', text: 'Combines 40 monthly files, removes duplicates and deleted accounts, and records every change. Deduplication on author, title, body and timestamp removed 8,867 rows (8,754 from June); 592 "[deleted]" posts were then removed.' },
  { name: 'Classification Layer', text: 'TF-IDF (unigrams + bigrams, 5,000 terms, min_df 2, max_df 0.8) with logistic regression and linear SVM; bert-base-uncased fine-tuned (max length 128, batch 8, AdamW, lr 2e-5, 2 and 3 epochs). The SVM labelled the cohort.' },
  { name: 'Profiling Layer', text: 'Converts post-level predictions into user-month category proportions on a complete 2,140 × 8 grid (17,120 cells). 5,565 empty cells (32.5%) are left missing, not zero.' },
  { name: 'Trajectory Layer', text: 'Measures total variation distance between consecutive active months and groups users by quartiles of their mean change. Only transitions where month t directly follows an active month t−1 count.' },
  { name: 'Forecasting Layer', text: 'Multi-output ridge regression (α = 1), p̂(t+1) = W·p(t) + b, trained on 4,921 transitions (target months Feb–May) and tested on 2,970 (target months Jun–Aug).' }
]
export const TECH = [
  ['Python', 'Used throughout'], ['pandas, NumPy', 'Data handling'], ['scikit-learn', 'TF-IDF, logistic regression, linear SVM, ridge, evaluation'],
  ['PyTorch + Hugging Face Transformers', 'BERT fine-tuning (CPU only, no GPU)'], ['Matplotlib, Seaborn', 'Figures']
]

export const CLASSIFIERS = [
  { model: 'TF-IDF + LR', Accuracy: 0.6688, Precision: 0.6759, Recall: 0.6688, F1: 0.6712, 'CV F1': 0.619 },
  { model: 'Tuned TF-IDF + LR', Accuracy: 0.6813, Precision: 0.691, Recall: 0.6813, F1: 0.6839, 'CV F1': 0.6343 },
  { model: 'TF-IDF + Linear SVM', Accuracy: 0.6875, Precision: 0.693, Recall: 0.6875, F1: 0.6985, 'CV F1': 0.637 },
  { model: 'BERT, 2 epochs', Accuracy: 0.7188, Precision: 0.714, Recall: 0.7188, F1: 0.7001, 'CV F1': null },
  { model: 'BERT, 3 epochs', Accuracy: 0.7125, Precision: 0.727, Recall: 0.7125, F1: 0.7016, 'CV F1': null }
]
export const PER_CLASS = [
  { cls: 'Drug and Alcohol', 'LR F1': 0.773, 'BERT-2 F1': 0.854, 'BERT-3 F1': 0.875, 'BERT-2 recall': 0.875, 'BERT-3 recall': 0.875 },
  { cls: 'Early Life', 'LR F1': 0.667, 'BERT-2 F1': 0.813, 'BERT-3 F1': 0.8, 'BERT-2 recall': 0.925, 'BERT-3 recall': 0.9 },
  { cls: 'Personality', 'LR F1': 0.667, 'BERT-2 F1': 0.459, 'BERT-3 F1': 0.607, 'BERT-2 recall': 0.35, 'BERT-3 recall': 0.675 },
  { cls: 'Trauma and Stress', 'LR F1': 0.578, 'BERT-2 F1': 0.674, 'BERT-3 F1': 0.525, 'BERT-2 recall': 0.725, 'BERT-3 recall': 0.4 }
]
export const UNCERTAINTY = [
  ['Test posts', '160 (40 per class)'], ['Effect of one post on accuracy', '0.625 percentage points'],
  ['Effect of one post on a class recall', '2.5 percentage points'], ['Standard error near 0.70', '0.036'],
  ['Approx. 95% interval half-width', '0.071'], ['Weighted F1 difference, BERT (3 ep.) − SVM', '0.0031'],
  ['That difference as a multiple of the standard error', '0.09']
]
export const FEATURES = {
  'Drug and Alcohol': [['weed', 2.33], ['drugs', 2.05], ['alcohol', 2.0], ['smoke'], ['drug'], ['drink'], ['sober']],
  'Early Life': [['childhood', 2.01], ['was', 1.57], ['school', 1.48], ['abuse'], ['when was'], ['my childhood'], ['parents']],
  Personality: [['am'], ['can'], ['thoughts'], ['anyone'], ['this'], ['nothing'], ['feel']],
  'Trauma and Stress': [['job'], ['alone'], ['lonely'], ['work'], ['friends']]
}
export const SHIFT = [
  { cat: 'Drug and Alcohol', training: 25, predicted: 14.5, n: 6578 },
  { cat: 'Early Life', training: 25, predicted: 8.4, n: 3799 },
  { cat: 'Personality', training: 25, predicted: 42.7, n: 19346 },
  { cat: 'Trauma and Stress', training: 25, predicted: 34.4, n: 15562 }
]
export const MONTHLY_RANGES = [
  { cat: 'Personality', min: 0.401, max: 0.439 }, { cat: 'Trauma and Stress', min: 0.332, max: 0.359 },
  { cat: 'Drug and Alcohol', min: 0.133, max: 0.149 }, { cat: 'Early Life', min: 0.08, max: 0.1 }
]

export const DENSITY = [
  { density: '1 post', transitions: 3319, observed: 0.608, nul: 0.565, excess: 0.043, nullShare: 92.9, excessShare: 7.6 },
  { density: '2 posts', transitions: 1867, observed: 0.49, nul: 0.436, excess: 0.054, nullShare: 89.0, excessShare: 12.4 },
  { density: '3–4 posts', transitions: 1622, observed: 0.411, nul: 0.364, excess: 0.047, nullShare: 88.6, excessShare: 12.9 },
  { density: '5+ posts', transitions: 1083, observed: 0.299, nul: 0.263, excess: 0.036, nullShare: 88.0, excessShare: 13.7 },
  { density: 'All', transitions: 7891, observed: 0.497, nul: 0.452, excess: 0.045, nullShare: 90.9, excessShare: 10.0 }
]
export const GROUPS = [
  { name: 'Low change', users: 534, pct: 25.0, rep: 0.27, repTransitions: 7, color: '#10b981' },
  { name: 'Moderate change', users: 1069, pct: 50.1, rep: 0.5, repTransitions: 5, color: '#0ea5e9' },
  { name: 'High change', users: 531, pct: 24.9, rep: 0.725, repTransitions: 6, color: '#f43f5e' }
]
export const CHANGE_STATS = [['Mean (transition level)', '0.497'], ['Median', '0.500'], ['Std. deviation', '0.317'], ['User-level mean', '0.500'], ['User-level std.', '0.203'], ['Quartile cut-points', '0.358 / 0.639']]

export const FORECAST = [
  { model: 'Naive persistence', MAE: 0.2491, RMSE: 0.3935, maeGain: null, rmseGain: null },
  { model: 'Population mean', MAE: 0.245, RMSE: 0.3151, maeGain: 1.6, rmseGain: 19.9 },
  { model: 'Ridge (α = 1)', MAE: 0.2374, RMSE: 0.3087, maeGain: 4.7, rmseGain: 21.5 }
]
export const MONTHWISE = [
  { month: 'June 2022', obs: 1084, persistence: 0.2482, ridge: 0.2421, maeGain: 2.4, rmseGain: 12.1 },
  { month: 'July 2022', obs: 950, persistence: 0.2477, ridge: 0.2313, maeGain: 6.6, rmseGain: 16.3 },
  { month: 'August 2022', obs: 936, persistence: 0.2516, ridge: 0.2382, maeGain: 5.3, rmseGain: 14.4 }
]
export const RIDGE_INTERCEPT = [
  { cat: 'Drug and Alcohol', intercept: 0.16, trainMean: 0.142 }, { cat: 'Early Life', intercept: 0.106, trainMean: 0.09 },
  { cat: 'Personality', intercept: 0.4, trainMean: 0.42 }, { cat: 'Trauma and Stress', intercept: 0.334, trainMean: 0.348 }
]
export const DECOMP = [
  { metric: 'RMSE', total: 0.0848, byMean: 0.0784, byUser: 0.0064, share: 92 },
  { metric: 'MAE', total: 0.0117, byMean: 0.0041, byUser: 0.0076, share: 35 }
]

export const FINDINGS = [
  ['Classifiers perform alike', 'SVM F1 0.6985 vs BERT-3 F1 0.7016. The gap is far below the 0.036 standard error of the 160-post test set.'],
  ['Observed change near a noise floor', 'Mean profile change 0.497 vs 0.452 under a stationary null; the excess is about 0.045.'],
  ['Groups are density-confounded', 'High-change users are enriched for thin posters, so groups partly sort users by activity level.'],
  ['Ridge behaves as mean reversion', 'Population mean alone gets 19.9% of ridge\'s 21.5% RMSE gain (~92% of the absolute RMSE reduction). Persistence weights are only about 0.10–0.15.'],
  ['Raw-stream predictions are skewed', 'Personality 42.7% and Trauma and Stress 34.4% of cohort predictions vs a balanced 25% training prior.']
]
export const RQ_ANSWERS = [
  ['RQ1', 'TF-IDF models and BERT performed at a similar level.'],
  ['RQ2', 'Across 7,891 transitions: mean 0.497, median 0.500, std. 0.317.'],
  ['RQ3', 'A stationary null gives 0.452; excess 0.045 cannot be attributed to individual behaviour without further controls.'],
  ['RQ4', 'Groups are partly density-confounded, not distinct behavioural types.'],
  ['RQ5', 'Ridge beat both baselines in every test month but beats the population mean by only 2.0% (RMSE) and 3.1% (MAE).']
]
export const LIMITS = [
  ['Label scale and coverage', 'Trained on 799 posts, four classes, no "other" class, yet applied to posts of every kind.'],
  ['Single-label assumption', 'Each post receives exactly one category.'],
  ['Statistical power', 'BERT fine-tuned once per configuration without seed variation; 160-post test set cannot separate 1–2 F1 points.'],
  ['Density confounding', 'Trajectory groups are confounded with posting frequency.'],
  ['Forecast features', 'Only last month\'s profile is used.'],
  ['Error propagation', 'Forecast targets come from classifier predictions, not true labels.'],
  ['Coverage', 'Eight months of 2022, active posters in five subreddits; may not transfer to other platforms.'],
  ['Ethics', 'Public posts from vulnerable communities; usernames appear in intermediate outputs and should be pseudonymised before release.']
]
export const FUTURE = [
  'Label a random sample of raw posts with a none-of-the-above option to measure out-of-distribution deviation.',
  'Use multi-label classification or predicted class probabilities instead of hard labels to build smoother profiles.',
  'Add repeated stratified splits or bootstrap confidence intervals and a McNemar test between SVM and BERT.',
  'Density-adjusted trajectories: observed change minus expected change under the multinomial null, or a minimum post count per user-month.',
  'Richer forecasting features: user long-run mean profile, posting volume, and more than one month of history.',
  'Labelled longitudinal data to separate classifier error from genuine unpredictability.'
]
