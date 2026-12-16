<div align="center">

# 👑 Roblox Account Manager+

### **Manage and run a bunch of Roblox accounts from one place.**
*Launch any account into any game, keep it alive while you're away, watch its resource usage, and skin the whole thing to look how you want.*

<p>
  <img src="https://img.shields.io/badge/Platform-Windows-0078D6?style=for-the-badge&logo=windows&logoColor=white" alt="Windows">
  <img src="https://img.shields.io/badge/.NET%20Framework-4.7.2-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" alt=".NET Framework 4.7.2">
  <img src="https://img.shields.io/badge/Status-Active-2ecc71?style=for-the-badge" alt="Active">
  <img src="https://img.shields.io/badge/Access-Public-3498db?style=for-the-badge" alt="Public download">
  <a href="https://github.com/Cynx21309/RobloxAccountManagerPlus/releases"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FCynx21309%2FRobloxAccountManagerPlus%2Fstats%2Fbadge.json&style=for-the-badge&logo=github" alt="Total downloads"></a>
</p>

[🆕 What's New](#-whats-new-in-49) • [🖼️ Screenshots](#-screenshots) • [✨ Features](#-features) • [📊 Comparison](#-ram-vs-the-original-vs-other-basic-managers) • [🚀 Getting Started](#-getting-started) • [🔒 Security](#-security-and-privacy) • [❓ FAQ](#-faq)

</div>

---

The download is **public**,
It's not open source and isn't accepting outside contributions;
this README is here so anyone can see what the app actually does.

## 🆕 What's New in 4.9

- 🔔 **Discord alerts are back** — paste a webhook in Settings > Discord and pick which events you want to hear about
- 🤖 **Your own Discord bot** — control RAM+ from your phone with `/launch`, `/preset`, `/follow`, `/screenshot`, `/close` and `/status`. Only the Discord user ID you enter can use it, and it suggests your account, group and preset names while you type
- 📥 **Close to the system tray** — closing the main window hides it next to the clock while RAM+ keeps running, and OpenMultiBoxing+, Live View and your other RAM+ windows stay open
- 🥚 **Hatch timer** in the Egg Hatch Calculator — for games that don't show eggs per minute: tap along with your hatches, even while you're in Roblox, and RAM+ works it out
- 👥 **Follow with several accounts** — select as many as you want and they all follow the player, one after another
- 🧹 **Fixes** — the Follow button doing nothing, the Remote Dashboard link not loading on some PCs, and Add Account failing when the login browser closes right after opening

Since 4.4 RAM+ also got a **Scheduler**, **name labels** on Roblox windows, the **Auto Clicker in every account** and rebuilt right-click menus (4.8), an **installer** (4.7), keeps your accounts in `%LocalAppData%\RAM+` so deleting the program folder doesn't delete them (4.7), a **custom Arrange hotkey** in OpenMultiBoxing+ (4.7), and a **Recovery** tab that relaunches disconnected or crashed accounts back into their game (4.6).

Full details are on the [Releases page](../../releases).

## 🖼️ Screenshots

Every window, tab, and menu in the app, grouped into nine parts:

<div align="center">
<img src="docs/screenshots/collage-part1-accounts.png" alt="RAM+ screenshots: Accounts & Launching (main window, right-click menu, Account Info, Account Utilities, Private servers, Recent Games)" width="100%">
<br><br>
<img src="docs/screenshots/collage-part2-automation.png" alt="RAM+ screenshots: Automation (Anti-AFK, Macro, Auto Clicker)" width="100%">
<br><br>
<img src="docs/screenshots/collage-part3-omb-theming.png" alt="RAM+ screenshots: OpenMultiBoxing+, Presets & Proxies" width="100%">
<br><br>
<img src="docs/screenshots/collage-part4-qol-fps-outfits.png" alt="RAM+ screenshots: Quality of Life & Diagnostics" width="100%">
<br><br>
<img src="docs/screenshots/collage-part7-settings.png" alt="RAM+ screenshots: Settings (every tab)" width="100%">
<br><br>
<img src="docs/screenshots/collage-part8-discover-utilities.png" alt="RAM+ screenshots: Discover, Utilities (Servers, Universe, Outfit Dresser) & Theme Editor" width="100%">
<br><br>
<img src="docs/screenshots/collage-part9-fps-notes.png" alt="RAM+ screenshots: FPS Changer (FPS, FastFlags, Advanced), Notes & Donate" width="100%">
<br><br>
<img src="docs/screenshots/collage-part5-remote-dashboard.png" alt="RAM+ screenshots: Remote Dashboard" width="100%">
<br><br>
<img src="docs/screenshots/collage-part6-live-view.png" alt="RAM+ screenshots: Live View (workspace on top, Egg Hatch Calculator below)" width="100%">
</div>

## ✨ Features

**Accounts**
- ➕ Add, group, launch, and manage any number of Roblox accounts from one list, with groups in any order you like (drag them, lock them, collapse them)
- 📊 Live Memory, CPU and uptime for every running account, plus an online dot
- ⌨️ **Ctrl+K** search, **Ctrl+A** select all, **Shift+click** ranges, **Ctrl+click**, and drag-to-select across groups
- 🖱️ Right-click actions work on every selected account in every group: Copy (cookie, username, password, user:pass, profile, user ID), Pin to top, Nickname, Kill Instance, Remove and more
- 👑 **Main accounts** — a gold crown and MAIN badge, kept at full speed by the performance features, and bulk actions ask before touching them
- 🏷️ **Nicknames** and **Hide Usernames** (shows Alt 1, Alt 2... for streaming)
- 🔑 **Sign in again** — changed the password or got signed out? Right-click the account, log in, and RAM+ saves the new login for that same account (it keeps its group, nickname and settings)
- ℹ️ **Account Info** — Robux, friends, followers, following, join date, account age, email and 2-step status
- 🤝 **Make friends** — friends 2 to 20 selected accounts with each other in one go
- 🖥️ **Virtual desktops** — each account can open on its own Windows virtual desktop
- 🌐 **Proxies** — paste HTTP proxies, test them, and spread your accounts over them (e.g. 3 per proxy)
- 🧰 The login browser (Chromium) downloads with a progress bar and repairs itself if it breaks

**Launching**
- 🎮 Launch into a Place ID, a specific server (job ID), or a private server / share link, or drag a game link onto the window
- 📚 **Presets** — save accounts with their games, servers, window spots and settings, then start them all again with one click (or at Windows startup)
- ⏰ **Scheduler** — open or close a group or preset at a set time of day, on the days you pick or once; accounts it closed stay closed until it opens them again
- 🕘 Recent games, saved game presets, **Small Server** and **Lowest Ping Server**
- 🌐 Server browser with ping, free slots and server FPS, a **Best ping + emptiest** sort, friends' servers, private servers and every place in a game's universe
- ⏱️ Launch delay, give-up limits, and an option to wait for CPU/RAM to settle before the next account
- 🔁 Fixes Roblox's **"Error Code: 403"** on launch by itself, retries when Roblox doesn't answer, and closes leftover hidden Roblox or old RAM+ copies that make launches crash
- 👥 **Follow** a player into their game with one account or every account you selected
- 🪟 **Restore Window Position** — each account's window comes back where it was

**Staying online**
- 💤 **Anti-AFK** — Jump, Walk or Zoom on a timer, across every window (minimized ones too)
- 🎯 **Anti-AFK on chosen accounts** — pick which accounts Anti-AFK runs on (sorted by your groups); leave it empty for every account
- 🔌 **Auto-rejoin** — when Roblox disconnects an account, RAM+ relaunches it into the same game and private server (and leaves "logged in elsewhere" alone)
- ♻️ **Recovery** tab in Account Control — restart after a crash, rejoin into the game of your choice per account, Auto Relaunch, and restarting frozen clients or clients over a memory limit
- 💾 **Account backups** — password-locked daily backups that still open after a Windows reset or on another PC, with an optional copy on OneDrive or a USB stick
- 📈 **Anti-AFK Statistics** — total AFK time, longest session, actions, reconnects, next cycle
- ⚡ Quick toggles for Anti-AFK, Auto Reconnect and the Auto Clicker hotkey right on the main screen

**Macro & Auto Clicker**
- 🔴 Record your mouse and keyboard on one account, then play it back on the accounts you pick, at any speed from 0.5x to 100x, with loop count and "same spot in each window"
- ⏸️ **Pause/Break** stops recording and playback at any time
- 🖱️ An Auto Clicker that cycles through saved positions, with its own hotkey, and can click the same spots in **every account's window**, one account at a time

**Live View**
- 🖥️ A live picture of every running Roblox window, with RAM, CPU and uptime on each card; drag cards to reorder
- 🧹 Arrange Windows, Minimize All, Bring Roblox to Front, and Streamer mode
- 🥚 **Egg Hatch Calculator** — eggs per minute, hour and day across your accounts, totals up to 7 days, an egg goal timer, and a **hatch timer** that works out your eggs per minute from taps, also while you're in Roblox

**OpenMultiBoxing+**
- 🧩 Fixed slots (up to 49) so every account's window snaps into its own spot, on any monitor you click on the map
- 🪟 Borderless windows, an arrange hotkey (Ctrl+Shift+C, or one you choose), fullscreen mode, every monitor at once, under the taskbar, and a layout per virtual desktop
- 🚫 **Exclude** keeps an account out of the layout without removing it

**Performance & Quality of Life**
- 🚀 **Performance profiles** — Max alts, Balanced or Roblox defaults: FPS cap, lowest graphics, memory trimming, a shared CPU budget for background clients, efficiency mode and more in one click
- 🧮 **Stagger CPU cores** (like Process Lasso), **Max Accounts Estimate**, and a system memory cleaner for the whole PC
- 🎨 Visuals & audio — lowest render quality, no grass, plain sky, pause lighting, mute every account
- 👻 Ghost process cleanup and auto memory trim on a timer, installer popup prevention, and cleanup of old Roblox logs, versions and crash dumps
- 🪟 Shrink Roblox windows below their normal minimum
- 🏷️ **Tell accounts apart** — each account's name in its Roblox window title, and an optional name label in a corner of each window (name, status dot, group colour and uptime; clicks pass through it)
- 🎚️ **FPS Changer** — one-click caps (10 to 240, or unlimited) for everyone or only selected accounts, a **FastFlags** editor and an **Advanced** Roblox settings list, written only when you save
- 🔄 Roblox client card — see when Roblox has an update, reinstall it, or let RAM+ update it automatically

**Notes**
- 📝 A notepad with tabs (drag to reorder), search, history, PIN lock, split view, spell check, color themes, code blocks and a Trade list template
- 💾 **Ctrl+S** saves a note as a .txt anywhere on your PC, just like Windows Notepad, and you can drop .txt files in

**Diagnostics**
- 🩺 **Account Health** — finds banned, warned, locked and signed-out accounts, with ban reasons, a ban countdown, Fix All, Verify Emails and scheduled scans
- 💥 **Crash Reasons** in plain English, a **Roblox Status** page, and a **Logs** viewer whose Copy Report removes cookies, passwords and names
- 🛠️ **Repair** — re-download or clean the login browser, clear Roblox's cache, delete old Live View data, and clean up Roblox screenshots

**Discover & Utilities**
- 🧭 **Discover** — browse and search Roblox games by category or genre, keep favorites and recently played, and press Play to launch the selected account
- 👕 **Outfit Dresser** — browse an account's inventory, wear or take off items, Randomize (with Undo), see free items, share an outfit as a code, or clone it to other accounts
- 🔧 **Account Utilities** — change password, email or display name, sign out of all other sessions, add friend, block, set who can follow, and unlock a PIN

**Look & feel**
- 🎨 **Theme Editor** with 16 presets, per-element colors, a background image, **Match Colors** from that image, a see-through account list, and an RGB border
- 🌌 An animated galaxy loading screen, and smooth window animations (lighter automatically when lots of Roblox windows are open)

**Remote control**
- 🤖 **Discord bot** (your own) — launch or follow with an account or a whole group, run a preset, close an account, see what's running, and get a picture of any account's Roblox window that only you can see
- 🔔 **Discord alerts** — launches, crashes, disconnects, relaunches, status summaries and more, sent to your webhook; with your own bot, disconnect alerts also get Relaunch and Ignore buttons
- 🎙️ **Discord Rich Presence** while RAM+ is open
- 📱 **Remote Dashboard** — a password-protected page you can open from your phone: live account tiles, Live View pictures, a history chart, presets, launch and close, Auto Relaunch, through an encrypted Cloudflare tunnel (no port forwarding)
- 🔌 A local API for your own scripts, with each permission switchable in Settings

**Settings & updates**
- 📥 **Close to the system tray** — RAM+ keeps running when you close the main window, or turn it off so the X exits
- ⚙️ Settings split into General, Launching, Display, Discord, Recovery, Roblox & Updates, Developer and Remote Access, with a built-in FAQ
- ⬆️ Built-in updater that asks first, before anything is downloaded

## 📊 RAM+ vs. the Original vs. Other Basic Managers

RAM+ started as a fork of the original Roblox Account Manager and kept building from there. The **RAM+** and
**Original RAM** columns are based on each project's own README, not a full code audit of either.
**Other Basic Managers** is a generic stand-in for the bare-bones alt managers floating around — add/launch
accounts and not much else. Not a knock on the original — it's a solid base and still actively maintained —
just what's different here.

<!-- Badge cells render as colored pills inside the table on GitHub -->
[yes]: https://img.shields.io/badge/-Yes-2ecc71?style=flat-square
[no]: https://img.shields.io/badge/-No-e74c3c?style=flat-square

<div align="center">

| Feature | 👑 **RAM+** | 🐺 **Original RAM** | 📦 **Other Basic Managers** |
|---|:---:|:---:|:---:|
| Add, launch, and manage multiple accounts | ![Yes][yes] | ![Yes][yes] | ![Yes][yes] |
| Cookie import (bulk, one per line) | ![Yes][yes] | ![Yes][yes] | ![Yes][yes] |
| Bulk import via username:password | ![Yes][yes] | ![Yes][yes] | ![No][no] |
| Drag-to-sort accounts | ![Yes][yes] | ![Yes][yes] | ![No][no] |
| Account grouping | ![Yes][yes] | ![Yes][yes] | ![No][no] |
| **Custom group ordering** (type any name, drag groups) | ![Yes][yes] | ![No][no] — needs `1Main`, `007 Bank`-style prefixes | ![No][no] |
| **Live Memory/CPU/uptime per account** and an online dot | ![Yes][yes] | ![No][no] | ![No][no] |
| **Ctrl+K search**, Shift+click ranges and drag-select across groups | ![Yes][yes] | ![No][no] | ![No][no] |
| **Main accounts**, Pin to top, nicknames and Hide Usernames | ![Yes][yes] | ![No][no] | ![No][no] |
| **Sign in again** — refresh a signed-out account's login in place | ![Yes][yes] | ![No][no] | ![No][no] |
| **Account Info panel** — Robux, friends, join date, email/2FA in one view | ![Yes][yes] | ![No][no] | ![No][no] |
| Launch into a Place ID / server / VIP link | ![Yes][yes] | ![Yes][yes] | ![Yes][yes] |
| Saved game/server presets | ![Yes][yes] | ![Yes][yes] | ![No][no] |
| **Presets** — save accounts + games + servers + window spots, run with one click or at startup | ![Yes][yes] | ![No][no] | ![No][no] |
| **Scheduler** — open or close groups at a set time | ![Yes][yes] | ![No][no] | ![No][no] |
| Server browser with player counts | ![Yes][yes] | ![Yes][yes] | ![No][no] |
| **Lowest Ping Server** and Best ping + emptiest sort | ![Yes][yes] | ![No][no] — manual, sort the server list yourself | ![No][no] |
| Shuffle JobId | ![Yes][yes] | ![Yes][yes] | ![No][no] |
| **Auto-recovers Roblox's "Error Code: 403"** on launch | ![Yes][yes] | ![No][no] | ![No][no] |
| **Per-account window position/size restore** | ![Yes][yes] | ![No][no] | ![No][no] |
| **Name labels on Roblox windows** | ![Yes][yes] | ![No][no] | ![No][no] |
| **Built-in multiboxing grid (OpenMultiBoxing+)** | ![Yes][yes] | ![No][no] | ![No][no] — usually needs a separate third-party tool |
| **Live View** — live picture of every running account's window | ![Yes][yes] | ![No][no] | ![No][no] |
| **Egg Hatch Calculator** | ![Yes][yes] | ![No][no] | ![No][no] |
| **Anti-AFK** (keeps a session alive while idle) | ![Yes][yes] | ![No][no] — not in their feature list | ![No][no] |
| **Anti-AFK on chosen accounts only** (pick them by group) | ![Yes][yes] | ![No][no] | ![No][no] |
| Reconnect/relaunch after getting kicked | ![Yes][yes] — relaunches into the same game and server, and restarts after a crash | ![Yes][yes] — "Auto Relaunch," closes and reopens the whole client | ![No][no] |
| **Restart frozen clients / clients over a memory limit** | ![Yes][yes] | ![No][no] | ![No][no] |
| **Macro Playback** and **Auto Clicker** (in every account at once) | ![Yes][yes] | ![No][no] | ![No][no] |
| **Performance profiles**, CPU limiter, core staggering and memory trimming | ![Yes][yes] | ![No][no] | ![No][no] |
| FPS unlock | ![Yes][yes] | ![No][no] — documented, but doesn't actually work | ![No][no] |
| **Per-account FPS cap** | ![Yes][yes] | ![No][no] — global only | ![No][no] |
| **FastFlags editor** — applied only when you save | ![Yes][yes] | ![No][no] | ![No][no] |
| **Account Health** — ban, warning, lock and sign-out checks with ban reasons | ![Yes][yes] | ![No][no] | ![No][no] |
| **Crash Reasons**, **Roblox Status** and a Logs viewer | ![Yes][yes] | ![No][no] | ![No][no] |
| **Notes** — tabbed notepad with PIN lock, history and .txt saving | ![Yes][yes] | ![No][no] | ![No][no] |
| **Discover** — browse and launch games inside the app | ![Yes][yes] | ![No][no] | ![No][no] |
| **Outfit Dresser** — inventory, randomize, clone outfits to other accounts | ![Yes][yes] | ![No][no] | ![No][no] |
| **Per-account proxies** — paste a list, test it, N accounts per proxy | ![Yes][yes] | ![No][no] | ![No][no] |
| **Discord alerts and your own Discord bot** | ![Yes][yes] | ![No][no] | ![No][no] |
| **Discord Rich Presence** | ![Yes][yes] | ![No][no] | ![No][no] |
| **Remote Dashboard** — control RAM+ from your phone | ![Yes][yes] | ![No][no] | ![No][no] |
| Local HTTP API | ![Yes][yes] | ![Yes][yes] | ![No][no] |
| Theme editor | ![Yes][yes] | ![Yes][yes] | ![No][no] |
| **16 theme presets, Match Colors from a background image, see-through account list, RGB border** | ![Yes][yes] | ![No][no] | ![No][no] |
| **Account backups that survive a Windows reset** | ![Yes][yes] | ![No][no] | ![No][no] |

</div>

## 🚀 Getting Started

1️⃣ Download `Roblox-Account-Manager-Plus-Setup.exe` from the [Releases page](https://github.com/Cynx21309/RobloxAccountManagerPlus/releases) and run it. It installs for your Windows user with no admin prompt. Prefer no installer? Download the `.zip` instead and extract it.
2️⃣ Run it and choose how your saved accounts are locked: a password, or this Windows account only.
3️⃣ Press **Add Account**.

### Adding an account

- 🔹 **Add Account** (recommended) opens Roblox's own login page in a separate Chromium window. Sign in
  as usual — captchas and 2-step verification just work, and your password never passes through RAM+.
  The first time, RAM+ downloads that browser (about 370 MB) and shows the progress.
- 🔹 **Bulk Import (User:Pass)** fills in the login page for each account, one per line.
- 🔹 **Import .ROBLOSECURITY Cookie** takes cookies you already have, one per line.
- 🔹 **Sign in again** (right-click an account) logs a signed-out account back in and keeps it where it is.

### Launching

Select one or more accounts, paste a **Place ID or game link**, and press **Join Server**. Add a job ID or a
private server link to join a specific server, or save it all as a **Preset** to start again with one click.

## 🔒 Security and Privacy

Session cookies are the keys to your accounts, so RAM+ treats them that way.

- 🔐 **Encrypted at rest** — locked with your own password, or with Windows so only your Windows account can open them.
- 📁 **Kept apart from the program** in `%LocalAppData%\RAM+`, so deleting, moving or re-downloading RAM+ doesn't delete your accounts. A copy with an empty `portable.txt` next to its exe keeps everything in its own `Data` folder instead.
- 💾 **Backups locked with a password of yours** — they open after a Windows reset or on another PC, but only with that password.
- 🧾 **Copy Report** in Diagnostics > Logs removes cookies, passwords and usernames before you share a log.
- 🌍 **What RAM+ connects to:**
  - Roblox's own websites and APIs, for signing in, launching and account details
  - GitHub, to check for and download RAM+ updates
  - Google's Chromium download page, once, to get the login browser
  - A small counter that shows how many copies of RAM+ are open (a random ID only, no account data)
  - Discord, only if you turn on Rich Presence, alerts or your own bot (a window picture is only sent when you ask for one with `/screenshot`)
  - Cloudflare, only if you turn on the Remote Dashboard
  - Your proxies, only if you add some

## 📝 Changelog

See the [Releases page](../../releases) for what changed in each version.

## ❓ FAQ

<details>
<summary><b>Where do my cookies go?</b></summary>

Nowhere but your own disk, encrypted, and Roblox's official endpoints when RAM+ checks a session
or launches a game — the same as your browser does.
</details>

<details>
<summary><b>Can I run more than one Roblox client at once?</b></summary>

Yes, that's the whole point — launch as many accounts as your PC can handle side by side.
Quality of Life > Performance has a **Max Accounts Estimate** for your PC.
</details>

<details>
<summary><b>I changed my password and now an account doesn't work. What do I do?</b></summary>

Right-click the account and choose **Sign in again**. Log in there and RAM+ saves the new login for
that same account. It keeps its group, nickname and settings.
</details>

<details>
<summary><b>I reset Windows and RAM+ says "Key not valid for use in specified state". Are my accounts gone?</b></summary>

Not if you set a backup password (Settings > Recovery) before the reset. Choose **Yes** when RAM+ offers a
restore, pick your `.rambackup` file and type that password. Accounts locked with your own password also still
open. Without either, the accounts have to be added again, so set a backup password now.
</details>

<details>
<summary><b>If I delete or re-download RAM+, are my accounts gone?</b></summary>

No. Since 4.7 your accounts, settings and backups live in `%LocalAppData%\RAM+`, apart from the program. The
first time you open 4.7 or newer, RAM+ moves them there by itself. Uninstalling asks whether to delete them too,
and No is the default.
</details>

<details>
<summary><b>Windows Defender flagged or deleted RAM+. Is it safe?</b></summary>

Defender sometimes flags tools that launch and manage other programs. Settings > General
can add just the RAM+ folder to Defender's exclusions. Windows asks for permission first.
</details>

<details>
<summary><b>Do I need a key?</b></summary>

No. The download is public and free.
</details>

<details>
<summary><b>I closed RAM+ but it's still running. How do I exit?</b></summary>

Since 4.9 the X hides RAM+ to the system tray, next to the clock. Right-click its icon there and choose **Exit RAM+**.
To make the X exit like before, turn off **Close to the system tray** in Settings > General.
</details>

<details>
<summary><b>Is there an auto-updater?</b></summary>

Yes — RAM+ checks for a new version when it starts and asks Yes/No before downloading and installing it. This works the same whether you used the installer or the zip.
Nothing updates without your say-so.
</details>

<details>
<summary><b>Does this break Roblox's Terms of Service?</b></summary>

RAM+ does what you could do by hand in a browser: sign in and launch games, through official
endpoints. Automation features (Anti-AFK, macros, etc.) are a grey area, so use them responsibly and at your
own risk.
</details>

<div align="center">
<br>

Not affiliated with Roblox Corporation. You are responsible for your own accounts.

</div>
