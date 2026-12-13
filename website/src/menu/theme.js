// Geometry and colours of the menu, taken from the game's own renderer. The names are the C++ names
// so both can be compared line by line:
//   menu/include/vice_ui.hpp      the shape of sidebar, panel and info card
//   menu/include/render_ipc.hpp   where those three sit on the screen
//   menu/render/vice_ui.cpp       the drawing itself (colours, paddings, row layout)
//
// Units. The game draws the menu in "units" of 2 screen pixels at 4K, so one unit is one pixel of a
// 1920 x 1080 picture. The page uses the same unit: the stage below is 1920 x 1080 units and is
// scaled to the window as a whole. Text, icons and borders are vectors, so that stays sharp.

export const STAGE = { w: 1920, h: 1080 }

// --- the three canvases on the stage ------------------------------------------------------------
// render_ipc.hpp gives these in 4K pixels: kSideX 80, kSideY 416, kMenuOx/kMenuOy, kCardX, kCardY.
export const SIDE_CANVAS = { x: 40, y: 208, w: 274, h: 668 }
export const PANEL_CANVAS = { x: 290, y: 296, w: 444, h: 592 }
export const CARD_CANVAS = { x: 718, y: 408, w: 274, h: 280 }

// The whole menu's outline on the stage, used to keep it on screen while it is dragged.
export const MENU_BOUNDS = { left: 40, right: 992, top: 208, bottom: 888 }

// --- sidebar, in its canvas (vice_ui.hpp kGlass*, kLogo*, kNav*) --------------------------------
export const GLASS = { x: 14, y: 68, w: 236, h: 580, r: 16 }
// DrawLogo puts the mark at kLogoX/kLogoY and the asset carries kLogoPad (24 px = 12 units) around it.
export const LOGO = { x: 2, y: 0, w: 270, h: 228.5 }
// DrawWelcome: bottom left of the glass, 472 x 178 px.
export const WELCOME = { x: 14, y: 559, w: 236, h: 89 }
export const NAV = {
  y: 262,          // kNavY: centre of the first category
  pitch: 28,       // kNavPitch
  x: 24,           // kNavX: left edge of the selected pill
  right: 240,      // x1 - 10 in DrawSidebarRef
  h: 28,           // the pill is cy - 14 .. cy + 14
  iconX: 34,       // x0 + 20
  textX: 64,       // x0 + 50
  textRight: 224,  // x1 - 26
  dotX: 229,       // x1 - 21, the amber dot of a category that has something switched on
  headY: 225,      // kNavY - 37: the "L1 / R1" line
}

// --- panel, in its canvas (kPanel*, and the geometry block of vice_ui.cpp) ----------------------
export const PANEL = {
  x: 0, y: 11, w: 430, h: 533, r: 16,  // kPanelTop = kPanelY - kMenuOy = 11
  headerH: 98,                          // kHeaderH
  padL: 22, padR: 24,                   // kPadL, kPadR
  headX: 26,                            // kHeadX: where the header's texts start
  rowH: 44, secH: 28, keysH: 31,        // kRowH, kSecH, kKeysH
  contentPadY: 6,                       // kContentPadY
  innerX: 12,                           // kInnerX: rows that belong to an open fold move in
  textX: 56,                            // kTextX: the row's title
  iconU: 20,                            // kIconU
  pagerH: 32,                           // kPagerH
  azH: 36,                              // kAzBarH
  scrollFadeH: 28,                      // kScrollFadeH
  pillX0: 10, pillX1: 415,              // barX0, barX1 = W - 15
  rightPad: 14,                         // kRightPad: where a row's controls end
  sliderW: 64,                          // kSliderW
  keysX: 26,                            // kKeysX
  promptGap: 11, promptIcon: 5,         // kPromptGap, kPromptIcon
}
export const PANEL_CARD_H = PANEL.y + PANEL.h   // 544, the bottom edge of the glass (L.cardH)
export const PANEL_PAGER_TOP = PANEL_CARD_H - PANEL.pagerH   // 512 (L.descTop)
export const PANEL_BODY_BOT = PANEL_PAGER_TOP - 6            // 506 (L.bodyBot)
export const PANEL_HEADER_BOT = PANEL.y + PANEL.headerH      // 109 (L.headerH)
// Controls end here, measured from the panel's right edge: barX1 - kRightPad = 401.
export const PANEL_CTRL_RIGHT = PANEL.w - (PANEL.pillX1 - PANEL.rightPad)

// --- info card, in its canvas (kCardGlass*, kCardDock*, kPreviewBox*) ---------------------------
export const CARD = {
  x: 28, y: 8, w: 232, h: 254, r: 14,
  dockY: 126, dockH: 14, dockFlare: 4,
  pic: { x: 36, y: 16, w: 216, h: 120 },
  textX: 40,     // x0 + 12
  textRight: 248,  // x1 - 12
  barX: 146,     // x0 + 118: where the rating bars start
}

// --- type ----------------------------------------------------------------------------------------
// The menu's own fonts (menu/scripts/font_ext.py OWN) are baked at the size they are shown at, in
// 4K pixels; half of that is the size in units. Vice's own fonts (Title, Small, Cond) likewise.
export const FONT = {
  head:  { family: 'GTM Nunito', weight: 800, size: 22.5, cell: 30 },  // F_HEAD: page title
  item:  { family: 'GTM Nunito', weight: 650, size: 16.5, cell: 22 },  // F_ITEM: a row's label
  nav:   { family: 'GTM Nunito', weight: 600, size: 15,   cell: 20 },  // F_NAV: everything smaller
  title: { family: 'GTM Nunito', weight: 500, size: 18,   cell: 24 },  // F_TITLE: the FPS box
  small: { family: 'GTM Nunito', weight: 500, size: 13.5, cell: 18 },  // F_SMALL
  cond:  { family: 'GTM Sofia',  weight: 700, size: 17,   cell: 22 },  // F_COND: the button legend
}

// --- colours (the Rgb(...) constants at the top of vice_ui.cpp) ---------------------------------
export const COL = {
  bgTop: '24,12,25',       // kBgTop:  the glass gradient, top
  bgBot: '10,7,14',        // kBgBot:  and bottom
  tint: 238 / 255,         // kTintA:  how much of the glass is gradient and not the game behind it
  accent: '#ff188b',       // kAccent
  accentDark: '#b9005e',   // kAccentDark
  neon: '#ff2860',         // kNeon: the sidebar's frame
  selL: '#840852',         // kSelL: the selected row, left
  selR: '#42082e',         // kSelR: and right
  textLight: '#f2f1f7',    // kTextLight
  textDim: '#9896a8',      // kTextDim
  textTitle: '#f8f7fc',    // kTitleCol
  textDark: '#fff8fd',     // kTextDark: the label of the selected row
  amber: '#f0c45a',        // kAmber: the dot on a category that has something on
  shadow: '#08070c',       // kShadow
  navSelA: '#e81258',      // the selected category, left  (232, 18, 88)
  navSelB: '#700a3a',      // and right                    (112, 10, 58)
  navSelRim: '#ff6894',    // its neon line                (255, 104, 148)
  toggleOff: '#403b46',    // a switch that is off         (64, 59, 70)
  knobOff: '#c2bec7',      // its knob                     (194, 190, 199)
  white: '#ffffff',
}

// The glass: CardGrad over the blurred game picture, at kTintA. One gradient spans sidebar and
// panel together, from the top of the sidebar's glass down over its full height.
export const glassFill = `linear-gradient(to bottom, rgba(${COL.bgTop},${COL.tint}), rgba(${COL.bgBot},${COL.tint}))`

// Glow, drop shadow and the neon line, as ShapeEdge and NeonFrame draw them
// (kShadowX 2, kShadowY 6, kShadowR 12, kShadowA 0.62, kGlowR 10).
export const shadow = (rgb, glow, line, inner) => [
  '2px 6px 12px rgba(4,2,6,0.62)',
  `0 0 10px ${glow}`,
  `inset 0 0 0 1px ${rgb}`,
  `inset 0 0 ${inner}px ${line}`,
].join(', ')

// --- choices of this replica ----------------------------------------------------------------------
// The reference picture (menu/assets/art/layout_reference.jpeg) gives every row a second, smaller
// line with its explanation. The PS5 build does not draw it yet ("Not done" in menu/README.md) and
// shows the explanation in the header instead, so the page does the same. Set this to true to get
// the reference's two-line rows; nothing else has to change.
export const ROW_SUBTITLE = false
