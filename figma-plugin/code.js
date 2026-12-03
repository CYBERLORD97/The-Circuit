/* The Circuit — Swiss Architectural Atelier Figma Generator Plugin
 * Paper White (#FAFAF8) + Drawing Sheet White (#FFFFFF) + Carbon Ink (#0E0F11) + Signal Yellow (#FFD000)
 * Generates Cover, Paint/Text/Effect Styles, Component Variant Sets,
 * 8 Desktop (1440px) Architectural Screens, and 6 Mobile (390px) Screens.
 */

figma.showUI(__html__, { width: 380, height: 470 });

const HEX = {
  paper: '#FAFAF8',
  white: '#FFFFFF',
  wash: '#F3F3EF',
  ink: '#0E0F11',
  inkSecondary: '#4A4D55',
  inkMuted: '#7A7E87',
  yellow: '#FFD000',
  yellowSoft: '#FFF8D6',
  border: '#E1E1DC',
  borderStrong: '#0E0F11',
  green: '#15803D',
  acceptedBg: '#DCFCE7',
  acceptedText: '#166534',
  pendingBg: '#FEF3C7',
  pendingText: '#92400E',
  declinedBg: '#F3F4F6',
  declinedText: '#4B5563',
  dangerBg: '#FEE2E2',
  dangerText: '#991B1B',
};

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return {
    r: ((n >> 16) & 255) / 255,
    g: ((n >> 8) & 255) / 255,
    b: (n & 255) / 255,
  };
}

function solid(hex, opacity = 1) {
  return [{ type: 'SOLID', color: hexToRgb(hex), opacity }];
}

let FONTS = {};

async function loadSafeFont(family, style, fallbackStyle) {
  try {
    await figma.loadFontAsync({ family, style });
    return { family, style };
  } catch (e) {
    return { family: 'Inter', style: fallbackStyle };
  }
}

async function initFonts() {
  await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });

  FONTS = {
    displayBold: await loadSafeFont('Bricolage Grotesque', 'Bold', 'Bold'),
    editorialItalic: await loadSafeFont('Instrument Serif', 'Italic', 'Regular'),
    monoSemi: await loadSafeFont('IBM Plex Mono', 'SemiBold', 'Semi Bold'),
    monoReg: await loadSafeFont('IBM Plex Mono', 'Regular', 'Regular'),
    bodyRegular: await loadSafeFont('Plus Jakarta Sans', 'Regular', 'Regular'),
    bodyMedium: await loadSafeFont('Plus Jakarta Sans', 'Medium', 'Medium'),
    bodySemi: await loadSafeFont('Plus Jakarta Sans', 'SemiBold', 'Semi Bold'),
    bodyBold: await loadSafeFont('Plus Jakarta Sans', 'Bold', 'Bold'),
  };
}

function getOrCreatePage(name) {
  const existing = figma.root.children.find((p) => p.name === name);
  if (existing) {
    existing.children.forEach((child) => child.remove());
    return existing;
  }
  const page = figma.createPage();
  page.name = name;
  return page;
}

function makeAutoFrame(opts = {}) {
  const f = figma.createFrame();
  f.name = opts.name || 'Frame';
  f.layoutMode = opts.dir || 'VERTICAL';
  if (opts.width && opts.height) {
    f.resize(opts.width, opts.height);
  } else if (opts.width) {
    f.resize(opts.width, Math.max(f.height, 40));
  }
  f.primaryAxisSizingMode = opts.primarySizing || 'AUTO';
  f.counterAxisSizingMode = opts.counterSizing || 'AUTO';
  f.itemSpacing = opts.gap !== undefined ? opts.gap : 12;
  f.paddingTop = opts.pt !== undefined ? opts.pt : opts.p !== undefined ? opts.p : 0;
  f.paddingBottom = opts.pb !== undefined ? opts.pb : opts.p !== undefined ? opts.p : 0;
  f.paddingLeft = opts.pl !== undefined ? opts.pl : opts.p !== undefined ? opts.p : 0;
  f.paddingRight = opts.pr !== undefined ? opts.pr : opts.p !== undefined ? opts.p : 0;
  if (opts.px !== undefined) {
    f.paddingLeft = opts.px;
    f.paddingRight = opts.px;
  }
  if (opts.py !== undefined) {
    f.paddingTop = opts.py;
    f.paddingBottom = opts.py;
  }
  if (opts.align) f.primaryAxisAlignItems = opts.align;
  if (opts.crossAlign) f.counterAxisAlignItems = opts.crossAlign;
  if (opts.radius !== undefined) f.cornerRadius = opts.radius;
  f.fills = opts.fill ? solid(opts.fill, opts.fillOpacity ?? 1) : [];
  if (opts.stroke) {
    f.strokes = solid(opts.stroke, opts.strokeOpacity ?? 1);
    f.strokeWeight = opts.strokeWeight || 1;
  }
  return f;
}

function appendFill(parent, child) {
  parent.appendChild(child);
  if (parent.layoutMode !== 'NONE') {
    child.layoutSizingHorizontal = 'FILL';
  }
  return child;
}

function makeText(str, opts = {}) {
  const t = figma.createText();
  t.fontName = opts.font || FONTS.bodyRegular;
  t.characters = str;
  t.fontSize = opts.size || 14;
  if (opts.lineHeight) t.lineHeight = { value: opts.lineHeight, unit: 'PIXELS' };
  t.fills = solid(opts.color || HEX.ink, opts.opacity ?? 1);
  if (opts.align) t.textAlignHorizontal = opts.align;
  t.textAutoResize = opts.wrap ? 'HEIGHT' : 'WIDTH_AND_HEIGHT';
  return t;
}

function appendTextFill(parent, str, opts = {}) {
  const t = makeText(str, { ...opts, wrap: true });
  parent.appendChild(t);
  if (parent.layoutMode !== 'NONE') {
    t.layoutSizingHorizontal = 'FILL';
  }
  return t;
}

function makeTag(label, bgHex, textHex, borderHex = null) {
  const tag = makeAutoFrame({
    name: `Tag / ${label}`,
    dir: 'HORIZONTAL',
    px: 8,
    py: 4,
    gap: 6,
    radius: 4,
    fill: bgHex,
    stroke: borderHex || undefined,
    crossAlign: 'CENTER',
  });
  tag.appendChild(makeText(label, { font: FONTS.monoSemi, size: 10, color: textHex }));
  return tag;
}

function makeButton(label, variant = 'yellow') {
  const map = {
    yellow: { bg: HEX.yellow, fg: HEX.ink, stroke: null },
    ink: { bg: HEX.ink, fg: HEX.yellow, stroke: null },
    outline: { bg: HEX.white, fg: HEX.ink, stroke: HEX.ink },
    danger: { bg: HEX.dangerBg, fg: HEX.dangerText, stroke: '#FCA5A5' },
  };
  const cfg = map[variant] || map.yellow;
  const btn = makeAutoFrame({
    name: `Button / ${label}`,
    dir: 'HORIZONTAL',
    px: 18,
    py: 10,
    gap: 8,
    radius: 6,
    fill: cfg.bg,
    stroke: cfg.stroke || undefined,
    align: 'CENTER',
    crossAlign: 'CENTER',
  });
  btn.appendChild(makeText(label, { font: FONTS.bodyBold, size: 12, color: cfg.fg }));
  return btn;
}

function makeBrandMark(darkSurface = false) {
  const wrap = makeAutoFrame({
    name: 'BrandLogo',
    dir: 'HORIZONTAL',
    gap: 10,
    crossAlign: 'CENTER',
  });
  const iconBox = makeAutoFrame({
    name: 'LogoIcon',
    dir: 'HORIZONTAL',
    primarySizing: 'FIXED',
    counterSizing: 'FIXED',
    width: 30,
    height: 30,
    radius: 6,
    fill: darkSurface ? HEX.yellow : HEX.ink,
    align: 'CENTER',
    crossAlign: 'CENTER',
  });
  iconBox.appendChild(
    makeText('⚡', {
      font: FONTS.displayBold,
      size: 13,
      color: darkSurface ? HEX.ink : HEX.yellow,
    })
  );
  wrap.appendChild(iconBox);
  wrap.appendChild(
    makeText('The Circuit', {
      font: FONTS.displayBold,
      size: 17,
      color: darkSurface ? HEX.white : HEX.ink,
    })
  );
  return wrap;
}

function makeLandingNavbar(width = 1440) {
  const bar = makeAutoFrame({
    name: 'LandingNavbar',
    dir: 'HORIZONTAL',
    primarySizing: 'FIXED',
    counterSizing: 'AUTO',
    width,
    px: width > 600 ? 64 : 20,
    py: 16,
    fill: HEX.paper,
    stroke: HEX.border,
    align: 'SPACE_BETWEEN',
    crossAlign: 'CENTER',
  });
  bar.appendChild(makeBrandMark(false));

  if (width > 600) {
    const links = makeAutoFrame({ dir: 'HORIZONTAL', gap: 28, crossAlign: 'CENTER' });
    ['MEP Systems', 'Mentor Roster', 'Protocol', 'For Practitioners'].forEach((item) => {
      links.appendChild(makeText(item, { font: FONTS.bodyMedium, size: 13, color: HEX.inkSecondary }));
    });
    bar.appendChild(links);

    const actions = makeAutoFrame({ dir: 'HORIZONTAL', gap: 12, crossAlign: 'CENTER' });
    actions.appendChild(makeText('Sign in', { font: FONTS.bodySemi, size: 13, color: HEX.ink }));
    actions.appendChild(makeButton('Request a mentor ↗', 'ink'));
    bar.appendChild(actions);
  } else {
    bar.appendChild(makeButton('Request mentor', 'ink'));
  }
  return bar;
}

function makeWorkspaceSidebar(activeNav = 'Mentor roster') {
  const side = makeAutoFrame({
    name: 'WorkspaceSidebar',
    dir: 'VERTICAL',
    primarySizing: 'AUTO',
    counterSizing: 'FIXED',
    width: 240,
    p: 18,
    gap: 20,
    fill: HEX.white,
    stroke: HEX.border,
  });
  side.appendChild(makeBrandMark(false));

  const navList = makeAutoFrame({ dir: 'VERTICAL', gap: 4 });
  ['Editorial home', 'Mentor roster', 'My mentorships', '1:1 Messages'].forEach((item) => {
    const active = item === activeNav;
    const row = makeAutoFrame({
      dir: 'HORIZONTAL',
      px: 12,
      py: 9,
      radius: 6,
      fill: active ? HEX.ink : undefined,
    });
    row.appendChild(
      makeText(item, {
        font: active ? FONTS.bodySemi : FONTS.bodyMedium,
        size: 13,
        color: active ? HEX.yellow : HEX.inkSecondary,
      })
    );
    appendFill(navList, row);
  });
  appendFill(side, navList);

  const account = makeAutoFrame({
    dir: 'VERTICAL',
    p: 10,
    gap: 2,
    radius: 6,
    fill: HEX.paper,
    stroke: HEX.border,
  });
  account.appendChild(makeText('Chukwuemeka Obi', { font: FONTS.bodyBold, size: 12, color: HEX.ink }));
  account.appendChild(makeText('400 Level · Electrical ▾', { font: FONTS.bodyRegular, size: 11, color: HEX.inkMuted }));
  appendFill(side, account);

  return side;
}

// Swiss Dossier Mentor Card
function makeMentorCardNode(mentor, idx = 0, widthFixed = 340) {
  const isFull = mentor.active >= mentor.max;
  const openSlots = Math.max(0, mentor.max - mentor.active);
  const code = `MEP-${mentor.field[0]}0${idx + 1} · ${mentor.field.toUpperCase()}`;

  const card = makeAutoFrame({
    name: `MentorDossier / ${mentor.name}`,
    dir: 'VERTICAL',
    primarySizing: 'AUTO',
    counterSizing: 'FIXED',
    width: widthFixed,
    p: 0,
    gap: 0,
    radius: 8,
    fill: HEX.white,
    stroke: HEX.border,
  });
  card.clipsContent = true;

  // Top Spec Bar
  const topBar = makeAutoFrame({
    dir: 'HORIZONTAL',
    px: 14,
    py: 8,
    fill: HEX.paper,
    stroke: HEX.border,
    align: 'SPACE_BETWEEN',
    crossAlign: 'CENTER',
  });
  topBar.appendChild(makeText(code, { font: FONTS.monoSemi, size: 10, color: HEX.inkSecondary }));
  topBar.appendChild(
    makeTag(
      isFull ? 'UNAVAILABLE' : `${openSlots} OPEN`,
      isFull ? HEX.ink : HEX.yellow,
      isFull ? HEX.white : HEX.ink
    )
  );
  appendFill(card, topBar);

  // Full-Bleed Portrait Area
  const photo = makeAutoFrame({
    name: 'PortraitPlate',
    dir: 'VERTICAL',
    primarySizing: 'FIXED',
    counterSizing: 'FIXED',
    width: widthFixed,
    height: 228,
    fill: mentor.photoTone || HEX.wash,
  });
  appendFill(card, photo);

  // Spec Body
  const body = makeAutoFrame({ dir: 'VERTICAL', p: 16, gap: 6 });
  body.appendChild(makeText(`${mentor.name} ✓`, { font: FONTS.displayBold, size: 16, color: HEX.ink }));
  body.appendChild(makeText(mentor.role, { font: FONTS.bodyMedium, size: 13, color: HEX.inkSecondary }));
  body.appendChild(makeText(`${mentor.employer} · ${mentor.city}`, { font: FONTS.bodyRegular, size: 12, color: HEX.inkMuted }));

  const ledger = makeAutoFrame({
    name: 'SpecLedger',
    dir: 'HORIZONTAL',
    pt: 12,
    gap: 16,
    stroke: HEX.border,
    align: 'SPACE_BETWEEN',
  });
  const s1 = makeAutoFrame({ dir: 'VERTICAL', gap: 2 });
  s1.appendChild(makeText('PRACTICE', { font: FONTS.monoReg, size: 9.5, color: HEX.inkMuted }));
  s1.appendChild(makeText(`${mentor.years} YRS`, { font: FONTS.monoSemi, size: 11.5, color: HEX.ink }));

  const s2 = makeAutoFrame({ dir: 'VERTICAL', gap: 2 });
  s2.appendChild(makeText('CAPACITY', { font: FONTS.monoReg, size: 9.5, color: HEX.inkMuted }));
  s2.appendChild(makeText(`${mentor.active}/${mentor.max} FILLED`, { font: FONTS.monoSemi, size: 11.5, color: HEX.ink }));

  ledger.appendChild(s1);
  ledger.appendChild(s2);
  appendFill(body, ledger);
  appendFill(card, body);

  return card;
}

function registerStyles() {
  const existingPaints = new Map(figma.getLocalPaintStyles().map((s) => [s.name, s]));
  const colorMap = [
    ['Surface / Architectural Paper', HEX.paper],
    ['Surface / Sheet White', HEX.white],
    ['Surface / Stone Wash', HEX.wash],
    ['Ink / Carbon Black', HEX.ink],
    ['Ink / Secondary', HEX.inkSecondary],
    ['Ink / Muted', HEX.inkMuted],
    ['Yellow / Signal Yellow', HEX.yellow],
    ['Yellow / Soft Wash', HEX.yellowSoft],
    ['Rule / Hairline', HEX.border],
    ['Semantic / Verified Green', HEX.green],
    ['Semantic / Accepted Bg', HEX.acceptedBg],
    ['Semantic / Pending Bg', HEX.pendingBg],
    ['Semantic / Danger Text', HEX.dangerText],
  ];

  colorMap.forEach(([name, hex]) => {
    const st = existingPaints.get(name) || figma.createPaintStyle();
    st.name = name;
    st.paints = solid(hex);
  });

  const existingTexts = new Map(figma.getLocalTextStyles().map((s) => [s.name, s]));
  const textMap = [
    ['Display / Masthead 72', FONTS.displayBold, 72, 72],
    ['Heading / Section 36', FONTS.displayBold, 36, 40],
    ['Heading / Dossier 16', FONTS.displayBold, 16, 22],
    ['Spec / Mono 11', FONTS.monoSemi, 11, 16],
    ['Body / Regular 15', FONTS.bodyRegular, 15, 24],
  ];

  textMap.forEach(([name, font, size, lh]) => {
    const st = existingTexts.get(name) || figma.createTextStyle();
    st.name = name;
    st.fontName = font;
    st.fontSize = size;
    st.lineHeight = { value: lh, unit: 'PIXELS' };
  });

  const existingEffects = new Map(figma.getLocalEffectStyles().map((s) => [s.name, s]));
  const cardFx = existingEffects.get('Elevation / Signal Offset') || figma.createEffectStyle();
  cardFx.name = 'Elevation / Signal Offset';
  cardFx.effects = [
    {
      type: 'DROP_SHADOW',
      color: { r: 1, g: 0.815, b: 0, a: 1 },
      offset: { x: 10, y: 10 },
      radius: 0,
      spread: 0,
      visible: true,
      blendMode: 'NORMAL',
    },
  ];
}

function buildCoverPage() {
  const page = getOrCreatePage('00 · Cover & Overview');
  const cover = makeAutoFrame({
    name: 'Cover Thumbnail (1600x900)',
    dir: 'VERTICAL',
    primarySizing: 'FIXED',
    counterSizing: 'FIXED',
    width: 1600,
    height: 900,
    p: 96,
    gap: 36,
    fill: HEX.paper,
    stroke: HEX.ink,
    align: 'SPACE_BETWEEN',
  });
  cover.appendChild(makeBrandMark(false));

  const mid = makeAutoFrame({ dir: 'VERTICAL', gap: 18 });
  mid.appendChild(makeTag('VOL. 01 // SWISS ARCHITECTURAL ATELIER · BLACK & SIGNAL YELLOW', HEX.yellow, HEX.ink));
  mid.appendChild(
    makeText('The Circuit —\nReal engineering begins\nwhere lectures end.', {
      font: FONTS.displayBold,
      size: 64,
      lineHeight: 68,
      color: HEX.ink,
    })
  );
  mid.appendChild(
    makeText(
      'Direct 1:1 text mentorship connecting 18+ Nigerian engineering undergraduates with verified MEP professionals.',
      { font: FONTS.bodyRegular, size: 20, lineHeight: 30, color: HEX.inkSecondary }
    )
  );
  cover.appendChild(mid);

  const footer = makeAutoFrame({ dir: 'HORIZONTAL', gap: 14 });
  footer.appendChild(makeTag('PAPER #FAFAF8 + INK #0E0F11', HEX.white, HEX.ink, HEX.border));
  footer.appendChild(makeTag('SIGNAL YELLOW #FFD000', HEX.yellow, HEX.ink));
  footer.appendChild(makeTag('8 DESKTOP SCREENS (1440PX)', HEX.white, HEX.ink, HEX.border));
  footer.appendChild(makeTag('6 MOBILE SCREENS (390PX)', HEX.white, HEX.ink, HEX.border));
  cover.appendChild(footer);

  page.appendChild(cover);
}

function buildFoundationsPage() {
  const page = getOrCreatePage('01 · Design Tokens & Foundations');
  const board = makeAutoFrame({
    name: 'Design System Foundations',
    dir: 'VERTICAL',
    primarySizing: 'AUTO',
    counterSizing: 'FIXED',
    width: 1320,
    p: 56,
    gap: 36,
    fill: HEX.white,
    radius: 8,
    stroke: HEX.border,
  });

  board.appendChild(makeText('01 · Swiss Atelier Tokens & Foundations', { font: FONTS.displayBold, size: 34, color: HEX.ink }));
  board.appendChild(makeText('Paper White #FAFAF8 + Carbon Ink #0E0F11 + Signal Yellow #FFD000 paired with Bricolage, Instrument Serif & IBM Plex Mono.', { font: FONTS.bodyRegular, size: 15, color: HEX.inkSecondary }));

  const swatchesWrap = makeAutoFrame({ dir: 'HORIZONTAL', gap: 16 });
  const colors = [
    ['Paper', HEX.paper, HEX.ink],
    ['Sheet White', HEX.white, HEX.ink],
    ['Carbon Ink', HEX.ink, HEX.white],
    ['Signal Yellow', HEX.yellow, HEX.ink],
    ['Yellow Soft', HEX.yellowSoft, HEX.ink],
    ['Wash Stone', HEX.wash, HEX.ink],
    ['Verified Green', HEX.green, HEX.white],
  ];
  colors.forEach(([name, hex, ink]) => {
    const sw = makeAutoFrame({
      name: `Swatch / ${name}`,
      dir: 'VERTICAL',
      primarySizing: 'AUTO',
      counterSizing: 'FIXED',
      width: 160,
      p: 12,
      gap: 10,
      radius: 8,
      fill: HEX.white,
      stroke: HEX.border,
    });
    const chip = makeAutoFrame({
      dir: 'HORIZONTAL',
      primarySizing: 'FIXED',
      counterSizing: 'FIXED',
      width: 136,
      height: 68,
      p: 10,
      radius: 4,
      fill: hex,
      stroke: HEX.border,
      align: 'MIN',
      crossAlign: 'MAX',
    });
    chip.appendChild(makeText(hex, { font: FONTS.monoSemi, size: 10.5, color: ink }));
    sw.appendChild(chip);
    sw.appendChild(makeText(name, { font: FONTS.bodyBold, size: 12, color: HEX.ink }));
    swatchesWrap.appendChild(sw);
  });
  board.appendChild(swatchesWrap);

  page.appendChild(board);
}

function buildComponentsPage() {
  const page = getOrCreatePage('02 · Component Library');
  const root = makeAutoFrame({
    name: 'Component Library Sheet',
    dir: 'VERTICAL',
    primarySizing: 'AUTO',
    counterSizing: 'FIXED',
    width: 1320,
    p: 56,
    gap: 32,
    fill: HEX.paper,
    radius: 8,
  });
  root.appendChild(makeText('02 · Reusable Figma Component Library', { font: FONTS.displayBold, size: 34, color: HEX.ink }));

  const btnVariants = [
    ['Variant=Primary Ink', HEX.ink, HEX.yellow, null],
    ['Variant=Signal Yellow', HEX.yellow, HEX.ink, null],
    ['Variant=Outline', HEX.white, HEX.ink, HEX.ink],
    ['Variant=Destructive', HEX.dangerBg, HEX.dangerText, '#FCA5A5'],
  ].map(([name, bg, fg, stroke]) => {
    const c = figma.createComponent();
    c.name = name;
    c.layoutMode = 'HORIZONTAL';
    c.primaryAxisSizingMode = 'AUTO';
    c.counterAxisSizingMode = 'AUTO';
    c.paddingLeft = 20;
    c.paddingRight = 20;
    c.paddingTop = 10;
    c.paddingBottom = 10;
    c.cornerRadius = 6;
    c.fills = solid(bg);
    if (stroke) {
      c.strokes = solid(stroke);
      c.strokeWeight = 1;
    }
    c.appendChild(makeText(name.replace('Variant=', ''), { font: FONTS.bodyBold, size: 12, color: fg }));
    root.appendChild(c);
    return c;
  });
  const btnSet = figma.combineAsVariants(btnVariants, root);
  btnSet.name = 'Button';
  btnSet.layoutMode = 'HORIZONTAL';
  btnSet.primaryAxisSizingMode = 'AUTO';
  btnSet.counterAxisSizingMode = 'AUTO';
  btnSet.itemSpacing = 16;
  btnSet.paddingTop = 20;
  btnSet.paddingBottom = 20;
  btnSet.paddingLeft = 20;
  btnSet.paddingRight = 20;
  btnSet.cornerRadius = 8;
  btnSet.strokes = solid('#9747FF', 0.4);
  btnSet.strokeWeight = 1;
  btnSet.dashPattern = [4, 4];

  const statusVariants = [
    ['Status=Pending', HEX.pendingBg, HEX.pendingText],
    ['Status=Accepted', HEX.acceptedBg, HEX.acceptedText],
    ['Status=Declined', HEX.declinedBg, HEX.declinedText],
    ['Status=Unavailable', HEX.ink, HEX.white],
  ].map(([name, bg, fg]) => {
    const c = figma.createComponent();
    c.name = name;
    c.layoutMode = 'HORIZONTAL';
    c.primaryAxisSizingMode = 'AUTO';
    c.counterAxisSizingMode = 'AUTO';
    c.paddingLeft = 10;
    c.paddingRight = 10;
    c.paddingTop = 5;
    c.paddingBottom = 5;
    c.cornerRadius = 4;
    c.fills = solid(bg);
    c.appendChild(makeText(name.replace('Status=', ''), { font: FONTS.monoSemi, size: 10, color: fg }));
    root.appendChild(c);
    return c;
  });
  const statusSet = figma.combineAsVariants(statusVariants, root);
  statusSet.name = 'StatusPill';
  statusSet.layoutMode = 'HORIZONTAL';
  statusSet.primaryAxisSizingMode = 'AUTO';
  statusSet.counterAxisSizingMode = 'AUTO';
  statusSet.itemSpacing = 14;
  statusSet.paddingTop = 18;
  statusSet.paddingBottom = 18;
  statusSet.paddingLeft = 20;
  statusSet.paddingRight = 20;
  statusSet.cornerRadius = 8;
  statusSet.strokes = solid('#9747FF', 0.4);
  statusSet.strokeWeight = 1;
  statusSet.dashPattern = [4, 4];

  const cardsRow = makeAutoFrame({ dir: 'HORIZONTAL', gap: 24 });
  const compAvail = figma.createComponent();
  compAvail.name = 'MentorDossier / Available';
  compAvail.layoutMode = 'VERTICAL';
  compAvail.primaryAxisSizingMode = 'AUTO';
  compAvail.counterAxisSizingMode = 'AUTO';
  compAvail.appendChild(makeMentorCardNode(SAMPLE_MENTORS[0], 0, 340));
  cardsRow.appendChild(compAvail);

  const compFull = figma.createComponent();
  compFull.name = 'MentorDossier / Unavailable';
  compFull.layoutMode = 'VERTICAL';
  compFull.primaryAxisSizingMode = 'AUTO';
  compFull.counterAxisSizingMode = 'AUTO';
  compFull.appendChild(makeMentorCardNode(SAMPLE_MENTORS[3], 3, 340));
  cardsRow.appendChild(compFull);

  root.appendChild(cardsRow);
  page.appendChild(root);
}

const SAMPLE_MENTORS = [
  {
    name: 'Engr. Tunde Adebayo',
    role: 'Principal Electrical Engineer',
    employer: 'Julius Berger Nigeria',
    city: 'Lagos',
    years: 9,
    field: 'Electrical',
    active: 2,
    max: 4,
    photoTone: '#E8E6DF',
  },
  {
    name: 'Engr. Chidinma Okafor',
    role: 'Lead HVAC & Mechanical Engineer',
    employer: "Cappa & D'Alberto Plc",
    city: 'Lagos',
    years: 7,
    field: 'Mechanical',
    active: 2,
    max: 3,
    photoTone: '#ECE9E1',
  },
  {
    name: 'Engr. Ibrahim Musa',
    role: 'Senior Plumbing & Fire Engineer',
    employer: 'Eko Atlantic MEP',
    city: 'Abuja',
    years: 8,
    field: 'Plumbing',
    active: 1,
    max: 3,
    photoTone: '#E6ECEA',
  },
  {
    name: 'Engr. Folake Ogunleye',
    role: 'MEP BIM & Electrical Lead',
    employer: 'Ove Arup Nigeria',
    city: 'Lagos',
    years: 6,
    field: 'Electrical',
    active: 3,
    max: 3,
    photoTone: '#EAE8E4',
  },
  {
    name: 'Engr. Kenechukwu Nwosu',
    role: 'Senior Mechanical QA/QC Lead',
    employer: 'Sovereign Building Services',
    city: 'Port Harcourt',
    years: 10,
    field: 'Mechanical',
    active: 1,
    max: 4,
    photoTone: '#EEECE5',
  },
  {
    name: 'Engr. Halima Danjuma',
    role: 'Public Health Plumbing Engineer',
    employer: 'Delta MEP Consultants',
    city: 'Abuja',
    years: 5,
    field: 'Plumbing',
    active: 2,
    max: 4,
    photoTone: '#E7ECEB',
  },
];

function createScreenWrapper(page, title, xPos, width, fillHex = HEX.paper) {
  const screen = makeAutoFrame({
    name: title,
    dir: 'VERTICAL',
    primarySizing: 'AUTO',
    counterSizing: 'FIXED',
    width,
    gap: 0,
    fill: fillHex,
    radius: 12,
    stroke: HEX.border,
  });
  screen.x = xPos;
  screen.y = 60;
  page.appendChild(screen);

  const label = makeText(title, { font: FONTS.monoSemi, size: 12, color: HEX.ink });
  label.x = xPos;
  label.y = 26;
  page.appendChild(label);
  return screen;
}

function buildDesktopScreens() {
  const page = getOrCreatePage('03 · Desktop Flows (1440px)');
  const stepX = 1560;

  // 01 · Swiss Architectural Masthead + Documentary Plate
  const s1 = createScreenWrapper(page, '01 · Architectural Masthead & Systems (1440px)', 0, 1440, HEX.paper);
  appendFill(s1, makeLandingNavbar(1440));

  const hero = makeAutoFrame({
    name: 'Split Masthead Hero',
    dir: 'HORIZONTAL',
    px: 64,
    py: 60,
    gap: 48,
    fill: HEX.paper,
    crossAlign: 'CENTER',
  });
  const heroLeft = makeAutoFrame({ dir: 'VERTICAL', gap: 20, counterSizing: 'FIXED', width: 730 });
  heroLeft.appendChild(makeTag('VOL. 01 · NIGERIAN MEP ENGINEERING MENTORSHIP // 18+ COHORT', HEX.white, HEX.inkSecondary, HEX.border));
  appendTextFill(heroLeft, 'Real engineering begins where lectures end.', { font: FONTS.displayBold, size: 64, lineHeight: 66, color: HEX.ink });
  appendTextFill(heroLeft, 'Direct 1:1 text guidance connecting Nigerian engineering undergraduates with vetted Mechanical, Electrical, and Plumbing practitioners.', { font: FONTS.bodyRegular, size: 17, lineHeight: 26, color: HEX.inkSecondary });

  const indexBar = makeAutoFrame({
    name: '3-Cell Schematic Index Bar',
    dir: 'HORIZONTAL',
    radius: 8,
    fill: HEX.white,
    stroke: HEX.ink,
    align: 'SPACE_BETWEEN',
    crossAlign: 'CENTER',
  });
  const c1 = makeAutoFrame({ dir: 'HORIZONTAL', px: 16, py: 14 });
  c1.appendChild(makeText('Firm, topic, or mentor name...', { font: FONTS.bodyRegular, size: 13, color: HEX.inkMuted }));
  indexBar.appendChild(c1);
  const c2 = makeAutoFrame({ dir: 'HORIZONTAL', px: 16, py: 14, stroke: HEX.border });
  c2.appendChild(makeText('ALL MEP ▾', { font: FONTS.monoSemi, size: 11, color: HEX.ink }));
  indexBar.appendChild(c2);
  indexBar.appendChild(makeButton('FIND MATCH ↗', 'yellow'));
  appendFill(heroLeft, indexBar);
  hero.appendChild(heroLeft);

  const heroPlate = makeAutoFrame({
    name: 'Documentary Site Plate',
    dir: 'VERTICAL',
    counterSizing: 'FIXED',
    width: 530,
    radius: 8,
    fill: HEX.white,
    stroke: HEX.ink,
  });
  heroPlate.clipsContent = true;
  const pHead = makeAutoFrame({ dir: 'HORIZONTAL', px: 16, py: 10, fill: HEX.ink, align: 'SPACE_BETWEEN' });
  pHead.appendChild(makeText('PLATE 01 · SITE MENTORSHIP', { font: FONTS.monoSemi, size: 10, color: HEX.yellow }));
  pHead.appendChild(makeText('LAGOS, NG', { font: FONTS.monoReg, size: 10, color: HEX.inkMuted }));
  appendFill(heroPlate, pHead);
  const pImg = makeAutoFrame({ dir: 'VERTICAL', primarySizing: 'FIXED', counterSizing: 'FIXED', width: 530, height: 340, fill: '#26282E' });
  appendFill(heroPlate, pImg);
  const pFoot = makeAutoFrame({ dir: 'HORIZONTAL', px: 16, py: 12, fill: HEX.white, align: 'SPACE_BETWEEN', crossAlign: 'CENTER' });
  pFoot.appendChild(makeText('From campus theory to mechanical risers on site', { font: FONTS.bodyBold, size: 12, color: HEX.ink }));
  pFoot.appendChild(makeButton('Join Free', 'ink'));
  appendFill(heroPlate, pFoot);
  hero.appendChild(heroPlate);
  appendFill(s1, hero);

  // Systems & Roster Preview
  const sysSec = makeAutoFrame({ dir: 'VERTICAL', px: 64, py: 48, gap: 24, fill: HEX.white });
  sysSec.appendChild(makeText('02 // Understand the three disciplines inside building services', { font: FONTS.displayBold, size: 28, color: HEX.ink }));
  const mRow = makeAutoFrame({ dir: 'HORIZONTAL', gap: 20 });
  SAMPLE_MENTORS.slice(0, 3).forEach((m, idx) => mRow.appendChild(makeMentorCardNode(m, idx, 420)));
  sysSec.appendChild(mRow);
  appendFill(s1, sysSec);

  // 02 · Onboarding & 18+ Gate
  const s2 = createScreenWrapper(page, '02 · 18+ Safeguarding Onboarding (1440px)', stepX, 1440, HEX.paper);
  appendFill(s2, makeLandingNavbar(1440));
  const authWrap = makeAutoFrame({ dir: 'VERTICAL', px: 420, py: 56, fill: HEX.paper });
  const authCard = makeAutoFrame({ dir: 'VERTICAL', counterSizing: 'FIXED', width: 600, p: 32, gap: 16, radius: 8, fill: HEX.white, stroke: HEX.ink });
  authCard.appendChild(makeText('Create your undergraduate profile', { font: FONTS.displayBold, size: 24, color: HEX.ink }));
  appendFill(authCard, makeButton('Continue with Google', 'outline'));
  const fields = makeAutoFrame({ dir: 'HORIZONTAL', gap: 10 });
  fields.appendChild(makeButton('Mechanical', 'outline'));
  fields.appendChild(makeButton('Electrical', 'ink'));
  fields.appendChild(makeButton('Plumbing', 'outline'));
  authCard.appendChild(fields);
  const gate = makeAutoFrame({ dir: 'VERTICAL', p: 16, gap: 6, radius: 6, fill: HEX.yellowSoft, stroke: HEX.border });
  gate.appendChild(makeText('☑ I confirm I am 18 years or older (university undergraduate)', { font: FONTS.bodyBold, size: 12.5, color: HEX.ink }));
  appendFill(authCard, gate);
  appendFill(authCard, makeButton('ENTER MENTOR ROSTER →', 'yellow'));
  authWrap.appendChild(authCard);
  appendFill(s2, authWrap);

  // 03 · Verified Roster Workspace
  const s3 = createScreenWrapper(page, '03 · Verified Roster Directory (1440px)', stepX * 2, 1440, HEX.paper);
  const ws3 = makeAutoFrame({ dir: 'HORIZONTAL', gap: 0 });
  ws3.appendChild(makeWorkspaceSidebar('Mentor roster'));
  const main3 = makeAutoFrame({ dir: 'VERTICAL', counterSizing: 'FIXED', width: 1200, p: 36, gap: 24 });
  main3.appendChild(makeText('Verified MEP Mentors', { font: FONTS.displayBold, size: 30, color: HEX.ink }));
  const row3a = makeAutoFrame({ dir: 'HORIZONTAL', gap: 20 });
  SAMPLE_MENTORS.slice(0, 3).forEach((m, i) => row3a.appendChild(makeMentorCardNode(m, i, 362)));
  main3.appendChild(row3a);
  const row3b = makeAutoFrame({ dir: 'HORIZONTAL', gap: 20 });
  SAMPLE_MENTORS.slice(3, 6).forEach((m, i) => row3b.appendChild(makeMentorCardNode(m, i + 3, 362)));
  main3.appendChild(row3b);
  ws3.appendChild(main3);
  appendFill(s3, ws3);

  // 04 · Practitioner Dossier Modal
  const s4 = createScreenWrapper(page, '04 · Practitioner Dossier Modal (1440px)', stepX * 3, 1440, HEX.paper);
  const modalBg = makeAutoFrame({ dir: 'VERTICAL', px: 280, py: 56, fill: '#E1E1DC' });
  const profModal = makeAutoFrame({ dir: 'VERTICAL', counterSizing: 'FIXED', width: 880, radius: 8, fill: HEX.white, stroke: HEX.ink });
  profModal.clipsContent = true;
  const banner = makeAutoFrame({ dir: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED', width: 880, height: 112, p: 24, fill: HEX.ink });
  banner.appendChild(makeText('PRACTITIONER DOSSIER // ELECTRICAL · COREN R.44812', { font: FONTS.monoSemi, size: 11, color: HEX.yellow }));
  profModal.appendChild(banner);
  const profBody = makeAutoFrame({ dir: 'VERTICAL', p: 32, gap: 16 });
  profBody.appendChild(makeText('Engr. Tunde Adebayo ✓', { font: FONTS.displayBold, size: 24, color: HEX.ink }));
  profBody.appendChild(makeText('Principal Electrical Engineer · Julius Berger Nigeria Plc', { font: FONTS.bodyMedium, size: 14, color: HEX.inkSecondary }));
  const reqBox = makeAutoFrame({ dir: 'VERTICAL', p: 20, gap: 12, radius: 6, fill: HEX.paper, stroke: HEX.border });
  reqBox.appendChild(makeText('1:1 Text Mentorship · 2 / 4 FILLED', { font: FONTS.monoSemi, size: 12, color: HEX.ink }));
  appendFill(reqBox, makeButton('Send Mentorship Request', 'ink'));
  appendFill(profBody, reqBox);
  appendFill(profModal, profBody);
  modalBg.appendChild(profModal);
  appendFill(s4, modalBg);

  // 05 · My Mentorships Workspace
  const s5 = createScreenWrapper(page, '05 · My Mentorships Workspace (1440px)', stepX * 4, 1440, HEX.paper);
  const ws5 = makeAutoFrame({ dir: 'HORIZONTAL', gap: 0 });
  ws5.appendChild(makeWorkspaceSidebar('My mentorships'));
  const main5 = makeAutoFrame({ dir: 'VERTICAL', counterSizing: 'FIXED', width: 1200, p: 36, gap: 20 });
  main5.appendChild(makeText('Hello, Chukwuemeka Obi', { font: FONTS.displayBold, size: 30, color: HEX.ink }));
  [
    ['Engr. Tunde Adebayo', 'Accepted', 'ACTIVE 18M AGO', 'Open chat ↗'],
    ['Engr. Chidinma Okafor', 'Pending', 'ACTIVE 2H AGO', 'LOCKED UNTIL ACCEPT'],
  ].forEach(([name, st, act, cta]) => {
    const row = makeAutoFrame({ dir: 'HORIZONTAL', p: 20, gap: 16, radius: 8, fill: HEX.white, stroke: HEX.border, align: 'SPACE_BETWEEN', crossAlign: 'CENTER' });
    const l = makeAutoFrame({ dir: 'VERTICAL', gap: 4 });
    l.appendChild(makeText(name, { font: FONTS.bodyBold, size: 15, color: HEX.ink }));
    l.appendChild(makeText(act, { font: FONTS.monoReg, size: 11, color: HEX.inkMuted }));
    row.appendChild(l);
    const r = makeAutoFrame({ dir: 'HORIZONTAL', gap: 12, crossAlign: 'CENTER' });
    r.appendChild(makeTag(st.toUpperCase(), st === 'Accepted' ? HEX.acceptedBg : HEX.pendingBg, st === 'Accepted' ? HEX.acceptedText : HEX.pendingText));
    r.appendChild(makeButton(cta, st === 'Accepted' ? 'ink' : 'outline'));
    row.appendChild(r);
    appendFill(main5, row);
  });
  ws5.appendChild(main5);
  appendFill(s5, ws5);

  // 06 · 1:1 Text Dispatch + Safety
  const s6 = createScreenWrapper(page, '06 · 1:1 Text Dispatch + Safety (1440px)', stepX * 5, 1440, HEX.paper);
  const ws6 = makeAutoFrame({ dir: 'HORIZONTAL', gap: 0 });
  ws6.appendChild(makeWorkspaceSidebar('1:1 Messages'));
  const main6 = makeAutoFrame({ dir: 'VERTICAL', counterSizing: 'FIXED', width: 1200, p: 36, gap: 16 });
  main6.appendChild(makeText('1:1 Messages', { font: FONTS.displayBold, size: 28, color: HEX.ink }));
  const chatBox = makeAutoFrame({ dir: 'VERTICAL', p: 24, gap: 16, radius: 8, fill: HEX.white, stroke: HEX.border });
  const cHead = makeAutoFrame({ dir: 'HORIZONTAL', align: 'SPACE_BETWEEN', crossAlign: 'CENTER' });
  cHead.appendChild(makeText('Engr. Tunde Adebayo · CONNECTED · ACTIVE 18M AGO', { font: FONTS.monoSemi, size: 12, color: HEX.ink }));
  const cSaf = makeAutoFrame({ dir: 'HORIZONTAL', gap: 8 });
  cSaf.appendChild(makeButton('Report', 'outline'));
  cSaf.appendChild(makeButton('Block', 'danger'));
  cHead.appendChild(cSaf);
  appendFill(chatBox, cHead);
  const b1 = makeAutoFrame({ dir: 'VERTICAL', p: 14, radius: 6, fill: HEX.ink });
  b1.appendChild(makeText('Which 2 software skills do MEP employers test during SIWES?', { font: FONTS.bodyRegular, size: 13, color: HEX.white }));
  chatBox.appendChild(b1);
  const b2 = makeAutoFrame({ dir: 'VERTICAL', p: 14, radius: 6, fill: HEX.paper, stroke: HEX.border });
  b2.appendChild(makeText('Master AutoCAD 2D layer discipline and Excel load schedules with diversity factors.', { font: FONTS.bodyRegular, size: 13, color: HEX.ink }));
  chatBox.appendChild(b2);
  appendFill(main6, chatBox);
  ws6.appendChild(main6);
  appendFill(s6, ws6);

  // 07 · Mentor Studio & Capacity
  const s7 = createScreenWrapper(page, '07 · Mentor Studio & Capacity (1440px)', stepX * 6, 1440, HEX.paper);
  const ws7 = makeAutoFrame({ dir: 'HORIZONTAL', gap: 0 });
  ws7.appendChild(makeWorkspaceSidebar('Studio home'));
  const main7 = makeAutoFrame({ dir: 'VERTICAL', counterSizing: 'FIXED', width: 1200, p: 36, gap: 20 });
  main7.appendChild(makeText('Engr. Tunde Adebayo · COREN R.44812', { font: FONTS.displayBold, size: 28, color: HEX.ink }));
  const reqCard = makeAutoFrame({ dir: 'HORIZONTAL', p: 20, gap: 16, radius: 8, fill: HEX.white, stroke: HEX.border, align: 'SPACE_BETWEEN', crossAlign: 'CENTER' });
  const rInfo = makeAutoFrame({ dir: 'VERTICAL', gap: 4 });
  rInfo.appendChild(makeText('Amina Yusuf · 500 Level Electrical · ABU Zaria', { font: FONTS.bodyBold, size: 15, color: HEX.ink }));
  rInfo.appendChild(makeText('“Seeking guidance on generator + ATS safety margins.”', { font: FONTS.bodyRegular, size: 13, color: HEX.inkSecondary }));
  reqCard.appendChild(rInfo);
  const rBtns = makeAutoFrame({ dir: 'HORIZONTAL', gap: 10 });
  rBtns.appendChild(makeButton('Accept', 'yellow'));
  rBtns.appendChild(makeButton('Decline', 'outline'));
  reqCard.appendChild(rBtns);
  appendFill(main7, reqCard);
  ws7.appendChild(main7);
  appendFill(s7, ws7);

  // 08 · Verification & Safety Ledger
  const s8 = createScreenWrapper(page, '08 · Verification & Safety Ledger (1440px)', stepX * 7, 1440, HEX.paper);
  const ws8 = makeAutoFrame({ dir: 'HORIZONTAL', gap: 0 });
  ws8.appendChild(makeWorkspaceSidebar('Verification & Safety'));
  const main8 = makeAutoFrame({ dir: 'VERTICAL', counterSizing: 'FIXED', width: 1200, p: 36, gap: 20 });
  main8.appendChild(makeText('Verification & Safety Console', { font: FONTS.displayBold, size: 28, color: HEX.ink }));
  const pendRow = makeAutoFrame({ dir: 'HORIZONTAL', p: 20, gap: 16, radius: 8, fill: HEX.white, stroke: HEX.border, align: 'SPACE_BETWEEN', crossAlign: 'CENTER' });
  const pInfo = makeAutoFrame({ dir: 'VERTICAL', gap: 4 });
  pInfo.appendChild(makeText('Engr. Adewale Bello · HVAC Commissioning Engineer', { font: FONTS.bodyBold, size: 15, color: HEX.ink }));
  pInfo.appendChild(makeText('Employer: Aces Building Technologies · COREN R.58440', { font: FONTS.bodyRegular, size: 12, color: HEX.inkSecondary }));
  pendRow.appendChild(pInfo);
  const pBtns = makeAutoFrame({ dir: 'HORIZONTAL', gap: 10 });
  pBtns.appendChild(makeButton('Approve', 'yellow'));
  pBtns.appendChild(makeButton('Reject', 'danger'));
  pendRow.appendChild(pBtns);
  appendFill(main8, pendRow);
  ws8.appendChild(main8);
  appendFill(s8, ws8);
}

function buildMobileScreens() {
  const page = getOrCreatePage('04 · Mobile Flows (390px)');
  const stepX = 460;

  const mobileSpecs = [
    ['M1 · Mobile Masthead & Match (390px)', 'Real engineering begins where lectures end.', 'FIND MATCH ↗'],
    ['M2 · Mobile 18+ Onboarding (390px)', 'Confirm 18+ Undergraduate & Pick MEP Track', 'ENTER ROSTER →'],
    ['M3 · Mobile Roster Directory (390px)', 'Verified MEP Practitioners · Filter M / E / P', 'VIEW DOSSIER'],
    ['M4 · Mobile Practitioner Dossier (390px)', 'Engr. Tunde Adebayo · 2/4 Filled', 'SEND REQUEST'],
    ['M5 · Mobile 1:1 Text Chat (390px)', 'CONNECTED · ACTIVE 18M AGO · REPORT / BLOCK', 'SEND'],
    ['M6 · Mobile Mentor Studio (390px)', 'Incoming Student Queue · Cap 2/4', 'ACCEPT'],
  ];

  mobileSpecs.forEach(([title, heading, cta], idx) => {
    const m = createScreenWrapper(page, title, idx * stepX, 390, HEX.paper);
    appendFill(m, makeLandingNavbar(390));
    const body = makeAutoFrame({ dir: 'VERTICAL', p: 20, gap: 16, fill: HEX.paper });
    appendTextFill(body, heading, { font: FONTS.displayBold, size: 22, lineHeight: 26, color: HEX.ink });
    body.appendChild(makeMentorCardNode(SAMPLE_MENTORS[idx % SAMPLE_MENTORS.length], idx, 350));
    appendFill(body, makeButton(cta, 'yellow'));
    appendFill(m, body);
  });
}

figma.ui.onmessage = async (msg) => {
  if (msg.type !== 'generate-circuit') return;
  try {
    await initFonts();
    const opts = msg.options || {};

    if (opts.styles) {
      figma.ui.postMessage({ type: 'progress', text: 'Registering Paint, Text & Effect Styles + Foundations...' });
      registerStyles();
      buildCoverPage();
      buildFoundationsPage();
    }
    if (opts.components) {
      figma.ui.postMessage({ type: 'progress', text: 'Generating Variant Component Sets...' });
      buildComponentsPage();
    }
    if (opts.desktop) {
      figma.ui.postMessage({ type: 'progress', text: 'Generating 8 Desktop 1440px Screens...' });
      buildDesktopScreens();
    }
    if (opts.mobile) {
      figma.ui.postMessage({ type: 'progress', text: 'Generating 6 Mobile 390px Screens...' });
      buildMobileScreens();
    }

    figma.ui.postMessage({
      type: 'done',
      text: 'Done! Generated The Circuit Swiss Architectural Atelier Design System & Screens.',
    });
  } catch (err) {
    figma.ui.postMessage({
      type: 'error',
      text: err && err.message ? err.message : String(err),
    });
  }
};
