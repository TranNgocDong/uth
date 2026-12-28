import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Plus } from "lucide-react";
import { fields, sectionLinks, images } from "./topicConfig";
import topics from "./topics.json";
import { campuses } from "@/features/campuses/campuses";
import { Tuition } from "@/features/admissions/Tuition";
import { CourseGroups, Milestones, Reports } from "./TopicExplorers";
import "./topics.css";

function Directions({ sections }) {
  return (
    <section
      className="campus-places"
      id="chi-duong"
      aria-labelledby="directions-title"
    >
      <h2 id="directions-title">Chỉ đường đến các cơ sở</h2>
      <ul>
        {campuses.map(({ name, address, href }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <MapPin size={19} aria-hidden="true" />
              <span>
                <b>{name}</b>
                {address}
              </span>
              <span className="map-out">Google Maps</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <Explanations sections={sections} />
    </section>
  );
}

function More({ link }) {
  if (!link) return null;
  const [text, href] = link;
  return href.startsWith("/") ? (
    <Link className="topic-action" href={href}>
      {text} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  ) : (
    <a
      className="topic-action"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {text} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function Explanations({ sections, slug }) {
  return (
    <div className="topic-questions">
      {sections.map(({ heading, text }, i) => (
        <details key={heading} open={i === 0 && !!slug && slug !== "hoc-phi"}>
          <summary>
            {heading}
            <Plus size={18} aria-hidden="true" />
          </summary>
          <div>
            <p>{text}</p>
            <More link={sectionLinks[slug]?.[i]} />
          </div>
        </details>
      ))}
    </div>
  );
}

export default function TopicContent({ slug }) {
  const { sections, sources } = topics[slug];
  if (slug === "lich-su") return <Milestones sections={sections} />;
  if (slug === "co-so-vat-chat") return <Directions sections={sections} />;
  if (slug === "thong-tin-cong-khai") {
    return (
      <Reports
        sections={sections}
        archiveUrl={sources[0][1]}
        employmentUrl={topics["phu-huynh"].sources[2][1]}
      />
    );
  }
  if (["phu-huynh", "hoc-phi", "hoc-bong"].includes(slug)) {
    return (
      <>
        {slug === "hoc-phi" && <Tuition />}
        <Explanations sections={sections} slug={slug} />
      </>
    );
  }

  const [image, caption] = images[slug] || [];
  return (
    <>
      {slug === "dao-tao" && <CourseGroups groups={fields} />}
      {slug === "hoi-dong-giao-su" && (
        <section className="council-files">
          <h2>Hồ sơ và kết quả xét tại trường</h2>
          <div className="topic-choices">
            <More link={["Năm 2025", sources[1][1]]} />
            <More link={["Năm 2024", sources[2][1]]} />
            <More link={["Các năm trước", sources[0][1]]} />
          </div>
        </section>
      )}
      {sections.map(({ heading, text }, i) => (
        <section className="topic-chapter" key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
          <More link={sectionLinks[slug]?.[i]} />
          {image && i === 0 && (
            <figure>
              <img src={image} alt={caption} loading="lazy" decoding="async" />
              <figcaption>{caption}</figcaption>
            </figure>
          )}
        </section>
      ))}
    </>
  );
}
