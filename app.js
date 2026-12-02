const GRADE_ORDER = ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"];
const TYPE_CLASS = {
  国家课: "",
  知识点微课包: "is-micro",
  精品课: "is-elite",
};

const BOOK_ID_ALIASES = {
  "ce032a22-7d96-4c36-b19c-f5cb8548a10e":
    "208f77e0-0d63-4ca2-8a4c-86af05dd72de",
  "513c534a-9f5d-4880-8a6b-2bbb069040fe":
    "39d25324-a03d-4c79-94ca-1d45f3282f65",
  "31b6e70f-46d8-43b2-8ca6-2ebb6f010cbc":
    "948ac1e5-1586-4ca7-b0d5-14f6e52583b9",
};

function bilibiliSearch(keyword) {
  return `https://search.bilibili.com/all?keyword=${encodeURIComponent(keyword)}`;
}

const BILIBILI_SUPPLEMENTS = {
  "208f77e0-0d63-4ca2-8a4c-86af05dd72de": {
    heading: "B站新版四上补充",
    note: "以下均为免充电视频。用户提供的 64 集合集为 2025 年旧版课程，可作旧版参考；新版第四至第六单元按单元提供免费单课与普通搜索。",
    links: [
      {
        badge: "用户提供 · 免费",
        meta: "64 集 · 旧版",
        title: "2025 新版小学数学四年级上册名师课程",
        description: "含习题与课后作业；分集仍按旧版章节顺序编排，作为旧版参考。",
        url: "https://www.bilibili.com/video/BV1k4HxzjENJ/",
      },
      {
        badge: "免费短课",
        meta: "3:23",
        title: "新人教四上 4.1 加法模型｜AI 情景课件",
        description: "快速概览新版“加法模型”这一节。",
        url: "https://www.bilibili.com/video/BV11ybL6bEon/",
      },
      {
        badge: "免费示范课",
        meta: "45:12",
        title: "2026 新人教版四上《单式条形统计图》",
        description: "对应新版第六单元，完整示范课。",
        url: "https://www.bilibili.com/video/BV1A7sB6kExf/",
      },
      {
        badge: "免费公开课",
        meta: "综合与实践",
        title: "《寻找宝藏》公开课（最佳课堂）",
        description: "对应新版“寻找宝藏”主题活动。",
        url: "https://www.bilibili.com/video/BV1fdVrzAEFc/",
      },
      {
        badge: "定向搜索",
        meta: "普通搜索",
        title: "搜索四上“平行四边形和梯形”等剩余免费课程",
        description: "没有预选任何充电专属视频。",
        url: bilibiliSearch(
          "2026新教材 人教版 四年级上册 平行四边形和梯形 免费课程",
        ),
      },
    ],
  },
  "39d25324-a03d-4c79-94ca-1d45f3282f65": {
    heading: "B站新版五上补充",
    note: "以下合集均已核验为非充电专属。64 集合集按传统五上顺序编排，含“位置、简易方程、植树问题”等章节，与本页新版目录不完全一致，作为补充使用。",
    links: [
      {
        badge: "用户提供 · 免费",
        meta: "64 集",
        title: "小学数学五年级上册：2026 最新版名师课程",
        description: "含习题与课后作业，按传统五上顺序编排，可配合新版目录交叉学习。",
        url: "https://www.bilibili.com/video/BV1UHTq6MEeH/",
      },
      {
        badge: "免费合集",
        meta: "34 集",
        title: "2026 新教材人教版五年级上册课本同步课",
        description: "免充电，覆盖观察组合体、小数乘除、图形运动、用字母表示数等。",
        url: "https://www.bilibili.com/video/BV16N4H6YEaM/",
      },
      {
        badge: "定向搜索",
        meta: "普通搜索",
        title: "搜索五上多边形面积、可能性等剩余免费课程",
        description: "合集未覆盖的单元可按关键词继续查找。",
        url: bilibiliSearch(
          "2026新教材 人教版 五年级上册 多边形面积 可能性 免费课程",
        ),
      },
    ],
  },
  "948ac1e5-1586-4ca7-b0d5-14f6e52583b9": {
    heading: "B站新版六上补充",
    note: "以下合集均已核验为非充电专属。用户提供的 77 集合集按旧版六上顺序编排，可作旧版参考；另一合集覆盖本页新版主要数学单元。",
    links: [
      {
        badge: "用户提供 · 免费",
        meta: "77 集 · 旧版",
        title: "人教版小学六年级数学上册同步课程",
        description: "按旧版六上顺序编排，覆盖分数乘除、比、圆、百分数、扇形统计图和数学广角。",
        url: "https://www.bilibili.com/video/BV1Naba6kEEz/",
      },
      {
        badge: "免费合集",
        meta: "54 集",
        title: "2026 新改版人教版六年级数学上册 + 下册",
        description: "上册覆盖确定位置、分数乘除、负数、圆和百分数，无需充电。",
        url: "https://www.bilibili.com/video/BV1KCuU66EcF/",
      },
      {
        badge: "定向搜索",
        meta: "普通搜索",
        title: "搜索“体育中的数学”“水是生命之源”等实践活动",
        description: "综合与实践活动和复习单元尚未找到稳定免费合集。",
        url: bilibiliSearch(
          "2026新教材 人教版 六年级上册 体育中的数学 水是生命之源 免费课程",
        ),
      },
    ],
  },
  "a0bd25a0-6a56-4235-8225-eab16c04e217": {
    heading: "B站新版四下检索",
    note: "新版下册尚未正式进入课堂周期。用户提供的 53 集合集为 2020 年旧版课程，可作旧版参考；新版内容仍建议通过定向搜索继续查找。",
    links: [
      {
        badge: "用户提供 · 免费",
        meta: "53 集 · 旧版",
        title: "人教版小学数学四年级下册（四年级数学）",
        description: "2020 年旧版课程，覆盖四则运算、运算定律、小数、三角形、图形运动等。",
        url: "https://www.bilibili.com/video/BV1ot4y1X7xF/",
      },
      {
        badge: "定向搜索",
        meta: "结果会更新",
        title: "搜索 2027 春人教版四年级数学下册新教材同步课",
        description: "不把旧版教材合集标记为新课改资源。",
        url: bilibiliSearch(
          "2027春 人教版 四年级数学下册 新教材 同步课",
        ),
      },
    ],
  },
  "f4184328-83db-4a43-8dab-bb9df75597a6": {
    heading: "B站新版五下检索",
    note: "新版下册尚未正式进入课堂周期。用户提供的合集为旧版五下顺序，可作旧版参考；其标题标为 58 集，B站接口当前返回 62 个分P。",
    links: [
      {
        badge: "用户提供 · 免费",
        meta: "58 集标注 · 旧版",
        title: "2026 新版小学数学五年级下册名师课程",
        description: "分集按旧版五下顺序编排，覆盖观察物体、因数倍数、长方体、分数和折线统计图。",
        url: "https://www.bilibili.com/video/BV1WKKt6vEVE/",
      },
      {
        badge: "定向搜索",
        meta: "结果会更新",
        title: "搜索 2027 春人教版五年级数学下册新教材同步课",
        description: "不把旧版教材合集标记为新课改资源。",
        url: bilibiliSearch(
          "2027春 人教版 五年级数学下册 新教材 同步课",
        ),
      },
    ],
  },
  "b7084be4-6fec-4073-86bc-9a2eafed88e0": {
    heading: "B站新版六下检索",
    note: "新版下册尚未正式进入课堂周期。用户提供的 77 集合集按旧版六下顺序编排，可作旧版参考；新版内容仍建议通过定向搜索继续查找。",
    links: [
      {
        badge: "用户提供 · 免费",
        meta: "77 集 · 旧版",
        title: "人教版小学六年级数学下册同步课程",
        description: "按旧版六下顺序编排，覆盖负数、百分数（二）、圆柱与圆锥、比例和整理复习。",
        url: "https://www.bilibili.com/video/BV1t5bv6QEmi/",
      },
      {
        badge: "定向搜索",
        meta: "结果会更新",
        title: "搜索 2027 春人教版六年级数学下册新教材同步课",
        description: "不把旧版教材合集标记为新课改资源。",
        url: bilibiliSearch(
          "2027春 人教版 六年级数学下册 新教材 同步课",
        ),
      },
    ],
  },
};

const state = {
  data: null,
  selectedBookId: null,
  mobileGrade: null,
  query: "",
  type: "all",
  openUnits: new Set(),
};

const elements = {
  bookNavigation: document.querySelector("#bookNavigation"),
  bookHeader: document.querySelector("#bookHeader"),
  unitList: document.querySelector("#unitList"),
  resultSummary: document.querySelector("#resultSummary"),
  emptyState: document.querySelector("#emptyState"),
  searchInput: document.querySelector("#searchInput"),
  typeFilters: document.querySelector("#typeFilters"),
  collapseButton: document.querySelector("#collapseButton"),
  bilibiliSupplement: document.querySelector("#bilibiliSupplement"),
  metricBooks: document.querySelector("#metricBooks"),
  metricLessons: document.querySelector("#metricLessons"),
  metricComplete: document.querySelector("#metricComplete"),
  metricPending: document.querySelector("#metricPending"),
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlight(value, query) {
  const escaped = escapeHtml(value);
  if (!query.trim()) return escaped;
  const pattern = new RegExp(`(${escapeRegExp(escapeHtml(query.trim()))})`, "gi");
  return escaped.replace(pattern, "<mark>$1</mark>");
}

function refreshIcons() {
  window.lucide?.createIcons({
    attrs: {
      "stroke-width": 1.8,
      "aria-hidden": "true",
    },
  });
}

function getSelectedBook() {
  return state.data.books.find((book) => book.id === state.selectedBookId);
}

function allLessons(book) {
  return book.units.flatMap((unit) => unit.lessons);
}

function getBookStatus(book) {
  if (book.edition_status === "pending") {
    return { label: "待上架", className: "is-pending" };
  }
  if (book.edition_status === "legacy") {
    return { label: "旧版", className: "is-legacy" };
  }
  if (book.covered_unit_count < book.total_unit_count) {
    return { label: "分批更新", className: "is-partial" };
  }
  return { label: "完整", className: "" };
}

function getInitialBookId(data) {
  const requested = new URLSearchParams(window.location.search).get("book");
  if (requested && data.books.some((book) => book.id === requested)) {
    return requested;
  }
  const aliased = requested ? BOOK_ID_ALIASES[requested] : null;
  if (aliased && data.books.some((book) => book.id === aliased)) {
    return aliased;
  }
  return data.books[0].id;
}

function updateMetrics() {
  const books = state.data.books;
  const lessons = books.flatMap(allLessons);
  const complete = books.filter(
    (book) =>
      book.edition_status === "new" &&
      book.covered_unit_count === book.total_unit_count,
  ).length;
  const pending = books.filter((book) => book.edition_status === "pending").length;
  const pendingNewEdition = books.filter(
    (book) =>
      book.edition_status === "pending" ||
      book.new_partial_edition_status === "pending",
  ).length;

  elements.metricBooks.textContent = String(books.length);
  elements.metricLessons.textContent = String(lessons.length);
  elements.metricComplete.textContent = String(complete);
  elements.metricPending.textContent = String(pendingNewEdition || pending);
}

function renderBookNavigation() {
  let order = 0;
  const groups = GRADE_ORDER.map((grade) => {
    const books = state.data.books.filter((book) => book.grade === grade);
    if (!books.length) return "";

    const links = books
      .map((book) => {
        order += 1;
        const status = getBookStatus(book);
        const coverage =
          book.edition_status === "pending"
            ? "新版待上架"
            : `${book.edition_status === "legacy" ? "平台旧版 · " : ""}${book.covered_unit_count}/${book.total_unit_count} 单元 · ${book.lesson_count} 节`;
        const isActive = book.id === state.selectedBookId;
        return `
          <button
            class="book-link${isActive ? " is-active" : ""}"
            type="button"
            data-book-id="${escapeHtml(book.id)}"
            aria-current="${isActive ? "page" : "false"}"
          >
            <span class="book-order">${String(order).padStart(2, "0")}</span>
            <span class="book-link-copy">
              <strong>${escapeHtml(book.volume)}</strong>
              <small>${escapeHtml(coverage)}</small>
            </span>
            <span
              class="book-status ${status.className}"
              title="${status.label}"
              aria-label="${status.label}"
            ></span>
          </button>
        `;
      })
      .join("");

    return `
      <section class="grade-group" aria-label="${escapeHtml(grade)}">
        <p class="grade-label">${escapeHtml(grade)}</p>
        ${links}
      </section>
    `;
  }).join("");

  const gradeCards = GRADE_ORDER.map((grade) => {
    const books = state.data.books.filter((book) => book.grade === grade);
    const lessonCount = books.reduce((total, book) => total + book.lesson_count, 0);
    const isActive = state.mobileGrade === grade;
    return `
      <button
        class="grade-choice${isActive ? " is-active" : ""}"
        type="button"
        data-grade="${escapeHtml(grade)}"
        aria-pressed="${isActive}"
      >
        <strong>${escapeHtml(grade)}</strong>
        <small>${books.length} 册 · ${lessonCount} 节</small>
      </button>
    `;
  }).join("");

  const gradeBooks = state.data.books.filter(
    (book) => book.grade === state.mobileGrade,
  );
  const volumeChoices = gradeBooks
    .map((book) => {
      const isActive = book.id === state.selectedBookId;
      const status = getBookStatus(book);
      return `
        <button
          class="volume-choice${isActive ? " is-active" : ""}"
          type="button"
          data-book-id="${escapeHtml(book.id)}"
          aria-pressed="${isActive}"
        >
          <span>${escapeHtml(book.volume)}</span>
          <small>${escapeHtml(status.label)} · ${book.lesson_count} 节</small>
        </button>
      `;
    })
    .join("");

  elements.bookNavigation.innerHTML = `
    <div class="desktop-book-groups">${groups}</div>
    <div class="mobile-grade-picker" aria-label="选择年级">${gradeCards}</div>
    <div class="mobile-volume-picker" aria-label="选择上下册">${volumeChoices}</div>
  `;
  elements.bookNavigation.querySelectorAll("[data-book-id]").forEach((button) => {
    button.addEventListener("click", () => selectBook(button.dataset.bookId));
  });
  elements.bookNavigation.querySelectorAll("[data-grade]").forEach((button) => {
    button.addEventListener("click", () => selectGrade(button.dataset.grade));
  });
}

function renderBookHeader(book) {
  const status = getBookStatus(book);
  const isPending = book.edition_status === "pending";
  const isLegacy = book.edition_status === "legacy";
  const coverage =
    isPending || !book.total_unit_count
      ? 0
      : Math.round((book.covered_unit_count / book.total_unit_count) * 100);
  const pageLink = isPending ? book.legacy_reference_url : book.page_url;
  const pageLabel = isPending || isLegacy ? "旧版课程页" : "教材课程页";

  elements.bookHeader.innerHTML = `
    <div class="book-head-top">
      <div class="book-title-wrap">
        <span class="edition-badge${isPending ? " is-pending" : ""}${isLegacy ? " is-legacy" : ""}">
          ${escapeHtml(book.edition_label)}
        </span>
        <h2>${escapeHtml(book.grade)}${escapeHtml(book.volume)}</h2>
        <p class="book-source">${escapeHtml(book.title)}</p>
      </div>
      <div class="book-overview">
        <div class="header-actions">
          <a class="text-button" href="${escapeHtml(pageLink)}" target="_blank" rel="noreferrer">
            <i data-lucide="external-link"></i>
            ${pageLabel}
          </a>
        </div>
        <div class="book-stats">
          <span class="book-stat"><strong>${isPending ? "—" : book.covered_unit_count}</strong>${isLegacy ? "旧版单元" : "已上架单元"}</span>
          <span class="book-stat"><strong>${book.lesson_count}</strong>含视频课程包</span>
          <span class="book-stat"><strong>${book.video_count}</strong>视频资源</span>
          <span class="book-stat">${
            isLegacy
              ? '<span class="book-stat-status">旧版</span>'
              : `<strong>${status.label}</strong>`
          }当前状态</span>
        </div>
        ${
          isPending
            ? ""
            : `
              <div class="coverage">
                <div class="coverage-copy">
                  <span>${isLegacy ? "旧版课程覆盖进度" : "新版课程覆盖进度"}</span>
                  <span>${book.covered_unit_count}/${book.total_unit_count} 个单元或活动</span>
                </div>
                <div class="coverage-track">
                  <div class="coverage-value" style="width: ${coverage}%"></div>
                </div>
              </div>
            `
        }
      </div>
    </div>
  `;
}

function lessonMatches(lesson, query, type) {
  if (type !== "all" && lesson.resource_type_name !== type) return false;
  if (!query) return true;

  const searchable = [
    lesson.chapter_title,
    lesson.title,
    lesson.unit_title,
    lesson.resource_type_name,
    ...(lesson.teacher_names ?? []),
  ]
    .join(" ")
    .toLowerCase();

  return searchable.includes(query);
}

function getFilteredUnits(book) {
  const query = state.query.trim().toLowerCase();
  return book.units
    .map((unit) => ({
      ...unit,
      lessons: unit.lessons.filter((lesson) =>
        lessonMatches(lesson, query, state.type),
      ),
    }))
    .filter((unit) => unit.lessons.length > 0);
}

function typeBadgeClass(type) {
  return TYPE_CLASS[type] ?? "";
}

function renderBilibiliSupplement(book, hasActiveFilter) {
  const supplement = BILIBILI_SUPPLEMENTS[book.id];
  if (!supplement || hasActiveFilter) {
    elements.bilibiliSupplement.hidden = true;
    elements.bilibiliSupplement.innerHTML = "";
    return;
  }

  elements.bilibiliSupplement.hidden = false;
  elements.bilibiliSupplement.innerHTML = `
    <div class="bilibili-heading">
      <span class="bilibili-mark">B站</span>
      <div>
        <h3>${escapeHtml(supplement.heading)}</h3>
        <p>${escapeHtml(supplement.note)}</p>
      </div>
    </div>
    <div class="bilibili-links">
      ${supplement.links
        .map(
          (link) => `
            <a
              class="bilibili-link${link.badge.startsWith("用户提供") ? " is-user-provided" : ""}"
              href="${escapeHtml(link.url)}"
              target="_blank"
              rel="noreferrer"
            >
              <span class="bilibili-link-copy">
                <span class="bilibili-link-top">
                  <span class="bilibili-link-badge">${escapeHtml(link.badge)}</span>
                  <span class="bilibili-link-meta">${escapeHtml(link.meta)}</span>
                </span>
                <strong>${escapeHtml(link.title)}</strong>
                <small>${escapeHtml(link.description)}</small>
              </span>
              <i data-lucide="external-link"></i>
            </a>
          `,
        )
        .join("")}
    </div>
  `;
  refreshIcons();
}

function renderLesson(lesson, isLegacy = false) {
  const typeClass = typeBadgeClass(lesson.resource_type_name);
  const teacher = lesson.teacher_names?.join("、") || "教师信息未标注";
  const fallbackSymbol = lesson.chapter_title?.match(/\d/)?.[0] ?? "∑";

  return `
    <article class="lesson-row">
      <div class="lesson-cover">
        <img
          src="${escapeHtml(lesson.thumbnail)}"
          alt="${escapeHtml(lesson.chapter_title)}视频封面"
          loading="lazy"
          referrerpolicy="no-referrer"
        />
        <span class="lesson-cover-fallback" aria-hidden="true">${escapeHtml(fallbackSymbol)}</span>
      </div>
      <div class="lesson-body">
        <div class="lesson-meta-top">
          <span class="type-badge ${typeClass}">${escapeHtml(lesson.resource_type_name)}</span>
          ${isLegacy ? '<span class="legacy-badge">旧版</span>' : ""}
          <span class="meta-badge">${escapeHtml(lesson.duration || "时长未标")}</span>
          <span class="meta-badge">${escapeHtml(lesson.size || "大小未标")}</span>
        </div>
        <h3 class="lesson-title">${highlight(lesson.chapter_title || lesson.title, state.query)}</h3>
        <div class="lesson-sub">
          <span class="teacher">
            <i data-lucide="user-round"></i>
            ${highlight(teacher, state.query)}
          </span>
          <span>
            <i data-lucide="clock-3"></i>
            ${escapeHtml(lesson.duration || "—")}
          </span>
        </div>
      </div>
      <a
        class="play-button"
        href="${escapeHtml(lesson.page_url)}"
        target="_blank"
        rel="noreferrer"
        aria-label="播放 ${escapeHtml(lesson.chapter_title)}"
      >
        <i data-lucide="play"></i>
        播放
      </a>
    </article>
  `;
}

function renderUnits() {
  const book = getSelectedBook();
  const filteredUnits = getFilteredUnits(book);
  const isPending = book.edition_status === "pending";
  const isLegacy = book.edition_status === "legacy";
  const hasActiveFilter = Boolean(state.query.trim()) || state.type !== "all";
  const lessonCount = filteredUnits.reduce(
    (total, unit) => total + unit.lessons.length,
    0,
  );

  renderBookHeader(book);
  renderBilibiliSupplement(book, hasActiveFilter);
  updateCollapseButton(filteredUnits);

  if (isPending) {
    elements.unitList.innerHTML = "";
    elements.resultSummary.innerHTML = "<span>新版课程资源尚未上架</span><strong>0 节</strong>";
    renderEmptyState({
      icon: "calendar-clock",
      title: "新版视频尚未上架",
      description:
        "该册按目录说明于 2027 春季进入新版周期。当前页面不混列旧版课程，旧版课程页可在右上角打开。",
      action: "",
    });
    refreshIcons();
    return;
  }

  elements.resultSummary.innerHTML = `
    <span>
      ${hasActiveFilter ? "筛选结果" : isLegacy ? "平台官方旧版课程" : "当前册课程"}
      · <strong>${filteredUnits.length}</strong> 个单元
    </span>
    <strong>${lessonCount} 节视频</strong>
  `;

  if (!filteredUnits.length) {
    elements.unitList.innerHTML = "";
    renderEmptyState({
      icon: "search-x",
      title: "没有匹配的课程",
      description: "换一个关键词，或切换课程类型后再试。",
      action: '<button class="text-button" id="resetFilters" type="button">清除筛选</button>',
    });
    document.querySelector("#resetFilters")?.addEventListener("click", resetFilters);
    refreshIcons();
    return;
  }

  elements.emptyState.hidden = true;
  elements.unitList.innerHTML = filteredUnits
    .map((unit, index) => {
      const isOpen =
        Boolean(state.query.trim()) ||
        state.openUnits.has(unit.unit_id || unit.unit_title);
      return `
        <section class="unit-section${isOpen ? " is-open" : ""}" data-unit-key="${escapeHtml(
          unit.unit_id || unit.unit_title,
        )}">
          <button class="unit-toggle" type="button" aria-expanded="${isOpen}">
            <span class="unit-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="unit-title">${highlight(unit.unit_title, state.query)}</span>
            <span class="unit-meta">${unit.lessons.length} 节视频</span>
            <i data-lucide="chevron-down"></i>
          </button>
          <div class="lesson-list">
            ${unit.lessons.map((lesson) => renderLesson(lesson, isLegacy)).join("")}
          </div>
        </section>
      `;
    })
    .join("");

  if (isLegacy) {
    elements.unitList.insertAdjacentHTML(
      "afterbegin",
      '<div class="legacy-notice"><span class="legacy-badge">旧版</span><p>四至六年级暂无完整新版视频，以下链接到国家中小学智慧教育平台现有旧版同步课程。</p></div>',
    );
  }

  elements.unitList.querySelectorAll(".unit-toggle").forEach((button) => {
    button.addEventListener("click", () => toggleUnit(button));
  });

  elements.unitList.querySelectorAll(".lesson-cover img").forEach((image) => {
    image.addEventListener("error", () => {
      image.closest(".lesson-cover")?.classList.add("is-fallback");
    });
  });

  refreshIcons();
}

function updateCollapseButton(filteredUnits = []) {
  const searchActive = Boolean(state.query.trim());
  const hasOpenUnit =
    searchActive ||
    filteredUnits.some((unit) =>
      state.openUnits.has(unit.unit_id || unit.unit_title),
    );
  elements.collapseButton.innerHTML = `
    <i data-lucide="${hasOpenUnit ? "chevrons-up" : "chevrons-down"}"></i>
    <span class="sr-only">${
      searchActive ? "清除搜索并收起" : hasOpenUnit ? "全部收起" : "全部展开"
    }</span>
  `;
  elements.collapseButton.title = searchActive
    ? "清除搜索并收起"
    : hasOpenUnit
      ? "全部收起"
      : "全部展开";
  elements.collapseButton.dataset.mode = hasOpenUnit ? "collapse" : "expand";
  refreshIcons();
}

function toggleUnit(button) {
  if (state.query.trim()) {
    state.query = "";
    elements.searchInput.value = "";
  }
  const section = button.closest(".unit-section");
  const key = section.dataset.unitKey;
  const willOpen = !section.classList.contains("is-open");
  section.classList.toggle("is-open", willOpen);
  button.setAttribute("aria-expanded", String(willOpen));

  if (willOpen) {
    state.openUnits.add(key);
  } else {
    state.openUnits.delete(key);
  }

  updateCollapseButton(getFilteredUnits(getSelectedBook()));
}

function renderEmptyState({ icon, title, description, action }) {
  elements.emptyState.hidden = false;
  elements.emptyState.innerHTML = `
    <div class="empty-icon"><i data-lucide="${escapeHtml(icon)}"></i></div>
    <h3>${escapeHtml(title)}</h3>
    <p>${escapeHtml(description)}</p>
    ${action}
  `;
}

function resetFilters() {
  state.query = "";
  state.type = "all";
  elements.searchInput.value = "";
  elements.typeFilters.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.type === "all");
  });
  renderUnits();
}

function selectBook(bookId) {
  if (bookId === state.selectedBookId) return;
  state.selectedBookId = bookId;
  state.query = "";
  state.type = "all";
  elements.searchInput.value = "";
  elements.typeFilters.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.type === "all");
  });

  const book = getSelectedBook();
  state.mobileGrade = book.grade;
  const firstUnit = book.units[0];
  state.openUnits = new Set();
  if (firstUnit) {
    state.openUnits.add(firstUnit.unit_id || firstUnit.unit_title);
  }

  const url = new URL(window.location.href);
  url.searchParams.set("book", book.id);
  window.history.replaceState({}, "", url);

  renderBookNavigation();
  renderUnits();
  document.querySelector(".course-workspace")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function selectGrade(grade) {
  state.mobileGrade = grade;
  const gradeBooks = state.data.books.filter((book) => book.grade === grade);
  const nextBook =
    gradeBooks.find((book) => book.id === state.selectedBookId) ?? gradeBooks[0];
  if (!nextBook) return;

  const bookChanged = nextBook.id !== state.selectedBookId;
  if (bookChanged) {
    state.selectedBookId = nextBook.id;
    state.query = "";
    state.type = "all";
    elements.searchInput.value = "";
    elements.typeFilters.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.type === "all");
    });

    const firstUnit = nextBook.units[0];
    state.openUnits = new Set();
    if (firstUnit) {
      state.openUnits.add(firstUnit.unit_id || firstUnit.unit_title);
    }

    const url = new URL(window.location.href);
    url.searchParams.set("book", nextBook.id);
    window.history.replaceState({}, "", url);
  }

  renderBookNavigation();
  if (bookChanged) renderUnits();
}

function bindEvents() {
  elements.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderUnits();
  });

  elements.typeFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-type]");
    if (!button) return;
    state.type = button.dataset.type;
    elements.typeFilters.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip === button);
    });
    renderUnits();
  });

  elements.collapseButton.addEventListener("click", () => {
    const book = getSelectedBook();
    const units = getFilteredUnits(book);
    if (elements.collapseButton.dataset.mode === "expand") {
      state.openUnits = new Set(
        units.map((unit) => unit.unit_id || unit.unit_title),
      );
    } else {
      state.query = "";
      elements.searchInput.value = "";
      state.openUnits.clear();
    }
    renderUnits();
  });

  document.addEventListener("keydown", (event) => {
    const tagName = document.activeElement?.tagName;
    if (
      event.key === "/" &&
      tagName !== "INPUT" &&
      tagName !== "TEXTAREA" &&
      !event.metaKey &&
      !event.ctrlKey
    ) {
      event.preventDefault();
      elements.searchInput.focus();
    }

    if (event.key === "Escape" && document.activeElement === elements.searchInput) {
      resetFilters();
      elements.searchInput.blur();
    }
  });
}

async function initialize() {
  elements.bookHeader.innerHTML = '<div class="loading-state">正在读取课程索引</div>';

  try {
    const response = await fetch("./data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.data = await response.json();
    state.selectedBookId = getInitialBookId(state.data);
    state.mobileGrade = getSelectedBook().grade;

    const firstUnit = getSelectedBook().units[0];
    if (firstUnit) {
      state.openUnits.add(firstUnit.unit_id || firstUnit.unit_title);
    }

    updateMetrics();
    renderBookNavigation();
    bindEvents();
    renderUnits();
  } catch (error) {
    elements.bookHeader.innerHTML = "";
    renderEmptyState({
      icon: "triangle-alert",
      title: "课程数据读取失败",
      description: "请确认 data.json 与 index.html 位于同一目录，并通过本地服务器打开页面。",
      action: "",
    });
    refreshIcons();
    console.error(error);
  }
}

initialize();
