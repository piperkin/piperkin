# Screenshot manifest

Testing Guide screenshots. Filled ones are real app renders (macOS 14+, sample data, personal details blurred), saved as WebP without metadata.
Slots marked "coming soon" still show a captioned placeholder (`<!-- SCREENSHOT: name -->`) in `docs/testing.html`.
Real app screenshots only (no mock-ups). Scrub before committing: no Tailscale IPs, hostnames, usernames, emails, home paths or tokens; strip EXIF.

| File | Page | Shows | Status |
|---|---|---|---|
| `overview.webp` | testing.html | The chat window: (1) threads, (2) folder chip, (3) session chip, (4) thinking, (5) branches, (6) new thread, (7) gear menu, (8) composer. | filled (real render, sample data) |
| `perm.webp` | testing.html | A permission card on the Mac: Allow once, Always: <path>, Always allow write, Deny. | filled (real render, sample data) |
| `perm-done.webp` | testing.html | After Allow once: the card shows “Allowed once” and Byte carries on. | filled (real render, sample data) |
| `perm-risky.webp` | testing.html | A risky command (rm -rf): only Allow once and Deny, with the “Risky actions always ask” note. | filled (real render, sample data) |
| `new-thread.webp` | testing.html | A fresh thread: the folder chip can still be changed. | filled (real render, sample data) |
| `new-thread-menu.webp` | testing.html | Right-click the ✎ new-thread button: New Thread in… and recent folders. | filled (real render, sample data) |
| `folder-browser.webp` | testing.html | The folder browser: recent folders, the folder list, a path field with Go and Use. | filled (real render, sample data) |
| `folder-typed.webp` | testing.html | Type a path → Go to look inside it, Use to choose it. | filled (real render, sample data) |
| `folder-hub.webp` | testing.html | On the hub Mac the browser also offers Choose in Finder…. | filled (real render, sample data) |
| `pwd.webp` | testing.html | “run pwd” answers with the thread's folder; the chip locks after the first message. | filled (real render, sample data) |
| `slash.webp` | testing.html | Typing / shows templates, skills and extension commands. | filled (real render, sample data) |
| `question.webp` | testing.html | An extension command asking a question: pick an option or type an answer. | filled (real render, sample data) |
| `mention.webp` | testing.html | Typing @ shows matching files from the thread's folder. | filled (real render, sample data) |
| `session-menu.webp` | testing.html | The session chip menu: context, usage, Compact now and auto-compaction. | filled (real render, sample data) |
| `compaction.webp` | testing.html | After Compact now: “Compacted the context (168k → ~9.2k tokens)”. | filled (real render, sample data) |
| `thinking.webp` | testing.html | The brain icon → Thinking (reasoning models only). | filled (real render, sample data) |
| `thinking-levels.webp` | testing.html | Thinking levels: Off, Minimal, Low, Medium, High. | filled (real render, sample data) |
| `thoughts.webp` | testing.html | A reply with its collapsible Thoughts block expanded. | filled (real render, sample data) |
| `queue.webp` | testing.html | While Byte works: “Queued · read after this step” (steer) and “Queued · sends when the run is done” (follow-up), and the stop button. | filled (real render, sample data) |
| `follow-up.webp` | testing.html | Send as follow-up (⌥↩). | filled (real render, sample data) |
| `stopped.webp` | testing.html | After Stop: “Took back 2 queued messages; the text is back in the composer.” | filled (real render, sample data) |
| `thread-menu.webp` | testing.html | Right-click a thread: Rename…, Branches…, Duplicate, Export as HTML…, Archive, Delete… | filled (real render, sample data) |
| `archived-toast.webp` | testing.html | “Thread archived” with Undo, and Archived (1) in the Library. | filled (real render, sample data) |
| `archived-open.webp` | testing.html | An archived thread: Unarchive, and ⋯ for more. | filled (real render, sample data) |
| `delete-card.webp` | testing.html | The “Delete Thread?” confirmation, with “Also delete its 1 branch”. | filled (real render, sample data) |
| `fork-menu.webp` | testing.html | Right-click the bubble's edge → Fork from here, Save as artifact, Copy. | filled (real render, sample data) |
| `branches.webp` | testing.html | The Branches sheet: Fork buttons, “you are here”, threads forked from this one, and Duplicate thread. | filled (real render, sample data) |
| `export.webp` | testing.html | Right-click the thread title → Export thread as HTML… | filled (real render, sample data) |
| `gear.webp` | testing.html | The client gear menu: Reconnect, Change hub…, Forget hub, and MCP Servers… once connected. | filled (real render, sample data) |
| `mcp.webp` | testing.html | The read-only MCP servers list, with “Restart pi to use this server's tools.” where needed. | filled (real render, sample data) |
| `restart.webp` | testing.html | The ↻ button in the header while the hub can't be reached (on a client Mac it reconnects). | filled (real render, sample data) |
| `iphone-permission-card.png` | testing.html | The same permission card on the iPhone. (screenshot coming soon) | coming soon |
| `intel-folder-waiting-permission.png` | testing.html | The client's folder browser while the hub's macOS privacy prompt is up: the “Waiting for permission” note. (screenshot coming soon) | coming soon |
| `iphone-new-thread-in.png` | testing.html | iPhone: hold ✎ for New thread in… (screenshot coming soon) | coming soon |
| `iphone-swipe-archive.png` | testing.html | iPhone: swipe left → Archive. (screenshot coming soon) | coming soon |
| `mac-export-html.png` | testing.html | The save panel and the exported page. (screenshot coming soon) | coming soon |
| `iphone-siri-shortcuts.png` | testing.html | iPhone ⋯ → Siri & Shortcuts settings. (screenshot coming soon) | coming soon |
