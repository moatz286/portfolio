import React, { useEffect, useState } from "react";
import { ACCENT, AMBER, BG, PANEL, LINE, TEXT, MUTED } from "./theme";
import { Eyebrow, Roi } from "./ui";
import { getProjectBySlug } from "./projects";

/* ============================================================
   PROJECT DETAIL — case-study page for a single project.
   Reuses "The Viewer" design language (DICOM tags, ROI frames)
   from the homepage so it reads as the same site, not a bolt-on.
   ============================================================ */

export default function ProjectDetail({ slug }) {
  const project = getProjectBySlug(slug);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  if (!project) {
    return (
      <div className="site">
        <style>{sharedCss}</style>
        <div className="wrap" style={{ padding: "120px 0", textAlign: "center" }}>
          <p className="mono" style={{ color: MUTED }}>PROJECT NOT FOUND</p>
          <a className="btn btn-ghost" href="#projects" style={{ display: "inline-block", marginTop: 20 }}>
            ← BACK TO PROJECTS
          </a>
        </div>
      </div>
    );
  }

  const gallery = (project.gallery || []).map((g) =>
    typeof g === "string" ? { src: g, caption: "" } : g
  );

  return (
    <div className="site">
      <style>{sharedCss}</style>

      <nav className="nav">
        <div className="nav-inner">
          <a className="brand display" href="#" style={{ textDecoration: "none" }}>
            MUTAZ<b>.</b>EISSA
          </a>
          <a className="back-link" href="#projects">← BACK TO PROJECTS</a>
        </div>
      </nav>

      <header className="detail-hero">
        <div className="wrap">
          <Eyebrow tag={project.tag}>Project case study</Eyebrow>
          <h1 className="detail-title display">{project.name}</h1>

          <div className="detail-meta mono">
            {project.category && (
              <div className="meta-item">
                <span className="meta-k">CATEGORY</span>
                <span>{project.category}</span>
              </div>
            )}
            {project.client && (
              <div className="meta-item">
                <span className="meta-k">CLIENT</span>
                <span>{project.client}</span>
              </div>
            )}
            {project.date && (
              <div className="meta-item">
                <span className="meta-k">DATE</span>
                <span>{project.date}</span>
              </div>
            )}
          </div>

          <div className="stack-row">
            {project.stack.map((s) => (
              <span className="stack-tag" key={s}>{s}</span>
            ))}
          </div>
        </div>
      </header>

      <section>
        <div className="wrap">
          <p className="detail-desc">{project.detailDesc || project.desc}</p>

          <div className="cta-row" style={{ marginTop: 26, marginBottom: 40 }}>
            {project.live && (
              <a className="btn btn-solid" href={project.live} target="_blank" rel="noreferrer">
                LIVE SITE ↗
              </a>
            )}
            {(project.links || []).map((l) => (
              <a className="btn btn-ghost" key={l.href} href={l.href} target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ))}
            {project.code && (
              <a className="btn btn-ghost" href={project.code} target="_blank" rel="noreferrer">
                GITHUB ↗
              </a>
            )}
          </div>

          {gallery.length > 0 && (
            <>
              <Eyebrow tag="(0028,0010)">Screenshots</Eyebrow>
              <div className="gallery-grid">
                {gallery.map((g, i) => (
                  <Roi key={g.src} className="gallery-item" style={{}}>
                    <button
                      className="gallery-btn"
                      onClick={() => setLightbox(i)}
                      aria-label={`Open screenshot ${i + 1} full size`}
                    >
                      <img src={g.src} alt={g.caption || `${project.name} screenshot ${i + 1}`} loading="lazy" style={g.position && { objectPosition: g.position }} />
                    </button>
                    {g.caption && <span className="gallery-caption mono">{g.caption}</span>}
                  </Roi>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img src={gallery[lightbox].src} alt={gallery[lightbox].caption || project.name} />
          <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">✕</button>
        </div>
      )}

      <footer>
        © {new Date().getFullYear()} MUTAZ EISSA · BUILT WITH REACT <span className="on">·</span> KHARTOUM → THE CLOUD
      </footer>
    </div>
  );
}

/* Shared primitives (tokens, reset, nav, eyebrow, roi, buttons, footer)
   plus this page's own layout rules. Kept self-contained so this page
   never depends on the homepage having mounted first. */
const sharedCss = `
  @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap');

  :root {
    --accent: ${ACCENT}; --amber: ${AMBER}; --bg: ${BG};
    --panel: ${PANEL}; --line: ${LINE}; --text: ${TEXT}; --muted: ${MUTED};
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  .site { background: var(--bg); color: var(--text); font-family: 'Inter', system-ui, sans-serif; line-height: 1.6; overflow-x: hidden; min-height: 100vh; }
  .display { font-family: 'Chakra Petch', sans-serif; }
  .mono { font-family: 'IBM Plex Mono', monospace; }
  .wrap { max-width: 1100px; margin: 0 auto; padding: 0 20px; }
  section { padding: 60px 0 88px; border-top: 1px solid var(--line); }
  a { color: inherit; }

  .eyebrow { display: flex; align-items: center; gap: 12px; font-family: 'IBM Plex Mono', monospace; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); margin-bottom: 14px; }
  .eyebrow-tag { color: var(--accent); }
  .eyebrow-line { width: 34px; height: 1px; background: var(--line); }

  .roi { position: relative; }
  .roi-c { position: absolute; width: 14px; height: 14px; border-color: var(--accent); border-style: solid; border-width: 0; opacity: 0.85; pointer-events: none; transition: width .25s ease, height .25s ease; }
  .roi-tl { top: 0; left: 0; border-top-width: 2px; border-left-width: 2px; }
  .roi-tr { top: 0; right: 0; border-top-width: 2px; border-right-width: 2px; }
  .roi-bl { bottom: 0; left: 0; border-bottom-width: 2px; border-left-width: 2px; }
  .roi-br { bottom: 0; right: 0; border-bottom-width: 2px; border-right-width: 2px; }
  .roi:hover .roi-c { width: 22px; height: 22px; }

  .nav { position: sticky; top: 0; z-index: 50; background: rgba(7,11,18,0.82); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }
  .nav-inner { max-width: 1100px; margin: 0 auto; padding: 14px 20px; display: flex; align-items: center; justify-content: space-between; }
  .brand { font-family: 'Chakra Petch', sans-serif; font-weight: 700; font-size: 17px; letter-spacing: 0.04em; cursor: pointer; }
  .brand b { color: var(--accent); }
  .back-link { font-family: 'IBM Plex Mono', monospace; font-size: 13px; color: var(--muted); text-decoration: none; border-bottom: 1px solid transparent; transition: color .2s, border-color .2s; }
  .back-link:hover, .back-link:focus-visible { color: var(--accent); border-color: var(--accent); }

  .btn { font-family: 'Chakra Petch', sans-serif; font-weight: 600; font-size: 15px; letter-spacing: 0.05em; padding: 13px 28px; cursor: pointer; border: 1px solid var(--accent); border-radius: 3px; display: inline-block; text-decoration: none; transition: transform .18s ease, box-shadow .18s ease, background .18s ease; }
  .btn:active { transform: translateY(1px); }
  .btn-solid { background: var(--accent); color: #04121A; }
  .btn-solid:hover, .btn-solid:focus-visible { box-shadow: 0 0 26px rgba(59,227,255,0.45); transform: translateY(-2px); }
  .btn-ghost { background: transparent; color: var(--accent); }
  .btn-ghost:hover, .btn-ghost:focus-visible { background: rgba(59,227,255,0.08); box-shadow: 0 0 18px rgba(59,227,255,0.2); transform: translateY(-2px); }
  .cta-row { display: flex; flex-wrap: wrap; gap: 14px; }

  .stack-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
  .stack-tag { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--accent); border: 1px solid rgba(59,227,255,0.3); border-radius: 999px; padding: 3px 10px; }

  footer { border-top: 1px solid var(--line); padding: 26px 0; text-align: center; font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--muted); letter-spacing: 0.08em; }
  footer .on { color: var(--accent); }

  :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } * { transition-duration: 0.01ms !important; } }

  /* ---- Detail hero ---- */
  .detail-hero { padding: 140px 0 40px; border-top: none; }
  .detail-title { font-weight: 700; font-size: clamp(30px, 5vw, 52px); letter-spacing: 0.01em; margin-bottom: 22px; }
  .detail-meta { display: flex; flex-wrap: wrap; gap: 10px 28px; margin-bottom: 6px; }
  .meta-item { display: flex; flex-direction: column; gap: 4px; font-size: 13px; }
  .meta-k { color: var(--amber); font-size: 11px; letter-spacing: 0.14em; }

  .detail-desc { max-width: 720px; color: var(--muted); font-size: 16px; }

  /* ---- Gallery ---- */
  .gallery-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-top: 22px; }
  @media (min-width: 640px) { .gallery-grid { grid-template-columns: repeat(3, 1fr); } }
  .gallery-item { background: var(--panel); border: 1px solid var(--line); border-radius: 4px; overflow: hidden; transition: transform .2s ease, border-color .2s ease; }
  .gallery-item:hover { transform: translateY(-4px); border-color: rgba(59,227,255,0.5); }
  .gallery-btn { display: block; width: 100%; padding: 0; border: none; background: #05080D; cursor: zoom-in; }
  .gallery-btn img { display: block; width: 100%; height: 220px; object-fit: cover; object-position: top; }
  .gallery-caption { display: block; padding: 8px 10px; font-size: 11px; letter-spacing: 0.06em; color: var(--muted); border-top: 1px solid var(--line); }

  .lightbox { position: fixed; inset: 0; z-index: 100; background: rgba(4,8,13,0.92); display: flex; align-items: center; justify-content: center; padding: 40px 20px; cursor: zoom-out; }
  .lightbox img { max-width: 100%; max-height: 100%; border: 1px solid var(--line); border-radius: 4px; }
  .lightbox-close { position: absolute; top: 20px; right: 24px; background: none; border: 1px solid var(--line); color: var(--text); width: 38px; height: 38px; border-radius: 50%; cursor: pointer; font-size: 16px; }
  .lightbox-close:hover { border-color: var(--accent); color: var(--accent); }
`;
