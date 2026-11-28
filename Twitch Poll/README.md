# Twitch Poll Overlay for Streamer.bot

A live poll overlay for OBS that shows Twitch polls as they happen — bars move as votes come in,
the leader is highlighted, the winner gets a confetti burst — plus an automatic chat announcement
when the poll opens and when it closes.

**120 style presets · 138 effects · 40 skins · 64 palettes · 320 Google Fonts**, all editable in a
visual customizer with a live 1920×1080 preview.

---

## What's in the folder

| File | What it is |
|---|---|
| `poll-overlay.html` | The browser source you add to OBS |
| `poll-customizer.html` | Open in any browser to design the look |
| `sbpoll-engine.js` | Renderer + Streamer.bot connection |
| `sbpoll-data.js` | Fonts, palettes, skins, effects, presets |
| `sbpoll-config.js` | Your saved look — created by the customizer |

**Keep all of these in one folder.** The overlay loads the two `.js` files sitting next to it.

---

## Quick start

### 1 — Turn on the Streamer.bot WebSocket server

In Streamer.bot: **Servers/Clients → WebSocket Server**

- Tick **Auto Start**
- Press **Start Server**
- Leave the defaults: address `127.0.0.1`, port `8080`, endpoint `/`

Authentication is optional. If you tick it, put the same password into the customizer's
**Connection** tab.

### 2 — Create the chat announcement action

This is the only Streamer.bot setup needed, and chat stays silent without it. The overlay already
knows the poll question and every option, so it writes the message and hands the finished text to
this action — you don't have to deal with poll variables at all.

1. Right-click the **Actions** list → **Add Action**
2. Name it exactly **`Poll Announce`**
3. With that action selected, right-click the **Sub-Actions** pane on the right →
   **Add Sub-Action** → **Twitch → Chat → Send Message**
4. In the message box, type exactly:

   ```
   %announceMessage%
   ```

5. Click OK and save. **Leave the action's trigger list empty** — the overlay calls it directly.

That's it. The overlay fills `%announceMessage%` with whatever your message template produces.

### 3 — Design the look

Open **`poll-customizer.html`** in Chrome, Edge or Firefox (double-click it).

Pick a preset, change anything you like, watch the preview. When you're happy, go to
**Get my overlay** and press **Download `sbpoll-config.js`**, saving it **into this same folder**.

### 4 — Add it to OBS

1. **Sources → + → Browser**
2. Tick **Local file**, browse to `poll-overlay.html`
3. Width **1920**, height **1080**
4. Untick **Shutdown source when not visible** (so it's connected and ready when a poll starts)
5. Put the source on a scene that's visible while you stream

The overlay is invisible until a poll starts, so it won't cover anything the rest of the time.

### 5 — Test it

Run a poll on Twitch (or from Streamer.bot: **Twitch → Polls**). The card should appear, the bars
should move, and chat should get the announcement.

---

## Changing the look later

Open the customizer, make your changes, download `sbpoll-config.js` again and **overwrite** the old
one. Then in OBS right-click the browser source → **Refresh**. You never have to touch the OBS
settings again.

---

## The chat messages

Both messages are plain text with tokens in `{braces}` that get filled in. Defaults:

**When a poll starts**
```
📊 POLL STARTED: {title} — {optionsNumbered} — Vote in the poll at the top of the stream! ⏱ {duration}s
```

**When it ends**
```
🏆 Poll finished! "{winner}" wins with {winnerVotes} votes ({winnerPct}) out of {total} total.
```

### Every token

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

The customizer previews both messages with sample data, and has a **Send a test message to chat**
button so you can confirm the action works before going live.

> Twitch chat messages are capped at 500 characters. With five long option names, a very wordy
> template can get cut off — the preview shows you roughly what chat will see.

---

## Troubleshooting

**Nothing appears when a poll runs**

- Is the **WebSocket Server** started in Streamer.bot? Use **Test connection** in the customizer's
  Connection tab — it reports the Streamer.bot version when it works.
- Turn on **Show a debug badge on the overlay** (Connection tab) and re-export. A small readout
  appears in the corner showing `connected` / `disconnected`. Turn it off before going live.
- In OBS, right-click the source → **Interact**, then check the console if you're comfortable.

**The overlay shows but chat is silent**

- The action must be named exactly as in the customizer's **Chat message** tab (default
  `Poll Announce`), and the sub-action message must be exactly `%announceMessage%`.
- Streamer.bot needs an account connected with permission to post in your chat.
- Try **Send a test message to chat** in the customizer — it isolates the problem to the action.

**It worked, then stopped after restarting Streamer.bot**

The overlay reconnects on its own within a few seconds. If it doesn't, refresh the browser source.

**The font didn't change**

The family name must match [fonts.google.com](https://fonts.google.com) exactly, including spaces
and capitals. OBS needs internet access to fetch Google Fonts.

**I used the URL method and OBS ignores my settings**

With **Local file** ticked, OBS can't pass `?settings` in the URL. Either untick Local file and
paste the whole `file:///...?c=...` URL into the URL box, or just use the `sbpoll-config.js` file
instead — that works either way.

---

## Advanced

### Try it without Streamer.bot

Open `poll-overlay.html?demo=1` in a browser for a fake poll. `?demo=loop` runs it over and over —
handy for checking a design in OBS. Demo mode never connects and never posts to chat.

### URL parameters

| Parameter | Does |
|---|---|
| `?c=...` | Full settings blob from the customizer |
| `?preset=Twitch%20Neon` | Apply a preset by name |
| `?demo=1` / `?demo=loop` | Fake poll, no connection |
| `?debug=1` | Show the connection badge |
| `?sbHost=` `?sbPort=` | Point at another machine running Streamer.bot |
| `?announce=0` | Overlay only, never post to chat |

### Running Streamer.bot on a different PC

Set the WebSocket server address in Streamer.bot to `0.0.0.0`, then set **Address** in the
customizer's Connection tab to that PC's LAN IP.

### Sending chat without an action

In the **Chat message** tab you can switch **How to send it** to *SendMessage*. That skips the
action entirely, but Streamer.bot **requires authentication to be enabled** for it, so you must set
a password in the WebSocket Server settings and enter it in the Connection tab. The action method is
more reliable and is the default.

### Which Twitch events it listens to

`PollCreated`, `PollUpdated`, `PollCompleted`, `PollTerminated`, `PollArchived` — subscribed over
the Streamer.bot WebSocket. If you load the overlay while a poll is already running, the next
update will show it with the votes so far.

---

## Notes

- Everything runs locally. The only outside request is to Google Fonts for the font you pick.
- Channel Points voting is detected automatically and only shows when the poll actually allows it.
- Twitch allows up to 5 options per poll; the overlay handles 2–5 (and more if Twitch ever changes).
- If you set a WebSocket password it is stored in plain text in `sbpoll-config.js`, same as any
  other local overlay config. Don't put that file in a public repo or a zip you share.
