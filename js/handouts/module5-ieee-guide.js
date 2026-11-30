// Module 5: Detailed Project Understanding & IEEE Conference Publication Guide
// Covers all 71 Module 5 projects (m5-t1 through m5-t71)

const m5ProjectBlueprints = {
    'm5-t1': {
        paperTitle: 'A Containerized Lightweight Web Architecture for Real-Time Agricultural AI Model Serving and Farmer Advisory',
        domain: 'MLOps & Edge-to-Cloud Agricultural Deployment',
        conferences: 'IEEE INDICON, IEEE CONECCT, IEEE I2CT',
        problem: 'Trained agricultural AI models often remain confined to Jupyter notebooks and fail to reach farmers due to high inference latency, dependency conflicts, and lack of mobile-friendly interfaces.',
        dataset: 'Trained model artifacts (e.g., PlantVillage CNN or Crop Recommendation Random Forest) + 500 simulated concurrent farmer request logs for load testing.',
        method: 'Streamlit/Gradio frontend + FastAPI inference backend packaged in multi-stage Docker containers with model quantization (ONNX/TFLite) and RESTful JSON endpoints.',
        baselines: 'Unoptimized Flask monolithic server, raw PyTorch/TF serving without quantization, and local notebook execution.',
        metrics: 'P95 Inference Latency (ms), Throughput (req/s), Docker Image Size (MB), Memory Footprint (MB), System Uptime (%).',
        figuresTables: 'Fig. 1: Containerized Deployment Architecture; Fig. 2: Latency vs. Concurrent Users Curve; Table I: Resource Footprint & Latency Comparison (Native vs. Docker vs. ONNX).',
        keywords: 'Agricultural AI Deployment, MLOps, Dockerization, Model Quantization, Streamlit, Decision Support System'
    },
    'm5-t2': {
        paperTitle: 'Fuzzy-ML Hybrid Smart Irrigation Control Using Multi-Sensor Soil Moisture and Evapotranspiration Fusion',
        domain: 'IoT & Precision Irrigation',
        conferences: 'IEEE Sensors, IEEE INDICON, IEEE GHTC',
        problem: 'Fixed-schedule flood or drip irrigation wastes 30–50% of agricultural water and causes root hypoxia when soil moisture, temperature, and evapotranspiration (ET0) dynamics are ignored.',
        dataset: 'IoT soil moisture, ambient temperature, humidity, and solar radiation time-series (e.g., Kaggle Smart Irrigation Dataset or ESP32 + DHT22 + capacitive sensor logs over 30–60 days).',
        method: 'Sensor fusion (Kalman filtering) + Random Forest/XGBoost soil moisture depletion predictor coupled with a Fuzzy Logic/PID solenoid valve controller.',
        baselines: 'Timer-based fixed irrigation, simple threshold-based relay control, and standalone Linear Regression.',
        metrics: 'Water Saved (%), Soil MoistureRMSE (%), Irrigation Decision Accuracy (%), Crop Water Productivity (kg/m³).',
        figuresTables: 'Fig. 1: IoT Sensor-Actuator Control Loop; Fig. 2: Soil Moisture Trajectory Under Fixed vs. AI Control; Table I: Water Consumption & Yield Proxy Comparison.',
        keywords: 'Smart Irrigation, IoT Sensor Fusion, Fuzzy Logic, Evapotranspiration, Precision Agriculture, Water Conservation'
    },
    'm5-t3': {
        paperTitle: 'Low-Latency RESTful Microservice for Multi-Crop Foliar Disease Diagnosis Using Lightweight CNNs',
        domain: 'Computer Vision & Cloud APIs',
        conferences: 'IEEE ICACCS, IEEE CONECCT, IEEE I2CT',
        problem: 'Smallholder farmers lack timely access to plant pathologists, and heavy deep learning models cannot run smoothly over low-bandwidth rural mobile networks.',
        dataset: 'PlantVillage (54,306 leaf images across 38 classes) + field-captured augmented images under varied lighting.',
        method: 'MobileNetV3 / EfficientNet-B0 fine-tuned with transfer learning, exported to TFLite/ONNX, and served via FastAPI with Swagger/OpenAPI validation and image compression.',
        baselines: 'ResNet-50, VGG-16, and standard CNN trained from scratch.',
        metrics: 'Classification Accuracy (%), Macro-F1 Score, API Response Latency (ms), Model Size (MB), Top-3 Accuracy (%).',
        figuresTables: 'Fig. 1: FastAPI Inference Pipeline; Fig. 2: Normalized Confusion Matrix; Table I: Accuracy vs. Model Size & Latency Across Backbones.',
        keywords: 'Crop Disease Detection, FastAPI, MobileNetV3, Transfer Learning, REST API, Precision Plant Pathology'
    },
    'm5-t4': {
        paperTitle: 'Interactive Spatio-Temporal Agricultural Commodity Price Forecasting and Volatility Dashboard Using Ensemble Time-Series Models',
        domain: 'Agri-Economics & Time-Series Forecasting',
        conferences: 'IEEE INDICON, IEEE BigData, IEEE ICACCS',
        problem: 'Price volatility and information asymmetry across regional mandis (APMC markets) force farmers into distress sales without visibility into short-term price trends.',
        dataset: 'Agmarknet / Government Open Data daily commodity arrival and modal price records (minimum 3–5 years across multiple markets and crops).',
        method: 'Seasonal decomposition + Prophet/SARIMA + LSTM/XGBoost hybrid forecasting served through an interactive Plotly/Streamlit market intelligence dashboard.',
        baselines: 'Historical Moving Average, ARIMA, and standalone Linear Regression.',
        metrics: 'MAPE (%), RMSE (INR/quintal), MAE, Directional Trend Accuracy (%).',
        figuresTables: 'Fig. 1: Dashboard & Forecasting Architecture; Fig. 2: Actual vs. Predicted Mandi Price Curves; Table I: Multi-Horizon Forecasting Error (7-day, 15-day, 30-day).',
        keywords: 'Agricultural Price Forecasting, Market Intelligence, LSTM, Prophet, Time-Series Analysis, Agmarknet'
    },
    'm5-t5': {
        paperTitle: 'Data-Driven Soil NPK and Micronutrient Estimation Using Ensemble Regression and Physicochemical Feature Engineering',
        domain: 'Soil Informatics & Machine Learning',
        conferences: 'IEEE Agro-Geoinformatics, IEEE CONECCT, IEEE INDICON',
        problem: 'Laboratory soil chemical testing is expensive and slow, delaying site-specific fertilizer recommendations and causing NPK over-application.',
        dataset: 'Regional Soil Health Card / Kaggle Crop & Soil NPK datasets (N, P, K, pH, EC, OC, moisture, temperature, crop type; 1,000+ samples).',
        method: 'Polynomial & ratio feature engineering (N:P, P:K, pH-EC interactions) with Random Forest, Gradient Boosting, and CatBoost regressors/classifiers.',
        baselines: 'Multiple Linear Regression, Support Vector Regression (SVR), and Decision Tree.',
        metrics: 'R² Score, RMSE (kg/ha), MAE, Fertilizer Recommendation Match Rate (%).',
        figuresTables: 'Fig. 1: Feature Importance (SHAP/MDI) Plot; Fig. 2: Predicted vs. Lab-Measured Nutrient Scatter Plot; Table I: Model Benchmark Across N, P, K Targets.',
        keywords: 'Soil Nutrient Prediction, NPK Estimation, Gradient Boosting, SHAP, Precision Fertilization, Soil Health'
    },
    'm5-t6': {
        paperTitle: 'Real-Time Crop-Weed Discrimination for Targeted Herbicide Spraying Using YOLOv8 and Edge Inference',
        domain: 'Computer Vision & Autonomous Weeding',
        conferences: 'IEEE ICRA/IROS Workshops, IEEE INDICON, IEEE ICACCS',
        problem: 'Broadcast herbicide spraying wastes chemicals, contaminates groundwater, and promotes herbicide-resistant weeds.',
        dataset: 'DeepWeeds / CropAndWeed / CWFID annotated bounding-box datasets (minimum 2,000+ images across crop and weed species).',
        method: 'YOLOv8n/YOLOv8s trained with mosaic & color-jitter augmentation, benchmarked on FP16/INT8 TensorRT or ONNX Runtime for real-time sprayer actuation.',
        baselines: 'Faster R-CNN, SSD-MobileNet, and YOLOv5n.',
        metrics: 'mAP@0.5, mAP@0.5:0.95, Precision, Recall, Inference Speed (FPS), Estimated Herbicide Reduction (%).',
        figuresTables: 'Fig. 1: Real-Time Weed Detection Pipeline; Fig. 2: Precision-Recall Curves & Qualitative Detections; Table I: Detector Accuracy vs. FPS Comparison.',
        keywords: 'Weed Detection, YOLOv8, Object Detection, Precision Spraying, Edge AI, Smart Farming'
    },
    'm5-t7': {
        paperTitle: 'Automated Post-Harvest Fruit Maturity Grading via HSV-Lab Color Space Fusion and Lightweight Deep Networks',
        domain: 'Post-Harvest Automation & Computer Vision',
        conferences: 'IEEE I2CT, IEEE CONECCT, IEEE Sensors',
        problem: 'Manual visual sorting of harvested fruits is subjective, inconsistent, and leads to post-harvest spoilage during transit and storage.',
        dataset: 'Fruits-360 / Kaggle Fruit Ripeness / custom-captured multi-angle fruit dataset categorized into Unripe, Ripe, and Overripe/Defective.',
        method: 'Hybrid color-histogram (HSV + CIE Lab*) feature extraction combined with a fine-tuned MobileNetV2/ResNet-18 classifier.',
        baselines: 'RGB-only threshold classifier, SVM with color moments, and basic 3-layer CNN.',
        metrics: 'Overall Accuracy (%), Per-Class F1-Score, Cohen’s Kappa, Sorting Throughput (images/sec).',
        figuresTables: 'Fig. 1: Imaging Chamber & Grading Pipeline; Fig. 2: CIE Lab* Chromaticity Distribution by Ripeness Stage; Table I: Confusion Matrix & Classifier Comparison.',
        keywords: 'Fruit Maturity Grading, Post-Harvest Quality, Color Space Analysis, MobileNetV2, Automated Sorting'
    },
    'm5-t8': {
        paperTitle: 'Hybrid PID and Model Predictive Climate Control for Energy-Efficient Protected Greenhouse Cultivation',
        domain: 'Control Systems & Protected Agriculture',
        conferences: 'IEEE INDICON, IEEE ICACCS, IEEE Sensors',
        problem: 'Greenhouse microclimates experience rapid thermal and humidity swings from solar radiation, causing crop stress and excessive HVAC energy use.',
        dataset: 'Greenhouse climate time-series (internal/external temp, RH, solar irradiance, vent/heater state) from IoT logs or thermodynamic simulation.',
        method: 'Autoregressive thermal model + PID/MPC controller tuned via Ziegler-Nichols or Bayesian Optimization for fan, shade, and misting actuation.',
        baselines: 'Manual thermostat on/off hysteresis control and un-tuned PID controller.',
        metrics: 'Temperature Settling Time (min), Overshoot (°C), Steady-State Error (°C), Energy Consumption Reduction (%).',
        figuresTables: 'Fig. 1: Greenhouse Thermodynamic Feedback Loop; Fig. 2: Step Response & Disturbance Rejection Curves; Table I: Control Performance & Energy Metrics.',
        keywords: 'Greenhouse Climate Control, PID Controller, Model Predictive Control, Microclimate Modeling, Protected Cultivation'
    },
    'm5-t9': {
        paperTitle: 'Vision-Guided Inverse Kinematics and Collision-Free Path Planning for Autonomous Fruit Harvesting Manipulators',
        domain: 'Agricultural Robotics & Manipulation',
        conferences: 'IEEE ICRA, IEEE INDICON, IEEE CONECCT',
        problem: 'Labor shortages during peak harvest windows cause ripe fruit loss, while rigid robotic grippers risk bruising delicate produce or colliding with branches.',
        dataset: '3D fruit coordinates from RGB-D (RealSense) simulation + synthetic orchard obstacle maps (branches/foliage).',
        method: 'RGB-D fruit localization + Damped Least Squares Inverse Kinematics + RRT*/A* collision-free end-effector trajectory planning with force-limited gripper logic.',
        baselines: 'Straight-line Cartesian interpolation and standard Jacobian Transpose IK without obstacle avoidance.',
        metrics: 'Harvest Success Rate (%), Path Length Ratio, Planning Time (ms), Collision/Damage Rate (%).',
        figuresTables: 'Fig. 1: Manipulator Kinematic & Vision Pipeline; Fig. 2: 3D Collision-Free Trajectory Plot; Table I: Planner Success Rate & Execution Time.',
        keywords: 'Agricultural Robotics, Inverse Kinematics, Path Planning, Fruit Harvesting, RGB-D Perception'
    },
    'm5-t10': {
        paperTitle: 'Energy-Aware Coverage Path Planning for Agricultural Spraying UAVs Using Modified A* and Battery Constraints',
        domain: 'UAVs & Autonomous Aerial Systems',
        conferences: 'IEEE ICUAS, IEEE INDICON, IEEE Agro-Geoinformatics',
        problem: 'Irregular farm boundaries, static obstacles (trees/poles), and limited LiPo battery endurance cause incomplete drone spraying missions.',
        dataset: 'GeoJSON/polygon farm field grids with obstacle coordinates, wind vector, and UAV payload/battery discharge parameters.',
        method: 'Boustrophedon cellular decomposition + Modified A* / Genetic Algorithm waypoint sequencing with battery-aware return-to-home (RTH) refuel splits.',
        baselines: 'Naive lawnmower sweep and standard Dijkstra without turn-penalty or battery constraints.',
        metrics: 'Field Coverage (%), Total Flight Distance (m), Number of Turns, Energy Consumed (Wh), Compute Time (ms).',
        figuresTables: 'Fig. 1: Field Grid & Planned UAV Trajectory; Fig. 2: Energy Consumption vs. Turn Count; Table I: Coverage & Battery Efficiency Comparison.',
        keywords: 'UAV Path Planning, Precision Agriculture, A* Algorithm, Coverage Optimization, Battery Management'
    },
    'm5-t11': {
        paperTitle: 'Wearable Tri-Axial Accelerometer and Anomaly Detection Framework for Early Livestock Illness Monitoring',
        domain: 'Precision Livestock Farming & IoT',
        conferences: 'IEEE Sensors, IEEE INDICON, IEEE GHTC',
        problem: 'Subclinical mastitis, lameness, and heat stress in dairy cattle reduce milk yield and spread disease before farmers notice visible symptoms.',
        dataset: 'Wearable collar/ear-tag tri-axial accelerometer, body temperature, and rumination time-series (public cattle activity datasets or simulated sensor streams).',
        method: 'Sliding-window statistical/FFT feature extraction + Isolation Forest / LSTM Autoencoder for behavioral anomaly detection.',
        baselines: 'Static threshold alerts, One-Class SVM, and K-Means clustering.',
        metrics: 'Anomaly Detection F1-Score, Precision, Recall, False Alarm Rate (%), Early Lead Time (hours).',
        figuresTables: 'Fig. 1: Wearable Telemetry & Anomaly Pipeline; Fig. 2: Reconstruction Error / Anomaly Score Timeline; Table I: Detector Performance Comparison.',
        keywords: 'Precision Livestock Farming, Anomaly Detection, Wearable Sensors, Isolation Forest, Animal Health'
    },
    'm5-t12': {
        paperTitle: 'Hyper-Local Short-Term Agricultural Weather Forecasting and Frost/Heatwave Alert System Using Hybrid LSTM',
        domain: 'Agri-Meteorology & Time-Series AI',
        conferences: 'IEEE IGARSS, IEEE CONECCT, IEEE INDICON',
        problem: 'Regional meteorological forecasts lack farm-level spatial granularity, leaving farmers unprepared for sudden micro-climatic rain, frost, or heatwaves.',
        dataset: 'NASA POWER / OpenWeatherMap / IMD historical hourly/daily temperature, rainfall, wind, and humidity records (5+ years).',
        method: 'Multi-variate sliding-window Stacked LSTM / GRU fused with live weather API feeds and automated SMS/Telegram threshold alerts.',
        baselines: 'Persistence baseline, ARIMA, and Multi-Layer Perceptron (MLP).',
        metrics: 'Temperature RMSE (°C), Rainfall Event F1-Score, MAE, Alert Lead Time (hours).',
        figuresTables: 'Fig. 1: Live API + LSTM Forecasting Architecture; Fig. 2: 24h/72h Forecast vs. Ground Truth; Table I: Multi-Model Weather Error Comparison.',
        keywords: 'Agricultural Weather Forecasting, LSTM, NASA POWER, Early Warning System, Microclimate'
    },
    'm5-t13': {
        paperTitle: 'Knowledge-Driven and Machine Learning Hybrid Crop Rotation Recommender for Soil Nitrogen Restoration',
        domain: 'Agronomic Decision Support Systems',
        conferences: 'IEEE INDICON, IEEE I2CT, IEEE ICACCS',
        problem: 'Continuous monocropping depletes soil organic carbon and nitrogen while increasing soil-borne pest pressure.',
        dataset: 'Agronomic crop-soil compatibility matrices, legume N-fixation rates, seasonal calendars, and historical yield/soil datasets.',
        method: 'Rule-based agronomic constraint engine (legume-cereal rotation, pest-break rules) combined with Random Forest suitability scoring.',
        baselines: 'Pure rule-based expert system and un-constrained profit-only crop selection.',
        metrics: 'Soil Nitrogen Balance Gain (kg/ha), Rule Compliance Rate (%), Top-3 Recommendation Relevance, Projected Net Profit (INR/ha).',
        figuresTables: 'Fig. 1: Hybrid Rule + ML Recommender Flow; Fig. 2: Multi-Season Soil N Trajectory; Table I: Monocrop vs. Recommended Rotation Outcomes.',
        keywords: 'Crop Rotation, Expert Systems, Sustainable Agriculture, Soil Restoration, Decision Support'
    },
    'm5-t14': {
        paperTitle: 'Retrieval-Augmented Generation (RAG) Multilingual Agronomic Advisory Chatbot Grounded in Verified Extension Manuals',
        domain: 'Natural Language Processing & GenAI',
        conferences: 'IEEE ICACCS, IEEE CONECCT, IEEE INDICON',
        problem: 'Generic LLMs hallucinate pesticide dosages and crop advisories, while farmers need accurate, verifiable answers from agricultural university manuals.',
        dataset: 'ICAR / UAS GKVK Package of Practices PDFs, crop pest advisories, and 100+ curated farmer Q&A evaluation pairs.',
        method: 'Document chunking + sentence-transformer embeddings + FAISS/Chroma vector retrieval + grounded LLM prompt synthesis with citation tracking.',
        baselines: 'Zero-shot LLM without retrieval, TF-IDF keyword FAQ matcher.',
        metrics: 'Faithfulness / Groundedness Score, Answer Relevance (RAGAS), Retrieval Recall@5, Mean Response Latency (s).',
        figuresTables: 'Fig. 1: RAG Pipeline Architecture; Fig. 2: Grounded vs. Zero-Shot Hallucination Comparison; Table I: Retrieval & Generation Quality Metrics.',
        keywords: 'Retrieval-Augmented Generation, Agricultural Chatbot, NLP, FAISS, Extension Advisory, Hallucination Reduction'
    },
    'm5-t15': {
        paperTitle: 'Multi-Temporal Sentinel-2 NDVI/EVI Fusion and Gradient Boosting for Regional Crop Yield Estimation',
        domain: 'Remote Sensing & Geospatial AI',
        conferences: 'IEEE IGARSS, IEEE Agro-Geoinformatics, IEEE INDICON',
        problem: 'Ground-based crop cutting experiments for yield estimation are costly, delayed, and lack district-wide spatial resolution.',
        dataset: 'Sentinel-2 / MODIS multi-spectral bands (NDVI, EVI, NDWI) + district-level historical crop yield statistics (ICRISAT/DES).',
        method: 'Cloud-masked temporal vegetation index compositing (phenology peak features) + XGBoost/Random Forest spatial yield regression.',
        baselines: 'Peak-NDVI Linear Regression and Ridge Regression.',
        metrics: 'Yield R², RMSE (tons/ha), MAPE (%), Spatial Cross-Validation R².',
        figuresTables: 'Fig. 1: Satellite-to-Yield Pipeline; Fig. 2: Phenological NDVI Curve & Predicted Yield Map; Table I: Model Accuracy Across Growing Stages.',
        keywords: 'Remote Sensing, Sentinel-2, NDVI, Crop Yield Estimation, XGBoost, Geospatial Analytics'
    },
    'm5-t16': {
        paperTitle: 'Mixed-Integer Linear Programming for Perishable Agricultural Cold-Chain Routing and Post-Harvest Loss Minimization',
        domain: 'Operations Research & Agri-Logistics',
        conferences: 'IEEE INDICON, IEEE IEEM, IEEE CONECCT',
        problem: 'Inefficient farm-to-mandi logistics and lack of cold-chain routing cause 15–25% spoilage of perishable horticultural produce.',
        dataset: 'Synthetic/regional farm cluster coordinates, cold-storage capacities, vehicle fleet limits, and perishable decay rates.',
        method: 'Mixed-Integer Linear Programming (MILP) / PuLP or OR-Tools Capacitated Vehicle Routing Problem with Time Windows (CVRPTW) & spoilage penalty.',
        baselines: 'Nearest-neighbor greedy dispatch and un-capacitated distance-only routing.',
        metrics: 'Total Logistics Cost (INR), Post-Harvest Spoilage Rate (%), Fleet Utilization (%), Total Route Distance (km).',
        figuresTables: 'Fig. 1: Farm-Hub-Market Network Graph; Fig. 2: Optimized vs. Greedy Route Map; Table I: Cost & Spoilage Reduction Summary.',
        keywords: 'Agri-Supply Chain, MILP, Vehicle Routing, Post-Harvest Loss, Logistics Optimization'
    },
    'm5-t17': {
        paperTitle: 'Digital Twin and Predictive Water Chemistry Monitoring for Automated NFT Hydroponic Farming',
        domain: 'Controlled Environment Agriculture & IoT',
        conferences: 'IEEE Sensors, IEEE I2CT, IEEE INDICON',
        problem: 'Rapid pH and Electrical Conductivity (EC) drift in recirculating hydroponic reservoirs stunts nutrient uptake within hours if unmonitored.',
        dataset: 'IoT reservoir telemetry (pH, EC, water temp, dissolved oxygen, ambient RH) across crop growth stages.',
        method: 'Digital twin state estimator + anomaly/drift forecasting (Random Forest / ARIMA) with automated peristaltic dosing alerts.',
        baselines: 'Manual daily strip testing and static threshold alarms.',
        metrics: 'pH/EC Forecast RMSE, Time-in-Optimal-Zone (%), Nutrient Solution Waste Reduction (%), Drift Detection Lead Time (min).',
        figuresTables: 'Fig. 1: Hydroponic Digital Twin Architecture; Fig. 2: pH/EC Stabilization Trajectory; Table I: Nutrient Stability & Yield Comparison.',
        keywords: 'Hydroponics, Digital Twin, Water Chemistry, pH/EC Control, Smart Farming, IoT'
    },
    'm5-t18': {
        paperTitle: 'Automated Sticky-Trap Insect Counting and Economic Threshold Alerting Using Density-Aware Object Detection',
        domain: 'Computer Vision & Integrated Pest Management',
        conferences: 'IEEE ICACCS, IEEE INDICON, IEEE CONECCT',
        problem: 'Manual counting of tiny pests (whiteflies, thrips, aphids) on yellow sticky traps is tedious and error-prone, delaying IPM interventions.',
        dataset: 'Annotated yellow sticky-trap images (e.g., IP102 / custom high-res trap photos with bounding-box or point annotations).',
        method: 'SAHI (Slicing Aided Hyper Inference) + YOLOv8/Faster R-CNN for small dense insect detection and Economic Threshold Level (ETL) alerting.',
        baselines: 'Standard full-image YOLOv8 without slicing and OpenCV blob-counting.',
        metrics: 'Counting MAE, Counting RMSE, Detection mAP@0.5, R² vs. Manual Expert Count.',
        figuresTables: 'Fig. 1: Sliced Trap Detection Pipeline; Fig. 2: Predicted vs. Manual Pest Count Scatter Plot; Table I: Small-Object Detection Benchmark.',
        keywords: 'Pest Monitoring, Sticky Traps, Small Object Detection, SAHI, Integrated Pest Management'
    },
    'm5-t19': {
        paperTitle: 'Machine Learning-Based Agricultural Irrigation Water Quality Indexing (WQI) and Salinity Hazard Classifier',
        domain: 'Water Informatics & Environmental AI',
        conferences: 'IEEE GHTC, IEEE INDICON, IEEE I2CT',
        problem: 'Using saline or contaminated borewell/canal water degrades soil structure and reduces crop germination without real-time WQI assessment.',
        dataset: 'Physicochemical water samples (pH, TDS, EC, Na+, Ca2+, Mg2+, SAR, nitrates; 500+ samples from CGWB/Kaggle).',
        method: 'Weighted Arithmetic WQI computation + Random Forest / SVM multi-class suitability classifier (Excellent, Good, Poor, Unsuitable).',
        baselines: 'Single-parameter EC threshold check and Logistic Regression.',
        metrics: 'Classification Accuracy (%), Macro-F1, WQI Regression R², RMSE.',
        figuresTables: 'Fig. 1: WQI Computation & Classification Workflow; Fig. 2: Feature Correlation Heatmap (SAR/EC/TDS); Table I: Classifier Accuracy Comparison.',
        keywords: 'Water Quality Index, Irrigation Suitability, Salinity Hazard, Random Forest, Environmental Monitoring'
    },
    'm5-t20': {
        paperTitle: 'Multi-Objective Genetic Algorithm (NSGA-II) for Resource-Constrained Crop Scheduling and Profit Maximization',
        domain: 'Evolutionary Computation & Farm Planning',
        conferences: 'IEEE CEC, IEEE INDICON, IEEE CONECCT',
        problem: 'Farmers must simultaneously optimize net profit, water availability, labor limits, and soil fertility across multiple plots and seasons.',
        dataset: 'Regional crop water requirements, market returns, labor-days/ha, land area, and seasonal water budget constraints.',
        method: 'NSGA-II / Genetic Algorithm with chromosome encoding of plot-crop-season assignments and penalty functions for water/land violations.',
        baselines: 'Greedy profit-first heuristic and single-objective Linear Programming.',
        metrics: 'Net Profit (INR), Water Budget Utilization (%), Pareto Front Hypervolume, Convergence Generations.',
        figuresTables: 'Fig. 1: GA Chromosome Encoding & Flowchart; Fig. 2: Pareto Front (Profit vs. Water Use) & Convergence Curve; Table I: Greedy vs. GA Allocation.',
        keywords: 'Genetic Algorithm, NSGA-II, Crop Scheduling, Multi-Objective Optimization, Resource Allocation'
    },
    'm5-t21': {
        paperTitle: 'Vibration and Thermal Telemetry-Based Predictive Maintenance for Agricultural Tractors Using Ensemble Classifiers',
        domain: 'Agri-Machinery & Predictive Maintenance',
        conferences: 'IEEE PHM, IEEE INDICON, IEEE ICACCS',
        problem: 'Unexpected tractor and harvester breakdowns during narrow sowing or harvesting windows cause severe financial losses.',
        dataset: 'Multi-sensor machinery telemetry (tri-axial vibration RMS/FFT, engine oil temp, RPM, load; NASA/CWRU bearing or simulated tractor logs).',
        method: 'Time-frequency feature extraction (RMS, kurtosis, spectral peaks) + Random Forest / XGBoost fault & Remaining Useful Life (RUL) predictor.',
        baselines: 'Static vibration threshold alarm and Decision Tree.',
        metrics: 'Fault Detection F1-Score, ROC-AUC, False Positive Rate (%), Early Warning Lead Time.',
        figuresTables: 'Fig. 1: Machinery Telemetry Pipeline; Fig. 2: Healthy vs. Faulty Spectral Signature & ROC Curve; Table I: Fault Classifier Benchmark.',
        keywords: 'Predictive Maintenance, Agricultural Machinery, Vibration Analysis, Random Forest, Fault Diagnosis'
    },
    'm5-t22': {
        paperTitle: 'Non-Destructive Leaf Area Index (LAI) Estimation from Smartphone Canopy Imagery Using HSV-ExG Segmentation',
        domain: 'Plant Phenotyping & Computer Vision',
        conferences: 'IEEE Agro-Geoinformatics, IEEE I2CT, IEEE INDICON',
        problem: 'Optical LAI meters (e.g., LAI-2200) are expensive for smallholder farms, limiting routine canopy growth and nitrogen-status tracking.',
        dataset: 'Top-down nadir canopy RGB images across growth stages paired with ground-truth LAI measurements or Beer-Lambert gap-fraction reference.',
        method: 'HSV + Excess Green (ExG = 2G-R-B) adaptive thresholding with morphological filtering and Beer-Lambert exponential LAI calibration.',
        baselines: 'Simple green-channel thresholding and fixed-threshold RGB segmentation.',
        metrics: 'LAI R², RMSE (m²/m²), MAE, Segmentation IoU (%).',
        figuresTables: 'Fig. 1: Canopy Segmentation Pipeline; Fig. 2: Original vs. Segmented Mask & LAI Calibration Curve; Table I: Method Accuracy vs. Lighting Conditions.',
        keywords: 'Leaf Area Index, Canopy Segmentation, Excess Green Index, OpenCV, High-Throughput Phenotyping'
    },
    'm5-t23': {
        paperTitle: 'Machine Learning-Based Seed Viability and Germination Rate Prediction Under Variable Storage and Thermal Regimes',
        domain: 'Seed Technology & Predictive Analytics',
        conferences: 'IEEE CONECCT, IEEE INDICON, IEEE ICACCS',
        problem: 'Standard laboratory germination tests take 7–14 days and destroy seed samples, delaying seed-lot quality certification.',
        dataset: 'Seed lot attributes (temperature, moisture %, seed age, 100-seed weight, electrical conductivity) with germination binary/rate labels.',
        method: 'Random Forest / Gradient Boosting classification and regression with permutation feature importance and partial dependence analysis.',
        baselines: 'Logistic Regression and standard Decision Tree.',
        metrics: 'Accuracy (%), ROC-AUC, Germination % RMSE, Brier Score.',
        figuresTables: 'Fig. 1: Seed Viability Modeling Workflow; Fig. 2: Feature Importance & Partial Dependence Plots; Table I: Classifier Performance Comparison.',
        keywords: 'Seed Germination, Viability Prediction, Random Forest, Feature Importance, Seed Quality Testing'
    },
    'm5-t24': {
        paperTitle: 'Automated Pollinator Activity and Species Richness Monitoring in Orchards Using Lightweight Object Detection',
        domain: 'Ecological Informatics & Computer Vision',
        conferences: 'IEEE Sensors, IEEE INDICON, IEEE IGARSS',
        problem: 'Declining bee and butterfly populations threaten orchard pollination, yet manual field observation is labor-intensive and disturbs pollinators.',
        dataset: 'Time-lapse flower-patch camera frames containing bees, hoverflies, and butterflies (e.g., Pollinator/iNaturalist subset).',
        method: 'YOLOv8n trained for small-insect detection + frame-wise temporal aggregation to compute visitation rate and Shannon Diversity Index.',
        baselines: 'Motion-detection background subtraction and Faster R-CNN.',
        metrics: 'Detection mAP@0.5, Species Classification F1-Score, Visitation Count MAE, Shannon Index Error.',
        figuresTables: 'Fig. 1: Orchard Camera & Detection Pipeline; Fig. 2: Hourly Pollinator Activity Profile; Table I: Species-Wise Precision & Recall.',
        keywords: 'Pollinator Monitoring, Object Detection, Biodiversity Metrics, YOLOv8, Smart Orchard'
    },
    'm5-t25': {
        paperTitle: 'Multi-Sensor Compost Maturity Classification Using IoT Gas-Thermal Profiles and Support Vector Machines',
        domain: 'Waste-to-Wealth & IoT Analytics',
        conferences: 'IEEE GHTC, IEEE INDICON, IEEE I2CT',
        problem: 'Applying immature compost immobilizes soil nitrogen and introduces phytotoxins, while lab C:N ratio testing is slow.',
        dataset: 'Compost pile telemetry (core temperature, moisture, NH3/CO2/CH4 gas sensors, pH, days elapsed) labeled as Active, Curing, or Mature.',
        method: 'Standardized multi-sensor feature fusion + SVM (RBF) / Random Forest maturity classifier with C:N proxy correlation.',
        baselines: 'Temperature-only heuristic and Naive Bayes.',
        metrics: 'Classification Accuracy (%), Macro-F1, Cohen’s Kappa, Misclassification Rate on Immature Samples.',
        figuresTables: 'Fig. 1: Composting Probe & Classification Pipeline; Fig. 2: Temperature & Gas Evolution Over 45 Days; Table I: Classifier Benchmark.',
        keywords: 'Compost Maturity, IoT Sensors, Support Vector Machine, Circular Agriculture, Organic Farming'
    },
    'm5-t26': {
        paperTitle: 'Solar-Integrated Farm Microgrid Energy Forecasting and Pump Load Scheduling Using LSTM and Mixed-Integer Optimization',
        domain: 'Smart Agri-Energy & Optimization',
        conferences: 'IEEE PES/INDICON, IEEE CONECCT, IEEE GHTC',
        problem: 'Unscheduled irrigation pumping during peak tariff hours or low solar irradiance increases diesel/grid costs for farms.',
        dataset: 'Farm solar PV generation, pump load profiles, time-of-use electricity tariffs, and irrigation demand schedules.',
        method: 'LSTM solar generation forecaster + MILP load-shifting scheduler to align pumping with peak solar hours.',
        baselines: 'Unscheduled on-demand pumping and rule-based midday timer.',
        metrics: 'Energy Cost Reduction (%), Solar Self-Consumption Ratio (%), Forecast RMSE (kW).',
        figuresTables: 'Fig. 1: Solar-Pump Microgrid Architecture; Fig. 2: 24-Hour Load Shifting Profile; Table I: Tariff Cost & Solar Utilization Comparison.',
        keywords: 'Farm Energy Optimization, Solar Microgrid, Load Scheduling, LSTM, Sustainable Agriculture'
    },
    'm5-t27': {
        paperTitle: 'Rapid Milk Adulteration Detection and Fat-Protein Estimation via NIR Spectroscopy and Chemometric Machine Learning',
        domain: 'Dairy Technology & Chemometrics',
        conferences: 'IEEE Sensors, IEEE INDICON, IEEE ICACCS',
        problem: 'Milk adulteration (urea, starch, water, detergent) at collection centers threatens public health and causes unfair pricing.',
        dataset: 'Milk spectroscopy / physicochemical dataset (fat %, SNF %, density, conductivity, NIR absorbance wavelengths, adulteration labels).',
        method: 'Savitzky-Golay spectral smoothing + PCA dimensionality reduction + PLSR (for fat/protein) and SVM/Random Forest (for adulterant detection).',
        baselines: 'Raw lactometer density check and un-preprocessed KNN.',
        metrics: 'Adulteration Detection Accuracy (%), Sensitivity/Specificity (%), Fat/Protein R² and RMSE (%).',
        figuresTables: 'Fig. 1: Spectral Preprocessing & Classification Pipeline; Fig. 2: PCA Score Plot of Pure vs. Adulterated Milk; Table I: Multi-Adulterant Detection Metrics.',
        keywords: 'Milk Quality, Adulteration Detection, NIR Spectroscopy, Chemometrics, Dairy Informatics'
    },
    'm5-t28': {
        paperTitle: 'Multi-Spectral Satellite Crop Residue Burning Detection and Regional Air Quality Impact Correlation Using Thermal Anomalies',
        domain: 'Earth Observation & Environmental AI',
        conferences: 'IEEE IGARSS, IEEE Agro-Geoinformatics, IEEE INDICON',
        problem: 'Post-harvest stubble burning degrades regional air quality (PM2.5) and destroys soil organic matter, requiring rapid hotspot tracking.',
        dataset: 'VIIRS/MODIS active fire thermal anomalies + Sentinel-2 NBR (Normalized Burn Ratio) + CPCB ground PM2.5 stations.',
        method: 'Spatial-temporal clustering (DBSCAN) of thermal hotspots + Burn Area Index classification + Granger/lagged correlation with PM2.5.',
        baselines: 'Fixed Brightness Temperature threshold without NBR verification.',
        metrics: 'Burn Scar Detection F1-Score, IoU (%), Hotspot Precision (%), PM2.5 Correlation (R²).',
        figuresTables: 'Fig. 1: Satellite Thermal + NBR Detection Workflow; Fig. 2: Spatial Hotspot Map & PM2.5 Lag Plot; Table I: Detection Precision & False Alarm Rate.',
        keywords: 'Crop Residue Burning, Thermal Remote Sensing, VIIRS, Burn Ratio, Air Quality, Geospatial AI'
    },
    'm5-t29': {
        paperTitle: 'GPS-Guided Variable Rate Fertilizer Spreader Control Simulation Using Kriging Spatial Interpolation',
        domain: 'Precision Agriculture & Mechatronics',
        conferences: 'IEEE Agro-Geoinformatics, IEEE INDICON, IEEE CONECCT',
        problem: 'Uniform blanket fertilization over-applies nutrients in fertile zones and under-feeds deficient zones, lowering Fertilizer Use Efficiency.',
        dataset: 'Georeferenced grid soil sample points (Lat, Lon, N, P, K) + simulated tractor GPS trajectory and spreader flow-rate model.',
        method: 'Ordinary Kriging spatial interpolation to generate prescription maps + PID-simulated variable-rate actuator setpoint control.',
        baselines: 'Uniform blanket application and Inverse Distance Weighting (IDW) interpolation.',
        metrics: 'Spatial Interpolation RMSE (kg/ha), Fertilizer Saved (%), Target Application Error (%).',
        figuresTables: 'Fig. 1: Prescription Map Generation & Spreader Loop; Fig. 2: Kriging Nutrient Heatmap & Prescription Zones; Table I: Blanket vs. VRA Input Efficiency.',
        keywords: 'Variable Rate Application, Precision Fertilization, Kriging, Prescription Mapping, GPS Agriculture'
    },
    'm5-t30': {
        paperTitle: 'IoT-Enabled Aquaponics Water-Nutrient Balance Monitoring and Automated Fish Feeding Optimization',
        domain: 'Aquaponics & Smart Controlled Environments',
        conferences: 'IEEE Sensors, IEEE GHTC, IEEE INDICON',
        problem: 'Imbalances in ammonia/nitrite conversion or overfeeding in coupled fish-plant aquaponics rapidly cause fish mortality and plant chlorosis.',
        dataset: 'Aquaponics telemetry (water temp, pH, DO, ammonia, nitrate, turbidity, fish biomass) over multi-week cycles.',
        method: 'Regression/XGBoost water-quality state predictor + rule-ML hybrid feeding rate controller.',
        baselines: 'Fixed body-weight percentage feeding and manual water testing.',
        metrics: 'Ammonia Spike Prediction F1-Score, Feed Conversion Ratio (FCR), Water Quality Stability (%).',
        figuresTables: 'Fig. 1: Coupled Aquaponics Control Architecture; Fig. 2: Nitrate-Ammonia Dynamics Under AI Control; Table I: FCR & Mortality/Yield Comparison.',
        keywords: 'Aquaponics, IoT Monitoring, Water Chemistry, Automated Feeding, Sustainable Food Systems'
    },
    'm5-t31': {
        paperTitle: 'Automated Cereal Grain Quality Grading and Defect Detection Using Morphological Features and Convolutional Networks',
        domain: 'Food Quality & Computer Vision',
        conferences: 'IEEE ICACCS, IEEE I2CT, IEEE INDICON',
        problem: 'Manual inspection of rice/wheat lots for broken, chalky, or discolored grains at mandis is slow and prone to grading disputes.',
        dataset: 'High-resolution backlit grain images (broken, whole, discolored, foreign matter; e.g., Kaggle Rice Image Dataset + augmented defects).',
        method: 'Watershed segmentation for touching grains + morphological/color features + lightweight CNN (EfficientNet-B0) defect classifier.',
        baselines: 'Otsu thresholding + SVM and manual sieve/visual grading.',
        metrics: 'Grading Accuracy (%), Macro-F1, Broken-Grain Recall (%), Throughput (grains/sec).',
        figuresTables: 'Fig. 1: Backlit Imaging & Watershed Segmentation; Fig. 2: Confusion Matrix Across Grain Grades; Table I: Feature-SVM vs. CNN Benchmark.',
        keywords: 'Grain Quality Grading, Computer Vision, Watershed Segmentation, Defect Detection, Post-Harvest'
    },
    'm5-t32': {
        paperTitle: 'Stacking Ensemble Machine Learning Framework for Seasonal and Sub-Seasonal Agricultural Rainfall Forecasting',
        domain: 'Hydro-Meteorology & Ensemble Learning',
        conferences: 'IEEE IGARSS, IEEE CONECCT, IEEE INDICON',
        problem: 'Individual ML models struggle to capture non-linear monsoon interactions across pressure, humidity, wind shear, and sea-surface anomalies.',
        dataset: 'Regional meteorological station records (10–30 years of daily/monthly rainfall, temp, humidity, pressure, wind speed).',
        method: 'Two-level Stacking Ensemble (Random Forest + XGBoost + LightGBM base learners with Ridge/Logistic meta-learner) and SMOTE for extreme rain.',
        baselines: 'Single Decision Tree, standalone Random Forest, and Multiple Linear Regression.',
        metrics: 'Rainfall Amount RMSE (mm), R², Rainy-Day Classification F1-Score, Critical Success Index (CSI).',
        figuresTables: 'Fig. 1: Two-Level Stacking Architecture; Fig. 2: Observed vs. Predicted Monsoon Rainfall; Table I: Base Learners vs. Stacking Ensemble.',
        keywords: 'Rainfall Prediction, Stacking Ensemble, XGBoost, Monsoon Forecasting, Agricultural Planning'
    },
    'm5-t33': {
        paperTitle: 'Actuarial Crop Insurance Risk Scoring and Claim Likelihood Modeling Using Climate-Yield Anomaly Features',
        domain: 'Agri-FinTech & Risk Analytics',
        conferences: 'IEEE INDICON, IEEE BigData, IEEE CONECCT',
        problem: 'Static district-level crop insurance premiums misprice localized drought/flood risks and delay claim settlement.',
        dataset: 'Historical crop yield anomalies, Standardized Precipitation Index (SPI), soil type, and claim payout records.',
        method: 'Gradient Boosted Trees (XGBoost/LightGBM) with class-imbalance weighting + SHAP explainability for transparent risk-tier pricing.',
        baselines: 'Logistic Regression and historical average loss-cost ratio.',
        metrics: 'Claim Prediction ROC-AUC, PR-AUC, Brier Score, Expected Loss Calibration Error.',
        figuresTables: 'Fig. 1: Actuarial Risk Scoring Pipeline; Fig. 2: SHAP Summary Plot of Risk Drivers; Table I: Risk Tier Calibration & AUC Comparison.',
        keywords: 'Crop Insurance, Risk Modeling, XGBoost, SHAP, Agri-FinTech, Climate Anomaly'
    },
    'm5-t34': {
        paperTitle: 'Early Wilt Disease Detection via Canopy Thermal Infrared Imaging and Crop Water Stress Index (CWSI) Anomaly Modeling',
        domain: 'Thermal Remote Sensing & Plant Pathology',
        conferences: 'IEEE Sensors, IEEE IGARSS, IEEE INDICON',
        problem: 'Vascular wilt blocks xylem transport before visible leaf yellowing appears, making RGB-only detection too late to save the plant.',
        dataset: 'Paired RGB + Thermal IR canopy images with ambient air temperature and vapor pressure deficit (VPD) across healthy and inoculated plants.',
        method: 'CWSI computation from canopy-air temperature differential + Random Forest / CNN anomaly classifier for pre-symptomatic stress.',
        baselines: 'RGB-only greenness index (NDVI/ExG) and fixed canopy temperature threshold.',
        metrics: 'Early Detection Accuracy (%), Pre-Symptomatic Lead Time (days), F1-Score, False Positive Rate (%).',
        figuresTables: 'Fig. 1: Thermal-RGB Fusion Pipeline; Fig. 2: CWSI Progression in Healthy vs. Wilted Plants; Table I: RGB vs. Thermal Early Detection.',
        keywords: 'Wilt Disease, Thermal Imaging, CWSI, Pre-Symptomatic Detection, Plant Stress'
    },
    'm5-t35': {
        paperTitle: 'Authentication of Organic Versus Conventional Produce Using Vis-NIR Spectral Fingerprinting and Chemometric Classifiers',
        domain: 'Food Authenticity & Spectral AI',
        conferences: 'IEEE Sensors, IEEE I2CT, IEEE INDICON',
        problem: 'Premium organic produce faces widespread mislabeling fraud, and chemical residue lab assays are destructive and expensive.',
        dataset: 'Vis-NIR reflectance spectra or multi-element/phenolic chemical profiles of paired organic and conventional produce samples.',
        method: 'SNV/MSC spectral normalization + PLS-DA and RBF-SVM / Random Forest binary authentication.',
        baselines: 'PCA + Euclidean distance and un-normalized KNN.',
        metrics: 'Authentication Accuracy (%), Sensitivity, Specificity, ROC-AUC.',
        figuresTables: 'Fig. 1: Spectral Authentication Pipeline; Fig. 2: Mean Normalized Spectra & PLS-DA Loadings; Table I: Classifier Performance Across Preprocessing.',
        keywords: 'Organic Authentication, Spectral Fingerprinting, PLS-DA, Food Fraud Detection, Chemometrics'
    },
    'm5-t36': {
        paperTitle: 'Seasonal Agricultural Labor Demand Forecasting Using Crop-Calendar Encodings and Gradient Boosted Time Series',
        domain: 'Agri-Operations & Workforce Analytics',
        conferences: 'IEEE INDICON, IEEE IEEM, IEEE CONECCT',
        problem: 'Acute labor shortages during transplanting and harvesting peaks cause crop delays and wage spikes.',
        dataset: 'Historical farm/regional labor man-days, cropping area by crop type, phenological calendar stages, and rainfall logs.',
        method: 'Cyclical calendar encoding + lag features + LightGBM/XGBoost regression for weekly/monthly labor demand.',
        baselines: 'Seasonal Naive baseline and ARIMA.',
        metrics: 'MAE (man-days), RMSE, MAPE (%), Peak-Week Recall (%).',
        figuresTables: 'Fig. 1: Crop-Calendar Feature Pipeline; Fig. 2: Weekly Forecasted vs. Actual Labor Demand; Table I: Forecasting Error Across Seasons.',
        keywords: 'Farm Labor Forecasting, Crop Calendar, LightGBM, Workforce Planning, Agricultural Operations'
    },
    'm5-t37': {
        paperTitle: 'Soil Salinity Mapping in Irrigated Command Areas Using Sentinel-2 Spectral Salinity Indices and Spatial Regression',
        domain: 'Geospatial Soil Science & Remote Sensing',
        conferences: 'IEEE IGARSS, IEEE Agro-Geoinformatics, IEEE INDICON',
        problem: 'Secondary salinization in canal-irrigated belts silently reduces crop yields, and point-based EC sampling misses spatial hotspots.',
        dataset: 'Sentinel-2 bands (B2–B12) derived Salinity Indices (SI1, SI2, NDSI, NDVI) + georeferenced ground-truth soil ECe (dS/m) samples.',
        method: 'Random Forest / SVR spatial regression integrating spectral salinity indices and topographic wetness.',
        baselines: 'Single-index Linear Regression (NDSI) and Ordinary Kriging without covariates.',
        metrics: 'ECe Prediction R², RMSE (dS/m), Salinity Class Kappa.',
        figuresTables: 'Fig. 1: Remote Sensing Salinity Mapping Workflow; Fig. 2: Spatial Salinity Risk Map; Table I: Spectral Index Correlation & Model R².',
        keywords: 'Soil Salinity, Remote Sensing, Sentinel-2, Spectral Indices, Spatial Mapping'
    },
    'm5-t38': {
        paperTitle: 'High-Throughput Crop Height Estimation from UAV LiDAR Point Clouds Using Cloth Simulation Filtering and CHM',
        domain: '3D Remote Sensing & Phenotyping',
        conferences: 'IEEE IGARSS, IEEE Agro-Geoinformatics, IEEE INDICON',
        problem: 'Manual ruler-based plant height measurement across breeding plots is slow and inconsistent.',
        dataset: 'UAV LiDAR / photogrammetric 3D point clouds (.las/.ply) + manual ground-truth plant height measurements across plots.',
        method: 'Cloth Simulation Filter (CSF) ground-point separation -> DTM & DSM generation -> Canopy Height Model (CHM = DSM - DTM) percentile extraction.',
        baselines: 'Simple minimum-Z grid ground filtering and RGB-only structure-from-motion.',
        metrics: 'Height R², RMSE (cm), Bias (cm), Processing Time per Hectare.',
        figuresTables: 'Fig. 1: Point Cloud to CHM Pipeline; Fig. 2: 3D Cross-Section & Predicted vs. Manual Height Plot; Table I: Percentile Height Accuracy.',
        keywords: 'UAV LiDAR, Canopy Height Model, Point Cloud Processing, Crop Phenotyping, Precision Agriculture'
    },
    'm5-t39': {
        paperTitle: 'Interpretable Mushroom Edibility Classification Using Cost-Sensitive Tree Ensembles and Morphological Rules',
        domain: 'Mycology Informatics & Safety-Critical AI',
        conferences: 'IEEE ICACCS, IEEE CONECCT, IEEE INDICON',
        problem: 'Misclassifying a poisonous mushroom as edible is life-threatening, requiring near-zero false-negative safety guarantees and transparent rules.',
        dataset: 'UCI Mushroom / Secondary Mushroom Dataset (8,124+ samples with cap, gill, odor, stalk, and habitat features).',
        method: 'Cost-sensitive Random Forest / Decision Tree (high penalty for poisonous-as-edible errors) + extracted human-readable IF-THEN safety rules.',
        baselines: 'Unweighted Naive Bayes and K-Nearest Neighbors.',
        metrics: 'Poisonous Recall (target 100%), False Edible Rate (target 0%), Overall Accuracy (%), F1-Score.',
        figuresTables: 'Fig. 1: Cost-Sensitive Decision Tree Rules; Fig. 2: Confusion Matrix & Feature Importance; Table I: Safety-Weighted Classifier Comparison.',
        keywords: 'Mushroom Classification, Cost-Sensitive Learning, Interpretable AI, Decision Trees, Food Safety'
    },
    'm5-t40': {
        paperTitle: 'Geospatial Biomass Estimation and Techno-Economic Modeling for Agricultural Residue-to-Bioenergy Conversion',
        domain: 'Bioenergy Informatics & Sustainability',
        conferences: 'IEEE GHTC, IEEE INDICON, IEEE PES',
        problem: 'Crop residues are burned because farmers and bioenergy plants lack accurate estimates of collectible biomass and energy-conversion economics.',
        dataset: 'District crop production statistics, Residue-to-Product Ratios (RPR), calorific values, and transport/pelletization cost parameters.',
        method: 'Regression/GIS biomass availability estimator + techno-economic NPV/LCOE conversion model (briquetting, gasification, biogas).',
        baselines: 'Static regional RPR averages without moisture/collection-loss adjustments.',
        metrics: 'Biomass Estimation MAPE (%), Energy Potential (MWh/yr), Net Carbon Offset (tCO2e), Breakeven Cost (INR/ton).',
        figuresTables: 'Fig. 1: Biomass-to-Energy Assessment Framework; Fig. 2: District Energy Potential & Cost Breakdown; Table I: Conversion Pathway Economics.',
        keywords: 'Agri-Waste to Energy, Biomass Estimation, Bioenergy, Techno-Economic Analysis, Circular Economy'
    },
    'm5-t41': {
        paperTitle: 'Sub-Zero Frost Damage Risk Prediction and Microclimate Alerting for Horticultural Crops Using Quantile Gradient Boosting',
        domain: 'Agri-Meteorology & Crop Protection',
        conferences: 'IEEE INDICON, IEEE Sensors, IEEE CONECCT',
        problem: 'Sudden nocturnal radiative frost events destroy blossoms and tender shoots within hours if heaters or sprinklers are not triggered in time.',
        dataset: 'Hourly night-time air temp, dew point, wind speed, cloud cover, and soil temp records from weather stations.',
        method: 'Quantile Gradient Boosting / LSTM minimum-temperature forecaster (predicting 10th-percentile worst-case temp) + crop vulnerability thresholds.',
        baselines: 'Dew-point linear rule-of-thumb and standard MSE Linear Regression.',
        metrics: 'Frost Event Recall (%), False Alarm Ratio, Min-Temp RMSE (°C), Lead Time (hours).',
        figuresTables: 'Fig. 1: Nocturnal Frost Warning Pipeline; Fig. 2: Predicted Quantile Band vs. Observed Min Temp; Table I: Frost Detection Skill Scores.',
        keywords: 'Frost Prediction, Quantile Regression, Microclimate, Crop Protection, Early Warning'
    },
    'm5-t42': {
        paperTitle: 'Non-Invasive Poultry Egg Quality Grading and Micro-Crack Detection Using Candling Vision and CNNs',
        domain: 'Poultry Automation & Computer Vision',
        conferences: 'IEEE ICACCS, IEEE I2CT, IEEE INDICON',
        problem: 'Hairline shell cracks, blood spots, and underweight eggs reduce hatchery viability and retail shelf life.',
        dataset: 'Candling/top-view egg images (intact, cracked, dirty, blood-spot) paired with egg dimensions and weight.',
        method: 'Morphological contour extraction (major/minor axis for weight regression) + lightweight CNN for shell defect classification.',
        baselines: 'Canny edge-density threshold and SVM with GLCM texture features.',
        metrics: 'Crack Detection Recall (%), Weight Estimation R² and RMSE (g), Sorting Speed (eggs/min).',
        figuresTables: 'Fig. 1: Candling Inspection Setup; Fig. 2: Grad-CAM Defect Localization & Weight Regression; Table I: Defect Classification Metrics.',
        keywords: 'Egg Quality Grading, Crack Detection, Computer Vision, Poultry Automation, CNN'
    },
    'm5-t43': {
        paperTitle: 'Automated Agricultural Parcel Boundary Delineation from High-Resolution Satellite Imagery Using U-Net++ and Edge Loss',
        domain: 'Geospatial Deep Learning & GIS',
        conferences: 'IEEE IGARSS, IEEE Agro-Geoinformatics, IEEE INDICON',
        problem: 'Fragmented smallholder field boundaries are outdated in cadastral maps, hindering precision subsidy and crop-area estimation.',
        dataset: 'Sentinel-2 / PlanetScope RGB+NIR tiles with vectorized field parcel polygons (e.g., AI4Boundaries / custom GIS labels).',
        method: 'U-Net / ResUNet++ semantic segmentation with joint Dice + Boundary/Sobel edge loss and polygon vectorization.',
        baselines: 'Canny edge + Watershed segmentation and standard U-Net with Cross-Entropy loss.',
        metrics: 'Boundary F1-Score, Parcel IoU (%), Hausdorff Distance (m), Over/Under-Segmentation Rate.',
        figuresTables: 'Fig. 1: Semantic Boundary Extraction Pipeline; Fig. 2: Predicted Vector Parcels Overlaid on Satellite Tile; Table I: Segmentation Loss Ablation.',
        keywords: 'Field Boundary Detection, Semantic Segmentation, U-Net, GIS, Remote Sensing'
    },
    'm5-t44': {
        paperTitle: 'Detection of Sugar-Syrup Adulteration in Natural Honey Using Spectroscopic Profiling and Ensemble Learning',
        domain: 'Food Quality & Chemometrics',
        conferences: 'IEEE Sensors, IEEE INDICON, IEEE I2CT',
        problem: 'High-fructose corn syrup and rice syrup adulteration in honey deceives consumers and undermines authentic apiary producers.',
        dataset: 'NIR/FTIR/Raman spectra or physicochemical honey profiles (moisture, HMF, Brix, diastase, conductivity) across pure and spiked samples.',
        method: 'Derivative spectral preprocessing + PCA/PLS feature extraction + XGBoost/SVM multi-level adulteration classifier.',
        baselines: 'Single-parameter Brix/moisture check and Linear Discriminant Analysis (LDA).',
        metrics: 'Classification Accuracy (%), Adulteration % RMSE, Detection Limit (% syrup), ROC-AUC.',
        figuresTables: 'Fig. 1: Honey Spectroscopy Workflow; Fig. 2: Spectral Peaks & PCA Separation; Table I: Classifier Accuracy by Syrup Concentration.',
        keywords: 'Honey Adulteration, Spectroscopy, Chemometrics, XGBoost, Food Authentication'
    },
    'm5-t45': {
        paperTitle: 'Least-Cost Livestock Ration Formulation Under Nutritional and Digestibility Constraints Using Linear Programming',
        domain: 'Precision Livestock & Operations Research',
        conferences: 'IEEE INDICON, IEEE GHTC, IEEE CONECCT',
        problem: 'Sub-optimal cattle/poultry feed mixes either inflate feed costs (60–70% of farm expenses) or cause protein/energy deficiencies.',
        dataset: 'Feed ingredient nutritional database (maize, soybean meal, cottonseed cake, bran, mineral mix: CP, TDN, Ca, P, DM, INR/kg).',
        method: 'Simplex / SciPy Linear Programming solver minimizing total ration cost subject to NRC/ICAR species-stage nutritional bounds.',
        baselines: 'Traditional fixed-ratio thumb-rule mixing.',
        metrics: 'Feed Cost Reduction (INR/cow/day), Nutrient Constraint Satisfaction (100%), Crude Protein & Energy Balance Error.',
        figuresTables: 'Fig. 1: LP Ration Formulation Model; Fig. 2: Cost & Nutrient Comparison (Traditional vs. LP Optimal); Table I: Optimal Ingredient Mix.',
        keywords: 'Livestock Feed Optimization, Linear Programming, Least-Cost Ration, Dairy Nutrition, Operations Research'
    },
    'm5-t46': {
        paperTitle: 'Multi-Species Insect Pest Counting and Localization in Pheromone Traps Using Mask R-CNN and Density Maps',
        domain: 'Computer Vision & Smart Pest Management',
        conferences: 'IEEE ICACCS, IEEE INDICON, IEEE Agro-Geoinformatics',
        problem: 'Overlapping insects in pheromone bucket/delta traps cause severe under-counting by standard bounding-box detectors.',
        dataset: 'Annotated pheromone trap images with overlapping lepidopteran/coleopteran pests (IP102 / Pest24 subset).',
        method: 'Instance segmentation (Mask R-CNN / YOLOv8-seg) with Non-Maximum Suppression tuning for overlapping pest instances.',
        baselines: 'Connected-component thresholding and standard SSD detector.',
        metrics: 'Instance mAP@0.5, Counting MAE, R² vs. Manual Count, Species Identification Accuracy (%).',
        figuresTables: 'Fig. 1: Trap Instance Segmentation Pipeline; Fig. 2: Dense Overlap Counting Examples; Table I: Detector vs. Instance Segmentation Error.',
        keywords: 'Pest Trap Counter, Instance Segmentation, Mask R-CNN, Integrated Pest Management, Precision Farming'
    },
    'm5-t47': {
        paperTitle: 'Wireless Canopy Temperature Depression Monitoring and Automated Irrigation Triggering Using IR Thermometry',
        domain: 'IoT & Crop Water Stress Physiology',
        conferences: 'IEEE Sensors, IEEE INDICON, IEEE GHTC',
        problem: 'Soil moisture sensors measure root-zone water locally, whereas canopy temperature directly reflects whole-plant stomatal closure and transpiration stress.',
        dataset: 'MLX90614 non-contact IR canopy temperature, ambient air temperature, RH, and soil moisture time-series.',
        method: 'Canopy-Air Temperature Differential (Tc - Ta) & empirical CWSI computation + Random Forest / Hysteresis irrigation trigger.',
        baselines: 'Fixed-interval irrigation and soil-moisture-only threshold.',
        metrics: 'Stress Detection Accuracy (%), Water Productivity Gain (%), Canopy-Air Delta RMSE (°C).',
        figuresTables: 'Fig. 1: IR Canopy Node & Irrigation Trigger Flow; Fig. 2: Diurnal Tc-Ta Profile Pre/Post Irrigation; Table I: Water & Stress Metrics.',
        keywords: 'Canopy Temperature, Thermal Sensors, Crop Water Stress Index, Irrigation Trigger, Smart Farming'
    },
    'm5-t48': {
        paperTitle: 'Multi-Temporal Agricultural Land-Use and Urban Encroachment Change Detection Using Siamese U-Net on Sentinel-2',
        domain: 'Geospatial AI & Land Resource Monitoring',
        conferences: 'IEEE IGARSS, IEEE Agro-Geoinformatics, IEEE INDICON',
        problem: 'Rapid peri-urban expansion converts fertile agricultural land into built-up areas, threatening regional food security.',
        dataset: 'Bi-temporal Sentinel-2 / Landsat-8 image pairs (T1 vs. T2) with LULC labels (Cropland, Built-up, Water, Fallow).',
        method: 'Siamese U-Net / Random Forest post-classification change detection with NDVI/NDBI spectral difference indices.',
        baselines: 'Direct NDVI/NDBI image differencing and pixel-wise Maximum Likelihood.',
        metrics: 'Change Detection F1-Score, Overall Accuracy (%), Kappa Coefficient, Transition Matrix Area (ha).',
        figuresTables: 'Fig. 1: Bi-Temporal Siamese Change Pipeline; Fig. 2: T1/T2 Cropland-to-Urban Change Map; Table I: Land-Use Transition Matrix.',
        keywords: 'Land Use Change Detection, Multi-Temporal Satellite, Siamese U-Net, Urban Encroachment, GIS'
    },
    'm5-t49': {
        paperTitle: 'Vermicompost Nutrient Quality Prediction and Process Optimization Using Process Telemetry and Ensemble Regression',
        domain: 'Bio-Fertilizer Informatics & Regression Modeling',
        conferences: 'IEEE INDICON, IEEE I2CT, IEEE GHTC',
        problem: 'Variability in organic feedstock and bed moisture causes inconsistent N-P-K and organic carbon levels in commercial vermicompost.',
        dataset: 'Feedstock C:N ratio, moisture %, bed temperature, pH, earthworm density, and curing duration paired with final NPK lab assays.',
        method: 'Gradient Boosting / SVR multi-output regression predicting final N, P, K, and humic acid content with feature sensitivity optimization.',
        baselines: 'Multiple Linear Regression and Ridge Regression.',
        metrics: 'NPK Prediction R², RMSE (%), MAE, Optimal Curing Day Error (days).',
        figuresTables: 'Fig. 1: Vermicomposting Parameter-to-Quality Pipeline; Fig. 2: Moisture & C:N Sensitivity Surface; Table I: Multi-Target Regression Results.',
        keywords: 'Vermicompost Quality, Nutrient Prediction, Gradient Boosting, Process Optimization, Organic Agriculture'
    },
    'm5-t50': {
        paperTitle: 'Acoustic Bird Species Recognition and Selective Ultrasonic/Bio-Acoustic Deterrent Activation for Grain Protection',
        domain: 'Bio-Acoustics & Edge AI',
        conferences: 'IEEE ICASSP Workshops, IEEE Sensors, IEEE INDICON',
        problem: 'Granivorous birds destroy up to 20% of ripening millet, sorghum, and sunflower crops, while static scarecrows lose effectiveness rapidly.',
        dataset: 'Audio recordings of crop-raiding bird species + wind/tractor/human background noise (Xeno-canto / BirdCLEF subset).',
        method: 'MFCC / Log-Mel Spectrogram extraction + lightweight 2D-CNN / MobileNetV2 audio classifier triggering randomized deterrent audio.',
        baselines: 'Energy-threshold acoustic trigger and GMM-MFCC baseline.',
        metrics: 'Species Classification F1-Score, False Trigger Rate under Wind (%), Edge Inference Latency (ms).',
        figuresTables: 'Fig. 1: Bio-Acoustic Edge Deterrent Pipeline; Fig. 2: Log-Mel Spectrograms & Confusion Matrix; Table I: Noise-Robustness Benchmark.',
        keywords: 'Audio Classification, Bird Deterrent, MFCC, Spectrogram CNN, Crop Protection'
    },
    'm5-t51': {
        paperTitle: 'Leaf Color-Space and Texture Analysis for Multi-Class Crop Micronutrient Deficiency Diagnosis and Fertilizer Advisory',
        domain: 'Computer Vision & Plant Nutrition',
        conferences: 'IEEE ICACCS, IEEE CONECCT, IEEE INDICON',
        problem: 'Nitrogen, Potassium, Iron, and Magnesium deficiencies exhibit subtle chlorosis/necrosis patterns that farmers confuse with fungal diseases.',
        dataset: 'Annotated leaf images across N, P, K, Mg, Fe deficiencies and Healthy control (e.g., Rice/Banana/Maize Nutrient Deficiency datasets).',
        method: 'HSV + CIE Lab* color moments + GLCM texture features fused with MobileNetV2 / Random Forest classifier and dosage recommender.',
        baselines: 'SPAD-meter manual threshold and RGB-histogram KNN.',
        metrics: 'Deficiency Accuracy (%), Macro-F1, Per-Nutrient Recall (%), Inference Time (ms).',
        figuresTables: 'Fig. 1: Color-Texture Deficiency Pipeline; Fig. 2: Lab* Color Distribution & Confusion Matrix; Table I: Handcrafted vs. Deep Features.',
        keywords: 'Nutrient Deficiency, Color Space Analysis, Plant Nutrition, Leaf Chlorosis, Recommender System'
    },
    'm5-t52': {
        paperTitle: 'Ultrasonic Telemetry and Time-Series Water Balance Modeling for Farm Pond Storage Monitoring and Overflow Alerting',
        domain: 'Hydro-Informatics & IoT',
        conferences: 'IEEE Sensors, IEEE GHTC, IEEE INDICON',
        problem: 'Unmonitored farm harvesting ponds suffer unexpected dry-outs during dry spells or embankment overflow during heavy monsoon inflows.',
        dataset: 'Ultrasonic water-level distance logs, local rainfall, evaporation rate, and pump extraction schedules.',
        method: 'Kalman-filtered ultrasonic level sensing + autoregressive water-balance forecaster predicting days-to-empty / overflow risk.',
        baselines: 'Raw un-filtered ultrasonic readings and static min/max float switch.',
        metrics: 'Level Forecast RMSE (cm), Overflow Alert Precision/Recall, Days-to-Empty MAE.',
        figuresTables: 'Fig. 1: Ultrasonic Pond Telemetry Architecture; Fig. 2: Observed vs. Predicted Water Level During Monsoon; Table I: Filtering & Forecast Accuracy.',
        keywords: 'Farm Pond Monitoring, Ultrasonic Sensors, Water Balance, Time-Series Forecasting, IoT'
    },
    'm5-t53': {
        paperTitle: 'Early Pebrine and Flacherie Disease Detection in Sericulture Using Microscopic/Macro Silkworm Vision and Deep Learning',
        domain: 'Sericulture Informatics & Computer Vision',
        conferences: 'IEEE CONECCT, IEEE INDICON, IEEE I2CT',
        problem: 'Infectious silkworm diseases (Flacherie, Grasserie, Muscardine, Pebrine) wipe out entire rearing trays if infected larvae are not isolated early.',
        dataset: 'Larval tray images across Healthy, Grasserie, Flacherie, and Muscardine classes with data augmentation.',
        method: 'Transfer-learned EfficientNet-B0 / MobileNetV3 with Grad-CAM visual explanation for tray-side smartphone screening.',
        baselines: 'HOG + SVM and basic 4-layer CNN.',
        metrics: 'Disease Detection Accuracy (%), Infected-Larva Recall (%), F1-Score, Mobile Inference Time (ms).',
        figuresTables: 'Fig. 1: Sericulture Screening Workflow; Fig. 2: Grad-CAM Highlighting Infected Larvae; Table I: Backbone Comparison.',
        keywords: 'Silkworm Disease, Sericulture, Image Classification, Transfer Learning, Early Warning'
    },
    'm5-t54': {
        paperTitle: 'Fuel-Efficient Multi-Tractor Fleet Routing and Scheduling for Cooperative Custom Hiring Centers Using VRP Optimization',
        domain: 'Agri-Logistics & Combinatorial Optimization',
        conferences: 'IEEE INDICON, IEEE IEEM, IEEE CONECCT',
        problem: 'Agricultural Custom Hiring Centers (CHCs) waste significant diesel and time dispatching tractors to fragmented smallholder plots ad-hoc.',
        dataset: 'Georeferenced farm service requests (plot area, implement type, time window) + CHC depot coordinates and tractor fuel-rate curves.',
        method: 'Capacitated Vehicle Routing Problem (CVRP) solved via Google OR-Tools / Tabu Search minimizing deadhead travel and fuel consumption.',
        baselines: 'First-Come-First-Served (FCFS) and nearest-plot greedy dispatch.',
        metrics: 'Deadhead Distance Reduction (%), Fuel Saved (Liters), On-Time Service Rate (%), Fleet Utilization (%).',
        figuresTables: 'Fig. 1: CHC Fleet Routing Architecture; Fig. 2: FCFS vs. Optimized Tractor Routes; Table I: Fuel & Time Savings Summary.',
        keywords: 'Vehicle Routing Problem, Tractor Fleet, Fuel Optimization, Custom Hiring Center, OR-Tools'
    },
    'm5-t55': {
        paperTitle: 'Biogas Yield Prediction from Co-Digested Agricultural Feedstocks Using Anaerobic Digestion Parameters and XGBoost',
        domain: 'Bioenergy & Process Modeling',
        conferences: 'IEEE GHTC, IEEE INDICON, IEEE PES',
        problem: 'Fluctuations in cattle dung, crop-waste ratio, pH, and volatile solids cause unpredictable methane output in rural biogas digesters.',
        dataset: 'Anaerobic digester operational logs (TS, VS, C:N ratio, pH, temperature, HRT, feedstock mix, daily biogas/CH4 yield).',
        method: 'XGBoost / Random Forest regression with SHAP interaction analysis to identify optimal co-digestion ratios.',
        baselines: 'Modified Gompertz kinetic fit and Multiple Linear Regression.',
        metrics: 'Biogas Yield R², RMSE (m³/day), MAE, MAPE (%).',
        figuresTables: 'Fig. 1: Anaerobic Digestion ML Pipeline; Fig. 2: SHAP Dependence Plot (C:N & Temperature); Table I: Kinetic vs. ML Model Accuracy.',
        keywords: 'Biogas Prediction, Anaerobic Digestion, XGBoost, Feedstock Optimization, Renewable Energy'
    },
    'm5-t56': {
        paperTitle: 'High-Throughput Field Crop Phenotyping (Stand Count and Canopy Vigor) from UAV Orthomosaics Using Deep Instance Detection',
        domain: 'UAV Phenotyping & Precision Breeding',
        conferences: 'IEEE IGARSS, IEEE Agro-Geoinformatics, IEEE INDICON',
        problem: 'Manual plant stand counting and vigor scoring across hundreds of breeding plots is a major bottleneck in crop improvement programs.',
        dataset: 'High-resolution UAV RGB orthomosaics (GSD < 1 cm/px) tiled into plot patches with plant center/box annotations.',
        method: 'Tiled YOLOv8/CenterNet plant detector + Excess Green (ExG) per-plot canopy cover and vigor index extraction.',
        baselines: 'Otsu green-blob counting and manual ground sampling.',
        metrics: 'Stand Count R², Counting MAE/MAPE (%), Detection Precision/Recall.',
        figuresTables: 'Fig. 1: Orthomosaic Plot-Extraction Pipeline; Fig. 2: Detected Plant Centers & Vigor Heatmap; Table I: Counting Accuracy Across Growth Stages.',
        keywords: 'Crop Phenotyping, Drone Imagery, Plant Counting, Vigor Assessment, Precision Breeding'
    },
    'm5-t57': {
        paperTitle: 'Hyperspectral and Color-Texture Imaging for Non-Destructive Spice Adulteration Detection in Turmeric and Chili Powder',
        domain: 'Food Safety & Spectral Vision',
        conferences: 'IEEE Sensors, IEEE INDICON, IEEE ICACCS',
        problem: 'Adulteration of high-value spices (e.g., metanil yellow in turmeric, brick powder in chili) poses severe health hazards.',
        dataset: 'Hyperspectral/Vis-NIR or macro-RGB+UV images of pure spices vs. 5%–30% adulterated mixtures.',
        method: 'Spectral band selection (ReliefF/PCA) + SVM / 1D-CNN classifier for adulterant type and concentration quantification.',
        baselines: 'RGB mean-color Euclidean distance and PLS regression.',
        metrics: 'Adulteration Classification Accuracy (%), Concentration RMSE (%), Limit of Detection (%).',
        figuresTables: 'Fig. 1: Spice Spectral Imaging Pipeline; Fig. 2: Spectral Signatures of Pure vs. Spiked Spices; Table I: Detection Limit & Accuracy.',
        keywords: 'Spice Adulteration, Hyperspectral Imaging, Food Safety, 1D-CNN, Quality Control'
    },
    'm5-t58': {
        paperTitle: 'Multilingual Transformer-Based Farmer Grievance Classification, Sentiment Analysis, and Automated Priority Routing',
        domain: 'Natural Language Processing & Agri-Governance',
        conferences: 'IEEE ICACCS, IEEE CONECCT, IEEE INDICON',
        problem: 'Agricultural helplines receive thousands of unstructured farmer complaints daily, delaying urgent pest-outbreak or insurance responses.',
        dataset: 'Kisan Call Center (KCC) / agricultural grievance text logs labeled by category (Pest, Subsidy, Weather, Market) and urgency.',
        method: 'TF-IDF + Logistic Regression baseline vs. fine-tuned IndicBERT / DistilBERT multi-task category & urgency classifier.',
        baselines: 'Bag-of-Words Naive Bayes and rule-based keyword routing.',
        metrics: 'Category Macro-F1, Urgency Recall (%), Weighted Accuracy (%), Routing Latency (ms).',
        figuresTables: 'Fig. 1: NLP Grievance Triage Pipeline; Fig. 2: Category-Wise F1 & Confusion Matrix; Table I: TF-IDF vs. Transformer Benchmark.',
        keywords: 'Farmer Grievance NLP, Text Classification, Sentiment Analysis, Priority Routing, IndicBERT'
    },
    'm5-t59': {
        paperTitle: 'Unsupervised Clustering and Diversity Profiling of Soil Microbiome Metagenomic Profiles for Soil Health Indexing',
        domain: 'Bioinformatics & Soil Ecology',
        conferences: 'IEEE BIBM, IEEE INDICON, IEEE Agro-Geoinformatics',
        problem: 'High-dimensional 16S rRNA microbial abundance tables are difficult to translate into actionable soil-health scores for agronomists.',
        dataset: 'Operational Taxonomic Unit (OTU) / genus abundance tables paired with soil pH, organic carbon, and crop yield metadata.',
        method: 'CLR (Centered Log-Ratio) compositional transform + PCA/UMAP + HDBSCAN/K-Means clustering and Shannon/Simpson diversity correlation.',
        baselines: 'Raw Euclidean K-Means without compositional normalization.',
        metrics: 'Silhouette Score, Davies-Bouldin Index, Microbiome-Yield Correlation (R²), Cluster Purity (%).',
        figuresTables: 'Fig. 1: Metagenomic Clustering Pipeline; Fig. 2: UMAP Biplot of Soil Health Clusters; Table I: Diversity Metrics Across Management Practices.',
        keywords: 'Soil Microbiome, Metagenomics, Clustering, Biodiversity Index, Bioinformatics'
    },
    'm5-t60': {
        paperTitle: 'Automated Forest and Horticultural Nursery Sapling Counting from Aerial Imagery Using Anchor-Free Object Detection',
        domain: 'Computer Vision & Nursery Management',
        conferences: 'IEEE I2CT, IEEE INDICON, IEEE CONECCT',
        problem: 'Manual inventory counting of thousands of tightly packed polybag saplings in commercial nurseries is slow and inaccurate.',
        dataset: 'Low-altitude drone/overhead RGB images of nursery beds with point/bounding-box sapling annotations.',
        method: 'YOLOv8 / CSRNet density-map estimation tailored for dense, uniform green canopies with non-max suppression tuning.',
        baselines: 'Hough circle detection and watershed green-blob counting.',
        metrics: 'Counting Accuracy (%), MAE, MAPE (%), R² vs. Manual Inventory.',
        figuresTables: 'Fig. 1: Nursery Aerial Counting Pipeline; Fig. 2: Predicted Bounding Boxes & Density Map; Table I: Counting Error Across Packing Densities.',
        keywords: 'Nursery Plant Counter, Aerial Imaging, Object Counting, Density Estimation, Smart Horticulture'
    },
    'm5-t61': {
        paperTitle: 'AI-Driven Crop Water Footprint Accounting (Green, Blue, Grey) Using Penman-Monteith and Regional Climate Data',
        domain: 'Hydro-Informatics & Water Sustainability',
        conferences: 'IEEE GHTC, IEEE Agro-Geoinformatics, IEEE INDICON',
        problem: 'Policy makers and farmer cooperatives lack crop-specific blue, green, and grey water footprint metrics to plan drought-resilient cropping.',
        dataset: 'FAO CROPWAT/CLIMWAT climate parameters, crop coefficients (Kc), soil percolation, and fertilizer leaching rates.',
        method: 'Automated FAO-56 Penman-Monteith ETc calculation + ML surrogate model for rapid regional virtual-water footprint mapping.',
        baselines: 'Static national average water footprint tables.',
        metrics: 'ET0/ETc Prediction R², Water Footprint Error (m³/ton), Scenario Water-Saving Potential (%).',
        figuresTables: 'Fig. 1: Green-Blue-Grey Water Accounting Pipeline; Fig. 2: Crop-Wise Water Footprint Breakdown; Table I: District Scenario Comparison.',
        keywords: 'Crop Water Footprint, Virtual Water, Penman-Monteith, Sustainability Metrics, Water Accounting'
    },
    'm5-t62': {
        paperTitle: 'Automated Made-Tea Leaf Quality Grading Using Haralick Texture, HSV Color Moments, and Ensemble Classifiers',
        domain: 'Plantation Crops & Computer Vision',
        conferences: 'IEEE INDICON, IEEE ICACCS, IEEE I2CT',
        problem: 'Subjective human tea-tasting and visual leaf sorting lead to inconsistent pricing across orthodox and CTC tea grades.',
        dataset: 'Macro images of tea leaves/granules across grades (e.g., BOP, Dust, Pekoe, Fannings) with expert quality scores.',
        method: 'GLCM/Haralick texture + HSV color histogram features + Random Forest / EfficientNet hybrid quality classifier.',
        baselines: 'Color-only KNN and manual sieve fractioning.',
        metrics: 'Grade Classification Accuracy (%), Macro-F1, Expert Score Correlation (R²).',
        figuresTables: 'Fig. 1: Tea Grading Vision Pipeline; Fig. 2: Texture Feature Importance & Confusion Matrix; Table I: Feature Set Ablation.',
        keywords: 'Tea Quality Grading, Texture Analysis, GLCM, Color Grading, Plantation Automation'
    },
    'm5-t63': {
        paperTitle: 'Flight-Telemetry-Driven Agri-Drone Battery Remaining Useful Life and Mission Endurance Prediction Using Gradient Boosting',
        domain: 'UAV Systems & Predictive Analytics',
        conferences: 'IEEE ICUAS, IEEE INDICON, IEEE CONECCT',
        problem: 'Payload weight changes during spraying and headwinds cause non-linear LiPo battery voltage sag, risking mid-field drone crashes.',
        dataset: 'UAV flight controller logs (voltage, current draw, payload mass, wind speed, ground speed, altitude, remaining flight time).',
        method: 'Sliding-window power-draw feature engineering + XGBoost/LSTM remaining flight-time regressor.',
        baselines: 'Linear coulomb-counting percentage estimate and manufacturer static hover time.',
        metrics: 'Remaining Flight Time RMSE (sec), MAE (sec), R², Safe-Landing Margin Compliance (%).',
        figuresTables: 'Fig. 1: Flight Telemetry Endurance Pipeline; Fig. 2: Predicted vs. Actual Battery Voltage & Time-to-RTH; Table I: Regressor Benchmark.',
        keywords: 'Agri-Drone, Battery Life Prediction, Flight Telemetry, XGBoost, Mission Planning'
    },
    'm5-t64': {
        paperTitle: 'Coconut Palm Crown Health Assessment and Pest-Damage Detection from UAV Imagery Using Deep Object Detection',
        domain: 'Plantation Remote Sensing & Computer Vision',
        conferences: 'IEEE IGARSS, IEEE INDICON, IEEE Agro-Geoinformatics',
        problem: 'Tall coconut palms make ground-level inspection of Rhinoceros beetle and bud-rot crown damage nearly impossible.',
        dataset: 'UAV nadir/oblique coconut plantation images labeled with crown health states (Healthy, Pest-Damaged, Yellowing/Diseased).',
        method: 'YOLOv8 crown detector + ResNet/ViT crown-health classifier + plantation GIS health map generation.',
        baselines: 'Manual ground binocular survey and NDVI-thresholding alone.',
        metrics: 'Crown Detection mAP@0.5, Health Classification F1-Score, Yield-Proxy Correlation.',
        figuresTables: 'Fig. 1: UAV Palm Crown Assessment Pipeline; Fig. 2: Plantation Health Map Overlay; Table I: Multi-Class Crown Diagnosis Metrics.',
        keywords: 'Coconut Health, Drone Imagery, Crown Analysis, Disease Detection, Plantation Monitoring'
    },
    'm5-t65': {
        paperTitle: 'Automated Construction of an Agricultural Knowledge Graph from Extension Bulletins Using Biomedical-Style NLP Extraction',
        domain: 'Knowledge Graphs & Natural Language Processing',
        conferences: 'IEEE ICSC, IEEE INDICON, IEEE BigData',
        problem: 'Critical relationships among crops, pests, symptoms, active ingredients, and dosages are buried in unstructured extension PDFs.',
        dataset: 'Agricultural extension bulletins (500+ paragraphs) annotated for Crop, Pest, Symptom, Chemical, and Dosage entities/relations.',
        method: 'Named Entity Recognition (NER) + Relation Extraction (SpaCy/Transformer) -> Neo4j/NetworkX Knowledge Graph with Cypher query interface.',
        baselines: 'Keyword co-occurrence graph and flat full-text search.',
        metrics: 'NER Entity F1-Score, Relation Extraction F1-Score, Query Answer Precision@5.',
        figuresTables: 'Fig. 1: Text-to-Knowledge-Graph Pipeline; Fig. 2: Sample Crop-Pest-Remedy Subgraph; Table I: NER & Relation Extraction Benchmark.',
        keywords: 'Knowledge Graph, Information Extraction, NLP, Agricultural Extension, Graph Database'
    },
    'm5-t66': {
        paperTitle: 'Automated Sugarcane Cultivar Identification Using Stem-Node Morphological Features and Transfer Learning',
        domain: 'Crop Informatics & Computer Vision',
        conferences: 'IEEE I2CT, IEEE CONECCT, IEEE INDICON',
        problem: 'Mixing sugarcane varieties at sugar mills reduces sucrose recovery, yet visually distinguishing cultivars in the field requires expert breeders.',
        dataset: 'Close-up images of sugarcane internodes, buds, and leaf sheaths across regional varieties (e.g., Co 86032, Co 0238, CoM 0265).',
        method: 'Transfer-learned EfficientNet/MobileNetV3 + morphological aspect-ratio/color descriptors for variety classification.',
        baselines: 'Manual morphological key lookup and SVM with SIFT features.',
        metrics: 'Variety Classification Accuracy (%), Macro-F1, Top-2 Accuracy (%).',
        figuresTables: 'Fig. 1: Sugarcane Morphological Vision Pipeline; Fig. 2: Grad-CAM Bud/Node Focus & Confusion Matrix; Table I: Cultivar Accuracy.',
        keywords: 'Sugarcane Variety, Cultivar Classification, Morphological Features, Transfer Learning, Precision Agronomy'
    },
    'm5-t67': {
        paperTitle: 'Transparent Farm-Level Carbon Sequestration and GHG Credit Estimation Using IPCC Tier-2 Models and ML Surrogates',
        domain: 'Climate-Smart Agriculture & Carbon Accounting',
        conferences: 'IEEE GHTC, IEEE INDICON, IEEE Agro-Geoinformatics',
        problem: 'Smallholder farmers are excluded from carbon credit markets because MRV (Monitoring, Reporting, Verification) costs exceed credit revenues.',
        dataset: 'Farm management logs (tillage type, cover crops, residue retention, N-fertilizer, tree count) + soil organic carbon (SOC) & Sentinel-2 NDVI.',
        method: 'IPCC emission factors + RothC/ML surrogate SOC sequestration model outputting verifiable net tCO2e/ha/yr and credit valuation.',
        baselines: 'Static Tier-1 default emission factors.',
        metrics: 'SOC Change R², Emission Estimation MAE (tCO2e/ha), MRV Cost Reduction (%).',
        figuresTables: 'Fig. 1: Digital MRV Carbon Pipeline; Fig. 2: Conventional vs. Regenerative Net Carbon Balance; Table I: Practice-Wise Sequestration.',
        keywords: 'Carbon Credit, Soil Organic Carbon, Digital MRV, Climate-Smart Agriculture, GHG Modeling'
    },
    'm5-t68': {
        paperTitle: 'Optimal Spatial Soil Sampling Design Using Geostatistical Variograms and Simulated Annealing to Minimize Lab Costs',
        domain: 'Geostatistics & Precision Soil Survey',
        conferences: 'IEEE Agro-Geoinformatics, IEEE IGARSS, IEEE INDICON',
        problem: 'Uniform dense grid soil sampling is too expensive, while arbitrary convenience sampling misses spatial nutrient gradients.',
        dataset: 'Pilot soil survey coordinates (pH, OC, N, P, K) + auxiliary Sentinel-2 bare-soil / elevation covariates.',
        method: 'Empirical variogram modeling + Conditioned Latin Hypercube / Spatial Simulated Annealing to select optimal sample locations.',
        baselines: 'Simple random sampling and regular square-grid sampling.',
        metrics: 'Kriging Prediction Variance Reduction (%), Sample Count Saved (%), Mean Squared Error of Spatial Map.',
        figuresTables: 'Fig. 1: Variogram-Guided Sampling Pipeline; Fig. 2: Optimal Sample Locations Over Elevation/NDVI Covariate; Table I: Sampling Efficiency.',
        keywords: 'Spatial Sampling, Variogram Analysis, Geostatistics, Soil Survey, Simulated Annealing'
    },
    'm5-t69': {
        paperTitle: 'Non-Destructive Mango Ripeness Classification Using an 8-Channel MOS Electronic Nose and PCA-Random Forest',
        domain: 'Electronic Nose & Post-Harvest IoT',
        conferences: 'IEEE Sensors, IEEE INDICON, IEEE CONECCT',
        problem: 'Visual peel color fails to indicate internal ripeness or chilling injury in many mango cultivars, leading to premature or spoiled shipments.',
        dataset: '8-channel MQ/MOS gas sensor array VOC responses across Unripe, Half-Ripe, Ripe, and Overripe mango stages.',
        method: 'Baseline drift normalization + PCA/LDA dimensionality reduction + Random Forest / SVM ripeness classifier.',
        baselines: 'Single-ethylene-sensor threshold and raw KNN.',
        metrics: 'Ripeness Accuracy (%), Macro-F1, PCA Cumulative Variance (%), Classification Latency (ms).',
        figuresTables: 'Fig. 1: E-Nose Chamber & ML Pipeline; Fig. 2: 2D PCA Cluster Plot & Radar Sensor Fingerprint; Table I: Classifier Benchmark.',
        keywords: 'Electronic Nose, Mango Ripeness, VOC Analysis, PCA, Post-Harvest Quality'
    },
    'm5-t70': {
        paperTitle: 'Neuro-Symbolic Rule-ML Hybrid Engine for Automated Agricultural Subsidy Eligibility Verification and Farmer Guidance',
        domain: 'Agri-GovTech & Hybrid AI',
        conferences: 'IEEE INDICON, IEEE I2CT, IEEE CONECCT',
        problem: 'Complex, frequently updated government scheme criteria (landholding, income, Aadhaar, crop type) prevent eligible farmers from claiming subsidies.',
        dataset: 'Encoded scheme eligibility rules (PM-KISAN, PMFBY, KCC, Soil Health Card) + 500 synthetic/anonymized farmer profiles & edge cases.',
        method: 'Deterministic symbolic rule-verification engine + ML document-completeness scorer and conversational explanation generator.',
        baselines: 'Manual brochure lookup and keyword-based FAQ search.',
        metrics: 'Eligibility Decision Accuracy (100% on deterministic rules), Document Error Detection Recall (%), User Query Resolution Time (s).',
        figuresTables: 'Fig. 1: Neuro-Symbolic Eligibility Architecture; Fig. 2: Decision Tree of Multi-Scheme Filtering; Table I: Rule Coverage & Precision.',
        keywords: 'Subsidy Eligibility, Rule Engine, Agri-GovTech, Decision Support, Document Verification'
    },
    'm5-t71': {
        paperTitle: 'AI-Driven Multi-Crop Annual Calendar Planner Balancing Climate Suitability, Market Seasonality, and Soil Nitrogen',
        domain: 'Prescriptive Agronomy & Optimization',
        conferences: 'IEEE INDICON, IEEE CONECCT, IEEE Agro-Geoinformatics',
        problem: 'Choosing crops solely by last year’s high market price causes market gluts, water stress, and soil nutrient exhaustion.',
        dataset: 'Regional Kharif/Rabi/Zaid crop matrix (duration, water need, N-demand, legume N-fixation, seasonal mandi price & climate bounds).',
        method: 'Constraint-satisfaction & multi-objective optimization (profit maximization + legume rotation + water-budget cap) with climate matching.',
        baselines: 'Single-season greedy profit selection and traditional fixed rotation.',
        metrics: 'Annual Net Profit (INR/ha), Fertilizer Cost Saved via N-Fixation (%), Water Budget Compliance (%), Soil N Balance.',
        figuresTables: 'Fig. 1: Multi-Crop Calendar Optimization Pipeline; Fig. 2: Profit vs. Soil-N Trade-off Chart; Table I: Greedy vs. AI-Planned Annual Calendar.',
        keywords: 'Multi-Crop Planning, Crop Calendar, Optimization, Soil Nitrogen, Climate Matching'
    }
};

function renderM5IEEEGuide(topicId) {
    const bp = m5ProjectBlueprints[topicId];
    if (!bp) return '';

    return `
    <div class="m5-ieee-wrapper">
        <!-- PART A: PROJECT DEEP-DIVE & STUDENT EXECUTION GUIDE -->
        <div class="m5-guide-card project-card">
            <div class="m5-card-header">
                <h2><i class="fas fa-compass"></i> Student Project Deep-Dive &amp; Execution Guide</h2>
                <span class="m5-badge m5-badge-green"><i class="fas fa-layer-group"></i> ${bp.domain}</span>
            </div>

            <div class="m5-detail-grid">
                <div class="m5-detail-box">
                    <h4><i class="fas fa-exclamation-triangle" style="color:#d97706;"></i> 1. Problem &amp; Research Gap</h4>
                    <p>${bp.problem}</p>
                </div>
                <div class="m5-detail-box">
                    <h4><i class="fas fa-database" style="color:#0284c7;"></i> 2. Dataset &amp; Data Protocol</h4>
                    <p>${bp.dataset}</p>
                </div>
                <div class="m5-detail-box">
                    <h4><i class="fas fa-project-diagram" style="color:#7c3aed;"></i> 3. Technical Pipeline</h4>
                    <p>${bp.method}</p>
                </div>
                <div class="m5-detail-box">
                    <h4><i class="fas fa-chart-line" style="color:#059669;"></i> 4. Baselines &amp; Target Metrics</h4>
                    <ul>
                        <li><strong>Compare Against:</strong> ${bp.baselines}</li>
                        <li><strong>Measure With:</strong> ${bp.metrics}</li>
                    </ul>
                </div>
            </div>

            <div class="m5-roadmap">
                <h4><i class="fas fa-tasks"></i> 4-Phase Student Execution Roadmap (From Code to Publication)</h4>
                <div class="m5-roadmap-steps">
                    <div class="m5-roadmap-step">
                        <strong>Phase 1: Literature &amp; Data</strong>
                        Collect/clean the dataset above, run EDA, and review 8–12 recent IEEE papers (2021–2025) to document the exact research gap.
                    </div>
                    <div class="m5-roadmap-step">
                        <strong>Phase 2: Baseline &amp; Proposed Model</strong>
                        Implement the starter code, train 2–3 baseline models first, then build and tune the proposed architecture with fixed random seeds.
                    </div>
                    <div class="m5-roadmap-step">
                        <strong>Phase 3: Ablation &amp; Figures</strong>
                        Run cross-validation, compute all target metrics, and export 300 DPI plots (${bp.figuresTables.split(';')[0]}).
                    </div>
                    <div class="m5-roadmap-step">
                        <strong>Phase 4: IEEE Manuscript</strong>
                        Draft the 4–6 page two-column IEEEtran paper using the section-wise blueprint below and verify &lt;15% similarity.
                    </div>
                </div>
            </div>
        </div>

        <!-- PART B: IEEE CONFERENCE PUBLICATION BLUEPRINT -->
        <div class="m5-guide-card ieee-card">
            <div class="m5-card-header">
                <h2><i class="fas fa-file-alt"></i> IEEE Conference Publication Blueprint</h2>
                <span class="m5-badge m5-badge-ieee"><i class="fas fa-award"></i> IEEEtran Two-Column (4–6 Pages)</span>
            </div>

            <div class="m5-paper-title-box">
                <div class="label">Suggested IEEE Paper Title</div>
                <div class="title-text">&ldquo;${bp.paperTitle}&rdquo;</div>
                <div class="venues"><strong>Target IEEE Venues:</strong> ${bp.conferences}</div>
            </div>

            <div class="m5-ieee-sections">
                <details class="m5-ieee-section" open>
                    <summary>
                        <span>Title, Author Block, Abstract &amp; Index Terms</span>
                        <span class="m5-sec-meta">150–250 words</span>
                    </summary>
                    <div class="m5-ieee-section-body">
                        <ul>
                            <li><strong>Title:</strong> Use a concise, technical title (10–16 words) naming the agricultural problem and core AI/IoT method (avoid vague words like &ldquo;Smart&rdquo; alone or &ldquo;Novel&rdquo; without specifics).</li>
                            <li><strong>Abstract (Single Paragraph, No Citations):</strong> Cover (1) agricultural motivation, (2) limitation of existing methods, (3) your proposed pipeline (<em>${bp.method.split('+')[0].trim()}</em>), (4) dataset used, and (5) concrete quantitative gains (e.g., exact % improvement in ${bp.metrics.split(',')[0]}).</li>
                            <li><strong>Index Terms:</strong> <code>${bp.keywords}</code></li>
                        </ul>
                    </div>
                </details>

                <details class="m5-ieee-section">
                    <summary>
                        <span>I. Introduction</span>
                        <span class="m5-sec-meta">0.75–1 page</span>
                    </summary>
                    <div class="m5-ieee-section-body">
                        <ul>
                            <li><strong>Context &amp; Stakes:</strong> Introduce the real-world agricultural challenge (${bp.problem}). Cite 2–3 FAO/ICAR or IEEE survey statistics.</li>
                            <li><strong>Problem Statement:</strong> Clearly state why manual inspection or conventional methods fail in field conditions.</li>
                            <li><strong>Key Contributions (Bulleted List):</strong> State 3–4 concrete contributions (e.g., curated/augmented dataset, proposed architecture, comparative benchmark against ${bp.baselines.split(',')[0]}, and deployable prototype).</li>
                            <li><strong>Paper Organization:</strong> One short paragraph summarizing Sections II through VI.</li>
                        </ul>
                    </div>
                </details>

                <details class="m5-ieee-section">
                    <summary>
                        <span>II. Related Work / Literature Survey</span>
                        <span class="m5-sec-meta">0.75–1 page</span>
                    </summary>
                    <div class="m5-ieee-section-body">
                        <ul>
                            <li><strong>Thematic Grouping:</strong> Group 8–12 peer-reviewed papers (mostly 2021–2025 from IEEE Xplore / Scopus) into 2–3 themes (e.g., Traditional/Rule-Based Approaches, Classical ML, Deep Learning / Edge Deployment).</li>
                            <li><strong>Mandatory Comparative Table:</strong> Include a table with columns: <em>Author &amp; Year | Technique | Dataset / Sensors | Reported Metric | Key Limitation</em>.</li>
                            <li><strong>Research Gap Synthesis:</strong> End the section with a 3–4 sentence paragraph explicitly linking those limitations to your proposed system.</li>
                        </ul>
                    </div>
                </details>

                <details class="m5-ieee-section">
                    <summary>
                        <span>III. Proposed Methodology &amp; System Architecture</span>
                        <span class="m5-sec-meta">1.25–1.5 pages</span>
                    </summary>
                    <div class="m5-ieee-section-body">
                        <ul>
                            <li><strong>System Block Diagram:</strong> Draw a clean end-to-end architecture figure showing Input &rarr; Preprocessing &rarr; Core Model &rarr; Output/Actuation.</li>
                            <li><strong>Dataset &amp; Preprocessing:</strong> Detail sample counts, class distribution, train/val/test split (e.g., 70/15/15 or 5-fold CV), normalization, and augmentation.</li>
                            <li><strong>Algorithm &amp; Mathematical Formulation:</strong> Explain <em>${bp.method}</em> with numbered IEEE equations (loss function, control law, or index formula) and a hyperparameter table (learning rate, batch size, epochs, hardware).</li>
                        </ul>
                    </div>
                </details>

                <details class="m5-ieee-section">
                    <summary>
                        <span>IV. Experimental Setup, Results &amp; Comparative Analysis</span>
                        <span class="m5-sec-meta">1.25–1.5 pages</span>
                    </summary>
                    <div class="m5-ieee-section-body">
                        <ul>
                            <li><strong>Environment:</strong> Specify CPU/GPU (e.g., Google Colab T4, Python 3.10, PyTorch/Scikit-learn versions) for reproducibility.</li>
                            <li><strong>Evaluation Metrics:</strong> Define formulas and report all key metrics: <em>${bp.metrics}</em>.</li>
                            <li><strong>Baseline Comparison &amp; Ablation:</strong> Benchmark against <em>${bp.baselines}</em>.</li>
                            <li><strong>Required Visuals:</strong> ${bp.figuresTables}</li>
                        </ul>
                    </div>
                </details>

                <details class="m5-ieee-section">
                    <summary>
                        <span>V. Discussion, Field Limitations &amp; Deployment</span>
                        <span class="m5-sec-meta">0.5 page</span>
                    </summary>
                    <div class="m5-ieee-section-body">
                        <ul>
                            <li><strong>Practical Farm Viability:</strong> Discuss edge hardware cost, rural connectivity, sensor calibration drift, or lighting/weather robustness.</li>
                            <li><strong>Honest Limitations:</strong> Acknowledge dataset size, regional crop specificity, or edge-case failure modes discovered during error analysis.</li>
                        </ul>
                    </div>
                </details>

                <details class="m5-ieee-section">
                    <summary>
                        <span>VI. Conclusion &amp; Future Work + References</span>
                        <span class="m5-sec-meta">0.5–0.75 page</span>
                    </summary>
                    <div class="m5-ieee-section-body">
                        <ul>
                            <li><strong>Conclusion:</strong> Restate the problem, summarize the proposed solution, and highlight the headline quantitative result achieved without introducing new claims.</li>
                            <li><strong>Future Work:</strong> Propose 2–3 concrete extensions (e.g., multi-season field trials at GKVK, regional language mobile integration, or federated learning).</li>
                            <li><strong>References (12–20 Citations):</strong> Format strictly in IEEE bracketed style (<code>[1] A. Author, &ldquo;Title,&rdquo; in Proc. IEEE Conf., Year, pp. xx-yy.</code>).</li>
                        </ul>
                    </div>
                </details>
            </div>

            <div class="m5-ieee-checklist">
                <h4><i class="fas fa-check-double"></i> Pre-Submission IEEE Conference Quality Checklist</h4>
                <ul>
                    <li>Use the official <strong>IEEEtran LaTeX or MS Word two-column template</strong> (A4/Letter, 10pt Times New Roman, no page numbers).</li>
                    <li>Export all diagrams and plots at <strong>300+ DPI</strong>; place <strong>Table captions ABOVE</strong> tables and <strong>Figure captions BELOW</strong> figures.</li>
                    <li>Ensure every figure, table, equation, and reference <code>[1]</code> is explicitly cited in the body text.</li>
                    <li>Run plagiarism check (Turnitin/iThenticate) and ensure similarity is <strong>below 15%</strong> (and &lt;3% from any single source).</li>
                </ul>
            </div>
        </div>
    </div>`;
}

if (typeof window !== 'undefined') {
    window.m5ProjectBlueprints = m5ProjectBlueprints;
    window.renderM5IEEEGuide = renderM5IEEEGuide;
}
