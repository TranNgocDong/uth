"use client";
import { CONTACTS } from "@/config/contacts";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Search,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Brand } from "@/components/ui/Brand";
import PortalMenu from "@/components/navigation/PortalMenu";
import Blueprint from "@/components/ui/Blueprint";
import { drawBlueprint } from "@/animations/drawBlueprint";
import { addresses } from "@/data/site";
import { pages } from "@/config/navigation";

const destinations = [
  ["Tuyển sinh", "/tuyen-sinh", 1],
  ["Đào tạo", "/dao-tao"],
  ["Sinh viên", "/sinh-vien", 7],
  ["Dịch vụ", "/dich-vu", 4],
  ["Tin tức", "/tin-tuc", 3],
  ["Thông báo", "/thong-bao", 6],
];

export function HubHeader({ index, section }) {
  const path = usePathname();
  return (
    <header className="portal-head">
      <a
        className="v2-skip"
        onClick={() =>
          document
            .getElementById("noi-dung-chinh")
            .focus({ preventScroll: true })
        }
        href="#noi-dung-chinh"
      >
        Đến nội dung
      </a>
      <a href="/" data-back-experience="" aria-label="Trang chủ UTH">
        <Brand />
      </a>
      <nav className="v2-nav" aria-label="Trang chức năng">
        {destinations.map(([label, href, group]) => (
          <a
            key={href}
            data-portal-page=""
            href={href}
            aria-current={
              path === href
                ? "page"
                : group && group === index
                  ? "location"
                  : undefined
            }
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="v2-tools">
        <a
          href="/tim-kiem"
          data-portal-page=""
          className="v2-search"
          title="Tìm kiếm toàn trường"
        >
          <Search size={20} />
          <span className="sr-only">Tìm kiếm</span>
        </a>
        <a className="v2-home" href="/hub" data-portal-page="">
          Cổng thông tin <ArrowUpRight size={16} />
        </a>
        <PortalMenu expanded />
      </div>
      <span className="sr-only">{section || pages[index]?.[0]}</span>
    </header>
  );
}

export function Contacts() {
  const facade = useRef(null);
  useEffect(() => {
    const svg = facade.current.querySelector("svg");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!svg || reduced.matches || !window.IntersectionObserver) return;
    let cancel;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!reduced.matches) cancel = drawBlueprint(svg);
    });
    observer.observe(svg);
    return () => {
      observer.disconnect();
      cancel?.();
    };
  }, []);
  return (
    <footer id="hub-footer" className="v2-footer">
      <div className="v2-contact">
        <div>
          <span className="eyebrow">Liên hệ UTH</span>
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
              {CONTACTS.email}
            </a>
            <a href={CONTACTS.admissions.href}>
              <Phone />
              {CONTACTS.admissions.label}
            </a>
            <a href="/co-so-vat-chat" data-portal-page="">
              <MapPin />
              Bản đồ 6 cơ sở
              <ArrowUpRight />
            </a>
          </address>
          <details>
            <summary>
              Điện thoại và địa chỉ <ChevronDown />
            </summary>
            <a href={CONTACTS.training.href}>{CONTACTS.training.label}</a>
            <a href={CONTACTS.administration.href}>
              {CONTACTS.administration.label}
            </a>
            {addresses.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </details>
        </div>
        <div className="v2-drawing" ref={facade} aria-hidden="true">
          <Blueprint />
        </div>
      </div>
      <div className="v2-foot-links">
        <span>
          Bản tham khảo ·{" "}
          <a href="https://ut.edu.vn/">
            Website chính thức <ArrowUpRight />
          </a>
        </span>
        <a href="https://www.facebook.com/TruongDHGiaothongvantaiTPHCM">
          Facebook
        </a>
        <a href="https://www.youtube.com/TruongDHGiaothongvantaiTPHCM">
          YouTube
        </a>
        <a href="https://ut.edu.vn/rss.php">RSS</a>
      </div>
    </footer>
  );
}
