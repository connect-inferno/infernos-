/* ─────────────────────────────────────────────────────────────
   Build-time SEO, generated from src/data.ts so it never drifts
   from what the site shows:
   - JSON-LD structured data (business, website, services, projects)
   - a plain-HTML copy of the page inside #root, for crawlers and
     link previews that don't run JavaScript (React replaces it on load)
   - sitemap.xml (with project images) and llms.txt for AI search
───────────────────────────────────────────────────────────── */
import type { Plugin } from "vite";
import { CONTACT, projects, services, phases, industries, techGroups, stats } from "../../src/data";

export const SITE = "https://www.infernos.co.in";
const NAME = "Infernos";
const LEGAL = "Infernos IT Solutions";
const PHONE = "+91-" + CONTACT.whatsapp.replace(/\D/g, "").slice(-10);
const DESCRIPTION =
  "Infernos is an IT solutions company in Sangli, Maharashtra. We build websites, mobile apps, online stores and custom software that help businesses grow.";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p: string) => (p.startsWith("http") ? p : SITE + p);

/* ── Structured data ───────────────────────────────────────── */
function jsonLd(): string {
  const org = `${SITE}/#organization`;
  const graph = [
    {
      "@type": ["ProfessionalService", "Organization"],
      "@id": org,
      name: NAME,
      legalName: LEGAL,
      alternateName: ["Infernos IT Solutions", "Infernos Sangli"],
      slogan: "Igniting extraordinary",
      description: DESCRIPTION,
      url: `${SITE}/`,
      logo: { "@type": "ImageObject", "@id": `${SITE}/#logo`, url: `${SITE}/logo.png`, width: 500, height: 500, caption: NAME },
      image: [`${SITE}/og-image.jpg`, `${SITE}/logo.png`],
      email: CONTACT.email,
      telephone: PHONE,
      address: { "@type": "PostalAddress", addressLocality: "Sangli", addressRegion: "Maharashtra", addressCountry: "IN" },
      geo: { "@type": "GeoCoordinates", latitude: 16.847432608436556, longitude: 74.59683323027285 },
      hasMap: CONTACT.maps,
      areaServed: [
        { "@type": "City", name: "Sangli" },
        { "@type": "State", name: "Maharashtra" },
        { "@type": "Country", name: "India" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT.email,
        telephone: PHONE,
        areaServed: "IN",
      },
      sameAs: [CONTACT.instagram, CONTACT.linkedin],
      knowsAbout: [...services.map((s) => s.title), ...techGroups.flatMap((g) => g.items)],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software development services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description,
            provider: { "@id": org },
            areaServed: { "@type": "Country", name: "India" },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: NAME,
      alternateName: LEGAL,
      description: DESCRIPTION,
      publisher: { "@id": org },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE}/#webpage`,
      url: `${SITE}/`,
      name: "Infernos — Website & App Development Company in Sangli",
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": org },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}/og-image.jpg`, width: 1200, height: 630 },
      inLanguage: "en-IN",
    },
    {
      "@type": "ItemList",
      "@id": `${SITE}/#work`,
      name: "Projects by Infernos",
      numberOfItems: projects.length,
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          description: p.desc,
          genre: p.category,
          url: p.link,
          image: abs(p.cover),
          dateCreated: p.year,
          creator: { "@id": org },
        },
      })),
    },
  ];
  // "<" escaped so text can never close the script tag
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

/* ── Plain-HTML copy of the page ───────────────────────────── */
function staticPage(): string {
  const li = (items: string[]) => items.map((i) => `<li>${esc(i)}</li>`).join("");
  return `<div class="seo-static">
<header><p><strong>Infernos</strong> · IT solutions company in Sangli, Maharashtra</p>
<nav aria-label="Primary"><a href="#work">Work</a> · <a href="#services">Services</a> · <a href="#process">Process</a> · <a href="#contact">Contact</a></nav></header>
<main>
<section><h1>We forge digital products that scale.</h1>
<p>We help businesses grow with the right software. In our first meeting, we suggest the best solution for you, free of cost.</p>
<p><a href="#contact">Schedule a free meeting</a></p></section>
<section id="about"><h2>Who we are</h2>
<p>Infernos is an IT solutions company from Sangli. We design, engineer and ship web platforms, mobile apps and e-commerce systems, and we treat every product we touch like it's our own.</p></section>
<section id="work"><h2>Selected work</h2>
${projects
  .map(
    (p) => `<article><h3><a href="${esc(p.link)}" rel="noopener">${esc(p.title)}</a></h3>
<p>${esc(p.category)} · ${esc(p.domain)} · ${esc(p.year)}</p><p>${esc(p.desc)}</p><ul>${li(p.features)}</ul></article>`
  )
  .join("\n")}</section>
<section id="services"><h2>Services</h2>
${services.map((s) => `<article><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p><ul>${li(s.tags)}</ul></article>`).join("\n")}</section>
<section id="process"><h2>How we work with you</h2><ol>
${phases.map((p) => `<li><h3>${esc(p.name)}: ${esc(p.heading)}</h3><p>${esc(p.description)}</p><ul>${li(p.deliverables)}</ul><p>${esc(p.note)}</p></li>`).join("\n")}</ol></section>
<section><h2>Numbers</h2><ul>${stats.map((s) => `<li>${s.target}${s.suffix} ${esc(s.label)}: ${esc(s.note)}</li>`).join("")}</ul>
<h3>Industries we have worked with</h3><ul>${industries.map((i) => `<li>${esc(i.name)}: ${esc(i.client)}</li>`).join("")}</ul></section>
<section><h2>Technology we use</h2><ul>${techGroups.map((g) => `<li>${esc(g.label)}: ${esc(g.items.join(", "))}</li>`).join("")}</ul></section>
<section id="contact"><h2>Let's talk</h2>
<p>Email: <a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></p>
<p>WhatsApp: <a href="${esc(CONTACT.whatsapp)}">${esc(PHONE)}</a></p>
<p>Location: <a href="${esc(CONTACT.maps)}">${esc(CONTACT.city)}</a></p>
<p><a href="${esc(CONTACT.instagram)}" rel="noopener">Instagram</a> · <a href="${esc(CONTACT.linkedin)}" rel="noopener">LinkedIn</a></p></section>
</main></div>`;
}

/* ── sitemap.xml and llms.txt ──────────────────────────────── */
function sitemap(): string {
  const today = new Date().toISOString().slice(0, 10);
  const images = [`${SITE}/og-image.jpg`, ...projects.map((p) => abs(p.cover))]
    .map((u) => `    <image:image><image:loc>${esc(u)}</image:loc></image:image>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE}/</loc>
    <lastmod>${today}</lastmod>
${images}
  </url>
</urlset>
`;
}

function llmsTxt(): string {
  return `# Infernos

> ${DESCRIPTION} Our first meeting is free: we look at how your business works and suggest the right software.

- Website: ${SITE}/
- Email: ${CONTACT.email}
- WhatsApp: ${PHONE}
- Location: ${CONTACT.city}

## Services

${services.map((s) => `- **${s.title}**: ${s.description}`).join("\n")}

## Projects

${projects.map((p) => `- [${p.title}](${p.link}): ${p.desc} (${p.category}, ${p.year})`).join("\n")}

## How we work

${phases.map((p, i) => `${i + 1}. **${p.name}**: ${p.description}`).join("\n")}

## Industries

${industries.map((i) => `- ${i.name} (${i.client})`).join("\n")}
`;
}

export function seo(): Plugin {
  return {
    name: "infernos-seo",
    transformIndexHtml(html) {
      return html
        .replace("<!--seo:jsonld-->", `<script type="application/ld+json">${jsonLd()}</script>`)
        .replace('<div id="root"></div>', `<div id="root">${staticPage()}</div>`);
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap() });
      this.emitFile({ type: "asset", fileName: "llms.txt", source: llmsTxt() });
    },
  };
}
