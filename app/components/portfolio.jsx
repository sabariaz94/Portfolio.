"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);

  // Toggle dark mode (if you want to use this function, you can add a button to call it)
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  useEffect(() => {
    // Mobile menu toggle
    const toggleBtn = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");

    if (toggleBtn && menu) {
      toggleBtn.addEventListener("click", () => {
        menu.classList.toggle("hidden");
      });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
        if (menu && !menu.classList.contains("hidden")) {
          menu.classList.add("hidden");
        }
      });
    });

    // Form submission (demo)
    const contactForm = document.querySelector("form");
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert(
          "Thank you for your message! This is a demo form - in a real app this would submit to a server."
        );
        contactForm.reset();
      });
    }
  }, []);

  return (
    <>
      <div className="bg-gray-50 text-gray-800 font-inter">
        {/* ✅ NAVBAR */}
        <nav className="navbar fixed w-full px-6 py-4 z-50 bg-white/80 shadow-sm backdrop-blur-md">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <a href="#" className="text-2xl font-bold text-blue-600">
              My Portfolio
            </a>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-blue-600 transition">Home</a>
              <a href="#about" className="hover:text-blue-600 transition">About</a>
              <a href="#skills" className="hover:text-blue-600 transition">Skills</a>
              <a href="#projects" className="hover:text-blue-600 transition">Projects</a>
              <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
            </div>
            <button className="md:hidden focus:outline-none" id="menu-toggle">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
          <div className="md:hidden hidden absolute top-16 left-0 w-full bg-white shadow-lg py-4" id="mobile-menu">
            <a href="#home" className="block px-6 py-2 hover:bg-gray-100">Home</a>
            <a href="#about" className="block px-6 py-2 hover:bg-gray-100">About</a>
            <a href="#skills" className="block px-6 py-2 hover:bg-gray-100">Skills</a>
            <a href="#projects" className="block px-6 py-2 hover:bg-gray-100">Projects</a>
            <a href="#contact" className="block px-6 py-2 hover:bg-gray-100">Contact</a>
          </div>
        </nav>
        {/* Hero Section */}
        <section id="home" className="py-20 px-6 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
            {/* Text Content */}
            <div
              className="md:w-1/2 mb-10 md:mb-0 text-center md:text-left"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-snug">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-blue-500 to-cyan-400 text-transparent bg-clip-text">
                  Saba Muhammad Riaz
                </span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-600 dark:text-gray-300">
                Web Developer
              </h2>
              <p className="text-lg mb-8 leading-relaxed text-gray-700 dark:text-gray-400">
                I build efficient, scalable web applications using  React, and Node.js. Passionate about creating seamless
                user experiences with robust backend systems.
              </p>
              <div className="flex space-x-4 justify-center md:justify-start">
                <a
                  href="#contact"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg transform hover:scale-105 transition"
                >
                  Get In Touch
                </a>
                <a
                  href="#projects"
                  className={`${
                    darkMode
                      ? "bg-gray-800 hover:bg-gray-700 text-white"
                      : "bg-gray-200 hover:bg-gray-300 text-gray-900"
                  } px-6 py-3 rounded-xl shadow-md transform hover:scale-105 transition`}
                >
                  View My Work
                </a>
              </div>
            </div>
            <div className="md:w-1/3 flex justify-center relative">
              <div className="relative group">
               <img
                  src="https://ecs-production-assets-598a16de.recognizeapp.com/assets/pages/home-index/2025/hero/woman-laptop-11675179214233f9a1123f9bf062d065782b803898867fe310b734e57fcab7c9.png"
                  alt="Portrait of a professional MERN stack developer"
                  width={320}
                  height={320}
                  className="rounded-full border-4 border-blue-500 shadow-2xl group-hover:scale-105 transition"
                />
                <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-5 py-3 rounded-xl shadow-lg backdrop-blur-md">
                  🚀 5+ Years Experience
                </div>
              </div>
            </div>
          </div>
        </section>

     {/* ✅ ABOUT */}
<section id="about" className="py-20 px-6 bg-black text-white">
  <div className="max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
      About Me
    </h2>
    <div className="flex flex-col md:flex-row items-center gap-12">
      
      {/* Left Image */}
      <div className="md:w-1/3">
        <img
          src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0bfd328e-bd9e-4034-af18-c3e565fe6ee0.png"
          alt="Developer working"
          className="rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Right Content */}
      <div className="md:w-2/3">
        <h3 className="text-2xl font-semibold mb-4 text-blue-400">Who I Am</h3>
        <p className="text-lg mb-6 text-gray-300">
          I'm a passionate web developer with 5+ years of experience creating modern web applications...
        </p>

        <h3 className="text-2xl font-semibold mb-4 text-purple-400">My Approach</h3>
        <p className="text-lg mb-6 text-gray-300">
          I believe in user-centered design and robust engineering...
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="flex items-center text-gray-200">✅ 100+ Projects Completed</div>
          <div className="flex items-center text-gray-200">✅ 40+ Happy Clients</div>
          <div className="flex items-center text-gray-200">✅ 5 Years Experience</div>
          <div className="flex items-center text-gray-200">✅ Remote Freelance Available</div>
        </div>

        {/* Resume Button */}
        <a
          href="/Images/Saba-developer-cv.pdf"
          download
          className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition"
        >
          Download Resume
        </a>
      </div>
    </div>
  </div>
</section>

{/* ✅ SKILLS */}
<section id="skills" className="py-20 px-6 bg-black text-white">
  <div className="max-w-6xl mx-auto">
    {/* Heading */}
    <h2 className="text-3xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
      My Skills
    </h2>

    {/* Skills Grid */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {/* Skill Card */}
      {[
        
  {
    name: "Python",
    desc: "AI, Data Science, Automation",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
  },
  {
    name: "Next.js",
    desc: "SSR, API Routes, Full-Stack",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
  },
  {
    name: "AI Agents",
    desc: "LangChain, AutoGPT, Task Automation",
    icon: "https://cdn-icons-png.flaticon.com/512/4712/4712105.png"
  },


        {
          name: "JavaScript",
          desc: "ES6+, Async, Modules",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
        },
        {
          name: "React",
          desc: "Hooks, Context, Router",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
        },
        {
          name: "Node.js",
          desc: "Express, APIs, Authentication",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
        },
        {
          name: "CSS",
          desc: "Flexbox, Grid, Animations",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
        },
        {
          name: "HTML5",
          desc: "Semantic, Accessibility",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
        },
        {
          name: "Git",
          desc: "Version Control, GitHub, CI/CD",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
        },
        {
          name: "TypeScript",
          desc: "Interfaces, Types, Generics",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
        },
      ].map((skill, index) => (
        <div
          key={index}
          className="skill-item bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl shadow-lg text-center transform hover:-translate-y-2 hover:shadow-2xl transition duration-300"
        >
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <img src={skill.icon} alt={skill.name} className="w-8 h-8" />
          </div>
          <h3 className="font-semibold text-lg mb-2 text-blue-400">{skill.name}</h3>
          <p className="text-gray-300 text-sm">{skill.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>



      {/* 🚀 FEATURED PROJECTS (Modern UI) */}
<section id="projects" className="py-20 px-6 bg-black text-white relative overflow-hidden">
  <div className="max-w-6xl mx-auto relative z-10">
    <h2 className="text-4xl font-bold mb-16 text-center bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
      Featured Projects
    </h2>

    {/* Project Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {[
        {
          title: "E-Commerce Website",
          desc: "A modern e-commerce platform where users can browse products, add to cart, and checkout securely.",
          img: "https://neilpatel.com/wp-content/uploads/2023/02/create-ecommerce-website-006.webp",
          tech: ["React", "JS", "Node.js"],
          demo: "https://braflame.shop",
          code: "https://github.com/sabariaz94/BraEco..gite"
        },
        {
          title: "University Management System",
          desc: "A comprehensive system for handling student enrollment, course management, and faculty operations.",
          img: "https://www.mobitsolutions.com/wp-content/uploads/2023/04/Key-Features-1024x569.jpg",
          tech: ["Next.js", "Stripe", "MongoDB"],
          demo: "https://university-management-system-ev9p6zcgkkyzxapxydyywk.streamlit.app/",
          code: "https://github.com/sabariaz94/University-Management-System..git"
        },
        {
          title: "AI Personal Assistant",
          desc: "An AI-powered assistant that helps manage daily tasks, schedule events, and send reminders.",
          img: "https://cdn.prod.website-files.com/61bb26fe53aeb2a18bbd17e4/67da9fd247cf452ad4eb6df0_Hero%20Image.webp",
          tech: ["Python", "API"],
          demo: "https://ai-personal-assistant-saba-riaz.streamlit.app",
          code: "https://github.com/sabariaz94/AI-Personal-Assistant..git"
        }
      ].map((project, index) => (
        <div
          key={index}
          className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-600/30 transition transform hover:-translate-y-3 duration-300"
        >
          {/* Image */}
          <div className="relative overflow-hidden">
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-70 group-hover:opacity-90 transition"></div>
          </div>

          {/* Content */}
          <div className="p-6 relative z-10">
            <h3 className="text-xl font-semibold mb-3 text-blue-400 group-hover:text-purple-400 transition">
              {project.title}
            </h3>
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.desc}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-md shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex space-x-4">
              <a
                href={project.demo}
                target="_blank"
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-sm font-medium shadow-md hover:opacity-90 transition"
              >
                🔗 Live Demo
              </a>
              <a
                href={project.code}
                target="_blank"
                className="px-4 py-2 bg-gray-700 text-white rounded-lg text-sm font-medium shadow-md hover:bg-gray-600 transition"
              >
                💻 Source Code
              </a>
            </div>
          </div>
        </div>
      ))}
   <div className="mt-12 flex justify-center">
  <a
    href="https://github.com/sabariaz94"
    target="_blank"
    className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition shadow-lg"
  >
    View All Projects
  </a>
</div>

    </div>
  </div>
</section>


  

  {/* 🌟 ATTRACTIVE CONTACT SECTION (Black + Modern Theme) */}
  <section id="contact" className="py-20 px-6 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-10"></div>
    <div className="max-w-6xl mx-auto relative z-10">
      <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        Get In Touch
      </h2>
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Side Info */}
        <div className="bg-gray-800/40 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-gray-700">
          <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
          <p className="mb-8 text-gray-300">
            Feel free to reach out if you're looking for a developer or just want to connect. 🚀
          </p>
          <div className="space-y-4">
            <p className="flex items-center gap-3">
              <span className="w-10 h-10 flex items-center justify-center bg-blue-600 rounded-full">📧</span>
              sabaranicool94@gmail.com
            </p>
            <p className="flex items-center gap-3">
              <span className="w-10 h-10 flex items-center justify-center bg-green-600 rounded-full">📞</span>
              03052611694
            </p>
            <p className="flex items-center gap-3">
              <span className="w-10 h-10 flex items-center justify-center bg-purple-600 rounded-full">📍</span>
              Karachi, Pakistan
            </p>
          </div>
        </div>
        {/* Right Side Form */}
        <div className="bg-gray-800/40 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-gray-700">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                className="w-full px-4 py-3 border border-gray-600 bg-gray-900/60 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-600 bg-gray-900/60 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Enter subject"
                className="w-full px-4 py-3 border border-gray-600 bg-gray-900/60 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                className="w-full px-4 py-3 border border-gray-600 bg-gray-900/60 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition shadow-lg"
            >
              🚀 Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>

  {/* ✅ FOOTER */}
<footer className="py-8 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white text-center">
  <div className="max-w-6xl mx-auto">
    {/* Name */}
    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
      Saba Riaz
    </h2>

    {/* Navigation Links */}
    <div className="flex justify-center space-x-6 mt-4">
      <a href="#home" className="hover:text-blue-400 transition">Home</a>
      <a href="#about" className="hover:text-blue-400 transition">About</a>
      <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
      <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
    </div>

    {/* Social Links */}
    <div className="flex justify-center space-x-4 mt-4">
      <a
        href="https://www.linkedin.com/in/sabariaz94/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition shadow-md"
      >
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
          alt="LinkedIn"
          className="w-5 h-5"
        />
        LinkedIn
      </a>
    </div>

    {/* Copyright */}
    <p className="mt-6 text-gray-400 text-sm">
      © {new Date().getFullYear()} Saba Riaz | All Rights Reserved
    </p>
  </div>

  {/* Dark Mode Toggle Button */}
  <button
    onClick={toggleDarkMode}
    className={`fixed bottom-4 right-4 p-3 rounded-full shadow-lg transition-colors ${
      darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-800"
    }`}
  >
    {darkMode ? "🌙" : "☀️"}
  </button>
</footer>
    </div>
); </> ); }

