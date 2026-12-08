"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { mainNav, products } from "@/lib/site-config";

const productPaths = ["/products", ...products.map((p) => p.href)];

export function Navbar() {
  const pathname = usePathname();
  // The menu is "open for" one specific page, so it closes by itself when the page changes.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/products" ? productPaths.includes(pathname) : pathname === href;

  return (
    <header data-theme="dark" className="fixed inset-x-0 top-0 z-50 px-3 pt-3 text-fg sm:px-6 sm:pt-5">
      <nav
        aria-label="Primary"
        className="glass-nav relative z-50 mx-auto flex h-14 max-w-[1120px] items-center justify-between rounded-full pr-2 pl-6"
      >
        <Link href="/" aria-label="FORME home" className="rounded-sm">
          <Logo className="h-[18px] w-auto" />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-[15px] transition-colors",
                  isActive(item.href) ? "bg-white/10 text-white" : "text-white/65 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1 md:flex">
          <ButtonLink href="/login" variant="ghost" className="h-10 px-4">
            Sign in
          </ButtonLink>
          <ButtonLink href="/register" className="h-10 px-5">
            Get started
          </ButtonLink>
        </div>

        <button
          type="button"
          className="relative grid h-10 w-10 place-items-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenFor(open ? null : pathname)}
        >
          <span className="relative block h-[12px] w-5">
            <span
              className={cn(
                "absolute left-0 h-px w-5 bg-white transition-all duration-300",
                open ? "top-[5.5px] rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-px w-5 bg-white transition-all duration-300",
                open ? "top-[5.5px] -rotate-45" : "top-[11px]",
              )}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="glass glass-blur fixed inset-x-3 top-[4.75rem] bottom-3 z-40 overflow-y-auto rounded-[2rem] p-7 md:hidden"
          >
            <ul className="flex flex-col">
              {mainNav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link href={item.href} className="display block py-4 text-4xl">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted">Products</p>
            <ul className="mt-3 flex flex-col gap-1">
              {products.map((p) => (
                <li key={p.id}>
                  <Link href={p.href} className="block py-2 text-lg text-white/85">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3">
              <ButtonLink href="/register">Get started</ButtonLink>
              <ButtonLink href="/login" variant="glass">
                Sign in
              </ButtonLink>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
