"use client";

import { CONTACTS } from "@/config/contacts";
import { useEffect, useRef } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from "lucide-react";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import Blueprint from "@/components/ui/Blueprint";
import { drawBlueprint } from "@/animations/drawBlueprint";
import "./blueprint-footer.css";

export default function BlueprintFooter({ onReplay }) {
  const illustration = useRef(null);

  useEffect(() => {
    const svg = illustration.current.querySelector("svg");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!svg || reduced.matches || !window.IntersectionObserver) return;

    // Do not initialize a second drawing during the portal entrance.
    let cancel;
    svg.style.visibility = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        svg.style.visibility = "";
        if (!reduced.matches) cancel = drawBlueprint(svg);
      },
      { threshold: 0 },
    );
    observer.observe(illustration.current);
    function finish() {
      observer.disconnect();
      svg.style.visibility = "";
      cancel?.();
    }
    reduced.addEventListener("change", finish);
    return () => {
      reduced.removeEventListener("change", finish);
      finish();
    };
  }, []);

  return (
    <footer id="lien-he" className="blueprint-footer">
      <div className="blueprint-contact">
        <div>
          <p>Liên hệ UTH</p>
          <h2>
            Trường Đại học
            <br />
            Giao thông vận tải
            <br />
            <em>Thành phố Hồ Chí Minh</em>
          </h2>
          <address>
            <a href={"mailto:" + CONTACTS.email}>
              <Mail />
              {" " + CONTACTS.email}
            </a>
            <a href={CONTACTS.admissions.internationalHref}>
              <Phone />
              {" " + CONTACTS.admissions.label}
            </a>
            <a href="/co-so-vat-chat" data-portal-page="">
              <MapPin /> Địa chỉ các cơ sở <ArrowUpRight />
            </a>
          </address>
        </div>
        <div className="blueprint-facade" ref={illustration} aria-hidden="true">
          <Blueprint />
        </div>
      </div>
      <div className="blueprint-links">
        <a href="https://ut.edu.vn/" target="_blank" rel="noopener noreferrer">
          ut.edu.vn <ArrowUpRight />
        </a>
        {onReplay && (
          <button type="button" onClick={onReplay}>
            <RotateCcw /> Xem lại chuyển cảnh
          </button>
        )}
        <a href="#top">
          Về đầu trang <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
