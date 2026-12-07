import type { NavigationLink } from "@/lib/studio/model";
// Design-branch-only snapshot of public production navigation, observed 2026-12-07.
// No private records or production database bindings. Not a production fallback.
export const designPreviewNavigation: NavigationLink[] | null = [
  {name:"Explore Creative Studio",href:"/studio"},
  {name:"Watch",href:"/studio/watch"},
  {name:"Listen",href:"/studio/listen"},
  {name:"Read",href:"/studio/read"},
  {name:"Play",href:"/studio/play"},
  {name:"Shop",href:"/shop"},
];
export const designPreviewTeamPublished: boolean | null = true;
