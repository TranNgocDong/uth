"use client";
import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { menuItems } from "@/config/navigation";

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
