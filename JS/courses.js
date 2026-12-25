/*
  COURSES.JS
  Renders the alphabetically sorted 150-course catalogue, filters, sorting, and smart pagination.
*/


/*
  COURSES.JS
  CareerUp — Django API Integration
*/

window.CAREERUP_API = window.CAREERUP_API || "http://127.0.0.1:8000/api";

// Software Engineering keeps its dedicated static HTML detail page.
const STATIC_SOFTWARE_ENGINEERING_COURSE = {
  id: "software-engineering",
  slug: "software-engineering",
  name: "Software Engineering",
  degree: "B.Sc. / B.Eng. Software Engineering",
  faculty: "Faculty of Engineering / Computing",
  competition: "High Competition",
  duration: "4 - 5 Years Duration",
  cutoff: "200 - 240 (JAMB)",
  demand: "Very High",
  shortUnis: "FUTA, UNILAG, FUTO, BUK +15",
  tags: ["Mathematics", "Physics", "Chemistry"],
  summary: "5 O'Level Credits including English Language and Mathematics.",
  jamb: [
    "Use of English (Compulsory)",
    "Mathematics",
    "Physics",
    "Chemistry or Computer Studies"
  ],
  universities: [
    { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "180+", competition: "Moderate" },
    { name: "Obafemi Awolowo University (OAU)", location: "Osun State", cutoff: "200+", competition: "Moderate" },
    { name: "Federal University of Technology, Akure (FUTA)", location: "Ondo State", cutoff: "200+", competition: "Medium-High" }
  ],
  source: "static"
};

let allCatalogCourses = [STATIC_SOFTWARE_ENGINEERING_COURSE];
let coursesLoadState = "idle"; // "idle" | "loading" | "loaded" | "error"
let coursesLoadError = "";

function mapBackendCourse(course) {
  const universities = Array.isArray(course.universities) ? course.universities : [];
  const jambPreview = Array.isArray(course.jamb_subjects_preview) ? course.jamb_subjects_preview : [];

  return {
    ...course,
    id: course.slug,
    slug: course.slug,
    name: course.name,
    degree: course.degree,
    faculty: course.faculty,
    duration: course.duration,
    competition: course.competition,
    demand: course.demand,
    cutoff: course.cutoff || "",
    summary: course.overview || "",
    tags: jambPreview
      .filter(subject => !/use of english/i.test(subject))
      .slice(0, 3),
    jamb: jambPreview,
    universities,
    source: "backend"
  };
}

function mergeCatalogCourses(backendCourses) {
  const bySlug = new Map();

  // Add backend courses first.
  backendCourses.forEach(course => {
    const key = String(course.slug || course.id || "").trim().toLowerCase();
    if (!key) return;
    bySlug.set(key, mapBackendCourse(course));
  });

  // Always preserve the static Software Engineering entry without creating duplicates.
  const seKey = STATIC_SOFTWARE_ENGINEERING_COURSE.id.toLowerCase();
  if (!bySlug.has(seKey)) {
    bySlug.set(seKey, STATIC_SOFTWARE_ENGINEERING_COURSE);
  }

  return Array.from(bySlug.values()).sort((a, b) =>
    String(a.name || "").localeCompare(String(b.name || ""))
  );
}

async function fetchAllCatalogPages(startUrl, maxPages = 50) {
  const items = [];
  let nextUrl = startUrl;
  let pagesFetched = 0;

  while (nextUrl && pagesFetched < maxPages) {
    const response = await fetch(nextUrl);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    // Support both standard and paginated API responses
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

async function loadCareerUpCourses() {
  coursesLoadState = "loading";
  coursesLoadError = "";
  renderCoursesStatus("Loading courses from CareerUp...");

  try {
    const courses = await fetchAllCatalogPages(`${window.CAREERUP_API}/courses/`);

    allCatalogCourses = mergeCatalogCourses(courses);
    coursesLoadState = "loaded";
    console.log("CareerUp courses loaded:", allCatalogCourses);
  } catch (error) {
    console.error("CareerUp API connection failed:", error);
    coursesLoadState = "error";
    coursesLoadError = "Could not connect to the CareerUp API server. Please ensure the Django backend is running.";
    // Keep the static Software Engineering course accessible even if the API is offline.
    allCatalogCourses = [STATIC_SOFTWARE_ENGINEERING_COURSE];
  }
}

function renderCoursesStatus(message, showRetry = false) {
  const grid = document.getElementById("course-list-grid");
  if (!grid) return;

  grid.replaceChildren();
  const box = document.createElement("div");
  box.style.gridColumn = "1 / -1";
  box.style.color = "var(--text-muted)";

  const text = document.createElement("p");
  text.textContent = message;
  box.appendChild(text);

  if (showRetry) {
    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "btn btn-outline";
    retryBtn.style.marginTop = "12px";
    retryBtn.textContent = "Retry Connection";
    retryBtn.addEventListener("click", async () => {
      await loadCareerUpCourses();
      applyCourseFilters();
    });
    box.appendChild(retryBtn);
  }

  grid.appendChild(box);
}
const COURSES_PER_PAGE = 9;
let currentCoursePage = 1;
let filteredCourses = [];
let activeCourseSearchExtra = "";
let activeUniversityProfile = null;
let currentUniCoursePage = 1;
let filteredUniCourses = [];

function parseCutoffRange(cutoffStr) {
  const matches = String(cutoffStr || "").match(/\d{3}/g);
  if (!matches || !matches.length) return { min: 180, max: 200 };
  const nums = matches.map(Number);
  return {
    min: Math.min(...nums),
    max: Math.max(...nums)
  };
}

function getCourseTags(course) {
  if (Array.isArray(course.tags) && course.tags.length) {
    return course.tags;
  }

  if (Array.isArray(course.jamb)) {
    return course.jamb
      .filter(subject => !/use of english/i.test(subject))
      .slice(0, 3);
  }

  return [];
}

function getCourseInstitutions(course) {
  if (course.shortUnis) return course.shortUnis;

  if (Array.isArray(course.universities) && course.universities.length) {
    const names = course.universities.slice(0, 3).map(item =>
      typeof item === "string" ? item.split(" — ")[0] : item.name
    ).filter(Boolean);
    const remaining = course.universities.length - names.length;

    if (names.length) {
      return remaining > 0 ? `${names.join(", ")} +${remaining}` : names.join(", ");
    }
  }

  return "University data coming soon";
}

function getCourseSummary(course) {
  if (course.summary) return course.summary;
  if (Array.isArray(course.olevel) && course.olevel.length) {
    return course.olevel[0];
  }
  return "Admission requirements vary by institution. Check the course details.";
}

function matchesFacultyFilter(course, selectedFaculty) {
  if (!selectedFaculty || selectedFaculty === "all") return true;
  const facultyText = `${course.faculty || ""}`.toLowerCase();

  const facultyMatchers = {
    sciences: /faculty of sciences|life sciences|earth sciences/i,
    computing: /computing/i,
    engineering: /engineering/i,
    medical: /medical|allied health|pharmaceutical|veterinary/i,
    social: /social sciences/i,
    management: /management|admin/i,
    arts: /arts|humanities|communication/i,
    law: /faculty of law|\/ law/i,
    education: /education/i,
    agriculture: /agriculture/i,
    environmental: /environmental/i
  };

  const regex = facultyMatchers[selectedFaculty];
  return regex ? regex.test(facultyText) : facultyText.includes(selectedFaculty.toLowerCase());
}

function matchesUniversityFilter(course, selectedUni) {
  if (!selectedUni || selectedUni === "all") return true;
  const target = selectedUni.toLowerCase();
  const uniNames = (course.universities || [])
    .map(u => (typeof u === "string" ? u : `${u.name || ""} ${u.slug || ""} ${u.state || ""} ${u.location || ""}`))
    .join(" ")
    .toLowerCase();
  const shortUnis = (course.shortUnis || "").toLowerCase();

  // Match either exact abbreviation/slug (e.g. UNILAG, BUK) or full name
  const regex = new RegExp(`\\b${target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
  return regex.test(uniNames) || regex.test(shortUnis);
}

function courseMatchesUniversity(course, uni) {
  if (!uni) return true;
  if (matchesUniversityFilter(course, uni.abbr) || matchesUniversityFilter(course, uni.name)) {
    return true;
  }

  const abbrAliases = {
    CU: "COVENANT",
    UNIJOS: "JOS"
  };
  const alias = abbrAliases[String(uni.abbr || "").toUpperCase()];
  if (alias && matchesUniversityFilter(course, alias)) {
    return true;
  }

  const courseFaculty = String(course.faculty || "");
  const courseName = String(course.name || "");
  const uniFaculties = Array.isArray(uni.faculties) ? uni.faculties : [];

  return uniFaculties.some(fac => {
    const f = String(fac).toLowerCase();
    if (f.includes("engineering")) return /engineering/i.test(courseFaculty);
    if (f.includes("computing")) {
      return /computing/i.test(courseFaculty) || /computer science|software engineering|cyber|data science|information/i.test(courseName);
    }
    if (f.includes("medicine & health")) return /medical|allied health/i.test(courseFaculty);
    if (f.includes("medical")) return /medical/i.test(courseFaculty);
    if (f.includes("allied health")) return /allied health/i.test(courseFaculty);
    if (f.includes("pharmacy")) return /pharmaceutical/i.test(courseFaculty);
    if (f.includes("veterinary")) return /veterinary/i.test(courseFaculty);
    if (f.includes("law")) return /law/i.test(courseFaculty);
    if (f.includes("management")) return /management|admin/i.test(courseFaculty);
    if (f.includes("social")) return /social sciences/i.test(courseFaculty);
    if (f.includes("arts") || f.includes("humanities")) return /arts|humanities|communication/i.test(courseFaculty);
    if (f.includes("education")) return /education/i.test(courseFaculty);
    if (f.includes("agriculture")) return /agriculture/i.test(courseFaculty);
    if (f.includes("environmental")) return /environmental/i.test(courseFaculty);
    if (f.includes("sciences")) return /faculty of sciences|life sciences|earth sciences/i.test(courseFaculty);
    return false;
  });
}

function matchesCompetitionFilter(course, selectedLevel) {
  if (!selectedLevel || selectedLevel === "all") return true;
  const hasCutoff = /\d{3}/.test(String(course.cutoff || ""));
  const { min, max } = hasCutoff ? parseCutoffRange(course.cutoff) : { min: 0, max: 0 };
  const comp = String(course.competition || "").toLowerCase();

  if (selectedLevel === "high") {
    return (hasCutoff && max >= 240) || /\b(very high|high)\b/i.test(comp);
  }
  if (selectedLevel === "medium") {
    return (hasCutoff && min >= 200 && max < 250) || /\b(moderate|medium)\b/i.test(comp);
  }
  if (selectedLevel === "low") {
    return (hasCutoff && min < 200) || /\b(low|standard)\b/i.test(comp);
  }
  return true;
}

function sortCoursesList(list, sortBy) {
  const sorted = [...list];
  const hasCutoff = c => /\d{3}/.test(String(c.cutoff || ""));
  if (sortBy === "alpha-desc") {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortBy === "cutoff-desc") {
    sorted.sort((a, b) => {
      if (hasCutoff(a) !== hasCutoff(b)) return hasCutoff(a) ? -1 : 1;
      if (!hasCutoff(a)) return a.name.localeCompare(b.name);
      return parseCutoffRange(b.cutoff).max - parseCutoffRange(a.cutoff).max || a.name.localeCompare(b.name);
    });
  } else if (sortBy === "cutoff-asc") {
    sorted.sort((a, b) => {
      if (hasCutoff(a) !== hasCutoff(b)) return hasCutoff(a) ? -1 : 1;
      if (!hasCutoff(a)) return a.name.localeCompare(b.name);
      return parseCutoffRange(a.cutoff).min - parseCutoffRange(b.cutoff).min || a.name.localeCompare(b.name);
    });
  } else {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
  return sorted;
}

function createCourseCard(course) {
  const card = document.createElement("div");
  card.className = "card course-card";

  const content = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = course.name;

  const institutions = document.createElement("span");
  institutions.className = "uni-count";
  institutions.textContent = getCourseInstitutions(course);

  const tags = document.createElement("div");
  tags.style.marginBottom = "12px";

  getCourseTags(course).forEach(tag => {
    const tagElement = document.createElement("span");
    tagElement.className = "course-req-tag";
    tagElement.textContent = tag;
    tags.appendChild(tagElement);
  });

  const summary = document.createElement("p");
  summary.textContent = getCourseSummary(course);

  content.append(title, institutions, tags, summary);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-outline";
  button.style.width = "100%";
  button.textContent = "View Details";
  button.addEventListener("click", () => careerUpOpenCourse(course.id));

  card.append(content, button);
  return card;
}

function renderCoursesGridView({
  courses,
  page,
  gridId,
  countId,
  paginationId,
  onPageChange
}) {
  const grid = document.getElementById(gridId);
  const countDisplay = document.getElementById(countId);
  if (!grid) return 1;

  const totalCourses = courses.length;
  const totalPages = Math.max(1, Math.ceil(totalCourses / COURSES_PER_PAGE));
  const resolvedPage = Math.min(Math.max(Number(page) || 1, 1), totalPages);

  const startIndex = (resolvedPage - 1) * COURSES_PER_PAGE;
  const endIndex = Math.min(startIndex + COURSES_PER_PAGE, totalCourses);
  const pageItems = courses.slice(startIndex, endIndex);

  grid.replaceChildren();

  if (gridId === "course-list-grid" && coursesLoadState === "error") {
    const notice = document.createElement("div");
    notice.style.gridColumn = "1 / -1";
    notice.style.marginBottom = "12px";
    notice.style.padding = "14px 16px";
    notice.style.borderRadius = "var(--radius-sm)";
    notice.style.background = "#FEF3C7";
    notice.style.color = "#92400E";
    notice.style.fontSize = "14px";

    const msg = document.createElement("span");
    msg.textContent = `${coursesLoadError} Showing static courses only.`;
    notice.appendChild(msg);

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "btn btn-outline";
    retryBtn.style.marginLeft = "12px";
    retryBtn.style.padding = "6px 12px";
    retryBtn.textContent = "Retry";
    retryBtn.addEventListener("click", async () => {
      await loadCareerUpCourses();
      applyCourseFilters();
    });
    notice.appendChild(retryBtn);
    grid.appendChild(notice);
  }

  if (!pageItems.length) {
    const emptyMessage = document.createElement("p");
    emptyMessage.style.color = "var(--text-muted)";
    emptyMessage.style.gridColumn = "1 / -1";
    emptyMessage.textContent = coursesLoadState === "loading"
      ? "Loading courses from CareerUp..."
      : "No courses matched your filters or search query. Try resetting filters.";
    grid.appendChild(emptyMessage);
  } else {
    pageItems.forEach(course => grid.appendChild(createCourseCard(course)));
  }

  if (countDisplay) {
    const fromNum = totalCourses === 0 ? 0 : startIndex + 1;
    countDisplay.innerHTML = `Showing <strong>${fromNum} - ${endIndex}</strong> of <strong>${totalCourses}</strong> Courses`;
  }

  renderPaginationControls(totalPages, resolvedPage, paginationId, onPageChange, gridId);
  return resolvedPage;
}

function renderCoursesPage(page = 1) {
  currentCoursePage = renderCoursesGridView({
    courses: filteredCourses,
    page,
    gridId: "course-list-grid",
    countId: "courses-showing-count",
    paginationId: "pagination-container",
    onPageChange: nextPage => renderCoursesPage(nextPage)
  });
}

function renderUniversityCoursesPage(page = 1) {
  currentUniCoursePage = renderCoursesGridView({
    courses: filteredUniCourses,
    page,
    gridId: "uni-course-list-grid",
    countId: "uni-courses-showing-count",
    paginationId: "uni-pagination-container",
    onPageChange: nextPage => renderUniversityCoursesPage(nextPage)
  });
}

function getPaginationRange(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) pages.push("...");
  for (let p = left; p <= right; p += 1) pages.push(p);
  if (right < total - 1) pages.push("...");
  pages.push(total);
  return pages;
}

function renderPaginationControls(
  totalPages,
  activePage = currentCoursePage,
  paginationId = "pagination-container",
  onPageChange = nextPage => renderCoursesPage(nextPage),
  gridId = "course-list-grid"
) {
  const paginationContainer = document.getElementById(paginationId);
  if (!paginationContainer) return;

  paginationContainer.replaceChildren();

  const createPageButton = ({ label, page, icon, disabled = false, active = false, ariaLabel }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `page-btn${active ? " active" : ""}${disabled ? " disabled" : ""}`;
    button.disabled = disabled;
    button.setAttribute("aria-label", ariaLabel || `Go to page ${page}`);

    if (icon) {
      const iconElement = document.createElement("i");
      iconElement.setAttribute("data-lucide", icon);
      button.appendChild(iconElement);
    } else {
      button.textContent = label;
    }

    if (active) button.setAttribute("aria-current", "page");

    button.addEventListener("click", () => {
      if (!disabled && page !== activePage) {
        onPageChange(page);
        scrollToCoursesTop(gridId);
      }
    });

    return button;
  };

  paginationContainer.appendChild(createPageButton({
    label: "",
    page: activePage - 1,
    icon: "chevron-left",
    disabled: activePage === 1,
    ariaLabel: "Previous page"
  }));

  getPaginationRange(activePage, totalPages).forEach(entry => {
    if (entry === "...") {
      const ellipsis = document.createElement("span");
      ellipsis.className = "page-ellipsis";
      ellipsis.textContent = "…";
      paginationContainer.appendChild(ellipsis);
      return;
    }

    paginationContainer.appendChild(createPageButton({
      label: String(entry),
      page: entry,
      active: entry === activePage
    }));
  });

  paginationContainer.appendChild(createPageButton({
    label: "",
    page: activePage + 1,
    icon: "chevron-right",
    disabled: activePage === totalPages,
    ariaLabel: "Next page"
  }));

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function filterCoursesByCriteria(courses, {
  query = "",
  selectedFaculty = "all",
  selectedUni = "all",
  jambQuery = "",
  selectedComp = "all",
  extraQuery = ""
}) {
  return courses.filter(course => {
    const searchableText = [
      course.name,
      course.degree,
      course.faculty,
      course.shortUnis,
      course.summary,
      ...(course.tags || []),
      ...(course.jamb || []),
      ...(course.careers || []).map(c => (Array.isArray(c) ? c.join(" ") : `${c.title || ""} ${c.description || ""}`)),
      ...(course.universities || []).map(item =>
        typeof item === "string" ? item : `${item.name || ""} ${item.location || ""}`
      )
    ].filter(Boolean).join(" ").toLowerCase();

    if (query && !searchableText.includes(query)) return false;
    if (extraQuery && !searchableText.includes(extraQuery.toLowerCase())) return false;
    if (!matchesFacultyFilter(course, selectedFaculty)) return false;
    if (!matchesUniversityFilter(course, selectedUni)) return false;

    if (jambQuery) {
      const jambText = [...(course.jamb || []), ...(course.tags || [])].join(" ").toLowerCase();
      if (!jambText.includes(jambQuery)) return false;
    }

    if (!matchesCompetitionFilter(course, selectedComp)) return false;
    return true;
  });
}

function applyCourseFilters() {
  const searchInput = document.getElementById("course-search-input");
  const facultySelect = document.getElementById("filter-faculty");
  const uniSelect = document.getElementById("filter-university");
  const jambInput = document.getElementById("filter-jamb-subject");
  const compSelect = document.getElementById("filter-competition");
  const sortSelect = document.getElementById("course-sort-select");

  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const selectedFaculty = facultySelect ? facultySelect.value : "all";
  const selectedUni = uniSelect ? uniSelect.value : "all";
  const jambQuery = jambInput ? jambInput.value.trim().toLowerCase() : "";
  const selectedComp = compSelect ? compSelect.value : "all";
  const sortBy = sortSelect ? sortSelect.value : "alpha-asc";

  const matched = filterCoursesByCriteria(allCatalogCourses, {
    query,
    selectedFaculty,
    selectedUni,
    jambQuery,
    selectedComp,
    extraQuery: activeCourseSearchExtra
  });

  filteredCourses = sortCoursesList(matched, sortBy);
  renderCoursesPage(1);
}

function filterCoursesBySearch() {
  activeCourseSearchExtra = "";
  applyCourseFilters();
}

function resetCourseFilters() {
  activeCourseSearchExtra = "";
  const searchInput = document.getElementById("course-search-input");
  const facultySelect = document.getElementById("filter-faculty");
  const uniSelect = document.getElementById("filter-university");
  const jambInput = document.getElementById("filter-jamb-subject");
  const compSelect = document.getElementById("filter-competition");
  const sortSelect = document.getElementById("course-sort-select");

  if (searchInput) searchInput.value = "";
  if (facultySelect) facultySelect.value = "all";
  if (uniSelect) uniSelect.value = "all";
  if (jambInput) jambInput.value = "";
  if (compSelect) compSelect.value = "all";
  if (sortSelect) sortSelect.value = "alpha-asc";

  applyCourseFilters();
}

function applyUniversityCourseFilters() {
  const baseCourses = activeUniversityProfile
    ? allCatalogCourses.filter(course => courseMatchesUniversity(course, activeUniversityProfile))
    : allCatalogCourses;

  const searchInput = document.getElementById("uni-course-search-input");
  const facultySelect = document.getElementById("uni-filter-faculty");
  const jambInput = document.getElementById("uni-filter-jamb-subject");
  const compSelect = document.getElementById("uni-filter-competition");
  const sortSelect = document.getElementById("uni-course-sort-select");

  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const selectedFaculty = facultySelect ? facultySelect.value : "all";
  const jambQuery = jambInput ? jambInput.value.trim().toLowerCase() : "";
  const selectedComp = compSelect ? compSelect.value : "all";
  const sortBy = sortSelect ? sortSelect.value : "alpha-asc";

  const matched = filterCoursesByCriteria(baseCourses, {
    query,
    selectedFaculty,
    jambQuery,
    selectedComp
  });

  filteredUniCourses = sortCoursesList(matched, sortBy);
  renderUniversityCoursesPage(1);
}

function filterUniversityCoursesBySearch() {
  applyUniversityCourseFilters();
}

function resetUniversityCourseFilters() {
  const searchInput = document.getElementById("uni-course-search-input");
  const facultySelect = document.getElementById("uni-filter-faculty");
  const jambInput = document.getElementById("uni-filter-jamb-subject");
  const compSelect = document.getElementById("uni-filter-competition");
  const sortSelect = document.getElementById("uni-course-sort-select");

  if (searchInput) searchInput.value = "";
  if (facultySelect) facultySelect.value = "all";
  if (jambInput) jambInput.value = "";
  if (compSelect) compSelect.value = "all";
  if (sortSelect) sortSelect.value = "alpha-asc";

  applyUniversityCourseFilters();
}

function openCoursesByUniversity(uniOrAbbr) {
  const unisList = typeof nigerianUniversities !== "undefined" ? nigerianUniversities : [];
  let uni = null;

  if (uniOrAbbr && typeof uniOrAbbr === "object") {
    uni = uniOrAbbr;
  } else if (typeof uniOrAbbr === "string") {
    const key = uniOrAbbr.trim().toLowerCase();
    uni = unisList.find(
      item => item.abbr.toLowerCase() === key || item.id.toLowerCase() === key || item.name.toLowerCase() === key
    ) || { name: uniOrAbbr, abbr: uniOrAbbr, state: "Nigeria", faculties: [] };
  }

  activeUniversityProfile = uni;

  const titleEl = document.getElementById("uni-courses-page-title");
  const subtitleEl = document.getElementById("uni-courses-page-subtitle");
  if (titleEl && uni) {
    titleEl.textContent = `Explore ${uni.name} (${uni.abbr}) Courses`;
  }
  if (subtitleEl && uni) {
    subtitleEl.textContent = `Browse accredited courses offered at ${uni.name} (${uni.state}) sorted alphabetically`;
  }

  resetUniversityCourseFilters();
  switchPage("university-courses-page");

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function openCoursesByFaculty(facultyKey) {
  resetCourseFilters();
  const facultySelect = document.getElementById("filter-faculty");
  if (facultySelect) facultySelect.value = facultyKey;
  switchPage("page-2");
  applyCourseFilters();
}

function scrollToCoursesTop(gridId = "course-list-grid") {
  const grid = document.getElementById(gridId);
  if (grid) grid.scrollIntoView({ behavior: "smooth", block: "start" });
}

function searchFromHome() {
  const homeInput = document.getElementById("home-search-input");
  const page2Input = document.getElementById("course-search-input");

  resetCourseFilters();
  if (homeInput && page2Input) {
    page2Input.value = homeInput.value;
  }

  switchPage("page-2");
  applyCourseFilters();
}

document.addEventListener("DOMContentLoaded", async () => {

  await loadCareerUpCourses();

  applyCourseFilters();

  const searchInput = document.getElementById("course-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      activeCourseSearchExtra = "";
      applyCourseFilters();
    });
    searchInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        applyCourseFilters();
      }
    });
  }

  const homeSearchInput = document.getElementById("home-search-input");
  if (homeSearchInput) {
    homeSearchInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        searchFromHome();
      }
    });
  }

  ["filter-faculty", "filter-university", "filter-competition", "course-sort-select"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", applyCourseFilters);
  });

  const jambInput = document.getElementById("filter-jamb-subject");
  if (jambInput) {
    jambInput.addEventListener("input", applyCourseFilters);
  }

  const uniSearchInput = document.getElementById("uni-course-search-input");
  if (uniSearchInput) {
    uniSearchInput.addEventListener("input", applyUniversityCourseFilters);
    uniSearchInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        applyUniversityCourseFilters();
      }
    });
  }

  ["uni-filter-faculty", "uni-filter-competition", "uni-course-sort-select"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", applyUniversityCourseFilters);
  });

  const uniJambInput = document.getElementById("uni-filter-jamb-subject");
  if (uniJambInput) {
    uniJambInput.addEventListener("input", applyUniversityCourseFilters);
  }
});
