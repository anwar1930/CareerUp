<<<<<<< HEAD
/*
  MAIN.JS
  UI interactions: Lucide icons, detail tabs, accordions, 7 top careers (Nigeria & Global),
  dynamic career modal, saved courses, eligibility checker, and countdown timer.
*/

const careerUpTopCareers = [
  {
    id: "ai-ml-engineer",
    title: "AI & Machine Learning Engineer",
    category: "Technology",
    badge: "+35% Growth",
    scope: "Nigeria & Global Top Career",
    summary: "Build predictive models, intelligent automation algorithms, and natural language tools for fintech, healthcare, and global tech.",
    recommendedMajors: "Computer Science, Artificial Intelligence, Software Eng., Math",
    dailyWork: "Clean large consumer and enterprise datasets, train and fine-tune machine learning models, detect fraud in fintech apps, and deploy scalable AI APIs.",
    outlook: "High remote and local demand across Nigerian fintechs (Paystack, Flutterwave, Moniepoint) and global AI labs across North America, Europe, and Africa.",
    topDegrees: ["B.Sc. Computer Science", "B.Sc. Artificial Intelligence", "B.Sc. Software Engineering"],
    searchKeyword: "Computer Science"
  },
  {
    id: "fintech-product-manager",
    title: "Fintech Product Manager",
    category: "Business",
    badge: "+28% Growth",
    scope: "Nigeria & Global Top Career",
    summary: "Lead cross-functional engineering and design teams building digital banking, payment gateways, and modern financial products.",
    recommendedMajors: "Computer Science, Economics, Information Systems, Business Admin",
    dailyWork: "Define product roadmaps, interview merchants and mobile-banking users, prioritize engineering sprints, and track payment conversion and regulatory compliance.",
    outlook: "Lagos and London/US fintech ecosystems actively recruit product managers who blend financial literacy with software execution.",
    topDegrees: ["B.Sc. Information Systems", "B.Sc. Economics", "B.Sc. Business Administration"],
    searchKeyword: "Information Systems"
  },
  {
    id: "cybersecurity-architect",
    title: "Cybersecurity & Cloud Security Architect",
    category: "Technology",
    badge: "+32% Global Growth",
    scope: "Nigeria & Global Top Career",
    summary: "Protect banks, cloud platforms, telecoms, and critical national infrastructure from cyberattacks, ransomware, and data breaches.",
    recommendedMajors: "Cyber Security, Computer Science, Information Technology",
    dailyWork: "Design zero-trust cloud architectures, conduct penetration tests, monitor SOC threat alerts, and enforce CBN, ISO 27001, and GDPR security standards.",
    outlook: "One of the world's largest talent shortages—critical in Nigerian commercial banks, telcos, and remote global security teams.",
    topDegrees: ["B.Sc. Cyber Security", "B.Sc. Computer Science", "B.Sc. Information Technology"],
    searchKeyword: "Cyber Security"
  },
  {
    id: "data-scientist",
    title: "Data Scientist & Analytics Engineer",
    category: "Sciences",
    badge: "+36% Global Growth",
    scope: "Nigeria & Global Top Career",
    summary: "Transform raw operational, financial, and clinical datasets into credit-risk models, forecasts, and executive insights.",
    recommendedMajors: "Data Science, Statistics, Mathematics, Actuarial Science",
    dailyWork: "Build SQL and Python data pipelines, run statistical experiments, design credit-scoring models, and present executive BI dashboards.",
    outlook: "Top-ranked globally across tech, banking, e-commerce, telecoms, and international development organizations.",
    topDegrees: ["B.Sc. Data Science", "B.Sc. Statistics", "B.Sc. Mathematics"],
    searchKeyword: "Data Science"
  },
  {
    id: "renewable-energy-engineer",
    title: "Renewable Energy & Power Systems Engineer",
    category: "Engineering",
    badge: "+26% Global Growth",
    scope: "Nigeria & Global Top Career",
    summary: "Design solar mini-grids, battery storage, smart power distribution, and clean energy systems powering homes and industries.",
    recommendedMajors: "Electrical Engineering, Mechanical Engineering, Physics",
    dailyWork: "Model solar PV and hybrid microgrid capacity, design inverter and transformer protections, and supervise clean-energy plant installations.",
    outlook: "Rapidly expanding across Nigeria's off-grid energy transition and global net-zero clean-tech infrastructure.",
    topDegrees: ["B.Eng. Electrical Engineering", "B.Eng. Mechanical Engineering", "B.Sc. Physics"],
    searchKeyword: "Electrical Engineering"
  },
  {
    id: "medical-telemedicine-doctor",
    title: "Medical Doctor & Digital Health Specialist",
    category: "Healthcare",
    badge: "+22% Demand",
    scope: "Nigeria & Global Top Career",
    summary: "Deliver high-impact clinical patient care, specialist surgery, and modern telemedicine diagnostics locally and internationally.",
    recommendedMajors: "Medicine & Surgery, Nursing Science, Public Health, Pharmacy",
    dailyWork: "Diagnose and treat acute and chronic conditions, coordinate clinical diagnostics, prescribe evidence-based therapies, and manage virtual health consultations.",
    outlook: "Enduring high demand in Nigerian teaching/private hospitals as well as global healthcare systems across the UK, US, Canada, and Middle East.",
    topDegrees: ["MBBS Medicine & Surgery", "B.N.Sc. Nursing Science", "Pharm.D. / B.Pharm. Pharmacy"],
    searchKeyword: "Medicine"
  },
  {
    id: "corporate-tech-lawyer",
    title: "Corporate, Fintech & IP Lawyer",
    category: "Law",
    badge: "+24% Demand",
    scope: "Nigeria & Global Top Career",
    summary: "Structure venture-capital deals, intellectual property protection, cross-border M&A, and regulatory compliance for global businesses.",
    recommendedMajors: "Law (LL.B.), International Relations, Common & Islamic Law",
    dailyWork: "Draft commercial contracts and SaaS agreements, advise startups on CBN/SEC licensing, protect patents/trademarks, and handle corporate arbitration.",
    outlook: "Strong demand across top Nigerian commercial law firms, global tech companies, and AfCFTA cross-border trade.",
    topDegrees: ["LL.B. Law", "LL.B. Common and Islamic Law", "B.Sc. International Relations"],
    searchKeyword: "Law"
  }
];

let activeCareerCategory = "all";

function initializeCareerUpIcons() {
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function switchTab(evt, tabId) {
  const activeButton = evt.currentTarget;
  const currentPage = activeButton.closest(".page") || document;

  currentPage.querySelectorAll(".tab-content").forEach(panel => {
    panel.classList.toggle("active", panel.id === tabId);
  });

  currentPage.querySelectorAll(".tab-btn").forEach(button => {
    button.classList.toggle("active", button === activeButton);
  });
}

function toggleAccordion(element) {
  if (element) element.classList.toggle("active");
}

function renderCareersList() {
  const grid = document.getElementById("career-list-grid");
  const countEl = document.getElementById("careers-showing-count");
  if (!grid) return;

  const query = (document.getElementById("career-search-input")?.value || "").trim().toLowerCase();

  const filtered = careerUpTopCareers.filter(career => {
    if (activeCareerCategory !== "all" && career.category.toLowerCase() !== activeCareerCategory.toLowerCase()) {
      return false;
    }
    if (query) {
      const text = `${career.title} ${career.category} ${career.summary} ${career.recommendedMajors} ${career.scope}`.toLowerCase();
      if (!text.includes(query)) return false;
    }
    return true;
  });

  grid.replaceChildren();

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.style.color = "var(--text-muted)";
    empty.style.gridColumn = "1 / -1";
    empty.textContent = "No careers matched that filter yet. Try selecting another category or clearing the search.";
    grid.appendChild(empty);
  } else {
    filtered.forEach(career => {
      const card = document.createElement("div");
      card.className = "card career-card";

      const top = document.createElement("div");
      const header = document.createElement("div");
      header.style.display = "flex";
      header.style.justifyContent = "space-between";
      header.style.alignItems = "flex-start";
      header.style.gap = "8px";

      const h3 = document.createElement("h3");
      h3.textContent = career.title;

      const badge = document.createElement("span");
      badge.className = "badge badge-success";
      badge.textContent = career.badge;
      header.append(h3, badge);

      const scopeTag = document.createElement("span");
      scopeTag.className = "course-req-tag";
      scopeTag.style.marginTop = "8px";
      scopeTag.textContent = `${career.category} • ${career.scope}`;

      const desc = document.createElement("p");
      desc.style.color = "var(--text-muted)";
      desc.style.fontSize = "14px";
      desc.style.margin = "12px 0";
      desc.textContent = career.summary;

      const majors = document.createElement("div");
      majors.style.marginBottom = "16px";
      majors.style.fontSize = "13px";
      majors.innerHTML = `<strong>Recommended Majors:</strong> ${career.recommendedMajors}`;

      top.append(header, scopeTag, desc, majors);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-primary";
      btn.style.width = "100%";
      btn.textContent = "Explore Career Path";
      btn.addEventListener("click", () => openModal(career.id));

      card.append(top, btn);
      grid.appendChild(card);
    });
  }

  if (countEl) {
    countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${careerUpTopCareers.length}</strong> Top Careers (Nigeria &amp; Global)`;
  }
}

function selectCareerCategory(category, cardEl) {
  if (activeCareerCategory === category) {
    activeCareerCategory = "all";
  } else {
    activeCareerCategory = category;
  }

  document.querySelectorAll(".category-grid .cat-card").forEach(card => {
    card.classList.toggle("active", card === cardEl && activeCareerCategory !== "all");
  });

  renderCareersList();
}

function openModal(careerId = "ai-ml-engineer") {
  const modal = document.getElementById("career-modal");
  if (!modal) return;

  const career = careerUpTopCareers.find(c => c.id === careerId) || careerUpTopCareers[0];

  const badgeEl = document.getElementById("modal-career-badge");
  const titleEl = document.getElementById("modal-career-title");
  const subtitleEl = document.getElementById("modal-career-subtitle");
  const dailyEl = document.getElementById("modal-career-daily");
  const outlookEl = document.getElementById("modal-career-outlook");
  const degreesEl = document.getElementById("modal-career-degrees");
  const searchBtn = document.getElementById("modal-career-search-btn");

  if (badgeEl) badgeEl.textContent = `${career.category} • ${career.scope}`;
  if (titleEl) titleEl.textContent = career.title;
  if (subtitleEl) subtitleEl.textContent = `A Day-in-the-Life & Industry Roadmap (${career.badge})`;
  if (dailyEl) dailyEl.textContent = career.dailyWork;
  if (outlookEl) outlookEl.textContent = career.outlook;

  if (degreesEl) {
    degreesEl.replaceChildren();
    career.topDegrees.forEach(deg => {
      const li = document.createElement("li");
      li.textContent = deg;
      degreesEl.appendChild(li);
    });
  }

  if (searchBtn) {
    searchBtn.onclick = () => {
      closeModal();
      if (typeof resetCourseFilters === "function") resetCourseFilters();
      const searchInput = document.getElementById("course-search-input");
      if (searchInput) searchInput.value = career.searchKeyword;
      switchPage("page-2");
      if (typeof applyCourseFilters === "function") applyCourseFilters();
    };
  }

  modal.classList.add("active");
}

function closeModal() {
  const modal = document.getElementById("career-modal");
  if (modal) modal.classList.remove("active");
}

/* --- Saved Courses (localStorage) --- */
function getSavedCourses() {
  try {
    return JSON.parse(localStorage.getItem("careerup_saved_courses") || "[]");
  } catch {
    return [];
  }
}

function syncSaveButtonState(courseId) {
  const saved = getSavedCourses();
  const isSaved = saved.includes(courseId);
  document.querySelectorAll(".save-course-btn").forEach(btn => {
    btn.classList.toggle("btn-secondary", isSaved);
    btn.classList.toggle("btn-outline", !isSaved);
    btn.innerHTML = isSaved
      ? '<i data-lucide="bookmark-check"></i> Saved'
      : '<i data-lucide="bookmark"></i> Save Course';
  });
  initializeCareerUpIcons();
}

function toggleSaveCurrentCourse() {
  if (!currentActiveCourse || !currentActiveCourse.id) return;
  const saved = getSavedCourses();
  const idx = saved.indexOf(currentActiveCourse.id);
  if (idx >= 0) {
    saved.splice(idx, 1);
  } else {
    saved.push(currentActiveCourse.id);
  }
  try {
    localStorage.setItem("careerup_saved_courses", JSON.stringify(saved));
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
  syncSaveButtonState(currentActiveCourse.id);
}

/* --- Eligibility Checker Modal --- */
function openEligibilityModal() {
  const modal = document.getElementById("eligibility-modal");
  if (!modal || !currentActiveCourse) return;

  const titleEl = document.getElementById("elig-course-name");
  const cutoffEl = document.getElementById("elig-course-cutoff");
  const resultEl = document.getElementById("elig-result-box");

  if (titleEl) titleEl.textContent = currentActiveCourse.name;
  if (cutoffEl) {
    cutoffEl.textContent = currentActiveCourse.cutoff || "Not verified yet (check selected university)";
  }
  if (resultEl) {
    resultEl.style.display = "none";
    resultEl.textContent = "";
  }

  modal.classList.add("active");
}

function closeEligibilityModal() {
  const modal = document.getElementById("eligibility-modal");
  if (modal) modal.classList.remove("active");
}

function evaluateEligibility() {
  if (!currentActiveCourse) return;
  const score = Number(document.getElementById("elig-jamb-score")?.value || 0);
  const olevelOk = document.getElementById("elig-olevel-check")?.checked;
  const resultEl = document.getElementById("elig-result-box");
  if (!resultEl) return;

  const range = typeof parseCutoffRange === "function"
    ? parseCutoffRange(currentActiveCourse.cutoff)
    : { min: 180, max: 220 };

  resultEl.style.display = "block";

  if (!score || score < 100 || score > 400) {
    resultEl.className = "eligibility-result warning";
    resultEl.textContent = "Please enter a valid JAMB UTME score between 100 and 400.";
    return;
  }

  if (!olevelOk) {
    resultEl.className = "eligibility-result warning";
    resultEl.textContent = "5 O'Level credits (including English Language and Mathematics/required subjects) are mandatory for admission.";
    return;
  }

  if (!/\d{3}/.test(String(currentActiveCourse.cutoff || ""))) {
    resultEl.className = "eligibility-result info";
    resultEl.textContent = `Official JAMB cut-off range for ${currentActiveCourse.name} has not been verified in the database yet. Check the Admission Requirements and Universities tabs, and confirm with your chosen institution.`;
    return;
  }

  if (score >= range.max) {
    resultEl.className = "eligibility-result success";
    resultEl.textContent = `Strong Match! Your JAMB score (${score}) meets or exceeds the typical competitive range (${currentActiveCourse.cutoff}) for ${currentActiveCourse.name}.`;
  } else if (score >= range.min) {
    resultEl.className = "eligibility-result info";
    resultEl.textContent = `Moderate Match! Your score (${score}) falls within the general cut-off range (${currentActiveCourse.cutoff}). Target institutions with matching Post-UTME screening thresholds.`;
  } else {
    resultEl.className = "eligibility-result warning";
    resultEl.textContent = `Below Typical Cut-Off (${currentActiveCourse.cutoff}). Consider improving your UTME score or exploring universities with lower departmental thresholds.`;
  }
}

/* --- Info / Auth / CBT Modal --- */
function openInfoModal(title, message) {
  const modal = document.getElementById("info-modal");
  if (!modal) return;
  const titleEl = document.getElementById("info-modal-title");
  const bodyEl = document.getElementById("info-modal-body");
  if (titleEl) titleEl.textContent = title;
  if (bodyEl) bodyEl.textContent = message;
  modal.classList.add("active");
}

function closeInfoModal() {
  const modal = document.getElementById("info-modal");
  if (modal) modal.classList.remove("active");
}

/* --- Dynamic JAMB Countdown Timer --- */
function startJambCountdown() {
  const daysEl = document.getElementById("timer-days");
  const hoursEl = document.getElementById("timer-hours");
  const minsEl = document.getElementById("timer-mins");
  if (!daysEl || !hoursEl || !minsEl) return;

  const targetTime = Date.now() + (18 * 86400 + 6 * 3600 + 42 * 60) * 1000;

  const update = () => {
    const diff = Math.max(0, targetTime - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
  };

  update();
  setInterval(update, 30000);
}

document.addEventListener("DOMContentLoaded", () => {
  initializeCareerUpIcons();
  renderCareersList();
  startJambCountdown();
  if (typeof updateActiveNav === "function") updateActiveNav("page-1");

  const careerSearch = document.getElementById("career-search-input");
  if (careerSearch) {
    careerSearch.addEventListener("input", renderCareersList);
    careerSearch.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        renderCareersList();
      }
    });
  }

  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", event => {
      if (event.target === overlay) {
        overlay.classList.remove("active");
      }
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach(m => m.classList.remove("active"));
    }
  });
});
=======
/*
  MAIN.JS
  UI interactions: Lucide icons, detail tabs, accordions, 7 top careers (Nigeria & Global),
  dynamic career modal, saved courses, eligibility checker, and countdown timer.
*/

const careerUpTopCareers = [
  {
    id: "ai-ml-engineer",
    title: "AI & Machine Learning Engineer",
    category: "Technology",
    badge: "+35% Growth",
    scope: "Nigeria & Global Top Career",
    summary: "Build predictive models, intelligent automation algorithms, and natural language tools for fintech, healthcare, and global tech.",
    recommendedMajors: "Computer Science, Artificial Intelligence, Software Eng., Math",
    dailyWork: "Clean large consumer and enterprise datasets, train and fine-tune machine learning models, detect fraud in fintech apps, and deploy scalable AI APIs.",
    outlook: "High remote and local demand across Nigerian fintechs (Paystack, Flutterwave, Moniepoint) and global AI labs across North America, Europe, and Africa.",
    topDegrees: ["B.Sc. Computer Science", "B.Sc. Artificial Intelligence", "B.Sc. Software Engineering"],
    searchKeyword: "Computer Science"
  },
  {
    id: "fintech-product-manager",
    title: "Fintech Product Manager",
    category: "Business",
    badge: "+28% Growth",
    scope: "Nigeria & Global Top Career",
    summary: "Lead cross-functional engineering and design teams building digital banking, payment gateways, and modern financial products.",
    recommendedMajors: "Computer Science, Economics, Information Systems, Business Admin",
    dailyWork: "Define product roadmaps, interview merchants and mobile-banking users, prioritize engineering sprints, and track payment conversion and regulatory compliance.",
    outlook: "Lagos and London/US fintech ecosystems actively recruit product managers who blend financial literacy with software execution.",
    topDegrees: ["B.Sc. Information Systems", "B.Sc. Economics", "B.Sc. Business Administration"],
    searchKeyword: "Information Systems"
  },
  {
    id: "cybersecurity-architect",
    title: "Cybersecurity & Cloud Security Architect",
    category: "Technology",
    badge: "+32% Global Growth",
    scope: "Nigeria & Global Top Career",
    summary: "Protect banks, cloud platforms, telecoms, and critical national infrastructure from cyberattacks, ransomware, and data breaches.",
    recommendedMajors: "Cyber Security, Computer Science, Information Technology",
    dailyWork: "Design zero-trust cloud architectures, conduct penetration tests, monitor SOC threat alerts, and enforce CBN, ISO 27001, and GDPR security standards.",
    outlook: "One of the world's largest talent shortages—critical in Nigerian commercial banks, telcos, and remote global security teams.",
    topDegrees: ["B.Sc. Cyber Security", "B.Sc. Computer Science", "B.Sc. Information Technology"],
    searchKeyword: "Cyber Security"
  },
  {
    id: "data-scientist",
    title: "Data Scientist & Analytics Engineer",
    category: "Sciences",
    badge: "+36% Global Growth",
    scope: "Nigeria & Global Top Career",
    summary: "Transform raw operational, financial, and clinical datasets into credit-risk models, forecasts, and executive insights.",
    recommendedMajors: "Data Science, Statistics, Mathematics, Actuarial Science",
    dailyWork: "Build SQL and Python data pipelines, run statistical experiments, design credit-scoring models, and present executive BI dashboards.",
    outlook: "Top-ranked globally across tech, banking, e-commerce, telecoms, and international development organizations.",
    topDegrees: ["B.Sc. Data Science", "B.Sc. Statistics", "B.Sc. Mathematics"],
    searchKeyword: "Data Science"
  },
  {
    id: "renewable-energy-engineer",
    title: "Renewable Energy & Power Systems Engineer",
    category: "Engineering",
    badge: "+26% Global Growth",
    scope: "Nigeria & Global Top Career",
    summary: "Design solar mini-grids, battery storage, smart power distribution, and clean energy systems powering homes and industries.",
    recommendedMajors: "Electrical Engineering, Mechanical Engineering, Physics",
    dailyWork: "Model solar PV and hybrid microgrid capacity, design inverter and transformer protections, and supervise clean-energy plant installations.",
    outlook: "Rapidly expanding across Nigeria's off-grid energy transition and global net-zero clean-tech infrastructure.",
    topDegrees: ["B.Eng. Electrical Engineering", "B.Eng. Mechanical Engineering", "B.Sc. Physics"],
    searchKeyword: "Electrical Engineering"
  },
  {
    id: "medical-telemedicine-doctor",
    title: "Medical Doctor & Digital Health Specialist",
    category: "Healthcare",
    badge: "+22% Demand",
    scope: "Nigeria & Global Top Career",
    summary: "Deliver high-impact clinical patient care, specialist surgery, and modern telemedicine diagnostics locally and internationally.",
    recommendedMajors: "Medicine & Surgery, Nursing Science, Public Health, Pharmacy",
    dailyWork: "Diagnose and treat acute and chronic conditions, coordinate clinical diagnostics, prescribe evidence-based therapies, and manage virtual health consultations.",
    outlook: "Enduring high demand in Nigerian teaching/private hospitals as well as global healthcare systems across the UK, US, Canada, and Middle East.",
    topDegrees: ["MBBS Medicine & Surgery", "B.N.Sc. Nursing Science", "Pharm.D. / B.Pharm. Pharmacy"],
    searchKeyword: "Medicine"
  },
  {
    id: "corporate-tech-lawyer",
    title: "Corporate, Fintech & IP Lawyer",
    category: "Law",
    badge: "+24% Demand",
    scope: "Nigeria & Global Top Career",
    summary: "Structure venture-capital deals, intellectual property protection, cross-border M&A, and regulatory compliance for global businesses.",
    recommendedMajors: "Law (LL.B.), International Relations, Common & Islamic Law",
    dailyWork: "Draft commercial contracts and SaaS agreements, advise startups on CBN/SEC licensing, protect patents/trademarks, and handle corporate arbitration.",
    outlook: "Strong demand across top Nigerian commercial law firms, global tech companies, and AfCFTA cross-border trade.",
    topDegrees: ["LL.B. Law", "LL.B. Common and Islamic Law", "B.Sc. International Relations"],
    searchKeyword: "Law"
  }
];

let activeCareerCategory = "all";

function initializeCareerUpIcons() {
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function switchTab(evt, tabId) {
  const activeButton = evt.currentTarget;
  const currentPage = activeButton.closest(".page") || document;

  currentPage.querySelectorAll(".tab-content").forEach(panel => {
    panel.classList.toggle("active", panel.id === tabId);
  });

  currentPage.querySelectorAll(".tab-btn").forEach(button => {
    button.classList.toggle("active", button === activeButton);
  });
}

function toggleAccordion(element) {
  if (element) element.classList.toggle("active");
}

function renderCareersList() {
  const grid = document.getElementById("career-list-grid");
  const countEl = document.getElementById("careers-showing-count");
  if (!grid) return;

  const query = (document.getElementById("career-search-input")?.value || "").trim().toLowerCase();

  const filtered = careerUpTopCareers.filter(career => {
    if (activeCareerCategory !== "all" && career.category.toLowerCase() !== activeCareerCategory.toLowerCase()) {
      return false;
    }
    if (query) {
      const text = `${career.title} ${career.category} ${career.summary} ${career.recommendedMajors} ${career.scope}`.toLowerCase();
      if (!text.includes(query)) return false;
    }
    return true;
  });

  grid.replaceChildren();

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.style.color = "var(--text-muted)";
    empty.style.gridColumn = "1 / -1";
    empty.textContent = "No careers matched that filter yet. Try selecting another category or clearing the search.";
    grid.appendChild(empty);
  } else {
    filtered.forEach(career => {
      const card = document.createElement("div");
      card.className = "card career-card";

      const top = document.createElement("div");
      const header = document.createElement("div");
      header.style.display = "flex";
      header.style.justifyContent = "space-between";
      header.style.alignItems = "flex-start";
      header.style.gap = "8px";

      const h3 = document.createElement("h3");
      h3.textContent = career.title;

      const badge = document.createElement("span");
      badge.className = "badge badge-success";
      badge.textContent = career.badge;
      header.append(h3, badge);

      const scopeTag = document.createElement("span");
      scopeTag.className = "course-req-tag";
      scopeTag.style.marginTop = "8px";
      scopeTag.textContent = `${career.category} • ${career.scope}`;

      const desc = document.createElement("p");
      desc.style.color = "var(--text-muted)";
      desc.style.fontSize = "14px";
      desc.style.margin = "12px 0";
      desc.textContent = career.summary;

      const majors = document.createElement("div");
      majors.style.marginBottom = "16px";
      majors.style.fontSize = "13px";
      majors.innerHTML = `<strong>Recommended Majors:</strong> ${career.recommendedMajors}`;

      top.append(header, scopeTag, desc, majors);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-primary";
      btn.style.width = "100%";
      btn.textContent = "Explore Career Path";
      btn.addEventListener("click", () => openModal(career.id));

      card.append(top, btn);
      grid.appendChild(card);
    });
  }

  if (countEl) {
    countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${careerUpTopCareers.length}</strong> Top Careers (Nigeria &amp; Global)`;
  }
}

function selectCareerCategory(category, cardEl) {
  if (activeCareerCategory === category) {
    activeCareerCategory = "all";
  } else {
    activeCareerCategory = category;
  }

  document.querySelectorAll(".category-grid .cat-card").forEach(card => {
    card.classList.toggle("active", card === cardEl && activeCareerCategory !== "all");
  });

  renderCareersList();
}

function openModal(careerId = "ai-ml-engineer") {
  const modal = document.getElementById("career-modal");
  if (!modal) return;

  const career = careerUpTopCareers.find(c => c.id === careerId) || careerUpTopCareers[0];

  const badgeEl = document.getElementById("modal-career-badge");
  const titleEl = document.getElementById("modal-career-title");
  const subtitleEl = document.getElementById("modal-career-subtitle");
  const dailyEl = document.getElementById("modal-career-daily");
  const outlookEl = document.getElementById("modal-career-outlook");
  const degreesEl = document.getElementById("modal-career-degrees");
  const searchBtn = document.getElementById("modal-career-search-btn");

  if (badgeEl) badgeEl.textContent = `${career.category} • ${career.scope}`;
  if (titleEl) titleEl.textContent = career.title;
  if (subtitleEl) subtitleEl.textContent = `A Day-in-the-Life & Industry Roadmap (${career.badge})`;
  if (dailyEl) dailyEl.textContent = career.dailyWork;
  if (outlookEl) outlookEl.textContent = career.outlook;

  if (degreesEl) {
    degreesEl.replaceChildren();
    career.topDegrees.forEach(deg => {
      const li = document.createElement("li");
      li.textContent = deg;
      degreesEl.appendChild(li);
    });
  }

  if (searchBtn) {
    searchBtn.onclick = () => {
      closeModal();
      if (typeof resetCourseFilters === "function") resetCourseFilters();
      const searchInput = document.getElementById("course-search-input");
      if (searchInput) searchInput.value = career.searchKeyword;
      switchPage("page-2");
      if (typeof applyCourseFilters === "function") applyCourseFilters();
    };
  }

  modal.classList.add("active");
}

function closeModal() {
  const modal = document.getElementById("career-modal");
  if (modal) modal.classList.remove("active");
}

/* --- Saved Courses (localStorage) --- */
function getSavedCourses() {
  try {
    return JSON.parse(localStorage.getItem("careerup_saved_courses") || "[]");
  } catch {
    return [];
  }
}

function syncSaveButtonState(courseId) {
  const saved = getSavedCourses();
  const isSaved = saved.includes(courseId);
  document.querySelectorAll(".save-course-btn").forEach(btn => {
    btn.classList.toggle("btn-secondary", isSaved);
    btn.classList.toggle("btn-outline", !isSaved);
    btn.innerHTML = isSaved
      ? '<i data-lucide="bookmark-check"></i> Saved'
      : '<i data-lucide="bookmark"></i> Save Course';
  });
  initializeCareerUpIcons();
}

function toggleSaveCurrentCourse() {
  if (!currentActiveCourse || !currentActiveCourse.id) return;
  const saved = getSavedCourses();
  const idx = saved.indexOf(currentActiveCourse.id);
  if (idx >= 0) {
    saved.splice(idx, 1);
  } else {
    saved.push(currentActiveCourse.id);
  }
  try {
    localStorage.setItem("careerup_saved_courses", JSON.stringify(saved));
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
  syncSaveButtonState(currentActiveCourse.id);
}

/* --- Eligibility Checker Modal --- */
function openEligibilityModal() {
  const modal = document.getElementById("eligibility-modal");
  if (!modal || !currentActiveCourse) return;

  const titleEl = document.getElementById("elig-course-name");
  const cutoffEl = document.getElementById("elig-course-cutoff");
  const resultEl = document.getElementById("elig-result-box");

  if (titleEl) titleEl.textContent = currentActiveCourse.name;
  if (cutoffEl) cutoffEl.textContent = currentActiveCourse.cutoff || "180 - 220 (JAMB)";
  if (resultEl) {
    resultEl.style.display = "none";
    resultEl.textContent = "";
  }

  modal.classList.add("active");
}

function closeEligibilityModal() {
  const modal = document.getElementById("eligibility-modal");
  if (modal) modal.classList.remove("active");
}

function evaluateEligibility() {
  if (!currentActiveCourse) return;
  const score = Number(document.getElementById("elig-jamb-score")?.value || 0);
  const olevelOk = document.getElementById("elig-olevel-check")?.checked;
  const resultEl = document.getElementById("elig-result-box");
  if (!resultEl) return;

  const range = typeof parseCutoffRange === "function"
    ? parseCutoffRange(currentActiveCourse.cutoff)
    : { min: 180, max: 220 };

  resultEl.style.display = "block";

  if (!score || score < 100 || score > 400) {
    resultEl.className = "eligibility-result warning";
    resultEl.textContent = "Please enter a valid JAMB UTME score between 100 and 400.";
    return;
  }

  if (!olevelOk) {
    resultEl.className = "eligibility-result warning";
    resultEl.textContent = "5 O'Level credits (including English Language and Mathematics/required subjects) are mandatory for admission.";
    return;
  }

  if (score >= range.max) {
    resultEl.className = "eligibility-result success";
    resultEl.textContent = `Strong Match! Your JAMB score (${score}) meets or exceeds the typical competitive range (${currentActiveCourse.cutoff}) for ${currentActiveCourse.name}.`;
  } else if (score >= range.min) {
    resultEl.className = "eligibility-result info";
    resultEl.textContent = `Moderate Match! Your score (${score}) falls within the general cut-off range (${currentActiveCourse.cutoff}). Target institutions with matching Post-UTME screening thresholds.`;
  } else {
    resultEl.className = "eligibility-result warning";
    resultEl.textContent = `Below Typical Cut-Off (${currentActiveCourse.cutoff}). Consider improving your UTME score or exploring universities with lower departmental thresholds.`;
  }
}

/* --- Info / Auth / CBT Modal --- */
function openInfoModal(title, message) {
  const modal = document.getElementById("info-modal");
  if (!modal) return;
  const titleEl = document.getElementById("info-modal-title");
  const bodyEl = document.getElementById("info-modal-body");
  if (titleEl) titleEl.textContent = title;
  if (bodyEl) bodyEl.textContent = message;
  modal.classList.add("active");
}

function closeInfoModal() {
  const modal = document.getElementById("info-modal");
  if (modal) modal.classList.remove("active");
}

/* --- Dynamic JAMB Countdown Timer --- */
function startJambCountdown() {
  const daysEl = document.getElementById("timer-days");
  const hoursEl = document.getElementById("timer-hours");
  const minsEl = document.getElementById("timer-mins");
  if (!daysEl || !hoursEl || !minsEl) return;

  const targetTime = Date.now() + (18 * 86400 + 6 * 3600 + 42 * 60) * 1000;

  const update = () => {
    const diff = Math.max(0, targetTime - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
  };

  update();
  setInterval(update, 30000);
}

document.addEventListener("DOMContentLoaded", () => {
  initializeCareerUpIcons();
  renderCareersList();
  startJambCountdown();
  if (typeof updateActiveNav === "function") updateActiveNav("page-1");

  const careerSearch = document.getElementById("career-search-input");
  if (careerSearch) {
    careerSearch.addEventListener("input", renderCareersList);
    careerSearch.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        renderCareersList();
      }
    });
  }

  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", event => {
      if (event.target === overlay) {
        overlay.classList.remove("active");
      }
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach(m => m.classList.remove("active"));
    }
  });
});
>>>>>>> fb8c961e508b404f0fd7275d5de6d61c75e09b0c
