"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Search as SearchIcon,
} from "lucide-react";
import {
  normalize,
  matches as isMatch,
  searchIndex,
  menuItems,
} from "../records";
import { portal } from "../content";
export function Icon({ children }) {
  return (
    <span aria-hidden="true" className="material-symbols-outlined">
      {children}
    </span>
  );
}
export function Theme() {
  const [night, set] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const sync = () => set(el.classList.contains("dark"));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return (
    <button
      aria-label="Đổi màu giao diện"
      aria-pressed={night}
      className="circle"
      onClick={() => {
        const on = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem("uth-theme", on ? "teal" : "cobalt");
        } catch {}
      }}
    >
      <Icon>{night ? "light_mode" : "dark_mode"}</Icon>
    </button>
  );
}
export function Navigation({ mobile = false }) {
  const [open, set] = useState(-1);
  return (
    <nav
      aria-label={mobile ? "Menu UTH (8 nhóm)" : "8 nhóm menu chính UTH"}
      className={mobile ? "drawer-nav" : "hub-nav max-w-7xl mx-auto px-6"}
      onMouseLeave={() => !mobile && set(-1)}
      onKeyDown={(e) => {
        if (e.key === "Escape") set(-1);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(-1);
      }}
    >
      <ul
        className={
          mobile
            ? "flex flex-col gap-2 text-title-md"
            : "flex justify-between gap-1 py-2 text-label-lg"
        }
      >
        {menuItems.map(({ label, href, items }, i) => {
          const title = mobile
            ? i + 1 + ". " + label + (i === 6 ? " (31)" : "")
            : label;
          return (
            <li
              key={label}
              className="relative"
              onPointerEnter={(e) => {
                if (!mobile && e.pointerType === "mouse") set(i);
              }}
            >
              {href ? (
                <Link href={href}>{title}</Link>
              ) : (
                <>
                  <button
                    aria-expanded={open === i}
                    onClick={(e) =>
                      set(
                        open === i &&
                          (mobile ||
                            !e.detail ||
                            e.nativeEvent.pointerType === "touch")
                          ? -1
                          : i,
                      )
                    }
                  >
                    {title}
                    <Icon>expand_more</Icon>
                  </button>
                  {open === i && (
                    <div
                      className={"submenu " + (i >= 5 ? "right-0" : "left-0")}
                    >
                      <ul data-lenis-prevent>
                        {items.map(([n, u], j) => (
                          <li
                            key={n + u + j}
                            style={{ "--delay": Math.min(j, 6) * 0.026 + "s" }}
                          >
                            <Link
                              href={u}
                              prefetch={false}
                              onClick={() => set(-1)}
                            >
                              {n}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
function Search() {
  const [q, set] = useState("");
  const matches = normalize(q)
    ? searchIndex
        .filter(([n, , keywords]) => isMatch(q, n, keywords))
        .sort(
          ([a], [b]) =>
            Number(normalize(b).includes(normalize(q))) -
            Number(normalize(a).includes(normalize(q))),
        )
    : [
        ["Cổng sinh viên", portal],
        ["Tuyển sinh 2026", "/tuyen-sinh"],
        ["Hướng dẫn sinh viên", "/dich-vu#huong-dan"],
        ["Danh bạ 31 đơn vị", "/don-vi"],
        ["Thông báo mới", "/thong-bao"],
      ];
  return (
    <>
      <input
        autoFocus
        type="search"
        className="field"
        placeholder="Tìm ngành học, dịch vụ, đơn vị, tin tức…"
        aria-label="Tìm kiếm thông tin"
        value={q}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && matches.length)
            e.currentTarget.nextElementSibling.querySelector("a")?.click();
        }}
      />
      <div className={q ? "results" : "choices"}>
        {matches.length
          ? matches.map(([n, u]) => (
              <Link key={n + u} prefetch={false} href={u}>
                {n}
              </Link>
            ))
          : "Không tìm thấy kết quả phù hợp."}
      </div>
    </>
  );
}
const topics = [
  ["01", "Thương hiệu"],
  ["02", "Con người UTH"],
  ["03", "Lịch sử hình thành"],
  ["04", "Đào tạo"],
  ["05", "Khoa học và công nghệ"],
  ["06", "Hợp tác quốc tế"],
  ["07", "Đời sống sinh viên"],
  ["08", "Cơ sở vật chất"],
  ["09", "Cổng thông tin"],
];
const mobileTopics = [
  ...topics.slice(0, 3),
  ["04", "Đào tạo và công nghệ"],
  ["06", "Quốc tế và sinh viên"],
  topics[7],
  topics[8],
];
function StoryMenu({ mobile, active }) {
  return (
    <>
      <div className="story-tools">
        <button type="button" data-open-search="">
          <SearchIcon size={17} />
          Tìm kiếm
        </button>
        <button type="button" data-film="">
          <CirclePlay size={17} />
          Xem phim
        </button>
        <a href="https://ut.edu.vn/en/" aria-label="English version">
          VI / EN
        </a>
      </div>
      <nav aria-label="Chủ đề giới thiệu" className="story-links">
        {(mobile ? mobileTopics : topics).map(([id, label]) => {
          const target = "topic-" + id;
          return (
            <a
              key={id}
              href={"#" + target}
              aria-current={active === target ? "step" : undefined}
            >
              {label}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          );
        })}
      </nav>
      <div className="story-shortcuts">
        <a href="/hub" data-launch-hub="" className="experience-start">
          Cổng thông tin <ArrowRight size={17} />
        </a>
        <a href={portal} target="_blank" rel="noopener noreferrer">
          Cổng sinh viên <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}
export function Overlays() {
  const [story, setStory] = useState({});
  const [panel, set] = useState(null),
    box = useRef(null);
  useEffect(() => {
    const handle = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.matches("[data-open-search]")) set("search");
      if (b.matches("[data-drawer]")) set("menu");
      if (b.matches("[data-story-menu]")) {
        const root = b.closest("#m-experience,#uth-experience");
        setStory({
          mobile: root.id === "m-experience",
          active: root.dataset.current?.replace(/^m-/, ""),
        });
        set("story");
      }
      if (b.matches("#watch-film-btn,[data-film]")) set("film");
      if (b.matches("#open-consult-btn")) set("consult");
    };
    function find(e) {
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.altKey &&
        !e.metaKey &&
        !e.target.matches("input,textarea,select,[contenteditable]") &&
        !document.querySelector("dialog[open]") &&
        document.querySelector(".portal-head")
      ) {
        e.preventDefault();
        set("search");
      }
    }
    document.addEventListener("click", handle);
    document.addEventListener("keydown", find);
    return () => {
      document.removeEventListener("click", handle);
      document.removeEventListener("keydown", find);
    };
  }, []);
  useEffect(() => {
    const dialog = box.current;
    if (!panel) return;
    dialog.showModal();
    dialog.querySelector("input")?.focus();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
      dialog.close();
    };
  }, [panel]);
  const titles = {
    menu: "Menu UTH (8 nhóm)",
    story: "Khám phá UTH",
    search: "Tìm kiếm toàn website UTH",
    film: "Phim giới thiệu UTH",
    consult: "Hỏi về tuyển sinh",
  };
  return (
    <dialog
      id="uth-overlay"
      data-lenis-prevent
      ref={box}
      className={"overlay " + panel}
      aria-label={titles[panel]}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          set(null);
        }
      }}
      onCancel={() => set(null)}
      onClick={(e) => {
        if (e.target === box.current || e.target.closest("a")) set(null);
      }}
    >
      {panel && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center gap-3">
            <h3 className="text-title-lg">{titles[panel]}</h3>
            <button
              className="circle"
              aria-label="Đóng"
              onClick={() => set(null)}
            >
              <Icon>close</Icon>
            </button>
          </div>
          {panel === "story" && <StoryMenu {...story} />}
          {panel === "menu" && (
            <>
              <div className="flex items-center gap-4">
                <button data-open-search aria-label="Tìm kiếm">
                  <Icon>search</Icon>
                </button>
                <a href="https://ut.edu.vn/en/">VI / EN</a>
                <Theme />
                <button data-film aria-label="Xem phim giới thiệu">
                  <Icon>play_circle</Icon>
                </button>
              </div>
              <a className="text-accent" href={portal}>
                Cổng sinh viên ↗
              </a>
              <Navigation mobile />
            </>
          )}
          {panel === "search" && <Search />}
          {panel === "film" && (
            <>
              <iframe
                className="aspect-video w-full rounded-md"
                title="UTH – Nơi sư tử vươn mình, chắp cánh cho thế hệ tiên phong"
                src="https://www.youtube-nocookie.com/embed/s6HNGkpZ99g?autoplay=1&rel=0"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
              <a
                className="text-accent inline-flex items-center gap-2 self-start"
                href="https://www.youtube.com/watch?v=s6HNGkpZ99g"
                target="_blank"
                rel="noopener noreferrer"
              >
                Xem trên kênh YouTube của UTH{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </>
          )}
          {panel === "consult" && (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                const form = new FormData(e.currentTarget);
                location.href =
                  "mailto:tuyensinh@ut.edu.vn?subject=" +
                  encodeURIComponent(titles.consult) +
                  "&body=" +
                  encodeURIComponent(
                    [
                      "Kính gửi Trung tâm Tư vấn – Tuyển sinh UTH,",
                      "",
                      form.get("question"),
                      "",
                      "Trân trọng,",
                      form.get("name"),
                      form.get("tel"),
                    ].join("\n"),
                  );
              }}
            >
              <input
                required
                className="field"
                name="name"
                aria-label="Họ và tên"
                placeholder="Họ và tên thí sinh / phụ huynh"
              />
              <input
                aria-label="Số điện thoại liên hệ"
                type="tel"
                name="tel"
                className="field"
                placeholder="Số điện thoại (nếu muốn được gọi lại)"
              />
              <textarea
                required
                name="question"
                className="field"
                rows={4}
                aria-label="Câu hỏi tuyển sinh"
                placeholder="Bạn muốn hỏi về ngành học hay điều kiện xét tuyển nào?"
              />
              <p className="muted text-body-md">
                Nút bên dưới mở ứng dụng email. Bạn có thể xem lại thư rồi gửi
                đến{" "}
                <a href="mailto:tuyensinh@ut.edu.vn" className="underline">
                  tuyensinh@ut.edu.vn
                </a>
                .
              </p>
              <button className="primary">Soạn email tư vấn</button>
            </form>
          )}
        </div>
      )}
    </dialog>
  );
}
