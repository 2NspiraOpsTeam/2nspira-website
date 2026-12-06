import type { Metadata } from "next";
import Link from "next/link";
import SongFeature from "@/components/studio/SongFeature";
import { song } from "@/content/pull-my-own-strings";
import { h1, lead, pageMain, linkInline } from "@/components/ui";

const url = `https://2nspira.com${song.path}`;
const image = `https://2nspira.com${song.thumbnail}`;
export const metadata: Metadata = {
  title: { absolute: song.seoTitle },
  description: song.description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: song.seoTitle, description: song.description, siteName: "2Nspira", images: [{ url: image, alt: "Pull My Own Strings — original animated music video thumbnail" }] },
  twitter: { card: "summary_large_image", title: song.seoTitle, description: song.description, images: [image] },
};
export default function Page() {
  const video = {
    "@context": "https://schema.org", "@type": "VideoObject", "@id": `${url}#video`,
    name: song.title, description: song.description, thumbnailUrl: image,
    uploadDate: "2026-12-05T18:03:10-08:00", duration: song.duration, embedUrl: `https://www.youtube-nocookie.com/embed/${song.id}`,
    url: `https://www.youtube.com/watch?v=${song.id}`, mainEntityOfPage: url,
  };
  return <main id="main-content" className={pageMain}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(video).replace(/</g, "\\u003c") }} />
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <Link href="/studio/listen" className={linkInline}>← Listen — Music & Ambience</Link>
      <h1 className={`mt-8 ${h1}`}>Pull My Own Strings</h1>
      <p className={`mb-10 max-w-3xl ${lead}`}>An empowerment song about finding your voice, making your own choices, and belonging without losing yourself.</p>
      <SongFeature />
      <p className="mb-4 max-w-3xl font-medium leading-7 text-body">Inspired and produced by Anthony Jones.</p>
      <p className="max-w-3xl leading-7 text-body">The animated music video pairs AI-generated music and vocals with original code-rendered abstract animation. Explore the shapes and movement as you listen to a song about agency and self-expression.</p>
    </div>
  </main>;
}
