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
