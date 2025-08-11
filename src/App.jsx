import React, { useEffect, useRef, useState, Suspense } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  MeshDistortMaterial,
  Html,
  SoftShadows,
  Stars,
  PerspectiveCamera,
} from "@react-three/drei";

gsap.registerPlugin(ScrollTrigger);
import movieNight from "./assets/movie-night.jpg";
import romanticBg from "./assets/couple.jpg"; // Add this import

// Starfield Background Component
const StarBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden z-10">
      {Array.from({ length: 200 }).map((_, i) => (
        <div
          key={i}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 3}px`,
            height: `${Math.random() * 3}px`,
            opacity: Math.random() * 0.8 + 0.2,
            animationDuration: `${Math.random() * 5 + 3}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
};

// Custom Cursor Component
const CustomCursor = () => {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (cursorRef.current && cursorDotRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        cursorDotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    const onMouseDown = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform += " scale(0.8)";
      }
    };

    const onMouseUp = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform =
          cursorRef.current.style.transform.replace(" scale(0.8)", "");
      }
    };

    const onMouseOverInteractive = (e) => {
      if (cursorRef.current) {
        cursorRef.current.classList.add("cursor-interactive");
      }
    };

    const onMouseOutInteractive = (e) => {
      if (cursorRef.current) {
        cursorRef.current.classList.remove("cursor-interactive");
      }
    };

    // Add event listeners
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    // Add events to interactive elements
    const interactiveElements = document.querySelectorAll(
      "a, button, .cursor-pointer"
    );
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseover", onMouseOverInteractive);
      el.addEventListener("mouseout", onMouseOutInteractive);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);

      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseover", onMouseOverInteractive);
        el.removeEventListener("mouseout", onMouseOutInteractive);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-8 h-8 rounded-full border-2 border-rose-400 pointer-events-none z-50 transition-all duration-100 ease-linear transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      />
      <div
        ref={cursorDotRef}
        className="fixed w-2 h-2 rounded-full bg-rose-400 pointer-events-none z-50 transition-all duration-100 ease-linear transform -translate-x-1/2 -translate-y-1/2"
      />
    </>
  );
};

// Custom Phone Model Component
const PhoneModel = () => {
  return (
    <group position={[0, 0, 0]}>
      {/* Phone body */}
      <mesh
        position={[0, 0, 0]}
        rotation={[0, 0.2, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1.2, 2.6, 0.12]} />
        {/* Screen */}
        <Html position={[0, 0, 0.066]} transform occlude>
          <div className="w-full h-full rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/assets/phone-mock.png"
              alt="screen"
              className="w-full h-full"
            />
          </div>
        </Html>
      </mesh>
    </group>
  );
};

export default function MovieLanding() {
  const heroText = useRef(null);
  const morphRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Hero text parallax
    gsap.to(heroText.current, {
      x: -300,
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Morphing SVG path animation
    const morphEl = morphRef.current;
    if (morphEl) {
      const path = morphEl.querySelector("path");
      gsap.to(path, {
        attr: {
          d: "M0,120 C80,40 220,200 400,120 C520,40 680,200 800,120 L800 300 L0 300 Z",
        },
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    // Fade-in reveals with stagger
    gsap.utils.toArray(".reveal").forEach((el, i) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 50 },
        {
          duration: 0.8,
          autoAlpha: 1,
          y: 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            delay: i * 0.1,
          },
        }
      );
    });

    // Section entrance animations
    gsap.utils.toArray(".section-entrance").forEach((section) => {
      gsap.fromTo(
        section,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  return (
    <div className="min-h-screen font-sans text-gray-100 antialiased bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900">
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Starfield background for entire page */}
      <StarBackground />

      {/* HERO SECTION */}
      <section className="hero relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={movieNight}
            alt="movie night"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.opacity = 0.15;
              console.error("bg load failed", e);
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/70 z-10" />
        </div>

        <div className="max-w-7xl mx-auto w-full px-6 flex flex-col lg:flex-row items-center justify-between relative z-20 pt-16">
          <motion.div
            ref={heroText}
            className="w-full lg:w-1/2 max-w-3xl relative z-30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
              <span className="text-rose-400">ALKÉ</span> - Watch Together
            </h1>
            <p className="mt-6 text-lg opacity-90 max-w-xl">
              Share a movie room, sync playback, react live, and keep the vibe
              alive. Perfect for date nights, watch parties and chill sessions.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 shadow-xl text-white font-medium text-lg flex items-center gap-2 cursor-pointer"
              >
                <span>Create Room</span>
                <span className="text-xl">➡️</span>
              </motion.button>
              <motion.a
                whileHover={{ x: 6 }}
                className="text-white/90 flex items-center gap-2 text-lg cursor-pointer"
              >
                Explore features
                <span className="text-xl">→</span>
              </motion.a>
            </div>

            {/* Micro interactions row */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm opacity-90 max-w-lg">
              {[
                { icon: "💬", title: "Live Chat", desc: "Real-time reactions" },
                {
                  icon: "🔒",
                  title: "Private Rooms",
                  desc: "Invite-only links",
                },
                {
                  icon: "🎭",
                  title: "Reaction GIFs",
                  desc: "Express yourself",
                },
                { icon: "📱", title: "Mobile Ready", desc: "Watch anywhere" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 cursor-pointer"
                  whileHover={{
                    y: -5,
                    backgroundColor: "rgba(255,255,255,0.1)",
                  }}
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-xs opacity-70">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 3D Canvas phone + morphing blob */}
          <div className="w-full lg:w-1/2 mt-16 lg:mt-0 flex justify-center">
            <div className="relative w-full h-[500px]">
              <Canvas shadows>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={55} />
                <ambientLight intensity={0.4} />
                <directionalLight
                  position={[3, 5, 5]}
                  intensity={1.5}
                  castShadow
                  color="#ff6b81"
                />
                <pointLight
                  position={[-5, 5, 2]}
                  intensity={0.8}
                  color="#7c3aed"
                />
                <SoftShadows samples={17} size={10} rings={11} />
                <Stars radius={50} depth={30} count={2000} factor={4} />

                <Suspense fallback={null}>
                  <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1}>
                    {/* Morphing blob */}
                    <mesh position={[1.8, -0.5, 0]} castShadow>
                      <icosahedronGeometry args={[1.25, 2]} />
                      <MeshDistortMaterial
                        color="#ff6b81"
                        distort={0.6}
                        speed={2}
                        roughness={0.2}
                        transparent
                        opacity={0.8}
                      />
                    </mesh>

                    {/* Phone model */}
                    <PhoneModel />
                  </Float>
                  <OrbitControls
                    enablePan={false}
                    enableZoom={false}
                    enableRotate={false}
                    autoRotate={isHovered}
                    autoRotateSpeed={2}
                  />
                </Suspense>
              </Canvas>

              {/* Floating CTA */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  className="px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 font-medium flex items-center gap-2 cursor-pointer"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <span>Watch Demo</span>
                  <span className="text-xl">▶️</span>
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Morphing SVG bottom */}
        <div
          ref={morphRef}
          className="absolute inset-x-0 bottom-0 pointer-events-none"
        >
          <svg
            viewBox="0 0 800 300"
            preserveAspectRatio="none"
            className="w-full h-36"
          >
            <path
              d="M0,140 C100,60 260,220 400,140 C520,60 680,220 800,140 L800 300 L0 300 Z"
              fill="#0f172a"
            />
          </svg>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-8 h-8 rounded-full border-2 border-rose-400 flex items-center justify-center"
          >
            <motion.div
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-2 h-2 rounded-full bg-rose-400"
            />
          </motion.div>
          <span className="mt-2 text-sm text-rose-400">Scroll to explore</span>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-20 section-entrance">
        <StarBackground />
        <div className="max-w-6xl mx-auto px-6">
          <motion.h3
            className="text-3xl md:text-4xl font-bold mb-12 reveal text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Features that keep the{" "}
            <span className="text-rose-400">vibe flowing</span>
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔁",
                title: "Perfect Sync",
                desc: "Frame-perfect playback synced for everyone.",
                color: "from-rose-500/20 to-rose-700/20",
              },
              {
                icon: "🎤",
                title: "Voice Rooms",
                desc: "Optional voice channels for live reactions.",
                color: "from-indigo-500/20 to-indigo-700/20",
              },
              {
                icon: "🖼️",
                title: "Theme Packs",
                desc: "Curated romantic & party themes.",
                color: "from-purple-500/20 to-purple-700/20",
              },
            ].map((f, i) => (
              <motion.div
                key={i}
                className={`reveal p-6 rounded-2xl backdrop-blur-md border border-white/10 bg-gradient-to-br ${f.color}`}
                whileHover={{
                  y: -10,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)",
                }}
              >
                <div className="text-5xl mb-4">{f.icon}</div>
                <div className="font-bold text-xl mb-2">{f.title}</div>
                <div className="text-gray-300">{f.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DATE NIGHT SECTION */}
      <section className="py-20 bg-gradient-to-br from-rose-900/30 via-purple-900/30 to-indigo-900/30 backdrop-blur-sm section-entrance">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <motion.h3
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Date Night, <span className="text-rose-300">Redesigned</span>
            </motion.h3>

            <motion.p
              className="text-lg text-gray-300 mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Create private rooms with themed backdrops, synced playlists, and
              shared reactions — perfect for two.
            </motion.p>

            <div className="flex gap-4 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 shadow-xl text-white font-medium cursor-pointer"
              >
                Create Room
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 font-medium cursor-pointer"
              >
                Browse Themes
              </motion.button>
            </div>

            {/* Testimonial */}
            <motion.div
              className="mt-6 p-4 bg-black/30 rounded-xl border border-white/10 backdrop-blur-sm max-w-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-lg"
                    >
                      {i === 1 ? "👩" : "👨"}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="font-medium">
                    "Best date night app!" — Sade & Tunde
                  </div>
                  <div className="text-sm text-gray-400 mt-1">
                    Remote, synced and intimate.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="reveal relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full h-96 rounded-3xl overflow-hidden shadow-2xl transform transition-all hover:scale-[1.02]">
              {/* ADDED BACKGROUND IMAGE */}
              <img
                src={romanticBg}
                alt="Romantic movie night background"
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.opacity = 0.15;
                  console.error("bg load failed", e);
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-rose-400/10 via-purple-500/10 to-blue-500/10 z-10" />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="text-center">
                  <div className="text-5xl mb-2">🎬</div>
                  <div className="text-2xl font-bold">Romantic Movie Night</div>
                  <div className="mt-2 text-rose-200">
                    Now Playing: "Moonlight Chill"
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                className="absolute top-4 right-4 w-16 h-16 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-xl shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                ❤️
              </motion.div>
              <motion.div
                className="absolute bottom-8 left-8 w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-lg shadow-lg"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: 0.5 }}
              >
                🎵
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="py-20 section-entrance">
        <StarBackground />
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h3
            className="text-3xl md:text-4xl font-bold mb-4 reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Plans for <span className="text-rose-400">every vibe</span>
          </motion.h3>

          <motion.p
            className="text-gray-400 mb-12 max-w-2xl mx-auto reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Choose the perfect plan for your viewing experience. All plans
            include HD streaming and real-time sync.
          </motion.p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Free",
                price: "₦0",
                desc: "2 users/room, limited uploads",
                features: ["720p streaming", "Basic themes", "Public rooms"],
                popular: false,
                color: "from-gray-700/30 to-gray-800/30",
              },
              {
                name: "Chop Life",
                price: "₦1,999",
                desc: "Up to 6 users, longer videos",
                features: [
                  "1080p streaming",
                  "Premium themes",
                  "Private rooms",
                  "Reaction GIFs",
                ],
                popular: true,
                color: "from-rose-700/30 to-rose-900/30",
              },
              {
                name: "Odogwu",
                price: "₦4,999",
                desc: "Party rooms, priority support",
                features: [
                  "4K streaming",
                  "All themes",
                  "VIP rooms",
                  "Custom backgrounds",
                  "Priority support",
                ],
                popular: false,
                color: "from-purple-700/30 to-purple-900/30",
              },
            ].map((p, i) => (
              <motion.div
                key={i}
                className={`reveal p-8 rounded-3xl backdrop-blur-md border ${
                  p.popular
                    ? " relative border-rose-500/50 shadow-rose-500/20 pt-16" // Added pt-16 for popular cards
                    : "border-white/10 pt-8"
                } bg-gradient-to-b ${p.color} relative overflow-hidden`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.4 }}
              >
                {p.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-rose-500 text-white px-4 py-1 rounded-full text-sm font-bold z-10">
                    MOST POPULAR
                  </div>
                )}

                <div className="mb-6">
                  <div className="text-2xl font-bold mb-1">{p.name}</div>
                  <div className="text-4xl font-extrabold my-3">
                    {p.price}
                    <span className="text-lg font-normal">/month</span>
                  </div>
                  <div className="text-gray-400">{p.desc}</div>
                </div>

                <ul className="mb-8 text-left space-y-3">
                  {p.features.map((feature, j) => (
                    <li key={j} className="flex items-start">
                      <span className="text-rose-400 mr-2">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-lg font-medium cursor-pointer ${
                    p.popular
                      ? "bg-gradient-to-r from-rose-500 to-pink-500 shadow-lg shadow-rose-500/30"
                      : "bg-white/10 backdrop-blur-sm"
                  }`}
                >
                  Get Started
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-20 bg-gradient-to-b from-gray-900/50 to-slate-900/50 backdrop-blur-sm section-entrance">
        <StarBackground />
        <div className="max-w-6xl mx-auto px-6">
          <motion.h3
            className="text-3xl md:text-4xl font-bold mb-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Experience the <span className="text-rose-400">Magic</span>
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[1, 2, 3].map((n) => (
              <motion.div
                key={n}
                className="reveal overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800/50 to-slate-900/50 border border-white/10 backdrop-blur-sm"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: n * 0.1 }}
              >
                <div className="relative h-56">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 via-purple-500/20 to-rose-500/20" />
                  <div className="absolute inset-0 flex items-center justify-center text-6xl">
                    {n === 1 ? "🎥" : n === 2 ? "🎭" : "🎧"}
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-xl mb-2">Featured Room #{n}</h4>
                  <p className="text-gray-400 mb-4">
                    Peek into the vibe, live chat and synced playback.
                  </p>
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm cursor-pointer"
                    >
                      Preview
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 cursor-pointer"
                    >
                      Join Room
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 3D preview */}
          <motion.div
            className="w-full h-96 rounded-2xl overflow-hidden relative"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Canvas shadows>
              <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />
              <ambientLight intensity={0.3} />
              <pointLight
                position={[10, 10, 10]}
                intensity={1.5}
                color="#ff6b81"
              />
              <pointLight
                position={[-10, -10, -10]}
                intensity={0.5}
                color="#7c3aed"
              />
              <SoftShadows samples={17} size={10} rings={11} />

              <Float speed={2} rotationIntensity={0.8} floatIntensity={2}>
                <mesh>
                  <torusKnotGeometry args={[1.2, 0.4, 256, 32]} />
                  <MeshDistortMaterial
                    color="#7c3aed"
                    distort={0.6}
                    speed={2}
                    transparent
                    opacity={0.85}
                  />
                </mesh>
              </Float>
            </Canvas>

            <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-sm text-white px-4 py-2 rounded-lg">
              Interactive 3D Experience
            </div>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 section-entrance">
        <StarBackground />
        <div className="max-w-5xl mx-auto px-6">
          <motion.h3
            className="text-3xl md:text-4xl font-bold mb-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Loved by <span className="text-rose-400">couples and groups</span>
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                text: "ALKE made our long-distance movie nights feel like we were in the same room. The sync is perfect!",
                author: "Chidinma & Emeka",
                role: "Long-distance couple",
              },
              {
                text: "Our weekly movie club went from 5 people to 20 thanks to ALKE. Everyone stays perfectly in sync!",
                author: "Tunde's Movie Club",
                role: "Movie enthusiast group",
              },
              {
                text: "Date nights became magical again. The romantic themes and private rooms are just perfect.",
                author: "Aisha & Femi",
                role: "Married 5 years",
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                className="reveal p-6 bg-gradient-to-br from-gray-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl mb-4 text-rose-400">❝</div>
                <p className="text-gray-300 mb-6 italic">{t.text}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium">{t.author}</div>
                    <div className="text-sm text-gray-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-b from-slate-900/60 to-gray-900/60 backdrop-blur-sm section-entrance">
        <StarBackground />
        <div className="max-w-4xl mx-auto px-6">
          <motion.h3
            className="text-3xl md:text-4xl font-bold mb-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Frequently <span className="text-rose-400">Asked Questions</span>
          </motion.h3>

          <div className="space-y-4">
            {[
              {
                question: "How does syncing work?",
                answer:
                  "We use a proprietary synchronization technology that keeps playback in sync across all devices with millisecond precision, regardless of connection speed.",
              },
              {
                question: "Can we watch from mobile?",
                answer:
                  "Absolutely! ALKE is fully responsive and works perfectly on mobile devices. Download our app from the App Store or Google Play for the best experience.",
              },
              {
                question: "Is it free to use?",
                answer:
                  "Yes! Our basic plan is completely free. For more advanced features like HD streaming and private rooms, we offer premium plans at affordable prices.",
              },
              {
                question: "How many people can join a room?",
                answer:
                  "Our free plan supports up to 2 users per room. Our premium plans support up to 6 (Chop Life) or 20 (Odogwu) users per room.",
              },
            ].map((faq, i) => (
              <motion.div
                key={i}
                className="reveal bg-gray-800/30 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <details className="group">
                  <summary className="list-none p-6 cursor-pointer flex justify-between items-center">
                    <span className="font-medium text-lg">{faq.question}</span>
                    <span className="transition-transform group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <div className="px-6 pb-6 pt-0 text-gray-300 border-t border-white/10">
                    {faq.answer}
                  </div>
                </details>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <StarBackground />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            className="bg-gradient-to-br from-rose-900/30 via-purple-900/30 to-indigo-900/30 backdrop-blur-sm rounded-3xl p-12 border border-white/10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to transform your movie nights?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of users enjoying synchronized streaming
              experiences today.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 shadow-xl text-white font-bold text-lg cursor-pointer"
            >
              Get Started - It's Free!
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gradient-to-b from-gray-900 to-slate-900 border-t border-white/10">
        <StarBackground />
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="text-white font-bold text-2xl mb-2">ALKÉ</div>
            <div className="text-sm opacity-70">
              Watch together. Keep the vibe.
            </div>
          </div>
          <div className="flex gap-6">
            <a className="text-sm hover:text-rose-400 transition cursor-pointer">
              Terms
            </a>
            <a className="text-sm hover:text-rose-400 transition cursor-pointer">
              Privacy
            </a>
            <a className="text-sm hover:text-rose-400 transition cursor-pointer">
              Contact
            </a>
          </div>
          <div className="flex gap-4">
            {["🐦", "📘", "📸", "💼"].map((icon, i) => (
              <motion.a
                key={i}
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-lg cursor-pointer"
              >
                {icon}
              </motion.a>
            ))}
          </div>
        </div>
      </footer>

      {/* Custom styles */}
      <style>{`
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 15px;
          height: 10px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
          border-radius: 0px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #7c3aed, #ec4899);
          border-radius: 0px;
          border: 2px solid rgba(15, 23, 42, 0.5);
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #8b5cf6, #f472b6);
        }
        
        /* Custom Cursor */
        .cursor-interactive {
          transform: scale(1.5) !important;
          background: rgba(236, 72, 153, 0.2) !important;
          backdrop-filter: blur(2px);
          border-color: rgba(236, 72, 153, 0.8) !important;
        }
        
        @keyframes twinkle {
          0% { opacity: 0.2; }
          50% { opacity: 1; }
          100% { opacity: 0.2; }
        }
        
        .animate-twinkle {
          animation: twinkle 4s infinite;
        }
        
        html {
          scroll-behavior: smooth;
          cursor: none !important;
        }
        
        body {
          overflow-x: hidden;
        }
        
        a, button, details {
          cursor: none !important;
        }
      `}</style>
    </div>
  );
}
