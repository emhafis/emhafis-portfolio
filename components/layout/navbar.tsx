"use client";

import Link from "next/link";

import { Menu } from "lucide-react";

import { Container } from "@/components/layout/container";

import { useActiveSection } from "@/hooks/use-active-section";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  {
    label: "About",
    href: "/#about",
    id: "about",
  },
  {
    label: "Projects",
    href: "/#projects",
    id: "projects",
  },
  {
    label: "Activities",
    href: "/#activities",
    id: "activities",
  },
  {
    label: "Contact",
    href: "/#contact",
    id: "contact",
  },
];

export function Navbar() {
  const activeSection = useActiveSection();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="
              font-semibold
              transition-opacity
              hover:opacity-70
            "
          >
            Emhafis Portfolio
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 text-sm md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={
                  activeSection === item.id
                    ? "font-medium"
                    : "text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button
                  className="
                    rounded-md
                    p-2
                    transition-colors
                    hover:bg-muted
                  "
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>

              <SheetContent side="right">
                <div className="mt-10 flex flex-col gap-10 px-8">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="
                        text-lg
                        font-medium
                        pb-2
                        border-b
                      "
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </Container>
    </header>
  );
}