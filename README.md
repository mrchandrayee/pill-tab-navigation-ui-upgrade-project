# Pill Tab Navigation UI Upgrade — Runnable Project

Recreation of the uploaded **“PILL TAB NAVIGATION UI UPGRADE — HTML | CSS | JS”** video.

## UI recreated

### Basic Pill Tab Navigation
- Three tabs: Home, Profile, Settings.
- Blue active pill with white text.
- White rounded navigation track and subtle shadow.
- Selected tab updates the sample content panel.

### Premium Pill Tab Navigation
- Three tabs: Home, Profile, Settings.
- Purple gradient sliding indicator.
- Small navigation icons and active white text.
- Layered inner/outer shadows and rounded pill track.
- Smooth sliding animation with cubic-bezier easing.
- Selected tab updates the sample premium content panel.
- Indicator recalculates its position on window resize.

## Readable code transcribed from the video

### HTML (visible portion)

```html
<span class="premium-indicator"></span>
<button class="nav-item active"
  data-target="home">
  <i data-lucide="house"></i>
  <span>Home</span>
</button>
<button class="nav-item"
  data-target="profile">
  <i data-lucide="user-round"></i>
  <span>Profile</span>
</button>
<button class="nav-item"
  data-target="settings">
  <i data-lucide="settings-2"></i>
  <span>Settings</span>
</button>
```

### CSS (readable portions)

```css
.premium-nav {
  border: 1px solid #D3CAEA;
  border-radius: 50px;
  box-shadow: inset 2px 3px 6px rgba(255,255,255,.85),
    inset -3px -4px 8px rgba(115,91,168,.12),
    0 5px 12px rgba(93,73,145,.08);
}

.premium-indicator {
  background: linear-gradient(145deg,
    #9677E3, #7653E8 55%, #6843D5);
  box-shadow: 0 6px 12px rgba(93,61,180,.24),
    0 2px 4px rgba(74,47,145,.15),
    inset 0 2px 3px rgba(255,255,255,.35),
    inset 0 -3px 5px rgba(65,39,140,.20);
  transform: translateX(var(--indicator-x));
  transition: all .4s cubic-bezier(.22,1,.36,1);
}

.premium-nav .nav-item.active {
  color: #FFFFFF;
  font-weight: 600;
}
```

### JavaScript (readable portion)

```js
const move = (item) => {
  const x = item.offsetLeft - 9;
  indicator.style.setProperty("--indicator-x", `${x}px`);
  indicator.style.setProperty("--indicator-width", `${item.offsetWidth}px`);
};
```

Only the visible source fragments are transcribed. Remaining HTML, responsive CSS and tab-content updates are reconstructed for a complete standalone demo.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
pill-tab-navigation-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation of the visible video UI and readable code, not a byte-for-byte extraction of the creator's full original source project.
