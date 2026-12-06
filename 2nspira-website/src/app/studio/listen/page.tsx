import { notFound } from "next/navigation";
import { publishedStudio } from "@/lib/studio/server";
import { studioVideoIds } from "@/lib/studio/media";
export const dynamic="force-dynamic";
import { publicPageMetadata } from "@/lib/pageMetadata";
import WatchContent from "@/components/studio/WatchContent";
export const metadata=publicPageMetadata({title:"Listen — Original Songs, Music & Rain Soundscapes",description:"Discover Pull My Own Strings, an empowerment song with abstract animation, alongside original instrumental music and rain soundscapes for reading or winding down.",path:"/studio/listen"});
export default async function Page(){const c=await publishedStudio();if(!c.groups.some(g=>g.id==="listen"))notFound();return <WatchContent mode="listen" availableVideoIds={studioVideoIds(c,"listen")}/>;}
