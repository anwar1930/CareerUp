<<<<<<< HEAD
/*
  NAVIGATION.JS
  Handles page navigation, active nav state, and populates the reusable course-detail template
  dynamically from the CareerUp Django REST API.
*/

window.CAREERUP_API = window.CAREERUP_API || "http://127.0.0.1:8000/api";

let currentActiveCourse = null;
let activeCourseRequestId = 0;

function updateActiveNav(pageId) {
  const pageNavMap = {
    "page-1": "nav-courses",
    "page-2": "nav-course-list",
    "course-detail-page": "nav-course-list",
    "Software Engineering": "nav-course-list",
    "page-3": "nav-universities",
    "university-courses-page": "nav-universities",
    "page-4": "nav-admission",
    "page-5": "nav-career"
  };

  const activeNavId = pageNavMap[pageId];
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.classList.toggle("active", Boolean(activeNavId && link.id === activeNavId));
  });
}

function switchPage(pageId) {
  const targetPage = document.getElementById(pageId);

  if (!targetPage) {
    console.error("CareerUp page not found:", pageId);
    return;
  }

  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page === targetPage);
  });

  updateActiveNav(pageId);

  if (pageId === "Software Engineering") {
    currentActiveCourse = {
      id: "software-engineering",
      name: "Software Engineering",
      cutoff: "200 - 240 (JAMB)",
      jamb: [
        "Use of English (Compulsory)",
        "Mathematics",
        "Physics",
        "Chemistry or Computer Studies"
      ],
      olevel: [
        "English Language",
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology or Economics/Further Math"
      ]
    };
    if (typeof syncSaveButtonState === "function") {
      syncSaveButtonState(currentActiveCourse.id);
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setCourseText(root, id, value, fallback = "Not specified") {
  const element = root.querySelector(`#${id}`);
  if (element) {
    element.textContent = value == null || String(value).trim() === "" ? fallback : String(value);
  }
}

function formatBadgeText(value, suffix) {
  const text = String(value || "").trim();
  if (!text) return "Not specified";
  if (suffix && new RegExp(suffix, "i").test(text)) return text;
  return suffix ? `${text} ${suffix}` : text;
}

function isSafeHttpUrl(url) {
  try {
    const parsed = new URL(String(url || ""));
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function resetDetailTabs(root) {
  root.querySelectorAll(".tab-btn").forEach((button, index) => {
    button.classList.toggle("active", index === 0);
  });
  root.querySelectorAll(".tab-content").forEach((panel, index) => {
    panel.classList.toggle("active", index === 0);
  });
}

function clearDynamicDetailExtras(root) {
  root.querySelectorAll("[data-dynamic-extra='true']").forEach(el => el.remove());
}

function renderEmptyListItem(list, message) {
  const li = document.createElement("li");
  li.style.listStyle = "none";
  li.style.marginLeft = "-20px";
  li.style.fontWeight = "400";
  li.style.color = "var(--text-muted)";
  li.textContent = message;
  list.appendChild(li);
}

function renderCourseList(root, id, items, emptyMessage = "Not specified yet.") {
  const list = root.querySelector(`#${id}`);
  if (!list) return;

  list.replaceChildren();
  const validItems = Array.isArray(items) ? items.filter(item => item != null && String(item).trim() !== "") : [];
  if (!validItems.length) {
    renderEmptyListItem(list, emptyMessage);
    return;
  }

  validItems.forEach(item => {
    const li = document.createElement("li");
    li.textContent = String(item);
    list.appendChild(li);
  });
}

function appendRequirementSourceMeta(cardEl, req) {
  if (!cardEl || !req) return;

  const meta = document.createElement("div");
  meta.setAttribute("data-dynamic-extra", "true");
  meta.style.marginTop = "12px";
  meta.style.paddingTop = "10px";
  meta.style.borderTop = "1px solid var(--border)";
  meta.style.fontSize = "13px";
  meta.style.color = "var(--text-muted)";
  meta.style.lineHeight = "1.6";

  const uniName = req.university_details?.name || "Institution";
  const sessionText = req.admission_session ? ` • ${req.admission_session} session` : "";
  const header = document.createElement("div");
  header.innerHTML = `<strong>${escapeHtmlSafe(uniName)}</strong>${escapeHtmlSafe(sessionText)}`;
  meta.appendChild(header);

  if (req.minimum_olevel_credits) {
    const credits = document.createElement("div");
    credits.textContent = `Minimum O'Level Credits: ${req.minimum_olevel_credits}`;
    meta.appendChild(credits);
  }

  if (req.additional_requirements && String(req.additional_requirements).trim() !== "") {
    const addl = document.createElement("div");
    addl.textContent = `Additional info: ${req.additional_requirements}`;
    meta.appendChild(addl);
  }

  if (req.source_name || req.source_url) {
    const sourceLine = document.createElement("div");
    const label = document.createTextNode("Source: ");
    sourceLine.appendChild(label);

    if (req.source_url && isSafeHttpUrl(req.source_url)) {
      const link = document.createElement("a");
      link.href = req.source_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.style.color = "var(--primary)";
      link.style.textDecoration = "underline";
      link.textContent = req.source_name || req.source_url;
      sourceLine.appendChild(link);
    } else {
      sourceLine.appendChild(document.createTextNode(req.source_name || "Official source"));
    }

    if (req.verification_status === "Verified") {
      const badge = document.createElement("span");
      badge.className = "badge badge-success";
      badge.style.marginLeft = "8px";
      badge.textContent = "Verified";
      sourceLine.appendChild(badge);
    }
    meta.appendChild(sourceLine);
  }

  cardEl.appendChild(meta);
}

function escapeHtmlSafe(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderGroupedSubjects(listEl, cardEl, requirements, fieldKey, emptyMessage) {
  if (!listEl) return;
  listEl.replaceChildren();

  const reqsWithSubjects = (Array.isArray(requirements) ? requirements : []).filter(
    req => Array.isArray(req[fieldKey]) && req[fieldKey].length > 0
  );

  if (!reqsWithSubjects.length) {
    renderEmptyListItem(listEl, emptyMessage);
    return;
  }

  if (reqsWithSubjects.length === 1) {
    const single = reqsWithSubjects[0];
    single[fieldKey].forEach(subject => {
      const li = document.createElement("li");
      li.textContent = String(subject);
      listEl.appendChild(li);
    });
    appendRequirementSourceMeta(cardEl, single);
    return;
  }

  reqsWithSubjects.forEach((req, idx) => {
    const groupHeader = document.createElement("li");
    groupHeader.style.listStyle = "none";
    groupHeader.style.marginLeft = "-20px";
    groupHeader.style.marginTop = idx === 0 ? "0" : "14px";
    groupHeader.style.color = "var(--primary)";
    groupHeader.style.fontWeight = "700";
    const uniName = req.university_details?.name || `University #${req.university}`;
    groupHeader.textContent = req.admission_session
      ? `${uniName} (${req.admission_session})`
      : uniName;
    listEl.appendChild(groupHeader);

    req[fieldKey].forEach(subject => {
      const li = document.createElement("li");
      li.textContent = String(subject);
      listEl.appendChild(li);
    });
  });

  reqsWithSubjects.forEach(req => appendRequirementSourceMeta(cardEl, req));
}

function renderCourseCareers(root, course) {
  const container = root.querySelector("#dynamic-course-careers");
  if (!container) return;

  container.replaceChildren();

  const careers = Array.isArray(course.careers) ? course.careers : [];
  if (!careers.length) {
    const empty = document.createElement("p");
    empty.style.color = "var(--text-muted)";
    empty.style.gridColumn = "1 / -1";
    empty.textContent = "Career opportunities for this course have not been added yet.";
    container.appendChild(empty);
    return;
  }

  careers.forEach(item => {
    const title = Array.isArray(item) ? item[0] : (item.title || item.name || item);
    const description = Array.isArray(item) ? item[1] : (item.description || "");

    const card = document.createElement("div");
    card.className = "card";
    card.style.padding = "20px";

    const heading = document.createElement("h4");
    heading.textContent = String(title);

    const paragraph = document.createElement("p");
    paragraph.style.color = "var(--text-muted)";
    paragraph.style.fontSize = "13px";
    paragraph.style.margin = "6px 0 12px 0";
    paragraph.textContent = String(description);

    card.append(heading, paragraph);
    container.appendChild(card);
  });
}

function formatUniversityLocation(university) {
  const location = String(university.location || "").trim();
  const state = String(university.state || "").trim();
  if (location && state) {
    if (state.toLowerCase().includes(location.toLowerCase())) return state;
    if (location.toLowerCase().includes(state.toLowerCase())) return location;
    return `${location}, ${state}`;
  }
  return state || location || "Not specified";
}

function renderCourseUniversities(root, course, requirements = null) {
  const tbody = root.querySelector("#dynamic-course-universities");
  if (!tbody) return;

  tbody.replaceChildren();

  // Backend mode: build table from real active universities and verified admission requirements.
  if (Array.isArray(requirements)) {
    const reqByUniId = new Map();
    requirements.forEach(req => {
      const uniId = req.university_details?.id ?? req.university;
      if (uniId != null && !reqByUniId.has(uniId)) {
        reqByUniId.set(uniId, req);
      }
    });

    const unisById = new Map();
    (Array.isArray(course.universities) ? course.universities : []).forEach(uni => {
      if (uni && uni.id != null) unisById.set(uni.id, uni);
    });
    requirements.forEach(req => {
      const uni = req.university_details;
      if (uni && uni.id != null && !unisById.has(uni.id)) {
        unisById.set(uni.id, uni);
      }
    });

    const unis = Array.from(unisById.values()).sort((a, b) =>
      String(a.name || "").localeCompare(String(b.name || ""))
    );

    if (!unis.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 4;
      cell.style.color = "var(--text-muted)";
      cell.textContent = "No active universities have been linked to this course yet.";
      row.appendChild(cell);
      tbody.appendChild(row);
      return;
    }

    unis.forEach(uni => {
      const req = reqByUniId.get(uni.id);
      const row = document.createElement("tr");

      // Column 1: University Name (+ ownership)
      const nameCell = document.createElement("td");
      const strong = document.createElement("strong");
      strong.textContent = uni.name || "Not specified";
      nameCell.appendChild(strong);
      if (uni.ownership) {
        const sub = document.createElement("div");
        sub.style.fontSize = "12px";
        sub.style.color = "var(--text-muted)";
        sub.textContent = `${uni.ownership} University`;
        nameCell.appendChild(sub);
      }

      // Column 2: Location
      const locCell = document.createElement("td");
      locCell.textContent = formatUniversityLocation(uni);

      // Column 3: Cut-off / Additional Requirements from verified record (never invented)
      const cutoffCell = document.createElement("td");
      if (req && req.additional_requirements && String(req.additional_requirements).trim() !== "") {
        cutoffCell.textContent = String(req.additional_requirements);
      } else if (req) {
        cutoffCell.textContent = "Check institution portal";
      } else {
        cutoffCell.textContent = "Not verified yet";
      }

      // Column 4: Verification status badge
      const statusCell = document.createElement("td");
      const badge = document.createElement("span");
      if (req) {
        badge.className = "badge badge-success";
        badge.textContent = req.admission_session ? `Verified (${req.admission_session})` : "Verified";
      } else {
        badge.className = "badge badge-info";
        badge.textContent = "Pending Requirements";
      }
      statusCell.appendChild(badge);

      row.append(nameCell, locCell, cutoffCell, statusCell);
      tbody.appendChild(row);
    });
    return;
  }

  // Legacy static fallback mode (only for courses not yet added to Django).
  const legacyUnis = Array.isArray(course.universities) ? course.universities : [];
  if (!legacyUnis.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 4;
    cell.style.color = "var(--text-muted)";
    cell.textContent = "No university data available for this course yet.";
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }

  legacyUnis.forEach(item => {
    let university = {};
    if (typeof item === "string") {
      const parts = item.split(" — ");
      university = {
        name: parts[0],
        location: parts[1] || "Not specified",
        cutoff: "Check institution",
        competition: "Varies by institution",
        badge: "badge-info"
      };
    } else {
      university = item || {};
    }

    const row = document.createElement("tr");
    const values = [
      university.name || "Not specified",
      university.location || "Not specified",
      university.cutoff || "Check institution",
      university.competition || "Varies by institution"
    ];

    values.forEach((value, index) => {
      const cell = document.createElement("td");
      if (index === 0) {
        const strong = document.createElement("strong");
        strong.textContent = String(value);
        cell.appendChild(strong);
      } else if (index === 3) {
        const badge = document.createElement("span");
        badge.className = `badge ${university.badge || "badge-info"}`;
        badge.textContent = String(value);
        cell.appendChild(badge);
      } else {
        cell.textContent = String(value);
      }
      row.appendChild(cell);
    });

    tbody.appendChild(row);
  });
}

function renderCourseDetailLoading(root) {
  clearDynamicDetailExtras(root);
  resetDetailTabs(root);

  setCourseText(root, "dynamic-course-title", "Loading course details...");
  setCourseText(root, "dynamic-course-count", "Fetching from CareerUp API...");
  setCourseText(root, "dynamic-course-faculty", "Loading...");
  setCourseText(root, "dynamic-course-competition", "Loading...");
  setCourseText(root, "dynamic-course-duration", "Loading...");
  setCourseText(root, "dynamic-course-degree", "Loading...");
  setCourseText(root, "dynamic-course-cutoff", "Loading...");
  setCourseText(root, "dynamic-course-demand", "Loading...");
  setCourseText(root, "dynamic-course-overview", "Loading course information from the server. Please wait...");
  setCourseText(root, "dynamic-course-career-heading", "Career Options & Opportunities");

  renderCourseList(root, "dynamic-course-learn", [], "Loading...");
  renderCourseList(root, "dynamic-course-jamb", [], "Loading...");
  renderCourseList(root, "dynamic-course-olevel", [], "Loading...");

  const careers = root.querySelector("#dynamic-course-careers");
  if (careers) {
    careers.replaceChildren();
    const p = document.createElement("p");
    p.style.color = "var(--text-muted)";
    p.textContent = "Loading...";
    careers.appendChild(p);
  }

  const tbody = root.querySelector("#dynamic-course-universities");
  if (tbody) {
    tbody.replaceChildren();
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 4;
    cell.style.color = "var(--text-muted)";
    cell.textContent = "Loading universities...";
    row.appendChild(cell);
    tbody.appendChild(row);
  }
}

function renderCourseDetailError(root, courseId, titleText, messageText, showRetry = true) {
  clearDynamicDetailExtras(root);
  resetDetailTabs(root);
  currentActiveCourse = null;

  setCourseText(root, "dynamic-course-title", titleText);
  setCourseText(root, "dynamic-course-count", "Unavailable");
  setCourseText(root, "dynamic-course-faculty", "—");
  setCourseText(root, "dynamic-course-competition", "—");
  setCourseText(root, "dynamic-course-duration", "—");
  setCourseText(root, "dynamic-course-degree", "Not available");
  setCourseText(root, "dynamic-course-cutoff", "Not available");
  setCourseText(root, "dynamic-course-demand", "Not available");
  setCourseText(root, "dynamic-course-overview", messageText);
  setCourseText(root, "dynamic-course-career-heading", "Career Options & Opportunities");

  const overviewEl = root.querySelector("#dynamic-course-overview");
  if (overviewEl && overviewEl.parentElement) {
    const actions = document.createElement("div");
    actions.setAttribute("data-dynamic-extra", "true");
    actions.style.display = "flex";
    actions.style.gap = "12px";
    actions.style.flexWrap = "wrap";
    actions.style.marginBottom = "24px";

    if (showRetry) {
      const retryBtn = document.createElement("button");
      retryBtn.type = "button";
      retryBtn.className = "btn btn-primary";
      retryBtn.textContent = "Retry";
      retryBtn.addEventListener("click", () => careerUpOpenCourse(courseId));
      actions.appendChild(retryBtn);
    }

    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "btn btn-outline";
    backBtn.textContent = "Back to Courses";
    backBtn.addEventListener("click", () => switchPage("page-2"));
    actions.appendChild(backBtn);

    overviewEl.insertAdjacentElement("afterend", actions);
  }

  renderCourseList(root, "dynamic-course-learn", [], "Unable to load course details.");
  renderCourseList(root, "dynamic-course-jamb", [], "Unable to load JAMB requirements.");
  renderCourseList(root, "dynamic-course-olevel", [], "Unable to load O'Level requirements.");

  const careers = root.querySelector("#dynamic-course-careers");
  if (careers) careers.replaceChildren();

  const tbody = root.querySelector("#dynamic-course-universities");
  if (tbody) {
    tbody.replaceChildren();
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 4;
    cell.style.color = "var(--text-muted)";
    cell.textContent = messageText;
    row.appendChild(cell);
    tbody.appendChild(row);
  }

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function displayCourseDetails(course, requirements = null) {
  const root = document.getElementById("course-detail-page");
  if (!root || !course) return;

  clearDynamicDetailExtras(root);

  const isBackendCourse = Array.isArray(requirements);
  const unisCount = isBackendCourse
    ? new Set([
        ...(Array.isArray(course.universities) ? course.universities.map(u => u.id) : []),
        ...requirements.map(r => r.university_details?.id ?? r.university)
      ]).size
    : 0;

  const countLabel = isBackendCourse
    ? (unisCount > 0
        ? `${unisCount} ${unisCount === 1 ? "active Nigerian University" : "active Nigerian Universities"}`
        : "University list coming soon")
    : (course.universityCount || "See institution list below");

  const jambListEl = root.querySelector("#dynamic-course-jamb");
  const jambCardEl = jambListEl ? jambListEl.closest(".card") : null;
  const olevelListEl = root.querySelector("#dynamic-course-olevel");
  const olevelCardEl = olevelListEl ? olevelListEl.closest(".card") : null;

  const combinedJamb = isBackendCourse
    ? requirements.flatMap(r => (Array.isArray(r.jamb_subjects) ? r.jamb_subjects : []))
    : (Array.isArray(course.jamb) ? course.jamb : []);
  const combinedOlevel = isBackendCourse
    ? requirements.flatMap(r => (Array.isArray(r.olevel_subjects) ? r.olevel_subjects : []))
    : (Array.isArray(course.olevel) ? course.olevel : []);

  currentActiveCourse = {
    ...course,
    id: course.slug || course.id,
    cutoff: isBackendCourse ? (course.cutoff || "") : (course.cutoff || ""),
    jamb: combinedJamb,
    olevel: combinedOlevel
  };

  setCourseText(root, "dynamic-course-title", course.name);
  setCourseText(root, "dynamic-course-count", countLabel);
  setCourseText(root, "dynamic-course-faculty", course.faculty);
  setCourseText(root, "dynamic-course-competition", formatBadgeText(course.competition, "Competition"));
  setCourseText(root, "dynamic-course-duration", formatBadgeText(course.duration, "Duration"));
  setCourseText(root, "dynamic-course-degree", course.degree);
  setCourseText(
    root,
    "dynamic-course-cutoff",
    course.cutoff || (isBackendCourse && requirements.length
      ? "Varies by university (see Admission Requirements)"
      : "Not specified yet")
  );
  setCourseText(root, "dynamic-course-demand", course.demand);
  setCourseText(root, "dynamic-course-overview", course.overview, "Course overview is not available yet.");
  setCourseText(root, "dynamic-course-career-heading", `Top Career Pathways for ${course.name} Graduates`);

  renderCourseList(
    root,
    "dynamic-course-learn",
    course.learn,
    "Detailed curriculum topics have not been added for this course yet."
  );

  if (isBackendCourse) {
    renderGroupedSubjects(
      jambListEl,
      jambCardEl,
      requirements,
      "jamb_subjects",
      "No verified JAMB subject combination has been published for this course yet."
    );
    renderGroupedSubjects(
      olevelListEl,
      olevelCardEl,
      requirements,
      "olevel_subjects",
      "No verified O'Level requirements have been published for this course yet."
    );
  } else {
    renderCourseList(
      root,
      "dynamic-course-jamb",
      course.jamb,
      "JAMB subject combination not specified."
    );
    renderCourseList(
      root,
      "dynamic-course-olevel",
      course.olevel,
      "O'Level requirements not specified."
    );
  }

  renderCourseCareers(root, course);
  renderCourseUniversities(root, course, requirements);

  resetDetailTabs(root);

  if (typeof syncSaveButtonState === "function") {
    syncSaveButtonState(currentActiveCourse.id);
  }

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

async function fetchAllApiItems(url, maxPages = 50) {
  const items = [];
  let nextUrl = url;
  let pagesFetched = 0;

  while (nextUrl && pagesFetched < maxPages) {
    const response = await fetch(nextUrl);
    if (!response.ok) {
      const error = new Error(`API error: ${response.status}`);
      error.status = response.status;
      throw error;
    }

    const data = await response.json();
    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data.results)) {
      items.push(...data.results);
      nextUrl = data.next || null;
    } else {
      return [];
    }
    pagesFetched += 1;
  }

  return items;
}

async function careerUpOpenCourse(courseId) {
  // Software Engineering keeps its dedicated static HTML detail page.
  if (courseId === "software-engineering") {
    switchPage("Software Engineering");
    return;
  }

  const root = document.getElementById("course-detail-page");
  if (!root) {
    console.error("Course detail page container not found.");
    return;
  }

  const requestId = ++activeCourseRequestId;
  renderCourseDetailLoading(root);
  switchPage("course-detail-page");

  try {
    const courseUrl = `${window.CAREERUP_API}/courses/${encodeURIComponent(courseId)}/`;
    const reqsUrl = `${window.CAREERUP_API}/requirements/?course=${encodeURIComponent(courseId)}`;

    const courseResponse = await fetch(courseUrl);

    if (requestId !== activeCourseRequestId) return;

    if (courseResponse.status === 404) {
      // Preserve legacy static course data ONLY for courses not yet migrated to Django.
      const legacyCourse = typeof careerUpCourseDetails !== "undefined"
        ? careerUpCourseDetails.find(item => item.id === courseId)
        : null;

      if (legacyCourse) {
        displayCourseDetails(legacyCourse, null);
        return;
      }

      renderCourseDetailError(
        root,
        courseId,
        "Course Not Found",
        "We could not find this course in the CareerUp database. It may not be published yet.",
        false
      );
      return;
    }

    if (!courseResponse.ok) {
      throw new Error(`Course API returned HTTP ${courseResponse.status}`);
    }

    const courseData = await courseResponse.json();
    let requirementsData = [];
    let requirementsError = null;

    try {
      requirementsData = await fetchAllApiItems(reqsUrl);
    } catch (reqErr) {
      console.error("Failed to fetch admission requirements:", reqErr);
      requirementsError = reqErr;
    }

    if (requestId !== activeCourseRequestId) return;

    displayCourseDetails(courseData, requirementsData);

    if (requirementsError) {
      const jambListEl = root.querySelector("#dynamic-course-jamb");
      const olevelListEl = root.querySelector("#dynamic-course-olevel");
      if (jambListEl) {
        jambListEl.replaceChildren();
        renderEmptyListItem(jambListEl, "Could not load admission requirements from the server right now.");
      }
      if (olevelListEl) {
        olevelListEl.replaceChildren();
        renderEmptyListItem(olevelListEl, "Could not load admission requirements from the server right now.");
      }
    }
  } catch (error) {
    if (requestId !== activeCourseRequestId) return;
    console.error("Failed to load course details from CareerUp API:", error);
    renderCourseDetailError(
      root,
      courseId,
      "Unable to Load Course Details",
      "Could not connect to the CareerUp backend server. Please verify that the Django server is running and try again.",
      true
    );
  }
}
=======
/*
  NAVIGATION.JS
  Handles page navigation, active nav state, and populates the reusable course-detail template.
*/

let currentActiveCourse = null;

function updateActiveNav(pageId) {
  const pageNavMap = {
    "page-1": "nav-courses",
    "page-2": "nav-course-list",
    "course-detail-page": "nav-course-list",
    "Software Engineering": "nav-course-list",
    "page-3": "nav-universities",
    "university-courses-page": "nav-universities",
    "page-4": "nav-admission",
    "page-5": "nav-career"
  };

  const activeNavId = pageNavMap[pageId];
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.classList.toggle("active", Boolean(activeNavId && link.id === activeNavId));
  });
}

function switchPage(pageId) {
  const targetPage = document.getElementById(pageId);

  if (!targetPage) {
    console.error("CareerUp page not found:", pageId);
    return;
  }

  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page === targetPage);
  });

  updateActiveNav(pageId);

  if (pageId === "Software Engineering") {
    currentActiveCourse = {
      id: "software-engineering",
      name: "Software Engineering",
      cutoff: "200 - 240 (JAMB)",
      jamb: [
        "Use of English (Compulsory)",
        "Mathematics",
        "Physics",
        "Chemistry or Computer Studies"
      ],
      olevel: [
        "English Language",
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology or Economics/Further Math"
      ]
    };
    if (typeof syncSaveButtonState === "function") {
      syncSaveButtonState(currentActiveCourse.id);
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setCourseText(root, id, value) {
  const element = root.querySelector(`#${id}`);
  if (element) element.textContent = value == null || value === "" ? "Not specified" : String(value);
}

function renderCourseList(root, id, items) {
  const list = root.querySelector(`#${id}`);
  if (!list) return;

  list.replaceChildren();
  (Array.isArray(items) ? items : []).forEach(item => {
    const li = document.createElement("li");
    li.textContent = String(item);
    list.appendChild(li);
  });
}

function renderCourseCareers(root, course) {
  const container = root.querySelector("#dynamic-course-careers");
  if (!container) return;

  container.replaceChildren();

  (Array.isArray(course.careers) ? course.careers : []).forEach(item => {
    const title = Array.isArray(item) ? item[0] : (item.title || item.name || item);
    const description = Array.isArray(item) ? item[1] : (item.description || "");

    const card = document.createElement("div");
    card.className = "card";
    card.style.padding = "20px";

    const heading = document.createElement("h4");
    heading.textContent = String(title);

    const paragraph = document.createElement("p");
    paragraph.style.color = "var(--text-muted)";
    paragraph.style.fontSize = "13px";
    paragraph.style.margin = "6px 0 12px 0";
    paragraph.textContent = String(description);

    card.append(heading, paragraph);
    container.appendChild(card);
  });
}

function renderCourseUniversities(root, course) {
  const tbody = root.querySelector("#dynamic-course-universities");
  if (!tbody) return;

  tbody.replaceChildren();

  (Array.isArray(course.universities) ? course.universities : []).forEach(item => {
    let university = {};
    if (typeof item === "string") {
      const parts = item.split(" — ");
      university = {
        name: parts[0],
        location: parts[1] || "Not specified",
        cutoff: "Check institution",
        competition: "Varies by institution",
        badge: "badge-info"
      };
    } else {
      university = item || {};
    }

    const row = document.createElement("tr");
    const values = [
      university.name || "Not specified",
      university.location || "Not specified",
      university.cutoff || "Check institution",
      university.competition || "Varies by institution"
    ];

    values.forEach((value, index) => {
      const cell = document.createElement("td");
      if (index === 0) {
        const strong = document.createElement("strong");
        strong.textContent = String(value);
        cell.appendChild(strong);
      } else if (index === 3) {
        const badge = document.createElement("span");
        badge.className = `badge ${university.badge || "badge-info"}`;
        badge.textContent = String(value);
        cell.appendChild(badge);
      } else {
        cell.textContent = String(value);
      }
      row.appendChild(cell);
    });

    tbody.appendChild(row);
  });
}

function displayCourseDetails(course) {
  const root = document.getElementById("course-detail-page");
  if (!root || !course) return;

  currentActiveCourse = course;

  setCourseText(root, "dynamic-course-title", course.name);
  setCourseText(root, "dynamic-course-count", course.universityCount || "See institution list below");
  setCourseText(root, "dynamic-course-faculty", course.faculty);
  setCourseText(root, "dynamic-course-competition", course.competition);
  setCourseText(root, "dynamic-course-duration", course.duration);
  setCourseText(root, "dynamic-course-degree", course.degree);
  setCourseText(root, "dynamic-course-cutoff", course.cutoff || "Check the selected institution");
  setCourseText(root, "dynamic-course-demand", course.demand);
  setCourseText(root, "dynamic-course-overview", course.overview);
  setCourseText(root, "dynamic-course-career-heading", `Top Career Pathways for ${course.name} Graduates`);

  renderCourseList(root, "dynamic-course-learn", course.learn);
  renderCourseList(root, "dynamic-course-jamb", course.jamb);
  renderCourseList(root, "dynamic-course-olevel", course.olevel);
  renderCourseCareers(root, course);
  renderCourseUniversities(root, course);

  root.querySelectorAll(".tab-btn").forEach((button, index) => {
    button.classList.toggle("active", index === 0);
  });
  root.querySelectorAll(".tab-content").forEach((panel, index) => {
    panel.classList.toggle("active", index === 0);
  });

  if (typeof syncSaveButtonState === "function") {
    syncSaveButtonState(course.id);
  }

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function careerUpOpenCourse(courseId) {
  // Software Engineering keeps its dedicated static HTML detail page.
  if (courseId === "software-engineering") {
    switchPage("Software Engineering");
    return;
  }

  const course = careerUpCourseDetails.find(item => item.id === courseId);
  if (!course) {
    console.error("Course detail record not found:", courseId);
    return;
  }

  displayCourseDetails(course);
  switchPage("course-detail-page");
}
>>>>>>> fb8c961e508b404f0fd7275d5de6d61c75e09b0c
