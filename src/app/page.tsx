"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Briefcase,
  Code2,
  Database,
  Globe,
  Sun,
  Moon,
} from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const navItems = [
    { id: "about", label: "Tentang" },
    { id: "skills", label: "Keahlian" },
    { id: "experience", label: "Pengalaman" },
    { id: "projects", label: "Projek" },
    { id: "contact", label: "Kontak" },
  ];

  const { scrollY } = useScroll();
  const yProfile = useTransform(scrollY, [0, 400], [0, 80]);
  const yTitle = useTransform(scrollY, [0, 400], [0, 120]);
  const yDesc = useTransform(scrollY, [0, 400], [0, 160]);
  const bgY = useTransform(scrollY, [0, 400], [0, -120]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };

  return (
    <AnimatePresence>
      <motion.main
        key={darkMode ? "dark" : "light"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.4 } }}
        exit={{ opacity: 0 }}
        className={`${darkMode ? "dark" : ""}`}
      >
        <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 scroll-smooth transition-colors duration-500">

          {/* Navbar */}
          <header
            className={`fixed top-0 left-0 w-full z-50 transition-all ${
              scrolled
                ? "bg-white dark:bg-gray-800 shadow-md"
                : "bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
            }`}
          >
            <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
              <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                Ryzal.dev
              </h1>
              <nav className="hidden md:flex gap-6">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="text-gray-700 dark:text-gray-200 font-medium transition duration-300 hover:text-indigo-400 dark:hover:text-indigo-300 hover:shadow-neon hover:shadow-indigo-500/60"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                  {darkMode ? (
                    <Sun className="w-5 h-5 text-yellow-400" />
                  ) : (
                    <Moon className="w-5 h-5 text-gray-700" />
                  )}
                </button>
                <button
                  className="md:hidden text-gray-700 dark:text-gray-200"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  ☰
                </button>
              </div>
            </div>
            {menuOpen && (
              <div className="md:hidden bg-white dark:bg-gray-800 shadow px-6 py-4">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 text-gray-700 dark:text-gray-200 hover:text-indigo-400 dark:hover:text-indigo-300 transition duration-300 hover:shadow-neon hover:shadow-indigo-500/60"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </header>

          {/* Hero Section */}
          <section className="h-screen flex flex-col justify-center items-center text-center relative overflow-hidden">
            <motion.div
              style={{ y: bgY }}
              className="absolute inset-0 bg-gradient-to-b from-indigo-100 via-white to-gray-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-900 transition-colors duration-500"
            />

            <motion.div
              className="relative"
              style={{ y: yProfile }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/profile.png"
                alt="Foto Profil"
                width={160}
                height={160}
                className={`w-40 h-40 rounded-full shadow-lg border-4 border-white relative z-10 transition-all duration-500 ${
                  darkMode ? "shadow-indigo-500/50 animate-pulse" : ""
                }`}
              />
              <div
                className={`absolute inset-0 w-40 h-40 rounded-full blur-2xl ${
                  darkMode ? "bg-indigo-500/60 animate-pulse" : "bg-indigo-400/40 animate-pulse"
                }`}
              ></div>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl font-bold mt-6 relative z-10 transition-colors duration-500"
              style={{ y: yTitle }}
            >
              Ryzal Fadhillah
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mt-2 relative z-10 transition-colors duration-500"
              style={{ y: yDesc }}
            >
              Junior Developer | Passionate in Web & Mobile Development
            </motion.p>

            {/* Social Media Icons with Interactive Animations */}
            <motion.div
              className="flex gap-4 mt-6 relative z-10"
              style={{ y: yDesc }}
            >
              {[
                { href: "mailto:fadhillah.ryzal@gmail.com", icon: <Mail className="w-6 h-6" /> },
                { href: "https://github.com/ryzalfadhillah", icon: <Github className="w-6 h-6" /> },
                { href: "https://www.linkedin.com/in/ryzal-fadhillah-46281a238/", icon: <Linkedin className="w-6 h-6" /> },
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  target="_blank"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-700 dark:text-gray-200 hover:text-indigo-400 dark:hover:text-indigo-300 transition hover:shadow-neon hover:shadow-indigo-500/50"
                >
                  {item.icon}
                </motion.a>
              ))}
            </motion.div>
          </section>

          {/* About Section */}
          <motion.section
            id="about"
            className="container mx-auto py-20 px-6 text-center"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Tentang Saya</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Saya seorang Junior Developer dengan minat besar pada pengembangan
              aplikasi maupun website. Berpengalaman menggunakan teknologi modern seperti
              Next.js, React, Flutter, Golang, Python, dan Laravel. Saya senang belajar hal baru dan cepat
              beradaptasi dalam tim.
            </p>
          </motion.section>

          {/* Skills Section */}
          <motion.section
            id="skills"
            className="bg-white dark:bg-gray-800 py-20 px-6"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-center mb-12">Keahlian</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  icon: <Code2 className="w-10 h-10 text-indigo-600 mx-auto mb-4" />,
                  title: "Frontend Development",
                  desc: "Next.js, React, TailwindCSS, JavaScript, TypeScript",
                },
                {
                  icon: <Database className="w-10 h-10 text-indigo-600 mx-auto mb-4" />,
                  title: "Backend Development",
                  desc: "Laravel, Golang, Node.js, REST API, Authentication",
                },
                {
                  icon: <Globe className="w-10 h-10 text-indigo-600 mx-auto mb-4" />,
                  title: "Other Skills",
                  desc: "Python, Git, SQL, Docker, Cloud Deployment",
                },
              ].map((skill, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-gray-50 dark:bg-gray-700 p-6 rounded-2xl shadow hover:shadow-neon hover:shadow-indigo-500/50 transition text-center"
                >
                  {skill.icon}
                  <h3 className="font-semibold text-xl">{skill.title}</h3>
                  <p className="text-gray-600 dark:text-gray-200 mt-2 text-sm">{skill.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Experience Section */}
          <motion.section
            id="experience"
            className="container mx-auto py-20 px-6"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-12 text-center">Pengalaman</h2>
            <div className="flex flex-row justify-center flex-wrap gap-6 ">
              {[
                {
                  title: "Junior Developer",
                  company: "Mandiri Utama Finance (MUF)",
                  period: "Sep 2025 - Sekarang",
                },
                {
                  title: "Fullstack Developer (Freelance)",
                  company: "Berijalan Technocenter (PT Cipta Sedaya Digital Indonesia)",
                  period: "Feb 2024 - Jun 2025",
                },
                {
                  title: "Frontend Engineer (Internship)",
                  company: "Alterra Academy (PT Marka Kreasi Persada)",
                  period: "Feb 2023 - Jun 2023",
                },
              ].map((exp, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full md:w-1/3 bg-white dark:bg-gray-700 p-6 rounded-2xl shadow hover:shadow-neon hover:shadow-indigo-500/50 transition"
                >
                  <Briefcase className="w-8 h-8 text-indigo-600 mb-3" />
                  <h3 className="font-semibold text-xl">{exp.title}</h3>
                  <h4 className="text-indigo-600 font-medium">{exp.company}</h4>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{exp.period}</span>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Projects Section */}
          <motion.section
            id="projects"
            className="bg-gray-50 dark:bg-gray-900 py-20 px-6"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-12 text-center">Projek</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                {
                  title: "Sistem Deteksi Durian",
                  desc: "Menggunakan Streamlit dan algoritma YOLOv8 untuk mendeteksi jenis durian berdasarkan citra.",
                  image: "/deteksi-durian.png",
                },
                {
                  title: "HC System",
                  desc: "Aplikasi berbasis Laravel untuk memantau kehadiran dan produktivitas karyawan.",
                  image: "/hc-system.png",
                },
                {
                  title: "Preline",
                  desc: "Website modern dengan Next.js dan TailwindCSS dengan implementasi SEO.",
                  image: "/preline.png",
                },
              ].map((proj, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -6, scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white dark:bg-gray-700 p-5 rounded-2xl shadow hover:shadow-neon hover:shadow-indigo-500/50 transition"
                >
                  <div className="relative w-full h-40 mb-3 rounded-xl overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        className="object-cover"
                      />
                    </motion.div>
                  </div>
                  <h3 className="font-semibold text-lg">{proj.title}</h3>
                  <p className="text-gray-600 dark:text-gray-200 mt-2 text-sm">{proj.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Contact Section */}
          <motion.section
            id="contact"
            className="container mx-auto py-20 px-6 text-center"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Kontak</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Tertarik bekerja sama? Silakan hubungi saya lewat email.
            </p>
            <a
              href="mailto:fadhillah.ryzal@gmail.com"
              className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Kirim Email
            </a>
          </motion.section>

          {/* Footer */}
          <footer className="bg-gray-100 dark:bg-gray-800 py-6 text-center text-gray-600 dark:text-gray-300 mt-10">
            <p>© {new Date().getFullYear()} Ryzal Fadhillah. All rights reserved.</p>
            <div className="flex justify-center gap-4 mt-3">
              <a
                href="https://github.com/ryzalfadhillah"
                target="_blank"
                className="hover:text-indigo-600"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/ryzal-fadhillah-46281a238/"
                target="_blank"
                className="hover:text-indigo-600"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:fadhillah.ryzal@gmail.com"
                className="hover:text-indigo-600"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </footer>
        </div>
      </motion.main>
    </AnimatePresence>
  );
}
