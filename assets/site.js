// Selected works shown with a figure above the full list. Only entries with a figure are rendered.
const selectedPublications = [
  {
    title: "AXE: AlpaSim E2E Closed Loop Challenge Technical Report",
    venue: "Technical report, arXiv:2611.30511, 2026",
    note: "Innovation Award, NVIDIA AlpaSim E2E Closed Loop Challenge 2026 (Physical AI AV track)",
    figure: "assets/figures/axe-pipeline.jpg",
    figureAlt: "AXE pipeline: data curation and auto-labeling feed imitation-learning model development, refined with simulator-based RL in AlpaGym",
    links: [
      { url: "https://arxiv.org/abs/2611.30511", label: "Preprint" },
      { url: "https://nvidia-alpasime2eclosedloopchallenge2026.hf.space/?view=pai-finals#leaderboard", label: "Challenge results" }
    ]
  },
  {
    title: "Koopman Spectral Dynamics for Interpretable and Predictive Semantic Drift in Language Models",
    venue: "IEEE ICDM 2025",
    note: "First author, presented",
    figure: "assets/figures/koopman-icdm.jpg",
    figureAlt: "UMAP projection of the word 'gay' drifting from 1800 to 1990, with the Koopman forecast continuing the trajectory",
    links: [{ url: "https://doi.org/10.1109/ICDM65498.2025.00068", label: "Paper" }]
  },
  {
    title: "EDL-HJAE: An Ensemble Deep Learning Framework for Multimodal Gait Analysis and Hip Joint Asymmetry Evaluation",
    venue: "Multimedia Tools and Applications, 2026",
    note: "Second author",
    figure: "assets/figures/edl-hjae.jpg",
    figureAlt: "EDL-HJAE workflow: raw gait data, preprocessing, three bootstrapped CNN and LSTM models, and an ensemble that detects gait velocity",
    links: [{ url: "https://doi.org/10.1007/s11042-026-21486-1", label: "Paper" }]
  }
];

// Ordered by venue tier, then year (newest first), then citations:
// A* conference > SCIE journals with an impact factor > award-winning work > SJR Q1 > SJR Q2 > other venues > SJR Q4.
const fullPublications = [
  {
    title: "Koopman Spectral Dynamics for Interpretable and Predictive Semantic Drift in Language Models",
    authors: "S. Mishra, V. Phung, P. Vu, S. Mishra, S. Mishra, V. Bijalwan, T. D. Tan",
    venue: "IEEE International Conference on Data Mining, ICDM 2025, 605-612",
    year: "2025",
    citations: "",
    note: "First author, presented at IEEE ICDM 2025"
  },
  {
    title: "EDL-HJAE: An Ensemble Deep Learning Framework for Multimodal Gait Analysis and Hip Joint Asymmetry Evaluation",
    authors: "A. M. Bijalwan, V. Bijalwan, S. Mishra, A. M. Khan",
    venue: "Multimedia Tools and Applications",
    year: "2026",
    citations: "",
    note: "Second author"
  },
  {
    title: "LSTM Network-Based Accurate Greenhouse Temperature Forecasting through Privacy-Preserving Federated Learning",
    authors: "P. A. Nguyen, T. Ha, S. Mishra, L. T. Kien, A. N. Le, D. H. Kim",
    venue: "Human-centric Computing and Information Sciences, 16, 1-35",
    year: "2026",
    citations: "",
    note: ""
  },
  {
    title: "AXE: AlpaSim E2E Closed Loop Challenge Technical Report",
    authors: "J. Lim, S. Lee, S. Hwang, ..., S. Mishra, ..., D. Kum (KAIST AXE Lab, 23 authors)",
    venue: "Technical report, arXiv:2611.30511 [cs.RO]",
    year: "2026",
    citations: "",
    note: "Innovation Award, NVIDIA AlpaSim E2E Closed Loop Challenge 2026 (Physical AI AV track)",
    links: [
      { url: "https://arxiv.org/abs/2611.30511", label: "Preprint" },
      { url: "https://nvidia-alpasime2eclosedloopchallenge2026.hf.space/?view=pai-finals#leaderboard", label: "Challenge results" }
    ]
  },
  {
    title: "Context-Controlled Question Generation for Adaptive Learning",
    authors: "T. V. Phung, S. Mishra, V. Bijalwan, T. Duc-Tan, S. Mishra",
    venue: "2025 International Conference on Electronics, AI and Computing, EAIC, 1-6",
    year: "2025",
    citations: "",
    note: "Second author, Best Paper Award"
  },
  {
    title: "Immersive Virtual Painting: Pushing Boundaries in Real-Time Computer Vision using OpenCV with C++",
    authors: "S. Mishra, V. D. Trung, Le Anh Ngoc, P. T. Vi, S. Mishra",
    venue: "RICE, 41-50",
    year: "2023",
    citations: "4",
    note: "First author"
  },
  {
    title: "DICKT: Deep Learning-Based Image Captioning using Keras and TensorFlow",
    authors: "P. T. Vi, S. Mishra, Le Anh Ngoc, S. Mishra, V. M. Phuc",
    venue: "RICE, 105-110",
    year: "2023",
    citations: "2",
    note: ""
  },
  {
    title: "MACCHIEF: Machine Learning-Based Algorithm Classification for Complaint Handling and Improved Efficiency in Firms",
    authors: "V. D. Trung, Y. C. Toh, S. Mishra, Le Anh Ngoc, P. T. Vi",
    venue: "RICE, 99-103",
    year: "2023",
    citations: "2",
    note: ""
  },
  {
    title: "SATMeas - Object Detection and Measurement: Canny Edge Detection Algorithm",
    authors: "L. T. T. Satyam Mishra",
    venue: "Artificial Intelligence and Mobile Services, AIMS 2022, LNCS",
    year: "2022",
    citations: "26",
    note: ""
  },
  {
    title: "SafeRL-Lite: A Lightweight, Explainable, and Constrained Reinforcement Learning Library",
    authors: "S. Mishra, P. T. Vi, S. Mishra, V. Bijalwan, V. B. Semwal, A. M. Khan",
    venue: "arXiv preprint arXiv:2506.17297",
    year: "2025",
    citations: "1",
    note: "First author, open-source library",
    url: "https://pypi.org/project/saferl-lite/",
    linkLabel: "View on PyPI"
  },
  {
    title: "Exploring the Temporal Dynamics and Causal Interactions Between the Amygdala and vmPFC",
    authors: "W. Su, S. Mishra, A. Bijalwan",
    venue: "Biomedical Informatics and Smart Healthcare 1(1), 27-34",
    year: "2025",
    citations: "",
    note: ""
  },
  {
    title: "KAN-PDEs: A Novel Approach to Solving Partial Differential Equations Using Kolmogorov-Arnold Networks, Enhanced Accuracy and Efficiency",
    authors: "S. Yeo, P. A. Nguyen, A. N. Le, S. Mishra",
    venue: "International Conference on Electrical and Electronics Engineering, 43-62",
    year: "2024",
    citations: "11",
    note: ""
  },
  {
    title: "Mitigating the Threat of Multi-Factor Authentication Bypass Through Man-in-the-Middle Attacks Using EvilGinx2",
    authors: "S. Mishra, S. Mishra, Y. C. Toh, S. Mishra, P. T. Vi",
    venue: "Creative Approaches Towards Development of Computing and Multidisciplinary IT Solutions",
    year: "2024",
    citations: "8",
    note: ""
  },
  {
    title: "User Interface Design and Usability in Information Systems",
    authors: "N. V. Tanh, Phung Thao Vi, Satyam Mishra",
    venue: "Creative Approaches Towards Development of Computing and Multidisciplinary IT Solutions",
    year: "2024",
    citations: "7",
    note: ""
  },
  {
    title: "Debugging Human Pose Estimation with Explainable AI",
    authors: "M. Satyam, N. Le Anh",
    venue: "Proceedings of the International Conference on Intelligent Systems and Data Science",
    year: "2024",
    citations: "3",
    note: "First author"
  },
  {
    title: "STEDSDR: Simulated Testing and Evaluation of Drone Surveillance for Disaster Response",
    authors: "Y. C. Toh, P. A. Nguyen, S. Mishra, V. D. Trung, P. T. Vi, L. A. Ngoc",
    venue: "Unmanned Aircraft Systems, 225-261",
    year: "2024",
    citations: "1",
    note: ""
  },
  {
    title: "Efficient Face Mask Detection for Banking Information Systems",
    authors: "C. D. Truong, S. Mishra, N. Q. Long, L. A. Ngoc",
    venue: "Creative Approaches Towards Development of Computing and Multidisciplinary IT Solutions",
    year: "2024",
    citations: "1",
    note: ""
  },
  {
    title: "Understanding the Impact and Implications of Emagnet and Pastebin in Cybersecurity",
    authors: "S. Mishra, S. Mishra, S. Mishra, P. T. Vi, Y. C. Toh",
    venue: "Creative Approaches Towards Development of Computing and Multidisciplinary IT Solutions",
    year: "2024",
    citations: "1",
    note: ""
  },
  {
    title: "AVFD: Autonomous Vision-Based Fleet Management for Drone Delivery Optimization in E-Commerce",
    authors: "V. D. Trung, P. A. Nguyen, T. Y. Chi, P. T. Vi, S. Mishra, L. A. Ngoc",
    venue: "Unmanned Aircraft Systems, 181-223",
    year: "2024",
    citations: "",
    note: ""
  },
  {
    title: "Intelligence Applied System for Monitoring and Improving Employee Engagement in Enterprise Information Systems",
    authors: "N. T. Son, T. T. Hoang, S. Mishra",
    venue: "Nature of Computation and Communication, 3",
    year: "2024",
    citations: "",
    note: ""
  },
  {
    title: "Lightweight Authentication Encryption to Improve DTLS, Quark Combined with Overhearing to Prevent DoS and MITM on Low-Resource IoT Devices",
    authors: "N. V. Tanh, Satyam Mishra, V. M. Phuc",
    venue: "Internet of Things, ICIOT 2022, LNCS 13735, 108-122",
    year: "2023",
    citations: "10",
    note: "First author"
  },
  {
    title: "Integrating State-of-the-Art Face Recognition and Anti-Spoofing Techniques into Enterprise Information Systems",
    authors: "S. Mishra, N. T. B. Thuy, C. D. Truong",
    venue: "Artificial Intelligence and Mobile Services, AIMS 2023, 14202, 71-84",
    year: "2023",
    citations: "10",
    note: "First author"
  },
  {
    title: "VIS-NLP: Vaccination Inventory System for Justified User Using Natural Language Processing",
    authors: "V. M. Phuc, S. Mishra, O. D. Igbagbo, L. T. Thanh",
    venue: "Health Informatics and Biomedical Engineering Applications, AHFE 78",
    year: "2023",
    citations: "7",
    note: ""
  },
  {
    title: "BNIS-Bot Node Isolation Strategy to Prevent DoS Attacks: An Improved Overhearing Solution",
    authors: "S. Mishra, N. Van Tanh, V. M. Phuc, O. D. Igbagbo",
    venue: "6th International Conference on Computer Applications and Information Processing Technology",
    year: "2023",
    citations: "6",
    note: "First author"
  },
  {
    title: "Advancing Online Education: An Artificial Intelligence Applied System for Monitoring and Improving Employee Engagement in Enterprise Information Systems",
    authors: "N. T. Son, T. T. Hoang, S. Mishra, N. T. B. Thuy, T. H. Tam, C. D. Truong",
    venue: "International Conference on Nature of Computation and Communication, 3-18",
    year: "2023",
    citations: "3",
    note: ""
  },
  {
    title: "Detecting Stroke in Human Beings Using Machine Learning",
    authors: "O. D. Igbagbo, S. Mishra, V. M. Phuc, L. Trung, P. H. Y. Thanh",
    venue: "Health Informatics and Biomedical Engineering Applications 78, 95",
    year: "2023",
    citations: "1",
    note: ""
  },
  {
    title: "PBC-ML: Predicting Breast Cancer in Humans using Machine Learning Approach",
    authors: "D. Oni, S. Mishra, V. M. Phuc, L. Nguyen",
    venue: "Health Informatics and Biomedical Engineering Applications 78",
    year: "2023",
    citations: "",
    note: ""
  },
  {
    title: "Automated Robot (Car) using Artificial Intelligence",
    authors: "S. Mishra, C. S. Minh, H. T. Chuc, T. V. Long, T. T. Nguyen",
    venue: "2021 International Seminar on Machine Learning, Optimization, and Data Science",
    year: "2022",
    citations: "27",
    note: "First author"
  },
  {
    title: "Using Security Metrics to Determine Security Program Effectiveness",
    authors: "S. Mishra, P. T. Vi, V. M. Phuc, O. Damilola",
    venue: "Human Factors in Cybersecurity",
    year: "2022",
    citations: "12",
    note: "First author"
  },
  {
    title: "Attention Is a Functor: Enforcing Categorical Structure in Transformers",
    authors: "H. Kim, S. Mishra, T. D. Tan, V. Bijalwan",
    venue: "Lecture Notes in Networks and Systems, 24-33",
    year: "2026",
    citations: "",
    note: ""
  },
  {
    title: "Neuro-Symbolic Attention Modulation in Biomedical QA via Signal Algebra-Augmented LLMs",
    authors: "H. Y. Sohn, S. Mishra, V. Bijalwan",
    venue: "Lecture Notes in Networks and Systems, 116-125",
    year: "2026",
    citations: "",
    note: ""
  },
  {
    title: "NeuralDMD vs Transformers: A Spectral Benchmark for Economic Signal Forecasting",
    authors: "G. Bach, S. Mishra, T. D. Tan, V. Bijalwan",
    venue: "Lecture Notes in Networks and Systems, 457-466",
    year: "2026",
    citations: "",
    note: ""
  },
  {
    title: "AeroSenseNet: When Physics Meets Transformers for Predicting Aircraft Maneuvers from Jet Engine Sensors",
    authors: "S. J. Cho, S. Mishra, V. Bijalwan, A. Bijalwan",
    venue: "Lecture Notes in Networks and Systems 1831, 214-223",
    year: "2026",
    citations: "",
    note: ""
  }
];

const preprints = [
  {
    title: "Offline Reward-Guided Trajectory Scoring for Generate-Then-Select Planning in Autonomous Driving",
    authors: "H. Molla, S. Mishra, J. Lim, D. Kum",
    venue: "Preprint",
    year: "Manuscript",
    note: "Second author"
  },
  {
    title: "C3QG++: Context-Controlled, Explainable, and Efficient Question Generation with Transformers",
    authors: "S. Mishra and collaborators",
    venue: "Under review, Applied Intelligence",
    year: "Manuscript",
    note: "First author"
  },
  {
    title: "One-Shot Human Motion Synthesis via Koopman Neural Operators: A Physics-Guided, Contrastive Learning Framework",
    authors: "S. Mishra and collaborators",
    venue: "Under review",
    year: "Manuscript",
    note: ""
  },
  {
    title: "SpectralONN: Phase-Aware Functional Operator Networks for Interpretable Frequency-Domain Learning",
    authors: "S. Mishra and collaborators",
    venue: "Under review",
    year: "Manuscript",
    note: ""
  },
  {
    title: "KoopFall: Koopman + LSTM Hybrid for Fall Detection from Multimodal Sensor Data",
    authors: "S. Mishra and collaborators",
    venue: "Under review",
    year: "Manuscript",
    note: ""
  },
  {
    title: "Sparse Is Smart: Efficient 3D Point Cloud Transformers Without Positional Encoding",
    authors: "S. Mishra and collaborators",
    venue: "Under review, Information Fusion",
    year: "Manuscript",
    note: "First author"
  },
  {
    title: "Spectral Drift Reveals Hallucination: Unsupervised Quantum-Inspired Signals in LLMs",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing manuscript",
    year: "Manuscript",
    note: "First author"
  },
  {
    title: "Obey the Automaton: Learning Grammar-Constrained Generation with Soft RL",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing manuscript",
    year: "Manuscript",
    note: "First author"
  },
  {
    title: "Latents Don’t Lie: Measuring Semantic Entropy for Better Alignment in Language Models",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing manuscript",
    year: "Manuscript",
    note: "First author"
  },
  {
    title: "Strika: Triple-Term Contrastive Learning with Selective State Spaces for Fast and Interpretable Text Dynamics",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing manuscript",
    year: "Manuscript",
    note: "Second author"
  },
  {
    title: "Symbolic Alignment via Deterministic Automata: Safety Guarantees and Oversight for Reinforcement Learning Agents",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing manuscript",
    year: "Manuscript",
    note: "First author"
  },
  {
    title: "Entropy-Guided Koopman Belief Forecasting and Symbolic Policy Classification in POMDPs",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing manuscript",
    year: "Manuscript",
    note: "First author"
  },
  {
    title: "SCOF: A Causal Oversight Framework for Proactive AI Agent Safety Across Unified Benchmarks",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing manuscript",
    year: "Manuscript",
    note: "Second author"
  },
  {
    title: "Keeping Language Models Aligned Under Domain Drift with Entropy-Guided Adaptive Fine-Tuning",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing manuscript",
    year: "Manuscript",
    note: "Second author"
  },
  {
    title: "Teaching Data to Speak the Same Language: Mutual Information-Driven Augmentations for Robust Learning",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing manuscript",
    year: "Manuscript",
    note: "Second author"
  },
  {
    title: "KoopMO for One-Shot Robotic Motion Planning",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing research, target: TRO",
    year: "Research",
    note: "Koopman neural operator-based motion planning"
  },
  {
    title: "Chebyshev Attention Mechanism for Transformers",
    authors: "S. Mishra and collaborators",
    venue: "Ongoing research, target: NeurIPS",
    year: "Research",
    note: "Chebyshev distance-based attention"
  }
];

const books = [
  {
    title: "QuanSkill’s 16 Weeks to Agentic AI Engineering: A Senior Engineer’s Guide with Hands-on Exercises and Simple Explanations",
    status: "Live on Amazon Kindle",
    description: "A structured 16-week guide to building agentic AI systems that retrieve information, reason through tasks, use tools, remember context, and run reliably in real-world settings, with hands-on exercises and capstone milestones.",
    url: "https://www.amazon.in/dp/B0HBMBYKYR"
  },
  {
    title: "AI Meets Pure Math: Issue #1",
    status: "Live on Amazon",
    description: "A learning resource exploring connections between pure mathematics and artificial intelligence, including Koopman operators in NLP."
  },
  {
    title: "Mathematics for Robotics: Learn All the Math You Need to Excel in Robotics",
    status: "Live on Amazon",
    description: "A math-focused robotics guide covering the foundations required to reason about robot motion, control, and perception."
  },
  {
    title: "Learning to Learn: Reinforcement Learning Explained for Humans",
    status: "Live on Amazon",
    description: "An accessible reinforcement learning book designed to explain decision-making, rewards, policies, and learning behavior."
  }
];

const patents = [
  {
    title: "System and Method for Modeling Semantic Drift in Language Models using Koopman Operators",
    status: "Published (Indian IPR), in examination",
    description: "A dynamical systems-based framework to track, model, and mitigate semantic drift in language models using Koopman spectral operators."
  },
  {
    title: "SpectralONN: System and Method for Spectral-Domain Learning in Neural Networks using Functional Operator Theory",
    status: "Published (Indian IPR), in examination",
    description: "A neural network framework operating in the spectral domain with Fourier and Chebyshev bases for interpretable, phase-aware learning."
  },
  {
    title: "C3QG: System and Method for Confidence-Calibrated Question Generation using Conformal and Contrastive Learning",
    status: "Published (Indian IPR), in examination",
    description: "A confidence-aware question generation system integrating conformal prediction, contrastive learning, semantic constraints, and calibration."
  },
  {
    title: "Sparse Is Smart: Efficient 3D Point Cloud Transformers Without Positional Encoding",
    status: "Filed in India, Stage 1 approved",
    description: "A Sparse Block Attention architecture that reduces point-cloud transformer complexity by applying attention in local neighborhoods."
  }
];

const makeEl = (tag, className, text) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = text;
  return el;
};

function renderSelected(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  items.filter((item) => item.figure).forEach((item) => {
    const article = makeEl("article", "selected-card");
    const fig = makeEl("div", "selected-figure");
    const img = document.createElement("img");
    img.src = item.figure;
    img.alt = item.figureAlt || item.title;
    fig.appendChild(img);
    article.appendChild(fig);
    const body = makeEl("div", "selected-body");
    body.appendChild(makeEl("h3", "publication-title", item.title));
    body.appendChild(makeEl("p", "publication-meta", item.venue));
    if (item.note) body.appendChild(makeEl("p", "publication-note", item.note));
    (item.links || []).forEach((l) => {
      const link = makeEl("a", "stack-link", l.label || "View");
      link.href = l.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.style.marginRight = "1.25rem";
      body.appendChild(link);
    });
    article.appendChild(body);
    container.appendChild(article);
  });
}

function renderPublications(items, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  items.forEach((item) => {
    const article = makeEl("article", "publication-card");
    article.dataset.search = [item.title, item.authors, item.venue, item.year, item.note].join(" ").toLowerCase();

    const body = makeEl("div", "publication-body");
    body.appendChild(makeEl("h3", "publication-title", item.title));
    body.appendChild(makeEl("p", "publication-authors", item.authors));
    body.appendChild(makeEl("p", "publication-meta", `${item.venue}, ${item.year}`));
    if (item.note) body.appendChild(makeEl("p", "publication-note", item.note));
    const links = item.links || (item.url ? [{ url: item.url, label: item.linkLabel }] : []);
    links.forEach((l) => {
      const link = makeEl("a", "stack-link", l.label || "View");
      link.href = l.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.style.marginRight = "1.25rem";
      body.appendChild(link);
    });

    const badges = makeEl("div", "publication-badges");
    badges.appendChild(makeEl("span", "badge", item.year));
    if (item.citations) badges.appendChild(makeEl("span", "badge violet", `${item.citations} cites`));

    article.appendChild(body);
    article.appendChild(badges);
    container.appendChild(article);
  });
}

function renderStack(items, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  items.forEach((item) => {
    const article = makeEl("article", "stack-card");
    article.appendChild(makeEl("span", "status", item.status));
    article.appendChild(makeEl("h3", "", item.title));
    article.appendChild(makeEl("p", "", item.description));
    if (item.url) {
      const link = makeEl("a", "stack-link", "View on Amazon");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      article.appendChild(link);
    }
    container.appendChild(article);
  });
}

function setupTabs() {
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".tab-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((item) => item.classList.toggle("active", item === tab));
      panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === target));
      filterPublications();
    });
  });
}

function filterPublications() {
  const query = document.getElementById("publication-search").value.trim().toLowerCase();
  const activePanel = document.querySelector(".tab-panel.active");
  if (!activePanel) return;
  let visible = 0;
  activePanel.querySelectorAll(".publication-card").forEach((card) => {
    const match = card.dataset.search.includes(query);
    card.style.display = match ? "grid" : "none";
    if (match) visible += 1;
  });

  let empty = activePanel.querySelector(".empty-message");
  if (!visible) {
    if (!empty) {
      empty = makeEl("div", "empty-message", "No matching publications found.");
      activePanel.appendChild(empty);
    }
  } else if (empty) {
    empty.remove();
  }
}

function setupNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupCanvas() {
  const canvas = document.getElementById("neural-canvas");
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  let particles = [];
  const count = Math.min(95, Math.floor(window.innerWidth / 15));

  function resize() {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function init() {
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      r: Math.random() * 1.8 + 0.6
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -20) p.x = window.innerWidth + 20;
      if (p.x > window.innerWidth + 20) p.x = -20;
      if (p.y < -20) p.y = window.innerHeight + 20;
      if (p.y > window.innerHeight + 20) p.y = -20;
    });

    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          ctx.globalAlpha = (1 - dist / 145) * 0.38;
          ctx.strokeStyle = "#0f766e";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 0.88;
    particles.forEach((p) => {
      const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
      grd.addColorStop(0, "rgba(15, 118, 110, 0.68)");
      grd.addColorStop(1, "rgba(15, 118, 110, 0)");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    requestAnimationFrame(tick);
  }

  resize();
  init();
  tick();
  window.addEventListener("resize", () => {
    resize();
    init();
  });
}

function setupTilt() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduce || !finePointer) return;

  document.querySelectorAll(".tilt").forEach((el) => {
    const strength = el.classList.contains("hero-card") ? 7 : 10;
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--rx", `${(-y * strength).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * strength).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });
}

function setupReveal() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  const items = document.querySelectorAll(
    "main > section:not(.hero) .section-heading, .metric-card, .content-card, .stack-card, .timeline-item, .stack3d-stage, .autonomy-copy"
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("in");
      observer.unobserve(el);
      // Hand the transform back to the tilt effect once the entrance finishes.
      const delay = parseFloat(el.style.transitionDelay) || 0;
      setTimeout(() => {
        el.classList.remove("reveal", "in");
        el.style.transitionDelay = "";
      }, 1000 + delay * 1000);
    });
  // threshold 0 so very tall cards (e.g. the video project on phones) still reveal;
  // a ratio threshold can never be reached when a card is several screens tall.
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });

  items.forEach((el) => {
    const siblings = Array.from(el.parentElement.children);
    el.style.transitionDelay = `${(siblings.indexOf(el) % 4) * 0.08}s`;
    el.classList.add("reveal");
    observer.observe(el);
  });
}

function setupCounters() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      observer.unobserve(el);
      const target = parseInt(el.dataset.value, 10);
      const suffix = el.dataset.suffix;
      const begin = performance.now();
      function frame(now) {
        const t = Math.min(1, (now - begin) / 1400);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }, { threshold: 0.6 });

  document.querySelectorAll(".metric-value").forEach((el) => {
    const match = el.textContent.trim().match(/^(\d+)(.*)$/);
    if (!match) return;
    el.dataset.value = match[1];
    el.dataset.suffix = match[2];
    el.textContent = `0${match[2]}`;
    observer.observe(el);
  });
}

renderSelected(selectedPublications, "selected-publications");
renderPublications(fullPublications, "full-publications");
renderPublications(preprints, "preprint-publications");
renderStack(patents, "patent-list");
renderStack(books, "book-list");
setupTabs();
setupNavigation();
// Hover tilt removed with the card redesign.
// Scroll-fade entrances removed: content is visible immediately.
setupCounters();
// The 3D scene (assets/scene.js) loads as a module; fall back to the 2D canvas if it never starts.
window.addEventListener("load", () => {
  if (!window.__scene3d) setupCanvas();
});
document.getElementById("publication-search").addEventListener("input", filterPublications);
document.getElementById("year").textContent = new Date().getFullYear();
