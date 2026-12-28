import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./campus-stories.css";

const stories = [
  {
    title: "Thực hành trên buồng lái",
    photo: "3.webp",
    href: "/dao-tao",
  },
  {
    title: "Mô phỏng đường sắt",
    photo: "lab.avif",
    href: "/nghien-cuu",
  },
  {
    title: "Đời sống sinh viên",
    photo: "uth-students.webp",
    href: "/doi-song-sinh-vien",
  },
];

export default function CampusStories() {
  return (
    <section className="campus-stories" aria-labelledby="campus-stories-title">
      <span className="eyebrow">Giảng đường và đời sống</span>
      <h2 id="campus-stories-title" className="font-headline">
        Khám phá UTH
      </h2>
      <div>
        {stories.map(({ title, photo, href }) => (
          <Link key={href} href={href}>
            <figure>
              <img
                src={"/uth/" + photo}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </figure>
            <span>
              {title} <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
