const $ = (id) => document.getElementById(id);
const sections = {
  home: "홈",
  project: "프로젝트",
  study: "학습자료",
  task: "과제",
  portfolio: "포트폴리오",
};
const repo =
  "https://github.com/JSeong2024/MYPAUL-PYTHONEDU/tree/main/Classroom/PYTHON-2026-09/Intermediate/";
const guide = repo + "Lecture/Week-09/";
const nav = document.querySelector("header nav");
nav.innerHTML = Object.entries(sections)
  .map(([id, title]) => `<a href="#${id}">${title}</a>`)
  .join("");
const cards = [
  ["project", "프로젝트 개요 및 진행 자료"],
  ["task", "과제 및 제출 안내"],
  ["study", "수업 자료와 실습"],
  ["portfolio", "학생별 과제 및 프로젝트 결과물"],
];
const img = (id, cls = "") =>
  `<img class="${cls}" src="assets/${["goal", "check"].includes(id) ? id + ".png" : id + ".webp"}" alt="">`;
$("cards").innerHTML = cards
  .map(
    ([id, desc]) =>
      `<a class="card" href="#${id}">${img(id)}<span><b>${sections[id]}</b><small>${desc}</small></span><i aria-hidden="true">›</i></a>`,
  )
  .join("");
const parsed = materials.map((m) => {
  const el = document.createElement("div");
  el.innerHTML = m.body;
  return el;
});
const normalize = (text) => text.toLowerCase().replace(/\s+/g, " ").trim();
const entries = materials.map((m, i) => ({
  m,
  i,
  search: normalize(m.title + " " + m.desc + " " + parsed[i].textContent),
}));
entries.sort((a, b) =>
  Number(a.m.num) - Number(b.m.num) ||
  Number(a.m.kind === "과제") - Number(b.m.kind === "과제")
);
let filter = "전체",
  current = "home",
  selection = 0;
function matching(kind) {
  const q = normalize($("query").value);
  return entries.filter(
    ({ m, search }) =>
      (kind === "전체" || m.kind === kind) && search.includes(q),
  );
}
function rows(items, side = false) {
  return (
    items
      .map(
        ({ m, i }) =>
          `<a class="${side ? "side-row" : "row"}" ${selection === i && side ? 'aria-current="page"' : ""} href="#doc-${i}"><span>${m.num}</span>${side ? "" : `<span class="tag ${m.kind === "과제" ? "task" : ""}">${m.kind}</span>`}<span><b>${m.title}</b><small>${m.desc}</small></span><i aria-hidden="true">›</i></a>`,
      )
      .join("") || '<p role="status" class="empty">검색 결과가 없습니다. 다른 검색어를 입력해 보세요.</p>'
  );
}
function reserveHomeListHeight() {
  if (current !== "home") return;
  const list = $("rows");
  const measure = document.createElement("div");
  measure.className = "list-measure";
  measure.style.width = list.clientWidth + "px";
  measure.inert = true;
  measure.innerHTML = rows(entries);
  list.after(measure);
  list.style.minHeight = Math.ceil(measure.getBoundingClientRect().height) + "px";
  measure.remove();
}
function renderRows() {
  const items = matching(filter);
  $("clear-query").hidden = !$("query").value;
  if (current === "home") {
    $("rows").innerHTML = rows(items);
    if (!$("rows").style.minHeight) reserveHomeListHeight();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $("rows").animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 120 });
    }
  } else $("side-list").innerHTML = rows(items, true);
}
function renderList() {
  const kinds =
    current === "home" ? ["전체", "학습자료", "과제"] : [];
  $("tabs").hidden = kinds.length === 0;
  $("tabs").innerHTML = kinds
    .map(
      (k) =>
        `<button type="button" aria-pressed="${k === filter}" data-filter="${k}">${k}</button>`,
    )
    .join("");
  renderRows();
}
$("tabs").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  filter = button.dataset.filter;
  for (const tab of $("tabs").children)
    tab.setAttribute("aria-pressed", String(tab === button));
  renderRows();
});
$("query").addEventListener("input", () => {
  const list = $("page").querySelector(".list-disclosure");
  if (list) list.open = true;
  renderRows();
});
$("clear-query").addEventListener("click", () => {
  $("query").value = "";
  renderRows();
  $("query").focus();
});
$("skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  $("main").focus();
});
const box = (icon, title, body) =>
  `<div class="overview-card">${img(icon)}<div><h3>${title}</h3>${body}</div></div>`;
const banner = (title, subtitle = "") =>
  `<div class="hero compact"><h1>${title}</h1>${subtitle ? `<strong>${subtitle}</strong>` : ""}</div>`;
const project = () =>
  banner("File Manager", "파일 관리 프로그램 만들기") +
  `<h2 class="section-title">프로젝트 개요</h2><div class="overview">${box("project", "핵심 주제", "파일을 탐색하고 메모와 카테고리로 정리하는 프로그램 제작")}${box("goal", "학습 목표", "자료구조 설계, 검색과 분류, GUI 이벤트 처리 및 데이터 저장")}${box("check", "최종 결과물", "Python과 PySide6를 활용한 파일 관리 프로그램")}</div><h2 class="section-title">진행 일정</h2><p>2026.12.05 — 2027.01.03 · 개발 및 제출</p><p>2027.01.04 — 01.08 · 제출물 검토 및 피드백 준비</p><p>2027.01.09 · 12주차 최종 발표 및 피드백</p><div class="timeline">${[
    ["task", "기획 및 분석", "요구사항 이해"],
    ["study", "설계", "자료구조와 기능 설계"],
    ["check", "구현", "기능 구현 및 테스트"],
    ["portfolio", "완성 및 제출", "1월 3일까지 최종 점검 및 제출"],
  ]
    .map(([i, t, d]) => box(i, t, d))
    .join(
      "",
    )}</div><div class="two"><div class="panel"><h2>학습 흐름</h2><p>문제 이해 → 구조 설계 → 구현 → 점검 및 제출</p><a href="${guide}Project_Guide.md">프로젝트 가이드 보기 ↗</a></div><div class="panel"><h2>준비물 / 제출 안내</h2><p>로컬 Python 및 PySide6를 실행할 수 있는 컴퓨터</p><p>소스 코드, 실행 방법, 테스트 결과 및 실행에 필요한 파일을 준비하세요.</p><a href="${guide}Project_Guide.md">상세 제출 기준 ↗</a></div></div>`;
function relatedLink(i) {
  const related = materials[materials[i].related];
  return related
    ? `<hr><a href="#doc-${materials[i].related}">${related.kind} ${related.num} →</a>`
    : "";
}
function materialBody(i) {
  const m = materials[i];
  return `<small class="tag ${m.kind === "과제" ? "task" : ""}">${m.kind} ${m.num}</small><h2 class="material-title" tabindex="-1">${m.title}</h2>${m.body}${relatedLink(i)}`;
}
function assignment(i) {
  const m = materials[i];
  const source = parsed[i].cloneNode(true);
  const heads = [...source.querySelectorAll("h2")];
  const split = heads.find((h) => h.textContent.trim() === "실행 점검");
  if (!split) return materialBody(i);
  split.insertAdjacentHTML("afterbegin", img("check", "section-icon"));
  const right = document.createElement("div");
  let node = split;
  while (node) {
    const next = node.nextSibling;
    right.append(node);
    node = next;
  }
  return `<div class="assignment"><div class="panel task-brief"><small class="tag task">과제 ${m.num}</small><h2 class="material-title" tabindex="-1">${m.title}</h2>${source.innerHTML}</div><div class="panel task-check">${right.innerHTML}${relatedLink(i)}</div></div>`;
}
function enhanceReading() {
  const reader = $("page").querySelector(".reader");
  if (!reader) return;
  for (const table of reader.querySelectorAll("table")) {
    const wrapper = document.createElement("div");
    wrapper.className = "table-scroll";
    table.before(wrapper);
    wrapper.append(table);
    if (table.scrollWidth > wrapper.clientWidth) {
      wrapper.tabIndex = 0;
      wrapper.setAttribute("role", "region");
      wrapper.setAttribute("aria-label", "표 가로 스크롤");
    }
  }
  for (const block of reader.querySelectorAll("pre.python")) {
    const label = document.createElement("div");
    label.className = "code-header";
    label.textContent = "Python";
    block.before(label);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "코드 복사";
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(block.textContent);
        button.textContent = "복사 완료";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(block);
        const selected = window.getSelection();
        selected.removeAllRanges();
        selected.addRange(range);
        button.textContent = "선택됨 · Ctrl+C";
      }
    });
    label.append(button);
  }
  const sameKind = entries.filter(({ m }) => m.kind === sections[current]);
  const position = sameKind.findIndex(({ i }) => i === selection);
  const neighbors = [sameKind[position - 1], sameKind[position + 1]];
  const navigation = document.createElement("nav");
  navigation.className = "material-navigation";
  navigation.setAttribute("aria-label", "자료 이동");
  neighbors.forEach((item, index) => {
    if (!item) return;
    const link = document.createElement("a");
    link.href = "#doc-" + item.i;
    link.textContent = index === 0 ? "← 이전" : "다음 →";
    link.setAttribute("aria-label", link.textContent + ": " + item.m.title);
    link.className = index === 0 ? "previous-material" : "next-material";
    navigation.append(link);
  });
  reader.append(navigation);
}
function renderPortfolio() {
  const base = "https://github.com/JSeong2024/MYPAUL-PYTHONEDU/tree/main/Portfolio/";
  $("page").innerHTML = banner(sections.portfolio) +
    `<div class="portfolio-intro panel"><div><h2>학생 포트폴리오</h2><p>수강생이 수행한 과제와 프로젝트 결과물을 소개합니다. 학생별 보고서, 소스 코드 및 실행 화면을 확인할 수 있습니다.</p></div><a class="cta" href="${base}">GitHub 포트폴리오 ↗</a></div>
    <h2 class="section-title">포트폴리오 목록</h2><div id="portfolio-list" class="portfolio-grid"></div>
    <p class="portfolio-note">공개에 동의한 수강생의 결과물만 게시합니다. 각 결과물의 저작권은 작성자에게 있습니다.</p>`;
  const list = $("portfolio-list");
  if (!portfolios.length) {
    list.className = "panel empty portfolio-empty";
    list.textContent = "아직 등록된 포트폴리오가 없습니다.";
    return;
  }
  for (const student of portfolios) {
    const link = document.createElement("a");
    link.className = "panel portfolio-card";
    link.href = base + encodeURIComponent(student.folder) + "/" + encodeURIComponent(student.course) + "/";
    const name = document.createElement("h3");
    name.textContent = student.name;
    const summary = document.createElement("p");
    summary.textContent = student.summary;
    const action = document.createElement("span");
    action.textContent = "포트폴리오 보기 →";
    link.append(name, summary, action);
    list.append(link);
  }
}
function route() {
  const toolbar = document.querySelector(".tools");
  $("listing").parentElement.after(toolbar);
  let id = location.hash.slice(1) || "home";
  // Preserve access from previously shared showcase links.
  if (id === "showcase") {
    id = "portfolio";
    history.replaceState(null, "", "#portfolio");
  }
  const requested = /^doc-\d+$/.test(id) ? Number(id.slice(4)) : -1;
  const doc = materials[requested] ? requested : -1;
  const previous = current;
  if (doc < 0 && !Object.hasOwn(sections, id)) id = "home";
  current = doc < 0 ? id : materials[doc].kind === "과제" ? "task" : "study";
  if (doc >= 0) selection = doc;
  else
    selection = entries.find(({ m }) => m.kind === sections[current])?.i ?? -1;
  for (const link of nav.children) {
    if (link.hash === "#" + current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  $("landing").hidden = current !== "home";
  $("catalog").hidden = current !== "home";
  $("page").hidden = current === "home";
  $("page").classList.toggle("task-page", current === "task");
  if (previous !== current) {
    $("query").value = "";
    filter = current === "home" ? "전체" : sections[current];
  }
  if (current === "project") $("page").innerHTML = project();
  else if (current === "portfolio") renderPortfolio();
  else if (current === "study" || current === "task") {
    $("page").innerHTML =
      banner(sections[current]) +
      `<div class="reading"><aside class="panel"><details class="list-disclosure" open><summary>${sections[current]} 목록</summary><div id="side-list"></div></details><a class="jump-reader" href="#reading-content">본문으로 이동 ↓</a></aside><article id="reading-content" tabindex="-1" class="reader ${current === "task" ? "task-reader" : ""}">${selection < 0 ? '<p class="empty">등록된 자료가 없습니다.</p>' : current === "task" ? assignment(selection) : materialBody(selection)}</article></div>`;
    $("page").querySelector(".hero").after(toolbar);
    renderList();
    enhanceReading();
    if (matchMedia("(max-width: 720px)").matches && doc >= 0)
      $("page").querySelector(".list-disclosure").open = false;
    $("page")
      .querySelector(".jump-reader")
      .addEventListener("click", (event) => {
        event.preventDefault();
        $("reading-content").focus();
        $("reading-content").scrollIntoView({ block: "start" });
      });
  } else {
    $("page").replaceChildren();
    renderList();
  }
  document.title =
    (doc < 0 ? sections[id] : materials[doc].title) + " · ONEUL Classroom";
  if (doc >= 0) {
    $("reading-content").focus({ preventScroll: true });
    $("reading-content").scrollIntoView({ block: "start" });
  } else window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
let measuredWidth = 0;
const listObserver = new ResizeObserver(([entry]) => {
  const width = entry.contentRect.width;
  if (width > 0 && width !== measuredWidth) reserveHomeListHeight();
  measuredWidth = width;
});
listObserver.observe($("rows"));
route();
document.fonts.ready.then(reserveHomeListHeight);
