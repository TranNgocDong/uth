import Reading from "../../ui/Reading";
import { units, unitPath, directoryLabels } from "../../records";
import help from "../../unit-help.json";
import { notFound } from "next/navigation";
export const dynamicParams = false;
const getUnit = (slug) =>
  units.find((u) => unitPath(u.id) === "/don-vi/" + slug);
export function generateStaticParams() {
  return units.map((u) => ({ slug: unitPath(u.id).split("/").pop() }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: getUnit(slug)?.title + " | UTH" };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const unit = getUnit(slug);
  if (!unit) notFound();
  const { title, description, category, phone, email, source, url } = unit;
  const { help: note, related } = help[slug];
  return (
    <Reading
      action={slug === "42" ? ["Mở thư viện UTH", url] : undefined}
      index={2}
      section={directoryLabels[category]}
      title={title}
      lead={description}
      sources={[
        ["Thông tin từ " + new URL(source).hostname, source],
        ["Trang đơn vị trên hệ thống UTH", url],
      ]}
      related={[
        ...related,
        ["Cùng nhóm đơn vị", "/don-vi?nhom=" + (category + 1)],
      ]}
    >
      <h2>Trước khi liên hệ</h2>
      <p>{note}</p>
      <h2 id="lien-he">Liên hệ</h2>
      <div className="fact-list">
        {phone && (
          <a href={"tel:" + phone.replace(/\D/g, "")}>
            Điện thoại <span>{phone}</span>
          </a>
        )}
        {email && (
          <a href={"mailto:" + email}>
            Email <span>{email}</span>
          </a>
        )}
        {!phone && !email && (
          <>
            <p>Nhờ Văn thư UTH chuyển yêu cầu đến {title}.</p>
            <a href="tel:02838991373">
              Văn thư trường <span>028 3899 1373</span>
            </a>
          </>
        )}
      </div>
    </Reading>
  );
}
