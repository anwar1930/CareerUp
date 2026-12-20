/*
  UNIVERSITIES.JS
  200 Nigerian universities directory with search, type/zone filtering, and course cross-navigation.
*/

const nigerianUniversities = [
  {
    id: "unilag",
    name: "University of Lagos",
    abbr: "UNILAG",
    state: "Lagos State",
    zone: "South-West",
    type: "Federal",
    founded: 1962,
    jambCutoff: "200+",
    competition: "Very High",
    faculties: ["Engineering", "Medicine & Health", "Law", "Sciences", "Management Sciences"],
    highlight: "Nigeria's premier urban research university, known for Engineering, Law, Medicine, Tech & Finance."
  },
  {
    id: "ui",
    name: "University of Ibadan",
    abbr: "UI",
    state: "Oyo State",
    zone: "South-West",
    type: "Federal",
    founded: 1948,
    jambCutoff: "200+",
    competition: "Very High",
    faculties: ["Medicine & Health", "Agriculture", "Sciences", "Arts & Humanities", "Social Sciences"],
    highlight: "Nigeria's oldest university (1948), globally recognized for Medicine, Public Health, Agriculture & Research."
  },
  {
    id: "oau",
    name: "Obafemi Awolowo University",
    abbr: "OAU",
    state: "Osun State",
    zone: "South-West",
    type: "Federal",
    founded: 1961,
    jambCutoff: "200+",
    competition: "High",
    faculties: ["Law", "Engineering", "Pharmacy", "Social Sciences", "Arts & Humanities"],
    highlight: "Renowned for Computer Science, Law, Pharmacy, Architecture, and vibrant student innovation."
  },
  {
    id: "unn",
    name: "University of Nigeria, Nsukka",
    abbr: "UNN",
    state: "Enugu State",
    zone: "South-East",
    type: "Federal",
    founded: 1960,
    jambCutoff: "180 - 200+",
    competition: "High",
    faculties: ["Medicine & Health", "Engineering", "Law", "Social Sciences", "Agriculture"],
    highlight: "First indigenous Nigerian university, leading in Medicine, Medical Radiography, Law, and Engineering."
  },
  {
    id: "abu",
    name: "Ahmadu Bello University",
    abbr: "ABU",
    state: "Kaduna State",
    zone: "North-West",
    type: "Federal",
    founded: 1962,
    jambCutoff: "180+",
    competition: "High",
    faculties: ["Engineering", "Medicine", "Law", "Architecture", "Veterinary Medicine"],
    highlight: "Largest university in Sub-Saharan Africa by campus footprint; strong in Engineering, Medicine, Law & Architecture."
  },
  {
    id: "uniben",
    name: "University of Benin",
    abbr: "UNIBEN",
    state: "Edo State",
    zone: "South-South",
    type: "Federal",
    founded: 1970,
    jambCutoff: "200+",
    competition: "High",
    faculties: ["Optometry", "Engineering", "Medicine", "Law", "Management Sciences"],
    highlight: "Pioneering center for Optometry, Petroleum/Structural Engineering, Accounting, and Medical Sciences."
  },
  {
    id: "unilorin",
    name: "University of Ilorin",
    abbr: "UNILORIN",
    state: "Kwara State",
    zone: "North-Central",
    type: "Federal",
    founded: 1975,
    jambCutoff: "180 - 200+",
    competition: "High",
    faculties: ["Medicine", "Law", "Engineering", "Sciences", "Education"],
    highlight: "Famous for uninterrupted academic calendar and top programs in Medicine, Common & Islamic Law, and Telecoms."
  },
  {
    id: "buk",
    name: "Bayero University Kano",
    abbr: "BUK",
    state: "Kano State",
    zone: "North-West",
    type: "Federal",
    founded: 1975,
    jambCutoff: "180+",
    competition: "Moderate-High",
    faculties: ["Medicine & Health", "Computing", "Law", "Management Sciences", "Arts"],
    highlight: "Leading northern research institution excelling in Health Sciences, Mass Communication, Computing & Law."
  },
  {
    id: "futa",
    name: "Federal University of Technology, Akure",
    abbr: "FUTA",
    state: "Ondo State",
    zone: "South-West",
    type: "Federal",
    founded: 1981,
    jambCutoff: "180 - 200+",
    competition: "High",
    faculties: ["Computing", "Engineering", "Environmental Design", "Sciences", "Agriculture"],
    highlight: "Nigeria's flagship technology university for Software Engineering, Cyber Security, Data Science & Architecture."
  },
  {
    id: "futo",
    name: "Federal University of Technology, Owerri",
    abbr: "FUTO",
    state: "Imo State",
    zone: "South-East",
    type: "Federal",
    founded: 1980,
    jambCutoff: "160 - 200+",
    competition: "Moderate-High",
    faculties: ["Engineering", "Allied Health", "Computing", "Sciences", "Agriculture"],
    highlight: "Premier southeastern tech hub known for Engineering, Prosthetics & Orthotics, Optometry & Public Health."
  },
  {
    id: "futminna",
    name: "Federal University of Technology, Minna",
    abbr: "FUTMINNA",
    state: "Niger State",
    zone: "North-Central",
    type: "Federal",
    founded: 1983,
    jambCutoff: "160 - 190+",
    competition: "Moderate",
    faculties: ["Engineering", "Computing", "Environmental Sciences", "Sciences", "Agriculture"],
    highlight: "Specialized science & technology university strong in Cyber Security, Mechatronics, and Telecom Engineering."
  },
  {
    id: "unizik",
    name: "Nnamdi Azikiwe University",
    abbr: "UNIZIK",
    state: "Anambra State",
    zone: "South-East",
    type: "Federal",
    founded: 1991,
    jambCutoff: "180 - 200+",
    competition: "High",
    faculties: ["Law", "Medicine & Health", "Social Sciences", "Engineering", "Environmental"],
    highlight: "Top southeastern federal university recognized for Law, Mass Communication, Medicine & Environmental Management."
  },
  {
    id: "uniport",
    name: "University of Port Harcourt",
    abbr: "UNIPORT",
    state: "Rivers State",
    zone: "South-South",
    type: "Federal",
    founded: 1975,
    jambCutoff: "160 - 200+",
    competition: "Moderate-High",
    faculties: ["Engineering", "Medicine", "Management Sciences", "Sciences", "Arts"],
    highlight: "Hub for Petroleum, Gas & Marine Engineering, Medicine, and Niger Delta environmental studies."
  },
  {
    id: "unical",
    name: "University of Calabar",
    abbr: "UNICAL",
    state: "Cross River State",
    zone: "South-South",
    type: "Federal",
    founded: 1975,
    jambCutoff: "160 - 180+",
    competition: "Moderate-High",
    faculties: ["Medical Sciences", "Law", "Marine & Sciences", "Management", "Social Sciences"],
    highlight: "Coastal research university known for Marine Biology, Public Health, Law, and Medical Sciences."
  },
  {
    id: "uniuyo",
    name: "University of Uyo",
    abbr: "UNIUYO",
    state: "Akwa Ibom State",
    zone: "South-South",
    type: "Federal",
    founded: 1991,
    jambCutoff: "150+",
    competition: "Moderate",
    faculties: ["Engineering", "Pharmacy", "Law", "Sciences", "Management Sciences"],
    highlight: "Strong in Petrochemical & Chemical Engineering, Pharmacy, Law, and Insurance."
  },
  {
    id: "unimaid",
    name: "University of Maiduguri",
    abbr: "UNIMAID",
    state: "Borno State",
    zone: "North-East",
    type: "Federal",
    founded: 1975,
    jambCutoff: "160 - 180+",
    competition: "Moderate",
    faculties: ["Medicine & Health", "Veterinary Medicine", "Law", "Engineering", "Agriculture"],
    highlight: "North-East academic flagship excelling in Human Anatomy, Physiotherapy, Veterinary Medicine & Agriculture."
  },
  {
    id: "atbu",
    name: "Abubakar Tafawa Balewa University",
    abbr: "ATBU",
    state: "Bauchi State",
    zone: "North-East",
    type: "Federal",
    founded: 1980,
    jambCutoff: "160 - 180+",
    competition: "Moderate",
    faculties: ["Engineering", "Environmental Design", "Medical Sciences", "Sciences", "Agriculture"],
    highlight: "Technological university noted for Architecture, Petrochemical Engineering, Estate Management & MLS."
  },
    {
    id: "unijos",
    name: "University of Jos",
    abbr: "UNIJOS",
    state: "Plateau State",
    zone: "North-central",
    type: "Fedaral",
    founded: 1975,
    jambCutoff: "170+",
    competition: "Moderate-high",
    faculties: ["Medical Sciences","Pharmaceutical Sciences", "Engineering" , "Natural Sciences", "Law"],
    highlight: "Known for stong programs in pharmacy, Medicine, Computer Science, and Peace & Conplict Studies ."
  },
  {
    id: "funaab",
    name: "Federal University of Agriculture, Abeokuta",
    abbr: "FUNAAB",
    state: "Ogun State",
    zone: "South-West",
    type: "Federal",
    founded: 1988,
    jambCutoff: "160 - 180+",
    competition: "Moderate",
    faculties: ["Agriculture", "Engineering", "Veterinary Medicine", "Sciences", "Management"],
    highlight: "Specialized agricultural and engineering university leading in Agronomy, Mechatronics & Veterinary Medicine."
  },
    {
    id: "uniabuja",
    name: "University of Abuja",
    abbr: "UNIABUJA",
    state: "FCT Abuja",
    zone: "North-Central",
    type: "Federal",
    founded: 1988,
    jambCutoff: "180+",
    competition: "High",
    faculties: ["Agriculture", "Engineering", "Health Sciences", "Management Science"],
    highlight: "Strategically located in the nation's capital (Officially Yakubu Gowon University); rapidly growing tech and policy programs."
  },
    {
    id: "udusok",
    name: "Usman Danfodiyo University",
    abbr: "UDUSOK",
    state: "Sokoto State",
    zone: "North-West",
    type: "Federal",
    founded: 1975,
    jambCutoff: "150+",
    competition: "Moderate",
    faculties: ["Agriculture", "Engineering", "Environmental design", "Science", "Health Sciences", "Law"],
    highlight: "Known for academic stability (rarely disrupted by strikes) and strong programs in Medicine, Law and Islamic Studies."
  },
    {
    id: "fuoye",
    name: "Federal University Oye-Ekiti",
    abbr: "FUOYE",
    state: "Ekiti State",
    zone: "South-West",
    type: "Federal",
    founded: 2011,
    jambCutoff: "160+",
    competition: "High",
    faculties: ["Engineering",  "Sciences", "Pharmacy", "Law", "Management Sciences", "Social Sciences"],
    highlight: "Fastest-growing fourth-generation federal university in terms of student population and applicant."
  },
    {
    id: "fupre",
    name: "Federal University of Petroleum Resources, Effurun.",
    abbr: "FUPRE",
    state: "Delta State",
    zone: "South-South",
    type: "Federal",
    founded: 2007,
    jambCutoff: "170+",
    competition: "Moderate-high",
    faculties: ["Engineering & Technology", "Science", "Maritime Studies"],
    highlight: "First specialized petroleum university in Africa; excels in Marine, Petroleum and Electrical Engineering ."
  },
    {
    id: "afit",
    name: "Air Force Institute of Technology",
    abbr: "AFIT",
    state: "Kaduna State",
    zone: "North-West",
    type: "Federal",
    founded: 1977,
    jambCutoff: "200+",
    competition: "High",
    faculties: ["Air and Space Engineering", "Computing", "Ground And comm. ", "Engineering", "Social And Mgmt Sciences"],
    highlight: " Premier aerospace avionics, and cybersecurity institution; disciplined environment with stable academic calendar."
  },
    {
    id: "mau",
    name: "Modibbo Adamawa University",
    abbr: "MAU",
    state: "Adamawa State",
    zone: "North-East",
    type: "Federal",
    founded: 1981,
    jambCutoff: "160+",
    competition: "Moderate",
    faculties: ["Engineering","Computing", "Life Sciences", "Physical Sciences","Environmetal Sciences"],
    highlight: "Core Science, engineering, and technology hub serving the upper North-East region."
  },
  {
    id: "lautch",
    name: "Ladoke Akintola University of Technology",
    abbr: "LAUTECH",
    state: "Oyo State",
    zone: "South-West",
    type: "State",
    founded: 1990,
    jambCutoff: "170+",
    competition: "High",
    faculties: ["Engineering & Technology", "Computing & Informatics", "Clinical Sciences", "Pure & Applied Sciences"],
    highlight: "Leading state university of technology; producees top-tier software developers, engineers and medical professionals."
  },
    {
    id: "rsu",
    name: "Rivers State University",
    abbr: "RSU",
    state: "Rivers State",
    zone: "South-South",
    type: "State",
    founded: 1980,
    jambCutoff: "160+",
    competition: "High",
    faculties: ["Engineering", "Law", "Medical Sciences","Environmetal Sciences", "Management Sciences"],
    highlight: "Nigerian's first state university and first university of science and technology; strong in Marine/Petrochemical Engineering."
  },
    {
    id: "oou",
    name: "Olabisi Onabonjo University",
    abbr: "OOU",
    state: "Ogun State",
    zone: "South-West",
    type: "Federal",
    founded: 1982,
    jambCutoff: "160 - 180+",
    competition: "High",
    faculties: ["Engineering", "Clinical Sciences","Pharmacy","Law", "Sciences", "Adminstration & Mgmt"],
    highlight: "Large multi-campus state university known for Law, Pharmacy, and strong proximity to Lagos' industrial corridor."
  },
    {
    id: "uniosun",
    name: "Osun State University (UNIOSUN)",
    abbr: "UNIOSUN",
    state: "Osun State",
    zone: "South-West",
    type: "State",
    founded: 2006,
    jambCutoff: "160 - 180+",
    competition: "High",
    faculties: ["Computing & Info Tech", "Engineering", "Health Sciences", "Law", "Management Sciences"],
    highlight: "Known for running a stable, predictable academic calendar and strong international research partnerships."
  },
      {
    id: "kwasu",
    name: "Kwara State University",
    abbr: "Kwasu",
    state: "Kwara State",
    zone: "North-Central",
    type: "State",
    founded: 2009,
    jambCutoff: "160+",
    competition: "Moderate-High",
    faculties: ["Engineering & Technology", "Information & Communication Technology", "Pure & Applied Sciences", "Law"],
    highlight: "Pioneer in Aeronautical/Astronautical Engineering at the state level; emphasizes entrepreneurship and digital delivery."
  },
      {
    id: "delsu",
    name: "Delta State University",
    abbr: "DELSU",
    state: "Delta State",
    zone: "South-South",
    type: "State",
    founded: 1992,
    jambCutoff: "160+",
    competition: "High",
    faculties: ["Engineering", "Basic Medical Sciences", "Pharmacy", "Law", "Science", "Social Sciences"],
    highlight: "High-population South-South institution recognized for strong research output in sciences, medicine, and humanities."
  },
      {
    id: "eksu",
    name: "Ekiti State University",
    abbr: "EKSU",
    state: "Ekiti State",
    zone: "South-West",
    type: "State",
    founded: 1982,
    jambCutoff: "160+",
    competition: "Moderate-High",
    faculties: ["Engineering", "Medicine", "Law", "Science", "Management Sciences", "Agricultural Sciences"],
    highlight: "Large student body with respected faculties in Law, Engineering, and Education. ."
  },
      {
    id: "aau",
    name: "Ambrose Alli University",
    abbr: "AAU",
    state: "Edo State",
    zone: "South-South",
    type: "State",
    founded: 1981,
    jambCutoff: "150+",
    competition: "Moderate-High",
    faculties: ["Engineering & Technology", "Law", "Clinical Sciences", "Life Sciences", "Physical Sciences"],
    highlight: "Historic state university famed for producing top legal practitioners, engineers, and medical doctors."
  },      
      {
    id: "nsuk",
    name: "Nassarawa State University,Keffi",
    abbr: "NSUK",
    state: "Nassarawa State",
    zone: "North-Central",
    type: "State",
    founded: 2001,
    jambCutoff: "170+",
    competition: "High",
    faculties: ["Natural & Applied Sciences", "Law", "Administration", "Social Sciences", "Engineering"],
    highlight: "Benefits from proximity to Abuja; high student enrollment and strong programs in Law, Security Studies, and Sciences."
  },
      {
    id: "adustech",
    name: "Aliko Dangote University of Science and Technology",
    abbr: "ADUSTECH",
    state: "Kano State",
    zone: "North-West",
    type: "State",
    founded: 2001,
    jambCutoff: "160+",
    competition: "Moderate",
    faculties: ["Computing & Math Sciences", "Engineering", "Earth & Environmental Sciences", "Agriculture"],
    highlight: "key technical and engineering talent pipeline in North-West Nigeria."
  },
        {
    id: "kasu",
    name: "Kaduna State University",
    abbr: "KASU",
    state: "Kaduna State",
    zone: "North-Central",
    type: "State",
    founded: 2004,
    jambCutoff: "150+",
    competition: "Moderate-High",
    faculties: ["Computing", "Medicine", "Pharmaceutical Sciences", "Science", "Social & Management Sciences"],
    highlight: "Modern urban campus with fast-growing programs in Computer Science, Medicine, and Pharmacy.."
  },
  
  {
    id: "cu",
    name: "Covenant University",
    abbr: "CU",
    state: "Ogun State",
    zone: "South-West",
    type: "Private",
    founded: 2002,
    jambCutoff: "200+",
    competition: "High",
    faculties: ["Computing & AI", "Engineering", "Management Sciences", "Social Sciences", "Sciences"],
    highlight: "Leading private research university recognized for Artificial Intelligence, MIS, Engineering & Entrepreneurship."
  },
  {
    id: "khairun",
    name: "Khalifah Isiyaku Rabiu University",
    abbr: "KHAIRUN",
    state: "Kano State",
    zone: "North-West",
    type: "Private",
    founded: 2022,
    jambCutoff: "170+",
    competition: "Moderate",
    faculties: ["Computing", "Engineering", "Allied Medical Science", "Social Sciences", "Qur'anic Sciences"],
    highlight: "Leading private research university recognized for Artificial Intelligence, MIS, Engineering, Entrepreneurship & Qur'anic Sciences."
  }
];

function createUniversityCard(uni) {
  const card = document.createElement("div");
  card.className = "card university-card";

  const top = document.createElement("div");

  const headerRow = document.createElement("div");
  headerRow.style.display = "flex";
  headerRow.style.justifyContent = "space-between";
  headerRow.style.alignItems = "flex-start";
  headerRow.style.gap = "8px";
  headerRow.style.marginBottom = "8px";

  const title = document.createElement("h3");
  title.style.fontSize = "19px";
  title.style.color = "var(--primary)";
  title.textContent = `${uni.name} (${uni.abbr})`;

  const typeBadge = document.createElement("span");
  const typeClass = uni.type === "Federal" ? "badge-info" : (uni.type === "State" ? "badge-success" : "badge-warning");
  typeBadge.className = `badge ${typeClass}`;
  typeBadge.textContent = uni.type;

  headerRow.append(title, typeBadge);

  const meta = document.createElement("div");
  meta.className = "uni-meta-line";
  meta.textContent = `${uni.state} • ${uni.zone} • Est. ${uni.founded}`;

  const statsRow = document.createElement("div");
  statsRow.style.display = "flex";
  statsRow.style.gap = "8px";
  statsRow.style.flexWrap = "wrap";
  statsRow.style.margin = "10px 0 12px 0";

  const cutoffTag = document.createElement("span");
  cutoffTag.className = "course-req-tag";
  cutoffTag.textContent = `JAMB Cut-Off: ${uni.jambCutoff}`;

  const compTag = document.createElement("span");
  compTag.className = "course-req-tag";
  compTag.textContent = `Competition: ${uni.competition}`;

  statsRow.append(cutoffTag, compTag);

  const desc = document.createElement("p");
  desc.style.color = "var(--text-muted)";
  desc.style.fontSize = "13.5px";
  desc.style.marginBottom = "12px";
  desc.textContent = uni.highlight;

  const facultyRow = document.createElement("div");
  facultyRow.style.marginBottom = "16px";
  uni.faculties.slice(0, 3).forEach(fac => {
    const tag = document.createElement("span");
    tag.className = "course-req-tag";
    tag.textContent = fac;
    facultyRow.appendChild(tag);
  });

  top.append(headerRow, meta, statsRow, desc, facultyRow);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-outline";
  btn.style.width = "100%";
  btn.textContent = `Explore ${uni.abbr} Courses`;
  btn.addEventListener("click", () => {
    if (typeof openCoursesByUniversity === "function") {
      openCoursesByUniversity(uni.abbr);
    }
  });

  card.append(top, btn);
  return card;
}

function renderUniversitiesList() {
  const grid = document.getElementById("university-list-grid");
  const countEl = document.getElementById("universities-showing-count");
  if (!grid) return;

  const query = (document.getElementById("university-search-input")?.value || "").trim().toLowerCase();
  const typeVal = document.getElementById("university-type-filter")?.value || "all";
  const zoneVal = document.getElementById("university-zone-filter")?.value || "all";

  const filtered = nigerianUniversities.filter(uni => {
    if (typeVal !== "all" && uni.type.toLowerCase() !== typeVal) return false;
    if (zoneVal !== "all" && uni.zone.toLowerCase() !== zoneVal.toLowerCase()) return false;
    if (query) {
      const text = `${uni.name} ${uni.abbr} ${uni.state} ${uni.zone} ${uni.type} ${uni.faculties.join(" ")} ${uni.highlight}`.toLowerCase();
      if (!text.includes(query)) return false;
    }
    return true;
  });

  grid.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.style.color = "var(--text-muted)";
    empty.style.gridColumn = "1 / -1";
    empty.textContent = "No universities matched your search criteria.";
    grid.appendChild(empty);
  } else {
    filtered.forEach(uni => grid.appendChild(createUniversityCard(uni)));
  }

  if (countEl) {
    countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${nigerianUniversities.length}</strong> Nigerian Universities`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderUniversitiesList();

  const searchInput = document.getElementById("university-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", renderUniversitiesList);
  }
  ["university-type-filter", "university-zone-filter"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", renderUniversitiesList);
  });
});
