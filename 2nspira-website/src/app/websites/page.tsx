import DimensionalJourney from "@/components/DimensionalJourney";
import WebsiteExperience from "@/components/websites/WebsiteExperience";
import WebsiteJourney from "@/components/websites/WebsiteJourney";
import styles from "./websites.module.css";
import { ArrowUpRight, Globe2, PanelsTopLeft, Check } from "lucide-react";
import PlatformCarousel from "@/components/platforms/PlatformCarousel";
import Reveal from "@/components/Reveal";
import ServiceJourney from "@/components/ServiceJourney";
import Image from "@/components/InteractiveImage";
import Link from "next/link";
import PageSections from "@/components/PageSections";
import ServiceQuestions from "@/components/ServiceQuestions";
import { publicPageMetadata } from "@/lib/pageMetadata";
import { buttonPrimary, buttonSecondary, cardFlat, h2, lead, section, sectionBand } from "@/components/ui";

const description = "Business website design, redesign, accessible customer journeys, booking and payments where appropriate, and ongoing care scoped to your needs.";
export const metadata = publicPageMetadata({ title: "Business Website Design & Development", description, path: "/websites" });
const websiteTechnologies = [
  { id: "wordpress", name: "WordPress", logo: "/images/platforms/wordpress.png" },
  { id: "nextjs", name: "Next.js", logo: "/images/platforms/nextjs.png" },
  { id: "react", name: "React", logo: "/images/platforms/react.svg" },
  { id: "typescript", name: "TypeScript", logo: "/images/platforms/typescript.png" },
  { id: "cloudflare", name: "Cloudflare", logo: "/images/platforms/cloudflare.svg" },
  { id: "github", name: "GitHub", logo: "/images/platforms/github.png" },
  { id: "stripe", name: "Stripe", logo: "/images/platforms/stripe.svg" },
  { id: "paypal", name: "PayPal", logo: "/images/platforms/paypal.jpg" },
];
const offerings = [
  { id: "professional-websites", title: "Professional Websites", message: "Modern, professional websites that build credibility, attract customers, and support business growth.", items: ["New professional business websites", "Website redesign and modernization", "Responsive website development", "Content management solutions", "Website migrations", "Hosting and maintenance", "Performance, accessibility, and foundational SEO"] },

];
const projects = [
  { id: "briarcrypt-books", name: "Briarcrypt Books", image: "/images/work/briarcrypt-storefront-20261113.jpg", url: "https://briarcrypt.com", challenge: "Give collectors a clear view of rare and collectible books from an independent bookstore.", solution: "A custom storefront with actual-copy photographs, edition and condition details, offers and integrated checkout." },
  { id: "teams-management", name: "Teams Management", image: "/images/work/teams-homepage-20261113.webp", url: "https://www.teamsmanagement.com/", challenge: "Help prospective residents and businesses discover properties and reach the right team.", solution: "Property discovery, galleries, maps and rental inquiry journeys. Private tenant and staff tools require authorized access." },
  { id: "gevitals", name: "GeVitals", image: "/images/work/gevitals-homepage-20261113.webp", url: "https://gevitals.com/", challenge: "Explain a clinic’s services to Spanish- and English-speaking visitors.", solution: "A bilingual website with migrated content, video, language switching and service information. No patient data is shown." },
  { id: "open-goal-soccer", name: "Open Goal Soccer", image: "/images/work/soccer-homepage-20261113.webp", url: "https://opengoalsoccer.com/", challenge: "Preserve an inclusive youth soccer program’s mission and community story.", solution: "An archival website redesign organizing the program’s published content and history." },
];
export default function WebsitesPage() {
  return <main id="main-content" className={styles.page} data-visual-theme="editorial">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: "Business Website Design & Development", description, url: "https://2nspira.com/websites", serviceType: ["Website development", "Website redesign", "Website maintenance"], provider: { "@id": "https://2nspira.com/#organization" } }).replace(/</g, "\\u003c") }} />
    <section className={styles.hero} aria-labelledby="website-heading">
      <div className={styles.heroGrid}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Website design &amp; development</p>
          <h1 id="website-heading">Websites people<br/><span>want to explore.</span></h1>
          <p className={styles.intro}>Make the first impression a lasting one.</p>
          <p>A new website or a fresh start. Help customers understand your offer, trust your business, and take the next step—with an experience built around them.</p>
          <div className={styles.actions}><Link className={styles.primary} href="/contact?service=websites#contact-message">Discuss Your Project<ArrowUpRight size={17} aria-hidden="true"/></Link><a className={styles.secondary} href="#website-experience">Try the 3D showcase<span aria-hidden="true">↓</span></a></div>
          <div className={styles.heroNote}><Check size={16} aria-hidden="true"/><span>A website can be the whole project. Advanced software and integrations are optional.</span></div>
        </div>
        <WebsiteExperience />
      </div>
      <div className={styles.heroFooter}><span>Thoughtfully designed. Built to be used.</span><span>Real project previews · Native 3D interaction · People-first thinking</span></div>
    </section>
    <section id="website-technologies" aria-labelledby="website-technologies-heading" className={styles.technologies}><div className={styles.technologyInner}><h2 id="website-technologies-heading">Built with proven technologies</h2><PlatformCarousel platforms={websiteTechnologies} label="Website technology logos" listLabel="Website technologies" description="Modern foundations for websites and connected platforms. Stripe and PayPal support payment-enabled projects; the right stack depends on your scope." /></div></section>
    <span id="website-and-app-development" /><span id="why-modernize" /><span id="modernization-process" /><span id="custom-operations" /><span id="platform-model" />
    <PageSections items={[["connected-journey", "Connected journey"], ["professional-websites", "Professional websites"], ["our-work", "Client websites"], ["platform-work", "Related software"], ["our-approach", "Our approach"]]} />
    <section className={section}><div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-1">{offerings.map((offer, n) => <Reveal key={offer.id} delay={n*80}><article id={offer.id} key={offer.id} className={`scroll-mt-28 p-6 sm:p-8 transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-md motion-reduce:transition-none ${cardFlat}`}><span className="mb-5 inline-flex rounded-2xl bg-accent-soft p-3 text-accent">{offer.id === "professional-websites" ? <Globe2 aria-hidden="true" /> : <PanelsTopLeft aria-hidden="true" />}</span><h2 className={h2}>{offer.title}</h2><p className={lead}>{offer.message}</p><details className="mt-5 border-t border-line pt-2"><summary className="min-h-11 cursor-pointer rounded py-3 font-medium text-accent focus-visible:outline-2 focus-visible:outline-accent">Explore what we can build</summary><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-body">{offer.items.map(item => <li key={item}>{item}</li>)}</ul></details><Link className={`mt-8 ${buttonPrimary}`} href={`/contact?service=${offer.id === "professional-websites" ? "websites" : "platforms"}#contact-message`}>Discuss {offer.id === "professional-websites" ? "Your Website" : "Your Platform"}</Link></article></Reveal>)}</div></section>
    <WebsiteJourney />
    <section id="our-work" className={styles.portfolio} aria-labelledby="website-projects-heading"><div className={styles.sectionInner}>
      <div className={styles.portfolioHeading}><h2 id="website-projects-heading">Real businesses.<br/>Distinct experiences.</h2><p>Published websites, ready to explore. Open an image for a closer look, discover what we delivered, or visit the live site.</p></div>
      <div className={styles.projectGrid}>{projects.map(project => <article id={project.id} key={project.id} className={styles.project}>
        <div className={styles.projectVisual}><div><div className={styles.projectBrowser}><span aria-hidden="true">● ● ●</span><span>{new URL(project.url).hostname.replace(/^www\./, "")}</span></div><Image src={project.image} alt={`${project.name} public website`} width={1008} height={700} unoptimized sizes="(max-width: 760px) 85vw, 42vw" /></div></div>
        <div className={styles.projectCopy}><p>Published website · Designed by 2Nspira</p><h3>{project.name}</h3><p>{project.challenge}</p><details><summary>What we delivered</summary><p>{project.solution}</p></details><a href={project.url} target="_blank" rel="noopener noreferrer">Visit {project.name}<ArrowUpRight size={16} aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span></a></div>
      </article>)}</div>
      <Link href="/work#client-websites" className={styles.portfolioLink}>Explore the full portfolio<ArrowUpRight size={17} aria-hidden="true"/></Link>
    </div></section>
    <section id="platform-work" className={section}><span id="custom-digital-platforms" /><div className="mx-auto max-w-6xl px-4 sm:px-6"><h2 className={h2}>Need software behind your website?</h2><p className={lead}>Portals, dashboards and internal tools have their own home.</p><Link href="/custom-software-development" className={`mt-6 ${buttonSecondary}`}>Explore Custom Software Development</Link></div></section>
    <section id="our-approach" className={`${sectionBand} scroll-mt-24`}><div className="mx-auto max-w-6xl px-4 sm:px-6"><h2 className={h2}>A clear path from idea to ongoing support.</h2><DimensionalJourney kind="websites" steps={[["Understand & scope", "Review your goals, current site and existing tools. Agree requirements, content responsibilities, budget and a proposal before implementation."], ["Design, build & verify", "Develop a professional, maintainable experience. Check responsive layouts, accessibility, performance, security and agreed customer journeys before an approved launch."], ["Launch & support", "Plan migration, ownership and handover. Define hosting, maintenance, monitoring and future enhancements in your agreement—no automatic subscription commitment."]].map(([title,text])=>({title,text}))} /><p className="mt-8 max-w-3xl leading-7 text-body">AI-assisted tools support our research, implementation and review. Human judgment remains responsible for design, engineering and release decisions. AI is part of how we work, not a guarantee of lower prices or shorter timelines.</p></div></section>
    <ServiceJourney service="websites" />
    <ServiceQuestions items={[{ question: "Can you redesign or migrate an existing website?", answer: "Yes. We review the current content, URLs, editing needs and integrations, then agree what to preserve, improve or replace. Redirects and foundational SEO are considered in the migration scope." }, { question: "Who owns the content and how is support handled?", answer: "Your proposal and agreement define content ownership, code rights, licensed assets, hosting, handover and support responsibilities. Maintenance and enhancements are scoped separately; no new pricing or subscription is committed here." }, { question: "What should I bring to a first conversation?", answer: "Your current website if you have one, a short description of what you need, your expected timeline and a budget range if known. A technical specification is not required." }]} />
    <section className={section}><div className="mx-auto max-w-3xl px-4 text-center sm:px-6"><h2 className={h2}>Let’s discuss your project.</h2><p className={lead}>A new website or a redesign: tell us what your business needs.</p><Link href="/contact?service=websites#contact-message" className={`mt-8 ${buttonPrimary}`}>Discuss Your Project</Link></div></section>
  </main>;
}
