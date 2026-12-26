"use client";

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
import Blueprint from "./Blueprint";
import { drawBlueprint } from "./drawBlueprint";
import "./blueprint-footer.css";

export default function BlueprintFooter({ onReplay }) {
  const illustration = useRef(null);

  useEffect(() => {
    const svg = illustration.current.querySelector("svg");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!svg || reduced.matches || !window.IntersectionObserver) return;

    const motion = drawBlueprint(svg);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.12) return;
        observer.disconnect();
        motion.timeScale(0.72).play();
      },
      { threshold: 0.12 },
    );
    observer.observe(illustration.current);
    function finish() {
      observer.disconnect();
      motion.progress(1).pause();
    }
    reduced.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", finish);
      motion.revert();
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
            <a href="mailto:ut-hcmc@ut.edu.vn">
              <Mail /> ut-hcmc@ut.edu.vn
            </a>
            <a href="tel:+842835128986">
              <Phone /> Tuyển sinh · 028 3512 8986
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
