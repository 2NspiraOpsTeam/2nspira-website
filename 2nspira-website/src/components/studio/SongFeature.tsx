import Link from "next/link";
import VideoPlayer from "@/components/VideoPlayer";
import { song } from "@/content/pull-my-own-strings";
import { card, h2, linkInline } from "@/components/ui";

export default function SongFeature() {
  return <section id="pull-my-own-strings" aria-labelledby="song-title" className={`mb-12 scroll-mt-28 p-5 sm:p-8 ${card}`}>
    <div className="grid items-center gap-7 lg:grid-cols-2">
      <VideoPlayer id={song.id} title={`${song.title} — animated music video`} duration="3:59" />
      <div><p className="mb-3 text-sm font-semibold text-accent">Original song · Animated music video</p>
        <h2 id="song-title" className={h2}>{song.title}</h2>
        <p className="mt-4 leading-7 text-body">{song.description}</p>
        <p className="mt-3 text-sm leading-6 text-body">3 minutes, 59.84 seconds. The YouTube player connects only after you choose to load it.</p>
        <Link href={song.path} className={`mt-4 min-h-11 ${linkInline}`}>Explore the song and music video →</Link>
        <a href={`https://www.youtube.com/watch?v=${song.id}`} target="_blank" rel="noopener noreferrer" className={`mt-4 ml-5 min-h-11 ${linkInline}`} aria-label="Watch Pull My Own Strings on YouTube (opens in a new tab)">Watch on YouTube ↗</a>
      </div>
    </div>
  </section>;
}
