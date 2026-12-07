// All site content lives here. Edit this file to update the portfolio.
// Facts follow the CV in public/Parvez_Ali_CV.pdf.

export const profile = {
  name: "Parvez Ali",
  role: "AI Engineer · MLOps · Medical Imaging",
  location: "Ingolstadt, Germany",
  email: "parvezpanhwar51@gmail.com",
  github: "https://github.com/Panhwar-hub",
  linkedin: "https://www.linkedin.com/in/panhwarparvez99/",
  cv: `Parvez_Ali_CV.pdf?v=${__BUILD_ID__}`,
  status: "Open to PhD positions",
};

export const stats = [
  { value: "up to 35%", label: "lower monthly GCP spend" },
  { value: "up to 30%", label: "faster OCT processing" },
  { value: "7+", label: "hospital PACS/EMR platforms integrated" },
  { value: "1.5 / 1.4", label: "joint M.Sc. AI & Data Science grade" },
];

// "What I do": shown as cards next to and under the hero
export const focus = [
  {
    key: "ai",
    title: "AI engineering",
    body: "Deep learning from data curation to evaluation: CNNs, Transformers, Siamese and sequence models in PyTorch.",
  },
  {
    key: "ops",
    title: "Software, DevOps & MLOps",
    body: "Production inference with Ray, Redis, ONNX Runtime, Docker and GCP/GKE, with FastAPI and React services around it.",
  },
  {
    key: "med",
    title: "Medical imaging",
    body: "Retinal OCT analysis, segmentation, longitudinal modelling and DICOM/PACS integration for real ophthalmology clinics.",
  },
  {
    key: "llm",
    title: "LLMs, RAG & agentic AI",
    body: "Hugging Face fine-tuning, retrieval-augmented generation and agentic workflows with LangChain and LangGraph.",
  },
];

// Achievements with measurable impact, grouped by area
export const achievements = [
  {
    key: "ops",
    group: "Software & MLOps",
    evidence: {
      src: "gcp-cost-drop.png",
      caption: "GCP billing summary after the Ray gateway and ONNX changes: total spend down 36% month over month, Compute Engine down 48%. Amounts hidden.",
    },
    items: [
      {
        metric: "up to 35%",
        title: "Lower monthly GCP cost",
        body: "Added autoscaling and per-user round-robin scheduling to the Ray/Redis inference gateway, so compute runs only when jobs need it. GCP spend fell by up to 35% within a month.",
      },
      {
        metric: "~1 GB",
        title: "Smaller Docker images",
        body: "Migrated production PyTorch models to ONNX Runtime, cutting about 1 GB from the inference images for faster pulls, faster scale-up and cheaper nodes.",
      },
      {
        metric: "7+",
        title: "Clinical systems connected",
        body: "Led an on-premises service linking deepeye's cloud AI to ZEISS FORUM, Heidelberg HEYEX, TOPCON, TOMEDO and other PACS/EMR platforms via DICOM, with on-device anonymisation and encryption.",
      },
      {
        metric: "Live",
        title: "Usage and queue KPIs",
        body: "Built and deployed a customer and usage-tracking portal on GCP that gives sales and operations live views of product usage, jobs and processing-queue health.",
      },
    ],
  },
  {
    key: "ai",
    group: "AI engineering",
    items: [
      {
        metric: "up to 30%",
        title: "Less processing time",
        body: "Restricted segmentation to usable B-scans in the central 1–2 mm of the macula, cutting total processing time by up to 30%.",
      },
      {
        metric: "512 → 20",
        title: "Slices per OCT volume",
        body: "Designed B-scan selection strategies (foveal position, slice thickness, average/max pooling) that reduce 20–512-slice volumes to 20 or 40 slices for 2D/3D CNNs.",
      },
      {
        metric: "98.0%",
        title: "Touch-based object recognition",
        body: "Held-out accuracy for a soft robotic gripper using strain sensors (vs. 90.8% with fingertip pressure), with leakage-free feature selection and a live GUI. Collaboration with DGIST.",
      },
      {
        metric: "0.869",
        title: "Macro AUROC on 10 OCT biomarkers",
        body: "Built a 10-biomarker benchmark on 98,882 OCT B-scans with patient-disjoint splits; transfer learning reached 0.869 vs. 0.815 from random initialisation.",
      },
    ],
  },
  {
    key: "med",
    group: "Medical imaging & research",
    items: [
      {
        metric: "0.663 → 0.935",
        title: "AUC for treatment-need prediction",
        body: "M.Sc. thesis: pairing follow-up OCT visits instead of single scans raised AUC for anti-VEGF treatment need in nAMD under treat-and-extend (and 0.736 → 0.785 under PRN).",
      },
      {
        metric: "9,408",
        title: "B-scans in a calibration study",
        body: "Showed that baseline-trained OCT classifiers drift at follow-up (IRF ECE 0.037 → 0.083) across 87 patients, with patient-grouped 5-fold CV and 2,000 bootstraps. Preprint published on medRxiv.",
      },
      {
        metric: "4",
        title: "Retinal diseases in one database",
        body: "Curated longitudinal clinical records for nAMD, DME, GA and RVO into a unified database with treatment-need, disease-activity and visual-acuity targets.",
      },
    ],
  },
];

export const experience = [
  {
    role: "Software Engineer",
    org: "deepeye Medical GmbH",
    place: "Germany",
    period: "Jul 2026 – present",
    points: [
      "Production inference on GCP: Ray/Redis job gateway with autoscaling and per-user round-robin scheduling",
      "Migrated PyTorch models to ONNX Runtime and slimmed inference images by about 1 GB",
      "On-premises DICOM service connecting the cloud AI to 7+ hospital PACS/EMR platforms",
    ],
  },
  {
    role: "Medical Imaging Working Student",
    org: "deepeye Medical GmbH",
    place: "Germany",
    period: "Dec 2025 – Jun 2026",
    points: [
      "B-scan selection for 2D/3D CNNs predicting disease activity and treatment need",
      "Central 1–2 mm macula selection, cutting processing time by up to 30%",
      "M.Sc. thesis on anti-VEGF treatment need from longitudinal OCT",
    ],
  },
  {
    role: "ML Intern",
    org: "deepeye Medical GmbH",
    place: "Germany",
    period: "May 2025 – Nov 2025",
    points: [
      "Benchmarked CLAHE, gamma correction, normalisation and input resolutions; tracked experiments in ClearML",
      "Curated longitudinal records for nAMD, DME, GA and RVO",
    ],
  },
  {
    role: "Subject Specialist, Computer Science",
    org: "IBA Community Colleges",
    place: "Pakistan",
    period: "Aug 2023 – Mar 2024",
    points: ["Taught programming in C/C++ and object-oriented programming in Java"],
  },
  {
    role: "AI Trainer",
    org: "MAQ Group",
    place: "Karachi, Pakistan",
    period: "Jun – Aug 2023",
    points: ["Built a health-support chatbot using Dialogflow"],
  },
];

export const research = [
  {
    tag: "RAG · LLM",
    title: "DICOM Integration Assistant",
    where: "Local RAG over DICOM conformance statements",
    body: "Answers questions about imaging integration, such as Query/Retrieve and Storage AE behaviour, with citations to the PDF and page. LangChain splits pages into passages, MiniLM embeddings find the three closest, and a LangGraph flow declines low-similarity questions or asks Llama 3.2 3B through local Ollama for a structured, cited answer.",
    metrics: ["15/20 overall pass rate", "79% reference page in top 3", "83% correct declines"],
    keywords: ["LangChain", "LangGraph", "Ollama", "Hugging Face", "Pydantic", "DICOM"],
  },
  {
    tag: "Agentic AI · Full-stack",
    title: "Job Search Assistant",
    where: "Single-user FastAPI app with a local LLM",
    body: "Searches Greenhouse and Lever employer feeds, records matching phrases and prepares up to four applications per run, drafted by Llama 3.2 3B through Ollama from approved, source-referenced candidate facts. Every CV, letter and portal answer is reviewed and approved before export as PDF, ZIP or email, and submissions are tracked in SQLite.",
    keywords: ["FastAPI", "SQLite", "Ollama", "Llama 3.2", "Human-in-the-loop"],
  },
  {
    tag: "Preprint · medRxiv (not peer reviewed)",
    title: "Calibration drift of baseline-trained OCT biomarker classifiers at follow-up in diabetic macular disease: a paired analysis of the OLIVES dataset",
    where: "Parvez Ali, Sajad Ali · medRxiv preprint, 2026 · DOI 10.64898/2026.12.04.26369726",
    body: "Do a model's probabilities stay trustworthy after treatment? ResNet-18 and ConvNeXt-Tiny classifiers trained at baseline lose calibration and discrimination at follow-up, and prior-shift corrections (BBSE, MLLS) don't fix it.",
    keywords: ["Calibration", "Distribution shift", "OCT", "PyTorch"],
    doi: "https://www.medrxiv.org/content/10.64898/2026.12.04.26369726v1",
    link: "https://github.com/Panhwar-hub/Trustworthiness-of-OCT-biomarker-models-under-treatment-induced-shift-OLIVES-",
  },
  {
    tag: "M.Sc. thesis",
    title: "Predicting anti-VEGF treatment need in nAMD from longitudinal OCT",
    where: "Deggendorf Institute of Technology × deepeye Medical",
    body: "12-month treatment need as binary classification from paired-visit biomarker masks. Benchmarked Siamese, Time-Aware Transformer, DenseNet201-LSTM, XGBoost and LDA with protocol-aware sampling.",
    keywords: ["Longitudinal", "Transformers", "Siamese", "nAMD"],
  },
  {
    tag: "Self-supervised learning",
    title: "SimCLR representation learning for OCT",
    where: "2,018 longitudinal OLIVES volumes",
    body: "Pretrained a SimCLR ResNet-18 on 98,882 unlabelled B-scans with patient-disjoint splits and volume-balanced sampling, and built a 10-biomarker classification benchmark.",
    keywords: ["SimCLR", "ResNet-18", "Benchmarking"],
  },
  {
    tag: "Collaboration with DGIST",
    title: "Tactile sensing for soft robotic grasping",
    where: "3-finger soft gripper",
    body: "Multichannel time-series learning on strain and pressure sensors, 18 engineered features, and a model deployed in a live GUI.",
    keywords: ["Time series", "Sensors", "scikit-learn"],
  },
  {
    tag: "Computer vision",
    title: "Road segmentation from satellite imagery",
    where: "Massachusetts Roads dataset",
    body: "U-Net with an ImageNet-pretrained ResNet-50 encoder on 1,171 aerial images; road IoU 0.582 (Dice 0.735) on a held-out test set.",
    keywords: ["U-Net", "Segmentation"],
  },
  {
    tag: "NLP · B.E. thesis",
    title: "LLM fine-tuning and Sindhi voice authentication",
    where: "Hugging Face · RNN speaker verification",
    body: "Fine-tuned BERT/DistilBERT for extractive QA and T5 for summarisation. B.E. thesis: deep-learning voice authentication for Sindhi, 82% test accuracy from 100+ recordings.",
    keywords: ["Hugging Face", "BERT", "T5", "Speech"],
  },
];

export const skills = [
  { group: "Deep learning & ML", items: ["PyTorch", "TensorFlow / Keras", "scikit-learn", "Hugging Face", "CNNs", "U-Net", "Transformers", "LSTMs"] },
  { group: "LLMs & agentic AI", items: ["LLM fine-tuning", "RAG", "LangChain", "LangGraph", "Agentic workflows", "Dialogflow"] },
  { group: "MLOps & DevOps", items: ["Ray", "Redis", "ONNX Runtime", "Docker", "GCP / GKE", "ClearML", "Git"] },
  { group: "Software", items: ["Python", "FastAPI", "React", "SQL", "MongoDB", "C / C++", "Java"] },
  { group: "Medical imaging", items: ["OCT analysis", "Segmentation", "Longitudinal modelling", "DICOM", "PACS / EMR"] },
  { group: "Research & evaluation", items: ["Calibration (ECE)", "Distribution shift", "Patient-grouped CV", "Bootstrap CIs"] },
];

export const education = [
  {
    degree: "M.Sc. Artificial Intelligence & Data Science (joint degree)",
    org: "Deggendorf Institute of Technology, Germany & University of South Bohemia, Czech Republic",
    period: "Mar 2024 – Sep 2026",
    note: "Grade 1.5 (THD) / 1.4 (USB)",
  },
  {
    degree: "B.E. Electrical Engineering (Computer Systems)",
    org: "Sukkur IBA University, Pakistan",
    period: "Aug 2018 – Aug 2022",
    note: "CGPA 3.46 / 4.00",
  },
];

export const certs = [
  "Event-Driven Agentic Document Workflows · DeepLearning.AI",
  "Open-Source Models with Hugging Face · DeepLearning.AI",
  "Sequences, Time Series and Prediction · Coursera",
];

export const languages = ["English · fluent", "German · basic", "Urdu · native"];
