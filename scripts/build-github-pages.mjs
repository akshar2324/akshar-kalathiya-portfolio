import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const outDir = "dist-pages";

const projects = [
  ["Trusure Mega", "Industrial AI inspection system using Raspberry Pi and camera technology.", "Embedded", "trusure-mega.svg"],
  ["Trusure Median", "Android-based industrial inspection application with Bluetooth communication and camera processing.", "Android", "trusure-median.svg"],
  ["AkSpend", "Offline personal finance manager with budget tracking, CSV export, and local encrypted storage.", "Tools", "akspend.svg"],
  ["AI Image Processing System", "Python application for image enhancement, batch computer vision, and model-assisted processing.", "AI", "ai-image.svg"],
  ["Spectrometer Diamond Identification", "AI-assisted diamond identification using spectroscopy and image analysis.", "AI", "spectrometer.svg"],
  ["Raspberry Pi Camera Streaming", "Real-time video streaming server powered by Flask and Picamera2.", "Backend", "pi-streaming.svg"],
  ["Server Infrastructure", "Distributed infrastructure using Docker, GPU workers, PostgreSQL, WireGuard, NAS, and load balancing.", "Backend", "server-infra.svg"],
  ["Automation Tools", "Desktop utilities and productivity applications built with Python.", "Tools", "automation.svg"],
];

const skills = [
  ["Languages", "Python, Java, Kotlin, C, C++, Dart, SQL, JavaScript, TypeScript"],
  ["Mobile", "Android, Jetpack Compose, Camera2 API, Flutter"],
  ["Backend", "Flask, REST APIs, Firebase, SQLite, PostgreSQL"],
  ["Embedded", "Raspberry Pi, Linux, Bluetooth, GPIO, UART, I2C, SPI"],
  ["AI & Vision", "OpenCV, PyTorch, TensorFlow Lite, Image Processing, Machine Learning"],
  ["Cloud & DevOps", "Git, GitHub, Docker, Linux Servers, NGINX, WireGuard, Firebase, CI/CD"],
];

await rm(outDir, { recursive: true, force: true });
await mkdir(`${outDir}/projects`, { recursive: true });
if (existsSync("public/projects")) {
  await cp("public/projects", `${outDir}/projects`, { recursive: true });
}
if (existsSync("public/og.svg")) {
  await cp("public/og.svg", `${outDir}/og.svg`);
}
if (existsSync("public/favicon.svg")) {
  await cp("public/favicon.svg", `${outDir}/favicon.svg`);
}
if (existsSync("public/resume.pdf")) {
  await cp("public/resume.pdf", `${outDir}/resume.pdf`);
}

const projectCards = projects.map(([title, description, category, image]) => `
  <article class="card project" data-category="${category}">
    <img src="./projects/${image}" alt="${title} preview" loading="lazy">
    <div><span>${category}</span><h3>${title}</h3><p>${description}</p></div>
  </article>
`).join("");

const skillCards = skills.map(([title, body]) => `
  <article class="card"><span>${title}</span><h3>${title}</h3><p>${body}</p></article>
`).join("");

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Akshar Kalathiya | Software Engineer</title>
  <meta name="description" content="Portfolio for Akshar Kalathiya across AI, embedded systems, Android, Python, and backend engineering.">
  <meta property="og:title" content="Akshar Kalathiya | Software Engineer">
  <meta property="og:description" content="AI, embedded systems, Android, Python backend, and infrastructure portfolio.">
  <meta property="og:image" content="./og.svg">
  <link rel="icon" href="./favicon.svg">
  <link rel="stylesheet" href="./style.css">
</head>
<body>
  <nav><a class="brand" href="#home">AK.</a><div><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div></nav>
  <main>
    <section id="home" class="hero">
      <div>
        <span class="eyebrow">Hello, I'm</span>
        <h1>Akshar Kalathiya</h1>
        <p class="roles">Software Engineer / Android Developer / AI Engineer / Embedded Systems Engineer</p>
        <p class="lead">I build complete products from hardware integration to backend services and mobile applications.</p>
        <div class="actions"><a class="button primary" href="./resume.pdf">Download Resume</a><a class="button" href="#projects">View Projects</a></div>
      </div>
      <aside class="panel"><strong>End-to-end engineer</strong><p>AI inference, embedded Linux, Android apps, computer vision, networking, cloud infrastructure, and production-minded backend systems.</p></aside>
    </section>
    <section id="about" class="split"><h2>Engineer for systems where software meets the physical world.</h2><div class="panel"><p>I am a software engineer passionate about solving real-world problems through software, AI, and embedded systems. I specialize in Android development, Python backend development, Raspberry Pi systems, computer vision, networking, AI inference, and cloud infrastructure.</p></div></section>
    <section><h2>Software Engineer at Mindron</h2><div class="chips">${["Android applications", "Python applications", "Raspberry Pi", "Embedded Linux", "Camera systems", "Bluetooth communication", "Computer vision", "AI integration", "Network communication", "Hardware-software integration"].map((item) => `<span>${item}</span>`).join("")}</div></section>
    <section id="skills"><h2>Skills</h2><div class="grid">${skillCards}</div></section>
    <section id="projects"><h2>Projects</h2><div class="grid projects">${projectCards}</div></section>
    <section id="contact" class="split"><h2>Let's build something precise, useful, and production-ready.</h2><div class="panel links"><a href="mailto:hello@aksharkalathiya.dev">hello@aksharkalathiya.dev</a><a href="https://github.com/akshar2324">GitHub</a><a href="https://www.linkedin.com/">LinkedIn</a><span>India</span></div></section>
  </main>
  <footer>Designed & Developed by Akshar Kalathiya</footer>
</body>
</html>`;

const css = `@font-face{font-family:Blore;src:url("./fonts/Blore.woff2") format("woff2"),url("./fonts/Blore.woff") format("woff"),url("./fonts/Blore.otf") format("opentype");font-display:swap}:root{--bg:#030404;--fg:#f7fbfa;--muted:#9aa6a2;--line:rgba(255,255,255,.1);--panel:rgba(17,20,20,.72);--emerald:#00c896;--display:Blore,Georgia,serif}*{box-sizing:border-box;scroll-behavior:smooth}body{margin:0;background:radial-gradient(circle at 72% 8%,rgba(0,200,150,.16),transparent 24rem),linear-gradient(180deg,#050606,#090b0b 58%,#020303);color:var(--fg);font-family:Inter,Arial,sans-serif}a{color:inherit;text-decoration:none}nav{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;gap:1rem;padding:1rem clamp(1rem,5vw,4rem);background:rgba(3,4,4,.82);border-bottom:1px solid var(--line);backdrop-filter:blur(16px)}nav div{display:flex;gap:clamp(.8rem,2vw,1.5rem);flex-wrap:wrap;justify-content:flex-end;color:var(--muted)}.brand,.eyebrow,.roles,.card span{color:var(--emerald)}main,footer{width:min(1180px,calc(100% - 2rem));margin:auto}.hero{min-height:calc(100vh - 4rem);display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:clamp(2rem,6vw,5rem)}section{padding:clamp(4rem,8vw,7rem) 0}h1,h2,h3,p{margin:0}h1,h2{font-family:var(--display);font-weight:500;line-height:.96}h1{max-width:12ch;font-size:clamp(3.2rem,9vw,7rem);margin-top:.8rem}h2{max-width:13ch;font-size:clamp(2rem,5vw,4rem)}p{color:var(--muted);line-height:1.7}.lead{max-width:44rem;margin-top:1rem;font-size:1.08rem}.roles{margin-top:1rem;font-size:clamp(1.15rem,3vw,1.8rem);font-family:var(--display)}.actions{display:flex;flex-wrap:wrap;gap:.8rem;margin-top:1.4rem}.button{display:inline-flex;align-items:center;min-height:3rem;padding:0 1rem;border:1px solid var(--line);border-radius:8px;font-weight:800}.primary{background:var(--emerald);border-color:var(--emerald);color:#001713}.panel,.card{background:var(--panel);border:1px solid var(--line);border-radius:8px;box-shadow:0 24px 80px rgba(0,0,0,.34);backdrop-filter:blur(18px)}.panel{padding:clamp(1rem,3vw,1.5rem)}.panel strong{display:block;margin-bottom:.7rem;font-size:1.4rem}.split{display:grid;grid-template-columns:.9fr 1.1fr;gap:2rem}.chips{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1.2rem}.chips span{padding:.65rem .8rem;border-left:2px solid var(--emerald);background:rgba(255,255,255,.04)}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;margin-top:1.2rem}.card{overflow:hidden;padding:1rem}.project{padding:0}.project img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}.project div{padding:1rem}.card h3{margin:.35rem 0 .55rem}.links{display:grid;gap:.8rem}footer{padding:2rem 0 3rem;color:var(--muted);border-top:1px solid var(--line)}@media(max-width:900px){.hero,.split{grid-template-columns:1fr}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:620px){nav{align-items:flex-start}.grid{grid-template-columns:1fr}h1{font-size:clamp(3rem,18vw,4.2rem)}}`;

await writeFile(`${outDir}/index.html`, html);
await writeFile(`${outDir}/style.css`, css);
await writeFile(`${outDir}/.nojekyll`, "");
