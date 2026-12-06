# Pull My Own Strings — authorized release checkpoint

Status: BLOCKED on Google account reauthentication; production unchanged.
Owner: Cleo. Authorization: Jeffrey explicitly approved public clean V134 video with approved V133 soundtrack and scoped production website embed.

## Approved artifact
- Title: Pull My Own Strings | Animated Music Video
- Local package: artifacts/pull-my-own-strings-20261108/music-video-v134-20261205 (outside Git).
- SHA256 freshly verified: 20d13ba2a985cca3c639aaaad48e6dd182f855334980ee7868d506c93bcc3969.
- 239.84 seconds, 1080p; original procedural animation, no lyric captions.
- Package records identical approved V133 AAC packets; prior full decode passed. No new listening/playback certification performed here.
- Existing ACE-Step MIT provenance retained; no cloned performer identity or third-party footage. Do not invent artist credits or exclusivity claims. Select applicable synthetic-music disclosure during upload.

## Live blocker
Existing managed browser profile redirects intended channel Studio to Google “Verify it’s you”, requiring sign-in again. No upload submitted, video ID assigned, or duplicate check against the authenticated content table possible. Intended existing channel: @2Nspira, recorded channel ID UCKBS0RDLzlQR_sc_-4YzsjA; current authenticated ownership cannot be reconfirmed until sign-in completes.

Account owner must finish Google's sign-in verification in the existing OpenClaw browser session, then confirm Studio access. Do not create another channel or bypass verification. On resume, inspect actual channel identity/content table and any resumable upload before uploading once.

## Website integration located
Base/main and observed live deployment: 012d682b51a395bca889c0969cc008e6b16e57cf.
Feature worktree: cleo/pull-my-own-strings-release-20261205, created from fetched origin/main without disturbing unrelated untracked files in the original checkout.
- Catalog: 2nspira-website/src/content/videos.ts.
- Existing privacy-preserving player: src/components/VideoPlayer.tsx (click-to-load youtube-nocookie, no autoplay, responsive keyboard-operable preview).
- Intended route: /studio/listen, rendered through WatchContent and publishedStudio/studioVideoIds. Verify membership in persisted published Studio content, not just seed defaults.
- Once public ID is verified, add accurate music catalog entry and local thumbnail named by ID. Ensure song membership in Listen rather than silently classifying vocals as rain/instrumentals. Preserve existing collections and branding.
- No invented/placeholder ID, unfinished catalog entry, large MP4, or disconnected duplicate embed added.

## Remaining gates
Authenticate, inspect uploads, upload exact master once with existing package metadata/thumbnail, confirm claims/audience/disclosure and processing, verify public page and playback; then implement real-ID catalog integration, tests, feature PR, independent QA, required CI, protected-main merge, existing Workers Builds production deployment, and live SHA/embed verification. No PR or application change yet; release tests were not run against an absent embed.

GitHub access live-checked working through existing keyring account with env -u GH_TOKEN -u GITHUB_TOKEN; invalid injected GH_TOKEN is not a missing account. No credentials changed.
