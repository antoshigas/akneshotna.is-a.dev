/* ---------- Content ---------- */

const NAME = 'Anton Kurnickij';
const ROLE = 'full-stack web developer, Germany.';
const BIO = 'Builds web apps, APIs and mobile apps: PHP and Laravel on the back end, '
  + 'TypeScript and Vue on the front end, Kotlin on mobile. Master of Science and '
  + 'Engineer in Information Technology, PHP since university. '
  + 'Codes with and without AI, prefers Claude and GLM.';
const LINKS = [
  { href: 'https://github.com/antoshigas', text: 'github.com/antoshigas' },
  { href: 'https://www.linkedin.com/in/antonkurnickij/', text: 'linkedin.com/in/antonkurnickij' },
  { href: 'mailto:akneshotna+dev@gmail.com', text: 'akneshotna+dev@gmail.com' },
];

const MAX_COLUMNS = 80;
const PROSE_COLUMNS = 72;

/* ---------- Tokens and lines ---------- */

type TokenClass = 'keyword' | 'type' | 'fn' | 'tag' | 'plain' | 'frame' | 'doc' | 'break';

interface Token {
  readonly cls: TokenClass;
  readonly text: string;
  readonly href?: string;
}

type Line = readonly Token[];

const token = (cls: TokenClass, text: string, href?: string): Token => (href ? { cls, text, href } : { cls, text });
const kw = (text: string) => token('keyword', text);
const typeName = (text: string) => token('type', text);
const plain = (text: string) => token('plain', text);
// A break opportunity: on narrow screens the command wraps before the arrow.
const softBreak = () => token('break', '');
const frame = (text: string) => token('frame', text);
const docLine = (cls: TokenClass, text: string): Line => [frame(' * '), token(cls, text)];

function wrap(text: string, width: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? line + ' ' + word : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function headerLines(columns: number): readonly Line[] {
  const summary = ' \u2014 ' + ROLE;
  if (columns >= 3 + NAME.length + summary.length) {
    return [[frame(' * '), token('doc', NAME + summary)]];
  }
  return [docLine('doc', NAME), docLine('doc', ROLE)];
}

function codeLines(columns: number): readonly Line[] {
  const prose = Math.min(columns, PROSE_COLUMNS) - 3;
  return [
    [kw('<?php')],
    [],
    [token('fn', 'declare'), plain('(strict_types=1);')],
    [],
    [kw('namespace'), plain(' '), typeName('Kurnickij'), plain(';')],
    [],
    [frame('/**')],
    ...headerLines(columns),
    [frame(' *')],
    ...wrap(BIO, prose).map((line) => docLine('doc', line)),
    [frame(' *')],
    ...LINKS.map(({ href, text }) => [frame(' * '), token('tag', '@link'), plain(' '), token('plain', text, href)]),
    [frame(' */')],
    [kw('final'), plain(' '), kw('class'), plain(' '), typeName('Anton')],
    [plain('{')],
    [plain('    '), kw('public'), plain(' '), kw('function'), plain(' '), token('fn', 'summon'), plain('(): '), typeName('ElePHPant')],
    [plain('    {')],
    [plain('        '), kw('return'), plain(' '), kw('new'), plain(' '), typeName('ElePHPant'), plain('();')],
    [plain('    }')],
  ];
}

// The second file: how the page is made, in the same form.
const COLOPHON = 'One TypeScript file: no frameworks, no cookies, no tracking.';
const REPOSITORY = { href: 'https://github.com/antoshigas/akneshotna.is-a.dev', text: 'github.com/antoshigas/akneshotna.is-a.dev' };

function colophonLines(columns: number, particles: number): readonly Line[] {
  const prose = Math.min(columns, PROSE_COLUMNS) - 3;
  const count = particles.toLocaleString('en-US');
  // On narrow screens the repository link drops its host so the line does not overflow.
  const repository = ' * @link '.length + REPOSITORY.text.length <= columns ? REPOSITORY.text : REPOSITORY.text.replace('github.com/', '');
  return [
    [kw('<?php')],
    [],
    [token('fn', 'declare'), plain('(strict_types=1);')],
    [],
    [kw('namespace'), plain(' '), typeName('Kurnickij'), plain(';')],
    [],
    [frame('/**')],
    docLine('doc', 'The elephant behind the terminal.'),
    [frame(' *')],
    ...wrap(count + ' particles sampled along SVG paths and drawn on a canvas.', prose).map((line) => docLine('doc', line)),
    ...wrap(COLOPHON, prose).map((line) => docLine('doc', line)),
    [frame(' *')],
    [frame(' * '), token('tag', '@link'), plain(' '), token('plain', repository, REPOSITORY.href)],
    [frame(' */')],
    [kw('final'), plain(' '), kw('class'), plain(' '), typeName('ElePHPant'), plain(' '), kw('implements'), plain(' '), typeName('\\Stringable')],
    [plain('{')],
    [plain('    '), kw('public'), plain(' '), kw('function'), plain(' '), token('fn', '__toString'), plain('(): '), kw('string')],
    [plain('    {')],
    [plain('        $canvas = '), kw('new'), plain(' '), typeName('Canvas'), plain('();')],
    [plain('        '), kw('foreach'), plain(' ($this->'), token('fn', 'outline'), plain('() '), kw('as'), plain(' $dot) {')],
    [plain('            $canvas->'), token('fn', 'plot'), plain('($dot);')],
    [plain('        }')],
    [plain('        '), kw('return'), plain(' ('), kw('string'), plain(') $canvas;')],
    [plain('    }')],
  ];
}

const CLOSING_LINES: readonly Line[] = [[plain('}')]];

// The terminal: printing the elephant summons it, clearing brings the code back.
const RUN_COMMAND: readonly Line[] = [[plain("php -r '"), kw('echo'), plain(' '), kw('new'), plain(' '), typeName('Kurnickij\\Anton'), plain('()'), softBreak(), plain('->'), token('fn', 'summon'), plain("();'")]];
const CLEAR_COMMAND: readonly Line[] = [[plain('clear')]];

/* ---------- Elements ---------- */

function element<T extends HTMLElement>(id: string, kind: new () => T): T {
  const el = document.getElementById(id);
  if (!(el instanceof kind)) throw new Error(el ? '#' + id + ' is not a ' + kind.name : 'Missing #' + id);
  return el;
}

const pre = element('code', HTMLPreElement);
const tabs = [...document.querySelectorAll<HTMLButtonElement>('button.tab')];
const terminal = element('terminal', HTMLButtonElement);
const command = element('command', HTMLSpanElement);
const hint = element('hint', HTMLSpanElement);
const position = element('position', HTMLSpanElement);
const source = document.createElement('span');
const cursor = document.createElement('span');
const closing = document.createElement('span');
const canvas = document.createElement('canvas');

cursor.className = 'cursor';
canvas.className = 'elephant';
canvas.setAttribute('aria-hidden', 'true');
canvas.hidden = true;

function tokenElement({ cls, text, href }: Token): HTMLElement {
  if (cls === 'break') return document.createElement('wbr');
  let el: HTMLElement;
  if (href) {
    const link = document.createElement('a');
    link.href = href;
    if (!href.startsWith('mailto:')) link.rel = 'me';
    el = link;
  } else {
    el = document.createElement('span');
  }
  el.className = cls;
  el.textContent = text;
  return el;
}

function render(container: HTMLElement, tokenLines: readonly Line[]): void {
  container.replaceChildren();
  tokenLines.forEach((tokens, index) => {
    for (const t of tokens) container.append(tokenElement(t));
    if (index < tokenLines.length - 1) container.append('\n');
  });
}

/* ---------- Layout ---------- */

const FILES = ['anton', 'elephpant'] as const;
type FileName = (typeof FILES)[number];

function isFileName(value: string | undefined): value is FileName {
  return FILES.some((name) => name === value);
}

interface Layout {
  columns: number;
  file: FileName;
  lines: readonly Line[];
}

const layout: Layout = { columns: 0, file: 'anton', lines: [] };

function fileName(tab: HTMLButtonElement): FileName {
  const name = tab.dataset['file'];
  if (!isFileName(name)) throw new Error('Unknown file: ' + name);
  return name;
}

function fileLines(name: FileName, columns: number): readonly Line[] {
  return name === 'anton' ? codeLines(columns) : colophonLines(columns, scene.particles());
}

function measureColumnWidth(): number {
  const probe = document.createElement('span');
  probe.textContent = '0'.repeat(40);
  probe.style.visibility = 'hidden';
  pre.appendChild(probe);
  const width = probe.getBoundingClientRect().width / 40;
  pre.removeChild(probe);
  return width;
}

function fittingColumns(): number {
  const style = getComputedStyle(pre);
  const paddingX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  const available = document.documentElement.clientWidth - paddingX;
  // One column is kept free for the cursor at the end of the longest line.
  return Math.min(MAX_COLUMNS, Math.floor(available / measureColumnWidth()) - 1);
}

// Builds the lines for the current viewport and reserves the final box,
// so the page does not jump while the code is being typed.
function build(): boolean {
  const columns = fittingColumns();
  if (columns === layout.columns) return false;
  layout.columns = columns;
  layout.lines = fileLines(layout.file, columns);

  // The box is sized for Anton.php, the longer of the two files.
  const all = [...(layout.file === 'anton' ? layout.lines : codeLines(columns)), ...CLOSING_LINES];
  const longest = Math.max(...all.map((line) => line.reduce((n, t) => n + t.text.length, 0)));
  const style = getComputedStyle(pre);
  const paddingX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  const paddingY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
  // One extra column keeps the cursor inside the box on the longest line;
  // rounding must not push the box past the viewport.
  const width = Math.ceil((longest + 1) * measureColumnWidth() + paddingX);
  pre.style.width = Math.min(width, document.documentElement.clientWidth) + 'px';
  pre.style.minHeight = Math.ceil(all.length * parseFloat(style.lineHeight) + paddingY) + 'px';
  return true;
}

/* ---------- Typing ---------- */

// The class and the closing brace are typed in order. The brace has its own
// container so the cursor can rest after it before it moves to the prompt.
// The command is not typed: it is pasted into the terminal afterwards.
interface Segment {
  readonly container: HTMLElement;
  readonly lines: readonly Line[];
  readonly newline: boolean;
}

function segments(): Segment[] {
  return [
    { container: source, lines: layout.lines, newline: true },
    { container: closing, lines: CLOSING_LINES, newline: false },
  ];
}

interface Typing {
  segment: number;
  line: number;
  token: number;
  char: number;
  column: number;
  element: HTMLElement | null;
  done: boolean;
}

const typing: Typing = { segment: 0, line: 0, token: 0, char: 0, column: 1, element: null, done: false };

function delay(cls: TokenClass): number {
  const comment = cls === 'doc' || cls === 'frame';
  return comment ? 2 + Math.random() * 5 : 6 + Math.random() * 12;
}

function typeNext(): void {
  if (typing.done) return;
  const parts = segments();
  const part = parts[typing.segment];
  if (!part) {
    finish();
    return;
  }

  const { container, lines, newline } = part;
  if (typing.line === 0 && typing.token === 0 && typing.char === 0) container.after(cursor);

  const tokens = lines[typing.line];
  if (!tokens) {
    typing.segment += 1;
    typing.line = 0;
    // A longer rest after the last brace, before the cursor moves to the prompt.
    setTimeout(typeNext, typing.segment < parts.length ? 70 : 500);
    return;
  }

  const t = tokens[typing.token];
  if (!t) {
    if (newline || typing.line < lines.length - 1) container.append('\n');
    typing.line += 1;
    typing.token = 0;
    typing.char = 0;
    typing.column = 1;
    typing.element = null;
    setTimeout(typeNext, tokens.length ? 55 : 30);
    return;
  }

  if (!typing.element) {
    typing.element = tokenElement({ ...t, text: '' });
    container.append(typing.element);
  }
  typing.element.textContent += t.text.charAt(typing.char);
  typing.char += 1;
  typing.column += 1;
  showPosition(parts.slice(0, typing.segment).reduce((n, part) => n + part.lines.length, 0) + typing.line + 1, typing.column);
  if (typing.char >= t.text.length) {
    typing.token += 1;
    typing.char = 0;
    typing.element = null;
  }
  setTimeout(typeNext, delay(t.cls));
}

const MODIFIER_KEYS = ['Shift', 'Control', 'Alt', 'Meta', 'Tab'];

function skipTyping(event: Event): void {
  if (typing.done) return;
  if (event.target instanceof Element && event.target.closest('a')) return;
  if (event instanceof KeyboardEvent && MODIFIER_KEYS.includes(event.key)) return;
  finish();
}

function finish(): void {
  typing.done = true;
  removeEventListener('pointerdown', skipTyping);
  removeEventListener('keydown', skipTyping);

  build();
  renderAll();
  document.body.append(canvas);
  // Sample the artwork and measure the characters after the first paint,
  // so the first tap starts the animation at once.
  requestAnimationFrame(() => setTimeout(scene.prepare, 0));

  // The cursor moves to the empty prompt; a moment later the command is pasted in.
  // The wait also keeps a tap that only skipped the typing from running the command.
  command.after(cursor);
  setTimeout(() => {
    setCommand(false);
    command.classList.add('pasted');
    terminal.disabled = false;
    tabs.forEach((tab) => { tab.disabled = false; });
  }, reducedMotion.matches ? 0 : 350);
  tabs.forEach((tab) => {
    tab.addEventListener('click', (event) => {
      if (event.detail) tab.blur();
      openFile(fileName(tab));
    });
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const next = tabs[(tabs.indexOf(tab) + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      if (!next) return;
      next.focus();
      openFile(fileName(next));
    });
  });
  terminal.addEventListener('click', (event) => {
    // A pointer click leaves no focus ring behind; keyboard focus stays visible.
    if (event.detail) terminal.blur();
    scene.toggle();
  });
  addEventListener('keydown', (event) => {
    if (terminal.disabled || event.target instanceof HTMLAnchorElement) return;
    const interrupt = event.key === 'Escape' || (event.key === 'c' && event.ctrlKey);
    // Enter on a focused tab belongs to the tab.
    const onTab = event.target instanceof HTMLButtonElement && event.target !== terminal;
    if ((event.key === 'Enter' && !onTab) || (interrupt && scene.summoned)) {
      event.preventDefault();
      scene.toggle();
    }
  });
}

function renderAll(): void {
  render(source, layout.lines);
  source.append('\n');
  render(closing, CLOSING_LINES);
  showPosition(layout.lines.length + CLOSING_LINES.length, 2);
}

// Switching files is instant, as in an editor. A summoned elephant is dismissed first.
function openFile(name: FileName): void {
  if (name === layout.file) return;
  if (scene.summoned) scene.toggle();
  layout.file = name;
  layout.lines = fileLines(name, layout.columns);
  tabs.forEach((tab) => tab.setAttribute('aria-selected', String(fileName(tab) === name)));
  renderAll();
  scene.refresh();
}

function showPosition(line: number, column: number): void {
  position.textContent = line + ':' + column;
}

function setCommand(summoned: boolean): void {
  render(command, summoned ? CLEAR_COMMAND : RUN_COMMAND);
  // The Enter cue has done its job once the command has run.
  if (summoned) hint.remove();
  terminal.setAttribute('aria-label', summoned ? 'Clear the terminal and show the code' : 'Run the command and summon the elephant');
}

/* ---------- The elephant ---------- */

// The outlines and folds are sampled at equal distances along each curve.
interface Particle {
  readonly x: number;
  readonly y: number;
  readonly color: string;
  readonly size: number;
  readonly delay: number;
  readonly arc: number;
  readonly phase: number;
  // Where the particle starts: the centre of a character of the code.
  sx: number;
  sy: number;
}

function elephant(): Particle[] {
  const points: Particle[] = [];
  const SVG = 'http://www.w3.org/2000/svg';
  // The paths are measured inside the document: a detached path has no length in some engines.
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.style.width = svg.style.height = '0';
  document.body.append(svg);

  function trace(d: string, color = '#4ade80', size = 2, spacing = 2.6): void {
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('d', d);
    svg.append(path);
    const length = path.getTotalLength();
    for (let i = 0; i < length; i += spacing) {
      const { x, y } = path.getPointAtLength(i);
      points.push({
        x, y, color, size,
        delay: Math.random() * .23,
        arc: (Math.random() - .5) * 230,
        phase: Math.random() * Math.PI * 2,
        sx: 0,
        sy: 0,
      });
    }
  }

  const ice = '#bbf7d0';
  const mint = '#86efac';
  const dim = '#15803d';

  // Far legs, belly and tail
  trace('M219 213 Q215 249 239 280 Q241 290 211 285 M354 212 Q337 240 346 274 Q348 289 286 282 Q280 276 290 264 L302 226', dim);
  trace('M216 207 Q286 246 354 211');
  trace('M422 82 C471 122 432 198 474 226 Q456 224 450 203', dim);

  // Back and weight-bearing legs
  trace('M252 47 C296 31 387 18 424 86 C455 143 409 199 421 273 Q433 296 410 296 L358 296 Q342 294 356 274 Q365 246 348 197 Q329 160 365 129');
  trace('M141 179 Q167 215 145 277 Q126 300 154 300 L203 300 Q221 298 207 277 Q198 245 218 195');
  for (const x of [144, 355]) {
    for (let i = 0; i < 3; i++) {
      trace('M' + (x + i * 16) + ' ' + (x === 144 ? 298 : 294) + ' q5 -17 14 0', ice, 1.6);
    }
  }
  for (let i = 1; i <= 8; i++) {
    trace('M308 ' + (44 + i * 4) + ' C400 ' + (5 + i * 10) + ' ' + (462 - i * 6) + ' 105 ' + (418 - i * 5) + ' ' + (194 - i * 6), dim, 1.3, 4);
    trace('M' + (152 + i * 5) + ' 270 q7 -30 2 -53', dim, 1.2, 4);
    trace('M' + (364 + i * 5) + ' 188 q10 40 7 82', dim, 1.2, 4);
  }

  // Forehead and upturned trunk
  trace('M205 41 C156 12 110 44 106 108 C98 162 89 206 63 195 Q42 187 49 146 Q40 137 25 144 C8 231 88 269 126 186 L135 169', ice, 2.4);
  trace('M25 144 Q36 153 49 146', ice);
  for (let i = 1; i <= 5; i++) {
    trace('M' + (25 + 4 * i) + ' 155 C' + (14 + 6 * i) + ' ' + (228 - i * 6) + ' ' + (87 + i * 2) + ' ' + (260 - i * 9) + ' ' + (123 - i * 4) + ' 157', '#22c55e', 1.45, 3.8);
  }
  trace('M111 128 l13 4 M107 139 l12 4 M104 151 l9 3 M100 162 l8 3', ice, 1.4);
  trace('M126 94 Q139 84 152 94', dim);
  trace('M131 106 Q140 96 149 106 Q140 117 131 106 M139 104 l2 4', mint, 2.6, 1.6);
  trace('M148 143 Q135 172 82 164 Q122 194 155 154', mint, 2.2, 2);
  trace('M139 171 Q162 193 186 166', ice);

  // Fan of nested contours around the ear
  trace('M174 122 C139 41 236 11 293 76 C319 109 268 189 219 196 Q187 198 181 146', ice, 2.5);
  for (let i = 1; i <= 7; i++) {
    trace('M' + (174 + i * 3) + ' 105 C' + (152 + i * 5) + ' ' + (36 + i * 6) + ' ' + (244 - i * 2) + ' ' + (22 + i * 6) + ' ' + (292 - i * 4) + ' ' + (82 + i * 2) + ' Q' + (302 - i * 5) + ' ' + (147 - i * 2) + ' 221 ' + (193 - i * 5) + ' Q201 ' + (198 - i * 5) + ' ' + (185 + i * 3) + ' 145', '#16a34a', 1.4, 3.4);
  }
  for (const x of [198, 246]) {
    trace('M' + x + ' 138 l6 -30 h10 q12 0 7 12 q-3 7 -19 6', mint, 2.8, 1.6);
  }
  trace('M224 126 l6 -28 M228 109 q17 -5 14 5 l-3 12', mint, 2.8, 1.6);

  svg.remove();
  return points;
}

/* ---------- Code to particles and back ---------- */

const ART = { width: 500, height: 320, margin: 10, maxScale: 1.45 };

interface Point {
  readonly x: number;
  readonly y: number;
}
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

interface Scene {
  prepare(): void;
  toggle(): void;
  refresh(): void;
  particles(): number;
  readonly summoned: boolean;
}

const scene: Scene = (() => {
  let ctx: CanvasRenderingContext2D | null = null;
  let points: Particle[] = [];
  let origins: Point[] = [];
  let progress = 0;
  let summoned = false;
  let rafId = 0;
  let last = 0;

  // One Range per visible character: the particles start from these positions.
  function measureChars(): void {
    const chars: Range[] = [];
    const range = document.createRange();
    for (const node of source.children) {
      const text = node.firstChild;
      if (!(text instanceof Text)) continue;
      for (let i = 0; i < text.length; i++) {
        if (text.data.charAt(i) === ' ') continue;
        range.setStart(text, i);
        range.setEnd(text, i + 1);
        chars.push(range.cloneRange());
      }
    }
    // Character centres relative to the code box, so scrolling cannot shift them.
    const box = pre.getBoundingClientRect();
    origins = chars.map((r) => {
      const rect = r.getBoundingClientRect();
      return { x: rect.left + rect.width / 2 - box.left, y: rect.top + rect.height / 2 - box.top };
    });
  }

  function prepare(): void {
    if (ctx) return;
    ctx = canvas.getContext('2d');
    points = elephant();
    measureChars();
  }

  // The elephant is centred in the code area; the canvas covers the page down to its bottom edge.
  function place(): void {
    if (!ctx) return;
    const width = document.documentElement.clientWidth;
    const area = pre.getBoundingClientRect();
    const bottom = Math.max(1, area.bottom);

    const scale = Math.min(area.width / (ART.width + 2 * ART.margin), area.height / (ART.height + 2 * ART.margin), ART.maxScale);
    const ratio = Math.min(devicePixelRatio, 2);
    const left = area.left + (area.width - ART.width * scale) / 2;
    const top = area.top + (area.height - ART.height * scale) / 2;

    canvas.width = width * ratio;
    canvas.height = bottom * ratio;
    canvas.style.width = width + 'px';
    canvas.style.height = bottom + 'px';
    ctx.setTransform(scale * ratio, 0, 0, scale * ratio, left * ratio, top * ratio);

    points.forEach((p, i) => {
      const origin = origins[i % origins.length];
      if (!origin) return;
      p.sx = (area.left + origin.x - left) / scale;
      p.sy = (area.top + origin.y - top) / scale;
    });
  }

  function draw(now: number): void {
    if (!ctx) return;
    const dt = Math.max(0, Math.min(50, now - last));
    last = now;
    progress = reducedMotion.matches
      ? Number(summoned)
      : Math.max(0, Math.min(1, progress + dt / (summoned ? 1550 : -1100)));
    const opacity = String(Math.max(0, 1 - progress * 4));
    source.style.opacity = opacity;
    closing.style.opacity = opacity;
    canvas.hidden = !progress;
    if (!progress) return;

    ctx.save();
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    const time = reducedMotion.matches ? 0 : now / 1000;
    const breath = Math.sin(time * 2);
    for (const p of points) {
      const t = Math.max(0, Math.min(1, (progress - p.delay) / .77));
      if (!t) continue;
      const u = t * t * (3 - 2 * t);
      const sweep = 4 * u * (1 - u);
      const lift = Math.max(0, 1 - p.x / 110) ** 2;
      const x = p.sx + (p.x - p.sx) * u + sweep * p.arc;
      const y = p.sy + (p.y - p.sy) * u - sweep * (48 + p.arc * .55)
        + u * (lift * 22 * Math.sin(time * 2.6) - breath * 3 * Math.max(0, 1 - p.y / 250));
      const size = p.size * (1 + .18 * Math.sin(time * 3 + p.phase));
      ctx.globalAlpha = Math.min(1, t * 5) * (.84 + .16 * Math.cos(time * 2 + p.phase));
      ctx.fillStyle = p.color;
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
    }
    if (!reducedMotion.matches) rafId = requestAnimationFrame(draw);
  }

  function play(): void {
    cancelAnimationFrame(rafId);
    last = performance.now();
    draw(last + 1);
  }

  function toggle(): void {
    prepare();
    if (!ctx) return;
    summoned = !summoned;
    setCommand(summoned);
    // The faded code must not stay focusable or clickable behind the elephant.
    source.inert = closing.inert = summoned;
    if (summoned) place();
    play();
  }

  // Called after the code has been rebuilt for a new viewport.
  function refresh(): void {
    if (ctx) measureChars();
    if (progress) {
      place();
      play();
    }
  }

  reducedMotion.addEventListener('change', () => { if (ctx) play(); });

  return {
    prepare,
    toggle,
    refresh,
    particles(): number { prepare(); return points.length; },
    get summoned(): boolean { return summoned; },
  };
})();

/* ---------- Start ---------- */

pre.append(source, cursor, closing);
build();

let resizeFrame = 0;
addEventListener('resize', () => {
  if (!typing.done || resizeFrame) return;
  resizeFrame = requestAnimationFrame(() => {
    resizeFrame = 0;
    if (build()) renderAll();
    scene.refresh();
  });
});

addEventListener('pointerdown', skipTyping);
addEventListener('keydown', skipTyping);
if (location.hash === '#skip' || reducedMotion.matches) {
  finish();
} else {
  setTimeout(typeNext, 400);
}
