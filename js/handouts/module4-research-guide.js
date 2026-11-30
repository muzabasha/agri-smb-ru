// Module 4: Research Perspective & Scientific Rigor Guide
// Enhances all 25 Module 4 capstone lifecycle topics (m4-t1 through m4-t25)
// with hypothesis-driven research methodology, IEEE paper mapping, and reviewer defense.

const m4ResearchPerspectives = {
    'm4-t1': {
        title: 'Leading a Project: Problem Definition',
        stage: 'Phase 1 · Research Scoping',
        researchFocus: 'Transforms a broad engineering idea ("smart farming") into a falsifiable, narrow research problem with measurable scientific contribution and clear system boundaries.',
        researchQuestion: 'Can a lightweight AI model achieve >=90% F1-score on [specific crop bottleneck] under resource constraints (<50 ms latency) compared to manual/rule-based baselines?',
        methodology: 'Apply the PICO/FINER criteria (Feasible, Interesting, Novel, Ethical, Relevant). Explicitly separate engineering constraints (latency, memory) from scientific hypotheses (accuracy gain, robustness).',
        ieeeSection: 'Abstract & Section I (Introduction — Problem Statement & Contributions)',
        ieeeArtifact: 'System Scope & Contribution Matrix (3–4 bulleted research contributions + explicit scope boundaries).',
        reviewerTrap: '"Problem is too broad or purely an engineering integration with no research novelty." Defense: State the exact unresolved technical bottleneck (e.g., lighting variance, class imbalance, edge latency) and quantify your target improvement.',
        checklist: [
            'Formulate 1 primary research hypothesis and 2–3 measurable sub-objectives.',
            'Define quantitative success thresholds (e.g., Macro-F1, RMSE, inference ms) before writing model code.',
            'Document out-of-scope boundaries to prevent scope creep during the 12-week cycle.'
        ]
    },
    'm4-t2': {
        title: 'Agricultural Problem Identification',
        stage: 'Phase 1 · Field Grounding',
        researchFocus: 'Grounds AI research in verified agronomic pain points (GKVK / KVK / APMC field realities) rather than synthetic Kaggle problems disconnected from real farmers.',
        researchQuestion: 'Which field-level diagnostic or decision delay causes the highest quantifiable yield/economic loss, and what sensor/image modality captures it reliably in situ?',
        methodology: 'Conduct structured stakeholder interviews (farmers, extension officers, agronomists) using Participatory Rural Appraisal (PRA) notes; triangulate qualitative pain points with ICAR/FAO loss statistics.',
        ieeeSection: 'Section I (Introduction — Agronomic Motivation & Field Context)',
        ieeeArtifact: 'Stakeholder Pain-Point vs. AI Feasibility Table + Cited Agronomic Loss Statistics (FAO/ICAR).',
        reviewerTrap: '"Solution assumes clean lab conditions or expensive hardware impractical for smallholders." Defense: Document farm-level constraints (low bandwidth, dust, budget smartphones, power limits) from actual field interviews.',
        checklist: [
            'Record at least 2–3 concrete field constraints (connectivity, device tier, illumination, seasonal window).',
            'Cite 2 peer-reviewed or ICAR/FAO reports quantifying the economic or yield impact of the chosen problem.',
            'Map the agronomic decision (e.g., spray/no-spray, harvest timing) directly to the ML output.'
        ]
    },
    'm4-t3': {
        title: 'Literature Review Methodology',
        stage: 'Phase 1 · Prior Art & Gap Analysis',
        researchFocus: 'Establishes scientific novelty by systematically synthesizing recent peer-reviewed literature (IEEE Xplore, Scopus, Web of Science, arXiv) rather than cherry-picking 2–3 blogs.',
        researchQuestion: 'What methodological limitations (dataset bias, lack of field validation, heavy compute, missing explainability) persist in 2021–2026 studies on this agricultural task?',
        methodology: 'Follow a lightweight PRISMA workflow: define search strings, inclusion/exclusion criteria (2021–2026), screen 20–30 papers, and extract structured metadata into a Literature Comparison Matrix.',
        ieeeSection: 'Section II (Related Work / Literature Survey)',
        ieeeArtifact: 'Table I: Comparative Literature Summary (Author & Year | Method | Dataset | Metric | Key Limitation) + 1-paragraph Research Gap Synthesis.',
        reviewerTrap: '"Related work is just a list of summaries without identifying a clear research gap." Defense: Group papers thematically (Classical ML vs. Deep Learning vs. Edge AI) and end with a gap paragraph linking directly to your method.',
        checklist: [
            'Build a 10–15 paper comparison matrix with identical columns (Method, Dataset, Metric, Limitation).',
            'Maintain a clean BibTeX (.bib) library from day one for IEEEtran citation formatting.',
            'Write a 4-sentence Research Gap statement proving why existing models do not solve your exact scenario.'
        ]
    },
    'm4-t4': {
        title: 'Dataset Selection & Sources',
        stage: 'Phase 1 · Data Provenance',
        researchFocus: 'Ensures benchmark validity, licensing compliance, and ecological validity by auditing dataset provenance, geographic relevance, and potential confounders.',
        researchQuestion: 'Does the selected public dataset (e.g., PlantVillage, Agmarknet, Soil Health Card) generalize to real Indian field conditions, or does it introduce background/lab bias?',
        methodology: 'Audit candidate datasets on 5 axes: sample size, class balance, spatial/temporal coverage, annotation quality, and license (CC-BY, MIT, Open Govt Data). Combine public benchmarks with local field samples if needed.',
        ieeeSection: 'Section III-A (Dataset Description & Provenance)',
        ieeeArtifact: 'Table: Dataset Specifications (Source, Total Samples, Classes/Features, Resolution/Frequency, Train/Val/Test Split, License).',
        reviewerTrap: '"Model was only tested on clean, uniform-background lab images (e.g., raw PlantVillage), inflating accuracy." Defense: Disclose dataset limitations honestly and evaluate on a field-captured or augmented stress-test subset.',
        checklist: [
            'Document exact dataset version, download URL/DOI, citation, and sample count per class.',
            'Check for duplicate images or near-identical frames (e.g., video frame bursts) that cause split leakage.',
            'Verify class distribution and record any domain mismatch with local GKVK/Karnataka conditions.'
        ]
    },
    'm4-t5': {
        title: 'Feasibility Analysis',
        stage: 'Phase 1 · Technical & Ethical Viability',
        researchFocus: 'Evaluates technical, economic, operational, and ethical/environmental feasibility before committing months of experimental compute and field effort.',
        researchQuestion: 'Given available compute, data volume, and time budget, what is the minimum viable experimental setup that can still yield statistically defensible results?',
        methodology: 'Run a TELOS feasibility audit (Technical, Economic, Legal/Ethical, Operational, Schedule) plus a quick 1-day "smoke-test" baseline on 10% of the data to verify signal-to-noise ratio.',
        ieeeSection: 'Section III (Design Constraints) & Section V (Practical Viability & Ethics)',
        ieeeArtifact: 'Feasibility & Risk Mitigation Matrix (Technical Risk, Likelihood, Impact, Fallback Experimental Plan).',
        reviewerTrap: '"Proposed system requires sensors/GPUs unavailable to target farmers, making deployment infeasible." Defense: Present bill-of-materials cost in INR, offline fallback capability, and ethical/privacy safeguards.',
        checklist: [
            'Execute a 10%-sample baseline sanity check to confirm learnable signal exists in the features.',
            'Estimate total recurring and non-recurring research budget (compute, sensors, APIs, publication fees).',
            'Document data privacy, farmer consent, and environmental safety considerations.'
        ]
    },
    'm4-t6': {
        title: 'Project Timeline Planning',
        stage: 'Phase 1 · Experimental Scheduling',
        researchFocus: 'Aligns research milestones with iterative experimentation, ablation runs, statistical validation, and IEEE manuscript drafting—not just coding.',
        researchQuestion: 'How should experimental iterations, baseline comparisons, and paper-writing buffers be sequenced across 12 weeks to avoid last-minute unverified claims?',
        methodology: 'Use backward scheduling from conference/viva deadlines: reserve Weeks 1–3 for data & baselines, Weeks 4–7 for core model & ablations, Weeks 8–9 for error analysis & deployment, and Weeks 10–12 for IEEE manuscript & reproducibility.',
        ieeeSection: 'Project Governance (Supports Reproducibility & Timely Conference Submission)',
        ieeeArtifact: '12-Week Research Gantt Chart linking each Objective (O1–O4) to concrete experimental & writing milestones.',
        reviewerTrap: '"Incomplete ablation studies or rushed evaluation due to late-stage implementation." Defense: Freeze dataset splits by Week 3 and enforce a "model freeze" 2 weeks before paper submission.',
        checklist: [
            'Allocate dedicated time for literature matrix, baseline benchmarking, and ablation experiments.',
            'Include a 2-week buffer for statistical re-runs, figure generation (300 DPI), and plagiarism checks.',
            'Track weekly milestone completion against pre-defined quantitative exit criteria.'
        ]
    },
    'm4-t7': {
        title: 'Resource Allocation (Compute & Tools)',
        stage: 'Phase 1 · Reproducible Infrastructure',
        researchFocus: 'Standardizes hardware, software versions, random seeds, and experiment tracking so every reported number in the paper is 100% reproducible.',
        researchQuestion: 'What exact hardware/software environment and experiment-tracking workflow is needed to benchmark models fairly under identical compute budgets?',
        methodology: 'Pin library versions (requirements.txt), fix global random seeds (NumPy, PyTorch/TF, Python), log hyperparameters and metrics (MLflow/W&B/CSV), and measure FLOPs/VRAM/latency on standardized hardware (e.g., Colab T4).',
        ieeeSection: 'Section IV-A (Experimental Setup & Implementation Environment)',
        ieeeArtifact: 'Implementation Environment Specification (GPU/CPU, RAM, OS, Python, Framework versions, Seed, Training Time).',
        reviewerTrap: '"Baselines and proposed model were evaluated on different hardware or undocumented library versions, making latency comparisons unfair." Defense: Benchmark all models on the exact same machine with warm-up runs.',
        checklist: [
            'Create a pinned requirements.txt / environment.yml and deterministic seed utility.',
            'Log training wall-clock time, peak memory (VRAM/RAM), and model parameter count for every run.',
            'Store checkpoints and experiment logs in versioned folders (not overwritten notebooks).'
        ]
    },
    'm4-t8': {
        title: 'Team Collaboration Best Practices',
        stage: 'Phase 1 · Collaborative Research Engineering',
        researchFocus: 'Applies modular code ownership, Git branching, and data/model versioning so multi-author research teams avoid conflicting edits and lost experiments.',
        researchQuestion: 'How can a 2–4 member research team maintain clean provenance between dataset versions, experiment scripts, and manuscript figures?',
        methodology: 'Adopt Git feature branches (data/, models/, eval/, paper/), modular Python packages instead of monolithic notebooks, and clear CRediT-style author contribution tracking.',
        ieeeSection: 'Author Contributions & Code/Data Availability Statement',
        ieeeArtifact: 'Clean GitHub repository structure (src/, data/, experiments/, paper/) with reproducible README.',
        reviewerTrap: '"Code repository is missing, unrunnable, or contains hardcoded local paths." Defense: Use relative paths, config files (YAML/JSON), and peer code-review before merging experiment scripts.',
        checklist: [
            'Separate raw data (read-only), preprocessing scripts, model training, and evaluation plotting.',
            'Use Pull Requests and descriptive commit messages linking code changes to experiment IDs.',
            'Assign clear CRediT roles (Data Curation, Methodology, Validation, Writing).'
        ]
    },
    'm4-t9': {
        title: 'Data Collection Strategy',
        stage: 'Phase 2 · Primary & Field Acquisition',
        researchFocus: 'Designs unbiased field sampling protocols (lighting, angles, soil depths, weather, sensor calibration) to ensure collected agricultural data supports valid scientific inference.',
        researchQuestion: 'How do sampling stratification, sensor calibration, and metadata logging affect model generalization across different farm plots and times of day?',
        methodology: 'Define a formal Field Data Collection Protocol: stratified sampling across growth stages/locations, standardized camera distance/calibration cards, sensor drift checks, and rich metadata (GPS, timestamp, cultivar, weather).',
        ieeeSection: 'Section III-A (Data Acquisition Protocol & Field Sampling)',
        ieeeArtifact: 'Field Acquisition Protocol Diagram + Sample Metadata Schema (Sensor/Camera specs, environmental conditions).',
        reviewerTrap: '"Field samples were collected on a single day or single plot, causing the model to memorize background/time-of-day artifacts." Defense: Collect across multiple days, lighting conditions, and plots, and report inter-plot validation.',
        checklist: [
            'Write a 1-page Standard Operating Procedure (SOP) for image capture or sensor logging.',
            'Log environmental covariates (ambient temp, cloud cover, time, cultivar) alongside each sample.',
            'Perform inter-annotator agreement check (Cohen\'s Kappa) if labeling images/symptoms manually.'
        ]
    },
    'm4-t10': {
        title: 'Exploratory Data Analysis (EDA)',
        stage: 'Phase 2 · Statistical Diagnostics',
        researchFocus: 'Uncovers class imbalance, covariate shift, multicollinearity, outliers, and spurious correlations before modeling—forming the empirical justification for preprocessing choices.',
        researchQuestion: 'What statistical distributions, feature correlations, and potential confounders exist in the dataset that could bias a naive ML model?',
        methodology: 'Compute descriptive statistics (mean, IQR, skewness), normality/stationarity tests (Shapiro-Wilk, ADF for time-series), VIF for multicollinearity, and class-wise visual/spectral inspection.',
        ieeeSection: 'Section III-B (Exploratory Analysis & Dataset Characteristics)',
        ieeeArtifact: 'Publication-quality EDA Figure (Class distribution, Correlation heatmap, or Feature boxplot by target class) with statistical commentary.',
        reviewerTrap: '"No quantitative justification for chosen preprocessing or imbalance handling." Defense: Point directly to EDA statistics (e.g., 1:12 minority class ratio, VIF > 10, non-stationary price series) that motivated your pipeline.',
        checklist: [
            'Quantify missingness rates, outlier percentages, and class imbalance ratios per split.',
            'Check for target leakage or spurious correlations (e.g., background color correlating with disease label).',
            'Export at least 1 high-resolution (300 DPI) EDA summary figure for Section III.'
        ]
    },
    'm4-t11': {
        title: 'Data Cleaning and Preprocessing',
        stage: 'Phase 2 · Leakage-Free Conditioning',
        researchFocus: 'Applies reproducible, leakage-free data transformations fitted strictly on the training fold—one of the most frequently audited steps in ML peer review.',
        researchQuestion: 'How do imputation, outlier handling, normalization, and augmentation impact downstream generalization when strictly isolated inside cross-validation folds?',
        methodology: 'Wrap all scalers, imputers, encoders, and SMOTE/resampling inside `sklearn.pipeline.Pipeline` (fit on train only, transform on val/test). For images, apply realistic agricultural augmentations (brightness, rotation, blur) only to training data.',
        ieeeSection: 'Section III-B (Data Preprocessing Pipeline)',
        ieeeArtifact: 'Preprocessing Pipeline Flowchart + Before/After sample count & distribution table.',
        reviewerTrap: '"Normalization or SMOTE was applied to the entire dataset before train-test split, causing data leakage and inflated accuracy!" Defense: Explicitly state and verify in code that all fit() calls occur strictly on training folds.',
        checklist: [
            'Verify zero overlap between train, validation, and test sets (check image hashes / group IDs).',
            'Encapsulate scaling/imputation in Pipeline objects so test data never influences training statistics.',
            'Document exact outlier removal criteria (e.g., physical sensor bounds vs. statistical IQR) to avoid cherry-picking.'
        ]
    },
    'm4-t12': {
        title: 'Feature Engineering for Project',
        stage: 'Phase 2 · Domain-Informed Representation',
        researchFocus: 'Encodes agronomic domain knowledge (vegetation indices, N:P:K ratios, Growing Degree Days, lag/rolling weather features, CIE Lab* color) into informative model inputs.',
        researchQuestion: 'Do domain-specific agronomic features significantly outperform raw sensor/RGB features in predictive accuracy and interpretability?',
        methodology: 'Construct physically meaningful features (e.g., NDVI/ExG for foliage, VPD for greenhouse stress, 7/14-day rolling rainfall for yield/prices) and validate their contribution via feature-group ablation and SHAP/permutation importance.',
        ieeeSection: 'Section III-C (Feature Engineering) & Section IV (Feature Ablation / SHAP)',
        ieeeArtifact: 'Mathematical definitions (numbered IEEE equations) of engineered indices + SHAP/Feature Importance ranking plot.',
        reviewerTrap: '"Features were fed blindly without demonstrating whether engineered domain features actually improve over raw inputs." Defense: Run an ablation experiment comparing Raw Features vs. Raw + Domain Features.',
        checklist: [
            'Write numbered equations for every custom ratio, index, or temporal lag feature created.',
            'Test feature contribution using an ablation study (with vs. without engineered features).',
            'Check for target leakage in lag/rolling features (ensure strictly causal past windows).'
        ]
    },
    'm4-t13': {
        title: 'Algorithm Selection Justification',
        stage: 'Phase 3 · Principled Model Choice',
        researchFocus: 'Replaces arbitrary model picking ("we used CNN/XGBoost because it is popular") with rigorous inductive-bias matching and multi-baseline benchmarking.',
        researchQuestion: 'How does the proposed architecture compare against simple linear, tree-based, and contemporary deep/ensemble baselines across accuracy, latency, and data efficiency?',
        methodology: 'Select at least 3–4 baselines spanning complexity tiers: (1) naive/domain heuristic, (2) interpretable linear/tree model, (3) strong tabular/vision baseline, and (4) your proposed/hybrid method.',
        ieeeSection: 'Section III-D (Model Architecture) & Section IV-B (Baseline Comparison)',
        ieeeArtifact: 'Table: Multi-Baseline Architectural & Performance Trade-off Matrix (Params/Size, Training Time, Latency, Accuracy/RMSE).',
        reviewerTrap: '"Proposed deep model was not compared against strong classical baselines (e.g., XGBoost on tabular data or MobileNetV3 on vision)." Defense: Present an apples-to-apples benchmark table on identical splits.',
        checklist: [
            'Justify model choice based on data modality (tabular vs. image vs. time-series), sample size, and edge hardware.',
            'Include at least 3 distinct baselines in your experimental evaluation.',
            'Report both predictive performance AND computational cost (params, FLOPs, or inference ms).'
        ]
    },
    'm4-t14': {
        title: 'Model Development and Training',
        stage: 'Phase 3 · Controlled Experimentation',
        researchFocus: 'Establishes controlled, reproducible training protocols with convergence diagnostics, early stopping, and loss-function alignment to the agricultural objective.',
        researchQuestion: 'Does the model converge stably without overfitting across training/validation curves, and how sensitive is training to random initialization?',
        methodology: 'Train with fixed seeds across 3–5 runs (report mean +/- std), use validation-monitored early stopping and learning-rate scheduling, and log training/validation loss curves to verify generalization gap.',
        ieeeSection: 'Section III-D (Training Protocol & Loss Formulation) & Section IV (Convergence Analysis)',
        ieeeArtifact: 'Training vs. Validation Loss/Metric Convergence Plot + Numbered Loss Function Equation (e.g., Focal Loss / Weighted Cross-Entropy).',
        reviewerTrap: '"Single lucky training run reported without variance or convergence curves." Defense: Report mean +/- standard deviation across multiple random seeds and show clean train/val learning curves.',
        checklist: [
            'Log train and validation loss/metrics at every epoch to detect overfitting or underfitting early.',
            'Run the final model across at least 3 random seeds to report mean +/- std.',
            'Align the loss function with class imbalance or asymmetric agricultural cost (e.g., weighted loss).'
        ]
    },
    'm4-t15': {
        title: 'Hyperparameter Optimization',
        stage: 'Phase 3 · Systematic Tuning',
        researchFocus: 'Replaces manual trial-and-error guessing with systematic, leak-free hyperparameter search (Grid, Random, or Bayesian/Optuna) strictly inside the validation loop.',
        researchQuestion: 'Which hyperparameters govern the bias-variance trade-off for this agricultural dataset, and how much gain comes from systematic tuning vs. default settings?',
        methodology: 'Define explicit search spaces, optimize on validation/CV score using Optuna or RandomizedSearchCV (never on the test set!), and document both the search range and final selected values.',
        ieeeSection: 'Section III-D / Section IV-A (Hyperparameter Configuration Table)',
        ieeeArtifact: 'Table: Hyperparameter Search Space & Optimal Values Selected + Sensitivity Plot (optional).',
        reviewerTrap: '"Hyperparameters were tuned directly on the test set, invalidating generalization claims." Defense: Explicitly enforce a 3-way split (Train / Val-for-tuning / Held-out Test) or Nested Cross-Validation.',
        checklist: [
            'Keep the held-out test set completely untouched during all hyperparameter searches.',
            'Document the search method (e.g., Optuna 50 trials), objective metric, and final hyperparameter table.',
            'Compare default vs. tuned performance to verify tuning added real, stable value.'
        ]
    },
    'm4-t16': {
        title: 'Model Validation and Testing',
        stage: 'Phase 3 · Generalization & Statistical Proof',
        researchFocus: 'Validates true out-of-sample generalization using domain-appropriate splits (spatial, temporal, or group-aware) and statistical significance testing.',
        researchQuestion: 'Is the performance improvement of the proposed model over the best baseline statistically significant (p < 0.05) on unseen field/temporal data?',
        methodology: 'Use GroupKFold (by farm/plot), TimeSeriesSplit (for mandi/weather forecasting), or Stratified split for iid data. Run McNemar\'s test (classification) or paired t-test / Wilcoxon signed-rank test (regression/CV folds).',
        ieeeSection: 'Section IV-B (Evaluation Protocol & Statistical Significance Testing)',
        ieeeArtifact: 'Validation Split Diagram + Table with p-values / 95% Confidence Intervals comparing proposed model vs. baselines.',
        reviewerTrap: '"Random split used on time-series or grouped farm data, leaking future/plot information into test." Defense: Match the split strategy to the real deployment axis (future dates or unseen farms).',
        checklist: [
            'Verify split matches deployment reality (temporal split for forecasting, group split for multi-plot sensors).',
            'Compute 95% confidence intervals or p-values (McNemar / Wilcoxon) against the strongest baseline.',
            'Keep test evaluation strictly a single-pass final check after model freeze.'
        ]
    },
    'm4-t17': {
        title: 'Performance Metrics Analysis',
        stage: 'Phase 3 · Multi-Dimensional Evaluation',
        researchFocus: 'Moves beyond misleading raw Accuracy to domain-aligned metrics (Macro-F1, PR-AUC, Cohen\'s Kappa, RMSE, MAPE, False Negative Cost, Inference Latency).',
        researchQuestion: 'In an agricultural setting where missing a disease outbreak (False Negative) is far costlier than a false alarm, how do Precision, Recall, and Calibration behave per class?',
        methodology: 'Define mathematical formulas for all reported metrics; evaluate per-class Precision/Recall/F1 on imbalanced datasets, calibration/Brier score for probabilities, and agronomic impact proxies (e.g., water saved %, kg/ha error).',
        ieeeSection: 'Section IV-A (Evaluation Metrics) & Section IV-C (Quantitative Results)',
        ieeeArtifact: 'Normalized Confusion Matrix + Per-Class Metric Table + Precision-Recall / ROC Curves.',
        reviewerTrap: '"Authors report 98% accuracy on a 95%-healthy dataset, hiding poor disease recall." Defense: Always report Macro-F1, per-class Recall, and normalized confusion matrices.',
        checklist: [
            'Include exact mathematical formulas for each evaluation metric in Section IV-A.',
            'Report per-class metrics and normalized confusion matrix for classification, or RMSE + MAE + R² for regression.',
            'Translate ML metrics into agronomic meaning (e.g., RMSE in INR/quintal or kg/ha).'
        ]
    },
    'm4-t18': {
        title: 'Cross-Validation and Performance Testing',
        stage: 'Phase 3 · Robustness & Stress Testing',
        researchFocus: 'Quantifies performance stability across k-folds and under realistic field stress conditions (noise, occlusion, missing sensors, low-light, hardware throttling).',
        researchQuestion: 'How stable is the model across k-folds (mean +/- std), and how gracefully does it degrade under simulated field perturbations?',
        methodology: 'Execute 5-fold or 10-fold Stratified/Group CV for stability, plus Stress/Robustness Testing (Gaussian sensor noise, brightness/contrast shifts, dropped features) and runtime latency profiling (P50/P95 ms).',
        ieeeSection: 'Section IV-C (Cross-Validation Stability & Robustness / Latency Analysis)',
        ieeeArtifact: 'Fold-wise Boxplot / Mean+/-SD Table + Robustness Degradation Curve (Accuracy vs. Noise/Lighting) & Latency Benchmark.',
        reviewerTrap: '"No variance reported across folds and no evaluation of latency or noisy field inputs." Defense: Report 5-fold mean +/- std alongside P95 inference latency and noise-robustness curves.',
        checklist: [
            'Run 5-fold (or 10-fold) CV ensuring preprocessing is fitted inside each fold.',
            'Report mean +/- standard deviation across folds for all primary metrics.',
            'Benchmark CPU/edge inference latency (ms/sample) and memory footprint (MB).'
        ]
    },
    'm4-t19': {
        title: 'Error Analysis and Troubleshooting',
        stage: 'Phase 4 · Diagnostic Science',
        researchFocus: 'Turns model failures into scientific insight via systematic failure-mode taxonomy, explainability (Grad-CAM / SHAP), and subgroup error auditing.',
        researchQuestion: 'Which specific crop varieties, disease stages, lighting conditions, or outlier ranges account for the majority of model errors, and why?',
        methodology: 'Inspect top-k worst predictions, cluster misclassifications into a Failure Taxonomy (e.g., early-stage ambiguity, shadow artifact, label noise), and visualize attention/attributions using Grad-CAM (vision) or SHAP (tabular).',
        ieeeSection: 'Section IV-D (Error Analysis & Explainability) & Section V (Limitations)',
        ieeeArtifact: 'Grad-CAM / SHAP Explainability Figure + Failure-Mode Taxonomy Table (Error Category, % of Errors, Root Cause).',
        reviewerTrap: '"Paper only shows successful predictions and ignores where and why the model fails." Defense: Dedicate a subsection with visual failure examples, Grad-CAM/SHAP overlays, and honest root-cause analysis.',
        checklist: [
            'Categorize at least 20–30 misclassified/high-error test samples into concrete failure modes.',
            'Generate Grad-CAM or SHAP visualizations to verify the model focuses on agronomic symptoms, not background.',
            'Check for noisy/mislabeled ground truth samples in the dataset.'
        ]
    },
    'm4-t20': {
        title: 'Model Improvement Strategies',
        stage: 'Phase 4 · Ablation-Driven Iteration',
        researchFocus: 'Isolates and proves the exact contribution of each architectural, loss, or data improvement through controlled ablation studies rather than changing everything at once.',
        researchQuestion: 'Which specific intervention (augmentation, class weighting, ensemble fusion, quantization) drives the observed performance gain, and at what compute cost?',
        methodology: 'Conduct One-Factor-at-a-Time (OFAT) ablation experiments starting from the baseline: Baseline -> +Augmentation -> +Feature/Attention -> +Loss/Ensemble -> +Quantization (FP16/INT8).',
        ieeeSection: 'Section IV-E (Ablation Study & Model Refinement)',
        ieeeArtifact: 'Table: Controlled Ablation Study (+Component configurations vs. Metric Gain and Latency/Size Impact).',
        reviewerTrap: '"Authors propose a multi-component pipeline without proving each component is necessary." Defense: Present a clean step-by-step ablation table isolating every major design choice.',
        checklist: [
            'Change one variable at a time from baseline to final model and record every delta.',
            'Verify whether quantization/pruning (TFLite/ONNX) preserves accuracy within <=1% drop.',
            'Retain simpler configurations if complex additions yield <0.3% gain at 3x compute cost.'
        ]
    },
    'm4-t21': {
        title: 'API Development and Testing',
        stage: 'Phase 4 · Translational Systems Research',
        researchFocus: 'Evaluates the trained AI model as a reliable, low-latency software service under realistic concurrency, malformed inputs, and rural network constraints.',
        researchQuestion: 'What is the end-to-end P95 response latency, throughput (req/s), and serialization overhead when serving the quantized model via REST API?',
        methodology: 'Wrap inference in FastAPI with Pydantic schema validation, measure cold-start vs. warm latency, run automated unit/integration tests (pytest) and load tests (Locust/wrk) comparing native vs. ONNX/TFLite runtimes.',
        ieeeSection: 'Section III-E (Deployment Architecture) & Section IV-F (System Latency & Load Benchmarks)',
        ieeeArtifact: 'REST API Sequence/Architecture Diagram + Load Test Table (Native vs. ONNX P50/P95 Latency, Throughput, RAM).',
        reviewerTrap: '"Paper claims real-time deployment but only reports offline Python predict() time without API/preprocessing overhead." Defense: Measure full round-trip API latency including image decode/preprocessing.',
        checklist: [
            'Write automated schema and edge-case tests (corrupt image, out-of-range soil pH, missing fields).',
            'Benchmark end-to-end API latency (P50, P95) and peak memory under concurrent requests.',
            'Document API endpoints, payload schema, and model version metadata.'
        ]
    },
    'm4-t22': {
        title: 'User Interface Design',
        stage: 'Phase 4 · Human-Centered Agri-HCI',
        researchFocus: 'Incorporates Human-Computer Interaction (HCI) and agricultural extension usability principles—turning raw probabilities into actionable, trustworthy farmer advisories.',
        researchQuestion: 'How do confidence indicators, explainability cues, and localized/visual recommendations affect farmer comprehension and trust in AI advisories?',
        methodology: 'Design actionable UI outputs (e.g., confidence threshold + "consult agronomist" fallback for low confidence, visual symptom highlights, regional unit/currency formatting) and optionally run a small SUS (System Usability Scale) pilot.',
        ieeeSection: 'Section III-E (Decision Support Interface) & Section V (Usability & Adoption)',
        ieeeArtifact: 'Annotated UI Prototype Screenshot showing Input, Prediction, Confidence/Explanation, and Actionable Advisory.',
        reviewerTrap: '"UI displays raw softmax probabilities (e.g., Class_2: 0.61) that confuse non-technical farmers." Defense: Translate predictions into plain-language agronomic actions with uncertainty warnings.',
        checklist: [
            'Include uncertainty/confidence thresholds so low-confidence predictions trigger safe fallback advice.',
            'Display model interpretability cues (top contributing soil features or highlighted leaf region).',
            'Ensure mobile-responsive layout and minimal text/bandwidth footprint for rural smartphones.'
        ]
    },
    'm4-t23': {
        title: 'Project Documentation Preparation',
        stage: 'Phase 5 · Scholarly Writing & Reproducibility',
        researchFocus: 'Synthesizes the capstone into both a comprehensive thesis report and a concise, publication-ready 4–6 page IEEEtran two-column conference manuscript.',
        researchQuestion: 'How do we translate an exhaustive 50-page capstone thesis into a crisp, high-impact 6-page IEEE conference paper without losing mathematical or experimental rigor?',
        methodology: 'Follow IEEEtran structure (Abstract, Intro, Related Work, Methodology, Experimental Results, Discussion, Conclusion, References). Enforce 300+ DPI figures, Table captions ABOVE, Figure captions BELOW, and <15% plagiarism similarity.',
        ieeeSection: 'Full IEEE Manuscript Assembly (IEEEtran LaTeX / Word Template)',
        ieeeArtifact: 'Complete 4–6 page IEEE Conference Paper Draft + BibTeX References + Reproducibility Checklist.',
        reviewerTrap: '"Manuscript reads like a user manual or code walkthrough instead of a scientific paper." Defense: Focus on research hypothesis, comparative tables, equations, and analytical discussion—move setup details to GitHub README.',
        checklist: [
            'Format paper strictly in IEEEtran two-column template with numbered equations and IEEE [1] citations.',
            'Verify every Figure, Table, and Reference is explicitly cited in the main narrative.',
            'Run Turnitin/iThenticate similarity check (<15% total, <3% single source) before submission.'
        ]
    },
    'm4-t24': {
        title: 'Presentation Skills for Technical Projects',
        stage: 'Phase 5 · Scientific Communication',
        researchFocus: 'Structures a 10–12 minute IEEE conference / technical defense talk around the scientific narrative: Motivation -> Gap -> Method -> Quantitative Proof -> Impact.',
        researchQuestion: 'How can complex ML architectures and ablation results be communicated visually in 10–12 slides so reviewers grasp the core contribution immediately?',
        methodology: 'Use a 10–12 slide conference deck structure (1–2 min/slide): Problem & Stakes (2), Literature Gap (1), Architecture Diagram (2), Dataset & Setup (1), Main Benchmark & Ablation Charts (3), Error Analysis & Live Demo/Video (2), Conclusion (1).',
        ieeeSection: 'Conference Oral / Poster Presentation & Artifact Demo',
        ieeeArtifact: '12-Slide IEEE Technical Presentation Deck + 60-second Backup Demo Video (in case live Wi-Fi fails).',
        reviewerTrap: '"Slides are walls of bullet text or raw code screenshots instead of clear system diagrams and comparative charts." Defense: Replace code blocks with clean block diagrams and highlighted result tables.',
        checklist: [
            'Limit each slide to 1 core takeaway, large readable fonts (>=18pt), and 300 DPI plots.',
            'Highlight your proposed model row in bold inside benchmark comparison tables.',
            'Record a crisp fallback demo video showing real inference latency and UI output.'
        ]
    },
    'm4-t25': {
        title: 'Final Project Presentations and Viva',
        stage: 'Phase 5 · Peer Review & Viva Defense',
        researchFocus: 'Prepares students to defend methodological choices, statistical validity, limitations, and agronomic relevance under rigorous academic/conference Q&A.',
        researchQuestion: 'How do you defend dataset limitations, baseline fairness, edge deployment trade-offs, and failure modes with scientific honesty during viva/conference Q&A?',
        methodology: 'Prepare a Viva/Rebuttal Defense Sheet covering the 6 classic reviewer questions: (1) Why this algorithm? (2) How did you prevent data leakage? (3) Why these baselines? (4) Statistical significance? (5) Field limitations? (6) Cost/scalability?',
        ieeeSection: 'Conference Q&A / Journal Rebuttal / Final Capstone Viva Defense',
        ieeeArtifact: 'Viva & Reviewer Q&A Defense Brief (with backup slides for Confusion Matrix, Ablation, and Hardware Cost).',
        reviewerTrap: '"Defensive or hand-wavy answers when asked about model limitations or negative results." Defense: Acknowledge boundaries candidly, cite your error-analysis evidence, and frame limitations as concrete future work.',
        checklist: [
            'Prepare 3–4 backup slides (full hyperparameters, extra error examples, compute cost breakdown).',
            'Practice concise 45-second evidence-backed answers to methodological & agronomic questions.',
            'Verify all claims match exact numbers in your tables and live repository.'
        ]
    }
};

function renderM4ResearchGuide(topicId) {
    const rp = m4ResearchPerspectives[topicId];
    if (!rp) return '';

    const checklistHtml = rp.checklist.map(item => `<li>${item}</li>`).join('');

    return `
    <div class="m5-ieee-wrapper m4-research-wrapper">
        <div class="m5-guide-card m4-research-card">
            <div class="m5-card-header">
                <h2><i class="fas fa-microscope"></i> Research Perspective &amp; IEEE Publication Lens</h2>
                <span class="m5-badge m4-badge-research"><i class="fas fa-flask"></i> ${rp.stage}</span>
            </div>

            <div class="m4-research-banner">
                <div class="label">Why This Stage Matters for Publishable Research</div>
                <div class="focus-text">${rp.researchFocus}</div>
            </div>

            <div class="m5-detail-grid">
                <div class="m5-detail-box">
                    <h4><i class="fas fa-question-circle" style="color:#0369a1;"></i> Guiding Research Question</h4>
                    <p>${rp.researchQuestion}</p>
                </div>
                <div class="m5-detail-box">
                    <h4><i class="fas fa-vial" style="color:#047857;"></i> Scientific Rigor &amp; Methodology</h4>
                    <p>${rp.methodology}</p>
                </div>
                <div class="m5-detail-box">
                    <h4><i class="fas fa-file-alt" style="color:#1e40af;"></i> IEEE Paper Section Mapping</h4>
                    <p><strong>Target Section:</strong> ${rp.ieeeSection}</p>
                    <p style="margin-top:0.4rem;"><strong>Paper Artifact:</strong> ${rp.ieeeArtifact}</p>
                </div>
                <div class="m5-detail-box m4-trap-box">
                    <h4><i class="fas fa-shield-alt" style="color:#b45309;"></i> Reviewer Objection &amp; Defense</h4>
                    <p>${rp.reviewerTrap}</p>
                </div>
            </div>

            <div class="m4-research-checklist">
                <h4><i class="fas fa-tasks"></i> Research-Grade Action Checklist for This Topic</h4>
                <ul>${checklistHtml}</ul>
            </div>
        </div>
    </div>`;
}

if (typeof window !== 'undefined') {
    window.m4ResearchPerspectives = m4ResearchPerspectives;
    window.renderM4ResearchGuide = renderM4ResearchGuide;
}
