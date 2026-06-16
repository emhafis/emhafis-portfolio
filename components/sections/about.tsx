"use client";

import { useState } from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

import { journey } from "@/data/journey";

import { FileText, RefreshCw } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const currentFocus = [
  "Frontend",
  "Backend (Laravel)",
  "UI Design",
  "Product Thinking",
  "Software Engineering",
  "Graphic Design",
];

export function About() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(true);

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
    setShowHint(false);
  };

  return (
    <section
      id="about"
      className="bg-gray-50 py-16"
    >
      <Container>
        <div className="grid gap-12 lg:middle-cols-[280px_1fr] lg:grid-cols-[280px_1fr]">

          {/* Left Side */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border p-4">

              <div
                className="cursor-pointer [perspective:1000px]"
                onClick={handleFlip}
              >

                <div
                  className={`
                    relative h-[320px] w-full
                    transition-transform duration-700
                    [transform-style:preserve-3d]
                    ${isFlipped ? "[transform:rotateY(180deg)]" : ""}
                  `}
                >

                  {/* Flip Hint */}
                  {showHint && (
                    <div
                      className="
                        absolute bottom-4 right-4 z-30
                        flex items-center gap-2
                        rounded-full
                        bg-black/40
                        px-3 py-2
                        text-xs font-medium text-white
                        backdrop-blur-sm
                        animate-pulse
                        pointer-events-none
                      "
                    >
                      <RefreshCw
                        size={14}
                        className="
                          animate-spin
                          [animation-duration:4s]
                        "
                      />

                      Click Here
                    </div>
                  )}


                  {/* Front */}
                  <div
                    className="
                      absolute inset-0
                      [backface-visibility:hidden]
                    "
                  >
                    <Image
                      src="/profile.jpg"
                      alt="Muhammad Hafidz Arbanov"
                      fill
                      className="
                        rounded-xl
                        object-cover
                      "
                    />
                  </div>


                  {/* Back */}
                  <div
                    className="
                      absolute inset-0
                      [transform:rotateY(180deg)]
                      [backface-visibility:hidden]
                    "
                  >
                    <Image
                      src="/profile-cartoon.png"
                      alt="Muhammad Hafidz Arbanov Cartoon"
                      fill
                      className="
                        rounded-xl
                        object-cover
                      "
                    />
                  </div>

                </div>

              </div>


              <div className="mt-4">
                <h3 className="text-lg font-semibold">
                  Muhammad Hafidz Arbanov
                </h3>

                <p className="mb-2 text-xs text-muted-foreground">
                  App Dev & Graphic/UI Design Enthusiast
                </p>
              </div>

            </div>
          </div>


          {/* Right Side */}
          <div>

            <p className="text-sm text-muted-foreground">
              About Me
            </p>


            <h2 className="mt-2 text-4xl font-bold">
              Learning is a big part of who I am.
            </h2>


            <p className="mt-6 max-w-2xl text-muted-foreground">
              I enjoy exploring technology and design, constantly
              experimenting with new tools and ideas. Whether I'm
              designing or building a feature, I love the process
              of turning curiosity into something people can
              actually use.
            </p>


            <div className="mt-8 flex flex-wrap gap-4">

              <Button asChild>
                <a href="#projects">
                  View Projects
                </a>
              </Button>


              <Button
                variant="outline"
                asChild
              >
                <a href="#contact">
                  Contact Me
                </a>
              </Button>

            </div>


            <div className="mt-6 flex items-center gap-5">

              <a
                href="https://github.com/username"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-muted-foreground
                  transition-colors
                  hover:text-foreground
                "
              >
                <FaGithub size={22} />
              </a>


              <a
                href="https://linkedin.com/in/username"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-muted-foreground
                  transition-colors
                  hover:text-foreground
                "
              >
                <FaLinkedin size={22} />
              </a>


              <a
                href="/CV-Muhammad-Hafidz.pdf"
                download="CV-Muhammad-Hafidz.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-muted-foreground
                  transition-colors
                  hover:text-foreground
                "
              >
                <FileText size={22} />
              </a>

            </div>



            {/* Journey Timeline */}
            <div className="mt-14">

              <h3 className="mb-8 text-xl font-semibold">
                Journey Timeline
              </h3>


              <div className="space-y-8">

                {journey.map((item, index) => (
                  <div
                    key={`${item.year}-${item.title}`}
                    className="relative pl-8"
                  >

                    <div
                      className="
                        absolute left-0 top-2
                        h-3 w-3 rounded-full
                        bg-foreground
                      "
                    />


                    {index !== journey.length - 1 && (
                      <div
                        className="
                          absolute left-[5px] top-5
                          h-[calc(100%+24px)]
                          w-px bg-border
                        "
                      />
                    )}


                    <p className="text-sm text-muted-foreground">
                      {item.year}
                    </p>


                    <h4 className="font-medium">
                      {item.title}
                    </h4>


                    {item.description && (
                      <p className="mt-2 text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    )}

                  </div>
                ))}

              </div>

            </div>



            {/* Current Focus */}
            <div className="mt-14">

              <h3 className="mb-4 text-xl font-semibold">
                Current Focus
              </h3>


              <div className="flex flex-wrap gap-2">

                {currentFocus.map((item) => (
                  <span
                    key={item}
                    className="
                      rounded-full
                      border
                      px-3 py-1
                      text-sm
                    "
                  >
                    {item}
                  </span>
                ))}

              </div>

            </div>


          </div>

        </div>
      </Container>
    </section>
  );
}