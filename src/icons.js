// SVG icon set (replaces emoji everywhere in the interface)
const IC = {
  // devices
  pc: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  laptop: '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M2.5 19h19l-1.5-4H4z"/>',
  server: '<rect x="4" y="3.5" width="16" height="7" rx="1.5"/><rect x="4" y="13.5" width="16" height="7" rx="1.5"/><path d="M8 7h.01M8 17h.01M12 7h5M12 17h5"/>',
  switch: '<rect x="2.5" y="7" width="19" height="10" rx="2"/><path d="M6.5 13.5v-3M10.5 13.5v-3M14.5 13.5v-3M18 13.5v-3"/>',
  hub: '<rect x="2.5" y="9" width="19" height="7" rx="2"/><path d="M7 9V6M12 9V4.5M17 9V6M6.5 16v3M12 16v3.5M17.5 16v3"/>',
  router: '<rect x="3" y="12" width="18" height="7" rx="2"/><path d="M7 15.5h.01M10.5 15.5h.01M7 12V6.5M17 12V6.5"/>',
  modem: '<rect x="3.5" y="11" width="17" height="8" rx="2"/><path d="M7.5 15h.01M11 15h.01M14.5 15h3M9 8a4.5 4.5 0 0 1 6 0M10.8 5.4a2 2 0 0 1 2.4 0"/>',
  ap: '<path d="M12 21v-4"/><circle cx="12" cy="15.5" r="1.3"/><path d="M8.6 12.2a4.8 4.8 0 0 1 6.8 0M5.6 9.2a9 9 0 0 1 12.8 0"/>',
  mesh: '<circle cx="12" cy="5.5" r="2.5"/><circle cx="5" cy="17.5" r="2.5"/><circle cx="19" cy="17.5" r="2.5"/><path d="M10.7 7.7L6.3 15.3M13.3 7.7l4.4 7.6M7.5 17.5h9"/>',
  firewall: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.3h18M3 14.7h18M9 4v5.3M15 9.3v5.4M9 14.7V20"/>',
  ddos: '<path d="M12 3l7.5 3v5.5c0 4.7-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.8-7.5-9.5V6z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
  dns: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 2.6 4 5.6 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.6-4-9s1.2-6.4 4-9z"/>',
  olt: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h3M15.5 16h.01"/>',
  ont: '<rect x="5" y="10" width="14" height="9" rx="2"/><path d="M9 14.5h.01M12 14.5h.01M15 14.5h.01M12 10V4M9.5 6.5L12 4l2.5 2.5"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  iot: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
  printer: '<path d="M7 9V3h10v6M7 17H4v-8h16v8h-3"/><rect x="7" y="14" width="10" height="7"/>',
  camera: '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 10.5l5-3v9l-5-3z"/><circle cx="9" cy="12" r="2.2"/>',
  nas: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v13M15 3v13M5 16h14M9 18.5h.01M15 18.5h.01"/>',
  splitter: '<path d="M3 12h7M10 12l10-7M10 12h11M10 12l10 7"/><circle cx="10" cy="12" r="2"/>',
  dslam: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8v8M11 8v8M15 8v8M18 8v.01M18 12v.01"/>',
  hgw: '<path d="M3 11l9-7 9 7M5.5 9.5V20h13V9.5"/><path d="M9 14a4.5 4.5 0 0 1 6 0"/><path d="M12 17h.01"/>',
  // cables and tools
  straight: '<path d="M5 12h14"/><circle cx="4" cy="12" r="1.7"/><circle cx="20" cy="12" r="1.7"/>',
  cross: '<path d="M3 7h5c4 0 4 10 8 10h5M3 17h5c4 0 4-10 8-10h5"/>',
  fiber: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  wifi: '<path d="M4.5 9.5a11 11 0 0 1 15 0M7.8 13a6.3 6.3 0 0 1 8.4 0"/><circle cx="12" cy="17.5" r="1.2"/>',
  cursor: '<path d="M5 3l14 7-6 2-2 6z"/>',
  // interface
  play: '<path d="M7 4.5l12 7.5-12 7.5z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8.5 7.5H15"/>',
  undo: '<path d="M9 6.5L4.5 11 9 15.5"/><path d="M5 11h9a5 5 0 0 1 0 10h-3"/>',
  redo: '<path d="M15 6.5l4.5 4.5L15 15.5"/><path d="M19 11h-9a5 5 0 0 0 0 10h3"/>',
  save: '<path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
  open: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5-8 8"/>',
  broom: '<path d="M4 20h16M6 15l8-8 4 4-8 8H6z"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 2.6 4 5.6 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.6-4-9s1.2-6.4 4-9z"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="M7.5 12.5l3 3 6-6.5"/>',
  circle: '<circle cx="12" cy="12" r="9"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  // status badges
  bug: '<path d="M8 8a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0zM12 8v12M4 12h4M16 12h4M5 6l3 2M19 6l-3 2M5 18l3-2M19 18l-3-2"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  burst: '<path d="M12 2l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2z"/>',
  storm: '<path d="M7 16a4 4 0 0 1 .5-8A5.5 5.5 0 0 1 18 9.5 3.5 3.5 0 0 1 17.5 16"/><path d="M12.5 12l-2 4h3l-2 4"/>',
  skull: '<path d="M12 3a7 7 0 0 0-5 12v3h10v-3a7 7 0 0 0-5-12z"/><path d="M9.5 11.5h.01M14.5 11.5h.01M10 21v-3M14 21v-3"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
const ico = (n, cls = "ic") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ""}</svg>`;
// Colored lemon (logo, lime mode)
const LEMON_SVG = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><ellipse cx="12" cy="12" rx="8.5" ry="6" transform="rotate(-30 12 12)" fill="#e8f45a" stroke="#9bb81a" stroke-width="1.3"/><path d="M3.8 17.2l-1.6 1.6M20.2 6.8l1.6-1.6" stroke="#9bb81a" stroke-width="1.6" stroke-linecap="round"/></svg>';
const LEMON = LEMON_SVG.replace("<svg ", '<svg class="ic lemon" ');
// Canvas images (device icons are white, badges are colored)
const IMGS = {};
function imgOf(name, color = "#e6edf3") {
  const k = name + color;
  if (!IMGS[k]) {
    const im = new Image();
    im.src = "data:image/svg+xml;utf8," + encodeURIComponent(name == "lemon" ? LEMON_SVG : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[name]}</svg>`);
    IMGS[k] = im;
  }
  return IMGS[k];
}
// DEV[k].e becomes an inline SVG so every template that prints it shows the icon
for (const k in DEV) {
  DEV[k].icon = k;
  DEV[k].e = ico(k);
  imgOf(k);
}
for (const [n, c] of [["bug", "#ff6b6b"], ["ban", "#ff6b6b"], ["burst", "#ffb74d"], ["storm", "#7fb7ff"], ["skull", "#ff6b6b"], ["search", "#ffd54f"], ["eye", "#c792ea"], ["lemon", ""]]) imgOf(n, c);
document.querySelectorAll("[data-i]").forEach((el) => {
  el.innerHTML = el.dataset.i == "lemon" ? LEMON : ico(el.dataset.i);
});
