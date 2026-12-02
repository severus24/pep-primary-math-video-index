import { readFile, rename, writeFile } from "node:fs/promises";

const DATA_FILE = new URL("../data.json", import.meta.url);
const FILE_HOST = "https://s-file-1.ykt.cbern.com.cn/zxx";
const SITE_ROOT = "https://basic.smartedu.cn";

const LEGACY_BOOK_IDS = new Map([
  ["四年级-上册", "208f77e0-0d63-4ca2-8a4c-86af05dd72de"],
  ["四年级-下册", "a0bd25a0-6a56-4235-8225-eab16c04e217"],
  ["五年级-上册", "39d25324-a03d-4c79-94ca-1d45f3282f65"],
  ["五年级-下册", "f4184328-83db-4a43-8dab-bb9df75597a6"],
  ["六年级-上册", "948ac1e5-1586-4ca7-b0d5-14f6e52583b9"],
  ["六年级-下册", "b7084be4-6fec-4073-86bc-9a2eafed88e0"],
]);

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      Referer: `${SITE_ROOT}/`,
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0 Safari/537.36",
    },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${url}`);
  return response.json();
}

function flattenTree(nodes) {
  const flat = [];
  let nextOrder = 0;

  function walk(node, parent, unit, order) {
    const nodeOrder = order ?? nextOrder++;
    const currentUnit = unit ?? node;
    flat.push({
      ...node,
      parent_id: parent?.id ?? null,
      unit_id: currentUnit.id,
      unit_title: currentUnit.title,
      order: nodeOrder,
      is_leaf: !node.child_nodes?.length,
    });
    for (const child of node.child_nodes ?? []) {
      walk(child, node, currentUnit, nodeOrder);
    }
  }

  for (const node of nodes ?? []) walk(node, null, null, null);
  return flat;
}

function flattenRelationResources(value) {
  const resources = [];

  function walk(item) {
    if (Array.isArray(item)) {
      for (const child of item) walk(child);
      return;
    }
    if (!item || typeof item !== "object") return;
    if (item.resource_type_code && item.id && item.global_title) {
      resources.push(item);
    }
    for (const child of Object.values(item)) {
      if (child && typeof child === "object") walk(child);
    }
  }

  walk(value);
  return resources;
}

function getVideoResources(course) {
  const unique = new Map();
  for (const resource of flattenRelationResources(Object.values(course.relations ?? {}))) {
    if (
      ["micro_lesson_video", "assets_video"].includes(resource.resource_type_code) &&
      !unique.has(resource.id)
    ) {
      unique.set(resource.id, resource);
    }
  }
  return [...unique.values()];
}

function parseDuration(duration) {
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(duration ?? "");
  if (!match) return null;
  return (
    Number(match[1] ?? 0) * 3600 +
    Number(match[2] ?? 0) * 60 +
    Number(match[3] ?? 0)
  );
}

function formatDuration(seconds) {
  if (!seconds) return "";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  return hours
    ? `${hours}:${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`
    : `${minutes}:${String(rest).padStart(2, "0")}`;
}

function formatSize(bytes) {
  if (!bytes) return "";
  const megabytes = bytes / 1024 / 1024;
  return megabytes >= 1024
    ? `${(megabytes / 1024).toFixed(1)} GB`
    : `${Math.round(megabytes)} MB`;
}

function resolveChapter(course, treeMap) {
  return (course.chapter_paths ?? [])
    .map((path) => {
      const found = path
        .split("/")
        .filter(Boolean)
        .map((id) => treeMap.get(id))
        .filter(Boolean);
      return { score: found.length, leaf: found.at(-1) ?? null };
    })
    .sort((a, b) => b.score - a.score)[0]?.leaf ?? null;
}

async function loadLegacyBook(materialId) {
  const [detail, tree, partUrls] = await Promise.all([
    fetchJson(
      `${FILE_HOST}/ndrs/national_lesson/teachingmaterials/details/${materialId}.json`,
    ),
    fetchJson(`${FILE_HOST}/ndrv2/national_lesson/trees/${materialId}.json`),
    fetchJson(
      `${FILE_HOST}/ndrs/national_lesson/teachingmaterials/${materialId}/resources/parts.json`,
    ),
  ]);
  const parts = await Promise.all(partUrls.map(fetchJson));
  const courses = parts.flat();
  const flatTree = flattenTree(tree);
  const treeMap = new Map(flatTree.map((node) => [node.id, node]));
  const groups = new Map();

  for (const course of courses) {
    const videos = getVideoResources(course);
    if (!videos.length) continue;
    const leaf = resolveChapter(course, treeMap);
    const video = videos[0];
    const seconds = parseDuration(video.custom_properties?.duration);
    const bytes = Number(video.custom_properties?.size ?? 0);
    const chapterId = leaf?.id ?? "";
    const unitKey = leaf?.unit_id ?? "cross-unit";
    if (!groups.has(unitKey)) {
      groups.set(unitKey, {
        unit_id: leaf?.unit_id ?? null,
        unit_title: leaf?.unit_title ?? "跨单元／知识点微课",
        order: leaf?.order ?? Number.MAX_SAFE_INTEGER,
        lessons: [],
      });
    }
    groups.get(unitKey).lessons.push({
      activity_id: course.id,
      title: course.title,
      resource_type_code: course.resource_type_code,
      resource_type_name: course.resource_type_code_name,
      chapter_id: chapterId,
      chapter_title: leaf?.title ?? course.title,
      unit_id: leaf?.unit_id ?? null,
      unit_title: leaf?.unit_title ?? "跨单元／知识点微课",
      tree_order: leaf?.order ?? Number.MAX_SAFE_INTEGER,
      page_url:
        `${SITE_ROOT}/syncClassroom/classActivity?activityId=${encodeURIComponent(course.id)}` +
        `&chapterId=${encodeURIComponent(chapterId)}` +
        `&teachingmaterialId=${encodeURIComponent(materialId)}&fromPrepare=0`,
      video_count: videos.length,
      duration_seconds: seconds,
      duration: formatDuration(seconds),
      size_bytes: bytes,
      size: formatSize(bytes),
      teacher_names: course.teacher_list?.map((teacher) => teacher.name).filter(Boolean) ?? [],
      thumbnail:
        video.custom_properties?.thumbnails?.[0] ??
        course.custom_properties?.thumbnails?.[0] ??
        null,
      is_legacy: true,
    });
  }

  const units = [...groups.values()]
    .map((unit) => ({
      ...unit,
      lessons: unit.lessons.sort(
        (a, b) => a.tree_order - b.tree_order || a.title.localeCompare(b.title, "zh-CN"),
      ),
    }))
    .sort((a, b) => a.order - b.order);

  return {
    detail,
    tree,
    units,
    lessonCount: units.reduce((sum, unit) => sum + unit.lessons.length, 0),
    videoCount: units.reduce(
      (sum, unit) =>
        sum + unit.lessons.reduce((unitSum, lesson) => unitSum + lesson.video_count, 0),
      0,
    ),
  };
}

async function main() {
  const data = JSON.parse(await readFile(DATA_FILE, "utf8"));
  for (const book of data.books) {
    const materialId = LEGACY_BOOK_IDS.get(`${book.grade}-${book.volume}`);
    if (!materialId) continue;

    process.stdout.write(`Loading ${book.grade}${book.volume} legacy... `);
    const legacy = await loadLegacyBook(materialId);
    book.new_partial_units = book.units;
    book.new_partial_edition_status = book.edition_status;
    book.id = materialId;
    book.title = legacy.detail.title;
    book.edition_status = "legacy";
    book.edition_label = "平台旧版";
    book.updated_at = legacy.detail.update_time;
    book.page_url = `${SITE_ROOT}/syncClassroom/textBook/${encodeURIComponent(materialId)}`;
    book.legacy_reference_url = book.page_url;
    book.total_unit_count = legacy.tree.length;
    book.covered_unit_count = legacy.units.length;
    book.lesson_count = legacy.lessonCount;
    book.video_count = legacy.videoCount;
    book.legacy_units = legacy.units;
    book.units = legacy.units;
    process.stdout.write(`${legacy.lessonCount} lessons\n`);
  }

  const tempFile = `${DATA_FILE.pathname}.tmp`;
  await writeFile(tempFile, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await rename(tempFile, DATA_FILE);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
