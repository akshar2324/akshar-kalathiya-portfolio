"use client";

import dynamic from "next/dynamic";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import emailjs from "@emailjs/browser";
import {
  FaArrowUp,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaSearch,
} from "react-icons/fa";
import { owner, projects, roles, skillGroups, stats, techStack } from "@/data/portfolio";
import { useGithub } from "@/hooks/useGithub";

const Canvas = dynamic(() => import("@react-three/fiber").then((mod) => mod.Canvas), {
  ssr: false,
});

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: "easeOut" },
};

const navItems = ["About", "Skills", "Projects", "GitHub", "Contact"];

function useScrollReveal() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
}

function AnimatedField() {
  const points = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(520 * 3);
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = (Math.random() - 0.5) * 9;
      positions[i + 1] = (Math.random() - 0.5) * 7;
      positions[i + 2] = (Math.random() - 0.5) * 7;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  useFrame(({ clock }) => {
    points.rotateY(0.0009);
    points.rotateX(Math.sin(clock.elapsedTime * 0.2) * 0.0007);
  });

  return (
    <points geometry={points}>
      <pointsMaterial size={0.018} color="#00C896" transparent opacity={0.62} />
    </points>
  );
}

function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10 opacity-70">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.45} />
        <AnimatedField />
      </Canvas>
    </div>
  );
}

export default function PortfolioApp() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [activeSection, setActiveSection] = useState("about");
  const [showBackTop, setShowBackTop] = useState(false);
  const { profile, summary, loading } = useGithub(owner.githubUsername);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useScrollReveal();

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.toLowerCase());

    function handleScroll() {
      setShowBackTop(window.scrollY > window.innerHeight * 0.8);

      const current = sectionIds.findLast((id) => {
        const section = document.getElementById(id);
        return section ? section.offsetTop <= window.scrollY + 140 : false;
      });

      if (current) {
        setActiveSection(current);
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [navItems]);

  const filteredProjects = projects.filter((project) => {
    const matchesFilter = filter === "All" || project.category === filter;
    const haystack = `${project.title} ${project.description} ${project.tech.join(" ")}`.toLowerCase();
    return matchesFilter && haystack.includes(search.toLowerCase());
  });

  function sendContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (service && template && key) {
      emailjs.sendForm(service, template, form, key);
    }
    form.reset();
  }

  return (
    <main>
      <ThreeBackground />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="cursor-glow" aria-hidden="true" />
      <nav className="nav">
        <a href="#home" className="brand">AK.</a>
        <div className="nav-links">
          {navItems.map((item) => {
            const id = item.toLowerCase();
            return (
              <a className={activeSection === id ? "active" : ""} key={item} href={`#${id}`}>{item}</a>
            );
          })}
        </div>
      </nav>

      <section id="home" className="hero section reveal">
        <motion.div {...fadeUp} className="hero-copy">
          <span className="eyebrow">Hello, I&apos;m</span>
          <h1>{owner.name}</h1>
          <div className="typing" aria-label={roles.join(", ")}>
            {roles.map((role) => <span key={role}>{role}</span>)}
          </div>
          <p>{owner.title}</p>
          <div className="terminal">
            <span>$ build --domains ai android embedded backend</span>
            <strong>Complete products from hardware signals to cloud APIs.</strong>
          </div>
          <div className="actions">
            <a className="btn primary" href={owner.resumeUrl}><FaDownload /> Download Resume</a>
            <a className="btn ghost" href="#projects">View Projects</a>
          </div>
        </motion.div>
        <motion.div {...fadeUp} className="hero-panel">
          <div className="status-row"><span /> Available for senior engineering roles</div>
          <div className="metric-grid">
            {stats.map((item) => (
              <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="about" className="section split reveal">
        <motion.div {...fadeUp}>
          <span className="eyebrow">About</span>
          <h2>Engineer for systems where software meets the physical world.</h2>
        </motion.div>
        <motion.div {...fadeUp} className="glass">
          <p>I am a software engineer passionate about solving real-world problems through software, AI, and embedded systems. I enjoy building complete products from hardware integration to backend services and mobile applications.</p>
          <p>I specialize in Android development, Python backend development, Raspberry Pi systems, computer vision, networking, AI inference, and cloud infrastructure.</p>
        </motion.div>
      </section>

      <section id="experience" className="section">
        <motion.div {...fadeUp} className="section-head">
          <span className="eyebrow">Experience</span>
          <h2>Software Engineer at Mindron</h2>
        </motion.div>
        <motion.div {...fadeUp} className="timeline">
          {["Android applications", "Python applications", "Raspberry Pi", "Embedded Linux", "Camera systems", "Bluetooth communication", "Computer vision", "AI integration", "Network communication", "Hardware-software integration"].map((item) => (
            <div key={item} className="timeline-item">{item}</div>
          ))}
        </motion.div>
      </section>

      <section id="skills" className="section reveal">
        <motion.div {...fadeUp} className="section-head">
          <span className="eyebrow">Skills</span>
          <h2>Depth across product, platform, and infrastructure.</h2>
        </motion.div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article {...fadeUp} transition={{ delay: index * 0.04 }} className="skill-card" key={group.name}>
                <Icon />
                <h3>{group.name}</h3>
                <div>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="section">
        <motion.div {...fadeUp} className="tech-grid">
          {techStack.map(({ label, icon: Icon }) => <div key={label}><Icon /><span>{label}</span></div>)}
        </motion.div>
      </section>

      <section id="projects" className="section reveal">
        <motion.div {...fadeUp} className="section-head">
          <span className="eyebrow">Projects</span>
          <h2>Industrial-grade software, AI, and embedded products.</h2>
        </motion.div>
        <div className="project-tools">
          <label><FaSearch /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects" /></label>
          <div>{["All", "AI", "Android", "Embedded", "Backend", "Tools"].map((item) => <button className={filter === item ? "active" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>
        </div>
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <motion.article layout {...fadeUp} className="project-card" key={project.title}>
              <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
              <div className="project-body">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>{project.features.slice(0, 4).map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <div className="badges">{project.tech.map((tech) => <b key={tech}>{tech}</b>)}</div>
                <div className="project-links">
                  <a href={project.repo || owner.githubUrl}><FaGithub /> GitHub</a>
                  <a href={project.demo || "#contact"}><FaExternalLinkAlt /> Demo</a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="github" className="section github-section reveal">
        <motion.div {...fadeUp} className="section-head">
          <span className="eyebrow">GitHub Sync</span>
          <h2>Live repository signal with resilient fallbacks.</h2>
        </motion.div>
        <div className="github-grid">
          {[
            ["Followers", profile?.followers ?? "Ready"],
            ["Repositories", profile?.public_repos ?? projects.length],
            ["Stars", summary.stars || "Sync"],
            ["Languages", summary.languages.length || "8+"],
          ].map(([label, value]) => <div className="glass stat-card" key={label}><strong>{loading ? "..." : value}</strong><span>{label}</span></div>)}
        </div>
        <div className="repo-list">
          {(summary.recent.length ? summary.recent : projects.slice(0, 6)).map((item: any) => (
            <a className="repo-row" href={item.html_url || "#projects"} key={item.id || item.title}>
              <span>{item.name || item.title}</span>
              <small>{item.language || item.category} {item.stargazers_count ? `- ${item.stargazers_count} stars` : ""}</small>
            </a>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact reveal">
        <motion.div {...fadeUp}>
          <span className="eyebrow">Contact</span>
          <h2>Let&apos;s build something precise, useful, and production-ready.</h2>
          <div className="contact-links">
            <a href={`mailto:${owner.email}`}><FaEnvelope /> {owner.email}</a>
            <a href={owner.linkedinUrl}><FaLinkedin /> LinkedIn</a>
            <a href={profile?.html_url || owner.githubUrl}><FaGithub /> GitHub</a>
            <span><FaMapMarkerAlt /> {owner.location}</span>
          </div>
        </motion.div>
        <motion.form {...fadeUp} className="contact-form" onSubmit={sendContact}>
          <input name="name" placeholder="Name" required />
          <input name="email" type="email" placeholder="Email" required />
          <textarea name="message" placeholder="Project, role, or collaboration details" required />
          <button className="btn primary" type="submit">Send Message</button>
        </motion.form>
      </section>

      <footer>
        <span>Designed & Developed by Akshar Kalathiya</span>
        <a className={`back-top ${showBackTop ? "back-top-visible" : ""}`} href="#home" aria-label="Back to top"><FaArrowUp /></a>
      </footer>
    </main>
  );
}
