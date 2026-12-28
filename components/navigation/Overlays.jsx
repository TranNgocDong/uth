"use client";
import { CONTACTS } from "@/config/contacts";
import { useState, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { portal } from "@/config/endpoints";
import { Icon } from "@/components/ui/Icon";
import { Theme } from "@/components/ui/Theme";
import { QuickSearch } from "@/features/search/QuickSearch";
import { StoryMenu } from "./StoryMenu";
import { Navigation } from "./Navigation";

export function Overlays({ searchIndex }) {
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
          {panel === "search" && <QuickSearch entries={searchIndex} />}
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
                  "mailto:" +
                  CONTACTS.admissionsEmail +
                  "?subject=" +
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
                <a
                  href={"mailto:" + CONTACTS.admissionsEmail}
                  className="underline"
                >
                  {CONTACTS.admissionsEmail}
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
