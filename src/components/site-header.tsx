"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { BrandMark } from "@/components/brand-mark";
import { primaryButtonClass } from "@/lib/editorial";

const LINKS = [
  { href: "/catering", label: "Catering" },
  { href: "/menu", label: "Menu" },
  { href: "/find-the-trailer", label: "Find the Trailer" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#212120]/20 bg-[#f6efe0]/95 backdrop-blur supports-[backdrop-filter]:bg-[#f6efe0]/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
        <Link href="/" aria-label="Hot Knots Pretzels home">
          <BrandMark />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 text-sm font-medium transition-colors",
                isActive(pathname, link.href)
                  ? "text-[#7e1e0e]"
                  : "text-[#212120]/70 hover:text-[#212120]",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/catering" className={primaryButtonClass}>
            Request Catering
          </Link>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="rounded-[3px] lg:hidden"
                aria-label="Open menu"
              />
            }
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-3/4 border-l border-[#212120]/20 bg-[#f6efe0] text-[#212120]"
          >
            <SheetHeader>
              <SheetTitle className="font-heading text-lg font-bold tracking-[-0.015em]">
                Hot Knots Pretzels
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              {LINKS.map((link) => (
                <SheetClose
                  key={link.href}
                  nativeButton={false}
                  render={<Link href={link.href} />}
                >
                  <span
                    className={cn(
                      "block border-b border-[#212120]/10 px-1 py-3 text-base font-medium",
                      isActive(pathname, link.href)
                        ? "text-[#7e1e0e]"
                        : "text-[#212120] hover:text-[#7e1e0e]",
                    )}
                  >
                    {link.label}
                  </span>
                </SheetClose>
              ))}
              <SheetClose
                nativeButton={false}
                render={
                  <Link
                    href="/catering"
                    className={`${primaryButtonClass} mt-4 w-full`}
                  />
                }
              >
                Request Catering
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
