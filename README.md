<!--
  ──────────────────────────────────────────────────────────────────────────
  Before you publish, replace these two placeholders everywhere:
      YOUR-USERNAME   → your GitHub username
      twitch-poll-overlay → your repository name
  Then add screenshots where marked, and delete this comment.
  ──────────────────────────────────────────────────────────────────────────
-->

<div align="center">

# 📊 Twitch Poll Overlay for Streamer.bot

**Live Twitch polls on stream — bars that move as votes land, a winner reveal, and an automatic chat announcement.**

[![OBS](https://img.shields.io/badge/OBS-Browser%20Source-302E31?logo=obsstudio&logoColor=white)](https://obsproject.com/)
[![Streamer.bot](https://img.shields.io/badge/Streamer.bot-0.2.5%2B-9146FF)](https://streamer.bot/)
[![Twitch](https://img.shields.io/badge/Twitch-Polls-9146FF?logo=twitch&logoColor=white)](https://twitch.tv/)
![No build step](https://img.shields.io/badge/dependencies-none-3ddc97)
![License](https://img.shields.io/badge/license-MIT-blue)

**120 style presets · 138 effects · 40 skins · 64 palettes · 320 Google Fonts**

</div>

---

<!-- ░░ SCREENSHOT ░░ Drag an image into any GitHub issue, copy the URL it gives you, paste it here.
     A short GIF of a poll running sells this better than anything else. -->
<div align="center">
  <img src="docs/preview.png" alt="Poll overlay running on stream" width="760">
</div>

---

## What it does

When you start a poll on Twitch, the overlay appears on stream and updates itself as people vote. When
the poll closes it reveals the winner, fires a confetti burst, and gets out of the way. At the same
time it posts a message in your chat telling viewers the poll is open and what the options are.

Everything is configured in a visual customizer with a live 1920×1080 preview — no editing CSS unless
you want to.

## Features

- **Live vote tracking** — bars animate as `PollUpdated` events arrive, with the leader highlighted
- **Automatic chat announcements** when a poll opens and when it closes, with editable templates
- **Winner reveal** — spotlight the winner, dim the rest, confetti burst, then auto-hide
- **Visual customizer** — 11 panels covering every setting, live preview, zoom to 100%
- **138 effects** across six independent slots:

  | Slot | Count | Examples |
  |---|---|---|
  | Entrance | 35 | Slide, Pop, Glitch, Iris, Typewriter, Neon Flicker |
  | Idle / ambient | 29 | Glow Pulse, Aurora, Scanlines, Chasing Border, CRT Flicker |
  | Bar fill | 23 | Gradient, Neon, Marching Stripes, Liquid, Flame, Holo |
  | Leader | 16 | Crown, On Fire, Laser Sweep, Rank Jump, Sparkle |
  | Exit | 20 | Fade, Wipe, Iris Close, Glitch Out, Drop Away |
  | Particles | 15 | Confetti, Snow, Embers, Matrix Rain, Fireflies, Starfield |

- **Full theming** — 40 skins (Glass, Neon Tube, Brutalist, Terminal, Arcade, Column Charts…),
  64 palettes, and per-colour overrides for all 10 theme colours
- **320 Google Fonts** built in, plus a free-text box for any family Google hosts
- **Channel Points voting** detected automatically and shown only when the poll allows it
- **Reconnects on its own** if Streamer.bot restarts
- **Demo mode** — try the whole thing without Streamer.bot connected
- No build step, no dependencies, no account, nothing phones home

## Requirements

- [OBS Studio](https://obsproject.com/) (or any app with a browser source)
- [Streamer.bot](https://streamer.bot/) 0.2.5 or newer, connected to your Twitch account
- An internet connection for Google Fonts (only for the font you pick)

---

## Installation

**Download** the latest release, or clone:

```bash
git clone https://github.com/YOUR-USERNAME/twitch-poll-overlay.git
```

Keep all five files in one folder — the overlay loads the `.js` files sitting next to it.

```
twitch-poll-overlay/
├── poll-overlay.html      ← the OBS browser source
├── poll-customizer.html   ← open this to design the look
├── sbpoll-engine.js       ← renderer + Streamer.bot client
├── sbpoll-data.js         ← fonts, palettes, skins, effects
└── sbpoll-config.js       ← your saved look
```

### 1. Turn on the Streamer.bot WebSocket server

**Servers/Clients → WebSocket Server**

- Tick **Auto Start**
- Press **Start Server**
- Leave the defaults: `127.0.0.1`, port `8080`, endpoint `/`

Authentication is optional. If you enable it, put the same password in the customizer's
**Connection** tab.

### 2. Create the chat announcement action

> [!IMPORTANT]
> Without this one action, the overlay still works but chat stays silent.

The overlay already knows the poll question and every option, so it writes the message itself and
hands the finished text to an action. You never touch Streamer.bot's poll variables.

1. Right-click the **Actions** list → **Add Action**
2. Name it exactly **`Poll Announce`**
3. With it selected, right-click the **Sub-Actions** pane → **Add Sub-Action** →
   **Twitch → Chat → Send Message**
4. In the message box type exactly:
   ```
   %announceMessage%
   ```
5. Save. **Leave the action's trigger list empty** — the overlay calls it directly.

<!-- ░░ SCREENSHOT ░░ A shot of this action in Streamer.bot saves people a lot of confusion. -->

### 3. Design the look

Open **`poll-customizer.html`** in any browser. Pick a preset, change what you like, watch the
preview. Then **Get my overlay → Download `sbpoll-config.js`** and save it **into the same folder**.

### 4. Add it to OBS

1. **Sources → + → Browser**
2. Tick **Local file**, browse to `poll-overlay.html`
3. Width **1920**, height **1080**
4. Untick **Shutdown source when not visible**

The overlay is invisible until a poll starts, so it covers nothing the rest of the time.

### 5. Test it

Start a poll on Twitch, or from Streamer.bot's **Twitch → Polls** panel. The card should appear, the
bars should move, and chat should get the announcement.

---

## Changing the look later

Open the customizer, redesign, download `sbpoll-config.js` again and **overwrite** the old one. Then
right-click the browser source in OBS → **Refresh**. You never have to touch the OBS settings again.

> [!TIP]
> Want to see it without Streamer.bot? Open `poll-overlay.html?demo=1` in a browser.
> `?demo=loop` runs it on repeat — handy for checking a design inside OBS.

---

## Chat message templates

Both messages are plain text with `{tokens}` that get filled in.

**Default when a poll starts**
```
📊 POLL STARTED: {title} — {optionsNumbered} — Vote in the poll at the top of the stream! ⏱ {duration}s
```

**Default when it ends**
```
🏆 Poll finished! "{winner}" wins with {winnerVotes} votes ({winnerPct}) out of {total} total.
```

| Token | Gives you |
|---|---|
| `{title}` | The poll question |
| `{options}` | `Pizza, Tacos, Sushi` |
| `{optionsNumbered}` | `1) Pizza  2) Tacos  3) Sushi` |
| `{optionsBulleted}` | `• Pizza • Tacos • Sushi` |
| `{count}` | How many options |
| `{duration}` | Poll length in seconds |
| `{remaining}` | Seconds left right now |
| `{total}` | Total votes so far |
| `{winner}` | Winning option's name |
| `{winnerVotes}` | Winning option's vote count |
| `{winnerPct}` | Winning option's share, e.g. `47%` |
| `{channelPoints}` | `on` or `off` |

The customizer previews both messages with sample data and has a **Send a test message to chat**
button so you can confirm the action works before going live.

> [!NOTE]
> Twitch caps chat messages at 500 characters. With five long option names a very wordy template can
> get cut off — the preview shows roughly what chat will see.

---

## URL parameters

| Parameter | Does |
|---|---|
| `?c=...` | Full settings blob from the customizer |
| `?preset=Twitch%20Neon` | Apply a preset by name |
| `?demo=1` / `?demo=loop` | Fake poll, never connects, never posts |
| `?debug=1` | Show a connection badge in the corner |
| `?sbHost=` `?sbPort=` | Point at Streamer.bot on another machine |
| `?announce=0` | Overlay only, never post to chat |

---

## Troubleshooting

<details>
<summary><b>Nothing appears when a poll runs</b></summary>

- Is the **WebSocket Server** started in Streamer.bot? Use **Test connection** in the customizer's
  Connection tab — it reports the Streamer.bot version when it works.
- Turn on **Show a debug badge on the overlay** (Connection tab) and re-export. A small readout
  appears in the corner showing `connected` / `disconnected`. Turn it off before going live.
- In OBS, right-click the source → **Interact** to see the page directly.
</details>

<details>
<summary><b>The overlay shows but chat is silent</b></summary>

- The action must be named exactly as set in the customizer's **Chat message** tab (default
  `Poll Announce`), and the sub-action message must be exactly `%announceMessage%`.
- Streamer.bot needs an account connected with permission to post in your chat.
- Use **Send a test message to chat** in the customizer — it isolates the problem to the action.
</details>

<details>
<summary><b>It worked, then stopped after restarting Streamer.bot</b></summary>

The overlay reconnects on its own within a few seconds. If it doesn't, refresh the browser source.
</details>

<details>
<summary><b>The font didn't change</b></summary>

The family name must match [fonts.google.com](https://fonts.google.com) exactly, including spaces and
capitals. OBS needs internet access to fetch Google Fonts.
</details>

<details>
<summary><b>I used the URL method and OBS ignores my settings</b></summary>

With **Local file** ticked, OBS can't pass `?settings` in the URL. Either untick Local file and paste
the whole `file:///...?c=...` URL into the URL box, or use the `sbpoll-config.js` file instead — that
works either way.
</details>

<details>
<summary><b>Streamer.bot is on a different PC</b></summary>

Set the WebSocket server address in Streamer.bot to `0.0.0.0`, then set **Address** in the
customizer's Connection tab to that PC's LAN IP.
</details>

---

## How it works

The overlay opens a WebSocket to Streamer.bot and subscribes to the Twitch poll events:

```
PollCreated · PollUpdated · PollCompleted · PollTerminated · PollArchived
```

`PollCreated` shows the card and triggers the chat announcement, `PollUpdated` animates the bars,
and `PollCompleted` / `PollTerminated` reveal the winner. If you load the overlay while a poll is
already running, the next update picks it up with the votes so far.

The chat message is built overlay-side and passed to a Streamer.bot action as an argument, rather
than relying on Streamer.bot's poll variables — so it keeps working across Streamer.bot versions.

Optional WebSocket authentication is supported, using the same
SHA-256 challenge/salt handshake Streamer.bot expects.

**Browser compatibility note:** the theming system uses pre-computed CSS custom properties rather
than `color-mix()` or `@property`, because OBS ships an older Chromium than your desktop browser and
those features would fail silently there.

---

## Privacy

Everything runs locally between your browser source and Streamer.bot on `127.0.0.1`. The only outside
request is to Google Fonts for the font you choose. Nothing is collected or transmitted anywhere else.

> [!WARNING]
> If you set a WebSocket password it is stored in plain text in `sbpoll-config.js`, like any other
> local overlay config. Don't commit that file to a public repo or include it in a zip you share.

---

## Contributing

Issues and pull requests are welcome. Adding a new skin, palette or effect is mostly a data change in
`sbpoll-data.js` — each one is a single entry in the relevant array.

## License

[MIT](LICENSE) — free to use, modify, and share, including on monetised streams.
