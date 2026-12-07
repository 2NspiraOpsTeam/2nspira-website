import HomeTransformation from "@/components/HomeTransformation";
import WorkRail from "@/components/WorkRail";
import EffectsGallery from "@/components/EffectsGallery";
import ServiceSculpture from "@/components/ServiceSculpture";
import HomepageEffects from "@/components/HomepageEffects";
import ConnectedExperience from "@/components/ConnectedExperience";
import InvoiceDemoFeature from "@/components/demos/InvoiceDemoFeature";
import Image from "@/components/InteractiveImage";
import { PanelsTopLeft, Workflow, Compass, Users, ScanLine, Handshake } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { serviceNeeds } from "@/lib/serviceNeeds";
import styles from "./homepage.module.css";

const homepageDescription = "Build a better business website, connect your operations with custom software, and help your team use AI responsibly. Explore 2Nspira’s services and work.";
const homepageShareTitle = "Website Design, Custom Software & AI Enablement | 2Nspira";
export const metadata: Metadata = {
  title: { absolute: homepageShareTitle }, description: homepageDescription,
  alternates: { canonical: "https://2nspira.com/" },
  openGraph: { type: "website", locale: "en_US", url: "https://2nspira.com/", siteName: "2Nspira", title: homepageShareTitle, description: homepageDescription, images: [{ url: "https://2nspira.com/images/logo/og-image-v2.png", width: 1200, height: 630, alt: "2Nspira" }] },
  twitter: { card: "summary_large_image", title: homepageShareTitle, description: homepageDescription, images: ["https://2nspira.com/images/logo/og-image-v2.png"] },
};

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://2nspira.com/#webpage",
      url: "https://2nspira.com/",
      name: homepageShareTitle,
      description: homepageDescription,
      inLanguage: "en-US",
      isPartOf: { "@id": "https://2nspira.com/#website" },
      about: { "@id": "https://2nspira.com/#organization" },
      mainEntity: { "@id": "https://2nspira.com/#services" },
    },
    {
      "@type": "ItemList",
      "@id": "https://2nspira.com/#services",
      name: "2Nspira core services",
      numberOfItems: serviceNeeds.length,
      itemListElement: serviceNeeds.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: service.name,
          description: service.help,
          url: `https://2nspira.com${service.href}`,
          provider: { "@id": "https://2nspira.com/#organization" },
        },
      })),
    },
  ],
};

const serviceHighlights = [
  { Icon: PanelsTopLeft, value: "Help customers understand your business and take the next step.", capabilities: ["Business websites", "Redesigns & conversion", "Ongoing care"] },
  { Icon: Workflow, value: "Reduce manual work and connect the tools your team relies on.", capabilities: ["Portals & dashboards", "Automation & integrations", "FileMaker modernization"] },
  { Icon: Compass, value: "Give your team a practical plan, skills and guardrails for using AI.", capabilities: ["Strategy & governance", "Team training", "Practical adoption"] },
];

const featuredProjects = [
  { name: "Teams Management", type: "Property management", status: "Published client website", url: "https://www.teamsmanagement.com/", image: "teams", alt: "Teams Management website showing New York property discovery", challenge: "A portfolio to bring together.", description: "Clear property discovery, galleries and inquiries." },
  { name: "GeVitals", type: "Health & wellness", status: "Published client website", url: "https://gevitals.com/", image: "gevitals", alt: "GeVitals clinic website with Spanish-language services and English navigation option", challenge: "Care across two languages.", description: "One bilingual home for services, content and video." },
  { name: "Open Goal Soccer", type: "Community & nonprofit", status: "Published community archive", url: "https://opengoalsoccer.com/", image: "soccer", alt: "Open Goal Soccer archive with its inclusive youth soccer story and original program photography", challenge: "A community story worth keeping.", description: "A modern archive for an inclusive soccer legacy." },
  { name: "Briarcrypt Books", type: "Independent collectible-book storefront", status: "Designed and built by 2Nspira", url: "https://briarcrypt.com/", image: "bookstore", alt: "Briarcrypt Books public catalog showing collectible books and individual copy listings", challenge: "Every copy has a story.", description: "A collectible-book catalog with individual copy details, photography and pricing." },
];

export default function Home() {
  return <main id="main-content" className={styles.home}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd).replace(/</g, "\\u003c") }} />
    <section className={styles.launchHero} aria-labelledby="hero-heading">
      <div className={styles.launchCopy}>
        <HomepageEffects />
        <p className={styles.eyebrow}>Websites · Custom software · Practical AI</p>
        <h1 id="hero-heading">Better websites.<br /><span>Smarter ways to work.</span></h1>
        <p>Websites, software and practical AI—designed around your business, built for the people who use them.</p>
        <div className={styles.actions}><Link href="/contact" className={styles.primaryButton}>Discuss Your Project <span aria-hidden="true">↗</span></Link><Link href="#find-the-right-service" className={styles.textLink}>Explore Our Services <span aria-hidden="true">→</span></Link></div>
      </div>
      <div className={styles.heroProject}>
        <div className={styles.browserBar}><span aria-hidden="true">● ● ●</span><span>Selected client work</span></div>
        <div className={styles.deviceStage}><span className={styles.deviceLabel}>Designed for real life.<br />Ready for every screen.</span><Image src="/images/work/teams-mobile-20261113.webp" alt="Teams Management responsive property website on a mobile screen" width={420} height={740} priority unoptimized sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <Link href="/work#teams-management" className={styles.projectCaption}><span>Teams Management<br /><small>Published property website</small></span><span aria-hidden="true">↗</span></Link>
      </div>
    </section>
    <HomeTransformation />
    <section id="find-the-right-service" className={`${styles.section} ${styles.coreServices}`} aria-labelledby="services-heading">
      <div className={styles.sectionHead}><div><p className={styles.eyebrow}>Three ways to move forward</p><h2 id="services-heading">Make your next move.</h2></div><p>A stronger presence. A smoother operation. A more capable team.</p></div>
      <div className={styles.coreGrid}>{serviceNeeds.map((service, i) => <article key={service.href} className={styles.coreCard} data-reveal="true"><ServiceSculpture kind={i} /><span className={styles.serviceNumber}>0{i + 1}</span><h3>{service.name}</h3><p>{serviceHighlights[i].value}</p><details className={styles.serviceDetails}><summary>Explore the possibilities</summary><ul className={styles.capabilities}>{serviceHighlights[i].capabilities.map(item => <li key={item}>{item}</li>)}</ul></details><Link href={service.href} className={styles.textLink}>{service.href === "/ai-enablement" ? "AI consulting and employee training" : service.link} <span aria-hidden="true">↗</span></Link></article>)}</div>
      <div className={styles.moreServices}><h3>Support across all three</h3><p>Technology guidance and ongoing care, scoped to your needs.</p><Link href="/technology-advisory" className={styles.textLink}>Technology advisory →</Link><Link href="/managed-services-support" className={styles.textLink}>Maintenance &amp; support →</Link></div>
    </section>

    <ConnectedExperience />

    <InvoiceDemoFeature editorial productScreen />

    <section id="featured-websites" className={`${styles.section} ${styles.portfolio}`} aria-labelledby="portfolio-heading">
      <div className={styles.sectionHead}><div><p className={styles.eyebrow}>Selected websites · Live and explorable</p><h2 id="portfolio-heading">Different businesses.<br />Distinct digital experiences.</h2></div><Link href="/work" className={styles.textLink}>Explore our work <span aria-hidden="true">→</span></Link></div>
      <WorkRail>{[featuredProjects[1], featuredProjects[2], featuredProjects[0], featuredProjects[3]].map(project => <article key={project.name} className={styles.portfolioCard} data-reveal="true">
          <div className={styles.portfolioImage}><div className={styles.browserBar}><span aria-hidden="true">● ● ●</span><span>{new URL(project.url).hostname.replace(/^www\./, "")}</span></div><Image src={project.image === "bookstore" ? "/images/work/briarcrypt-storefront-20261113.jpg" : `/images/work/${project.image}-homepage-20261113.webp`} alt={project.alt} width={1008} height={700} unoptimized sizes="(max-width: 760px) calc(100vw - 48px), 44vw" /></div>
        <a href={project.url} className={styles.portfolioLink}><div className={styles.portfolioCopy}><p className={styles.portfolioType}>{project.type}</p><h3>{project.name}<span aria-hidden="true">↗</span></h3><p><strong className={styles.projectChallenge}>{project.challenge}</strong>{project.description}</p><span className={styles.portfolioStatus}>{project.status}</span><span className={styles.portfolioVisit}>{project.image === "bookstore" ? "Visit bookstore" : "Visit website"} <span aria-hidden="true">→</span></span></div>
        </a>
      </article>)}</WorkRail>
    </section>
    <div className={styles.proofBand} aria-label="Experience and project evidence"><p>Building practical technology <strong>since 2019.</strong></p><Link href="/work#teams-management">Explore Teams’ website &amp; staff workspace ↗</Link></div>


    <section id="our-purpose" className={`${styles.section} ${styles.whyUs}`} aria-labelledby="why-heading"><div><p className={styles.eyebrow}>Why 2Nspira</p><h2 id="why-heading">Human judgment.<br />Hands-on delivery.</h2><Link href="/about" className={styles.textLink}>Our story, since 2019 <span aria-hidden="true">→</span></Link></div><div><article><Users aria-hidden="true" size={25} strokeWidth={1.5} /><h3>People before technology</h3><p>Your customers and team shape the decisions.</p></article><article><ScanLine aria-hidden="true" size={25} strokeWidth={1.5} /><h3>Purpose in every build</h3><p>Accessible, tested and made to maintain.</p></article><article><Handshake aria-hidden="true" size={25} strokeWidth={1.5} /><h3>A clear working relationship</h3><p>Shared scope, visible progress, defined support.</p></article></div></section>
    <EffectsGallery />
    <aside className={styles.studioNote} aria-label="Creative Studio"><p>Another side of 2Nspira: original ideas, stories and experiments.</p><Link href="/studio" className={styles.textLink}>Explore Creative Studio <span aria-hidden="true">↗</span></Link></aside>
    <section className={styles.contact} aria-labelledby="contact-heading"><p className={styles.eyebrow}>Your next project starts here</p><h2 id="contact-heading">Let’s build<br />what’s next.</h2><Link href="/contact" className={styles.lightButton}>Discuss Your Project <span aria-hidden="true">↗</span></Link><p>Bring the challenge. We’ll help shape the next move.</p></section>
  </main>;
}
