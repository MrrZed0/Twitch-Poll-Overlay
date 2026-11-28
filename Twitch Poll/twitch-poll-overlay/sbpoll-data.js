/* ============================================================================
   Streamer.bot Poll Overlay  —  DATA LIBRARY
   Fonts, palettes, skins, effects and style presets.
   Loaded by both poll-overlay.html and poll-customizer.html.

   NOTE ON COLORS: everything uses pre-computed CSS variables (--a-55, --t-12,
   --card-70, --mix-a22 ...) that the engine generates from the palette. No
   color-mix() / @property, so this works on older OBS browser-source builds.
   ========================================================================= */
(function (root) {
  'use strict';

  /* ---------------------------------------------------------------- FONTS
     Google Font families. The customizer also has a free-text box, so any
     Google family works even if it is not listed here.                   */
  var FONTS = {
    'Sans / UI': ['Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins', 'Nunito', 'Nunito Sans', 'Rubik', 'Work Sans', 'Fira Sans', 'PT Sans', 'Noto Sans', 'Mulish', 'Manrope', 'Barlow', 'Barlow Condensed', 'Karla', 'Cabin', 'Josefin Sans', 'Quicksand', 'Comfortaa', 'Dosis', 'Exo 2', 'Archivo', 'Archivo Narrow', 'Space Grotesk', 'Outfit', 'Sora', 'DM Sans', 'Plus Jakarta Sans', 'Lexend', 'Urbanist', 'Figtree', 'Red Hat Display', 'Red Hat Text', 'Asap', 'Catamaran', 'Heebo', 'Assistant', 'Varela Round', 'Signika', 'Signika Negative', 'Titillium Web', 'Ubuntu', 'Oxygen', 'Hind', 'Overpass', 'Jost', 'Syne', 'Chivo', 'Epilogue', 'Public Sans', 'Schibsted Grotesk', 'Instrument Sans', 'Bricolage Grotesque', 'Gabarito', 'Onest', 'Kanit', 'Saira', 'Saira Condensed', 'Rajdhani', 'Chakra Petch', 'Oswald', 'Raleway', 'Prompt', 'Sarabun', 'Mukta', 'Arimo', 'Maven Pro', 'Questrial', 'Sen', 'Commissioner', 'Albert Sans', 'Be Vietnam Pro', 'Anek Latin', 'Familjen Grotesk'],
    'Serif': ['Playfair Display', 'Playfair Display SC', 'Merriweather', 'Lora', 'PT Serif', 'Noto Serif', 'Crimson Text', 'Crimson Pro', 'Libre Baskerville', 'Cormorant Garamond', 'EB Garamond', 'Bitter', 'Arvo', 'Rokkitt', 'Zilla Slab', 'Roboto Slab', 'Josefin Slab', 'Abril Fatface', 'Bodoni Moda', 'DM Serif Display', 'DM Serif Text', 'Fraunces', 'Newsreader', 'Spectral', 'Source Serif 4', 'Literata', 'Vollkorn', 'Alegreya', 'Cardo', 'Domine', 'Faustina', 'Frank Ruhl Libre', 'Gelasio', 'Marcellus', 'Prata', 'Rufina', 'Sorts Mill Goudy', 'Yeseva One', 'Trirong', 'Cinzel', 'Cinzel Decorative', 'Petrona', 'Instrument Serif', 'Young Serif'],
    'Display / Bold': ['Anton', 'Bebas Neue', 'Archivo Black', 'Teko', 'Righteous', 'Russo One', 'Audiowide', 'Orbitron', 'Michroma', 'Black Ops One', 'Monoton', 'Bungee', 'Bungee Shade', 'Bungee Inline', 'Titan One', 'Passion One', 'Alfa Slab One', 'Ultra', 'Bevan', 'Chango', 'Shrikhand', 'Sigmar One', 'Bowlby One', 'Bowlby One SC', 'Lilita One', 'Patua One', 'Squada One', 'Staatliches', 'Viga', 'Zen Dots', 'Unbounded', 'Tourney', 'Climate Crisis', 'Six Caps', 'Oleo Script', 'Paytone One', 'Concert One', 'Fugaz One', 'Days One', 'Changa One', 'Carter One', 'Gravitas One', 'Krona One', 'Secular One', 'Syncopate', 'Unica One', 'Wallpoet', 'Quantico', 'Sarpanch', 'Nova Square', 'Tektur', 'Rampart One', 'Potta One', 'Reggae One', 'Train One', 'Moirai One', 'Stalinist One', 'Faster One', 'Trade Winds', 'Racing Sans One', 'Rye', 'Piedra', 'Plaster', 'Poiret One', 'Limelight', 'Baloo 2', 'Fredoka', 'Bangers', 'Luckiest Guy', 'Bubblegum Sans', 'Boogaloo', 'Sniglet', 'Modak', 'Spicy Rice', 'Knewave', 'Londrina Solid', 'Kavoon', 'Lemon', 'Nerko One', 'Mochiy Pop One', 'Honk', 'Sixtyfour', 'Workbench', 'Nabla', 'Rock 3D'],
    'Script / Hand': ['Lobster', 'Lobster Two', 'Pacifico', 'Satisfy', 'Dancing Script', 'Great Vibes', 'Sacramento', 'Allura', 'Parisienne', 'Kaushan Script', 'Yellowtail', 'Seaweed Script', 'Sofia', 'Permanent Marker', 'Rock Salt', 'Shadows Into Light', 'Indie Flower', 'Caveat', 'Caveat Brush', 'Patrick Hand', 'Architects Daughter', 'Gloria Hallelujah', 'Amatic SC', 'Grandstander', 'Gochi Hand', 'Just Another Hand', 'Marck Script', 'Pinyon Script', 'Tangerine', 'Yesteryear', 'Courgette', 'Damion', 'Fuzzy Bubbles'],
    'Pixel / Retro': ['Press Start 2P', 'VT323', 'Silkscreen', 'Pixelify Sans', 'DotGothic16', 'Jersey 10', 'Jersey 25', 'Micro 5', 'Doto', 'Bytesized', 'Handjet', 'Share Tech Mono', 'Major Mono Display', 'Nova Mono', 'Syne Mono', 'Xanh Mono', 'Special Elite'],
    'Mono / Code': ['JetBrains Mono', 'Fira Code', 'IBM Plex Mono', 'Source Code Pro', 'Roboto Mono', 'Space Mono', 'Inconsolata', 'Courier Prime', 'Anonymous Pro', 'Overpass Mono', 'Red Hat Mono', 'Ubuntu Mono', 'Cousine', 'Kode Mono', 'Martian Mono', 'Azeret Mono', 'Chivo Mono', 'Spline Sans Mono', 'B612 Mono', 'Geist Mono'],
    'Spooky / Themed': ['Creepster', 'Nosifer', 'Eater', 'Metal Mania', 'Pirata One', 'Uncial Antiqua', 'MedievalSharp', 'Jolly Lodger', 'Lacquer', 'Frijole', 'Freckle Face', 'Fascinate', 'Hanalei', 'Macondo', 'Mystery Quest', 'Ribeye', 'Shojumaru', 'Sirin Stencil', 'Smokum', 'Snowburst One', 'Vampiro One', 'Warnes', 'Yatra One', 'Rubik Glitch', 'Rubik Moonrocks', 'Rubik Puddles', 'Rubik Beastly', 'Rubik Vinyl', 'Rubik Burned', 'Rubik Spray Paint', 'Rubik Wet Paint', 'Rubik Gemstones', 'Rubik Iso', 'Rubik Microbe', 'Rubik Marker Hatch', 'Rubik Distressed', 'Rubik Storm', 'Rubik Maze', 'Rubik 80s Fade', 'Rubik Scribble', 'Rubik Broken Fax', 'Rubik Bubbles', 'Rubik Pixels', 'Rubik Dirt']
  };

  var FONTS_FLAT = [];
  Object.keys(FONTS).forEach(function (k) {
    FONTS[k].forEach(function (f) { if (FONTS_FLAT.indexOf(f) < 0) FONTS_FLAT.push(f); });
  });

  /* ------------------------------------------------------------- PALETTES
     [name, bg, card, accent, accent2, text, dim, track, fill1, fill2, win] */
  var P = [
    ['Midnight Neon', '#070b14', '#101a2e', '#00e5ff', '#ff2bd1', '#eaf2ff', '#8296b4', '#1b2742', '#00e5ff', '#6a5cff', '#39ff88'],
    ['Twitch Purple', '#0e0a16', '#1b1226', '#9146ff', '#e9d5ff', '#f3eaff', '#9d8bb8', '#2b1d3d', '#9146ff', '#c084fc', '#00f5a0'],
    ['Cyber Lime', '#060a06', '#0f1a0f', '#b6ff00', '#00ffc8', '#eaffd8', '#7f9a6c', '#1b2a16', '#b6ff00', '#39ff88', '#ffe600'],
    ['Hot Magenta', '#120513', '#1f0a22', '#ff2bd1', '#ffb3ec', '#ffeaf9', '#b07ca6', '#33103a', '#ff2bd1', '#ff7ae0', '#ffd400'],
    ['Deep Ocean', '#04101c', '#0a1e33', '#2ad1ff', '#7af5d0', '#e6f6ff', '#6f93ad', '#113b4a', '#2ad1ff', '#1a8cff', '#9dff6a'],
    ['Sunset Fade', '#1a0a12', '#2a1020', '#ff7a59', '#ffd166', '#fff2e8', '#b98d84', '#3d1a2c', '#ff7a59', '#ff3d81', '#ffd166'],
    ['Mint Fresh', '#07140f', '#0e2419', '#3ff0a8', '#b9ffe0', '#e9fff5', '#72a894', '#16362a', '#3ff0a8', '#19c8a0', '#fff07a'],
    ['Royal Gold', '#0e0b06', '#1b1509', '#ffc53d', '#fff0b3', '#fff8e6', '#b69c63', '#2d2410', '#ffc53d', '#ff8a3d', '#8affc1'],
    ['Blood Red', '#120505', '#200a0a', '#ff3b3b', '#ffb3b3', '#ffeaea', '#b07a7a', '#331010', '#ff3b3b', '#ff7a3b', '#ffd400'],
    ['Ice Blue', '#f2f7ff', '#ffffff', '#2563eb', '#60a5fa', '#0b1b33', '#64748b', '#e2ecff', '#2563eb', '#38bdf8', '#16a34a'],
    ['Paper White', '#fbfaf7', '#ffffff', '#111111', '#6b7280', '#121212', '#6b7280', '#ececec', '#111111', '#555555', '#0f9d58'],
    ['Soft Cream', '#faf4e8', '#fffdf7', '#c2410c', '#f59e0b', '#2b1a0d', '#8a7257', '#f0e4cd', '#c2410c', '#ea9a3d', '#15803d'],
    ['Terminal Green', '#000800', '#02140a', '#00ff66', '#7dffb0', '#c9ffdb', '#3f8a5b', '#06240f', '#00ff66', '#00c04a', '#eaff00'],
    ['Vaporwave', '#140a24', '#1e0f33', '#ff71ce', '#01cdfe', '#f7e8ff', '#a983c4', '#2c1549', '#ff71ce', '#01cdfe', '#05ffa1'],
    ['Synthwave', '#0d0221', '#190633', '#f72585', '#4cc9f0', '#f4ecff', '#9b7fc4', '#25094a', '#f72585', '#7209b7', '#4cc9f0'],
    ['Outrun', '#10041f', '#1c0733', '#ff006e', '#ffbe0b', '#ffeaf3', '#ad7f9c', '#2b0b4a', '#ff006e', '#8338ec', '#3a86ff'],
    ['Slate Pro', '#0f172a', '#1b2538', '#60a5fa', '#a78bfa', '#e8eefc', '#8296b4', '#27344a', '#60a5fa', '#818cf8', '#34d399'],
    ['Graphite', '#141414', '#1e1e1e', '#e5e5e5', '#a3a3a3', '#f5f5f5', '#8a8a8a', '#2c2c2c', '#e5e5e5', '#9a9a9a', '#facc15'],
    ['Pure Mono', '#000000', '#0a0a0a', '#ffffff', '#bdbdbd', '#ffffff', '#8a8a8a', '#1f1f1f', '#ffffff', '#8a8a8a', '#ffffff'],
    ['Blush Rose', '#1b0d12', '#2a1420', '#ff8fab', '#ffd1dc', '#fff0f4', '#b88b99', '#3b1c2b', '#ff8fab', '#ff5d8f', '#ffe066'],
    ['Lavender Haze', '#120f1f', '#1d1930', '#b39dff', '#e6dcff', '#f3efff', '#9387b8', '#2b2447', '#b39dff', '#8b76f0', '#7af5d0'],
    ['Emerald Night', '#04140e', '#082219', '#10b981', '#6ee7b7', '#e6fff5', '#6f9e8c', '#0f3327', '#10b981', '#059669', '#fbbf24'],
    ['Amber Glow', '#160d04', '#241607', '#f59e0b', '#fcd34d', '#fff6e6', '#b2906a', '#36220c', '#f59e0b', '#ea580c', '#84cc16'],
    ['Crimson Ink', '#0b0b0f', '#15151c', '#dc2626', '#f87171', '#f4f4f8', '#8a8a9a', '#22222c', '#dc2626', '#991b1b', '#fbbf24'],
    ['Teal Steel', '#07171a', '#0d262b', '#14b8a6', '#5eead4', '#e6fbff', '#6b9aa3', '#113b42', '#14b8a6', '#0ea5e9', '#fde047'],
    ['Indigo Deep', '#080b1f', '#111736', '#6366f1', '#a5b4fc', '#eaecff', '#8188bb', '#1d2450', '#6366f1', '#4338ca', '#22d3ee'],
    ['Peach Soda', '#fff5f0', '#ffffff', '#f97316', '#fdba74', '#2a1a12', '#8b7a70', '#ffe6d8', '#f97316', '#fb923c', '#0ea5e9'],
    ['Sakura', '#fff5f8', '#ffffff', '#ec4899', '#f9a8d4', '#2b1220', '#8d7580', '#ffe1ee', '#ec4899', '#f472b6', '#14b8a6'],
    ['Forest', '#0a1410', '#10231a', '#4ade80', '#bbf7d0', '#eafff2', '#75a089', '#1a3627', '#4ade80', '#16a34a', '#fde047'],
    ['Coffee', '#12100e', '#1e1a16', '#d4a373', '#faedcd', '#f6efe6', '#a08d78', '#2d2720', '#d4a373', '#a47148', '#8ab17d'],
    ['Steel Blue', '#0a1118', '#121c26', '#7dd3fc', '#bae6fd', '#e9f4ff', '#7a93a8', '#1d2b38', '#7dd3fc', '#0284c7', '#a3e635'],
    ['Toxic', '#0a0f04', '#141f07', '#a3e635', '#d9f99d', '#f1ffdb', '#8aa366', '#20300e', '#a3e635', '#65a30d', '#f43f5e'],
    ['Bubblegum', '#1a0f1c', '#271630', '#f0abfc', '#fbcfe8', '#fdf0ff', '#ad8bb5', '#3a2047', '#f0abfc', '#e879f9', '#5eead4'],
    ['Nord', '#2e3440', '#3b4252', '#88c0d0', '#81a1c1', '#eceff4', '#9aa6b8', '#434c5e', '#88c0d0', '#5e81ac', '#a3be8c'],
    ['Dracula', '#282a36', '#343746', '#bd93f9', '#ff79c6', '#f8f8f2', '#9ea3bd', '#44475a', '#bd93f9', '#8be9fd', '#50fa7b'],
    ['Gruvbox', '#1d2021', '#282828', '#fabd2f', '#fe8019', '#ebdbb2', '#a89984', '#3c3836', '#fabd2f', '#d79921', '#b8bb26'],
    ['Solar Dark', '#002b36', '#073642', '#2aa198', '#b58900', '#eee8d5', '#93a1a1', '#0a4a58', '#2aa198', '#268bd2', '#859900'],
    ['Monokai', '#1e1f1c', '#272822', '#a6e22e', '#fd971f', '#f8f8f2', '#a59f85', '#3e3d32', '#a6e22e', '#66d9ef', '#f92672'],
    ['Catppuccin', '#1e1e2e', '#262637', '#cba6f7', '#89b4fa', '#cdd6f4', '#9399b2', '#313244', '#cba6f7', '#f5c2e7', '#a6e3a1'],
    ['Tokyo Night', '#1a1b26', '#24283b', '#7aa2f7', '#bb9af7', '#c0caf5', '#8189ad', '#2f344d', '#7aa2f7', '#7dcfff', '#9ece6a'],
    ['Rose Pine', '#191724', '#1f1d2e', '#ebbcba', '#c4a7e7', '#e0def4', '#908caa', '#2a273f', '#ebbcba', '#9ccfd8', '#31748f'],
    ['Cotton Candy', '#f6f2ff', '#ffffff', '#a855f7', '#f0abfc', '#241038', '#7c7191', '#efe4ff', '#a855f7', '#ec4899', '#06b6d4'],
    ['Arctic', '#eef5fb', '#ffffff', '#0ea5e9', '#7dd3fc', '#0b2233', '#5f7d91', '#dceaf5', '#0ea5e9', '#2563eb', '#059669'],
    ['Sand Dune', '#f7f1e6', '#fffbf2', '#b45309', '#f59e0b', '#2e2112', '#8a7a62', '#efe2cc', '#b45309', '#d97706', '#0f766e'],
    ['Charcoal Lime', '#111312', '#1a1e1c', '#d9f99d', '#84cc16', '#eef4ea', '#8b968a', '#272d29', '#d9f99d', '#65a30d', '#f97316'],
    ['Rust', '#140b08', '#211110', '#f97362', '#ffc9a3', '#ffeee8', '#ad8277', '#33191a', '#f97362', '#c2410c', '#fcd34d'],
    ['Plasma', '#0a0618', '#140a28', '#8b5cf6', '#ec4899', '#f3eaff', '#9183bb', '#20103d', '#8b5cf6', '#ec4899', '#22d3ee'],
    ['Aqua Pop', '#041418', '#07242b', '#22d3ee', '#a5f3fc', '#e6feff', '#6fa1ab', '#0d3a44', '#22d3ee', '#0891b2', '#fbbf24'],
    ['Wine', '#140710', '#220d1b', '#be185d', '#f9a8d4', '#ffeaf4', '#a8788e', '#34132a', '#be185d', '#9d174d', '#fcd34d'],
    ['Olive', '#11130c', '#1c2014', '#bef264', '#eab308', '#f2f7e6', '#8e9579', '#2a301d', '#bef264', '#a3a300', '#fb7185'],
    ['Sky High', '#f0f8ff', '#ffffff', '#1d4ed8', '#93c5fd', '#0a1a33', '#5b7694', '#dbeafe', '#1d4ed8', '#0ea5e9', '#f59e0b'],
    ['Neo Tokyo', '#0b0410', '#15071d', '#ff1f6b', '#00f0ff', '#ffeef5', '#ab7f93', '#260c33', '#ff1f6b', '#8b00ff', '#00f0ff'],
    ['Hologram', '#060d12', '#0b1620', '#7df9ff', '#c77dff', '#eafaff', '#6f8f9e', '#13262f', '#7df9ff', '#c77dff', '#aaff00'],
    ['Lava', '#120604', '#1f0b06', '#ff5722', '#ffab40', '#ffeee6', '#ab7a67', '#331309', '#ff5722', '#f44336', '#ffd740'],
    ['Glacier', '#071117', '#0d1f29', '#a5f3fc', '#e0f2fe', '#eafbff', '#6f93a0', '#143040', '#a5f3fc', '#38bdf8', '#bef264'],
    ['Grape Soda', '#0f0618', '#1a0a28', '#c026d3', '#f0abfc', '#faeaff', '#a07cae', '#2a1140', '#c026d3', '#7e22ce', '#4ade80'],
    ['Military', '#0e1109', '#181d0f', '#8a9a5b', '#c9d48a', '#eff2e2', '#8b926f', '#262d17', '#8a9a5b', '#5f6b36', '#e0a500'],
    ['Candy Shop', '#1b0a16', '#2b1024', '#ff4d94', '#ffd166', '#fff0f7', '#b0809b', '#3d1733', '#ff4d94', '#8ac6ff', '#9dff6a'],
    ['Deep Space', '#01030a', '#070d1c', '#4f8cff', '#b06bff', '#e6ecff', '#6d7c9c', '#101a33', '#4f8cff', '#2b3fff', '#00e0b0'],
    ['Copper', '#140e09', '#211710', '#e08f52', '#f5c89a', '#fff2e6', '#a68a71', '#33231a', '#e08f52', '#a65d2e', '#7fd1b9'],
    ['Pastel Dream', '#f7f7fb', '#ffffff', '#8b9dff', '#ffb7d5', '#1f2440', '#79809e', '#e9ebfa', '#8b9dff', '#9ef0d8', '#ffcf71'],
    ['Ink Blue', '#f4f6fa', '#ffffff', '#1e3a8a', '#3b82f6', '#0d1b33', '#5a6b87', '#e3e9f5', '#1e3a8a', '#2563eb', '#be123c'],
    ['Highlighter', '#0c0c0c', '#161616', '#ffff00', '#00ffff', '#ffffff', '#8f8f8f', '#242424', '#ffff00', '#ff00ff', '#00ff00'],
    ['Soft Night', '#14161c', '#1d2128', '#cbd5e1', '#94a3b8', '#eef2f7', '#8b97a8', '#2a2f3a', '#cbd5e1', '#64748b', '#4ade80']
  ];
  var PALETTES = P.map(function (a, i) {
    return {
      id: 'pal' + i, name: a[0],
      c: { bg: a[1], card: a[2], accent: a[3], accent2: a[4], text: a[5], dim: a[6], track: a[7], fill1: a[8], fill2: a[9], win: a[10] }
    };
  });

  /* ---------------------------------------------------------------- SKINS */
  var SKINS = [
    { id: 'glass', name: 'Glass', css: '.sbp-card{background:var(--card-70);-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);border:1px solid var(--t-16);box-shadow:0 18px 50px rgba(0,0,0,.45)}' },
    { id: 'solid', name: 'Solid', css: '.sbp-card{background:var(--c-card);border:1px solid var(--t-10);box-shadow:0 14px 34px rgba(0,0,0,.4)}' },
    { id: 'flat', name: 'Flat', css: '.sbp-card{background:var(--c-card);border:0;box-shadow:none}' },
    { id: 'outline', name: 'Outline', css: '.sbp-card{background:transparent;border:2px solid var(--c-accent);box-shadow:none}.sbp-bar{background:var(--a-14)}' },
    { id: 'neon', name: 'Neon Tube', css: '.sbp-card{background:var(--card-85);border:2px solid var(--c-accent);box-shadow:0 0 0 1px var(--a-50),0 0 18px var(--a-55),inset 0 0 22px var(--a-18)}.sbp-title{text-shadow:0 0 10px var(--a-70)}.sbp-fill{box-shadow:0 0 12px var(--f1-75)}' },
    { id: 'brutal', name: 'Brutalist', css: '.sbp-card{background:var(--c-card);border:3px solid var(--c-text);border-radius:0!important;box-shadow:8px 8px 0 var(--c-accent)}.sbp-bar,.sbp-fill{border-radius:0!important}.sbp-opt{border:2px solid var(--c-text);padding:8px}' },
    { id: 'card-stack', name: 'Card Stack', css: '.sbp-card{background:transparent;border:0;box-shadow:none;padding:0!important}.sbp-header{background:var(--c-card);padding:10px 14px;border-radius:var(--radius);margin-bottom:var(--gap);box-shadow:0 8px 22px rgba(0,0,0,.35)}.sbp-opt{background:var(--c-card);padding:10px 12px;border-radius:var(--radius);box-shadow:0 8px 20px rgba(0,0,0,.3)}' },
    { id: 'terminal', name: 'Terminal', css: '.sbp-card{background:var(--bg-92);border:1px solid var(--c-accent);border-radius:4px!important;box-shadow:inset 0 0 40px var(--a-10)}.sbp-title::before{content:"> "}.sbp-label::before{content:"[";opacity:.6}.sbp-label::after{content:"]";opacity:.6}.sbp-bar,.sbp-fill{border-radius:0!important}.sbp-card *{letter-spacing:.02em}' },
    { id: 'ticket', name: 'Ticket', css: '.sbp-card{background:var(--c-card);border:2px dashed var(--t-35)}.sbp-card::before,.sbp-card::after{content:"";position:absolute;top:50%;width:18px;height:18px;border-radius:50%;background:var(--c-bg);transform:translateY(-50%);z-index:4}.sbp-card::before{left:-10px}.sbp-card::after{right:-10px}' },
    { id: 'ribbon', name: 'Ribbon Header', css: '.sbp-card{background:var(--c-card);border:0;box-shadow:0 14px 34px rgba(0,0,0,.4)}.sbp-header{background:linear-gradient(90deg,var(--c-accent),var(--c-accent2));margin:calc(var(--pad)*-1) calc(var(--pad)*-1) var(--gap);padding:10px var(--pad);border-radius:var(--radius) var(--radius) 0 0}.sbp-title,.sbp-timer{color:var(--c-bg)}' },
    { id: 'sidebar', name: 'Side Accent', css: '.sbp-card{background:var(--c-card);border-left:6px solid var(--c-accent);box-shadow:0 14px 34px rgba(0,0,0,.4)}' },
    { id: 'underline', name: 'Underline', css: '.sbp-card{background:var(--card-60);border:0;border-bottom:3px solid var(--c-accent);box-shadow:none}.sbp-opt{border-bottom:1px solid var(--t-12);padding-bottom:6px}' },
    { id: 'pill', name: 'Pill Bars', css: '.sbp-card{background:var(--c-card);border:1px solid var(--t-10)}.sbp-bar{border-radius:999px!important;height:calc(var(--barh) + 6px)}.sbp-fill{border-radius:999px!important}.sbp-opt-top{padding:0 6px}' },
    { id: 'inset', name: 'Inset Bars', css: '.sbp-card{background:var(--c-card)}.sbp-bar{background:var(--track-dark);box-shadow:inset 0 2px 6px rgba(0,0,0,.6)}' },
    { id: 'thin', name: 'Hairline', css: '.sbp-card{background:transparent;border:1px solid var(--t-22);box-shadow:none}.sbp-bar{height:4px}' },
    { id: 'overlay-bar', name: 'Text On Bar', css: '.sbp-card{background:var(--c-card)}.sbp-opt{position:relative}.sbp-bar{height:calc(var(--barh) + 18px)}.sbp-opt-top{position:absolute;inset:0;z-index:3;display:flex;align-items:center;padding:0 10px;pointer-events:none;margin:0}.sbp-opt-top *{text-shadow:0 1px 3px rgba(0,0,0,.75)}' },
    { id: 'gradient-card', name: 'Gradient Card', css: '.sbp-card{background:linear-gradient(145deg,var(--mix-a26),var(--c-card) 55%,var(--mix-a2-26));border:1px solid var(--t-14)}' },
    { id: 'frosted-dark', name: 'Frosted Dark', css: '.sbp-card{background:rgba(8,10,16,.62);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.14);box-shadow:0 20px 60px rgba(0,0,0,.55)}' },
    { id: 'frosted-light', name: 'Frosted Light', css: '.sbp-card{background:rgba(255,255,255,.62);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.7);box-shadow:0 20px 60px rgba(0,0,0,.18)}' },
    { id: 'double-border', name: 'Double Border', css: '.sbp-card{background:var(--c-card);border:1px solid var(--c-accent);outline:1px solid var(--a-45);outline-offset:5px}' },
    { id: 'corner-cut', name: 'Corner Cut', css: '.sbp-card{background:var(--c-card);border:1px solid var(--c-accent);-webkit-clip-path:polygon(16px 0,100% 0,100% calc(100% - 16px),calc(100% - 16px) 100%,0 100%,0 16px);clip-path:polygon(16px 0,100% 0,100% calc(100% - 16px),calc(100% - 16px) 100%,0 100%,0 16px);border-radius:0!important}' },
    { id: 'hud', name: 'HUD Frame', css: '.sbp-card{background:var(--card-75);border:1px solid var(--a-60);border-radius:2px!important}.sbp-card::before,.sbp-card::after{content:"";position:absolute;width:16px;height:16px;border:2px solid var(--c-accent);z-index:4}.sbp-card::before{top:-2px;left:-2px;border-right:0;border-bottom:0}.sbp-card::after{bottom:-2px;right:-2px;border-left:0;border-top:0}' },
    { id: 'comic', name: 'Comic', css: '.sbp-card{background:var(--c-card);border:4px solid #000;box-shadow:6px 6px 0 #000}.sbp-bar{border:2px solid #000}.sbp-title{-webkit-text-stroke:1px #000}' },
    { id: 'paper', name: 'Paper Note', css: '.sbp-card{background:var(--c-card);border:0;box-shadow:0 2px 0 var(--t-10),0 14px 30px rgba(0,0,0,.25);transform:rotate(-.6deg)}.sbp-opt{border-bottom:1px dashed var(--t-22);padding-bottom:6px}' },
    { id: 'chat-bubble', name: 'Chat Bubble', css: '.sbp-card{background:var(--c-card);border-radius:18px!important;box-shadow:0 12px 30px rgba(0,0,0,.35)}.sbp-card::after{content:"";position:absolute;left:24px;bottom:-12px;border:12px solid transparent;border-top-color:var(--c-card);border-bottom:0;z-index:4}' },
    { id: 'scoreboard', name: 'Scoreboard', css: '.sbp-card{background:linear-gradient(180deg,var(--mix-t08),var(--c-card));border:2px solid var(--t-30);border-radius:6px!important}.sbp-votes{font-variant-numeric:tabular-nums;background:rgba(0,0,0,.45);padding:1px 6px;border-radius:4px}' },
    { id: 'arcade', name: 'Arcade', css: '.sbp-card{background:var(--c-bg);border:4px solid var(--c-accent);border-radius:0!important;box-shadow:0 0 0 4px var(--c-bg),0 0 0 8px var(--c-accent2)}.sbp-bar,.sbp-fill{border-radius:0!important}.sbp-card *{text-transform:uppercase}' },
    { id: 'segmented', name: 'Segmented', css: '.sbp-card{background:var(--c-card)}.sbp-fill{background-image:repeating-linear-gradient(90deg,var(--c-fill1) 0 10px,transparent 10px 14px)!important;background-color:transparent!important}' },
    { id: 'minimal-left', name: 'Minimal Left', css: '.sbp-card{background:transparent;border:0;box-shadow:none;padding:0!important}.sbp-title{font-size:calc(var(--titlefs)*.9)}.sbp-opt{padding-left:10px;border-left:3px solid var(--c-accent)}.sbp-bar{height:3px}.sbp-card *{text-shadow:0 1px 4px rgba(0,0,0,.8)}' },
    { id: 'wide-banner', name: 'Wide Banner', css: '.sbp-card{background:linear-gradient(90deg,var(--card-95),var(--card-55));border:0;border-top:2px solid var(--c-accent);border-bottom:2px solid var(--c-accent);border-radius:0!important}' },
    { id: 'glow-soft', name: 'Soft Glow', css: '.sbp-card{background:var(--card-88);border:1px solid var(--a-35);box-shadow:0 0 60px var(--a-22),0 16px 40px rgba(0,0,0,.4)}' },
    { id: 'embossed', name: 'Embossed', css: '.sbp-card{background:var(--c-card);border-top:1px solid rgba(255,255,255,.22);border-bottom:1px solid rgba(0,0,0,.5);box-shadow:0 14px 34px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.12)}' },
    { id: 'metal', name: 'Brushed Metal', css: '.sbp-card{background:linear-gradient(180deg,#3a3f46,#22262b 45%,#2d3238);border:1px solid #11141a;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 14px 34px rgba(0,0,0,.5)}.sbp-card::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px);pointer-events:none;border-radius:inherit;z-index:4}' },
    { id: 'blueprint', name: 'Blueprint', css: '.sbp-card{background:#0d2238;border:1px solid #4a9fd8;border-radius:2px!important;background-image:linear-gradient(rgba(74,159,216,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(74,159,216,.14) 1px,transparent 1px);background-size:18px 18px}' },
    { id: 'sticker', name: 'Sticker', css: '.sbp-card{background:var(--c-card);border:4px solid #fff;border-radius:16px!important;box-shadow:0 10px 26px rgba(0,0,0,.4)}' },
    { id: 'tilted', name: 'Tilted', css: '.sbp-card{background:var(--c-card);transform:rotate(-1.4deg);box-shadow:0 16px 36px rgba(0,0,0,.45)}.sbp-opt:nth-child(even){transform:rotate(.5deg)}' },
    {
      id: 'columns', name: 'Column Bars', css:
        '.sbp-options{flex-direction:row!important;align-items:stretch;min-height:170px}' +
        '.sbp-opt{flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;text-align:center}' +
        '.sbp-opt-top{order:2;flex-direction:column;align-items:center;gap:1px;margin:7px 0 0;min-width:0}' +
        '.sbp-key{font-size:.85em}' +
        '.sbp-label{flex:0 0 auto;width:100%;white-space:normal;overflow:visible;text-overflow:clip;' +
        'overflow-wrap:break-word;font-size:calc(var(--optfs)*.8);line-height:1.15}' +
        '.sbp-stats{flex-direction:column;align-items:center;gap:0;min-width:0}' +
        '.sbp-pct{min-width:0}.sbp-votes{font-size:.76em}' +
        '.sbp-bar{order:1;width:100%;flex:1 1 auto;min-height:60px}' +
        /* grow upward from the bottom, not down from the top */
        '.sbp-fill{width:100%!important;top:auto;bottom:0;height:var(--pct)}'
    },
    { id: 'donut-less', name: 'No Bars', css: '.sbp-bar{display:none}.sbp-opt{background:var(--t-07);padding:7px 10px;border-radius:var(--radius)}.sbp-opt.leader{background:var(--a-22)}' },
    { id: 'grid2', name: 'Two Column Grid', css: '.sbp-options{display:grid!important;grid-template-columns:1fr 1fr}' },
    { id: 'lcd', name: 'LCD', css: '.sbp-card{background:#132b16;border:3px solid #0a1a0c;border-radius:4px!important;box-shadow:inset 0 0 30px rgba(0,0,0,.6)}.sbp-card *{color:#b8ff9a!important;text-shadow:0 0 6px rgba(140,255,120,.5)}.sbp-bar{background:rgba(0,0,0,.35)}.sbp-fill{background:#8cff78!important}' }
  ];

  /* -------------------------------------------------------------- EFFECTS */
  function fx(id, name, cat, kf, o) {
    o = o || {};
    return { id: id, name: name, cat: cat, kf: kf, dur: o.dur, ease: o.ease, extra: o.extra };
  }

  var EFFECTS = [
    /* ---------- ENTRANCE ---------- */
    fx('none', 'None', 'in', null),
    fx('fade', 'Fade In', 'in', { '0%': 'opacity:0', '100%': 'opacity:1' }),
    fx('slideLeft', 'Slide In Left', 'in', { '0%': 'opacity:0;transform:translateX(-70px)', '100%': 'opacity:1;transform:none' }),
    fx('slideRight', 'Slide In Right', 'in', { '0%': 'opacity:0;transform:translateX(70px)', '100%': 'opacity:1;transform:none' }),
    fx('slideUp', 'Slide In Up', 'in', { '0%': 'opacity:0;transform:translateY(60px)', '100%': 'opacity:1;transform:none' }),
    fx('slideDown', 'Slide In Down', 'in', { '0%': 'opacity:0;transform:translateY(-60px)', '100%': 'opacity:1;transform:none' }),
    fx('zoomIn', 'Zoom In', 'in', { '0%': 'opacity:0;transform:scale(.72)', '100%': 'opacity:1;transform:scale(1)' }),
    fx('zoomOut', 'Zoom Down', 'in', { '0%': 'opacity:0;transform:scale(1.28)', '100%': 'opacity:1;transform:scale(1)' }),
    fx('popIn', 'Pop In', 'in', { '0%': 'opacity:0;transform:scale(.4)', '62%': 'opacity:1;transform:scale(1.12)', '100%': 'transform:scale(1)' }, { ease: 'cubic-bezier(.34,1.56,.64,1)' }),
    fx('bounceIn', 'Bounce In', 'in', { '0%': 'opacity:0;transform:translateY(-120px)', '55%': 'opacity:1;transform:translateY(0)', '70%': 'transform:translateY(-18px)', '85%': 'transform:translateY(0)', '92%': 'transform:translateY(-6px)', '100%': 'transform:translateY(0)' }, { dur: 900 }),
    fx('elasticIn', 'Elastic In', 'in', { '0%': 'opacity:0;transform:scale(.3)', '40%': 'opacity:1;transform:scale(1.18)', '60%': 'transform:scale(.94)', '80%': 'transform:scale(1.05)', '100%': 'transform:scale(1)' }, { dur: 900 }),
    fx('flipX', 'Flip X', 'in', { '0%': 'opacity:0;transform:perspective(900px) rotateX(-90deg)', '100%': 'opacity:1;transform:perspective(900px) rotateX(0)' }),
    fx('flipY', 'Flip Y', 'in', { '0%': 'opacity:0;transform:perspective(900px) rotateY(90deg)', '100%': 'opacity:1;transform:perspective(900px) rotateY(0)' }),
    fx('rotateIn', 'Rotate In', 'in', { '0%': 'opacity:0;transform:rotate(-14deg) scale(.8)', '100%': 'opacity:1;transform:none' }),
    fx('spiralIn', 'Spiral In', 'in', { '0%': 'opacity:0;transform:rotate(-200deg) scale(.2)', '100%': 'opacity:1;transform:none' }, { dur: 760 }),
    fx('swingIn', 'Swing In', 'in', { '0%': 'opacity:0;transform:rotate(10deg) translateY(-40px)', '60%': 'opacity:1;transform:rotate(-4deg)', '80%': 'transform:rotate(2deg)', '100%': 'transform:none' }, { dur: 800 }),
    fx('dropIn', 'Drop In', 'in', { '0%': 'opacity:0;transform:translateY(-200px) scale(1.1)', '100%': 'opacity:1;transform:none' }, { ease: 'cubic-bezier(.6,-.28,.74,.05)' }),
    fx('blurIn', 'Blur In', 'in', { '0%': 'opacity:0;filter:blur(14px)', '100%': 'opacity:1;filter:blur(0)' }),
    fx('skewIn', 'Skew In', 'in', { '0%': 'opacity:0;transform:skewX(22deg) translateX(-60px)', '100%': 'opacity:1;transform:none' }),
    fx('glitchIn', 'Glitch In', 'in', { '0%': 'opacity:0;transform:translate(-14px,4px);filter:hue-rotate(90deg)', '20%': 'opacity:1;transform:translate(10px,-6px)', '40%': 'transform:translate(-8px,2px);filter:hue-rotate(-60deg)', '60%': 'transform:translate(6px,4px)', '80%': 'transform:translate(-3px,-2px);filter:none', '100%': 'transform:none' }, { dur: 620, ease: 'steps(10,end)' }),
    fx('wipeLeft', 'Wipe Left', 'in', { '0%': '-webkit-clip-path:inset(0 100% 0 0);clip-path:inset(0 100% 0 0)', '100%': '-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)' }),
    fx('wipeRight', 'Wipe Right', 'in', { '0%': '-webkit-clip-path:inset(0 0 0 100%);clip-path:inset(0 0 0 100%)', '100%': '-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)' }),
    fx('wipeUp', 'Wipe Up', 'in', { '0%': '-webkit-clip-path:inset(100% 0 0 0);clip-path:inset(100% 0 0 0)', '100%': '-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)' }),
    fx('wipeDown', 'Wipe Down', 'in', { '0%': '-webkit-clip-path:inset(0 0 100% 0);clip-path:inset(0 0 100% 0)', '100%': '-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)' }),
    fx('irisIn', 'Iris In', 'in', { '0%': '-webkit-clip-path:circle(0% at 50% 50%);clip-path:circle(0% at 50% 50%)', '100%': '-webkit-clip-path:circle(140% at 50% 50%);clip-path:circle(140% at 50% 50%)' }, { dur: 700 }),
    fx('splitIn', 'Split Open', 'in', { '0%': '-webkit-clip-path:inset(50% 0 50% 0);clip-path:inset(50% 0 50% 0)', '100%': '-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)' }, { dur: 620 }),
    fx('shutterIn', 'Shutter', 'in', { '0%': 'opacity:0;transform:scaleY(.02)', '55%': 'opacity:1;transform:scaleY(1.06)', '100%': 'transform:scaleY(1)' }),
    fx('unrollIn', 'Unroll', 'in', { '0%': 'transform:scaleY(0)', '100%': 'transform:scaleY(1)' }, { dur: 620, extra: '.sbp-in-unrollIn .sbp-card{transform-origin:top}' }),
    fx('foldIn', 'Fold In', 'in', { '0%': 'opacity:0;transform:perspective(800px) rotateX(70deg) translateY(-30px)', '100%': 'opacity:1;transform:none' }),
    fx('neonFlickerIn', 'Neon Flicker On', 'in', { '0%': 'opacity:0', '10%': 'opacity:.8', '14%': 'opacity:.1', '22%': 'opacity:.9', '28%': 'opacity:.2', '36%': 'opacity:1', '44%': 'opacity:.4', '55%': 'opacity:1', '100%': 'opacity:1' }, { dur: 900, ease: 'steps(1,end)' }),
    fx('pixelIn', 'Pixelate In', 'in', { '0%': 'opacity:0;filter:blur(10px) contrast(2.4)', '60%': 'opacity:1;filter:blur(3px) contrast(1.4)', '100%': 'filter:none' }, { ease: 'steps(6,end)' }),
    fx('rubberIn', 'Rubber In', 'in', { '0%': 'opacity:0;transform:scale(1.3,.6)', '40%': 'opacity:1;transform:scale(.88,1.14)', '65%': 'transform:scale(1.06,.95)', '100%': 'transform:scale(1)' }, { dur: 820 }),
    fx('slamIn', 'Slam In', 'in', { '0%': 'opacity:0;transform:scale(2.2);filter:blur(8px)', '70%': 'opacity:1;transform:scale(.96);filter:none', '85%': 'transform:scale(1.03)', '100%': 'transform:scale(1)' }, { dur: 520 }),
    fx('arcIn', 'Arc In', 'in', { '0%': 'opacity:0;transform:translate(-80px,40px) rotate(-18deg)', '100%': 'opacity:1;transform:none' }),
    fx('typeIn', 'Typewriter Reveal', 'in', { '0%': '-webkit-clip-path:inset(0 100% 0 0);clip-path:inset(0 100% 0 0)', '100%': '-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)' }, { dur: 900, ease: 'steps(24,end)' }),

    /* ---------- IDLE / AMBIENT ---------- */
    fx('idleNone', 'None', 'idle', null),
    fx('pulse', 'Pulse', 'idle', { '0%,100%': 'transform:scale(1)', '50%': 'transform:scale(1.015)' }, { dur: 2600 }),
    fx('breathe', 'Breathe', 'idle', { '0%,100%': 'opacity:1', '50%': 'opacity:.88' }, { dur: 3400 }),
    fx('float', 'Float', 'idle', { '0%,100%': 'transform:translateY(0)', '50%': 'transform:translateY(-7px)' }, { dur: 3800 }),
    fx('sway', 'Sway', 'idle', { '0%,100%': 'transform:rotate(-.7deg)', '50%': 'transform:rotate(.7deg)' }, { dur: 4600 }),
    fx('bob', 'Bob', 'idle', { '0%,100%': 'transform:translateY(0) rotate(0)', '35%': 'transform:translateY(-4px) rotate(.4deg)', '70%': 'transform:translateY(3px) rotate(-.4deg)' }, { dur: 3200 }),
    fx('glowPulse', 'Glow Pulse', 'idle', { '0%,100%': 'box-shadow:0 0 18px var(--a-26),0 14px 34px rgba(0,0,0,.4)', '50%': 'box-shadow:0 0 46px var(--a-60),0 14px 34px rgba(0,0,0,.4)' }, { dur: 2400 }),
    fx('hueShift', 'Hue Shift', 'idle', { '0%,100%': 'filter:hue-rotate(0)', '50%': 'filter:hue-rotate(40deg)' }, { dur: 7000 }),
    fx('hueCycle', 'Rainbow Cycle', 'idle', { '0%': 'filter:hue-rotate(0)', '100%': 'filter:hue-rotate(360deg)' }, { dur: 9000, ease: 'linear' }),
    fx('borderChase', 'Chasing Border', 'idle', null, {
      extra: '.sbp-fx-under{position:absolute;inset:-2px;border-radius:inherit;overflow:hidden}.sbp-fx-under::before{content:"";position:absolute;left:50%;top:50%;width:280%;height:280%;margin:-140% 0 0 -140%;background:conic-gradient(transparent 0 68%,var(--c-accent) 86%,var(--c-accent2) 100%);animation:sbp-spin 3s linear infinite}.sbp-fx-under::after{content:"";position:absolute;inset:2px;border-radius:inherit;background:var(--c-card)}'
    }),
    fx('rainbowBorder', 'Rainbow Border', 'idle', null, {
      extra: '.sbp-fx-under{position:absolute;inset:-2px;border-radius:inherit;overflow:hidden}.sbp-fx-under::before{content:"";position:absolute;left:50%;top:50%;width:280%;height:280%;margin:-140% 0 0 -140%;background:conic-gradient(#ff004d,#ffbe0b,#39ff88,#00e5ff,#8338ec,#ff004d);animation:sbp-spin 4s linear infinite}.sbp-fx-under::after{content:"";position:absolute;inset:2px;border-radius:inherit;background:var(--c-card)}'
    }),
    fx('shimmerSweep', 'Shimmer Sweep', 'idle', null, {
      extra: '.sbp-fx-over{overflow:hidden}.sbp-fx-over::before{content:"";position:absolute;top:-50%;left:-60%;width:40%;height:200%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.26),transparent);transform:rotate(18deg);animation:sbp-sweep 3.4s linear infinite}'
    }),
    fx('scanlines', 'Scanlines', 'idle', null, {
      extra: '.sbp-fx-over{background:repeating-linear-gradient(180deg,rgba(0,0,0,.22) 0 1px,transparent 1px 3px);animation:sbp-scan 8s linear infinite}'
    }),
    fx('crtFlicker', 'CRT Flicker', 'idle', { '0%,100%': 'opacity:1', '47%': 'opacity:.97', '48%': 'opacity:.88', '49%': 'opacity:1', '92%': 'opacity:.94' }, { dur: 2200, ease: 'steps(1,end)' }),
    fx('gradientShift', 'Gradient Drift', 'idle', null, {
      extra: '.sbp-card{background:linear-gradient(120deg,var(--mix-a26),var(--c-card) 40%,var(--mix-a2-26),var(--c-card) 85%)!important;background-size:300% 300%!important;animation:sbp-bgshift 12s ease infinite}'
    }),
    fx('aurora', 'Aurora', 'idle', null, {
      extra: '.sbp-fx-under{position:absolute;inset:-30%;filter:blur(34px);opacity:.5;background:radial-gradient(40% 50% at 20% 30%,var(--c-accent),transparent 70%),radial-gradient(40% 50% at 75% 60%,var(--c-accent2),transparent 70%);animation:sbp-aurora 10s ease-in-out infinite}'
    }),
    fx('plasmaBg', 'Plasma', 'idle', null, {
      extra: '.sbp-fx-under{opacity:.4;background:radial-gradient(circle at 20% 20%,var(--c-accent),transparent 45%),radial-gradient(circle at 80% 30%,var(--c-accent2),transparent 45%),radial-gradient(circle at 50% 80%,var(--c-fill2),transparent 45%);background-size:180% 180%;animation:sbp-bgshift 9s linear infinite}'
    }),
    fx('gridScroll', 'Scrolling Grid', 'idle', null, {
      extra: '.sbp-fx-under{opacity:.3;background-image:linear-gradient(var(--a-60) 1px,transparent 1px),linear-gradient(90deg,var(--a-60) 1px,transparent 1px);background-size:22px 22px;animation:sbp-grid 6s linear infinite}'
    }),
    fx('noiseGrain', 'Film Grain', 'idle', null, {
      extra: '.sbp-fx-over{opacity:.16;background-image:radial-gradient(#fff 1px,transparent 1px);background-size:3px 3px;animation:sbp-grain .6s steps(4,end) infinite}'
    }),
    fx('vignettePulse', 'Vignette Pulse', 'idle', null, {
      extra: '.sbp-fx-over{box-shadow:inset 0 0 50px rgba(0,0,0,.55);animation:sbp-vig 4s ease-in-out infinite}'
    }),
    fx('holographic', 'Holographic', 'idle', null, {
      extra: '.sbp-fx-over{opacity:.28;background:linear-gradient(115deg,#ff00cc,#3333ff,#00ffcc,#ffcc00,#ff00cc);background-size:300% 300%;animation:sbp-bgshift 7s linear infinite}'
    }),
    fx('marqueeShine', 'Marquee Lights', 'idle', null, {
      extra: '.sbp-fx-over{background:repeating-linear-gradient(90deg,var(--c-accent) 0 6px,transparent 6px 18px);background-size:18px 3px;background-repeat:repeat-x;background-position:0 100%;animation:sbp-marq 1.4s linear infinite;opacity:.85}'
    }),
    fx('dashSpin', 'Spinning Dashes', 'idle', null, {
      extra: '.sbp-fx-under{position:absolute;inset:-7px;border:2px dashed var(--a-70);border-radius:inherit;animation:sbp-spin 18s linear infinite}'
    }),
    fx('ripple', 'Ripple Rings', 'idle', null, {
      extra: '.sbp-fx-under::before,.sbp-fx-under::after{content:"";position:absolute;inset:0;border-radius:inherit;border:2px solid var(--a-55);animation:sbp-ripple 2.8s ease-out infinite}.sbp-fx-under::after{animation-delay:1.4s}'
    }),
    fx('tiltIdle', 'Slow Tilt', 'idle', { '0%,100%': 'transform:perspective(900px) rotateY(-3deg)', '50%': 'transform:perspective(900px) rotateY(3deg)' }, { dur: 6000 }),
    fx('jitter', 'Jitter', 'idle', { '0%,100%': 'transform:translate(0,0)', '25%': 'transform:translate(.6px,-.6px)', '50%': 'transform:translate(-.6px,.6px)', '75%': 'transform:translate(.6px,.6px)' }, { dur: 400, ease: 'steps(2,end)' }),
    fx('heartbeatIdle', 'Heartbeat', 'idle', { '0%,100%': 'transform:scale(1)', '12%': 'transform:scale(1.035)', '24%': 'transform:scale(1)', '36%': 'transform:scale(1.02)', '48%': 'transform:scale(1)' }, { dur: 2200 }),
    fx('wobble', 'Wobble', 'idle', { '0%,100%': 'transform:skewX(0)', '25%': 'transform:skewX(1.4deg)', '75%': 'transform:skewX(-1.4deg)' }, { dur: 5000 }),
    fx('titleGlow', 'Glowing Title', 'idle', null, {
      extra: '.sbp-title{animation:sbp-tglow 2.4s ease-in-out infinite}'
    }),

    /* ---------- BAR FILL ---------- */
    fx('barPlain', 'Plain', 'bar', null),
    fx('barGradient', 'Gradient', 'bar', null, { extra: '.sbp-fill{background:linear-gradient(90deg,var(--c-fill1),var(--c-fill2))!important}' }),
    fx('barGloss', 'Glossy', 'bar', null, { extra: '.sbp-fill{background-image:linear-gradient(180deg,rgba(255,255,255,.34),transparent 55%,rgba(0,0,0,.2))}' }),
    fx('barStripes', 'Stripes', 'bar', null, { extra: '.sbp-fill{background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.22) 0 8px,transparent 8px 16px)}' }),
    fx('barStripesAnim', 'Marching Stripes', 'bar', null, { extra: '.sbp-fill{background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.24) 0 10px,transparent 10px 20px);background-size:28px 28px;animation:sbp-stripes 1s linear infinite}' }),
    fx('barShimmer', 'Shimmer', 'bar', null, { extra: '.sbp-fill{overflow:hidden}.sbp-fill::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.4),transparent);transform:translateX(-100%);animation:sbp-shimmer 2.2s linear infinite}' }),
    fx('barGlowEdge', 'Glowing Edge', 'bar', null, { extra: '.sbp-fill{box-shadow:0 0 14px var(--f1-85);border-right:2px solid rgba(255,255,255,.7)}' }),
    fx('barNeon', 'Neon', 'bar', null, { extra: '.sbp-fill{background:var(--f1-35)!important;border:1px solid var(--c-fill1);box-shadow:inset 0 0 14px var(--f1-55),0 0 16px var(--f1-60)}' }),
    fx('barPulse', 'Pulsing', 'bar', null, { extra: '.sbp-fill{animation:sbp-barpulse 1.8s ease-in-out infinite}' }),
    fx('barSegments', 'Segmented', 'bar', null, { extra: '.sbp-fill{-webkit-mask:repeating-linear-gradient(90deg,#000 0 12px,transparent 12px 16px);mask:repeating-linear-gradient(90deg,#000 0 12px,transparent 12px 16px)}' }),
    fx('barBlocks', 'Blocks', 'bar', null, { extra: '.sbp-fill{-webkit-mask:repeating-linear-gradient(90deg,#000 0 6px,transparent 6px 9px);mask:repeating-linear-gradient(90deg,#000 0 6px,transparent 6px 9px)}' }),
    fx('barDotted', 'Dotted', 'bar', null, { extra: '.sbp-fill{-webkit-mask:radial-gradient(circle at 5px 50%,#000 3px,transparent 3.5px) 0 0/10px 100%;mask:radial-gradient(circle at 5px 50%,#000 3px,transparent 3.5px) 0 0/10px 100%}' }),
    fx('barChevron', 'Chevrons', 'bar', null, { extra: '.sbp-fill{background-image:repeating-linear-gradient(115deg,rgba(255,255,255,.26) 0 6px,transparent 6px 14px);background-size:30px 100%;animation:sbp-stripes 1.6s linear infinite}' }),
    fx('barWave', 'Wave', 'bar', null, { extra: '.sbp-fill{background-image:repeating-radial-gradient(circle at 0 50%,rgba(255,255,255,.2) 0 6px,transparent 6px 14px);background-size:26px 100%;animation:sbp-stripes 2s linear infinite}' }),
    fx('barLiquid', 'Liquid', 'bar', null, { extra: '.sbp-fill{overflow:hidden}.sbp-fill::before{content:"";position:absolute;inset:-6px -10px;background:radial-gradient(60% 120% at 10% 40%,rgba(255,255,255,.32),transparent 60%),radial-gradient(50% 120% at 70% 60%,rgba(255,255,255,.22),transparent 60%);animation:sbp-liquid 4s ease-in-out infinite}' }),
    fx('barFlame', 'Flame', 'bar', null, { extra: '.sbp-fill{background:linear-gradient(90deg,#ff3d00,#ff9100,#ffd600)!important;box-shadow:0 0 16px rgba(255,120,0,.65);animation:sbp-barpulse 1.1s ease-in-out infinite}' }),
    fx('barMetallic', 'Metallic', 'bar', null, { extra: '.sbp-fill{background-image:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.05) 45%,rgba(0,0,0,.3))}' }),
    fx('barHolo', 'Holo', 'bar', null, { extra: '.sbp-fill{background:linear-gradient(90deg,#ff00cc,#3333ff,#00ffcc,#ffcc00)!important;background-size:300% 100%!important;animation:sbp-bgshift 4s linear infinite}' }),
    fx('barCandy', 'Candy', 'bar', null, { extra: '.sbp-fill{background-image:repeating-linear-gradient(60deg,rgba(255,255,255,.45) 0 7px,transparent 7px 14px);background-size:30px 100%;animation:sbp-stripes .9s linear infinite;border-radius:999px}' }),
    fx('barCircuit', 'Circuit', 'bar', null, { extra: '.sbp-fill{background-image:repeating-linear-gradient(90deg,transparent 0 10px,rgba(255,255,255,.3) 10px 11px),repeating-linear-gradient(0deg,transparent 0 4px,rgba(255,255,255,.14) 4px 5px)}' }),
    fx('barSweep', 'Gradient Sweep', 'bar', null, { extra: '.sbp-fill{background:linear-gradient(90deg,var(--c-fill1),var(--c-fill2),var(--c-fill1))!important;background-size:200% 100%!important;animation:sbp-bgshift 3s linear infinite}' }),
    fx('barTicker', 'Ticker', 'bar', null, { extra: '.sbp-fill{background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.25) 0 2px,transparent 2px 8px);animation:sbp-stripes .7s linear infinite}' }),
    fx('barInnerGlow', 'Inner Glow', 'bar', null, { extra: '.sbp-fill{box-shadow:inset 0 0 12px rgba(255,255,255,.55)}' }),

    /* ---------- LEADER / WINNER ---------- */
    fx('leadNone', 'None', 'leader', null),
    fx('leadGlow', 'Glow', 'leader', null, { extra: '.sbp-opt.leader .sbp-fill{box-shadow:0 0 18px var(--c-win),0 0 36px var(--w-55)}.sbp-opt.leader .sbp-label{color:var(--c-win)}' }),
    fx('leadBold', 'Bold Text', 'leader', null, { extra: '.sbp-opt.leader .sbp-label{font-weight:900}.sbp-opt.leader .sbp-pct{color:var(--c-win)}' }),
    fx('leadScale', 'Scale Up', 'leader', null, { extra: '.sbp-opt.leader{transform:scale(1.035)}' }),
    fx('leadCrown', 'Crown', 'leader', null, { extra: '.sbp-opt.leader .sbp-key::after{content:"\\1F451";margin-left:4px;display:inline-block;animation:sbp-bounce 1.4s ease-in-out infinite}' }),
    fx('leadArrow', 'Arrow Marker', 'leader', null, { extra: '.sbp-opt.leader .sbp-label::before{content:"\\25B8 ";color:var(--c-win)}' }),
    fx('leadBorder', 'Border Flare', 'leader', null, { extra: '.sbp-opt.leader{outline:2px solid var(--c-win);outline-offset:3px;border-radius:var(--radius)}' }),
    fx('leadBg', 'Highlight Row', 'leader', null, { extra: '.sbp-opt.leader{background:var(--w-16);border-radius:var(--radius)}' }),
    fx('leadPulse', 'Pulse', 'leader', null, { extra: '.sbp-opt.leader{animation:sbp-leadpulse 1.6s ease-in-out infinite}' }),
    fx('leadShake', 'Shake On Change', 'leader', null, { extra: '.sbp-opt.lead-new{animation:sbp-shake .5s ease-in-out}' }),
    fx('leadSparkle', 'Sparkle', 'leader', null, { extra: '.sbp-opt.leader .sbp-pct::after{content:"\\2728";margin-left:5px;display:inline-block;animation:sbp-twinkle 1.2s ease-in-out infinite}' }),
    fx('leadFire', 'On Fire', 'leader', null, { extra: '.sbp-opt.leader .sbp-key::after{content:"\\1F525";margin-left:4px;display:inline-block;animation:sbp-bounce 1s ease-in-out infinite}.sbp-opt.leader .sbp-fill{filter:saturate(1.4) brightness(1.15)}' }),
    fx('leadLaser', 'Laser Sweep', 'leader', null, { extra: '.sbp-opt.leader .sbp-fill{overflow:hidden}.sbp-opt.leader .sbp-fill::after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(90deg,transparent,#fff,transparent);transform:translateX(-120%);animation:sbp-shimmer 1.4s linear infinite}' }),
    fx('leadRank', 'Rank Jump', 'leader', null, { extra: '.sbp-opt.lead-new{animation:sbp-rank .55s cubic-bezier(.34,1.56,.64,1)}' }),
    fx('leadTrophy', 'Trophy', 'leader', null, { extra: '.sbp-opt.leader .sbp-stats::after{content:"\\1F3C6";margin-left:6px}' }),
    fx('leadNumGrow', 'Vote Pop', 'leader', null, { extra: '.sbp-opt.leader .sbp-pct{color:var(--c-win);font-weight:900}' }),

    /* ---------- EXIT ---------- */
    fx('outNone', 'None', 'out', null),
    fx('outFade', 'Fade Out', 'out', { '0%': 'opacity:1', '100%': 'opacity:0' }),
    fx('outSlideLeft', 'Slide Out Left', 'out', { '0%': 'opacity:1;transform:none', '100%': 'opacity:0;transform:translateX(-80px)' }),
    fx('outSlideRight', 'Slide Out Right', 'out', { '0%': 'opacity:1;transform:none', '100%': 'opacity:0;transform:translateX(80px)' }),
    fx('outSlideUp', 'Slide Out Up', 'out', { '0%': 'opacity:1;transform:none', '100%': 'opacity:0;transform:translateY(-70px)' }),
    fx('outSlideDown', 'Slide Out Down', 'out', { '0%': 'opacity:1;transform:none', '100%': 'opacity:0;transform:translateY(70px)' }),
    fx('outZoomIn', 'Zoom Out Big', 'out', { '0%': 'opacity:1;transform:scale(1)', '100%': 'opacity:0;transform:scale(1.3)' }),
    fx('outZoomOut', 'Shrink Away', 'out', { '0%': 'opacity:1;transform:scale(1)', '100%': 'opacity:0;transform:scale(.6)' }),
    fx('outFlipX', 'Flip Away X', 'out', { '0%': 'opacity:1;transform:perspective(900px) rotateX(0)', '100%': 'opacity:0;transform:perspective(900px) rotateX(90deg)' }),
    fx('outFlipY', 'Flip Away Y', 'out', { '0%': 'opacity:1;transform:perspective(900px) rotateY(0)', '100%': 'opacity:0;transform:perspective(900px) rotateY(-90deg)' }),
    fx('outBlur', 'Blur Out', 'out', { '0%': 'opacity:1;filter:blur(0)', '100%': 'opacity:0;filter:blur(16px)' }),
    fx('outGlitch', 'Glitch Out', 'out', { '0%': 'opacity:1', '20%': 'transform:translate(8px,-4px);filter:hue-rotate(80deg)', '40%': 'transform:translate(-10px,3px)', '60%': 'transform:translate(6px,2px);opacity:.6', '100%': 'opacity:0;transform:translate(-20px,0)' }, { dur: 600, ease: 'steps(8,end)' }),
    fx('outWipeLeft', 'Wipe Out Left', 'out', { '0%': '-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)', '100%': '-webkit-clip-path:inset(0 0 0 100%);clip-path:inset(0 0 0 100%)' }),
    fx('outWipeRight', 'Wipe Out Right', 'out', { '0%': '-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)', '100%': '-webkit-clip-path:inset(0 100% 0 0);clip-path:inset(0 100% 0 0)' }),
    fx('outIris', 'Iris Close', 'out', { '0%': '-webkit-clip-path:circle(140% at 50% 50%);clip-path:circle(140% at 50% 50%)', '100%': '-webkit-clip-path:circle(0% at 50% 50%);clip-path:circle(0% at 50% 50%)' }),
    fx('outSplit', 'Split Close', 'out', { '0%': '-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)', '100%': '-webkit-clip-path:inset(50% 0 50% 0);clip-path:inset(50% 0 50% 0)' }),
    fx('outRoll', 'Roll Up', 'out', { '0%': 'transform:scaleY(1)', '100%': 'transform:scaleY(0)' }, { extra: '.sbp-out-outRoll .sbp-card{transform-origin:top}' }),
    fx('outSpin', 'Spin Away', 'out', { '0%': 'opacity:1;transform:none', '100%': 'opacity:0;transform:rotate(180deg) scale(.3)' }, { dur: 700 }),
    fx('outDrop', 'Drop Away', 'out', { '0%': 'opacity:1;transform:none', '30%': 'transform:translateY(-14px)', '100%': 'opacity:0;transform:translateY(240px) rotate(8deg)' }, { dur: 800 }),
    fx('outPixel', 'Pixelate Out', 'out', { '0%': 'opacity:1;filter:none', '100%': 'opacity:0;filter:blur(12px) contrast(2.6)' }, { ease: 'steps(6,end)' }),

    /* ---------- PARTICLES (canvas) ---------- */
    fx('pNone', 'None', 'particle', null),
    fx('pConfetti', 'Confetti', 'particle', null),
    fx('pSnow', 'Snow', 'particle', null),
    fx('pEmbers', 'Embers', 'particle', null),
    fx('pStars', 'Starfield', 'particle', null),
    fx('pBubbles', 'Bubbles', 'particle', null),
    fx('pMatrix', 'Matrix Rain', 'particle', null),
    fx('pSparks', 'Sparks', 'particle', null),
    fx('pOrbs', 'Floating Orbs', 'particle', null),
    fx('pRain', 'Rain', 'particle', null),
    fx('pPetals', 'Petals', 'particle', null),
    fx('pFireflies', 'Fireflies', 'particle', null),
    fx('pHearts', 'Hearts', 'particle', null),
    fx('pDust', 'Dust Motes', 'particle', null),
    fx('pBits', 'Falling Bits', 'particle', null)
  ];

  function byCat(c) { return EFFECTS.filter(function (e) { return e.cat === c; }); }

  /* -------------------------------------------------------------- PRESETS
     [name, skin, palette#, in, idle, bar, leader, out, particle, font]   */
  var PR = [
    ['Twitch Classic', 'solid', 1, 'slideUp', 'idleNone', 'barGradient', 'leadBold', 'outFade', 'pNone', 'Inter'],
    ['Twitch Neon', 'neon', 1, 'popIn', 'glowPulse', 'barNeon', 'leadGlow', 'outZoomOut', 'pNone', 'Rubik'],
    ['Midnight Glass', 'glass', 0, 'blurIn', 'float', 'barGradient', 'leadGlow', 'outBlur', 'pNone', 'Inter'],
    ['Cyber Terminal', 'terminal', 12, 'typeIn', 'scanlines', 'barSegments', 'leadArrow', 'outWipeLeft', 'pMatrix', 'Share Tech Mono'],
    ['Synthwave Sunset', 'gradient-card', 14, 'slideLeft', 'gradientShift', 'barSweep', 'leadGlow', 'outSlideRight', 'pStars', 'Orbitron'],
    ['Vaporwave Mall', 'outline', 13, 'zoomIn', 'hueShift', 'barHolo', 'leadSparkle', 'outFade', 'pNone', 'Monoton'],
    ['Outrun Highway', 'wide-banner', 15, 'wipeLeft', 'gridScroll', 'barFlame', 'leadFire', 'outWipeRight', 'pSparks', 'Audiowide'],
    ['Brutal Black', 'brutal', 18, 'slamIn', 'idleNone', 'barPlain', 'leadBorder', 'outSlideDown', 'pNone', 'Archivo Black'],
    ['Paper Note', 'paper', 10, 'swingIn', 'sway', 'barPlain', 'leadBg', 'outDrop', 'pNone', 'Caveat'],
    ['Clean Light', 'solid', 10, 'fade', 'idleNone', 'barGloss', 'leadBold', 'outFade', 'pNone', 'Inter'],
    ['Arctic Minimal', 'thin', 42, 'slideDown', 'idleNone', 'barPlain', 'leadScale', 'outSlideUp', 'pNone', 'Manrope'],
    ['Soft Pastel', 'frosted-light', 61, 'popIn', 'breathe', 'barGradient', 'leadBg', 'outZoomOut', 'pNone', 'Quicksand'],
    ['Sakura Drift', 'sticker', 27, 'bounceIn', 'float', 'barCandy', 'leadSparkle', 'outFade', 'pPetals', 'Mochiy Pop One'],
    ['Candy Pop', 'pill', 57, 'elasticIn', 'bob', 'barCandy', 'leadCrown', 'outZoomOut', 'pConfetti', 'Baloo 2'],
    ['Bubblegum Bounce', 'chat-bubble', 32, 'bounceIn', 'bob', 'barGloss', 'leadCrown', 'outDrop', 'pBubbles', 'Fredoka'],
    ['Arcade Cabinet', 'arcade', 12, 'pixelIn', 'crtFlicker', 'barBlocks', 'leadBold', 'outPixel', 'pBits', 'Press Start 2P'],
    ['Retro Console', 'lcd', 12, 'shutterIn', 'scanlines', 'barSegments', 'leadArrow', 'outRoll', 'pNone', 'VT323'],
    ['Pixel Party', 'brutal', 2, 'pixelIn', 'jitter', 'barDotted', 'leadFire', 'outPixel', 'pBits', 'Pixelify Sans'],
    ['Hacker Green', 'terminal', 12, 'glitchIn', 'noiseGrain', 'barTicker', 'leadArrow', 'outGlitch', 'pMatrix', 'JetBrains Mono'],
    ['Glitch Core', 'hud', 51, 'glitchIn', 'crtFlicker', 'barCircuit', 'leadLaser', 'outGlitch', 'pSparks', 'Rubik Glitch'],
    ['Hologram HUD', 'hud', 52, 'irisIn', 'holographic', 'barHolo', 'leadLaser', 'outIris', 'pDust', 'Michroma'],
    ['Sci-Fi Bridge', 'corner-cut', 52, 'splitIn', 'borderChase', 'barNeon', 'leadGlow', 'outSplit', 'pStars', 'Chakra Petch'],
    ['Deep Space', 'glass', 58, 'zoomOut', 'float', 'barSweep', 'leadSparkle', 'outZoomIn', 'pStars', 'Exo 2'],
    ['Nebula Drift', 'gradient-card', 46, 'blurIn', 'aurora', 'barSweep', 'leadGlow', 'outBlur', 'pOrbs', 'Sora'],
    ['Aurora Glass', 'frosted-dark', 20, 'fade', 'aurora', 'barGradient', 'leadGlow', 'outFade', 'pFireflies', 'Figtree'],
    ['Plasma Storm', 'glow-soft', 46, 'spiralIn', 'plasmaBg', 'barHolo', 'leadFire', 'outSpin', 'pSparks', 'Unbounded'],
    ['Lava Flow', 'solid', 53, 'slideUp', 'glowPulse', 'barFlame', 'leadFire', 'outSlideDown', 'pEmbers', 'Anton'],
    ['Ember Night', 'sidebar', 22, 'slideLeft', 'breathe', 'barFlame', 'leadFire', 'outSlideLeft', 'pEmbers', 'Oswald'],
    ['Winter Frost', 'frosted-light', 54, 'slideDown', 'shimmerSweep', 'barMetallic', 'leadGlow', 'outSlideUp', 'pSnow', 'Jost'],
    ['Glacier', 'glass', 54, 'wipeDown', 'shimmerSweep', 'barGloss', 'leadScale', 'outWipeLeft', 'pSnow', 'Outfit'],
    ['Royal Gold', 'double-border', 7, 'foldIn', 'shimmerSweep', 'barMetallic', 'leadTrophy', 'outFade', 'pDust', 'Cinzel'],
    ['Luxury Black', 'embossed', 17, 'fade', 'shimmerSweep', 'barMetallic', 'leadTrophy', 'outFade', 'pNone', 'Playfair Display'],
    ['Esports Scoreboard', 'scoreboard', 16, 'slideRight', 'idleNone', 'barStripesAnim', 'leadNumGrow', 'outSlideRight', 'pNone', 'Saira Condensed'],
    ['Tournament HUD', 'hud', 16, 'wipeRight', 'marqueeShine', 'barSweep', 'leadRank', 'outWipeRight', 'pNone', 'Rajdhani'],
    ['Sports Night', 'ribbon', 25, 'slideUp', 'idleNone', 'barGloss', 'leadNumGrow', 'outSlideDown', 'pNone', 'Teko'],
    ['Lower Third', 'wide-banner', 61, 'wipeLeft', 'idleNone', 'barPlain', 'leadBold', 'outWipeLeft', 'pNone', 'Barlow Condensed'],
    ['News Ticker', 'wide-banner', 23, 'slideLeft', 'marqueeShine', 'barTicker', 'leadBold', 'outSlideLeft', 'pNone', 'Archivo Narrow'],
    ['Comic Panel', 'comic', 9, 'slamIn', 'idleNone', 'barStripes', 'leadCrown', 'outZoomIn', 'pNone', 'Bangers'],
    ['Cartoon Fun', 'sticker', 5, 'rubberIn', 'bob', 'barCandy', 'leadCrown', 'outDrop', 'pConfetti', 'Luckiest Guy'],
    ['Sticker Slap', 'sticker', 62, 'slamIn', 'wobble', 'barGloss', 'leadBg', 'outSpin', 'pConfetti', 'Bubblegum Sans'],
    ['Spooky Night', 'tilted', 46, 'foldIn', 'vignettePulse', 'barNeon', 'leadFire', 'outFade', 'pDust', 'Creepster'],
    ['Haunted', 'outline', 8, 'neonFlickerIn', 'crtFlicker', 'barPulse', 'leadGlow', 'outGlitch', 'pDust', 'Nosifer'],
    ['Blood Moon', 'glow-soft', 8, 'irisIn', 'glowPulse', 'barFlame', 'leadFire', 'outIris', 'pEmbers', 'Metal Mania'],
    ['Medieval Scroll', 'ticket', 29, 'unrollIn', 'sway', 'barPlain', 'leadTrophy', 'outRoll', 'pNone', 'MedievalSharp'],
    ['Fantasy Quest', 'double-border', 7, 'swingIn', 'titleGlow', 'barMetallic', 'leadTrophy', 'outFade', 'pFireflies', 'Uncial Antiqua'],
    ['Steampunk', 'metal', 59, 'foldIn', 'idleNone', 'barCircuit', 'leadBorder', 'outFade', 'pDust', 'Cinzel Decorative'],
    ['Brushed Metal', 'metal', 17, 'slideUp', 'shimmerSweep', 'barMetallic', 'leadBorder', 'outSlideDown', 'pNone', 'Saira'],
    ['Blueprint', 'blueprint', 61, 'wipeDown', 'gridScroll', 'barSegments', 'leadArrow', 'outWipeRight', 'pNone', 'Space Mono'],
    ['Minimal Mono', 'minimal-left', 18, 'fade', 'idleNone', 'barPlain', 'leadBold', 'outFade', 'pNone', 'Space Grotesk'],
    ['Hairline', 'thin', 18, 'slideRight', 'idleNone', 'barPlain', 'leadScale', 'outSlideRight', 'pNone', 'Inter'],
    ['Ghost Overlay', 'minimal-left', 18, 'blurIn', 'breathe', 'barGlowEdge', 'leadGlow', 'outBlur', 'pNone', 'Manrope'],
    ['Bars On Text', 'overlay-bar', 0, 'wipeLeft', 'idleNone', 'barGradient', 'leadGlow', 'outWipeLeft', 'pNone', 'Rubik'],
    ['Column Charts', 'columns', 16, 'slideUp', 'idleNone', 'barGradient', 'leadNumGrow', 'outSlideDown', 'pNone', 'DM Sans'],
    ['Column Neon', 'columns', 0, 'popIn', 'glowPulse', 'barNeon', 'leadGlow', 'outZoomOut', 'pNone', 'Orbitron'],
    ['Card Stack', 'card-stack', 16, 'slideLeft', 'idleNone', 'barGradient', 'leadScale', 'outSlideRight', 'pNone', 'Plus Jakarta Sans'],
    ['Two Column Grid', 'grid2', 20, 'zoomIn', 'idleNone', 'barGradient', 'leadBg', 'outZoomOut', 'pNone', 'Urbanist'],
    ['List Only', 'donut-less', 33, 'slideUp', 'idleNone', 'barPlain', 'leadBg', 'outSlideDown', 'pNone', 'Lexend'],
    ['Chat Bubble', 'chat-bubble', 1, 'popIn', 'bob', 'barGradient', 'leadCrown', 'outZoomOut', 'pNone', 'Nunito'],
    ['Ticket Stub', 'ticket', 11, 'unrollIn', 'idleNone', 'barStripes', 'leadBg', 'outRoll', 'pNone', 'Staatliches'],
    ['Nord Calm', 'solid', 33, 'fade', 'idleNone', 'barGradient', 'leadBold', 'outFade', 'pNone', 'Inter'],
    ['Dracula Dev', 'solid', 34, 'slideRight', 'idleNone', 'barSweep', 'leadGlow', 'outSlideLeft', 'pNone', 'Fira Code'],
    ['Gruvbox Warm', 'flat', 35, 'slideUp', 'idleNone', 'barStripes', 'leadBold', 'outSlideDown', 'pNone', 'IBM Plex Mono'],
    ['Solarized', 'solid', 36, 'fade', 'idleNone', 'barPlain', 'leadBorder', 'outFade', 'pNone', 'Source Code Pro'],
    ['Monokai Pro', 'inset', 37, 'slideLeft', 'idleNone', 'barGradient', 'leadGlow', 'outSlideLeft', 'pNone', 'JetBrains Mono'],
    ['Catppuccin Soft', 'glass', 38, 'blurIn', 'float', 'barGradient', 'leadBg', 'outBlur', 'pNone', 'Red Hat Display'],
    ['Tokyo Night', 'glass', 39, 'slideUp', 'glowPulse', 'barNeon', 'leadGlow', 'outSlideDown', 'pNone', 'Sora'],
    ['Rose Pine', 'frosted-dark', 40, 'fade', 'breathe', 'barGradient', 'leadBg', 'outFade', 'pNone', 'Epilogue'],
    ['Hot Pink Pop', 'pill', 3, 'elasticIn', 'heartbeatIdle', 'barCandy', 'leadSparkle', 'outZoomOut', 'pHearts', 'Righteous'],
    ['Love Stream', 'sticker', 19, 'popIn', 'heartbeatIdle', 'barGloss', 'leadSparkle', 'outDrop', 'pHearts', 'Pacifico'],
    ['Mint Breeze', 'frosted-light', 6, 'slideDown', 'float', 'barGradient', 'leadScale', 'outSlideUp', 'pBubbles', 'Comfortaa'],
    ['Ocean Deep', 'glass', 4, 'wipeUp', 'float', 'barLiquid', 'leadGlow', 'outWipeLeft', 'pBubbles', 'Catamaran'],
    ['Aqua Liquid', 'pill', 47, 'zoomIn', 'ripple', 'barLiquid', 'leadGlow', 'outZoomOut', 'pBubbles', 'Varela Round'],
    ['Forest Camp', 'solid', 28, 'slideUp', 'sway', 'barPlain', 'leadBg', 'outSlideDown', 'pFireflies', 'Bitter'],
    ['Coffee Shop', 'paper', 29, 'swingIn', 'sway', 'barPlain', 'leadBg', 'outFade', 'pDust', 'Lora'],
    ['Autumn Warm', 'solid', 22, 'slideRight', 'breathe', 'barGloss', 'leadBg', 'outSlideRight', 'pPetals', 'Merriweather'],
    ['Toxic Waste', 'neon', 31, 'popIn', 'glowPulse', 'barPulse', 'leadFire', 'outZoomOut', 'pSparks', 'Russo One'],
    ['Highlighter', 'brutal', 63, 'slamIn', 'jitter', 'barStripesAnim', 'leadBorder', 'outGlitch', 'pNone', 'Archivo Black'],
    ['Rainbow Ride', 'solid', 0, 'popIn', 'rainbowBorder', 'barHolo', 'leadSparkle', 'outSpin', 'pConfetti', 'Baloo 2'],
    ['Chasing Lights', 'solid', 1, 'zoomIn', 'borderChase', 'barSweep', 'leadGlow', 'outZoomOut', 'pNone', 'Poppins'],
    ['Marquee Theater', 'ribbon', 7, 'dropIn', 'marqueeShine', 'barGloss', 'leadTrophy', 'outDrop', 'pNone', 'Limelight'],
    ['Neon Diner', 'neon', 3, 'neonFlickerIn', 'titleGlow', 'barNeon', 'leadGlow', 'outFade', 'pNone', 'Lobster'],
    ['Vintage Film', 'paper', 11, 'fade', 'noiseGrain', 'barPlain', 'leadBg', 'outFade', 'pDust', 'Special Elite'],
    ['Old TV', 'lcd', 12, 'shutterIn', 'crtFlicker', 'barTicker', 'leadArrow', 'outRoll', 'pNone', 'DotGothic16'],
    ['Soft Night', 'glass', 63, 'fade', 'breathe', 'barGradient', 'leadGlow', 'outFade', 'pNone', 'Inter'],
    ['Slate Pro', 'solid', 16, 'slideUp', 'idleNone', 'barGradient', 'leadBold', 'outSlideDown', 'pNone', 'Public Sans'],
    ['Corporate Clean', 'flat', 9, 'fade', 'idleNone', 'barPlain', 'leadBold', 'outFade', 'pNone', 'Work Sans'],
    ['Ink Press', 'underline', 62, 'wipeLeft', 'idleNone', 'barPlain', 'leadBold', 'outWipeLeft', 'pNone', 'Instrument Serif'],
    ['Magazine', 'underline', 10, 'slideUp', 'idleNone', 'barPlain', 'leadBold', 'outFade', 'pNone', 'Abril Fatface'],
    ['Elegant Serif', 'thin', 11, 'blurIn', 'breathe', 'barPlain', 'leadScale', 'outBlur', 'pNone', 'Cormorant Garamond'],
    ['Wedding', 'frosted-light', 27, 'fade', 'shimmerSweep', 'barGloss', 'leadSparkle', 'outFade', 'pPetals', 'Great Vibes'],
    ['Birthday Bash', 'sticker', 57, 'bounceIn', 'bob', 'barCandy', 'leadCrown', 'outDrop', 'pConfetti', 'Titan One'],
    ['Party Mode', 'pill', 13, 'elasticIn', 'hueCycle', 'barHolo', 'leadSparkle', 'outSpin', 'pConfetti', 'Bungee'],
    ['Rave', 'neon', 51, 'glitchIn', 'hueCycle', 'barPulse', 'leadLaser', 'outGlitch', 'pSparks', 'Zen Dots'],
    ['Club Night', 'glass', 46, 'zoomIn', 'plasmaBg', 'barSweep', 'leadGlow', 'outZoomOut', 'pOrbs', 'Syncopate'],
    ['Streamer Purple', 'sidebar', 1, 'slideLeft', 'idleNone', 'barGradient', 'leadBold', 'outSlideLeft', 'pNone', 'Montserrat'],
    ['Subtle Dark', 'solid', 63, 'slideUp', 'idleNone', 'barPlain', 'leadScale', 'outSlideDown', 'pNone', 'DM Sans'],
    ['Cyber Lime', 'corner-cut', 2, 'wipeRight', 'gridScroll', 'barCircuit', 'leadGlow', 'outWipeLeft', 'pBits', 'Tektur'],
    ['Military Ops', 'hud', 56, 'wipeDown', 'scanlines', 'barSegments', 'leadArrow', 'outWipeRight', 'pNone', 'Black Ops One'],
    ['Stealth', 'outline', 17, 'fade', 'idleNone', 'barPlain', 'leadBorder', 'outFade', 'pNone', 'Barlow'],
    ['Copper Works', 'metal', 59, 'foldIn', 'shimmerSweep', 'barMetallic', 'leadTrophy', 'outFade', 'pDust', 'Bevan'],
    ['Grape Soda', 'pill', 55, 'popIn', 'bob', 'barCandy', 'leadCrown', 'outZoomOut', 'pBubbles', 'Fredoka'],
    ['Peach Soft', 'frosted-light', 26, 'slideDown', 'breathe', 'barGloss', 'leadBg', 'outSlideUp', 'pNone', 'Nunito Sans'],
    ['Sand Dune', 'paper', 43, 'swingIn', 'sway', 'barPlain', 'leadBg', 'outDrop', 'pDust', 'Cardo'],
    ['Olive Grove', 'flat', 49, 'fade', 'sway', 'barPlain', 'leadBg', 'outFade', 'pPetals', 'Alegreya'],
    ['Wine Bar', 'embossed', 48, 'blurIn', 'shimmerSweep', 'barMetallic', 'leadTrophy', 'outBlur', 'pNone', 'Prata'],
    ['Sky High', 'frosted-light', 50, 'slideDown', 'float', 'barGradient', 'leadScale', 'outSlideUp', 'pNone', 'Asap'],
    ['Ice Blue', 'solid', 9, 'slideUp', 'idleNone', 'barGloss', 'leadBold', 'outSlideDown', 'pNone', 'Mulish'],
    ['Crimson Ink', 'sidebar', 23, 'slideLeft', 'idleNone', 'barGradient', 'leadBold', 'outSlideLeft', 'pNone', 'Oswald'],
    ['Emerald Night', 'glow-soft', 21, 'popIn', 'glowPulse', 'barNeon', 'leadGlow', 'outZoomOut', 'pFireflies', 'Chivo'],
    ['Amber Glow', 'glass', 22, 'fade', 'glowPulse', 'barFlame', 'leadFire', 'outFade', 'pEmbers', 'Kanit'],
    ['Indigo Deep', 'card-stack', 25, 'slideRight', 'idleNone', 'barGradient', 'leadScale', 'outSlideRight', 'pStars', 'Albert Sans'],
    ['Teal Steel', 'inset', 24, 'wipeUp', 'idleNone', 'barSegments', 'leadBorder', 'outWipeLeft', 'pNone', 'Titillium Web'],
    ['Pure Mono', 'outline', 18, 'wipeLeft', 'idleNone', 'barPlain', 'leadBorder', 'outWipeRight', 'pNone', 'Anton'],
    ['Graphite', 'embossed', 17, 'slideUp', 'idleNone', 'barMetallic', 'leadBold', 'outSlideDown', 'pNone', 'Archivo'],
    ['Tilted Scrapbook', 'tilted', 30, 'swingIn', 'wobble', 'barStripes', 'leadCrown', 'outSpin', 'pConfetti', 'Patrick Hand'],
    ['Ripple Zen', 'glass', 6, 'irisIn', 'ripple', 'barLiquid', 'leadScale', 'outIris', 'pNone', 'Josefin Sans'],
    ['Dashed Fun', 'solid', 5, 'popIn', 'dashSpin', 'barDotted', 'leadCrown', 'outZoomOut', 'pNone', 'Quicksand'],
    ['Tilt Shift', 'gradient-card', 45, 'foldIn', 'tiltIdle', 'barSweep', 'leadGlow', 'outFlipY', 'pOrbs', 'Syne'],
    ['Segment Display', 'segmented', 12, 'shutterIn', 'idleNone', 'barSegments', 'leadArrow', 'outRoll', 'pNone', 'Silkscreen'],
    ['Big Bold Caps', 'flat', 63, 'slamIn', 'idleNone', 'barPlain', 'leadBold', 'outZoomIn', 'pNone', 'Bebas Neue']
  ];
  var PRESETS = PR.map(function (a, i) {
    return {
      id: 'pre' + i, name: a[0],
      cfg: { skin: a[1], palette: 'pal' + a[2], fxIn: a[3], fxIdle: a[4], fxBar: a[5], fxLeader: a[6], fxOut: a[7], fxParticle: a[8], font: a[9] }
    };
  });

  root.SBPOLL_DATA = {
    FONTS: FONTS, FONTS_FLAT: FONTS_FLAT,
    PALETTES: PALETTES, SKINS: SKINS, EFFECTS: EFFECTS, PRESETS: PRESETS,
    byCat: byCat,
    counts: {
      fonts: FONTS_FLAT.length, palettes: PALETTES.length, skins: SKINS.length,
      effects: EFFECTS.length, presets: PRESETS.length,
      fxIn: byCat('in').length, fxIdle: byCat('idle').length, fxBar: byCat('bar').length,
      fxLeader: byCat('leader').length, fxOut: byCat('out').length, fxParticle: byCat('particle').length
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
