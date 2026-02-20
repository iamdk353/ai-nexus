"use client";

import type React from "react";

import { useTheme } from "next-themes";
import Earth from "./ui/globe";
import ScrambleHover from "./ui/scramble";
import { FollowerPointerCard } from "./ui/following-pointer";
import { motion, useInView } from "framer-motion";
import { Suspense, useEffect, useRef, useState } from "react";
import { geist } from "@/lib/fonts";
import { cn } from "@/lib/utils";

export default function Features() {
  const sectionRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  const card4Ref = useRef(null);

  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const isCard1InView = useInView(card1Ref, { once: true, amount: 0.3 });
  const isCard2InView = useInView(card2Ref, { once: true, amount: 0.3 });
  const isCard3InView = useInView(card3Ref, { once: true, amount: 0.3 });
  const isCard4InView = useInView(card4Ref, { once: true, amount: 0.3 });

  const { theme } = useTheme();
  const [isHovering, setIsHovering] = useState(false);
  const [isCliHovering, setIsCliHovering] = useState(false);
  const [isFeature3Hovering, setIsFeature3Hovering] = useState(false);
  const [isFeature4Hovering, setIsFeature4Hovering] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const [baseColor, setBaseColor] = useState<[number, number, number]>([
    0.216, 0.588, 0.533,
  ]); // teal primary
  const [glowColor, setGlowColor] = useState<[number, number, number]>([
    0.216, 0.588, 0.533,
  ]); // teal primary

  const [dark, setDark] = useState<number>(theme === "dark" ? 1 : 0);

  useEffect(() => {
    setBaseColor([0.216, 0.588, 0.533]);
    setGlowColor([0.216, 0.588, 0.533]);
    setDark(theme === "dark" ? 1 : 0);
  }, [theme]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setInputValue("");
    }
  };

  // Shared hover animation for all cards
  const cardHover = {
    scale: 1.02,
    borderColor: "oklch(0.7 0.1549 177.46)",
    boxShadow: "0 0 30px oklch(0.7 0.1549 177.46 / 0.2)",
  };

  const cardTransition = {
    type: "spring" as const,
    stiffness: 300,
    damping: 20,
  };

  return (
    <section
      id="features"
      className="text-foreground relative overflow-hidden py-12 sm:py-24 md:py-32"
    >
      <div className="bg-primary absolute -top-10 left-1/2 h-16 w-44 -translate-x-1/2 rounded-full opacity-40 blur-3xl select-none"></div>
      <div className="via-primary/50 absolute top-0 left-1/2 h-px w-3/5 -translate-x-1/2 bg-gradient-to-r from-transparent to-transparent"></div>
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 50 }}
        animate={isSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.5, delay: 0 }}
        className="container mx-auto flex flex-col items-center gap-6 sm:gap-12"
      >
        <h2
          className={cn(
            "mb-8 bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-center text-4xl font-semibold tracking-tighter text-transparent md:text-[54px] md:leading-[60px]",
            geist.className,
          )}
        >
          Features
        </h2>
        <FollowerPointerCard
          title={
            <div className="flex items-center gap-2">
              <span>✨</span>
              <span>Interactive Features</span>
            </div>
          }
        >
          <div className="cursor-none">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:max-w-5xl xl:mx-auto">
              {/* Seamless Integration */}
              <motion.div
                className="group border-secondary/40 text-card-foreground relative flex flex-col overflow-hidden rounded-xl border-2 p-6 shadow-xl"
                onMouseEnter={() => setIsCliHovering(true)}
                onMouseLeave={() => setIsCliHovering(false)}
                ref={card1Ref}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isCard1InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={cardHover}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex flex-col gap-3 sm:gap-5 mb-3 sm:mb-5">
                  <h3 className="text-xl sm:text-2xl leading-none font-semibold tracking-tight">
                    Seamless Integration
                  </h3>
                  <div className="text-muted-foreground flex flex-col gap-2 text-sm sm:text-base">
                    <p className="max-w-[460px]">
                      Connect your existing tools and workflows instantly. Works
                      with your favorite CI/CD pipelines.
                    </p>
                  </div>
                </div>
                <div className="pointer-events-none flex grow items-center justify-center select-none relative">
                  <div
                    className="relative w-full h-[400px] rounded-xl overflow-hidden"
                    style={{ borderRadius: "20px" }}
                  >
                    {/* Background Image */}
                    <div className="absolute inset-0">
                      <img
                        src="/assets/feature-bg.png"
                        alt="Arrow-CoreExchange"
                        className="w-full h-full object-cover rounded-xl opacity-[0.9] hue-rotate-[150deg]"
                      />
                    </div>

                    {/* Animated SVG Connecting Lines */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={isCliHovering ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <svg
                        width="100%"
                        height="100%"
                        viewBox="0 0 121 94"
                        className="absolute"
                      >
                        <motion.path
                          d="M 60.688 1.59 L 60.688 92.449 M 60.688 92.449 L 119.368 92.449 M 60.688 92.449 L 1.414 92.449"
                          stroke="oklch(0.8 0.1 177.46)"
                          fill="transparent"
                          strokeDasharray="2 2"
                          initial={{ pathLength: 0 }}
                          animate={
                            isCliHovering
                              ? { pathLength: 1 }
                              : { pathLength: 0 }
                          }
                          transition={{
                            duration: 2,
                            ease: "easeInOut",
                          }}
                        />
                      </svg>
                      <svg
                        width="100%"
                        height="100%"
                        viewBox="0 0 121 94"
                        className="absolute"
                      >
                        <motion.path
                          d="M 60.688 92.449 L 60.688 1.59 M 60.688 1.59 L 119.368 1.59 M 60.688 1.59 L 1.414 1.59"
                          stroke="oklch(0.8 0.1 177.46)"
                          fill="transparent"
                          strokeDasharray="2 2"
                          initial={{ pathLength: 0 }}
                          animate={
                            isCliHovering
                              ? { pathLength: 1 }
                              : { pathLength: 0 }
                          }
                          transition={{
                            duration: 2,
                            delay: 0.5,
                            ease: "easeInOut",
                          }}
                        />
                      </svg>
                    </motion.div>

                    {/* Animated Purple Blur Effect */}
                    <motion.div
                      className="absolute top-1/2 left-1/2 w-16 h-16 bg-primary rounded-full blur-[74px] opacity-65 transform -translate-x-1/2 -translate-y-1/2"
                      initial={{ scale: 1 }}
                      animate={
                        isCliHovering
                          ? { scale: [1, 1.342, 1, 1.342] }
                          : { scale: 1 }
                      }
                      transition={{
                        duration: 3,
                        ease: "easeInOut",
                        repeat: isCliHovering ? Number.POSITIVE_INFINITY : 0,
                        repeatType: "loop",
                      }}
                    />

                    {/* Main Content Container with Staggered Animations */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex items-center gap-8">
                        {/* Left Column */}
                        <div className="flex flex-col gap-3">
                          {["Feature-1", "Feature-1", "Feature-1"].map(
                            (item, index) => (
                              <motion.div
                                key={`left-${index}`}
                                className="bg-white rounded px-3 py-2 flex items-center gap-2 text-black text-sm font-medium shadow-sm"
                                initial={{ opacity: 1, x: 0 }}
                                animate={
                                  isCliHovering ? { x: [-20, 0] } : { x: 0 }
                                }
                                transition={{
                                  duration: 0.5,
                                  delay: index * 0.1,
                                }}
                                whileHover={{ scale: 1.05 }}
                              >
                                <div className="w-4 h-4 flex items-center justify-center">
                                  {index === 0 && (
                                    <span className="text-xs">📄</span>
                                  )}
                                  {index === 1 && (
                                    <span className="text-xs">💰</span>
                                  )}
                                  {index === 2 && (
                                    <span className="text-xs">🏢</span>
                                  )}
                                </div>
                                {item}
                              </motion.div>
                            ),
                          )}
                        </div>

                        {/* Center Logo */}
                        <motion.div
                          className="w-16 h-16 border border-gray-300 rounded-lg overflow-hidden shadow-lg"
                          initial={{ opacity: 1, scale: 1 }}
                          animate={
                            isCliHovering
                              ? { scale: [1, 1.1, 1] }
                              : { scale: 1 }
                          }
                          transition={{ duration: 0.6, ease: "easeOut" }}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <img
                            src="/assets/feature-logo.png"
                            alt="Logo"
                            className="w-full h-full object-cover hue-rotate-[150deg]"
                          />
                        </motion.div>

                        {/* Right Column */}
                        <div className="flex flex-col gap-3">
                          {["Feature-1", "Feature-1", "Feature-1"].map(
                            (item, index) => (
                              <motion.div
                                key={`right-${index}`}
                                className="bg-white rounded px-3 py-2 flex items-center gap-2 text-black text-sm font-medium shadow-sm"
                                initial={{ opacity: 1, x: 0 }}
                                animate={
                                  isCliHovering ? { x: [20, 0] } : { x: 0 }
                                }
                                transition={{
                                  duration: 0.5,
                                  delay: index * 0.1,
                                }}
                                whileHover={{ scale: 1.05 }}
                              >
                                <div className="w-4 h-4 flex items-center justify-center">
                                  {index === 0 && (
                                    <span className="text-xs">👥</span>
                                  )}
                                  {index === 1 && (
                                    <span className="text-xs">💳</span>
                                  )}
                                  {index === 2 && (
                                    <span className="text-xs">👨‍⚕️</span>
                                  )}
                                </div>
                                {item}
                              </motion.div>
                            ),
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Animated Circular Border */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={isCliHovering ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <svg
                        width="350"
                        height="350"
                        viewBox="0 0 350 350"
                        className="opacity-40"
                      >
                        <motion.path
                          d="M 175 1.159 C 271.01 1.159 348.841 78.99 348.841 175 C 348.841 271.01 271.01 348.841 175 348.841 C 78.99 348.841 1.159 271.01 1.159 175 C 1.159 78.99 78.99 1.159 175 1.159 Z"
                          stroke="rgba(255, 255, 255, 0.38)"
                          strokeWidth="1.16"
                          fill="transparent"
                          strokeDasharray="4 4"
                          initial={{ pathLength: 0, rotate: 0 }}
                          animate={
                            isCliHovering
                              ? { pathLength: 1, rotate: 360 }
                              : { pathLength: 0, rotate: 0 }
                          }
                          transition={{
                            pathLength: { duration: 3, ease: "easeInOut" },
                            rotate: {
                              duration: 20,
                              repeat: isCliHovering
                                ? Number.POSITIVE_INFINITY
                                : 0,
                              ease: "linear",
                            },
                          }}
                        />
                      </svg>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Global Architecture */}
              <motion.div
                className="group border-secondary/40 text-card-foreground relative flex flex-col overflow-hidden rounded-xl border-2 p-6 shadow-xl"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                ref={card2Ref}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isCard2InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={cardHover}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex flex-col gap-4">
                  <h3 className="text-2xl leading-none font-semibold tracking-tight">
                    Global Architecture
                  </h3>
                  <div className="text-md text-muted-foreground flex flex-col gap-2 text-sm">
                    <p className="max-w-[460px]">
                      Deploy to edge locations worldwide with single-click
                      scaling. Low latency guaranteed.
                    </p>
                  </div>
                </div>
                <div className="relative flex min-h-[300px] grow items-start justify-center overflow-hidden select-none">
                  <div className="absolute inset-0 top-10 flex items-center justify-center">
                    <Earth
                      dark={dark}
                      baseColor={baseColor}
                      glowColor={glowColor}
                    />
                  </div>
                  <h1 className="relative z-20 mt-8 text-center text-5xl leading-[100%] font-semibold sm:leading-normal lg:mt-12 lg:text-6xl">
                    <span className='bg-background relative mt-3 inline-block w-fit rounded-md border px-1.5 py-0.5 before:absolute before:top-0 before:left-0 before:z-10 before:h-full before:w-full before:bg-[url("/noise.gif")] before:opacity-[0.09] before:content-[""]'>
                      <ScrambleHover
                        text="Global-Edge"
                        scrambleSpeed={70}
                        maxIterations={20}
                        useOriginalCharsOnly={false}
                        className="cursor-pointer bg-gradient-to-t from-primary to-primary bg-clip-text text-transparent"
                        isHovering={isHovering}
                        setIsHovering={setIsHovering}
                        characters="abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+-=[]{}|;':\,./<>?"
                      />
                    </span>
                  </h1>
                </div>
              </motion.div>

              {/* Intelligent Analytics */}
              <motion.div
                className="group border-secondary/40 text-card-foreground relative flex flex-col overflow-hidden rounded-xl border-2 p-6 shadow-xl"
                onMouseEnter={() => setIsFeature3Hovering(true)}
                onMouseLeave={() => setIsFeature3Hovering(false)}
                ref={card3Ref}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isCard3InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={cardHover}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex flex-col gap-4">
                  <h3 className="text-2xl leading-none font-semibold tracking-tight">
                    Intelligent Analytics
                  </h3>
                  <div className="text-md text-muted-foreground flex flex-col gap-2 text-sm">
                    <p className="max-w-[460px]">
                      Real-time insights and data visualization to track your
                      business growth and performance.
                    </p>
                  </div>
                </div>
                <div className="flex grow items-center justify-center select-none relative min-h-[300px] p-4">
                  <div className="w-full max-w-lg">
                    <div className="relative rounded-2xl border border-white/10 bg-black/20 dark:bg-white/5 backdrop-blur-sm">
                      <div className="p-4">
                        <textarea
                          className="w-full min-h-[100px] bg-transparent border-none text-white placeholder:text-white/50 resize-none focus:outline-none text-base leading-relaxed"
                          placeholder="Search the web..."
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          onKeyDown={handleKeyDown}
                        />
                      </div>
                      <div className="flex items-center justify-between px-4 pb-4">
                        <div className="flex items-center gap-3">
                          <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-white/70"
                            >
                              <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                            </svg>
                          </button>
                          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-primary/90 transition-colors text-white font-medium">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <circle cx="12" cy="12" r="10"></circle>
                              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                              <path d="M2 12h20"></path>
                            </svg>
                            Search
                          </button>
                        </div>
                        <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-white/70"
                          >
                            <path d="m22 2-7 20-4-9-9-4Z"></path>
                            <path d="M22 2 11 13"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Responsive Dashboard */}
              <motion.div
                className="group border-secondary/40 text-card-foreground relative flex flex-col overflow-hidden rounded-xl border-2 p-6 shadow-xl"
                onMouseEnter={() => setIsFeature4Hovering(true)}
                onMouseLeave={() => setIsFeature4Hovering(false)}
                ref={card4Ref}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isCard4InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={cardHover}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex flex-col gap-4">
                  <h3 className="text-2xl leading-none font-semibold tracking-tight">
                    Responsive Dashboard
                  </h3>
                  <div className="text-md text-muted-foreground flex flex-col gap-2 text-sm">
                    <p className="max-w-[460px]">
                      Manage your entire infrastructure from any device with our
                      fully adaptable interface.
                    </p>
                  </div>
                </div>
                <div className="flex grow items-center justify-center select-none relative min-h-[300px] p-4">
                  <div className="relative w-full max-w-sm aspect-video bg-neutral-900 rounded-lg shadow-2xl border border-neutral-800 overflow-hidden flex flex-col">
                    {/* Mock Browser Header */}
                    <div className="h-6 bg-neutral-800 flex items-center px-2 gap-1.5 border-b border-neutral-700/50">
                      <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                    </div>
                    {/* Mock Dashboard Body */}
                    <div className="flex-1 bg-neutral-950 p-3 grid grid-cols-4 grid-rows-3 gap-2">
                      {/* Sidebar */}
                      <div className="row-span-3 col-span-1 bg-neutral-900 rounded-md animate-pulse"></div>
                      {/* Hero Card */}
                      <div className="col-span-3 row-span-1 bg-primary/20 rounded-md border border-primary/20 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent w-1/2 h-full skew-x-12 translate-x-[-200%] animate-[shimmer_2s_infinite]"></div>
                      </div>
                      {/* Widget 1 */}
                      <div className="col-span-1 row-span-1 bg-neutral-900 rounded-md"></div>
                      {/* Widget 2 */}
                      <div className="col-span-1 row-span-1 bg-neutral-900 rounded-md"></div>
                      {/* Widget 3 */}
                      <div className="col-span-1 row-span-1 bg-neutral-900 rounded-md"></div>
                      {/* Footer Card */}
                      <div className="col-span-3 row-span-1 bg-neutral-900/80 rounded-md flex items-center px-2">
                        <div className="h-2 w-1/3 bg-neutral-800 rounded-full"></div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </FollowerPointerCard>
      </motion.div>
    </section>
  );
}
