/* The isometric stage: SVG scene rendered with the Web Animations API (enter/exit/draw) and one
   requestAnimationFrame loop (camera tween + travelling packets). */
(function () {
  const { esc, svgGlyph } = window.Brain;
  const { buildPacketRoute } = window.BrainStageMath;
  const NS = 'http://www.w3.org/2000/svg';

  const TIMING = { exit: 0.42, move: 0.82, enter: 0.68, stagger: 0.13, draw: 0.56 };
  const EASE_OUT = 'cubic-bezier(.2,.7,.2,1)';
  const EASE_IN_OUT = 'cubic-bezier(.65,0,.35,1)';
  const easeBack = (t) => 1 + 2.35 * (t - 1) ** 3 + 1.35 * (t - 1) ** 2;
  const EASE_BACK = `linear(${Array.from({ length: 41 }, (_, i) => easeBack(i / 40).toFixed(4)).join(', ')})`;
  const COLORS = ['orange', 'green', 'blue', 'yellow', 'purple', 'slab'];
  const PACKET_COLORS = {
    req: { out: '#f3b47f', back: '#9fd28f', stroke: 'var(--kb-stroke)', width: 1.5, radius: 4.3 },
    ping: { out: '#f4fbef', back: '#9fd28f', stroke: '#2f8a43', width: 2.1, radius: 3.6 },
    write: { out: '#5d5466', back: '#5d5466', stroke: 'var(--kb-stroke)', width: 1.5, radius: 4.2 },
  };
  const RTL_TEXT = /[֐-ࣿ]/;
  const INK = 'stroke:var(--kb-stroke)';

  function bezier(x1, y1, x2, y2) {
    const sample = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
    return (x) => {
      let lo = 0; let hi = 1;
      for (let i = 0; i < 24; i += 1) { const mid = (lo + hi) / 2; if (sample(x1, x2, mid) < x) lo = mid; else hi = mid; }
      return sample(y1, y2, (lo + hi) / 2);
    };
  }
  const easeInOut = bezier(0.65, 0, 0.35, 1);

  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const DEFS = `<defs>${COLORS.map((color) => `<g>
      <linearGradient id="kb-${color}-top" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" style="stop-color:var(--kb-${color}-top-0)"/><stop offset="1" style="stop-color:var(--kb-${color}-top-1)"/></linearGradient>
      <linearGradient id="kb-${color}-side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--kb-${color}-side-0)"/><stop offset="1" style="stop-color:var(--kb-${color}-side-1)"/></linearGradient>
    </g>`).join('')}
    <linearGradient id="kb-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3D6F3"/><stop offset="1" stop-color="#C9B5E6"/></linearGradient>
    <linearGradient id="kb-screen-glare" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="kb-cyl-sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".3"/><stop offset=".55" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#4b2f6b" stop-opacity=".08"/></linearGradient>
    <radialGradient id="kb-grid-fade" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".9"/><stop offset=".8" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="kb-grid-mask" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#kb-grid-fade)"/></mask>
    <pattern id="kb-grid" patternUnits="userSpaceOnUse" x="0" y="-7" width="28" height="14"><path d="M0 7 L14 0 L28 7 L14 14 Z" fill="none" style="stroke:var(--kb-grid)" stroke-width=".8"/></pattern>
    <filter id="kb-blur-sm" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="kb-blur-md" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="kb-blur-lg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6.5"/></filter>
    <filter id="kb-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>
    <marker id="kb-arrow" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse" markerUnits="strokeWidth"><path d="M1,1.2 L9,5 L1,8.8 Z" style="fill:var(--kb-stroke);stroke:var(--kb-stroke)" stroke-width="1" stroke-linejoin="round"/></marker>
    <marker id="kb-arrow-muted" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse" markerUnits="strokeWidth"><path d="M1,1.2 L9,5 L1,8.8 Z" style="fill:var(--kb-arrow-muted);stroke:var(--kb-arrow-muted)" stroke-width="1" stroke-linejoin="round"/></marker>
  </defs>`;

  function svgText(x, y, text, size, weight) {
    const dir = RTL_TEXT.test(text) ? ' direction="rtl"' : '';
    return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" style="fill:var(--kb-stroke)"${dir}>${esc(text)}</text>`;
  }

  function blockLabels(node) {
    const { labelX, labelY } = node.shape;
    const [first, second] = node.label;
    if (!first) return '';
    if (!second) {
      return node.sub
        ? svgText(labelX, labelY, first, 13.5, 800) + svgText(labelX, labelY + 14, node.sub, 10, 600)
        : svgText(labelX, labelY + 4.5, first, 13.5, 800);
    }
    return node.sub
      ? svgText(labelX, labelY - 9, first, 13, 800) + svgText(labelX, labelY + 6.5, second, 13, 800) + svgText(labelX, labelY + 20.5, node.sub, 10, 600)
      : svgText(labelX, labelY - 3.5, first, 13, 800) + svgText(labelX, labelY + 12, second, 13, 800);
  }

  function prism(box, color, { outlineWidth = 1.9, hot = false, shadowOffset = 9 } = {}) {
    return `<path d="${box.silhouette}" transform="translate(0 ${shadowOffset})" style="fill:var(--kb-shadow)" opacity=".26" filter="url(#kb-blur-lg)"/>
      ${hot ? `<g class="pulse"><path d="${box.silhouette}" style="fill:var(--kb-hot)" opacity=".6" filter="url(#kb-glow)"/></g>` : ''}
      <path d="${box.silhouette}" fill="url(#kb-${color}-side)"/>
      <path d="${box.right}" style="fill:var(--kb-face-shade)" opacity=".06"/>
      <path d="${box.top}" fill="url(#kb-${color}-top)"/>
      <path d="${box.top}" style="fill:var(--kb-sheen)" filter="url(#kb-blur-sm)"/>
      <path d="${box.bevel}" transform="translate(0 1.4)" fill="none" style="stroke:var(--kb-bevel)" stroke-width="1.6" stroke-linecap="round"/>
      <path d="${box.edge}" fill="none" style="${INK}" stroke-opacity=".18" stroke-width="1.2"/>
      ${hot ? `<path d="${box.silhouette}" style="fill:var(--kb-hot)" opacity=".2"/>` : ''}
      <path d="${box.silhouette}" fill="none" style="${INK}" stroke-width="${outlineWidth}" stroke-linejoin="round"/>`;
  }

  function blockNode(node) {
    const { box, glyphAt, glyphSize, height } = node.shape;
    return prism(box, node.color, { hot: node.state === 'hot', shadowOffset: Math.min(9, 3 + height * 0.15) })
      + (node.glyph ? svgGlyph(node.glyph, glyphAt[0], glyphAt[1], glyphSize) : '')
      + blockLabels(node);
  }

  function dbNode(node) {
    const { cx, cy, rx, ry, top, body, bodyEdge, rim, glyphAt } = node.shape;
    const hot = node.state === 'hot';
    return `<ellipse cx="${cx}" cy="${cy + 5}" rx="${rx + 3}" ry="${ry + 1}" style="fill:var(--kb-shadow)" opacity=".22" filter="url(#kb-blur-md)"/>
      ${hot ? `<g class="pulse"><path d="${body}" style="fill:var(--kb-hot)" opacity=".6" filter="url(#kb-glow)"/></g>` : ''}
      <path d="${body}" fill="url(#kb-${node.color}-side)"/>
      <path d="${body}" fill="url(#kb-cyl-sheen)"/>
      <ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="url(#kb-${node.color}-top)"/>
      <path d="${rim}" fill="none" style="stroke:var(--kb-bevel)" stroke-width="1.4"/>
      <path d="${bodyEdge}" fill="none" style="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="none" style="${INK}" stroke-width="1.9"/>
      ${svgGlyph(node.glyph || 'database', glyphAt[0], glyphAt[1], 19, 1.8)}`;
  }

  function screenContent(width, height) {
    const inner = width - 6.8;
    const content = inner - 7.2;
    return `<rect x="3.4" y="3.4" width="${inner}" height="${height - 6.8}" rx="1.5" fill="#FBF8F4"/>
      <rect x="3.4" y="3.4" width="${inner}" height="6.4" rx="1.5" fill="#E4D9CB"/>
      <circle cx="6.6" cy="6.6" r="1" fill="#E5534B"/><circle cx="9.6" cy="6.6" r="1" fill="#EFB041"/><circle cx="12.6" cy="6.6" r="1" fill="#7FC278"/>
      <rect x="7" y="13.5" width="${content}" height="11" rx="1.5" fill="url(#kb-screen)"/>
      <rect x="7" y="28" width="${content * 0.62}" height="2.6" rx="1.3" fill="#D6CCBF"/>
      <rect x="7" y="32.5" width="${content * 0.8}" height="2.6" rx="1.3" fill="#D6CCBF"/>
      <rect x="3.4" y="3.4" width="${inner}" height="${height - 6.8}" rx="1.5" fill="url(#kb-screen-glare)"/>`;
  }

  function keys(width, depth) {
    const columns = Math.max(1, Math.floor((width - 4) / 4.7));
    const rows = Math.max(1, Math.min(4, Math.floor((depth - 4) / 4.3)));
    let out = '';
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) out += `<rect x="${2.5 + column * 4.7}" y="${2.5 + row * 4.3}" width="3.8" height="3.3" rx=".7"/>`;
    }
    return out;
  }

  function deviceNode(node) {
    const { slab, lid, screen, keys: keyGrid } = node.shape;
    return prism(slab, 'slab', { outlineWidth: 1.5, shadowOffset: 6 })
      + `<g transform="${keyGrid.transform}" fill="#fbf8f4" stroke="#b9b1a7" stroke-width=".55">${keys(keyGrid.width, keyGrid.depth)}</g>
      <path d="${lid.side}" fill="#6E6862"/><path d="${lid.front}" fill="#3D3935"/><path d="${lid.top}" fill="#8B8580"/>
      <g transform="${screen.transform}">${screenContent(screen.width, screen.height)}</g>
      <path d="${lid.outline}" fill="none" style="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`;
  }

  function zoneNode(node) {
    const label = node.label.join(' ');
    return `<path d="${node.shape.path}" style="fill:var(--kb-floor);stroke:var(--kb-floor-line)" stroke-width="1.5" stroke-dasharray="6 5"/>
      ${label ? `<text transform="${node.shape.labelTransform}" font-size="10.5" font-weight="800" letter-spacing="1.6" style="fill:var(--kb-muted)">${esc(label)}</text>` : ''}`;
  }

  const NODE_BODIES = { block: blockNode, db: dbNode, device: deviceNode };

  function pill(item) {
    const iconSpace = item.icon ? 15 : 0;
    const textWidth = item.w - 18 - iconSpace;
    const centerY = item.y + item.h / 2;
    const tone = item.tone || 'paper';
    const dir = RTL_TEXT.test(item.text) ? ' direction="rtl"' : '';
    return `<rect x="${item.x}" y="${item.y + 2}" width="${item.w}" height="${item.h}" rx="10.5" style="fill:var(--kb-pill-drop)"/>
      <rect x="${item.x}" y="${item.y}" width="${item.w}" height="${item.h}" rx="10.5" style="fill:var(--kb-tone-${tone}-bg);stroke:var(--kb-stroke)" stroke-width="1.3"/>
      ${item.icon ? svgGlyph(item.icon, item.x + 15, centerY, 12, 2.2, `var(--kb-tone-${tone}-fg)`) : ''}
      <text x="${item.x + 9 + iconSpace + textWidth / 2}" y="${centerY + item.size * 0.36}" text-anchor="middle" font-size="${item.size}" font-weight="700" style="fill:var(--kb-tone-${tone}-fg)"${dir}>${esc(item.text)}</text>`;
  }

  const LINK_STYLE = {
    solid: 'stroke:var(--kb-stroke);stroke-width:1.9',
    dashed: 'stroke:var(--kb-stroke);stroke-width:1.9;stroke-dasharray:5 4.5',
    muted: 'stroke:var(--kb-arrow-muted);stroke-width:1.6;stroke-dasharray:4 5',
  };
  const LINK_WIDTH = { solid: 1.9, dashed: 1.9, muted: 1.6 };

  function linkMarkup(link) {
    const style = LINK_STYLE[link.style] || LINK_STYLE.solid;
    const marker = link.style === 'muted' ? 'url(#kb-arrow-muted)' : 'url(#kb-arrow)';
    const solid = link.style === 'solid' || !LINK_STYLE[link.style];
    const line = `<path class="kb-line" d="${link.path}" fill="none" stroke-linecap="round" stroke-linejoin="round" style="${style}${solid ? ';stroke-dasharray:1;stroke-dashoffset:0' : ''}"${solid ? ' pathLength="1"' : ''}/>`;
    const heads = link.heads !== 'none'
      ? `<path class="kb-heads" d="${link.path}" fill="none" stroke="none" stroke-width="${LINK_WIDTH[link.style] || 1.9}" marker-end="${marker}"${link.heads === 'both' ? ` marker-start="${marker}"` : ''}/>`
      : '';
    return line + heads;
  }

  const nodeKey = (node) => [node.id, node.type, node.x, node.y, node.color, node.size, node.height, node.label.join('|'), node.sub].join(':');

  function animate(el, keyframes, options) {
    if (reduceMotion()) return null;
    return el.animate(keyframes, { fill: 'backwards', ...options });
  }

  /** One isometric scene. Persistent items stay mounted between steps; new ones drop in, removed ones lift away. */
  class Stage {
    constructor(host) {
      this.host = host;
      this.mount();
    }

    mount() {
      this.host.innerHTML = '';
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'stageSvg');
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      svg.setAttribute('role', 'img');
      svg.setAttribute('direction', 'ltr');
      svg.innerHTML = `${DEFS}<rect class="kb-grid" fill="url(#kb-grid)" mask="url(#kb-grid-mask)"/><g data-layer="floor"></g><g data-layer="links"></g><g data-layer="packets"></g><g data-layer="nodes"></g><g data-layer="pills"></g>`;
      this.host.appendChild(svg);
      this.svg = svg;
      this.grid = svg.querySelector('.kb-grid');
      this.layers = Object.fromEntries([...svg.querySelectorAll('[data-layer]')].map((g) => [g.dataset.layer, { g, items: new Map() }]));
      this.viewBox = null;
      this.packets = [];
      this.camera = null;
      cancelAnimationFrame(this.frame);
      this.frame = 0;
    }

    /** Remount everything, like React's key change on "Replay". */
    replay(layout, options) {
      this.mount();
      this.render(layout, options);
    }

    setCamera(target) {
      const apply = (box) => {
        const [x, y, w, h] = box;
        this.svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
        this.grid.setAttribute('x', x - 40);
        this.grid.setAttribute('y', y - 40);
        this.grid.setAttribute('width', w + 80);
        this.grid.setAttribute('height', h + 80);
      };
      if (!this.viewBox || reduceMotion()) {
        this.viewBox = target;
        apply(target);
        this.camera = null;
        return;
      }
      this.camera = { from: this.viewBox, to: target, start: performance.now(), apply };
      this.tick();
    }

    sync(layerName, desired) {
      const layer = this.layers[layerName];
      const keep = new Set(desired.map((item) => item.key));
      for (const [key, el] of layer.items) {
        if (keep.has(key)) continue;
        layer.items.delete(key);
        const exit = el.__exit ? el.__exit(el) : null;
        if (exit) exit.onfinish = () => el.remove(); else el.remove();
      }
      desired.forEach((item, index) => {
        let el = layer.items.get(item.key);
        if (el) {
          if (item.update) item.update(el);
        } else {
          el = document.createElementNS(NS, 'g');
          el.innerHTML = item.markup;
          el.__exit = item.exit;
          layer.items.set(item.key, el);
          layer.g.appendChild(el);
          if (item.enter) item.enter(el, index);
          return;
        }
        layer.g.appendChild(el);
      });
    }

    render(layout, { paused = false, label = '' } = {}) {
      this.svg.setAttribute('aria-label', label);
      this.setCamera(layout.viewBox);

      const solidNodes = layout.nodes.filter((node) => node.type !== 'zone');
      const zones = layout.nodes.filter((node) => node.type === 'zone');
      const settleDelay = TIMING.enter + TIMING.stagger * Math.min(solidNodes.length, 6);
      const fade = (duration, delay = 0, to = 1) => (el) => { el.style.opacity = to; animate(el, [{ opacity: 0 }, { opacity: to }], { duration: duration * 1000, delay: delay * 1000 }); };
      const fadeOut = (duration) => (el) => el.animate([{ opacity: getComputedStyle(el).opacity }, { opacity: 0 }], { duration: reduceMotion() ? 1 : duration * 1000, fill: 'forwards' });

      this.sync('floor', [
        ...zones.map((node) => ({ key: `zone:${nodeKey(node)}`, markup: zoneNode(node), enter: fade(0.5), exit: fadeOut(0.5) })),
        ...solidNodes.filter((node) => node.state === 'focus' && node.spot).map((node) => ({
          key: `spot:${node.id}`,
          markup: `<path d="${node.spot}" class="pulse" style="fill:#7fc2781f;stroke:var(--kb-spot)" stroke-width="2" stroke-dasharray="5 4"/>`,
          enter: fade(0.4, TIMING.enter * 0.6),
          exit: fadeOut(0.4),
        })),
      ]);

      this.sync('links', layout.links.map((link, index) => {
        const delay = TIMING.enter * 0.8 + index * 0.09;
        return {
          key: `${link.id}:${link.path}:${link.style}`,
          markup: linkMarkup(link),
          enter: (el) => {
            const line = el.querySelector('.kb-line');
            const heads = el.querySelector('.kb-heads');
            const solid = line.hasAttribute('pathLength');
            if (solid) animate(line, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: TIMING.draw * 1000, delay: delay * 1000, easing: EASE_IN_OUT });
            else animate(line, [{ opacity: 0 }, { opacity: 1 }], { duration: TIMING.draw * 1000, delay: delay * 1000, easing: EASE_IN_OUT });
            if (heads) animate(heads, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: (delay + TIMING.draw * 0.9) * 1000 });
          },
          exit: fadeOut(0.3),
        };
      }));

      this.sync('nodes', solidNodes.map((node) => {
        const lift = node.type === 'device' ? 40 : 120;
        const target = node.state === 'dim' ? 0.45 : 1;
        return {
          key: nodeKey(node),
          markup: NODE_BODIES[node.type](node),
          enter: (el, index) => {
            el.style.opacity = target;
            animate(el, [{ transform: `translateY(${-lift}px)` }, { transform: 'translateY(0)' }], { duration: TIMING.enter * 1000, delay: index * TIMING.stagger * 1000, easing: EASE_BACK });
            animate(el, [{ opacity: 0 }, { opacity: target }], { duration: 400, delay: index * TIMING.stagger * 1000, easing: EASE_OUT, composite: 'replace' });
          },
          update: (el) => {
            const from = Number(el.style.opacity || 1);
            if (from === target) return;
            el.style.opacity = target;
            animate(el, [{ opacity: from }, { opacity: target }], { duration: 400, easing: EASE_OUT });
          },
          exit: (el) => el.animate([{ opacity: getComputedStyle(el).opacity, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-22px)' }], { duration: reduceMotion() ? 1 : TIMING.exit * 1000, easing: EASE_IN_OUT, fill: 'forwards' }),
        };
      }));

      const nodePills = solidNodes.flatMap((node) => node.pills.map((item) => {
        const target = node.state === 'dim' ? 0.55 : 1;
        return {
          key: `${node.id}:${item.text}`,
          markup: pill(item),
          enter: (el) => {
            el.style.opacity = target;
            animate(el, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: target, transform: 'translateY(0)' }], { duration: 360, delay: TIMING.enter * 0.7 * 1000, easing: EASE_OUT });
          },
          update: (el) => { el.style.opacity = target; },
          exit: fadeOut(0.2),
        };
      }));
      const linkPills = layout.links.filter((link) => link.labelPill).map((link, index) => ({
        key: `label:${link.id}:${link.label}`,
        markup: pill(link.labelPill),
        enter: fade(0.32, TIMING.enter * 0.8 + index * 0.09 + TIMING.draw * 0.7),
        exit: fadeOut(0.2),
      }));
      this.sync('pills', [...nodePills, ...linkPills]);

      this.startPackets(layout, paused, settleDelay);
    }

    startPackets(layout, paused, settleDelay) {
      const layer = this.layers.packets.g;
      layer.innerHTML = '';
      this.packets = [];
      if (paused || reduceMotion()) { this.tick(); return; }
      const routes = layout.flows.map((flow) => buildPacketRoute(layout, flow)).filter(Boolean);
      const start = performance.now();
      routes.forEach((route) => {
        const palette = PACKET_COLORS[route.kind] || PACKET_COLORS.req;
        for (let index = 0; index < route.count; index += 1) {
          const el = document.createElementNS(NS, route.kind === 'write' ? 'rect' : 'circle');
          if (route.kind === 'write') {
            el.setAttribute('width', palette.radius * 2);
            el.setAttribute('height', palette.radius * 2);
            el.setAttribute('rx', 2);
          } else {
            el.setAttribute('r', palette.radius);
          }
          el.setAttribute('stroke-width', palette.width);
          el.style.stroke = palette.stroke;
          el.setAttribute('opacity', 0);
          layer.appendChild(el);
          this.packets.push({ el, route, palette, start, delay: settleDelay + (route.duration / route.count) * index });
        }
      });
      this.tick();
    }

    tick() {
      if (this.frame) return;
      const step = (now) => {
        this.frame = 0;
        let busy = false;
        if (this.camera) {
          const { from, to, start, apply } = this.camera;
          const progress = Math.min(1, (now - start) / (TIMING.move * 1000));
          const eased = easeInOut(progress);
          const box = from.map((value, i) => value + (to[i] - value) * eased);
          this.viewBox = box;
          apply(box);
          if (progress < 1) busy = true; else this.camera = null;
        }
        for (const packet of this.packets) {
          busy = true;
          const elapsed = (now - packet.start) / 1000 - packet.delay;
          if (elapsed < 0) continue;
          const { route, palette, el } = packet;
          const phase = (elapsed % route.duration) / route.duration;
          const { times, xs, ys } = route;
          let i = 1;
          while (i < times.length - 1 && times[i] < phase) i += 1;
          const span = times[i] - times[i - 1] || 1;
          const t = Math.min(1, Math.max(0, (phase - times[i - 1]) / span));
          const x = xs[i - 1] + (xs[i] - xs[i - 1]) * t;
          const y = ys[i - 1] + (ys[i] - ys[i - 1]) * t;
          if (route.kind === 'write') { el.setAttribute('x', x - palette.radius); el.setAttribute('y', y - palette.radius); } else { el.setAttribute('cx', x); el.setAttribute('cy', y); }
          el.style.fill = phase > route.turnAt ? palette.back : palette.out;
          const opacity = phase < 0.03 ? phase / 0.03 : phase > 0.97 ? (1 - phase) / 0.03 : 1;
          el.setAttribute('opacity', opacity.toFixed(3));
        }
        if (busy) this.frame = requestAnimationFrame(step);
      };
      this.frame = requestAnimationFrame(step);
    }
  }

  window.BrainStage = Stage;
})();
