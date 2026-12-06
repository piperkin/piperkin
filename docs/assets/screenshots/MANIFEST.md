# Screenshot manifest

Checked against Piperkin 0.1.0 (private app commit `7055da2b`, 5 Dec 2026).

The WebP files in this folder are real classic-chat renders (sidebar **Threads**, **New thread**, branch button, no cpu model menu). The default UI is durable conversations. Leave the files in place: classic mode (`chatBackend classic`) still has those screens. Do not treat them as pictures of the default app.

New shots: real app only, no mock-ups. Scrub before committing: no Tailscale or LAN addresses, hostnames, usernames, emails, home paths or tokens. Strip metadata. Mac chat captures in this set are about 1600×1200 WebP (the panel is 410×580 pt; these include the annotated window). Match that for Mac replacements. iPhone shots: native screenshot of the iOS 27 phone, PNG, portrait. Watch shots: native Apple Watch screenshot, PNG. Settings windows: 2× the Settings window (ideal size 680×640 pt, so about 1360×1280).

| File | Page | What it shows now | Status |
|---|---|---|---|
| `overview.webp` | testing.html | Classic chat: Threads, New thread, branch button, no model menu, “this thread's folder”. | outdated — durable sidebar says Conversations; header is ✎, brain, cpu, gear; no branch button |
| `perm.webp` | testing.html | Permission card buttons, inside classic chrome. | card likely still right; chrome outdated |
| `perm-done.webp` | testing.html | “Allowed once”, classic chrome. | card likely still right; chrome outdated |
| `perm-risky.webp` | testing.html | Risky card, Allow once / Deny, classic chrome. | card likely still right; chrome outdated |
| `new-thread.webp` | testing.html | Fresh classic thread, editable folder chip. | outdated labels (conversation) |
| `new-thread-menu.webp` | testing.html | Classic “New Thread in…”. | outdated — label is New Conversation in…, plus Import pi session… |
| `folder-browser.webp` | testing.html | Folder browser: recents, list, Go, Use. | likely still the browser; chrome outdated |
| `folder-typed.webp` | testing.html | Typed path, Go and Use. | likely still the browser; chrome outdated |
| `folder-hub.webp` | testing.html | Hub browser with Choose in Finder…. | likely still true on the hub; chrome outdated |
| `pwd.webp` | testing.html | pwd reply saying “this thread's folder”; chip locked. | wording outdated |
| `slash.webp` | testing.html | Slash menu: templates, skills, extension commands. | classic only — durable `slashCommands` is empty |
| `question.webp` | testing.html | Extension question card. | classic only — durable `answerQuestion` / `answerInput` are empty |
| `mention.webp` | testing.html | @ file list. | classic only — durable mention list is empty |
| `session-menu.webp` | testing.html | Session menu with auto-compact. | outdated — durable info doesn’t pass auto-compact or queue modes |
| `compaction.webp` | testing.html | “Compacted the context (168k → ~9.2k tokens)”. | chrome outdated; note text not re-checked on the Host |
| `thinking.webp` | testing.html | Brain opens a Thinking submenu. | outdated — menu is flat |
| `thinking-levels.webp` | testing.html | Off, Minimal, Low, Medium, High. | outdated — durable also passes `xhigh`, plus show/hide toggles |
| `thoughts.webp` | testing.html | Expanded Thoughts block, classic chrome. | chrome outdated |
| `queue.webp` | testing.html | Steer and follow-up queue tags, stop button. | tags not re-checked on durable; chrome outdated |
| `follow-up.webp` | testing.html | Send as follow-up (⌥↩). | chrome outdated |
| `stopped.webp` | testing.html | “Took back 2 queued messages…”. | classic only — durable `restoreQueued()` is empty |
| `thread-menu.webp` | testing.html | Rename, Branches, Duplicate, Export, Archive, Delete. | classic only for Archive, Branches, Export |
| `archived-toast.webp` | testing.html | Thread archived · Undo. | classic only |
| `archived-open.webp` | testing.html | Unarchive on an archived thread. | classic only |
| `delete-card.webp` | testing.html | Delete Thread? plus a branch checkbox. | outdated — durable says Delete Conversation? and has no branches |
| `fork-menu.webp` | testing.html | Fork from here. | classic only |
| `branches.webp` | testing.html | Branches sheet. | classic only |
| `export.webp` | testing.html | Export thread as HTML from the title. | classic only |
| `gear.webp` | testing.html | Reconnect, Change hub…, Forget hub, MCP Servers…. | outdated for the default client — durable menu is Settings…, Reconnect, Change hub…, MCP Servers… (no Forget hub) |
| `mcp.webp` | testing.html | Read-only MCP list. | list idea still true; hub location is Settings → Durable, not General |
| `restart.webp` | testing.html | ↻ while the hub can’t be reached. | help text on the durable hub is “Try again” (restarts the Host), not “Restart pi” |

## Missing (no file yet)

Placeholders already in `testing.html` are listed first. The rest are screens the current default UI needs and does not have.

| Suggested file | Device | Screen / state | Suggested size |
|---|---|---|---|
| `iphone-permission-card.png` | iPhone, iOS 27 | Same permission card as the Mac: Allow once, Always, Always allow, Deny, on a durable conversation | native portrait PNG |
| `intel-folder-waiting-permission.png` | Intel Mac, macOS 12 | Client folder browser while the hub’s TCC prompt is up, waiting-for-permission note, personal names scrubbed | ~1600×1200 WebP |
| `iphone-new-conversation-in.png` | iPhone, iOS 27 | ✎ menu open: New conversation and New conversation in… (replaces the old “hold ✎” story). Keep the placeholder id `iphone-new-thread-in.png` until the file exists, or add this name and point the page at it | native portrait PNG |
| `iphone-swipe-delete.png` | iPhone, iOS 27 | Conversations list, red Delete revealed. The old placeholder `iphone-swipe-archive.png` described Archive, which durable does not offer | native portrait PNG |
| `mac-export-html.png` | Mac hub, classic mode only | Save panel and the exported HTML page. Not a default-chat shot | ~1600×1200 WebP |
| `iphone-siri-shortcuts.png` | iPhone, iOS 27 | ⋯ → Siri & Shortcuts submenu: Allow Siri & Shortcuts, and Let Siri send messages to Byte | native portrait PNG |
| `mac-durable-overview.webp` | Apple Silicon hub, macOS 14+ | Durable chat: Conversations tab, folder chip, session chip, ✎, brain, cpu model menu, gear (opens Settings), composer. No branch button. Sample data, paths blurred | ~1600×1200 WebP |
| `mac-durable-model-menu.webp` | Apple Silicon hub | Cpu menu: providers as submenus, current model, “pet’s model for new conversations”, Refresh models | ~1600×1200 WebP |
| `mac-durable-thinking.webp` | Apple Silicon hub | Flat brain menu: off through xhigh, and the two “show in chat” toggles | ~1600×1200 WebP |
| `mac-code-card.webp` | Apple Silicon hub | A Bash code card: language label, copy, copy-and-open-Terminal, nothing running | ~1600×1200 WebP |
| `mac-file-link.webp` | Apple Silicon hub | An assistant path that exists, shown as a link, after a click would open it | ~1600×1200 WebP |
| `mac-delete-conversation.webp` | Apple Silicon hub | Delete Conversation? saying it will be deleted from every device. No Archive, no branch checkbox | ~1600×1200 WebP |
| `mac-durable-gear-client.webp` | Intel Mac, macOS 12 | Gear menu: Settings…, Reconnect, Change hub…, MCP Servers…. No Forget hub | ~1600×1200 WebP |
| `mac-settings-remote.webp` | Apple Silicon hub | Settings → iPhone & Watch: the connect toggle, HTTPS, Listen on (localhost vs 0.0.0.0), port 8790, pairing code. No tokens or IPs | ~1360×1280 PNG or WebP |
| `mac-settings-durable-network.webp` | Apple Silicon hub | Settings → Durable → Network: This Mac only, Tailscale only, Private networks, Custom address. No addresses | ~1360×1280 PNG or WebP |
| `mac-settings-agents-wobble.webp` | Apple Silicon hub | Settings → Agents → Edit, Wobble slider at 0 and one higher value | ~1360×1280 PNG or WebP |
| `iphone-durable-chat.png` | iPhone, iOS 27 | Durable conversation, header with ✎, brain, ⋯ | native portrait PNG |
| `iphone-code-card.png` | iPhone, iOS 27 | A code card with the language and copy | native portrait PNG |
| `watch-reply.png` | Apple Watch | Last reply visible, plus a permission card if one is waiting | native Watch PNG |
| `watch-dictate.png` | Apple Watch | Dictation / quick reply ready to send | native Watch PNG |
