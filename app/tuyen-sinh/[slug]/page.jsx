import Reading from "@/components/layout/Reading";
import { courses, bulletin } from "@/features/admissions/data/courses";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return courses.map(({ slug }) => ({ slug }));
}
const find = (slug) => courses.find((item) => item.slug === slug);
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: find(slug)?.name + " | Tuyển sinh UTH" };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const item = find(slug);
  if (!item) notFound();
  const { name, description, track, code, score, level, source, location } =
    item;
  const similar = courses
    .filter(
      (x) =>
        x.slug !== slug &&
        x.level === level &&
        (code ? x.code.slice(0, 6) === code.slice(0, 6) : true),
    )
    .slice(0, 3);
  return (
    <Reading
      index={1}
      section={code || track}
      eyebrow={code ? "Đại học chính quy · 2026" : track}
      title={name}
      lead={description}
      related={[
        ["Tra chương trình khác", "/tuyen-sinh?he=" + level + "#chuong-trinh"],
        ...similar.map((x) => [
          x.name + (x.code ? " · " + x.code : ""),
          "/tuyen-sinh/" + x.slug,
        ]),
        ...(code
          ? [
              ["Tính học phí", "/hoc-phi"],
              ["Học bổng", "/hoc-bong"],
            ]
          : []),
        [
          "Liên hệ tư vấn",
          "/don-vi/" + (code ? 41 : level === "quocte" ? 52 : 43),
        ],
      ]}
      sources={
        code
          ? [
              ["Bảng điểm chuẩn đại học năm 2026", source],
              ["Thông tin tuyển sinh năm 2026", bulletin],
            ]
          : [["Giới thiệu chương trình của UTH", source]]
      }
    >
      {code ? (
        <>
          <h2>Thông tin xét tuyển</h2>
          <div className="fact-list">
            <p>
              Mã xét tuyển <span>{code}</span>
            </p>
            <p>
              Chương trình <span>{track}</span>
            </p>
            <p>
              Nơi học <span>{location}</span>
            </p>
            <p>
              Điểm chuẩn đợt đầu <span>{score} điểm</span>
            </p>
          </div>
          <p>
            Mức điểm này áp dụng cho phương thức xét tuyển kết hợp năm 2026. Khi
            so sánh, hãy kiểm tra đúng mã, nơi học và đợt xét tuyển.
          </p>
        </>
      ) : (
        <>
          <h2>Tìm hiểu trước khi đăng ký</h2>
          <p>
            {level === "quocte"
              ? "Hãy hỏi Viện Đào tạo và Hợp tác quốc tế về yêu cầu ngoại ngữ, điều kiện chuyển tiếp và học phí ở từng trường."
              : "Hãy đối chiếu ngành đã tốt nghiệp với điều kiện dự tuyển và hỏi Viện Đào tạo Sau đại học về học phần bổ sung, ngoại ngữ và hồ sơ nghiên cứu."}
          </p>
        </>
      )}
    </Reading>
  );
}
