// Module 5: Project-Specific Research Dossier (10 Required Sections for m5-t1 to m5-t71)
// Fields: techArea, techCategory, briefProblem, objectives, deliverables, applications,
//         datasetChars, milestones, budget { nonRecurring, recurring }, gantt

const m5ProjectDossiers = {
    'm5-t1': {
        techArea: 'MLOps, Edge-to-Cloud Serving & Containerization',
        techCategory: 'Applied AI / Software Deployment',
        briefProblem: 'Agricultural ML models trained in notebooks suffer from environment mismatches, high inference latency, and lack of mobile-accessible UIs, preventing field adoption by farmers.',
        objectives: [
            'O1: Convert and quantize a trained crop/disease model to ONNX/TFLite with <1% accuracy drop.',
            'O2: Build a FastAPI inference microservice + Streamlit/Gradio farmer-facing web UI.',
            'O3: Containerize the stack using multi-stage Docker builds (<600 MB image).',
            'O4: Benchmark P95 latency, memory footprint, and concurrent throughput under rural bandwidth simulation.'
        ],
        deliverables: 'Quantized ONNX/TFLite model artifact, FastAPI + Streamlit repository, multi-stage Dockerfile & docker-compose.yml, load-test benchmark report, IEEE conference paper.',
        applications: 'KVK digital advisory kiosks, mobile crop-doctor web apps, state agriculture department APIs, Agri-startup SaaS backends.',
        datasetChars: 'Pre-trained PlantVillage/Crop-NPK model weights + 500 synthetic concurrent HTTP payload logs (images 128x128 RGB & JSON telemetry), 80/20 validation split, simulated 3G packet-loss profiles.',
        milestones: [
            { obj: 'O1', milestone: 'ONNX/TFLite export & quantization accuracy audit (<1% loss)', week: 'W1–W3' },
            { obj: 'O2', milestone: 'FastAPI REST endpoints + Streamlit interactive demo live', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Multi-stage Docker image built & verified on cloud VM', week: 'W7–W8' },
            { obj: 'O4', milestone: 'Locust load-test report & IEEE manuscript submission', week: 'W9–W12' }
        ],
        budget: {
            nonRecurring: [['Cloud VM / Testbed Setup (one-time setup)', 4000], ['Domain & SSL Certificate', 1500]],
            recurring: [['Cloud Container Hosting (3 months)', 4500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Model Quantization & Audit', 1, 3, ''],
            ['O2: FastAPI & Streamlit UI Build', 4, 6, 'o2'],
            ['O3: Dockerization & CI/CD', 7, 8, 'o3'],
            ['O4: Load Testing & Benchmarking', 9, 10, 'o4'],
            ['IEEE Paper Writing & Submission', 10, 12, 'pub']
        ]
    },
    'm5-t2': {
        techArea: 'IoT Sensor Fusion & Closed-Loop Precision Irrigation',
        techCategory: 'Cyber-Physical Systems & Embedded IoT',
        briefProblem: 'Timer-based drip and flood irrigation ignore real-time soil moisture depletion and evapotranspiration (ET0), wasting 30–50% water and stressing root zones.',
        objectives: [
            'O1: Calibrate multi-depth capacitive soil moisture, DHT22, and solar sensors on ESP32.',
            'O2: Implement Kalman filtering for sensor noise rejection and ET0 feature computation.',
            'O3: Train an XGBoost + Fuzzy Logic controller to actuate 12V solenoid valves.',
            'O4: Validate water savings (%) and soil moisture stability against timer-based control.'
        ],
        deliverables: 'ESP32 sensor-actuator hardware prototype, Kalman + Fuzzy-XGBoost Python/Edge code, 30-day telemetry log dataset, IEEE conference paper.',
        applications: 'Polyhouse drip automation, smallholder vegetable plots, orchard micro-irrigation, smart rainwater-fed farm ponds.',
        datasetChars: '30–60 days of 15-min interval IoT telemetry (~4,000 rows: soil moisture %, temp °C, RH %, solar lux, valve state) + Kaggle Smart Irrigation dataset; 70/15/15 chronological split.',
        milestones: [
            { obj: 'O1', milestone: 'ESP32 node & capacitive sensor gravimetric calibration', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Kalman filter pipeline & ET0 feature logger operational', week: 'W4–W5' },
            { obj: 'O3', milestone: 'XGBoost depletion model + Fuzzy relay logic deployed', week: 'W6–W9' },
            { obj: 'O4', milestone: 'Field water-saving trial & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['ESP32, Capacitive Soil Sensors (x4), DHT22', 4500], ['12V Solenoid Valve, Relay & Solar Battery Kit', 5500]],
            recurring: [['IoT Cloud MQTT/SIM Data (3 months)', 1800], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Sensor Calibration & Node Build', 1, 3, ''],
            ['O2: Kalman Filtering & Telemetry Log', 4, 5, 'o2'],
            ['O3: Fuzzy-XGBoost Control Logic', 6, 9, 'o3'],
            ['O4: Field Water-Saving Validation', 10, 11, 'o4'],
            ['IEEE Paper Writing & Submission', 10, 12, 'pub']
        ]
    },
    'm5-t3': {
        techArea: 'Mobile Computer Vision & Lightweight REST APIs',
        techCategory: 'Computer Vision & Deep Learning',
        briefProblem: 'Heavy CNNs (ResNet-50/VGG-16) are too slow for rural 3G networks and low-end smartphones, delaying early foliar disease diagnosis.',
        objectives: [
            'O1: Curate and augment multi-crop leaf images under varied field lighting.',
            'O2: Fine-tune MobileNetV3-Small and EfficientNet-B0 with class-balanced focal loss.',
            'O3: Expose a FastAPI /predict endpoint with Grad-CAM heatmap overlay.',
            'O4: Benchmark accuracy, F1, model size (<10 MB), and API latency against ResNet-50.'
        ],
        deliverables: 'Quantized MobileNetV3 model (<10 MB), FastAPI + Swagger documentation, Grad-CAM explainability module, IEEE conference paper.',
        applications: 'Smartphone plant-clinic apps, KVK extension officer tablets, agro-input dealer diagnostic counters.',
        datasetChars: 'PlantVillage (54,306 RGB leaf images, 38 classes) + 500 field-augmented samples; 224x224 resolution; stratified 70/15/15 train/val/test split with rotation/brightness jitter.',
        milestones: [
            { obj: 'O1', milestone: 'Dataset curation, class balancing & augmentation pipeline', week: 'W1–W3' },
            { obj: 'O2', milestone: 'MobileNetV3/EfficientNet-B0 training & tuning (>95% F1)', week: 'W4–W7' },
            { obj: 'O3', milestone: 'FastAPI endpoint with Grad-CAM visual explanation', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Latency/size ablation & IEEE manuscript completion', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Colab Pro / Cloud GPU Credits (one-time)', 3000], ['Field Sample Imaging Lighting Kit', 1500]],
            recurring: [['API Hosting Tier (3 months)', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Dataset & Augmentation', 1, 3, ''],
            ['O2: Lightweight CNN Training', 4, 7, 'o2'],
            ['O3: FastAPI + Grad-CAM Serving', 8, 9, 'o3'],
            ['O4: Baseline & Latency Benchmarks', 10, 11, 'o4'],
            ['IEEE Paper Writing & Submission', 10, 12, 'pub']
        ]
    },
    'm5-t4': {
        techArea: 'Spatio-Temporal Econometrics & Interactive Dashboards',
        techCategory: 'Time-Series Forecasting & Data Visualization',
        briefProblem: 'Acute price volatility across regional APMC mandis forces distress selling because farmers lack short-term price forecasts and spatial mandi comparisons.',
        objectives: [
            'O1: Scrape and clean multi-year daily mandi arrival and modal price records.',
            'O2: Build Prophet + LSTM/XGBoost hybrid 7/15/30-day price forecasting models.',
            'O3: Develop an interactive Plotly/Streamlit dashboard with volatility alerts.',
            'O4: Evaluate MAPE and directional trend accuracy against ARIMA and Moving Average.'
        ],
        deliverables: 'Cleaned multi-mandi price dataset, hybrid Prophet-LSTM forecasting pipeline, live Streamlit dashboard, IEEE conference paper.',
        applications: 'FPO (Farmer Producer Organization) marketing desks, e-NAM price advisory portals, cold-storage hold-vs-sell decisions.',
        datasetChars: 'Agmarknet daily records (3–5 years, ~15,000+ rows across 5 crops & 10 mandis: min/max/modal price, arrivals in tonnes, rainfall covariate); rolling time-series CV.',
        milestones: [
            { obj: 'O1', milestone: 'Agmarknet ETL pipeline & missing-holiday imputation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Prophet + LSTM hybrid model trained & tuned', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Interactive multi-mandi Streamlit dashboard deployed', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Multi-horizon MAPE benchmark & IEEE paper draft', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Data Storage & Workstation Setup', 2000]],
            recurring: [['Cloud Dashboard Hosting (3 months)', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Mandi Data ETL & Cleaning', 1, 3, ''],
            ['O2: Prophet-LSTM Hybrid Modeling', 4, 7, 'o2'],
            ['O3: Interactive Dashboard UI', 8, 9, 'o3'],
            ['O4: Horizon Error Benchmarking', 10, 11, 'o4'],
            ['IEEE Paper Writing & Submission', 10, 12, 'pub']
        ]
    },
    'm5-t5': {
        techArea: 'Soil Informatics & Explainable Tabular ML',
        techCategory: 'Predictive Analytics & Precision Agronomy',
        briefProblem: 'Laboratory soil NPK testing has a 2–3 week turnaround, causing farmers to apply blanket fertilizer doses that degrade soil pH and waste capital.',
        objectives: [
            'O1: Engineer physicochemical interaction features (N:P, P:K, pH-EC, OC ratios).',
            'O2: Train Random Forest, XGBoost, and CatBoost multi-target soil nutrient models.',
            'O3: Generate SHAP feature-attribution explanations for agronomic interpretability.',
            'O4: Build a site-specific NPK dosage calculator validated against Soil Health Card norms.'
        ],
        deliverables: 'Feature-engineered soil dataset, CatBoost/XGBoost NPK predictor, SHAP explainability report, fertilizer recommendation web tool, IEEE paper.',
        applications: 'Soil testing mobile vans, Soil Health Card advisory portals, fertilizer retail decision support.',
        datasetChars: '1,200+ georeferenced soil samples (features: pH, EC, OC, moisture, temp, texture, previous crop; targets: available N, P, K in kg/ha); 5-fold stratified CV.',
        milestones: [
            { obj: 'O1', milestone: 'Soil dataset cleaning & ratio feature engineering', week: 'W1–W3' },
            { obj: 'O2', milestone: 'CatBoost/XGBoost multi-target training (R² > 0.85)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'SHAP summary & dosage recommender integration', week: 'W7–W9' },
            { obj: 'O4', milestone: 'SVR/MLR baseline comparison & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Soil Reference Validation Kit (optional)', 3500]],
            recurring: [['Lab Cross-Check Assays (10 samples)', 2500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Soil EDA & Feature Engineering', 1, 3, ''],
            ['O2: Ensemble Regression Training', 4, 6, 'o2'],
            ['O3: SHAP & Dosage Recommender', 7, 9, 'o3'],
            ['O4: Baseline Audit & Paper Writing', 10, 12, 'pub']
        ]
    },
    'm5-t6': {
        techArea: 'Real-Time Object Detection & Edge Inference',
        techCategory: 'Computer Vision & Autonomous Weeding',
        briefProblem: 'Uniform broadcast herbicide application wastes 60–80% of chemicals on bare soil and crops, driving up costs and herbicide resistance.',
        objectives: [
            'O1: Prepare annotated crop-vs-weed bounding-box dataset with mosaic augmentation.',
            'O2: Train YOLOv8n/YOLOv8s and optimize with TensorRT/ONNX FP16.',
            'O3: Map bounding-box centroids to virtual/relay nozzle spray zones.',
            'O4: Benchmark mAP@0.5, FPS, and simulated herbicide reduction against Faster R-CNN.'
        ],
        deliverables: 'Trained YOLOv8 weed detector weights, ONNX/TensorRT inference script, nozzle-zone mapping simulator, IEEE conference paper.',
        applications: 'Tractor-mounted smart boom sprayers, autonomous weeding rovers, UAV spot-spraying missions.',
        datasetChars: 'DeepWeeds / CropAndWeed (~2,500+ annotated RGB images, 640x640, multi-species weeds & crops under outdoor shadows); 75/15/10 train/val/test split.',
        milestones: [
            { obj: 'O1', milestone: 'YOLO-format dataset curation & augmentation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'YOLOv8n/s training & ONNX FP16 export (>30 FPS)', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Spray-zone centroid trigger logic verified', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Detector benchmark & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Edge SBC (Jetson Nano / RPi5 + Camera)', 14000], ['Cloud GPU Training Credits', 3000]],
            recurring: [['Field Image Collection Travel', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Weed Dataset & Labeling', 1, 3, ''],
            ['O2: YOLOv8 Training & ONNX Export', 4, 7, 'o2'],
            ['O3: Nozzle Zone Trigger Simulation', 8, 9, 'o3'],
            ['O4: FPS/mAP Benchmark & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t7': {
        techArea: 'Post-Harvest Machine Vision & Colorimetry',
        techCategory: 'Computer Vision & Quality Automation',
        briefProblem: 'Manual fruit sorting for ripeness and surface defects is subjective and slow, causing premature spoilage in cold-chain transit.',
        objectives: [
            'O1: Construct a diffused-lighting imaging box and capture multi-stage fruit images.',
            'O2: Extract HSV and CIE Lab* color-moment features fused with MobileNetV2.',
            'O3: Classify fruits into Unripe, Ripe, Overripe, and Defective grades.',
            'O4: Evaluate accuracy, Cohen’s Kappa, and sorting throughput (fruits/sec).'
        ],
        deliverables: 'Annotated fruit ripeness dataset, hybrid color-CNN grading model, real-time webcam sorting demo, IEEE conference paper.',
        applications: 'FPO packhouses, orchard grading conveyor belts, export quality-assurance stations.',
        datasetChars: 'Fruits-360 subset + 600 custom diffused-box images (224x224 RGB across 4 maturity classes); 70/15/15 stratified split.',
        milestones: [
            { obj: 'O1', milestone: 'Imaging chamber setup & 4-class dataset capture', week: 'W1–W3' },
            { obj: 'O2', milestone: 'CIE Lab* + MobileNetV2 hybrid pipeline trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Live conveyor/webcam grading demo functional', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Confusion matrix analysis & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['USB HD Camera + LED Diffuser Box', 3500]],
            recurring: [['Fresh Fruit Samples (4 batches)', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Imaging Box & Data Capture', 1, 3, ''],
            ['O2: Color-CNN Model Training', 4, 7, 'o2'],
            ['O3: Real-Time Grading Demo', 8, 9, 'o3'],
            ['O4: Evaluation & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t8': {
        techArea: 'Control Systems & Microclimate Modeling',
        techCategory: 'Protected Cultivation & Control Engineering',
        briefProblem: 'Solar radiation spikes cause rapid temperature and VPD swings inside polyhouses, stressing crops and wasting fan/fogger energy.',
        objectives: [
            'O1: Identify a thermodynamic ARX/state-space model of greenhouse temperature.',
            'O2: Design and tune PID and Model Predictive Control (MPC) loops.',
            'O3: Simulate disturbance rejection under external solar/ambient step changes.',
            'O4: Compare settling time, overshoot, and kWh energy savings vs. on/off thermostat.'
        ],
        deliverables: 'Greenhouse thermal simulator (Python), tuned PID & MPC controllers, disturbance-rejection plots, IEEE conference paper.',
        applications: 'Commercial floriculture polyhouses, hi-tech vegetable nurseries, research phytotrons.',
        datasetChars: '30-day greenhouse microclimate logs (1-min/5-min sampling: T_in, T_out, RH_in, solar W/m², vent/fogger duty cycle); chronological train/test split.',
        milestones: [
            { obj: 'O1', milestone: 'Thermal ARX system identification from sensor logs', week: 'W1–W3' },
            { obj: 'O2', milestone: 'PID & MPC controller tuning in Python/Simulink', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Solar disturbance & energy-saving simulations', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Control metric tables & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Microclimate Sensor Logger (Temp/RH/Lux)', 4500]],
            recurring: [['Polyhouse Access / Maintenance', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Thermal Model Identification', 1, 3, ''],
            ['O2: PID & MPC Controller Design', 4, 7, 'o2'],
            ['O3: Disturbance & Energy Trials', 8, 9, 'o3'],
            ['O4: Benchmarking & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t9': {
        techArea: 'Robotic Kinematics & Vision-Guided Manipulation',
        techCategory: 'Agricultural Robotics & Mechatronics',
        briefProblem: 'Rigid robotic arms bruise delicate fruits or collide with orchard branches when operating without 3D obstacle-aware motion planning.',
        objectives: [
            'O1: Model a 6-DOF manipulator in PyBullet/ROS2 with orchard branch obstacles.',
            'O2: Implement Damped Least Squares Inverse Kinematics for RGB-D fruit targets.',
            'O3: Integrate RRT* collision-free trajectory planning and force-limited gripper logic.',
            'O4: Benchmark harvest success rate and collision rate against straight-line IK.'
        ],
        deliverables: 'PyBullet/ROS2 orchard harvesting simulation, DLS-IK + RRT* planner code, trajectory visualization, IEEE conference paper.',
        applications: 'Autonomous apple/tomato/strawberry harvesters, greenhouse robotic pruning arms.',
        datasetChars: '500 randomized 3D orchard scenes (fruit XYZ coordinates, branch cylinder obstacles, RGB-D synthetic point clouds); Monte Carlo evaluation across 200 trials.',
        milestones: [
            { obj: 'O1', milestone: '6-DOF arm & orchard scene built in PyBullet/ROS2', week: 'W1–W3' },
            { obj: 'O2', milestone: 'DLS Inverse Kinematics solver converged (<5 mm error)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'RRT* obstacle avoidance & soft-gripper logic integrated', week: 'W7–W9' },
            { obj: 'O4', milestone: '200-trial success benchmark & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Workstation / GPU for PyBullet-ROS2', 3000], ['Servo Gripper Prototype (optional)', 6000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: 6-DOF Sim Environment', 1, 3, ''],
            ['O2: Inverse Kinematics Solver', 4, 6, 'o2'],
            ['O3: RRT* & Gripper Integration', 7, 9, 'o3'],
            ['O4: Monte Carlo Trials & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t10': {
        techArea: 'Autonomous UAV Path Planning & Energy Optimization',
        techCategory: 'UAVs & Aerial Robotics',
        briefProblem: 'Irregular field polygons, tree obstacles, and finite LiPo battery endurance cause incomplete drone spraying coverage and wasted turns.',
        objectives: [
            'O1: Discretize irregular GeoJSON farm fields with obstacle cells and wind vectors.',
            'O2: Implement Boustrophedon decomposition + turn-penalized A* coverage planner.',
            'O3: Add battery-aware Return-to-Home (RTH) split-mission scheduling.',
            'O4: Compare coverage %, total distance, and Wh energy against naive lawnmower sweep.'
        ],
        deliverables: 'Python UAV coverage planner, GeoJSON field simulator, energy-consumption plots, IEEE conference paper.',
        applications: 'Agri-spraying drone mission planners, aerial mapping UAVs, orchard canopy inspection.',
        datasetChars: '20 irregular farm polygon maps (1–15 hectares, 5–20 static obstacles each, UAV specs: 16 Ah LiPo, 8 m/s cruise, 4 m swath); benchmarked across all 20 maps.',
        milestones: [
            { obj: 'O1', milestone: 'GeoJSON grid discretization & obstacle mapper', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Turn-penalized A* coverage algorithm implemented', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Battery RTH mission-splitting logic verified', week: 'W7–W9' },
            { obj: 'O4', milestone: '20-field comparative benchmark & IEEE paper draft', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['QGroundControl / ArduPilot SITL Setup', 1500]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: GeoJSON Field Discretization', 1, 3, ''],
            ['O2: Modified A* Coverage Planner', 4, 6, 'o2'],
            ['O3: Battery-Aware RTH Splitting', 7, 9, 'o3'],
            ['O4: 20-Field Benchmark & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t11': {
        techArea: 'Wearable Bio-Telemetry & Unsupervised Anomaly Detection',
        techCategory: 'Precision Livestock Farming & IoT',
        briefProblem: 'Subclinical cattle illnesses (mastitis, lameness, estrus/heat stress) cause severe milk-yield drops before visible clinical signs appear.',
        objectives: [
            'O1: Extract time- and frequency-domain features from tri-axial neck-collar accelerometer data.',
            'O2: Train Isolation Forest and LSTM Autoencoder for behavioral anomaly scoring.',
            'O3: Classify normal (grazing/ruminating/resting) vs. anomalous illness states.',
            'O4: Measure F1-score, false alarm rate, and early-warning lead time (hours).'
        ],
        deliverables: 'Feature extraction pipeline, Isolation Forest + LSTM Autoencoder models, herd alert dashboard, IEEE conference paper.',
        applications: 'Commercial dairy farms, veterinary early-warning systems, automated estrus detection collars.',
        datasetChars: 'Cattle wearable tri-axial accelerometer + temperature time-series (10 Hz–1 Hz, >50,000 windows across grazing, rumination, lying, and stress anomalies); 70/30 normal-train/anomaly-test split.',
        milestones: [
            { obj: 'O1', milestone: 'Sliding-window FFT/RMS feature pipeline built', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Isolation Forest & LSTM Autoencoder trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Threshold calibration & alert dashboard built', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Lead-time & F1 evaluation + IEEE manuscript', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['MPU6050 + ESP32 Collar Prototype', 3500]],
            recurring: [['Dairy Farm Data Collection Visits', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Accelerometer Feature Pipeline', 1, 3, ''],
            ['O2: Anomaly Detection Modeling', 4, 7, 'o2'],
            ['O3: Alert Dashboard & Calibration', 8, 9, 'o3'],
            ['O4: Benchmark & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t12': {
        techArea: 'Agri-Meteorology & Deep Sequence Forecasting',
        techCategory: 'Time-Series Forecasting & Early Warning',
        briefProblem: 'Coarse regional weather bulletins miss farm-level microclimatic rain, heatwave, and frost events needed for spraying and irrigation timing.',
        objectives: [
            'O1: Ingest 5+ years of NASA POWER / OpenWeatherMap hourly/daily weather series.',
            'O2: Train a multi-variate Stacked LSTM/GRU for 24h–72h temp and rain forecasting.',
            'O3: Integrate live API polling with automated Telegram/SMS extreme-weather alerts.',
            'O4: Benchmark RMSE and rain-event F1 against Persistence and ARIMA.'
        ],
        deliverables: 'NASA POWER ETL script, Stacked LSTM weather model, live alert web app, IEEE conference paper.',
        applications: 'Spraying-window planners, frost/heatwave farm alerts, irrigation scheduling APIs.',
        datasetChars: '5–10 years of daily/hourly meteorological records (Tmax, Tmin, RH, wind, solar radiation, precipitation; ~3,650+ daily rows); chronological 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'NASA POWER API ingestion & lag-feature builder', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Stacked LSTM/GRU 24h–72h forecaster trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Live weather API + alert trigger deployed', week: 'W8–W9' },
            { obj: 'O4', milestone: 'ARIMA baseline comparison & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Cloud Server Setup', 1500]],
            recurring: [['Weather/SMS API Credits (3 months)', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Weather Data ETL & Features', 1, 3, ''],
            ['O2: Stacked LSTM Training', 4, 7, 'o2'],
            ['O3: Live API & Alert System', 8, 9, 'o3'],
            ['O4: Evaluation & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t13': {
        techArea: 'Hybrid Expert Systems & Sustainable Agronomy',
        techCategory: 'Knowledge-Based AI & Decision Support',
        briefProblem: 'Continuous cereal monocropping exhausts soil nitrogen and builds pest cycles, yet farmers lack automated multi-season rotation planners.',
        objectives: [
            'O1: Encode agronomic pest-break and legume N-fixation rules into a knowledge base.',
            'O2: Train a Random Forest crop-soil suitability scorer on regional yield data.',
            'O3: Combine rule constraints with ML scoring to recommend 3-season rotations.',
            'O4: Quantify soil N-balance gain and net profit vs. monocropping.'
        ],
        deliverables: 'Agronomic rule engine, ML suitability scorer, 3-season rotation recommender app, IEEE conference paper.',
        applications: 'State agriculture extension portals, regenerative farming programs, FPO seasonal planning.',
        datasetChars: '2,200+ crop-soil suitability records (N, P, K, pH, rainfall, temp, 22 crops) + curated legume N-fixation & pest-family compatibility matrix.',
        milestones: [
            { obj: 'O1', milestone: 'Agronomic rotation rules & legume N-matrix encoded', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Random Forest suitability scorer (>95% accuracy)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Hybrid 3-season planner & N-balance simulator', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Monocrop vs. rotation audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Agronomy Reference Manuals', 1000]],
            recurring: [['Web Hosting (3 months)', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Agronomic Rule Encoding', 1, 3, ''],
            ['O2: ML Suitability Scorer', 4, 6, 'o2'],
            ['O3: Hybrid Rotation Engine', 7, 9, 'o3'],
            ['O4: Impact Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t14': {
        techArea: 'Retrieval-Augmented Generation (RAG) & Domain NLP',
        techCategory: 'Generative AI & Natural Language Processing',
        briefProblem: 'General-purpose LLMs hallucinate pesticide dosages and crop varieties, creating safety risks when farmers rely on ungrounded chatbots.',
        objectives: [
            'O1: Parse and chunk verified ICAR/UAS GKVK Package of Practices manuals.',
            'O2: Build a FAISS/Chroma vector index using multilingual sentence embeddings.',
            'O3: Implement RAG prompt grounding with mandatory source-page citations.',
            'O4: Evaluate RAGAS faithfulness and answer relevance vs. zero-shot LLM.'
        ],
        deliverables: 'Indexed agricultural vector DB, RAG chatbot web interface with citations, 100-question evaluation benchmark, IEEE conference paper.',
        applications: 'Kisan Call Center AI copilot, WhatsApp/Telegram farmer helpdesks, university extension portals.',
        datasetChars: '10–15 official extension PDFs (~2,000 text chunks) + 100 curated ground-truth farmer Q&A pairs covering pests, dosages, and varieties.',
        milestones: [
            { obj: 'O1', milestone: 'PDF parsing, metadata tagging & chunking pipeline', week: 'W1–W3' },
            { obj: 'O2', milestone: 'FAISS vector store & hybrid BM25+dense retrieval', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Citation-grounded RAG chatbot UI deployed', week: 'W7–W9' },
            { obj: 'O4', milestone: 'RAGAS hallucination audit & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Vector DB / Embedding Setup', 1500]],
            recurring: [['LLM Inference API Credits (3 months)', 3500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Extension PDF Chunking', 1, 3, ''],
            ['O2: Vector Index & Retrieval', 4, 6, 'o2'],
            ['O3: Grounded RAG Chatbot UI', 7, 9, 'o3'],
            ['O4: RAGAS Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t15': {
        techArea: 'Satellite Remote Sensing & Geospatial ML',
        techCategory: 'Remote Sensing & Earth Observation',
        briefProblem: 'Manual Crop Cutting Experiments (CCEs) for district yield estimation are expensive and available only post-harvest.',
        objectives: [
            'O1: Extract cloud-masked Sentinel-2 NDVI, EVI, and NDWI time-series via Google Earth Engine.',
            'O2: Compute phenological peak, integral, and slope features per district/season.',
            'O3: Train XGBoost/Random Forest spatial yield regressors against DES/ICRISAT records.',
            'O4: Evaluate spatial cross-validation R² and RMSE 30 days prior to harvest.'
        ],
        deliverables: 'GEE Python extraction script, phenological feature dataset, XGBoost yield-mapping pipeline, IEEE conference paper.',
        applications: 'PMFBY crop insurance yield estimation, state food-security forecasting, commodity procurement planning.',
        datasetChars: '5–8 years of Sentinel-2/MODIS 16-day composites paired with district-level crop yield (kg/ha) across 30+ districts (~200+ district-seasons); Leave-One-Year-Out CV.',
        milestones: [
            { obj: 'O1', milestone: 'GEE cloud-masking & NDVI/EVI extraction script', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Phenology curve smoothing & feature engineering', week: 'W4–W6' },
            { obj: 'O3', milestone: 'XGBoost yield model & district yield maps', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Pre-harvest lead-time audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['GIS Workstation / Cloud Storage', 2000]],
            recurring: [['Field Ground-Truth Travel', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: GEE Satellite Extraction', 1, 3, ''],
            ['O2: Phenological Feature Build', 4, 6, 'o2'],
            ['O3: XGBoost Yield Mapping', 7, 9, 'o3'],
            ['O4: LOYO-CV & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t16': {
        techArea: 'Operations Research & Perishable Cold-Chain Logistics',
        techCategory: 'Optimization & Supply Chain Analytics',
        briefProblem: 'Unoptimized farm-to-mandi collection routes and cold-chain delays cause 15–25% post-harvest spoilage in fruits and vegetables.',
        objectives: [
            'O1: Formulate a Capacitated Vehicle Routing Problem with Time Windows (CVRPTW) & spoilage decay.',
            'O2: Implement the MILP/metaheuristic solver using Google OR-Tools / PuLP.',
            'O3: Simulate multi-farm collection under heterogeneous truck capacities and temperature decay.',
            'O4: Quantify transport cost savings and spoilage % reduction vs. greedy routing.'
        ],
        deliverables: 'OR-Tools CVRPTW solver, interactive route-map visualizer, cost-spoilage sensitivity report, IEEE conference paper.',
        applications: 'FPO aggregation centers, dairy/horticulture cold-chain startups, state mandi logistics.',
        datasetChars: '25–50 georeferenced farm pickup nodes, 3 cold-storage hubs, time windows, Q10 thermal spoilage rates, and truck capacity/fuel matrices.',
        milestones: [
            { obj: 'O1', milestone: 'MILP mathematical formulation with spoilage penalty', week: 'W1–W3' },
            { obj: 'O2', milestone: 'OR-Tools solver convergence on 25–50 node graphs', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Interactive Folium route map & sensitivity tests', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Greedy vs. MILP benchmark & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Solver Compute / Mapping Setup', 1500]],
            recurring: [['FPO Logistics Survey Visits', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: MILP Spoilage Formulation', 1, 3, ''],
            ['O2: OR-Tools Solver Build', 4, 6, 'o2'],
            ['O3: Route Map & Sensitivity', 7, 9, 'o3'],
            ['O4: Benchmark & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t17': {
        techArea: 'Digital Twins & Controlled-Environment IoT',
        techCategory: 'Smart Hydroponics & Cyber-Physical Systems',
        briefProblem: 'Rapid pH and EC drift in recirculating NFT hydroponics blocks root nutrient absorption within hours if not predicted and corrected.',
        objectives: [
            'O1: Stream reservoir pH, EC, water temp, and dissolved oxygen via ESP32.',
            'O2: Build a digital-twin state estimator and ARIMA/XGBoost drift forecaster.',
            'O3: Automate peristaltic acid/base/nutrient dosing alerts with safety interlocks.',
            'O4: Measure time-in-optimal-zone (%) and nutrient solution savings.'
        ],
        deliverables: 'Hydroponic IoT telemetry node, digital twin dashboard, drift-forecasting model, IEEE conference paper.',
        applications: 'Urban vertical farms, commercial hydroponic lettuce/strawberry greenhouses, research labs.',
        datasetChars: '30-day continuous 5-min reservoir logs (~8,600 rows: pH, EC mS/cm, water temp °C, DO mg/L, dosing events); chronological 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'pH/EC probe calibration & ESP32 telemetry stream', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Drift forecaster & digital twin UI operational', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Safety-interlocked dosing logic tested', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Stability comparison & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Analog pH & EC Probes + ESP32 + Pumps', 7500]],
            recurring: [['Hydroponic Nutrient Solutions & Buffers', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Probe Calibration & IoT Node', 1, 3, ''],
            ['O2: Drift Forecaster & Twin UI', 4, 7, 'o2'],
            ['O3: Dosing Interlock Testing', 8, 9, 'o3'],
            ['O4: Stability Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t18': {
        techArea: 'Small-Object Detection & Integrated Pest Management',
        techCategory: 'Computer Vision & Smart Pest Surveillance',
        briefProblem: 'Tiny insects (whiteflies, thrips, aphids) on yellow sticky traps are missed by standard detectors and tedious to count manually.',
        objectives: [
            'O1: Annotate high-resolution yellow sticky-trap images for 3–5 pest species.',
            'O2: Implement SAHI (Slicing Aided Hyper Inference) + YOLOv8 for dense tiny pests.',
            'O3: Compute Economic Threshold Level (ETL) alerts from trap counts.',
            'O4: Benchmark counting MAE and mAP@0.5 against full-frame YOLOv8 and OpenCV blobs.'
        ],
        deliverables: 'Annotated sticky-trap dataset, SAHI-YOLOv8 counter script, ETL advisory dashboard, IEEE conference paper.',
        applications: 'Polyhouse IPM scouting, cotton/chili whitefly monitoring, automated smart pest traps.',
        datasetChars: '300–500 high-res trap images (3000x4000 px) sliced into 640x640 overlapping tiles (~4,000+ insect instances); 70/15/15 image-level split.',
        milestones: [
            { obj: 'O1', milestone: 'Trap imaging & bounding-box annotation completed', week: 'W1–W3' },
            { obj: 'O2', milestone: 'SAHI + YOLOv8 tiny-pest detector trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'ETL threshold alerting & species breakdown', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Manual-vs-AI count R² audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Macro Smartphone Lens + Tripod + Traps', 2500], ['Cloud GPU Training Credits', 2000]],
            recurring: [['Yellow Sticky Traps (field batches)', 800], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Trap Capture & Annotation', 1, 3, ''],
            ['O2: SAHI-YOLOv8 Training', 4, 7, 'o2'],
            ['O3: ETL Alerting Dashboard', 8, 9, 'o3'],
            ['O4: Count Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t19': {
        techArea: 'Hydro-Chemical Informatics & Classification',
        techCategory: 'Water Sustainability & Machine Learning',
        briefProblem: 'Using borewell or canal water with high Sodium Adsorption Ratio (SAR) and salinity causes soil sodicity and poor germination.',
        objectives: [
            'O1: Compute Weighted Arithmetic WQI and SAR from physicochemical water parameters.',
            'O2: Train Random Forest, XGBoost, and RBF-SVM irrigation suitability classifiers.',
            'O3: Identify dominant salinity/alkalinity drivers using feature importance.',
            'O4: Build an instant water-report suitability checker for farmers.'
        ],
        deliverables: 'Water quality WQI/SAR calculator, multi-class suitability ML model, Streamlit checker app, IEEE conference paper.',
        applications: 'Borewell water testing labs, canal command area monitoring, drip-system clogging prevention.',
        datasetChars: '600+ groundwater/irrigation samples (pH, EC, TDS, Na+, Ca2+, Mg2+, Cl-, HCO3-, NO3-, SAR; 4 suitability classes); 5-fold stratified CV.',
        milestones: [
            { obj: 'O1', milestone: 'CGWB/lab dataset cleaning & WQI/SAR computation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'RF/XGBoost/SVM multi-class training (>94% F1)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Feature attribution & Streamlit checker built', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Confusion matrix audit & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Portable TDS/pH/EC Meter', 2500]],
            recurring: [['Lab Ion Cross-Check (5 samples)', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Water Data & WQI/SAR Calc', 1, 3, ''],
            ['O2: Multi-Class ML Training', 4, 6, 'o2'],
            ['O3: Web Suitability Checker', 7, 9, 'o3'],
            ['O4: Evaluation & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t20': {
        techArea: 'Evolutionary Computation & Multi-Objective Optimization',
        techCategory: 'Optimization & Farm Resource Planning',
        briefProblem: 'Farmers must balance conflicting goals—maximizing profit while staying within seasonal water, labor, and soil fertility limits.',
        objectives: [
            'O1: Formulate multi-plot crop allocation with water, land, and labor constraints.',
            'O2: Implement NSGA-II (Non-dominated Sorting Genetic Algorithm II) in Python (DEAP/pymoo).',
            'O3: Generate Pareto-optimal trade-off fronts (Net Profit vs. Water Consumed).',
            'O4: Benchmark hypervolume and profit gain against greedy and single-objective LP.'
        ],
        deliverables: 'NSGA-II crop-scheduling solver, Pareto front interactive visualizer, resource-allocation report, IEEE conference paper.',
        applications: 'Watershed cooperative planning, multi-acre commercial farms, irrigation command area allocation.',
        datasetChars: 'Regional crop matrix (12–15 crops: water mm/ha, labor-days, NPK demand, yield, mandi price) + 10-plot farm constraint scenarios.',
        milestones: [
            { obj: 'O1', milestone: 'Multi-objective math model & constraint penalties', week: 'W1–W3' },
            { obj: 'O2', milestone: 'NSGA-II chromosome encoding & crossover/mutation', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Pareto front & convergence diagnostics', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Greedy/LP comparison & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['Farmer Constraint Survey', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Multi-Objective Formulation', 1, 3, ''],
            ['O2: NSGA-II Implementation', 4, 6, 'o2'],
            ['O3: Pareto Front Analysis', 7, 9, 'o3'],
            ['O4: LP Comparison & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t21': {
        techArea: 'Industrial IoT & Machinery Prognostics',
        techCategory: 'Predictive Maintenance & Signal Processing',
        briefProblem: 'Unplanned tractor and harvester failures during peak sowing/harvesting windows cause costly downtime and repair bills.',
        objectives: [
            'O1: Extract time-frequency features (RMS, kurtosis, crest factor, FFT peaks) from vibration logs.',
            'O2: Train Random Forest & XGBoost fault classifiers across healthy/bearing/imbalance states.',
            'O3: Build a real-time diagnostic alert dashboard with failure probability scoring.',
            'O4: Evaluate ROC-AUC and false-positive rate against static threshold alarms.'
        ],
        deliverables: 'FFT feature-extraction pipeline, fault-diagnosis classifier, diagnostic dashboard, IEEE conference paper.',
        applications: 'Tractor Custom Hiring Centers (CHCs), combine harvester fleets, agro-processing mill motors.',
        datasetChars: '2,000+ vibration/thermal/RPM telemetry segments (CWRU bearing benchmark + synthetic tractor RPM-load profiles); stratified 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'FFT & statistical vibration feature extractor built', week: 'W1–W3' },
            { obj: 'O2', milestone: 'RF/XGBoost fault classifier trained (AUC > 0.96)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Live diagnostic probability UI built', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Threshold baseline benchmark & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['ADXL345 Vibration + Thermocouple + ESP32', 4000]],
            recurring: [['Machinery Test Bench Access', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Vibration FFT Pipeline', 1, 3, ''],
            ['O2: Fault Classifier Training', 4, 6, 'o2'],
            ['O3: Diagnostic Alert UI', 7, 9, 'o3'],
            ['O4: Benchmark & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t22': {
        techArea: 'High-Throughput Plant Phenotyping & Image Segmentation',
        techCategory: 'Computer Vision & Agronomy',
        briefProblem: 'Dedicated optical LAI-2200 meters are prohibitively expensive for routine canopy growth and nitrogen-uptake monitoring.',
        objectives: [
            'O1: Segment green canopy pixels from soil background using HSV + ExG (2G-R-B) thresholding.',
            'O2: Apply morphological noise removal and compute gap-fraction canopy cover.',
            'O3: Calibrate Beer-Lambert exponential regression against ground-truth LAI.',
            'O4: Validate R² and RMSE across sunny and overcast field lighting.'
        ],
        deliverables: 'OpenCV LAI segmentation script, Beer-Lambert calibration curve, mobile-ready estimator, IEEE conference paper.',
        applications: 'Crop breeding trial phenotyping, precision nitrogen top-dressing, drought-stress tracking.',
        datasetChars: '250+ top-down nadir RGB canopy photos across 4 growth stages paired with ground-truth LAI/biomass reference; 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'Nadir canopy image collection & manual ground masks', week: 'W1–W3' },
            { obj: 'O2', milestone: 'HSV + ExG segmentation pipeline (>90% IoU)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Beer-Lambert LAI regression calibration', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Lighting-invariance audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Color Checker Card & Monopod', 2000]],
            recurring: [['Field Plot Access', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Canopy Imaging & Masks', 1, 3, ''],
            ['O2: HSV-ExG Segmentation', 4, 6, 'o2'],
            ['O3: Beer-Lambert Calibration', 7, 9, 'o3'],
            ['O4: Lighting Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t23': {
        techArea: 'Seed Technology Informatics & Tabular ML',
        techCategory: 'Predictive Analytics & Quality Control',
        briefProblem: 'Standard blotter/paper-towel germination tests take 7–14 days and destroy seed lots, delaying certification.',
        objectives: [
            'O1: Compile seed-lot physical, moisture, age, and storage temperature datasets.',
            'O2: Train Random Forest & Gradient Boosting germination viability predictors.',
            'O3: Quantify critical storage thresholds via permutation importance & PDP plots.',
            'O4: Benchmark ROC-AUC and Brier Score against Logistic Regression.'
        ],
        deliverables: 'Seed viability ML pipeline, feature-importance & PDP diagnostics, batch-testing web tool, IEEE conference paper.',
        applications: 'State seed certification agencies, seed-bank cold-storage monitoring, farmer pre-sowing vigor checks.',
        datasetChars: '500–1,000 seed-lot records (temp °C, moisture %, seed age months, 100-seed weight mg, EC µS/cm; binary & % germination targets); 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'Seed-lot dataset curation & exploratory analysis', week: 'W1–W3' },
            { obj: 'O2', milestone: 'RF/XGBoost viability model trained (AUC > 0.92)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'PDP storage-threshold curves generated', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Baseline comparison & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Digital Moisture Meter & Scale', 3000]],
            recurring: [['Seed Lots & Blotter Consumables', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Seed Dataset Curation', 1, 3, ''],
            ['O2: Viability Model Training', 4, 6, 'o2'],
            ['O3: PDP Threshold Analysis', 7, 9, 'o3'],
            ['O4: Benchmark & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t24': {
        techArea: 'Ecological Computer Vision & Biodiversity Analytics',
        techCategory: 'Computer Vision & Smart Orchards',
        briefProblem: 'Manual pollinator counts in orchards are labor-intensive and disturb bees, leaving pollination deficits undetected.',
        objectives: [
            'O1: Curate time-lapse flower-patch frames with bees, hoverflies, and butterflies.',
            'O2: Train YOLOv8n with small-object augmentation for pollinator species detection.',
            'O3: Compute hourly visitation rates and Shannon Diversity Index automatically.',
            'O4: Benchmark mAP@0.5 and count MAE against motion-subtraction baselines.'
        ],
        deliverables: 'Pollinator YOLOv8n weights, temporal activity & Shannon index script, orchard report, IEEE conference paper.',
        applications: 'Apple/mango/sunflower pollination management, pesticide-impact ecological audits, apiary placement.',
        datasetChars: '1,200+ flower-patch camera frames (1280x720 RGB, 3 pollinator classes, varying petal backgrounds); 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Time-lapse flower image capture & annotation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'YOLOv8n small-insect detector trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Visitation rate & Shannon index aggregator', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Count MAE audit & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Raspberry Pi Camera + Weatherproof Case', 4500]],
            recurring: [['Field Power Bank / Battery', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Flower Patch Capture & Labels', 1, 3, ''],
            ['O2: YOLOv8n Insect Training', 4, 7, 'o2'],
            ['O3: Diversity Index Aggregator', 8, 9, 'o3'],
            ['O4: MAE Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t25': {
        techArea: 'IoT Gas-Thermal Sensing & Circular Agriculture',
        techCategory: 'IoT Analytics & Classification',
        briefProblem: 'Applying immature compost causes nitrogen tie-up and root burn, while lab C:N ratio testing is slow and costly.',
        objectives: [
            'O1: Log compost pile core temp, moisture, pH, and NH3/CO2 gas telemetry.',
            'O2: Engineer thermal-phase and gas-ratio features across 45-day cycles.',
            'O3: Train RBF-SVM and Random Forest maturity classifiers (Active/Curing/Mature).',
            'O4: Validate accuracy and zero-immature-false-positive safety.'
        ],
        deliverables: 'Compost sensor probe dataset, SVM/RF maturity classifier, mobile status indicator, IEEE conference paper.',
        applications: 'Municipal bio-waste plants, organic farm compost yards, commercial bio-fertilizer units.',
        datasetChars: '400+ multi-day pile readings (core temp °C, moisture %, NH3 ppm, CO2 ppm, pH, pile age days; 3 maturity classes); 5-fold stratified CV.',
        milestones: [
            { obj: 'O1', milestone: 'Compost probe assembly & 45-day data logging', week: 'W1–W4' },
            { obj: 'O2', milestone: 'Gas-thermal feature engineering & normalization', week: 'W5–W6' },
            { obj: 'O3', milestone: 'SVM/RF maturity classifier trained (>93% F1)', week: 'W7–W9' },
            { obj: 'O4', milestone: 'C:N lab correlation & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['DS18B20 Probe, MQ137 NH3, CO2, ESP32', 5000]],
            recurring: [['Lab C:N Reference Tests (3 samples)', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Probe Build & Pile Logging', 1, 4, ''],
            ['O2: Feature Engineering', 5, 6, 'o2'],
            ['O3: Maturity Classifier Training', 7, 9, 'o3'],
            ['O4: Lab Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t26': {
        techArea: 'Smart Agri-Microgrids & Load Scheduling',
        techCategory: 'Energy Informatics & Optimization',
        briefProblem: 'Irrigation pumping during peak grid tariffs or low solar generation inflates farm electricity and diesel bills.',
        objectives: [
            'O1: Forecast 24-hour rooftop/ground solar PV generation using LSTM.',
            'O2: Formulate a MILP pump-scheduling model with time-of-use tariffs and tank storage.',
            'O3: Align irrigation pump runtime with peak solar windows.',
            'O4: Quantify energy cost reduction (%) and solar self-consumption ratio.'
        ],
        deliverables: 'LSTM solar forecaster, MILP pump-load scheduler, 24h dispatch visualizer, IEEE conference paper.',
        applications: 'PM-KUSUM solarized farm feeders, polyhouse microgrids, cooperative borewell clusters.',
        datasetChars: '1-year hourly solar irradiance, PV kW output, pump load kW, and ToU tariff schedules (~8,760 rows); seasonal train/test split.',
        milestones: [
            { obj: 'O1', milestone: 'Solar PV + tariff dataset cleaning & LSTM training', week: 'W1–W4' },
            { obj: 'O2', milestone: 'MILP pump scheduling model formulated in PuLP', week: 'W5–W7' },
            { obj: 'O3', milestone: '24h dispatch simulation & sensitivity runs', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Cost-saving benchmark & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Energy Meter Logger (optional)', 3000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Solar LSTM Forecaster', 1, 4, ''],
            ['O2: MILP Pump Scheduler', 5, 7, 'o2'],
            ['O3: Dispatch Simulations', 8, 9, 'o3'],
            ['O4: Cost Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t27': {
        techArea: 'Chemometrics, Spectroscopy & Food Quality AI',
        techCategory: 'Agri-Food Informatics & Machine Learning',
        briefProblem: 'Milk adulteration (water, urea, starch, detergent) at village collection centers threatens food safety and fair farmer payouts.',
        objectives: [
            'O1: Preprocess NIR/physicochemical milk spectra using Savitzky-Golay smoothing & SNV.',
            'O2: Train PLSR models for rapid fat % and protein % estimation.',
            'O3: Train SVM/Random Forest classifiers to detect multiple adulterants.',
            'O4: Evaluate detection accuracy, sensitivity, and fat/protein RMSE.'
        ],
        deliverables: 'Spectral preprocessing pipeline, PLSR composition model, adulteration classifier, IEEE conference paper.',
        applications: 'Village dairy cooperative testing booths, milk chilling centers, food safety inspection.',
        datasetChars: '500+ milk samples (NIR absorbance bands + density, conductivity, fat %, SNF % across pure & 4 adulterants); stratified 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'Spectral smoothing, SNV & PCA exploration', week: 'W1–W3' },
            { obj: 'O2', milestone: 'PLSR fat/protein regression calibrated (R² > 0.90)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Multi-adulterant SVM/RF classifier trained', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Sensitivity/specificity audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Milk Analyzer / Conductivity Probe', 4500]],
            recurring: [['Milk & Reagent Test Samples', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Spectral Preprocessing & PCA', 1, 3, ''],
            ['O2: PLSR Composition Model', 4, 6, 'o2'],
            ['O3: Adulteration Classifier', 7, 9, 'o3'],
            ['O4: Benchmark & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t28': {
        techArea: 'Thermal Satellite Remote Sensing & Air Quality Analytics',
        techCategory: 'Earth Observation & Environmental AI',
        briefProblem: 'Post-harvest crop residue burning triggers severe PM2.5 air pollution spikes, requiring automated burn-scar and hotspot tracking.',
        objectives: [
            'O1: Ingest VIIRS active-fire thermal hotspots and Sentinel-2 Normalized Burn Ratio (NBR).',
            'O2: Cluster spatial-temporal fire events using DBSCAN to suppress false positives.',
            'O3: Correlate lagged upwind burn area with CPCB ground-station PM2.5 spikes.',
            'O4: Evaluate burn-scar F1-score and PM2.5 lag correlation R².'
        ],
        deliverables: 'Satellite fire-hotspot clustering script, NBR burn-scar maps, PM2.5 lag-correlation report, IEEE conference paper.',
        applications: 'State pollution control boards, agricultural residue-management subsidies, district enforcement.',
        datasetChars: 'Multi-season VIIRS thermal points + Sentinel-2 NBR rasters + hourly CPCB PM2.5 station logs across 2 harvest months; spatial-temporal validation.',
        milestones: [
            { obj: 'O1', milestone: 'VIIRS + Sentinel-2 NBR ingestion pipeline', week: 'W1–W3' },
            { obj: 'O2', milestone: 'DBSCAN hotspot clustering & false-alarm filtering', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Upwind trajectory & PM2.5 lag correlation', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Burn-scar IoU audit & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['GIS Cloud Workspace', 1500]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: VIIRS & NBR Ingestion', 1, 3, ''],
            ['O2: DBSCAN Fire Clustering', 4, 6, 'o2'],
            ['O3: PM2.5 Lag Correlation', 7, 9, 'o3'],
            ['O4: IoU Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t29': {
        techArea: 'Geostatistics & Variable-Rate Mechatronics Simulation',
        techCategory: 'Precision Agriculture & Control Systems',
        briefProblem: 'Blanket uniform fertilizer spreading wastes nutrients on fertile zones and starves deficient patches.',
        objectives: [
            'O1: Fit empirical variograms and Ordinary Kriging maps from georeferenced soil samples.',
            'O2: Convert Kriging nutrient maps into GPS-indexed Variable Rate (VRA) prescription zones.',
            'O3: Simulate PID actuator flow-rate tracking along a tractor GPS path.',
            'O4: Quantify fertilizer saved (%) and application error vs. blanket spreading.'
        ],
        deliverables: 'Ordinary Kriging mapper, VRA prescription GeoJSON generator, PID spreader simulator, IEEE conference paper.',
        applications: 'Precision tractor spreaders, cooperative smart-machinery hubs, plantation nutrient management.',
        datasetChars: '150–300 georeferenced grid soil points (Lat, Lon, N, P, K kg/ha) + simulated tractor GPS waypoints at 1 Hz.',
        milestones: [
            { obj: 'O1', milestone: 'Variogram modeling & Ordinary Kriging map built', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Management zone clustering & prescription map', week: 'W4–W6' },
            { obj: 'O3', milestone: 'PID variable-rate spreader simulator verified', week: 'W7–W9' },
            { obj: 'O4', milestone: 'IDW vs. Kriging & savings audit + IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['GPS Module + Stepper Valve Bench Kit', 4500]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Kriging Soil Mapping', 1, 3, ''],
            ['O2: VRA Prescription Zones', 4, 6, 'o2'],
            ['O3: PID Spreader Simulation', 7, 9, 'o3'],
            ['O4: Savings Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t30': {
        techArea: 'Coupled Bio-Systems IoT & Predictive Control',
        techCategory: 'Aquaponics & Smart Controlled Environments',
        briefProblem: 'Ammonia spikes and DO drops in coupled fish-plant aquaponics harm both fish and crops within hours if feeding is not regulated.',
        objectives: [
            'O1: Monitor water temp, pH, DO, ammonia, nitrate, and turbidity via IoT sensors.',
            'O2: Train an XGBoost predictor for 6-hour ammonia/DO drift.',
            'O3: Design a hybrid rule-ML automated fish-feeder controller.',
            'O4: Evaluate Feed Conversion Ratio (FCR) and water-quality stability.'
        ],
        deliverables: 'Aquaponics telemetry dataset, ammonia-drift XGBoost model, automated feeding controller, IEEE conference paper.',
        applications: 'Commercial urban aquaponics farms, integrated fish-vegetable greenhouses, aquaculture hatcheries.',
        datasetChars: '4–6 weeks of 15-min aquaponics logs (~3,000 rows: pH, DO mg/L, NH3 mg/L, NO3 mg/L, temp °C, feed g); chronological 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Aquaponics sensor array & logger operational', week: 'W1–W3' },
            { obj: 'O2', milestone: 'XGBoost ammonia/DO drift predictor trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Automated servo feeder control logic tested', week: 'W8–W9' },
            { obj: 'O4', milestone: 'FCR & stability audit + IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['DO/pH/Temp Probes + Servo Feeder + ESP32', 8000]],
            recurring: [['Fish Feed & Water Test Strips', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Sensor Node & Telemetry', 1, 3, ''],
            ['O2: Ammonia Drift Predictor', 4, 7, 'o2'],
            ['O3: Feeder Control Logic', 8, 9, 'o3'],
            ['O4: FCR Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t31': {
        techArea: 'Post-Harvest Machine Vision & Instance Segmentation',
        techCategory: 'Computer Vision & Food Quality',
        briefProblem: 'Manual mandi grading of rice and wheat for broken, chalky, or discolored kernels is slow and prone to pricing disputes.',
        objectives: [
            'O1: Capture backlit grain-tray images and separate touching kernels via Watershed.',
            'O2: Extract morphological (aspect ratio, area) and Lab* color features per kernel.',
            'O3: Train an EfficientNet-B0 classifier across Whole, Broken, Chalky, and Foreign classes.',
            'O4: Benchmark grading accuracy and throughput (grains/sec) vs. Otsu+SVM.'
        ],
        deliverables: 'Watershed kernel-segmentation script, EfficientNet grain grader, mandi grading demo, IEEE conference paper.',
        applications: 'e-NAM assaying labs, rice/flour mill intake lines, FPO procurement centers.',
        datasetChars: 'Kaggle Rice Image Dataset (75,000 kernels) + 500 backlit touching-grain tray photos; 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Backlit tray setup & Watershed kernel separation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Morphological + color feature extractor', week: 'W4–W5' },
            { obj: 'O3', milestone: 'EfficientNet-B0 defect classifier (>96% F1)', week: 'W6–W9' },
            { obj: 'O4', milestone: 'Throughput benchmark & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Backlit LED Tray + Macro Camera', 3000]],
            recurring: [['Grain Samples (Rice/Wheat)', 500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Backlit Setup & Watershed', 1, 3, ''],
            ['O2: Morphological Feature Build', 4, 5, 'o2'],
            ['O3: EfficientNet Grader Training', 6, 9, 'o3'],
            ['O4: Throughput & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t32': {
        techArea: 'Hydro-Meteorology & Stacking Ensemble Learning',
        techCategory: 'Time-Series & Ensemble Machine Learning',
        briefProblem: 'Single ML models fail to capture non-linear monsoon dynamics across humidity, pressure, wind shear, and temperature.',
        objectives: [
            'O1: Curate 15+ years of daily meteorological station records and lag features.',
            'O2: Build a two-level Stacking Ensemble (RF + XGBoost + LightGBM -> Ridge/Logistic).',
            'O3: Apply SMOTE/class-weighting for extreme-rainfall event detection.',
            'O4: Benchmark RMSE, R², and Critical Success Index (CSI) against single models.'
        ],
        deliverables: 'Meteorological feature pipeline, two-level Stacking Ensemble model, monsoon forecast notebook, IEEE conference paper.',
        applications: 'District agromet advisories, reservoir inflow planning, kharif sowing-window alerts.',
        datasetChars: '15–30 years of daily station weather data (~5,500–10,000 rows: rainfall mm, Tmax, Tmin, RH, pressure, wind); chronological train/val/test split.',
        milestones: [
            { obj: 'O1', milestone: 'Station data cleaning & lag/rolling features', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Base learners (RF, XGB, LGBM) tuned via CV', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Meta-learner stacking & SMOTE extreme-rain tuning', week: 'W7–W9' },
            { obj: 'O4', milestone: 'CSI/RMSE ablation & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Weather Data & Lag Features', 1, 3, ''],
            ['O2: Base Learner Tuning', 4, 6, 'o2'],
            ['O3: Stacking & SMOTE Tuning', 7, 9, 'o3'],
            ['O4: CSI Benchmark & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t33': {
        techArea: 'Agri-FinTech & Actuarial Risk Modeling',
        techCategory: 'Tabular ML & Explainable Risk Analytics',
        briefProblem: 'Flat district-level crop insurance premiums misprice localized drought/flood risks and slow down claim verification.',
        objectives: [
            'O1: Compute Standardized Precipitation Index (SPI) and historical yield anomalies.',
            'O2: Train imbalanced XGBoost/LightGBM claim-likelihood & loss-ratio models.',
            'O3: Use SHAP values to explain localized premium risk tiers.',
            'O4: Evaluate ROC-AUC, PR-AUC, and Brier Score against Logistic Regression.'
        ],
        deliverables: 'SPI-yield anomaly dataset, calibrated XGBoost risk scorer, SHAP actuarial report, IEEE conference paper.',
        applications: 'PMFBY parametric insurance design, rural bank agri-loan risk scoring, micro-insurance startups.',
        datasetChars: 'Historical block/district yield, rainfall SPI, soil type, and claim-payout records (1,000+ block-seasons, ~15% claim rate); stratified 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'SPI & yield-anomaly feature engineering', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Calibrated XGBoost/LGBM claim model trained', week: 'W4–W6' },
            { obj: 'O3', milestone: 'SHAP risk-tier explainability dashboard', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Brier/AUC benchmark & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: SPI & Yield Anomaly Build', 1, 3, ''],
            ['O2: Calibrated Claim Modeling', 4, 6, 'o2'],
            ['O3: SHAP Risk Tiering', 7, 9, 'o3'],
            ['O4: Brier Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t34': {
        techArea: 'Thermal Infrared Imaging & Plant Stress Physiology',
        techCategory: 'Thermal Vision & Early Disease Detection',
        briefProblem: 'Vascular wilt blocks xylem flow days before visible leaf yellowing appears, making RGB-only disease detection too late.',
        objectives: [
            'O1: Capture paired RGB and Thermal IR canopy images alongside air temp and VPD.',
            'O2: Compute Crop Water Stress Index (CWSI) from canopy-air temperature differentials.',
            'O3: Train a thermal-RGB fusion classifier for pre-symptomatic wilt detection.',
            'O4: Quantify early detection lead time (days) vs. RGB-only classifiers.'
        ],
        deliverables: 'Paired RGB-Thermal wilt dataset, CWSI computation script, fusion early-warning model, IEEE conference paper.',
        applications: 'Tomato/banana bacterial wilt surveillance, greenhouse root-disease screening, UAV thermal scouting.',
        datasetChars: '400+ paired RGB + Thermal IR frames (healthy vs. early-wilt inoculated plants across 10 days + ambient Ta/RH); plant-level train/test split.',
        milestones: [
            { obj: 'O1', milestone: 'Paired RGB-Thermal capture across inoculation days', week: 'W1–W4' },
            { obj: 'O2', milestone: 'CWSI extraction & canopy segmentation', week: 'W5–W6' },
            { obj: 'O3', milestone: 'Thermal-RGB fusion classifier trained', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Lead-time benchmark vs. RGB & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Smartphone Thermal Camera (FLIR/Seek)', 18000]],
            recurring: [['Pot Trial Plants & Consumables', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: RGB-Thermal Pot Trials', 1, 4, ''],
            ['O2: CWSI Canopy Extraction', 5, 6, 'o2'],
            ['O3: Fusion Early-Wilt Model', 7, 9, 'o3'],
            ['O4: Lead-Time Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t35': {
        techArea: 'Spectral Fingerprinting & Food Authentication',
        techCategory: 'Chemometrics & Machine Learning',
        briefProblem: 'Mislabeling conventional produce as organic erodes consumer trust, while chemical residue lab tests are slow and destructive.',
        objectives: [
            'O1: Apply Standard Normal Variate (SNV) and MSC preprocessing to Vis-NIR spectra.',
            'O2: Perform PLS-DA dimensionality reduction and biomarker wavelength selection.',
            'O3: Train RBF-SVM and Random Forest organic-vs-conventional classifiers.',
            'O4: Evaluate authentication accuracy, sensitivity, and specificity.'
        ],
        deliverables: 'Spectral preprocessing pipeline, PLS-DA + SVM authenticator, wavelength importance plot, IEEE conference paper.',
        applications: 'Organic certification audits, supermarket intake QA, export produce verification.',
        datasetChars: '300+ Vis-NIR reflectance spectra (400–1,000 nm) or multi-element profiles of paired organic & conventional produce; 5-fold stratified CV.',
        milestones: [
            { obj: 'O1', milestone: 'Spectral dataset curation & SNV/MSC normalization', week: 'W1–W3' },
            { obj: 'O2', milestone: 'PLS-DA latent variable & band selection', week: 'W4–W6' },
            { obj: 'O3', milestone: 'SVM/RF authentication model (>92% accuracy)', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Preprocessing ablation & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Portable Vis-NIR Spectrometer Access', 5000]],
            recurring: [['Certified Organic & Conventional Samples', 2500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Spectral Data & SNV/MSC', 1, 3, ''],
            ['O2: PLS-DA Band Selection', 4, 6, 'o2'],
            ['O3: SVM/RF Classifier Build', 7, 9, 'o3'],
            ['O4: Ablation & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t36': {
        techArea: 'Agri-Operations Analytics & Workforce Forecasting',
        techCategory: 'Time-Series Forecasting & Resource Planning',
        briefProblem: 'Unpredicted labor bottlenecks during transplanting and harvesting peaks delay field operations and spike daily wages.',
        objectives: [
            'O1: Encode cyclical crop-calendar stages, sown area, and weather covariates.',
            'O2: Train LightGBM and XGBoost models for weekly farm labor man-day demand.',
            'O3: Build a workforce allocation planner highlighting peak-week deficits.',
            'O4: Benchmark MAE and peak-week recall against Seasonal Naive and ARIMA.'
        ],
        deliverables: 'Crop-calendar feature dataset, LightGBM labor forecaster, FPO workforce planner UI, IEEE conference paper.',
        applications: 'FPO labor cooperatives, commercial plantations, MGNREGA-agri convergence planning.',
        datasetChars: '3–5 years of weekly farm/block labor man-day logs (~250+ weeks) with crop-stage calendar & rainfall covariates; rolling time-series CV.',
        milestones: [
            { obj: 'O1', milestone: 'Crop-calendar encoding & labor log cleaning', week: 'W1–W3' },
            { obj: 'O2', milestone: 'LightGBM/XGBoost weekly forecaster trained', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Peak-deficit alert dashboard built', week: 'W7–W9' },
            { obj: 'O4', milestone: 'ARIMA benchmark & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['Farm Labor Survey Visits', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Crop-Calendar Feature Build', 1, 3, ''],
            ['O2: LightGBM Labor Modeling', 4, 6, 'o2'],
            ['O3: Peak-Deficit Planner UI', 7, 9, 'o3'],
            ['O4: ARIMA Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t37': {
        techArea: 'Geospatial Soil Informatics & Multispectral Remote Sensing',
        techCategory: 'Remote Sensing & Spatial Regression',
        briefProblem: 'Secondary soil salinization in canal-irrigated command areas reduces germination silently, while point EC sampling misses spatial hotspots.',
        objectives: [
            'O1: Compute Sentinel-2 Salinity Indices (SI1, SI2, NDSI, NDVI) across bare-soil windows.',
            'O2: Pair spectral covariates with georeferenced ground-truth soil ECe (dS/m) samples.',
            'O3: Train Random Forest & SVR spatial salinity regressors.',
            'O4: Map salinity risk zones and benchmark R² against single-index Linear Regression.'
        ],
        deliverables: 'GEE Sentinel-2 salinity index script, RF/SVR ECe predictor, GIS salinity hazard map, IEEE conference paper.',
        applications: 'Command-area reclamation planning, gypsum application zoning, drainage engineering.',
        datasetChars: '150–300 georeferenced soil ECe samples paired with 10 m Sentinel-2 B2–B12 bands & DEM wetness; spatial 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'Sentinel-2 bare-soil composite & SI extraction', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Ground ECe pairing & spatial feature matrix', week: 'W4–W5' },
            { obj: 'O3', milestone: 'RF/SVR salinity regression & hazard mapping', week: 'W6–W9' },
            { obj: 'O4', milestone: 'Spatial CV audit & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Portable EC Probe & GPS Logger', 4500]],
            recurring: [['Field Soil Sampling Travel', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Sentinel-2 SI Extraction', 1, 3, ''],
            ['O2: Ground ECe Pairing', 4, 5, 'o2'],
            ['O3: RF Spatial Salinity Map', 6, 9, 'o3'],
            ['O4: Spatial CV & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t38': {
        techArea: '3D LiDAR Point Cloud Processing & Phenotyping',
        techCategory: '3D Remote Sensing & Precision Breeding',
        briefProblem: 'Manual ruler-based plant height measurement across breeding plots is slow, subjective, and prone to human fatigue.',
        objectives: [
            'O1: Separate ground and vegetation points from UAV LiDAR using Cloth Simulation Filter (CSF).',
            'O2: Generate Digital Terrain Model (DTM), DSM, and Canopy Height Model (CHM).',
            'O3: Extract plot-level 95th/99th percentile canopy heights automatically.',
            'O4: Validate height R² and RMSE (cm) against manual ground-truth ruler measurements.'
        ],
        deliverables: 'PDAL/Open3D CSF-to-CHM pipeline, plot-height extractor, 3D cross-section plots, IEEE conference paper.',
        applications: 'Breeding trial phenotyping, biomass/lodging estimation, orchard canopy volume mapping.',
        datasetChars: 'UAV LiDAR/SfM .las/.ply point clouds (>50 pts/m²) across 60+ breeding plots + manual ruler heights; plot-level 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'LAS point cloud filtering & CSF ground separation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'DTM/DSM interpolation & CHM raster generation', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Plot polygon percentile height extraction', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Ruler ground-truth RMSE audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Workstation RAM/SSD Upgrade for LAS', 4000]],
            recurring: [['UAV Flight / Plot Data Access', 2500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: CSF Ground Filtering', 1, 3, ''],
            ['O2: CHM Raster Generation', 4, 6, 'o2'],
            ['O3: Plot Height Extraction', 7, 9, 'o3'],
            ['O4: Ground Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t39': {
        techArea: 'Safety-Critical Interpretable Machine Learning',
        techCategory: 'Classification & Food Safety AI',
        briefProblem: 'Misclassifying a toxic mushroom as edible is fatal, demanding zero false-edible errors and transparent human-verifiable rules.',
        objectives: [
            'O1: Analyze morphological cap, gill, odor, and spore-print features.',
            'O2: Train cost-sensitive Random Forest & Decision Trees (penalizing poisonous-as-edible 20x).',
            'O3: Extract concise IF-THEN morphological safety rules.',
            'O4: Verify 100% poisonous recall and 0% false-edible rate on holdout folds.'
        ],
        deliverables: 'Cost-sensitive classifier, extracted IF-THEN safety ruleset, interactive checker UI, IEEE conference paper.',
        applications: 'Foraging safety mobile apps, wild-mushroom market inspection, mycology education.',
        datasetChars: 'UCI Mushroom + Secondary Mushroom Dataset (8,124–61,000 samples, 20+ categorical/morphological features, Edible vs. Poisonous); 5-fold stratified CV.',
        milestones: [
            { obj: 'O1', milestone: 'Morphological EDA & missing-value imputation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Cost-sensitive RF/DT training (100% toxic recall)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Human-readable IF-THEN safety rule extraction', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Baseline audit & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Morphological EDA', 1, 3, ''],
            ['O2: Cost-Sensitive Tree Training', 4, 6, 'o2'],
            ['O3: Safety Rule Extraction', 7, 9, 'o3'],
            ['O4: Safety Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t40': {
        techArea: 'Bioenergy Informatics & Techno-Economic Modeling',
        techCategory: 'Circular Economy & Sustainability Analytics',
        briefProblem: 'Farmers burn surplus crop residue because local pellet/gasification plants lack reliable estimates of collectible biomass and conversion economics.',
        objectives: [
            'O1: Model district collectible biomass using Residue-to-Product Ratios (RPR) and moisture loss.',
            'O2: Train regression surrogates linking crop area/NDVI to surplus residue tonnage.',
            'O3: Compute NPV, LCOE, and tCO2e offset across briquetting, gasification, and biogas.',
            'O4: Build a district bioenergy feasibility calculator.'
        ],
        deliverables: 'Biomass regression estimator, techno-economic NPV/LCOE model, district feasibility tool, IEEE conference paper.',
        applications: 'Rural biomass power plants, compressed biogas (CBG) siting, state clean-energy subsidies.',
        datasetChars: 'District crop production stats (10+ crops, 5 years) + RPR coefficients, calorific values (MJ/kg), and transport/pelletization cost parameters.',
        milestones: [
            { obj: 'O1', milestone: 'RPR & collectible surplus database compiled', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Biomass availability regression model built', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Techno-economic NPV/LCOE pathway comparison', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Sensitivity analysis & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['GIS/Economic Modeling Setup', 1500]],
            recurring: [['Bioenergy Plant Survey Visit', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: RPR Biomass Database', 1, 3, ''],
            ['O2: Surplus Biomass Modeling', 4, 6, 'o2'],
            ['O3: Techno-Economic NPV/LCOE', 7, 9, 'o3'],
            ['O4: Sensitivity & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t41': {
        techArea: 'Agri-Meteorology & Quantile Risk Forecasting',
        techCategory: 'Time-Series Forecasting & Crop Protection',
        briefProblem: 'Sudden nocturnal radiative frost destroys orchards and vegetable seedlings before farmers can activate sprinklers or heaters.',
        objectives: [
            'O1: Curate hourly nocturnal air temp, dew point, wind speed, and cloud cover series.',
            'O2: Train Quantile Gradient Boosting / LSTM predicting 10th-percentile minimum temperature.',
            'O3: Map predicted min-temp to crop-stage frost vulnerability alerts.',
            'O4: Evaluate frost-event recall, False Alarm Ratio, and lead time (hours).'
        ],
        deliverables: 'Nocturnal frost dataset, quantile min-temp forecaster, alert threshold simulator, IEEE conference paper.',
        applications: 'Temperate fruit orchards, winter potato/grape farms, automated frost-fan controllers.',
        datasetChars: '5+ years of hourly winter-night weather station records (Ta, Td, RH, wind, net radiation; ~5,000+ nights); chronological split.',
        milestones: [
            { obj: 'O1', milestone: 'Winter nocturnal weather series & dew-point features', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Quantile GBDT/LSTM min-temp model trained', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Crop-vulnerability alert logic calibrated', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Skill-score benchmark & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Nocturnal Weather Features', 1, 3, ''],
            ['O2: Quantile Min-Temp Model', 4, 6, 'o2'],
            ['O3: Crop Alert Calibration', 7, 9, 'o3'],
            ['O4: Skill Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t42': {
        techArea: 'Poultry Machine Vision & Candling Inspection',
        techCategory: 'Computer Vision & Livestock Automation',
        briefProblem: 'Hairline eggshell cracks and blood spots reduce hatchery hatchability and cause spoilage during retail distribution.',
        objectives: [
            'O1: Build a dark-box LED candling rig and capture intact, cracked, dirty, and blood-spot eggs.',
            'O2: Extract contour major/minor axes to regress egg weight (g) non-destructively.',
            'O3: Train a lightweight CNN with Grad-CAM for micro-crack localization.',
            'O4: Benchmark crack recall and sorting speed against Canny+SVM.'
        ],
        deliverables: 'Candling egg image dataset, CNN defect classifier, weight regressor, IEEE conference paper.',
        applications: 'Commercial poultry hatcheries, automated egg-packing lines, retail QA.',
        datasetChars: '600+ candling & top-view egg images (224x224 RGB across 4 quality classes + digital scale weight in grams); 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'LED candling box & 600-egg dataset capture', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Morphological axis-to-weight regression (R² > 0.90)', week: 'W4–W5' },
            { obj: 'O3', milestone: 'CNN crack detector + Grad-CAM trained', week: 'W6–W9' },
            { obj: 'O4', milestone: 'Speed/recall benchmark & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['LED Candling Rig + HD Webcam + Digital Scale', 3500]],
            recurring: [['Fresh Egg Batches (300 eggs)', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Candling Rig & Egg Capture', 1, 3, ''],
            ['O2: Weight Axis Regression', 4, 5, 'o2'],
            ['O3: CNN Crack Detection', 6, 9, 'o3'],
            ['O4: Benchmark & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t43': {
        techArea: 'Geospatial Semantic Segmentation & GIS Vectorization',
        techCategory: 'Remote Sensing & Deep Learning',
        briefProblem: 'Outdated cadastral maps fail to capture fragmented smallholder field boundaries needed for precision subsidies and crop-area audits.',
        objectives: [
            'O1: Prepare Sentinel-2/PlanetScope RGB+NIR tiles with vectorized parcel boundary masks.',
            'O2: Train U-Net / ResUNet++ with joint Dice + Sobel Boundary Loss.',
            'O3: Post-process probability maps into clean GIS GeoJSON polygons.',
            'O4: Evaluate Boundary F1, Parcel IoU, and Hausdorff distance vs. Watershed.'
        ],
        deliverables: 'Tiled satellite boundary dataset, ResUNet++ boundary model, GeoJSON vectorizer, IEEE conference paper.',
        applications: 'Digital crop-survey (e-Panta) mapping, PMFBY parcel verification, precision land-use GIS.',
        datasetChars: '500+ 256x256 RGB+NIR satellite patches (AI4Boundaries / custom GIS parcels) with binary boundary & interior masks; spatial 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Satellite patch tiling & boundary mask generation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'U-Net++ with joint Dice+Boundary loss trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Polygon vectorization & topology cleanup', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Hausdorff/IoU ablation & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Colab Pro GPU Credits (one-time)', 3000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Tile & Mask Preparation', 1, 3, ''],
            ['O2: U-Net++ Boundary Training', 4, 7, 'o2'],
            ['O3: GIS Polygon Vectorization', 8, 9, 'o3'],
            ['O4: Ablation & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t44': {
        techArea: 'Spectroscopic Chemometrics & Food Fraud AI',
        techCategory: 'Agri-Food Informatics & Machine Learning',
        briefProblem: 'Sugar-syrup adulteration in honey deceives consumers and undercuts authentic beekeepers, while lab isotope tests are expensive.',
        objectives: [
            'O1: Apply 1st-derivative Savitzky-Golay & SNV preprocessing to honey NIR/FTIR spectra.',
            'O2: Extract latent spectral peaks via PCA/PLS.',
            'O3: Train XGBoost & SVM models for adulterant detection and % syrup quantification.',
            'O4: Determine Limit of Detection (% syrup) and accuracy vs. Brix/LDA.'
        ],
        deliverables: 'Honey spectral preprocessing script, XGBoost adulteration classifier/regressor, PCA plots, IEEE conference paper.',
        applications: 'Apiary cooperatives, FSSAI food-testing labs, export honey quality certification.',
        datasetChars: '300+ honey spectra + physicochemical attributes (moisture, Brix, HMF, conductivity across pure & 5%–40% syrup-spiked samples); 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'Spectral derivative preprocessing & PCA separation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'XGBoost/SVM adulteration classifier (>94% acc)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Syrup concentration regression & LOD study', week: 'W7–W9' },
            { obj: 'O4', milestone: 'LDA baseline comparison & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Digital Refractometer / Conductivity Meter', 3500]],
            recurring: [['Pure Honey & Syrup Spike Samples', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Spectral Derivative & PCA', 1, 3, ''],
            ['O2: Adulteration Classifier', 4, 6, 'o2'],
            ['O3: Concentration & LOD Study', 7, 9, 'o3'],
            ['O4: LDA Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t45': {
        techArea: 'Operations Research & Precision Animal Nutrition',
        techCategory: 'Optimization & Livestock Management',
        briefProblem: 'Feed accounts for 60–70% of dairy/poultry costs, yet thumb-rule rations either overspend or leave protein/energy deficits.',
        objectives: [
            'O1: Compile regional feed ingredient nutrient profiles (CP, TDN, Ca, P, DM, INR/kg).',
            'O2: Formulate a Linear Programming (LP) least-cost ration model with ICAR/NRC bounds.',
            'O3: Build an interactive ration-formulator UI supporting local price updates.',
            'O4: Quantify daily feed cost savings (INR/animal/day) vs. traditional thumb-rule mixing.'
        ],
        deliverables: 'ICAR/NRC feed-ingredient DB, SciPy Simplex LP solver, farmer-friendly ration calculator, IEEE conference paper.',
        applications: 'Dairy cooperatives, commercial poultry feed mills, progressive livestock farms.',
        datasetChars: '25–30 regional feed ingredients (dry/green fodder, concentrates, mineral mix) with 8 nutritional parameters & seasonal mandi prices.',
        milestones: [
            { obj: 'O1', milestone: 'Ingredient nutrient & price matrix compiled', week: 'W1–W3' },
            { obj: 'O2', milestone: 'LP solver with ICAR/NRC bounds verified', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Interactive ration formulation web tool', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Cost-savings audit & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['Local Feed Mill Price Survey', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Nutrient & Price Database', 1, 3, ''],
            ['O2: LP Least-Cost Solver', 4, 6, 'o2'],
            ['O3: Interactive Ration UI', 7, 9, 'o3'],
            ['O4: Savings Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t46': {
        techArea: 'Instance Segmentation & Dense Pest Counting',
        techCategory: 'Computer Vision & Integrated Pest Management',
        briefProblem: 'Overlapping moths and beetles inside pheromone traps cause severe under-counting by standard bounding-box detectors.',
        objectives: [
            'O1: Annotate pheromone trap images with polygon instance masks for overlapping pests.',
            'O2: Train Mask R-CNN / YOLOv8-seg with tuned NMS IoU thresholds.',
            'O3: Implement species-wise counting and weekly outbreak trend plotting.',
            'O4: Benchmark counting MAE and R² against SSD and connected components.'
        ],
        deliverables: 'Instance-segmented trap dataset, YOLOv8-seg pest counter, outbreak trend module, IEEE conference paper.',
        applications: 'Cotton pink bollworm surveillance, orchard fruit-fly trap networks, automated smart traps.',
        datasetChars: '400+ pheromone trap tray images (overlapping lepidopteran/coleopteran insects, ~3,500+ annotated masks); 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Trap image collection & polygon mask annotation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'YOLOv8-seg / Mask R-CNN training & NMS tuning', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Species-wise counter & trend dashboard', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Dense-overlap MAE audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Pheromone Traps + Camera Stand', 3000], ['Cloud GPU Credits', 2000]],
            recurring: [['Pheromone Lures (field set)', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Trap Capture & Masks', 1, 3, ''],
            ['O2: Instance Seg Training', 4, 7, 'o2'],
            ['O3: Species Counter UI', 8, 9, 'o3'],
            ['O4: MAE Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t47': {
        techArea: 'Non-Contact IR Thermometry & Plant Physiology IoT',
        techCategory: 'IoT & Precision Irrigation',
        briefProblem: 'Soil moisture probes miss whole-plant stomatal closure stress, whereas canopy temperature depression directly signals transpiration stress.',
        objectives: [
            'O1: Build an ESP32 + MLX90614 IR canopy thermometer + ambient Ta/RH node.',
            'O2: Compute diurnal Canopy-Air Temperature Differential (Tc - Ta) and empirical CWSI.',
            'O3: Train a Random Forest stress-classification and irrigation-trigger model.',
            'O4: Compare water productivity vs. fixed-interval and soil-moisture-only control.'
        ],
        deliverables: 'IR canopy sensor node, CWSI computation pipeline, RF irrigation trigger, IEEE conference paper.',
        applications: 'Orchard canopy stress monitoring, row-crop deficit irrigation, drought-tolerance screening.',
        datasetChars: '30-day diurnal 10-min telemetry (~4,000 rows: Tc °C, Ta °C, RH %, VPD kPa, soil moisture %, irrigation state); chronological split.',
        milestones: [
            { obj: 'O1', milestone: 'MLX90614 emissivity calibration & ESP32 node', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Diurnal Tc-Ta & CWSI baseline curves', week: 'W4–W6' },
            { obj: 'O3', milestone: 'RF stress classifier & solenoid trigger', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Water productivity audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['MLX90614 IR Sensor + DHT22 + ESP32', 4000]],
            recurring: [['Field Plot Maintenance', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: IR Node Calibration', 1, 3, ''],
            ['O2: Diurnal CWSI Modeling', 4, 6, 'o2'],
            ['O3: RF Irrigation Trigger', 7, 9, 'o3'],
            ['O4: Productivity Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t48': {
        techArea: 'Bi-Temporal Satellite Change Detection & LULC AI',
        techCategory: 'Remote Sensing & Geospatial Deep Learning',
        briefProblem: 'Rapid peri-urban sprawl converts prime agricultural land into built-up zones, requiring automated multi-temporal monitoring.',
        objectives: [
            'O1: Acquire co-registered T1 and T2 Sentinel-2 image pairs (5-year span) + NDVI/NDBI.',
            'O2: Train a Siamese U-Net / Random Forest post-classification change detector.',
            'O3: Generate cropland-to-urban transition matrices and hectare loss maps.',
            'O4: Evaluate Change F1 and Kappa against direct NDVI/NDBI differencing.'
        ],
        deliverables: 'Bi-temporal Sentinel-2 dataset, Siamese U-Net change model, LULC transition map, IEEE conference paper.',
        applications: 'Urban-periurban land-use planning, prime-farmland protection, watershed monitoring.',
        datasetChars: 'Co-registered T1/T2 Sentinel-2 10 m tiles (400+ 256x256 pairs across Cropland, Built-up, Water, Fallow); spatial 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'GEE T1/T2 co-registered tile & LULC labeling', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Siamese U-Net change detector trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Transition matrix & hectare loss maps generated', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Kappa/F1 benchmark & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Colab Pro GPU Credits (one-time)', 2500]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Bi-Temporal GEE Tiles', 1, 3, ''],
            ['O2: Siamese U-Net Training', 4, 7, 'o2'],
            ['O3: Transition Matrix Maps', 8, 9, 'o3'],
            ['O4: Kappa Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t49': {
        techArea: 'Bio-Fertilizer Process Analytics & Multi-Target Regression',
        techCategory: 'Organic Agriculture & Machine Learning',
        briefProblem: 'Feedstock and moisture variations cause inconsistent N-P-K and humic content in commercial vermicompost batches.',
        objectives: [
            'O1: Log feedstock C:N, moisture %, bed temp, pH, worm density, and curing days.',
            'O2: Train Gradient Boosting & SVR multi-output models for final N, P, K %.',
            'O3: Plot moisture-temperature sensitivity surfaces for optimal curing.',
            'O4: Benchmark R² and RMSE against Multiple Linear Regression.'
        ],
        deliverables: 'Vermicompost process dataset, multi-target GBDT predictor, process-optimization guide, IEEE conference paper.',
        applications: 'Commercial vermicompost units, FPO organic-input enterprises, farm waste recycling.',
        datasetChars: '250+ vermicompost batch logs (8 process parameters; targets: final N %, P %, K %, organic carbon %); 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'Batch process & NPK assay dataset compiled', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Multi-target GBDT/SVR models trained', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Sensitivity surfaces & curing-day optimizer', week: 'W7–W9' },
            { obj: 'O4', milestone: 'MLR baseline audit & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compost Bed Temp/Moisture Probe', 2500]],
            recurring: [['Lab NPK Assays (4 batches)', 2500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Batch Process Data Build', 1, 3, ''],
            ['O2: Multi-Target Regression', 4, 6, 'o2'],
            ['O3: Sensitivity Optimization', 7, 9, 'o3'],
            ['O4: MLR Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t50': {
        techArea: 'Bio-Acoustic Edge AI & Audio Classification',
        techCategory: 'Signal Processing & Crop Protection',
        briefProblem: 'Granivorous birds destroy up to 20% of ripening millet and sunflower crops, while static scarecrows lose effectiveness quickly.',
        objectives: [
            'O1: Curate bird-call audio clips mixed with wind, tractor, and ambient farm noise.',
            'O2: Extract Log-Mel Spectrograms and MFCCs; train a lightweight 2D-CNN classifier.',
            'O3: Trigger randomized bio-acoustic deterrent playback only on target bird detection.',
            'O4: Measure F1-score, wind false-trigger rate, and edge latency (ms).'
        ],
        deliverables: 'Farm bio-acoustic dataset, Log-Mel 2D-CNN model, edge deterrent prototype script, IEEE conference paper.',
        applications: 'Millet/sorghum/sunflower farms, vineyards, aquaculture bird protection.',
        datasetChars: '2,000+ 3-sec audio clips (16 kHz WAV across 5 crop-raiding bird species + wind/machinery noise); 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Audio dataset curation & noise mixing', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Log-Mel Spectrogram 2D-CNN trained (>92% F1)', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Randomized deterrent trigger & RPi test', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Noise-robustness audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['RPi + USB Mic + Horn Speaker', 6500]],
            recurring: [['Solar Power Bank', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Audio Curation & Noise Mix', 1, 3, ''],
            ['O2: Spectrogram CNN Training', 4, 7, 'o2'],
            ['O3: Edge Deterrent Prototype', 8, 9, 'o3'],
            ['O4: Noise Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t51': {
        techArea: 'Colorimetry & Plant Nutrition Computer Vision',
        techCategory: 'Computer Vision & Precision Agronomy',
        briefProblem: 'Nutrient deficiencies (N, P, K, Mg, Fe) show subtle chlorosis/necrosis patterns often misdiagnosed as fungal diseases.',
        objectives: [
            'O1: Curate leaf images across N, P, K, Fe, Mg deficiencies and Healthy controls.',
            'O2: Fuse HSV + CIE Lab* color moments + GLCM texture with MobileNetV2.',
            'O3: Output deficiency diagnosis paired with foliar/soil nutrient dosage.',
            'O4: Benchmark macro-F1 and per-nutrient recall against SPAD-thresholding.'
        ],
        deliverables: 'Multi-nutrient deficiency dataset, color-CNN hybrid classifier, dosage recommender app, IEEE conference paper.',
        applications: 'Banana/rice/maize nutrition clinics, hydroponic deficiency diagnostics, farmer mobile apps.',
        datasetChars: '1,500+ annotated leaf images across 6 nutrient classes (224x224 RGB); stratified 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Deficiency image curation & color calibration', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Lab*/GLCM + MobileNetV2 hybrid trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Dosage recommender UI integrated', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Ablation & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Neutral Grey Card & Clip-On Macro Lens', 1500]],
            recurring: [['Field Sample Collection', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Deficiency Image Curation', 1, 3, ''],
            ['O2: Color-CNN Hybrid Training', 4, 7, 'o2'],
            ['O3: Dosage Recommender UI', 8, 9, 'o3'],
            ['O4: Ablation & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t52': {
        techArea: 'Hydro-Informatics & Ultrasonic IoT Telemetry',
        techCategory: 'IoT & Water Resource Management',
        briefProblem: 'Unmonitored farm ponds run dry unexpectedly during dry spells or overflow embankments during intense monsoon inflows.',
        objectives: [
            'O1: Deploy a waterproof JSN-SR04T ultrasonic level sensor on ESP32.',
            'O2: Apply Kalman filtering to reject wind-ripple echo noise.',
            'O3: Build a water-balance forecaster predicting days-to-empty and overflow risk.',
            'O4: Validate level RMSE (cm) and alert precision.'
        ],
        deliverables: 'Waterproof ultrasonic node, Kalman + water-balance forecaster, overflow alert app, IEEE conference paper.',
        applications: 'Krishi Bhagya farm ponds, check-dam monitoring, community irrigation tanks.',
        datasetChars: '30-day hourly ultrasonic level, rainfall mm, evaporation, and pump-drawdown logs (~720+ rows); chronological split.',
        milestones: [
            { obj: 'O1', milestone: 'JSN-SR04T + ESP32 waterproof node deployed', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Kalman ripple filter & volume-curve calibration', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Days-to-empty & overflow forecaster live', week: 'W7–W9' },
            { obj: 'O4', milestone: 'RMSE audit & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['JSN-SR04T Waterproof Ultrasonic + ESP32 + Solar', 4500]],
            recurring: [['SIM/MQTT Data Plan (3 months)', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Ultrasonic Node Deployment', 1, 3, ''],
            ['O2: Kalman Ripple Filtering', 4, 6, 'o2'],
            ['O3: Water-Balance Forecaster', 7, 9, 'o3'],
            ['O4: RMSE Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t53': {
        techArea: 'Sericulture Vision & Transfer Learning',
        techCategory: 'Computer Vision & Bio-Security',
        briefProblem: 'Infectious silkworm diseases (Grasserie, Flacherie, Muscardine) wipe out entire rearing trays if infected larvae are not isolated early.',
        objectives: [
            'O1: Curate rearing-tray images across Healthy, Grasserie, Flacherie, and Muscardine.',
            'O2: Fine-tune EfficientNet-B0 and MobileNetV3 with Grad-CAM explainability.',
            'O3: Deploy a smartphone-friendly tray-screening web app.',
            'O4: Benchmark infected-larva recall and latency against HOG+SVM.'
        ],
        deliverables: 'Sericulture disease image dataset, EfficientNet-B0 classifier, Grad-CAM screening app, IEEE conference paper.',
        applications: 'Village silkworm rearing houses, sericulture extension centers, chawki rearing centers.',
        datasetChars: '800+ larval tray images across 4 classes (224x224 RGB with rotation/flip augmentation); 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Rearing-tray image collection & expert labeling', week: 'W1–W3' },
            { obj: 'O2', milestone: 'EfficientNet-B0 & Grad-CAM training (>94% F1)', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Mobile screening web demo deployed', week: 'W8–W9' },
            { obj: 'O4', milestone: 'HOG+SVM benchmark & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Macro Ring-Light & Smartphone Mount', 2000]],
            recurring: [['Sericulture Rearing Center Visits', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Tray Imaging & Labeling', 1, 3, ''],
            ['O2: EfficientNet + Grad-CAM', 4, 7, 'o2'],
            ['O3: Mobile Screening Demo', 8, 9, 'o3'],
            ['O4: Benchmark & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t54': {
        techArea: 'Combinatorial Fleet Routing & Agri-Logistics',
        techCategory: 'Operations Research & Optimization',
        briefProblem: 'Custom Hiring Centers (CHCs) waste substantial diesel and tractor hours dispatching implements ad-hoc to fragmented plots.',
        objectives: [
            'O1: Model CHC tractor-implement dispatch as a Capacitated VRP with Time Windows.',
            'O2: Solve multi-tractor routes using Google OR-Tools / Tabu Search.',
            'O3: Incorporate implement-changeover and fuel-consumption penalties.',
            'O4: Quantify deadhead km and diesel liters saved vs. FCFS dispatch.'
        ],
        deliverables: 'OR-Tools tractor-routing solver, Folium route visualizer, fuel-savings report, IEEE conference paper.',
        applications: 'Cooperative Custom Hiring Centers, agri-drone service fleets, combine-harvester aggregators.',
        datasetChars: '30–60 georeferenced farm service requests (plot ha, implement type, time window) + CHC depot & road-distance matrix.',
        milestones: [
            { obj: 'O1', milestone: 'VRP formulation with implement-changeover rules', week: 'W1–W3' },
            { obj: 'O2', milestone: 'OR-Tools Tabu Search solver operational', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Interactive dispatch map & fuel calculator', week: 'W7–W9' },
            { obj: 'O4', milestone: 'FCFS vs. VRP audit & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['CHC Field Survey', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: VRP & Implement Modeling', 1, 3, ''],
            ['O2: OR-Tools Solver Build', 4, 6, 'o2'],
            ['O3: Dispatch Map & Fuel Calc', 7, 9, 'o3'],
            ['O4: FCFS Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t55': {
        techArea: 'Bioenergy Process Modeling & Explainable ML',
        techCategory: 'Renewable Energy & Predictive Analytics',
        briefProblem: 'Variations in cattle-dung/crop-waste co-digestion ratios, pH, and temperature cause erratic methane yields in rural biogas plants.',
        objectives: [
            'O1: Compile anaerobic co-digestion logs (TS, VS, C:N, pH, temp, HRT, biogas m³/day).',
            'O2: Train XGBoost & Random Forest biogas yield regressors.',
            'O3: Use SHAP interaction plots to identify optimal feedstock co-digestion ratios.',
            'O4: Benchmark R² and RMSE against the Modified Gompertz kinetic model.'
        ],
        deliverables: 'Anaerobic digestion dataset, XGBoost yield predictor, SHAP co-digestion guide, IEEE conference paper.',
        applications: 'Village GOBARdhan biogas plants, dairy-farm digesters, compressed biogas (CBG) plants.',
        datasetChars: '300+ digester operational records (8 physicochemical/feedstock inputs; target: daily biogas/CH4 yield); 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'Co-digestion dataset curation & cleaning', week: 'W1–W3' },
            { obj: 'O2', milestone: 'XGBoost/RF yield model trained (R² > 0.88)', week: 'W4–W6' },
            { obj: 'O3', milestone: 'SHAP C:N-temperature optimization plots', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Gompertz baseline audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['pH/Temp Digester Probe (optional)', 2500]],
            recurring: [['Biogas Plant Log Collection', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Digester Data Curation', 1, 3, ''],
            ['O2: XGBoost Yield Training', 4, 6, 'o2'],
            ['O3: SHAP Co-Digestion Study', 7, 9, 'o3'],
            ['O4: Gompertz Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t56': {
        techArea: 'UAV Orthomosaic Analytics & Precision Breeding',
        techCategory: 'Remote Sensing & Computer Vision',
        briefProblem: 'Manual plant stand counting and vigor scoring across hundreds of breeding plots is slow and creates phenotyping bottlenecks.',
        objectives: [
            'O1: Tile high-resolution UAV RGB orthomosaics (<1 cm/px GSD) by breeding plot.',
            'O2: Train YOLOv8/CenterNet for seedling stand counting.',
            'O3: Compute per-plot Excess Green (ExG) canopy cover and vigor index.',
            'O4: Validate stand count R² and MAPE against manual ground counts.'
        ],
        deliverables: 'Orthomosaic plot-tiler, YOLOv8 plant-stand counter, vigor heatmap generator, IEEE conference paper.',
        applications: 'Seed company breeding trials, emergence uniformity audits, gap-replanting decisions.',
        datasetChars: '100+ plot orthomosaic patches (1024x1024 px, ~5,000+ annotated seedlings across emergence stages); 70/15/15 plot-level split.',
        milestones: [
            { obj: 'O1', milestone: 'Orthomosaic GeoTIFF plot tiling & annotation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'YOLOv8 seedling counter trained (R² > 0.92)', week: 'W4–W7' },
            { obj: 'O3', milestone: 'ExG vigor index & plot-map exporter', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Otsu baseline audit & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Cloud GPU Credits (one-time)', 2500]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Plot Tiling & Labeling', 1, 3, ''],
            ['O2: YOLOv8 Stand Counter', 4, 7, 'o2'],
            ['O3: ExG Vigor Mapping', 8, 9, 'o3'],
            ['O4: Ground Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t57': {
        techArea: 'Hyperspectral & UV-RGB Food Safety Vision',
        techCategory: 'Food Quality & Deep Learning',
        briefProblem: 'Adulterants like metanil yellow in turmeric and brick powder in chili powder pose severe carcinogenic and toxic risks.',
        objectives: [
            'O1: Capture spectral/UV-RGB images of pure spices vs. 5%–30% spiked mixtures.',
            'O2: Perform ReliefF/PCA band selection to isolate adulterant-sensitive wavelengths.',
            'O3: Train 1D-CNN and RBF-SVM for adulterant detection & % concentration.',
            'O4: Establish Limit of Detection (%) and accuracy vs. RGB distance.'
        ],
        deliverables: 'Spice adulteration spectral/image dataset, 1D-CNN detector, LOD report, IEEE conference paper.',
        applications: 'Spice board export inspection, wholesale mandi QA labs, FSSAI mobile food vans.',
        datasetChars: '400+ spectral/macro-UV samples of turmeric & chili across pure and 5%–30% adulterated levels; 5-fold stratified CV.',
        milestones: [
            { obj: 'O1', milestone: 'Spiked spice sample preparation & imaging', week: 'W1–W3' },
            { obj: 'O2', milestone: 'ReliefF band selection & spectral signatures', week: 'W4–W5' },
            { obj: 'O3', milestone: '1D-CNN/SVM detector & concentration regressor', week: 'W6–W9' },
            { obj: 'O4', milestone: 'LOD study & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['UV-365nm Lamp + Macro Camera Box', 3500]],
            recurring: [['Spice Samples & Safe Simulants', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Spiked Sample Imaging', 1, 3, ''],
            ['O2: Band Selection & PCA', 4, 5, 'o2'],
            ['O3: 1D-CNN & Concentration', 6, 9, 'o3'],
            ['O4: LOD Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t58': {
        techArea: 'Transformer NLP & Agri-Governance Triage',
        techCategory: 'Natural Language Processing & Text Analytics',
        briefProblem: 'Agricultural helplines receive thousands of unstructured farmer grievances daily, delaying urgent pest-outbreak or insurance responses.',
        objectives: [
            'O1: Curate and label Kisan Call Center / grievance texts by topic and urgency.',
            'O2: Fine-tune DistilBERT / IndicBERT for multi-task category & urgency classification.',
            'O3: Build an automated priority-routing queue for extension officers.',
            'O4: Benchmark Macro-F1 and urgency recall against TF-IDF + Logistic Regression.'
        ],
        deliverables: 'Labeled grievance dataset, fine-tuned Transformer triage model, priority-routing API, IEEE conference paper.',
        applications: 'Kisan Call Centers, state agri-grievance portals, crop-insurance helpdesks.',
        datasetChars: '3,000+ anonymized farmer query/grievance texts across 6 categories and 3 urgency tiers; stratified 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Grievance text cleaning & multi-label annotation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'TF-IDF baseline + IndicBERT fine-tuning', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Priority-routing queue & latency audit', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Macro-F1 benchmark & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Colab Pro GPU Credits (one-time)', 2000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Text Cleaning & Labeling', 1, 3, ''],
            ['O2: IndicBERT Fine-Tuning', 4, 7, 'o2'],
            ['O3: Priority Routing Queue', 8, 9, 'o3'],
            ['O4: F1 Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t59': {
        techArea: 'Metagenomic Bioinformatics & Unsupervised Clustering',
        techCategory: 'Bioinformatics & Soil Ecology',
        briefProblem: 'High-dimensional 16S rRNA microbial abundance tables are difficult to translate into actionable soil-health scores for agronomists.',
        objectives: [
            'O1: Apply Centered Log-Ratio (CLR) compositional transform to OTU abundance tables.',
            'O2: Perform UMAP/PCA dimensionality reduction and HDBSCAN/K-Means clustering.',
            'O3: Compute Shannon/Simpson diversity indices and correlate with soil OC/yield.',
            'O4: Evaluate Silhouette Score and cluster purity vs. raw Euclidean K-Means.'
        ],
        deliverables: 'Compositional CLR-UMAP pipeline, HDBSCAN soil-microbiome clusterer, diversity-yield report, IEEE conference paper.',
        applications: 'Regenerative agriculture soil audits, bio-inoculant efficacy trials, soil-health labs.',
        datasetChars: '200+ 16S rRNA OTU abundance profiles (500+ genera) paired with soil pH, OC %, and management metadata; 5-fold stability check.',
        milestones: [
            { obj: 'O1', milestone: 'OTU compositional CLR transform & filtering', week: 'W1–W3' },
            { obj: 'O2', milestone: 'UMAP embedding & HDBSCAN clustering', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Shannon diversity & yield correlation analysis', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Silhouette benchmark & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: CLR Compositional Transform', 1, 3, ''],
            ['O2: UMAP & HDBSCAN Clustering', 4, 6, 'o2'],
            ['O3: Diversity-Yield Correlation', 7, 9, 'o3'],
            ['O4: Silhouette Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t60': {
        techArea: 'Aerial Computer Vision & Dense Object Counting',
        techCategory: 'Computer Vision & Smart Horticulture',
        briefProblem: 'Manual inventory counting of thousands of tightly packed polybag saplings in commercial nurseries is slow and error-prone.',
        objectives: [
            'O1: Capture overhead/drone RGB images of nursery beds and annotate sapling centers.',
            'O2: Train YOLOv8 / CSRNet density-map counter for dense overlapping canopies.',
            'O3: Build a nursery inventory report exporter with bed-wise counts.',
            'O4: Benchmark counting MAE and MAPE against Hough-circle & watershed baselines.'
        ],
        deliverables: 'Annotated nursery bed dataset, YOLOv8/CSRNet counter, bed-inventory exporter, IEEE conference paper.',
        applications: 'Forestry department nurseries, commercial fruit-graft nurseries, floriculture greenhouses.',
        datasetChars: '250+ overhead nursery bed images (~15,000+ annotated sapling centers across varied pot densities); 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Overhead bed imaging & point/box annotation', week: 'W1–W3' },
            { obj: 'O2', milestone: 'YOLOv8/CSRNet dense counter trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Bed-wise inventory CSV/PDF exporter built', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Density-tier MAE audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Extendable Pole Mount + Camera', 2500], ['Cloud GPU Credits', 2000]],
            recurring: [['Nursery Visit Logistics', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Bed Imaging & Annotation', 1, 3, ''],
            ['O2: Dense Counter Training', 4, 7, 'o2'],
            ['O3: Inventory Exporter UI', 8, 9, 'o3'],
            ['O4: MAE Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t61': {
        techArea: 'Hydro-Informatics & Virtual Water Accounting',
        techCategory: 'Water Sustainability & Modeling',
        briefProblem: 'Planners lack crop-specific green, blue, and grey water footprint metrics to design drought-resilient regional cropping patterns.',
        objectives: [
            'O1: Automate FAO-56 Penman-Monteith ET0 and crop ETc calculations.',
            'O2: Compute Green, Blue, and Grey water footprints (m³/ton) across major crops.',
            'O3: Train an ML surrogate for rapid district-level climate-scenario footprinting.',
            'O4: Quantify regional water-saving potential under crop-mix shifts.'
        ],
        deliverables: 'FAO-56 Python water-footprint engine, ML surrogate model, district scenario visualizer, IEEE conference paper.',
        applications: 'Watershed development agencies, drought-proofing policy, corporate agri-sustainability.',
        datasetChars: 'FAO CLIMWAT/NASA POWER climate data + crop Kc stages, soil percolation, and N-leaching rates across 15 crops & 20 districts.',
        milestones: [
            { obj: 'O1', milestone: 'FAO-56 Penman-Monteith Python engine verified', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Green-Blue-Grey footprint database computed', week: 'W4–W6' },
            { obj: 'O3', milestone: 'ML surrogate & district crop-shift simulator', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Scenario savings audit & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: FAO-56 Engine Build', 1, 3, ''],
            ['O2: Water Footprint Database', 4, 6, 'o2'],
            ['O3: Surrogate & Shift Simulator', 7, 9, 'o3'],
            ['O4: Scenario Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t62': {
        techArea: 'Plantation Machine Vision & Texture Analytics',
        techCategory: 'Computer Vision & Food Quality',
        briefProblem: 'Subjective visual tea-leaf sorting leads to inconsistent grading and pricing disputes across orthodox and CTC tea batches.',
        objectives: [
            'O1: Capture standardized macro images of made-tea grades (BOP, Dust, Pekoe, Fannings).',
            'O2: Extract GLCM/Haralick texture and HSV color-moment features.',
            'O3: Train Random Forest & EfficientNet hybrid tea-grade classifiers.',
            'O4: Evaluate grade accuracy and correlation with expert taster scores.'
        ],
        deliverables: 'Macro tea-grade image dataset, Haralick+CNN classifier, grading demo, IEEE conference paper.',
        applications: 'Tea estate factories, auction-house QA labs, automated tea-blending lines.',
        datasetChars: '600+ macro tea-granule images across 4–5 commercial grades (224x224 RGB under uniform ring-light); 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Uniform ring-light tea macro dataset captured', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Haralick GLCM + HSV feature pipeline built', week: 'W4–W5' },
            { obj: 'O3', milestone: 'Hybrid RF/EfficientNet grader trained (>94% acc)', week: 'W6–W9' },
            { obj: 'O4', milestone: 'Feature ablation & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Macro Lens + Ring Light Box', 2500]],
            recurring: [['Graded Tea Samples', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Macro Tea Imaging', 1, 3, ''],
            ['O2: Haralick & Color Features', 4, 5, 'o2'],
            ['O3: Hybrid Grader Training', 6, 9, 'o3'],
            ['O4: Ablation & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t63': {
        techArea: 'UAV Flight-Telemetry Prognostics',
        techCategory: 'UAVs & Predictive Analytics',
        briefProblem: 'Variable spraying payloads and headwinds cause non-linear LiPo voltage sag, risking mid-field agri-drone crashes.',
        objectives: [
            'O1: Parse UAV flight controller logs (voltage, current, payload, wind, ground speed).',
            'O2: Engineer sliding-window power-draw and internal-resistance proxy features.',
            'O3: Train XGBoost & LSTM models for Remaining Flight Time (RFT) prediction.',
            'O4: Benchmark RFT RMSE (sec) and safe-landing margin vs. linear coulomb counting.'
        ],
        deliverables: 'Flight-log feature parser, XGBoost/LSTM RFT predictor, mission endurance planner, IEEE conference paper.',
        applications: 'Agri-spraying drone fleets, autonomous battery-swap stations, UAV safety compliance.',
        datasetChars: '100+ UAV flight logs (~20,000 1 Hz telemetry rows across varying payloads & wind speeds); flight-wise 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'ArduPilot/PX4 .bin/.ulg telemetry parser built', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Power-draw & voltage-sag feature engineering', week: 'W4–W5' },
            { obj: 'O3', milestone: 'XGBoost/LSTM RFT regressor trained (<15s RMSE)', week: 'W6–W9' },
            { obj: 'O4', milestone: 'Safety-margin audit & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Flight Log / SITL Workstation Setup', 1500]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Flight Log Parser Build', 1, 3, ''],
            ['O2: Voltage-Sag Feature Build', 4, 5, 'o2'],
            ['O3: XGBoost/LSTM RFT Model', 6, 9, 'o3'],
            ['O4: Safety Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t64': {
        techArea: 'Plantation UAV Vision & Crown Pathology',
        techCategory: 'Remote Sensing & Computer Vision',
        briefProblem: 'Tall coconut palms make ground inspection of Rhinoceros beetle notches and bud-rot crown damage nearly impossible.',
        objectives: [
            'O1: Annotate UAV plantation images for palm crown bounding boxes and health states.',
            'O2: Train a two-stage YOLOv8 crown detector + ResNet/ViT health classifier.',
            'O3: Generate georeferenced plantation health maps flagging diseased palms.',
            'O4: Benchmark mAP@0.5 and health F1 against NDVI-thresholding.'
        ],
        deliverables: 'Annotated coconut-crown UAV dataset, two-stage detector-classifier, GIS health map, IEEE conference paper.',
        applications: 'Coconut/arecanut plantation estates, state horticulture pest-eradication drives.',
        datasetChars: '300+ UAV plantation images (~2,500+ palm crowns labeled Healthy, Pest-Damaged, Yellowing/Diseased); 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'UAV crown image annotation & health labeling', week: 'W1–W3' },
            { obj: 'O2', milestone: 'YOLOv8 crown detector + ResNet health model', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Georeferenced diseased-palm GIS map', week: 'W8–W9' },
            { obj: 'O4', milestone: 'NDVI baseline audit & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Cloud GPU Credits (one-time)', 2500]],
            recurring: [['Plantation UAV Data Access', 2000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Crown Annotation & Labels', 1, 3, ''],
            ['O2: Detector + Health Model', 4, 7, 'o2'],
            ['O3: GIS Plantation Health Map', 8, 9, 'o3'],
            ['O4: NDVI Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t65': {
        techArea: 'Agricultural Knowledge Graphs & Information Extraction',
        techCategory: 'Natural Language Processing & Graph Databases',
        briefProblem: 'Structured relationships among crops, pests, symptoms, active ingredients, and dosages are trapped inside unstructured extension PDFs.',
        objectives: [
            'O1: Annotate extension paragraphs for Crop, Pest, Symptom, Chemical, and Dosage entities.',
            'O2: Train SpaCy/Transformer NER and Relation Extraction pipelines.',
            'O3: Populate a Neo4j/NetworkX Agricultural Knowledge Graph with Cypher queries.',
            'O4: Evaluate NER F1, Relation F1, and query Precision@5 vs. full-text search.'
        ],
        deliverables: 'Annotated agri-NER dataset, relation extractor, Neo4j/NetworkX knowledge graph, IEEE conference paper.',
        applications: 'Agri-search engines, RAG chatbot backends, pesticide-compatibility checkers.',
        datasetChars: '500+ extension bulletin paragraphs (~3,000+ entity spans & 1,500+ relations across 5 entity types); 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'Extension corpus annotation (NER + Relations)', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Transformer NER & relation model trained', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Neo4j/NetworkX graph & query interface built', week: 'W8–W9' },
            { obj: 'O4', milestone: 'Precision@5 audit & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Colab Pro GPU Credits (one-time)', 2000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Corpus NER Annotation', 1, 3, ''],
            ['O2: NER & Relation Training', 4, 7, 'o2'],
            ['O3: Knowledge Graph & Queries', 8, 9, 'o3'],
            ['O4: Precision Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t66': {
        techArea: 'Cultivar Vision & Transfer Learning',
        techCategory: 'Computer Vision & Crop Informatics',
        briefProblem: 'Mixing sugarcane cultivars at sugar mills lowers sucrose recovery, yet field identification requires specialist breeders.',
        objectives: [
            'O1: Capture close-up stem-node, bud, and leaf-sheath images of regional sugarcane varieties.',
            'O2: Fine-tune EfficientNet-B0 / MobileNetV3 with Grad-CAM bud-region focus.',
            'O3: Deploy a field-ready variety verification mobile web app.',
            'O4: Benchmark accuracy and top-2 accuracy against SIFT+SVM.'
        ],
        deliverables: 'Sugarcane stem-node dataset, EfficientNet cultivar classifier, Grad-CAM visuals, IEEE conference paper.',
        applications: 'Sugar mill cane-yard verification, seed-nursery certification, breeder trials.',
        datasetChars: '600+ close-up stem/bud images across 5–6 commercial varieties (224x224 RGB); 70/15/15 split.',
        milestones: [
            { obj: 'O1', milestone: 'Cultivar stem-node imaging & variety verification', week: 'W1–W3' },
            { obj: 'O2', milestone: 'EfficientNet/MobileNetV3 fine-tuned (>93% acc)', week: 'W4–W7' },
            { obj: 'O3', milestone: 'Grad-CAM interpretability & mobile demo', week: 'W8–W9' },
            { obj: 'O4', milestone: 'SIFT+SVM benchmark & IEEE paper submission', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Smartphone Macro Lens & Scale', 1500]],
            recurring: [['Sugarcane Research Station Visits', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Stem-Node Imaging', 1, 3, ''],
            ['O2: Cultivar CNN Fine-Tuning', 4, 7, 'o2'],
            ['O3: Grad-CAM & Mobile Demo', 8, 9, 'o3'],
            ['O4: SIFT Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t67': {
        techArea: 'Digital MRV & Climate-Smart Carbon Accounting',
        techCategory: 'Climate Informatics & Sustainability Modeling',
        briefProblem: 'Smallholders are excluded from voluntary carbon markets because manual soil-sampling MRV costs exceed credit payouts.',
        objectives: [
            'O1: Implement IPCC Tier-2 GHG emission equations for tillage, residue, and N-fertilizer.',
            'O2: Train an ML surrogate for Soil Organic Carbon (SOC) sequestration using Sentinel-2 NDVI.',
            'O3: Build a farm-level net tCO2e/ha/yr and carbon-credit revenue calculator.',
            'O4: Validate SOC change R² and MRV cost reduction vs. Tier-1 defaults.'
        ],
        deliverables: 'IPCC Tier-2 + SOC ML engine, digital MRV calculator app, practice-comparison report, IEEE conference paper.',
        applications: 'FPO carbon-credit aggregators, regenerative agriculture programs, ESG supply-chain audits.',
        datasetChars: 'Long-term agronomic trial SOC logs + management records (tillage, cover crop, N-rate) + Sentinel-2 NDVI; 5-fold CV.',
        milestones: [
            { obj: 'O1', milestone: 'IPCC Tier-2 emission calculator verified', week: 'W1–W3' },
            { obj: 'O2', milestone: 'SOC sequestration ML surrogate trained', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Farm-level digital MRV & credit UI built', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Tier-1 comparison & IEEE paper finalized', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: IPCC Tier-2 Engine', 1, 3, ''],
            ['O2: SOC ML Surrogate', 4, 6, 'o2'],
            ['O3: Digital MRV Calculator', 7, 9, 'o3'],
            ['O4: Tier-1 Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t68': {
        techArea: 'Geostatistics & Optimal Spatial Sampling Design',
        techCategory: 'Geospatial Analytics & Precision Soil Survey',
        briefProblem: 'Dense grid soil sampling is too expensive for large farms, while arbitrary sampling misses spatial nutrient gradients.',
        objectives: [
            'O1: Model empirical variograms from pilot soil survey coordinates and Sentinel-2 covariates.',
            'O2: Implement Conditioned Latin Hypercube / Spatial Simulated Annealing sample placement.',
            'O3: Generate optimal GPS sampling coordinates minimizing Kriging prediction variance.',
            'O4: Quantify sample count saved (%) vs. regular square-grid sampling.'
        ],
        deliverables: 'Variogram & Spatial Simulated Annealing planner, GPS coordinate exporter, variance-reduction report, IEEE conference paper.',
        applications: 'Soil-testing mobile labs, large plantation nutrient audits, watershed soil mapping.',
        datasetChars: 'Pilot soil survey (100+ GPS points: pH, OC, N, P, K) + 10 m Sentinel-2 bare-soil & DEM elevation rasters.',
        milestones: [
            { obj: 'O1', milestone: 'Empirical variogram & covariate correlation fit', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Spatial Simulated Annealing optimizer built', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Optimal GPS sampling grid exported', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Kriging variance audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['GIS Software / Compute Setup', 1000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Variogram Modeling', 1, 3, ''],
            ['O2: Spatial Annealing Optimizer', 4, 6, 'o2'],
            ['O3: Optimal GPS Grid Export', 7, 9, 'o3'],
            ['O4: Variance Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t69': {
        techArea: 'Electronic Nose (E-Nose) & VOC Pattern Recognition',
        techCategory: 'IoT Sensors & Post-Harvest Quality',
        briefProblem: 'Peel color fails to indicate internal mango ripeness or chilling injury, causing premature or overripe transit losses.',
        objectives: [
            'O1: Build an 8-channel MOS gas sensor chamber (MQ-2/3/4/5/7/8/9/135) with ESP32.',
            'O2: Record VOC aroma fingerprints across Unripe, Half-Ripe, Ripe, and Overripe mangoes.',
            'O3: Apply PCA dimensionality reduction + Random Forest / SVM ripeness classification.',
            'O4: Evaluate accuracy, macro-F1, and latency vs. single-sensor thresholds.'
        ],
        deliverables: '8-channel E-nose hardware prototype, VOC aroma dataset, PCA-RF ripeness classifier, IEEE conference paper.',
        applications: 'Mango packhouses, cold-storage ripeness monitoring, export fruit quality grading.',
        datasetChars: '300+ VOC headspace readings (8 MOS sensor voltage channels across 4 ripeness stages); 5-fold stratified CV.',
        milestones: [
            { obj: 'O1', milestone: '8-channel MOS E-nose chamber assembled & burned-in', week: 'W1–W3' },
            { obj: 'O2', milestone: '4-stage mango VOC headspace dataset logged', week: 'W4–W6' },
            { obj: 'O3', milestone: 'PCA + Random Forest classifier (>94% F1)', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Single-sensor baseline audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['8x MQ Gas Sensors + ESP32 + Acrylic Chamber', 4500]],
            recurring: [['Mango Batches (4 ripeness stages)', 1500], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: E-Nose Chamber Build', 1, 3, ''],
            ['O2: VOC Headspace Logging', 4, 6, 'o2'],
            ['O3: PCA-RF Classification', 7, 9, 'o3'],
            ['O4: Baseline Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t70': {
        techArea: 'Neuro-Symbolic Rule Engines & Agri-GovTech',
        techCategory: 'Hybrid AI & Decision Support Systems',
        briefProblem: 'Complex, shifting eligibility rules across government schemes prevent deserving smallholders from claiming subsidies.',
        objectives: [
            'O1: Encode deterministic eligibility rules (PM-KISAN, PMFBY, KCC, Soil Health Card).',
            'O2: Build an ML document-completeness scorer and natural-language reason explainer.',
            'O3: Test against 500 synthetic farmer profiles including boundary edge cases.',
            'O4: Evaluate deterministic rule accuracy (100%) and user resolution speed.'
        ],
        deliverables: 'Encoded scheme rule engine, edge-case test suite, farmer-friendly eligibility checker UI, IEEE conference paper.',
        applications: 'Common Service Centers (CSCs), Raitha Samparka Kendras, Gram Panchayat digital desks.',
        datasetChars: '4+ government scheme rulebooks + 500 synthetic/anonymized farmer profiles covering landholding, income, age, and document edge cases.',
        milestones: [
            { obj: 'O1', milestone: 'Scheme eligibility rule matrix formalized', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Rule engine + ML document scorer built', week: 'W4–W6' },
            { obj: 'O3', milestone: '500-profile edge-case test & UI deployed', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Usability/accuracy audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Web Hosting Setup', 1000]],
            recurring: [['CSC/Farmer Usability Testing', 1000], ['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Scheme Rule Formalization', 1, 3, ''],
            ['O2: Hybrid Engine & Scorer', 4, 6, 'o2'],
            ['O3: 500-Profile Edge Testing', 7, 9, 'o3'],
            ['O4: Usability Audit & IEEE Paper', 10, 12, 'pub']
        ]
    },
    'm5-t71': {
        techArea: 'Prescriptive Agronomy & Multi-Constraint Planning',
        techCategory: 'Optimization & Decision Support Systems',
        briefProblem: 'Selecting crops solely based on last year’s high price triggers market gluts, water depletion, and soil nutrient exhaustion.',
        objectives: [
            'O1: Build a Kharif/Rabi/Zaid crop matrix (duration, water mm, N-demand, legume N-fixation, price).',
            'O2: Formulate a constrained annual calendar optimizer balancing profit, water cap, and soil N.',
            'O3: Integrate climate-suitability matching and seasonal price windows.',
            'O4: Quantify annual profit, fertilizer saved, and water compliance vs. greedy selection.'
        ],
        deliverables: 'Multi-crop agronomic matrix, constrained calendar optimizer, interactive planner UI, IEEE conference paper.',
        applications: 'FPO annual crop-planning workshops, watershed cooperatives, farmer advisory apps.',
        datasetChars: 'Regional Kharif/Rabi/Zaid crop matrix (15+ crops, 8 agronomic/economic attributes) + 5-year seasonal mandi price & rainfall bounds.',
        milestones: [
            { obj: 'O1', milestone: 'Seasonal crop & N-fixation matrix compiled', week: 'W1–W3' },
            { obj: 'O2', milestone: 'Constrained multi-season optimizer built', week: 'W4–W6' },
            { obj: 'O3', milestone: 'Climate-price matching & planner UI', week: 'W7–W9' },
            { obj: 'O4', milestone: 'Greedy vs. AI-calendar audit & IEEE paper', week: 'W10–W12' }
        ],
        budget: {
            nonRecurring: [['Compute Environment Setup', 1000]],
            recurring: [['IEEE Conference Registration', 8000]]
        },
        gantt: [
            ['O1: Seasonal Crop Matrix', 1, 3, ''],
            ['O2: Constrained Optimizer Build', 4, 6, 'o2'],
            ['O3: Climate-Price Planner UI', 7, 9, 'o3'],
            ['O4: Greedy Audit & IEEE Paper', 10, 12, 'pub']
        ]
    }
};

function renderM5ProjectDossier(topicId) {
    const d = m5ProjectDossiers[topicId];
    if (!d) return '';

    const nrTotal = d.budget.nonRecurring.reduce((s, r) => s + r[1], 0);
    const rTotal = d.budget.recurring.reduce((s, r) => s + r[1], 0);
    const grandTotal = nrTotal + rTotal;

    const ganttRows = d.gantt.map(([task, start, end, cls]) => {
        let cells = '';
        for (let w = 1; w <= 12; w++) {
            const active = w >= start && w <= end;
            cells += `<td class="m5-gantt-cell ${active ? 'active ' + cls : ''}" title="${active ? task + ' (W' + w + ')' : ''}"></td>`;
        }
        return `<tr><td class="task-col">${task}</td>${cells}</tr>`;
    }).join('');

    return `
    <div class="m5-ieee-wrapper">
        <div class="m5-guide-card dossier-card">
            <div class="m5-card-header">
                <h2><i class="fas fa-clipboard-list"></i> Project Research Proposal &amp; Execution Dossier</h2>
                <span class="m5-badge m5-badge-green"><i class="fas fa-microscope"></i> Research-to-Publication Spec</span>
            </div>

            <!-- 1 & 2: Technology Area & Technology Category -->
            <div class="m5-tech-meta">
                <span class="m5-tech-pill"><i class="fas fa-microchip"></i> <strong>Technology Area:</strong> ${d.techArea}</span>
                <span class="m5-tech-pill cat"><i class="fas fa-tags"></i> <strong>Technology Category:</strong> ${d.techCategory}</span>
            </div>

            <!-- 3, 4, 5, 6, 7 -->
            <div class="m5-detail-grid">
                <div class="m5-detail-box">
                    <h4><i class="fas fa-exclamation-circle" style="color:#dc2626;"></i> Brief of the Research Problem</h4>
                    <p>${d.briefProblem}</p>
                </div>
                <div class="m5-detail-box">
                    <h4><i class="fas fa-bullseye" style="color:#0f766e;"></i> Major Objectives</h4>
                    <ul>${d.objectives.map(o => `<li>${o}</li>`).join('')}</ul>
                </div>
                <div class="m5-detail-box">
                    <h4><i class="fas fa-box-open" style="color:#7c3aed;"></i> Expected Deliverables</h4>
                    <p>${d.deliverables}</p>
                </div>
                <div class="m5-detail-box">
                    <h4><i class="fas fa-seedling" style="color:#16a34a;"></i> Probable Applications</h4>
                    <p>${d.applications}</p>
                </div>
            </div>

            <div class="m5-detail-box" style="margin-bottom:1.25rem;">
                <h4><i class="fas fa-table" style="color:#0284c7;"></i> Characteristics of the Dataset</h4>
                <p>${d.datasetChars}</p>
            </div>

            <!-- 8: Milestones for each objective -->
            <div class="m5-detail-box" style="margin-bottom:1.25rem;">
                <h4><i class="fas fa-flag-checkered" style="color:#d97706;"></i> Milestones for Each Objective</h4>
                <table class="m5-dossier-table">
                    <thead>
                        <tr><th>Objective</th><th>Verifiable Milestone</th><th>Target Window</th></tr>
                    </thead>
                    <tbody>
                        ${d.milestones.map(m => `<tr><td><strong>${m.obj}</strong></td><td>${m.milestone}</td><td>${m.week}</td></tr>`).join('')}
                    </tbody>
                </table>
            </div>

            <!-- 9: Budget (Recurring & Non-Recurring) -->
            <div class="m5-detail-box" style="margin-bottom:1.25rem;">
                <h4><i class="fas fa-rupee-sign" style="color:#059669;"></i> Estimated Project Budget (INR &mdash; Academic Prototype &amp; Publication)</h4>
                <div class="m5-budget-grid">
                    <table class="m5-dossier-table">
                        <thead><tr><th>Non-Recurring Item</th><th>Cost (&#8377;)</th></tr></thead>
                        <tbody>
                            ${d.budget.nonRecurring.map(([item, cost]) => `<tr><td>${item}</td><td>&#8377;${cost.toLocaleString('en-IN')}</td></tr>`).join('')}
                            <tr class="total-row"><td>Subtotal (Non-Recurring)</td><td>&#8377;${nrTotal.toLocaleString('en-IN')}</td></tr>
                        </tbody>
                    </table>
                    <table class="m5-dossier-table">
                        <thead><tr><th>Recurring Item (3 Months + Conf.)</th><th>Cost (&#8377;)</th></tr></thead>
                        <tbody>
                            ${d.budget.recurring.map(([item, cost]) => `<tr><td>${item}</td><td>&#8377;${cost.toLocaleString('en-IN')}</td></tr>`).join('')}
                            <tr class="total-row"><td>Subtotal (Recurring)</td><td>&#8377;${rTotal.toLocaleString('en-IN')}</td></tr>
                        </tbody>
                    </table>
                </div>
                <p style="margin-top:0.65rem; font-weight:700; color:#0f766e;">Total Estimated Project Budget: &#8377;${grandTotal.toLocaleString('en-IN')}</p>
            </div>

            <!-- 10: Gantt Chart -->
            <div class="m5-detail-box">
                <h4><i class="fas fa-stream" style="color:#1e3a8a;"></i> 12-Week Project Gantt Chart</h4>
                <div class="m5-gantt-wrap">
                    <table class="m5-gantt-table">
                        <thead>
                            <tr>
                                <th>Task / Objective</th>
                                <th>W1</th><th>W2</th><th>W3</th><th>W4</th><th>W5</th><th>W6</th>
                                <th>W7</th><th>W8</th><th>W9</th><th>W10</th><th>W11</th><th>W12</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${ganttRows}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>`;
}

if (typeof window !== 'undefined') {
    window.m5ProjectDossiers = m5ProjectDossiers;
    window.renderM5ProjectDossier = renderM5ProjectDossier;
}
