/* ============================================================================
   Streamer.bot Poll Overlay — your saved settings
   ----------------------------------------------------------------------------
   This is the starter look. The normal way to change it is:
       open poll-customizer.html  →  design it  →  Get my overlay
       →  Download sbpoll-config.js  →  overwrite this file.

   You can also just edit the values below by hand if you prefer.
   Anything you leave out keeps its default. Keep this file in the same
   folder as poll-overlay.html.
   ========================================================================= */
window.SBPOLL_CONFIG = {

  /* ---- Streamer.bot WebSocket Server (Servers/Clients → WebSocket Server) -- */
  "sbHost": "127.0.0.1",
  "sbPort": 8080,
  "sbEndpoint": "/",
  "sbPassword": "",              // only if you ticked Authentication

  /* ---- chat announcement ------------------------------------------------- */
  "announce": true,              // post when a poll opens
  "announceEnd": true,           // post the result when it closes
  "announceAction": "Poll Announce",   // the Streamer.bot action to run
  "announceArg": "announceMessage",    // use %announceMessage% in the sub-action

  /* ---- look -------------------------------------------------------------- */
  "skin": "glass",
  "palette": "pal1",             // Twitch Purple
  "font": "Inter",

  /* ---- where it sits on a 1920x1080 canvas ------------------------------- */
  "position": "topright",        // topleft/topcenter/topright/midleft/center/
                                 // midright/bottomleft/bottomcenter/bottomright
  "offsetX": 32,
  "offsetY": 32,
  "width": 420,
  "scale": 1,

  /* ---- effects ----------------------------------------------------------- */
  "fxIn": "slideUp",
  "fxIdle": "idleNone",
  "fxBar": "barGradient",
  "fxLeader": "leadBold",
  "fxOut": "outFade",
  "fxParticle": "pNone",

  /* ---- behaviour --------------------------------------------------------- */
  "autoHide": true,
  "hideDelay": 8,                // seconds the result stays up
  "winnerBurst": true,
  "debug": false                 // true = show a connection badge while testing
};
