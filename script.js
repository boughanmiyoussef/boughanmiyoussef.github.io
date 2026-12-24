// ==========================================================================
// CENTRAL DATA & EMAILJS SETUP
// ==========================================================================

(function () {
  if (typeof emailjs !== "undefined") {
    emailjs.init("RvwPUe7cVMqGE9YRS");
  } else {
    console.warn("EmailJS CDN not loaded.");
  }
})();

const PORTFOLIO_DATA = {
  skills: [
    {
      category: "Programming Languages",
      icon: "fa-code",
      items: ["Python", "SQL (T-SQL)", "Bash", "C", "JavaScript"]
    },
    {
      category: "Machine Learning & AI",
      icon: "fa-brain",
      items: ["Scikit-Learn", "XGBoost", "Feature Engineering", "Hyperparameter Tuning (Optuna)", "Time Series Forecasting", "Anomaly Detection", "NLP", "Model Interpretability (SHAP)", "Deep Learning Foundations (TensorFlow, CNNs, RNNs)"]
    },
    {
      category: "Generative AI & Computer Vision",
      icon: "fa-robot",
      items: ["Retrieval-Augmented Generation (RAG)", "Large Language Models (LLMs)", "LangChain", "ChromaDB", "Ollama", "OpenCV", "YOLO Object Detection"]
    },
    {
      category: "Data Engineering",
      icon: "fa-database",
      items: ["ETL Pipelines", "Apache Airflow", "DuckDB", "DuckLake", "dbt", "SQL Server", "Data Warehousing", "Medallion Architecture", "Dimensional Modeling", "Star Schema Design", "Pandas", "NumPy"]
    },
    {
      category: "Tools & Infrastructure",
      icon: "fa-server",
      items: ["Docker", "Git", "GitHub Actions (CI)", "Pytest", "Streamlit", "REST APIs", "Linux", "Render"]
    }
  ],

  projects: [
    {
      id: "dataflow",
      title: "DataFlow",
      subtitle: "End-to-End Local Data Pipeline & Orchestration",
      category: "data-engineering",
      metric: "Containerized ETL with Automated Pytest CI/CD",
      bullets: [
        "Built a containerized ETL pipeline in which Apache Airflow orchestrates synthetic transaction generation (Faker) and OLAP transformations in DuckDB.",
        "Designed analytical queries and an interactive Streamlit app to explore the warehouse data.",
        "Wrote automated tests with pytest and a GitHub Actions CI workflow that validates warehouse transformations on each push."
      ],
      tech: ["Apache Airflow", "DuckDB", "Streamlit", "Python", "Docker", "Pytest", "GitHub Actions"],
      github: "https://github.com/boughanmiyoussef/DataFlow",
      demo: ""
    },
    {
      id: "documint",
      title: "DocuMint",
      subtitle: "Local Document Q&A with RAG",
      category: "genai-cv",
      metric: "Sub-5-second query response on 8GB RAM hardware",
      bullets: [
        "Built a Retrieval-Augmented Generation pipeline that ingests PDFs and indexes 1,500+ text chunks for semantic search.",
        "Implemented vector similarity search with ChromaDB and ran LLMs locally through Ollama (phi3:mini, tinyllama).",
        "Developed a Streamlit interface with drag-and-drop PDF upload.",
        "Achieved query responses under 5 seconds on 8GB RAM hardware."
      ],
      tech: ["Python", "LangChain", "ChromaDB", "Ollama", "Streamlit", "RAG", "NLP"],
      github: "https://github.com/boughanmiyoussef/DocuMint",
      demo: "https://documint-xu5o.onrender.com"
    },
    {
      id: "fastyolo",
      title: "FastYolo",
      subtitle: "CPU-Only Object Detection for Edge Devices",
      category: "genai-cv",
      metric: "Real-time edge benchmarking via Docker simulator",
      bullets: [
        "Implemented real-time object detection with YOLOv4-Tiny on CPU only, targeting hardware like the Raspberry Pi 4B.",
        "Built an edge-profile simulator that limits CPU threads and input resolution to benchmark performance without physical devices.",
        "Created an evaluation suite measuring FPS, latency, mAP, precision, and recall on COCO validation data.",
        "Packaged the application in Docker for reproducible inference via OpenCV's DNN module."
      ],
      tech: ["Python", "OpenCV", "YOLOv4-Tiny", "Computer Vision", "Docker"],
      github: "https://github.com/boughanmiyoussef/FastYOLO",
      demo: "https://fastyolo.onrender.com"
    },
    {
      id: "stocksentinel",
      title: "StockSentinel",
      subtitle: "Financial Anomaly Detection System",
      category: "ml-ai",
      metric: "40% data latency reduction via custom caching",
      bullets: [
        "Built an unsupervised anomaly detector for market volatility spikes using Isolation Forest and Z-scores.",
        "Engineered RSI, rolling volatility, and volume-based indicators from financial API data.",
        "Reduced data latency by 40% using caching, and added retry logic and a local cache fallback for data outages.",
        "Deployed an interactive Streamlit dashboard on Render."
      ],
      tech: ["Python", "Scikit-Learn", "Pandas", "Plotly", "Streamlit", "APIs", "Render"],
      github: "https://github.com/boughanmiyoussef/StockSentinel",
      demo: "https://stocksentinel.onrender.com"
    },
    {
      id: "bikedemand",
      title: "BikeDemand",
      subtitle: "Hourly Demand Forecasting Platform",
      category: "ml-ai",
      metric: "Achieved R² = 0.9162 and RMSE = 63.62",
      bullets: [
        "Built a forecasting model for hourly bike-sharing demand using cyclical (sine/cosine) time features to capture seasonality.",
        "Validated with TimeSeriesSplit to prevent data leakage and tuned hyperparameters with Optuna.",
        "Achieved R² of 0.9162 and RMSE of 63.62 on validation data.",
        "Used SHAP to interpret feature importance."
      ],
      tech: ["Python", "Scikit-Learn", "Optuna", "SHAP", "Time Series Analysis"],
      github: "https://github.com/boughanmiyoussef/BikeDemand",
      demo: "https://bikedemand.onrender.com"
    },
    {
      id: "retaillakehouse",
      title: "RetailLakehouse",
      subtitle: "End-to-End Lakehouse Analytics Platform on Real E-Commerce Data",
      category: "data-engineering",
      metric: "23 dbt models, 68 passing data tests & time-travel snapshots",
      bullets: [
        "Built a local Bronze/Silver/Gold lakehouse on the real Olist Brazilian e-commerce dataset (~100K orders), storing Parquet tables with snapshot time travel via DuckLake and DuckDB.",
        "Engineered a star schema with two fact tables at proper grains and handled real-world data issues (deduplicating reviews on composite keys, reducing 1M+ geolocation rows to 19K zip prefixes, and preserving leading zeros).",
        "Validated every layer with 68 dbt data tests (including silver-to-gold reconciliation), 15 pytest unit tests, and automated GitHub Actions CI running on a synthetic sample.",
        "Deployed an interactive Streamlit dashboard on Render reading an anonymized Gold-layer snapshot, revealing that late deliveries average 2.27/5 vs. 4.29/5 for on-time orders."
      ],
      tech: ["Python", "SQL", "DuckDB", "DuckLake", "dbt", "Streamlit", "Plotly", "Pytest", "GitHub Actions", "Render"],
      github: "https://github.com/boughanmiyoussef/RetailLakehouse",
      demo: "https://retaillakehouse.onrender.com"
    },
    {
      id: "medalliondb",
      title: "MedallionDB",
      subtitle: "Data Warehouse & ETL Pipeline",
      category: "data-engineering",
      metric: "Bronze/Silver/Gold Star Schema Architecture",
      bullets: [
        "Designed a Bronze/Silver/Gold data warehouse in SQL Server, with ETL automated through T-SQL stored procedures.",
        "Cleaned and deduplicated data in the Silver layer using window functions such as ROW_NUMBER() and standardized country and gender values.",
        "Modeled a star schema exposed through Gold-layer views, with a documented data catalog and data quality check scripts.",
        "Containerized SQL Server with Docker for a reproducible local environment."
      ],
    
      tech: ["SQL Server", "T-SQL", "Docker", "Medallion Architecture", "Dimensional Modeling"],
      github: "https://github.com/boughanmiyoussef/MedallionDB",
      demo: ""
    }
  ]
};

// ==========================================================================
// APP INITIALIZATION
// ==========================================================================

document.addEventListener("DOMContentLoaded", function () {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const routines = [
    initThemeControl,
    initMobileNav,
    initScrollAnimations,
    initBackToTopButton,
    initContactFormHandling,
    initPdfModals,
    initCvValidation,
    initProjectFiltering,
    renderSkillsGrid,
    renderProjectsGrid
  ];

  routines.forEach((fn) => {
    try { fn(); } catch (err) { console.error(`${fn.name} failed:`, err); }
  });
});

// Render Skills
function renderSkillsGrid() {
  const container = document.getElementById("skills-container");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.skills.map(group => `
    <div class="skill-box">
      <h3><i class="fa-solid ${group.icon}"></i> ${group.category}</h3>
      <div class="skill-pills">
        ${group.items.map(item => `<span class="pill">${item}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

// Render Projects with Filtering
function renderProjectsGrid(filter = "all") {
  const container = document.getElementById("projects-container");
  if (!container) return;

  const filtered = filter === "all" 
    ? PORTFOLIO_DATA.projects 
    : PORTFOLIO_DATA.projects.filter(p => p.category === filter);

  container.innerHTML = filtered.map(p => `
    <div class="project-card">
      <div>
        <div class="proj-title">
          <h3>${p.title}</h3>
          <p class="proj-subtitle">${p.subtitle}</p>
        </div>
        <div class="proj-metric">⚡ ${p.metric}</div>
        <ul class="proj-bullets">
          ${p.bullets.map(b => `<li>${b}</li>`).join("")}
        </ul>
      </div>
      <div>
        <div class="proj-tech">
          ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
        <div class="proj-links">
          ${p.github ? `<a href="${p.github}" target="_blank"><i class="fa-brands fa-github"></i> Code</a>` : ""}
          ${p.demo ? `<a href="${p.demo}" target="_blank"><i class="fa-solid fa-external-link"></i> Live Demo</a>` : ""}
        </div>
      </div>
    </div>
  `).join("");
}

// Project Filter Buttons
function initProjectFiltering() {
  const buttons = document.querySelectorAll(".tab-btn");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filterValue = btn.getAttribute("data-filter");
      renderProjectsGrid(filterValue);
    });
  });
}

// Contact Form EmailJS routing to yussefboughanmy@gmail.com
function initContactFormHandling() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formMessage");
  const submitBtn = document.getElementById("submitBtn");
  if (!form) return;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    const data = {
      from_name: document.getElementById("name").value,
      from_email: document.getElementById("email").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value,
    };

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    feedback.style.display = "none";

    try {
      await emailjs.send("service_od1o2ai", "template_zfrcsn8", data);
      feedback.textContent = "Thank you! Your message has been sent successfully.";
      feedback.className = "form-feedback success";
      feedback.style.display = "block";
      form.reset();
    } catch (err) {
      console.error("EmailJS Error:", err);
      feedback.textContent = "Oops! Something went wrong. Please email directly at yussefboughanmy@gmail.com";
      feedback.className = "form-feedback error";
      feedback.style.display = "block";
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
      setTimeout(() => { feedback.style.display = "none"; }, 8000);
    }
  });
}

// PDF Modal Viewer
if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

function initPdfModals() {
  const overlay = document.getElementById("docModalOverlay");
  const titleEl = document.getElementById("docModalTitle");
  const bodyEl = document.getElementById("docModalBody");
  const closeBtn = document.getElementById("docModalClose");
  if (!overlay) return;

  document.querySelectorAll("[data-doc-src]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const path = trigger.getAttribute("data-doc-src");
      const name = trigger.getAttribute("data-doc-title") || "Document";
      openPdfModal(path, name, titleEl, bodyEl, overlay);
    });
  });

  closeBtn.addEventListener("click", () => closePdfModal(overlay, bodyEl));
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closePdfModal(overlay, bodyEl);
  });
}

function openPdfModal(path, name, titleEl, bodyEl, overlay) {
  titleEl.textContent = name;
  bodyEl.innerHTML = `<div class="modal-info-msg"><i class="fas fa-spinner fa-spin"></i> Loading Document...</div>`;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";

  if (!window.pdfjsLib) {
    bodyEl.innerHTML = `<div class="modal-info-msg"><p>Viewer failed. <a href="${path}" target="_blank">Open file directly</a>.</p></div>`;
    return;
  }

  pdfjsLib.getDocument(path).promise
    .then((pdf) => pdf.getPage(1))
    .then((page) => {
      const containerWidth = bodyEl.clientWidth || 700;
      const baseVp = page.getViewport({ scale: 1 });
      const scale = Math.min((containerWidth - 40) / baseVp.width, 2.0);
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      canvas.className = "pdf-render-canvas";
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext("2d");

      bodyEl.innerHTML = "";
      bodyEl.appendChild(canvas);

      return page.render({ canvasContext: ctx, viewport }).promise;
    })
    .catch((err) => {
      console.error("PDF render error:", err);
      bodyEl.innerHTML = `<div class="modal-info-msg"><p>Document not found yet at <code>${path}</code>.<br>Place your exported PDF file in your repo at that path to preview it.</p></div>`;
    });
}

function closePdfModal(overlay, bodyEl) {
  overlay.classList.remove("open");
  document.body.style.overflow = "";
  bodyEl.innerHTML = "";
}

// CV Download Validation
function initCvValidation() {
  document.querySelectorAll("[data-cv-download]").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const href = btn.getAttribute("href");
      try {
        const res = await fetch(href, { method: "HEAD" });
        if (!res.ok) throw new Error("missing");
      } catch (err) {
        e.preventDefault();
        showToast(`CV file not found at ${href}. Add your PDF to that path to enable download.`);
      }
    });
  });
}

function showToast(msg) {
  let t = document.getElementById("editorialToast");
  if (!t) {
    t = document.createElement("div");
    t.id = "editorialToast";
    t.className = "editorial-toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 4000);
}

// Theme Toggle
function initThemeControl() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;

  const saved = localStorage.getItem("editorial_theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeIcon(saved);

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("editorial_theme", next);
    updateThemeIcon(next);
  });
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("themeIcon");
  if (!icon) return;
  icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

// Scroll Reveal Animations
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".section-block").forEach((sec) => observer.observe(sec));
}

// Mobile Nav Menu
function initMobileNav() {
  const toggle = document.querySelector(".mobile-toggle");
  const menu = document.querySelector(".nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => menu.classList.toggle("active"));
  document.querySelectorAll(".nav-menu a").forEach((a) => {
    a.addEventListener("click", () => menu.classList.remove("active"));
  });
}

// Sticky Back to Top
function initBackToTopButton() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.pageYOffset > 300);
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}