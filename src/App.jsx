import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

const links = [
  {
    label: "Event Website",
    href: "https://smartinternz.com/genai-forge-2026#challeneg_theme"
  },
  {
    label: "Register Now",
    href: "https://smartinternz.com/genai-forge-2026/register"
  },
  {
    label: "Login to LMS",
    href: "https://smartinternz.com/student-login"
  },
  {
    label: "Registration Confirmation",
    href: "https://forms.gle/xBY4KfGaiHtDGjw39"
  }
];

const notes = [
  "Register with College mail ID.",
  "Fill all the details in block letters only.",
  "Name as per the SSC.",
  "College name: B V C COLLGE OF ENGINEERING (copy & paste).",
  "Address: PALACHARLA, RAJAHMUNDRY."
];

const coordinators = [
  "Mr. P Chalapathi Rao — CSE, IT",
  "Mrs. Y Sowjanya — CSE (AIML), AIDS",
  "Mr. P D Srinivasa Rao — ECE"
];

const programTracks = [
  {
    title: "3 Days Online Bootcamp",
    description: "GenAI basics, tool mastery, and idea validation with expert-led sprints.",
    icon: "🧠"
  },
  {
    title: "2 Days Offline Hackathon",
    description: "Build with your team, meet mentors, and pitch your solution live on campus.",
    icon: "🏫"
  }
];

const benefits = [
  "Certificates for participation and excellence.",
  "Hands-on GenAI experience with real use cases.",
  "Industry mentorship & feedback loops.",
  "Internship opportunities for top teams."
];

const highlights = [
  {
    title: "National-Level Hackathon",
    detail: "Powered by SmartInternz and NASSCOM, built for ambitious innovators."
  },
  {
    title: "Open to Every Branch",
    detail: "All engineering & MCA students from any year are welcome."
  },
  {
    title: "Venue",
    detail: "BVC College of Engineering, Palacharla, Rajahmundry."
  }
];

const timeline = [
  {
    label: "Pre-Registration",
    detail: "Submit your details & lock the College mail ID registration."
  },
  {
    label: "Bootcamp",
    detail: "3 immersive online days to sharpen GenAI skills."
  },
  {
    label: "Hackathon",
    detail: "2 offline days to build, mentor, and present."
  },
  {
    label: "Showcase",
    detail: "Demo day with judges, industry feedback, and awards."
  }
];

const heroWords = ["Learn", "Build", "Innovate", "with AI"];

const buildParticles = () =>
  new Array(140).fill(null).map(() => ({
    position: new THREE.Vector3(
      THREE.MathUtils.randFloatSpread(20),
      THREE.MathUtils.randFloatSpread(12),
      THREE.MathUtils.randFloatSpread(20)
    ),
    speed: THREE.MathUtils.randFloat(0.2, 0.6)
  }));

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);
  const sectionRefs = useRef([]);
  const particleMeta = useMemo(() => buildParticles(), []);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const sections = sectionRefs.current;

    gsap.fromTo(
      ".hero__eyebrow",
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }
    );

    gsap.fromTo(
      ".hero__title span",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.1,
        delay: 0.2
      }
    );

    sections.forEach((section) => {
      if (!section) return;
      gsap.fromTo(
        section.querySelectorAll(".reveal"),
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%"
          }
        }
      );
    });

    const handleScroll = () => {
      const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const current = document.documentElement.scrollTop;
      setProgress(total ? (current / total) * 100 : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    const container = canvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const knotGeometry = new THREE.TorusKnotGeometry(3.2, 1, 120, 16);
    const knotMaterial = new THREE.MeshStandardMaterial({
      color: 0x7cfffd,
      metalness: 0.3,
      roughness: 0.2,
      emissive: 0x0b2b2c,
      emissiveIntensity: 0.8
    });
    const knot = new THREE.Mesh(knotGeometry, knotMaterial);
    group.add(knot);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    const spot = new THREE.SpotLight(0x8a7dff, 1.2, 60, Math.PI / 6, 0.4, 0.9);
    spot.position.set(10, 12, 12);
    scene.add(ambient, spot);

    const particleGeometry = new THREE.SphereGeometry(0.08, 12, 12);
    const particleMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x86f5ff,
      emissiveIntensity: 1
    });

    const particles = particleMeta.map((particle) => {
      const mesh = new THREE.Mesh(particleGeometry, particleMaterial);
      mesh.position.copy(particle.position);
      scene.add(mesh);
      return mesh;
    });

    let frameId;
    const animate = () => {
      knot.rotation.x += 0.004;
      knot.rotation.y += 0.006;
      group.rotation.y += 0.0018;

      particles.forEach((mesh, index) => {
        const meta = particleMeta[index];
        mesh.position.y += 0.005 * meta.speed;
        if (mesh.position.y > 7) {
          mesh.position.y = -7;
        }
      });

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frameId);
      renderer.dispose();
      knotGeometry.dispose();
      knotMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      particles.forEach((mesh) => mesh.geometry.dispose());
      container.removeChild(renderer.domElement);
    };
  }, [particleMeta]);

  return (
    <div className="app">
      <div className="progress" style={{ width: `${progress}%` }} />
      <header className="header">
        <div className="logo">
          <span className="logo__dot" />
          GenAI Forge 2026
        </div>
        <nav className="nav">
          <a href="#program">Program</a>
          <a href="#links">Links</a>
          <a href="#benefits">Benefits</a>
          <a href="#team">Team</a>
        </nav>
        <button
          className="theme-toggle"
          onClick={() =>
            setTheme((prev) => (prev === "dark" ? "light" : "dark"))
          }
          type="button"
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <main>
        <section className="hero" ref={(el) => (sectionRefs.current[0] = el)}>
          <div className="hero__content">
            <p className="hero__eyebrow">Student Update • BVC College of Engineering</p>
            <h1 className="hero__title">
              {heroWords.map((word) => (
                <span key={word}>{word}</span>
              ))}
            </h1>
            <p className="hero__subtitle reveal">
              GenAI Forge 2026 is a national-level Generative AI hackathon by
              SmartInternz in association with NASSCOM. Build with mentors, win
              recognition, and accelerate your GenAI journey.
            </p>
            <div className="hero__cta reveal">
              <a className="primary" href="https://smartinternz.com/genai-forge-2026/register">
                Register Now
              </a>
              <a className="ghost" href="https://forms.gle/xBY4KfGaiHtDGjw39">
                Confirm Registration
              </a>
            </div>
            <div className="hero__cards reveal">
              {highlights.map((item) => (
                <article key={item.title} className="glass">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__frame">
              <div className="hero__canvas" ref={canvasRef} />
              <div className="hero__stats">
                <div>
                  <p>Format</p>
                  <h4>3+2 Days</h4>
                </div>
                <div>
                  <p>Venue</p>
                  <h4>BVC College</h4>
                </div>
                <div>
                  <p>Eligibility</p>
                  <h4>All Years</h4>
                </div>
              </div>
            </div>
            <div className="hero__ticker">
              <span>✨ Learn • Build • Innovate with AI • Register Early</span>
              <span>✨ Learn • Build • Innovate with AI • Register Early</span>
            </div>
          </div>
        </section>

        <section
          id="program"
          className="section"
          ref={(el) => (sectionRefs.current[1] = el)}
        >
          <div className="section__header reveal">
            <p>Program Structure</p>
            <h2>Bootcamp + Hackathon = Launchpad</h2>
          </div>
          <div className="grid two">
            {programTracks.map((track) => (
              <article key={track.title} className="card reveal">
                <div className="card__icon">{track.icon}</div>
                <h3>{track.title}</h3>
                <p>{track.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section timeline"
          ref={(el) => (sectionRefs.current[2] = el)}
        >
          <div className="section__header reveal">
            <p>Journey Map</p>
            <h2>From Registration to Showcase</h2>
          </div>
          <div className="timeline__track">
            {timeline.map((item, index) => (
              <div key={item.label} className="timeline__item reveal">
                <span className="timeline__index">{index + 1}</span>
                <div>
                  <h3>{item.label}</h3>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="links"
          className="section links"
          ref={(el) => (sectionRefs.current[3] = el)}
        >
          <div className="section__header reveal">
            <p>Important Links</p>
            <h2>Everything you need in one place</h2>
          </div>
          <div className="grid two">
            {links.map((link) => (
              <a key={link.label} className="link-card reveal" href={link.href}>
                <div>
                  <h3>{link.label}</h3>
                  <p>{link.href}</p>
                </div>
                <span>↗</span>
              </a>
            ))}
          </div>
          <div className="notes reveal">
            <h3>Registration Notes</h3>
            <ul>
              {notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="benefits"
          className="section benefits"
          ref={(el) => (sectionRefs.current[4] = el)}
        >
          <div className="section__header reveal">
            <p>Benefits</p>
            <h2>Why you should join</h2>
          </div>
          <div className="grid two">
            {benefits.map((benefit) => (
              <article key={benefit} className="card reveal">
                <h3>{benefit}</h3>
                <p>Step into the future of AI with real-world challenges.</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="team"
          className="section team"
          ref={(el) => (sectionRefs.current[5] = el)}
        >
          <div className="section__header reveal">
            <p>Organizing Team</p>
            <h2>Lead & Coordinators</h2>
          </div>
          <div className="team__grid">
            <article className="card reveal">
              <h3>Convenor</h3>
              <p>Mr. M. Satyanarayana</p>
              <p className="muted">+91 99636 84479</p>
            </article>
            {coordinators.map((coordinator) => (
              <article key={coordinator} className="card reveal">
                <h3>Coordinator</h3>
                <p>{coordinator}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section cta"
          ref={(el) => (sectionRefs.current[6] = el)}
        >
          <div className="cta__content reveal">
            <h2>Register early — dates will be announced soon!</h2>
            <p>
              Team up, build boldly, and showcase your AI innovation at GenAI
              Forge 2026.
            </p>
          </div>
          <div className="cta__actions reveal">
            <a className="primary" href="https://smartinternz.com/genai-forge-2026/register">
              Register with College Mail
            </a>
            <a className="ghost" href="https://smartinternz.com/student-login">
              Login to LMS
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Made for GenAI Forge 2026 • BVC College of Engineering</p>
      </footer>
    </div>
  );
}
