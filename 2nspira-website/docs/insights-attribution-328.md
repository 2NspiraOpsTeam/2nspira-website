# Insights attribution audit — issue #328

Checked 2026-12-09. Source baseline: `261e5be` (origin/main).

The requested company attribution is already implemented in baseline main (including prior commits `705be4e` and `85b94c3`) and is live. This PR adds regression protection and the audit, not duplicate content rewrites. No article text, titles, dates, URLs, bios or metadata needed further replacement in this checkout.

## Executed checks

- All 26 indexed source posts and individual JSON records credit `2Nspira`.
- Scanned source JSON including embedded article/bio/signature markup for Jeffrey Cortez / Jeffrey V Cortez / Jeffrey V. Cortez (case-insensitive): no matches.
- Fresh successful HTTPS GETs of /insights and all 26 article URLs below.
- Parsed visible HTML text: listing has 26 company bylines; each article has at least one By 2Nspira byline. Some articles contain another existing company byline within the body; left unchanged.
- Parsed author and article:author metadata: every observed value is 2Nspira. Every article BlogPosting JSON-LD author is Organization / 2Nspira.
- Scanned complete returned HTML for the personal-name variants above: zero matches across all 27 pages.
- Regression command: `npm run test:insights-attribution`; validates source author fields, listing/article byline bindings and Organization metadata. It deliberately flags future personal-name quotations for editorial review rather than silently rewriting them.

This is HTTP/source verification of the already-deployed site, not a browser screenshot or proof of a new deployment. No merge/deployment performed. The exact production commit was not established; live content was checked independently. Book-author identities outside Insights remain out of scope.

## Pages checked

- https://2nspira.com/insights
- https://2nspira.com/post/ai-agents-dont-eliminate-management-they-change-what-we-manage
- https://2nspira.com/post/the-great-ai-decentralization
- https://2nspira.com/post/the-concept-of-work-is-changing-moving-from-doing-the-actual-work-to-directing-the-ai
- https://2nspira.com/post/the-0-trillion-ai-trap
- https://2nspira.com/post/operational-ai-doesn-t-fail-because-of-technology-it-fails-because-of-how-organizations-think
- https://2nspira.com/post/building-ai-team-multi-agent-workflow-lessons
- https://2nspira.com/post/when-ai-took-the-tasks-human-judgment-became-the-work
- https://2nspira.com/post/website-design-strategies-for-impact-guide
- https://2nspira.com/post/ai-literacy-for-leaders-core-leadership-competency
- https://2nspira.com/post/re-engage-a-disengaged-team
- https://2nspira.com/post/igniting-innovation-in-small-businesses-innovative-solutions-for-small-businesses
- https://2nspira.com/post/why-silence-is-a-system-signal
- https://2nspira.com/post/why-efficiency-without-trust-creates-fragility
- https://2nspira.com/post/when-systems-work-but-trust-disappears
- https://2nspira.com/post/building-resilience-in-leadership-roles-embracing-resilient-leadership-traits
- https://2nspira.com/post/building-resilience-in-leadership-roles-essential-resilient-leadership-traits
- https://2nspira.com/post/why-innovation-feels-harder-in-2025-and-what-great-leaders-do-differently
- https://2nspira.com/post/achieve-business-goals-with-aligning-it-with-business
- https://2nspira.com/post/ai-overload-in-2025-why-people-are-turning-ai-off-and-what-leaders-really-need
- https://2nspira.com/post/the-tuesday-that-taught-me-everything-about-trust
- https://2nspira.com/post/the-real-digital-transformation-killing-the-systems-you-re-afraid-to-touch
- https://2nspira.com/post/the-human-side-of-technology-resilience-reinvention-and-my-journey-toward-leadership
- https://2nspira.com/post/neurodiversity-aithe-untapped-superpower-of-2025-for-organizations
- https://2nspira.com/post/from-paper-folders-to-digital-confidence-a-story-of-trust-brains-and-the-real-work-of-change
- https://2nspira.com/post/designing-for-what-matters
- https://2nspira.com/post/beyond-the-hype-why-emotional-ai-will-define-the-next-decade-of-human-computer-interaction
