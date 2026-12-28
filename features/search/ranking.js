import { normalize } from "@/utils/text";

export const types = [
  "Tất cả",
  "Đào tạo",
  "Đơn vị",
  "Tin và thông báo",
  "Dịch vụ",
  "Khác",
];
function category(url) {
  if (/^\/(tuyen-sinh|dao-tao|hoi-tuyen-sinh|hoc-phi|hoc-bong)/.test(url))
    return 1;
  if (url.startsWith("/don-vi")) return 2;
  if (/^\/(tin-tuc|thong-bao)/.test(url)) return 3;
  if (
    /^\/(dich-vu|huong-dan|tra-cuu-van-bang|sinh-vien)/.test(url) ||
    /portal\.ut|support\.ut/.test(url)
  )
    return 4;
  return 5;
}
export function buildRecords(searchIndex) {
  return [
    ["Tuyển sinh 2026", "/tuyen-sinh", "mã ngành điểm chuẩn"],
    ["Học phí và tín chỉ", "/hoc-phi", "ước tính"],
    ["Hướng dẫn sử dụng dịch vụ", "/huong-dan", "thủ tục sinh viên"],
    ["Hỏi về tuyển sinh", "/hoi-tuyen-sinh", "tư vấn soạn thư"],
    ["Danh bạ đơn vị", "/don-vi", "liên hệ điện thoại email"],
    ...searchIndex,
  ].map(([name, url, hints]) => ({
    name,
    url,
    searchable: normalize([name, hints].join(" ")),
    group: category(url),
    key: normalize(name),
  }));
}

// Keep the best match for each destination after ranking titles and keywords.
export function findResults(records, query, group = 0) {
  const term = normalize(query);
  const words = term.split(" ");
  const ranked = records.filter(
    (r) =>
      (!group || r.group === group) &&
      (!term || words.every((word) => r.searchable.includes(word))),
  );
  if (term) {
    const rank = (r) =>
      r.key === term
        ? 0
        : r.key.startsWith(term)
          ? 1
          : r.key.includes(term)
            ? 2
            : 3;
    ranked.sort((a, b) => rank(a) - rank(b));
  }
  const seen = new Set();
  const results = ranked.filter(({ url }) => !seen.has(url) && seen.add(url));
  return { term, results };
}
