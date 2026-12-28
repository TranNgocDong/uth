"use client";
import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Grip, X, Plus } from "lucide-react";
import { Brand } from "@/components/ui/Brand";
import { Theme } from "@/components/ui/Theme";
import { portal } from "@/config/endpoints";
import { menuItems } from "@/config/navigation";
import { mainLinks, utilities, additional } from "./portalLinks";
export default function PortalMenu({ onOpen, expanded = false }) {
  const menu = useRef(null);
  const path = usePathname();
  const openMenu = () => {
    onOpen?.();
    menu.current.showModal();
    menu.current.scrollTop = 0;
  };
  const closeMenu = () => menu.current.close();
  return (
    <>
      <div className="gate-flags">
        <button
          type="button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-controls="gate-index"
        >
          Menu <Grip size={18} />
        </button>
        <a href={portal} rel="noopener noreferrer" target="_blank">
          Cổng sinh viên <ArrowUpRight size={18} />
        </a>
      </div>
      <dialog
        id="gate-index"
        className="gate-menu"
        ref={menu}
        aria-label="Menu cổng thông tin"
        data-lenis-prevent=""
        onClick={(e) => {
          if (e.target === e.currentTarget || e.target.closest("a"))
            closeMenu();
        }}
      >
        <div>
          <header>
            <a href="/" data-back-experience="" aria-label="Trang chủ UTH">
              <Brand />
            </a>
            <button
              className="gate-close"
              onClick={closeMenu}
              aria-label="Đóng menu"
              autoFocus
            >
              Đóng
              <X size={19} />
            </button>
          </header>
          <nav aria-label="Chuyên mục chính">
            {mainLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                data-portal-page=""
                aria-current={path === href ? "page" : undefined}
              >
                {label}
                <ArrowRight />
              </a>
            ))}
          </nav>
          <nav aria-label="Tiện ích và thông tin">
            {[...utilities, ...additional].map(([label, href]) => (
              <a
                key={href}
                href={href}
                data-portal-page=""
                aria-current={path === href ? "page" : undefined}
              >
                {label}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </nav>
          {expanded && (
            <details className="menu-catalog">
              <summary>
                Tất cả liên kết <Plus size={18} />
              </summary>
              {menuItems.map(({ label, items }) => (
                <details key={label}>
                  <summary>
                    {label}
                    <Plus size={16} />
                  </summary>
                  {items.map(([name, href]) => (
                    <Link key={name + href} href={href} prefetch={false}>
                      {name}
                      <ArrowUpRight size={14} />
                    </Link>
                  ))}
                </details>
              ))}
            </details>
          )}
          <footer>
            <a href={portal} rel="noopener noreferrer" target="_blank">
              Cổng sinh viên <ArrowUpRight size={16} />
            </a>
            <a href="https://ut.edu.vn/en/" lang="en">
              English ↗
            </a>
            <Theme />
          </footer>
        </div>
      </dialog>
    </>
  );
}
