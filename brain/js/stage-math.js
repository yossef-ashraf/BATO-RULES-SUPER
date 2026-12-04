/* Isometric stage math: projection, shape geometry, label placement, camera framing, packet routes and scene normalisation. */
(function () {
/* ---- projection & geometry ---- */
/**
 * Isometric math for the Brain stage. World units are floor tiles: +x runs
 * down-right on screen, +y runs up-right, and z is height in screen pixels.
 */
const TILE_X = 14;
const TILE_Y = 7;

const round2 = (value) => Math.round(value * 100) / 100;

function project(x, y, z = 0) {
  return [round2(TILE_X * (x + y)), round2(TILE_Y * (x - y) - z)];
}

const distance = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

function towards(from, to, length) {
  const total = distance(from, to) || 1;
  const ratio = Math.min(length, total / 2) / total;
  return [from[0] + (to[0] - from[0]) * ratio, from[1] + (to[1] - from[1]) * ratio];
}

const fmt = (point) => `${round2(point[0])},${round2(point[1])}`;

/** Closed path with every corner rounded by `radius` (a number or one per corner). */
function roundedPolygonPath(points, radius) {
  const count = points.length;
  let path = '';
  for (let index = 0; index < count; index += 1) {
    const previous = points[(index - 1 + count) % count];
    const current = points[index];
    const next = points[(index + 1) % count];
    const cornerRadius = Array.isArray(radius) ? radius[index] : radius;
    const enter = towards(current, previous, cornerRadius);
    const exit = towards(current, next, cornerRadius);
    path += `${index === 0 ? 'M' : 'L'}${fmt(enter)} Q${fmt(current)} ${fmt(exit)} `;
  }
  return `${path}Z`;
}

/** Open path through `points` with rounded interior corners. */
function roundedPolylinePath(points, radius = 9) {
  if (points.length === 0) return '';
  let path = `M${fmt(points[0])}`;
  for (let index = 1; index < points.length - 1; index += 1) {
    const previous = points[index - 1];
    const current = points[index];
    const next = points[index + 1];
    if (distance(previous, current) < 0.01 || distance(current, next) < 0.01) continue;
    const enter = towards(current, previous, radius);
    const exit = towards(current, next, radius);
    path += ` L${fmt(enter)} Q${fmt(current)} ${fmt(exit)}`;
  }
  return `${path} L${fmt(points[points.length - 1])}`;
}

function pointInPolygon([x, y], polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function segmentIntersection(a, b, c, d) {
  const r = [b[0] - a[0], b[1] - a[1]];
  const s = [d[0] - c[0], d[1] - c[1]];
  const denominator = r[0] * s[1] - r[1] * s[0];
  if (Math.abs(denominator) < 1e-9) return null;
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / denominator;
  const u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / denominator;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? t : null;
}

/** Trims the start of a polyline so it begins `gap` pixels outside `polygon`. */
function clipPolylineStart(points, polygon, gap = 3) {
  if (!polygon || polygon.length < 3 || !pointInPolygon(points[0], polygon)) return points;
  for (let index = 0; index < points.length - 1; index += 1) {
    const a = points[index];
    const b = points[index + 1];
    if (pointInPolygon(b, polygon)) continue;
    let exitT = 0;
    for (let edge = 0; edge < polygon.length; edge += 1) {
      const t = segmentIntersection(a, b, polygon[edge], polygon[(edge + 1) % polygon.length]);
      if (t !== null && t > exitT) exitT = t;
    }
    const length = distance(a, b) || 1;
    const ratio = Math.min(1, exitT + gap / length);
    const start = [round2(a[0] + (b[0] - a[0]) * ratio), round2(a[1] + (b[1] - a[1]) * ratio)];
    return [start, ...points.slice(index + 1)];
  }
  return points;
}

function clipPolylineEnd(points, polygon, gap = 4) {
  return clipPolylineStart([...points].reverse(), polygon, gap).reverse();
}

function polylineLength(points) {
  let total = 0;
  for (let index = 1; index < points.length; index += 1) total += distance(points[index - 1], points[index]);
  return total;
}

function pointAlong(points, length) {
  let remaining = length;
  for (let index = 1; index < points.length; index += 1) {
    const segment = distance(points[index - 1], points[index]);
    if (remaining <= segment) {
      const ratio = segment ? remaining / segment : 0;
      const [ax, ay] = points[index - 1];
      const [bx, by] = points[index];
      return { point: [ax + (bx - ax) * ratio, ay + (by - ay) * ratio], direction: [bx - ax, by - ay] };
    }
    remaining -= segment;
  }
  const last = points[points.length - 1];
  const before = points[points.length - 2] || last;
  return { point: last, direction: [last[0] - before[0], last[1] - before[1]] };
}

function samplePolyline(points, step = 9) {
  const samples = [points[0]];
  for (let index = 1; index < points.length; index += 1) {
    const [ax, ay] = points[index - 1];
    const [bx, by] = points[index];
    const pieces = Math.max(1, Math.round(distance(points[index - 1], points[index]) / step));
    for (let piece = 1; piece <= pieces; piece += 1) {
      samples.push([round2(ax + ((bx - ax) * piece) / pieces), round2(ay + ((by - ay) * piece) / pieces)]);
    }
  }
  return samples;
}

function boundsOf(points) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of points) {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
  return [minX, minY, maxX, maxY];
}

function unionBounds(a, b) {
  if (!a) return b;
  if (!b) return a;
  return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
}

const RTL_SCRIPT = /[֐-ࣿ]/;

/** Approximate rendered width; the stage font is monospace for Latin text. */
function estimateTextWidth(text, size) {
  let width = 0;
  for (const char of String(text)) width += RTL_SCRIPT.test(char) ? size * 0.52 : size * 0.6;
  return round2(width);
}

/* ---- scene layout ---- */

const PILL_HEIGHT = 21;
const TAG_SIZE = 10.5;
const LINK_LABEL_SIZE = 9.5;
const TAG_STEP = 26;
const FRAME_PADDING = 28;
const MIN_FRAME = [420, 260];
const PACKET_SPEED = 155;
const KIND_SPEED = { req: 1, ping: 0.85, write: 0.7 };
const SAMPLE_STEP = 9;

function pillWidth(text, size = TAG_SIZE, hasIcon = false) {
  return round2(estimateTextWidth(text, size) + 18 + (hasIcon ? 15 : 0));
}

function pill(text, centerX, centerY, { tone = 'paper', icon = null, size = TAG_SIZE } = {}) {
  const width = pillWidth(text, size, Boolean(icon));
  return { text, tone, icon, size, x: round2(centerX - width / 2), y: round2(centerY - PILL_HEIGHT / 2), w: width, h: PILL_HEIGHT };
}

const pillBounds = (item) => [item.x, item.y, item.x + item.w, item.y + item.h + 2];

/** Stacks tag pills from an anchor: upward when above the node, downward when below it. */
function stackTags(tags, [centerX, firstCenterY], side = 'above') {
  const step = side === 'below' ? TAG_STEP : -TAG_STEP;
  return tags.map((tag, index) => pill(tag.text, centerX, firstCenterY + index * step, tag));
}

function overlapArea(item, box) {
  const width = Math.min(item.x + item.w, box[2]) - Math.max(item.x, box[0]);
  const height = Math.min(item.y + item.h, box[3]) - Math.max(item.y, box[1]);
  return width > 0 && height > 0 ? width * height : 0;
}

const pillRect = (item) => [item.x, item.y, item.x + item.w, item.y + item.h];

function boxGeometry(x0, x1, y0, y1, height, radius) {
  const T = project(x0, y1, height);
  const R = project(x1, y1, height);
  const B = project(x1, y0, height);
  const L = project(x0, y0, height);
  const Rd = project(x1, y1, 0);
  const Bd = project(x1, y0, 0);
  const Ld = project(x0, y0, 0);
  const soft = Math.max(1, Math.min(radius, height / 2 - 0.5));
  const outline = [T, R, Rd, Bd, Ld, L];
  return {
    T, R, B, L, Rd, Bd, Ld, outline,
    silhouette: roundedPolygonPath(outline, [radius + 1, soft, soft, radius + 3, soft, soft]),
    top: roundedPolygonPath([T, R, B, L], [radius + 1, soft, 6, soft]),
    right: roundedPolygonPath([B, R, Rd, Bd], [6, soft, soft, radius + 3]),
    bevel: roundedPolylinePath([L, B, R], 8),
    edge: `M${B[0]},${B[1] + 2} L${Bd[0]},${Bd[1] - soft}`,
  };
}

function layoutBlock(node) {
  const size = node.size ?? 4;
  const height = node.height ?? 46;
  const half = size / 2;
  const box = boxGeometry(node.x - half, node.x + half, node.y - half, node.y + half, height, 9);
  const [topX, topY] = project(node.x, node.y, height);
  return {
    outline: box.outline,
    shape: {
      kind: 'block', box, height, size,
      glyphAt: [topX, node.label.length ? topY - 1 : topY + 2],
      glyphSize: size >= 6 ? 28 : size < 3.5 ? 19 : 24,
      labelX: topX,
      labelY: topY + (size * 7 + height) * 0.4,
    },
    fixedPills: [],
    tagAnchors: { above: [topX, box.T[1] - 17], below: [topX, box.Bd[1] + 20] },
    tagSide: 'above',
  };
}

function layoutDb(node) {
  const r = node.size ?? 1.7;
  const height = node.height ?? 40;
  const rx = round2(Math.SQRT2 * 14 * r);
  const ry = round2(rx / 2);
  const [cx, cy] = project(node.x, node.y, 0);
  const top = round2(cy - height);
  const outline = [];
  for (let step = 0; step <= 8; step += 1) {
    const angle = (Math.PI * step) / 8;
    outline.push([round2(cx - rx * Math.cos(angle)), round2(top - ry * Math.sin(angle))]);
  }
  for (let step = 0; step <= 8; step += 1) {
    const angle = (Math.PI * step) / 8;
    outline.push([round2(cx + rx * Math.cos(angle)), round2(cy + ry * Math.sin(angle))]);
  }
  const fixedPills = [];
  const label = node.label.join(' ');
  if (label) {
    const width = pillWidth(label, TAG_SIZE, true);
    fixedPills.push(pill(label, cx + rx + 10 + width / 2, cy - height * 0.35, { icon: 'database' }));
  }
  return {
    fixedPills,
    tagAnchors: { above: [cx, top - ry - 15], below: [cx, round2(cy + ry + 18)] },
    tagSide: 'below',
    outline,
    shape: {
      kind: 'db', cx, cy, rx, ry, top, height,
      body: `M${round2(cx - rx)},${top} V${cy} A${rx},${ry} 0 0 0 ${round2(cx + rx)},${cy} V${top} Z`,
      bodyEdge: `M${round2(cx - rx)},${top} V${cy} A${rx},${ry} 0 0 0 ${round2(cx + rx)},${cy} V${top}`,
      rim: `M${round2(cx - rx + 3)},${round2(top + 2.5)} A${round2(rx - 3)},${round2(ry - 2)} 0 0 0 ${round2(cx + rx - 3)},${round2(top + 2.5)}`,
      glyphAt: [cx, round2(top + ry + height / 2)],
    },
  };
}

function faceTransform(a, b) {
  return `matrix(${a} ${b})`;
}

function layoutDevice(node) {
  const half = 2.6;
  const x0 = node.x - half;
  const x1 = node.x + half;
  const y0 = node.y - half;
  const y1 = node.y + half;
  const slabHeight = 14;
  const slab = boxGeometry(x0, x1, y0, y1, slabHeight, 8);
  const lid = { x0: x0 + 0.6, x1: x0 + 0.95, y0: y0 + 0.8, y1: y1 - 0.8, z0: slabHeight + 2, z1: slabHeight + 48 };
  const corner = (x, y, z) => project(x, y, z);
  const lidTop = [corner(lid.x0, lid.y0, lid.z1), corner(lid.x0, lid.y1, lid.z1), corner(lid.x1, lid.y1, lid.z1), corner(lid.x1, lid.y0, lid.z1)];
  const lidFront = [corner(lid.x1, lid.y0, lid.z1), corner(lid.x1, lid.y1, lid.z1), corner(lid.x1, lid.y1, lid.z0), corner(lid.x1, lid.y0, lid.z0)];
  const lidSide = [corner(lid.x0, lid.y0, lid.z1), corner(lid.x1, lid.y0, lid.z1), corner(lid.x1, lid.y0, lid.z0), corner(lid.x0, lid.y0, lid.z0)];
  const lidOutline = [corner(lid.x0, lid.y0, lid.z1), corner(lid.x0, lid.y1, lid.z1), corner(lid.x1, lid.y1, lid.z1), corner(lid.x1, lid.y1, lid.z0), corner(lid.x1, lid.y0, lid.z0), corner(lid.x0, lid.y0, lid.z0)];
  const [screenX, screenY] = corner(lid.x1, lid.y0, lid.z1);
  const keyStart = corner(lid.x1 + 0.45, y1 - 0.75, slabHeight);
  const screenWidth = round2((lid.y1 - lid.y0) * 14);
  const screenHeight = lid.z1 - lid.z0;
  const [bottomX, bottomY] = project(x1, y0, 0);
  const fixedPills = [];
  const label = node.label.join(' ');
  if (label) fixedPills.push(pill(label, bottomX, bottomY + 22, { icon: 'user' }));
  const [lidCenterX, lidCenterY] = corner(lid.x0, (lid.y0 + lid.y1) / 2, lid.z1);
  return {
    outline: slab.outline,
    extraBounds: boundsOf(lidOutline),
    fixedPills,
    tagAnchors: { above: [lidCenterX, lidCenterY - 22], below: [bottomX, bottomY + 22 + (label ? TAG_STEP : 0)] },
    tagSide: 'above',
    shape: {
      kind: 'device', slab,
      lid: {
        top: roundedPolygonPath(lidTop, 2.5),
        front: roundedPolygonPath(lidFront, 3),
        side: roundedPolygonPath(lidSide, 2.5),
        outline: roundedPolygonPath(lidOutline, 3),
      },
      screen: { transform: faceTransform('1 -0.5 0 1', `${screenX} ${screenY}`), width: screenWidth, height: screenHeight },
      keys: { transform: faceTransform('1 0.5 -1 0.5', `${keyStart[0]} ${keyStart[1]}`), width: round2((x1 - 0.5 - (lid.x1 + 0.45)) * 14), depth: round2((y1 - y0 - 1.5) * 14) },
    },
  };
}

function layoutZone(node) {
  const [width, depth] = node.span;
  const x1 = node.x + width;
  const y1 = node.y + depth;
  const outline = [project(node.x, node.y), project(node.x, y1), project(x1, y1), project(x1, node.y)];
  const [labelX, labelY] = project(node.x + 0.9, node.y + 0.55);
  return {
    outline,
    shape: {
      kind: 'zone',
      path: roundedPolygonPath(outline, 8),
      labelTransform: `matrix(1 0.5 -1 0.5 ${labelX} ${labelY})`,
    },
    fixedPills: [],
    tagAnchors: null,
    tagSide: 'above',
  };
}

const LAYOUTS = { block: layoutBlock, db: layoutDb, device: layoutDevice, zone: layoutZone };

function footprintHalf(node) {
  if (node.type === 'block') return (node.size ?? 4) / 2;
  if (node.type === 'db') return node.size ?? 1.7;
  if (node.type === 'device') return 2.6;
  return 0;
}

function spotPath(node) {
  const half = footprintHalf(node) + 0.6;
  if (half <= 0.6) return null;
  const { x, y } = node;
  return roundedPolygonPath([project(x - half, y - half), project(x - half, y + half), project(x + half, y + half), project(x + half, y - half)], 7);
}

const boxPolygon = ([minX, minY, maxX, maxY]) => [[minX, minY], [maxX, minY], [maxX, maxY], [minX, maxY]];

function layoutNode(node) {
  const layout = LAYOUTS[node.type](node);
  let body = boundsOf(layout.outline);
  if (layout.extraBounds) body = unionBounds(body, layout.extraBounds);
  let hull = null;
  if (node.type === 'device') hull = boxPolygon(body);
  else if (node.type !== 'zone') hull = layout.outline;
  return {
    ...node,
    ...layout,
    body: body.map(round2),
    hull,
    spot: spotPath(node),
    depth: node.type === 'zone' ? -10000 : node.x - node.y,
  };
}

const SAMPLE_GRID = [0.1, 0.3, 0.5, 0.7, 0.9].flatMap((fx) => [0.2, 0.5, 0.8].map((fy) => [fx, fy]));

/** How much of a pill sits on top of node shapes, measured on their real outlines. */
function hullCoverage(item, hulls) {
  let covered = 0;
  for (const [fx, fy] of SAMPLE_GRID) {
    const point = [item.x + item.w * fx, item.y + item.h * fy];
    if (hulls.some((hull) => pointInPolygon(point, hull))) covered += 1;
  }
  return covered * 400;
}

function resolveCoordinate(value, axis, nodesById) {
  return typeof value === 'string' ? nodesById[value]?.[axis] ?? 0 : value;
}

const overlapScore = (items, obstacles) => items.reduce(
  (total, item) => total + obstacles.reduce((sum, box) => sum + overlapArea(item, box), 0),
  0,
);

/** Puts a node's tags on the side (above or below) that covers the least of everything else. */
function placeTags(node, hulls, pills) {
  if (!node.tags.length || !node.tagAnchors) return [];
  const sides = node.tagSide === 'below' ? ['below', 'above'] : ['above', 'below'];
  let best = null;
  sides.forEach((side, order) => {
    const stack = stackTags(node.tags, node.tagAnchors[side], side);
    const score = stack.reduce((sum, item) => sum + hullCoverage(item, hulls), 0) + overlapScore(stack, pills) + order;
    if (!best || score < best.score) best = { stack, score };
  });
  return best.stack;
}

const LABEL_POSITIONS = [0.5, 0.35, 0.65, 0.22, 0.78];
const LABEL_RINGS = [1, 1.9, 2.8];

/** Tries spots above, below and beside a link and keeps the label where it covers the least. */
function placeLinkLabel(link, hulls, pills) {
  const length = polylineLength(link.points);
  const width = pillWidth(link.label, LINK_LABEL_SIZE);
  let best = null;
  const consider = (centerX, centerY, penalty) => {
    const item = pill(link.label, centerX, centerY, { tone: link.tone, size: LINK_LABEL_SIZE });
    const score = hullCoverage(item, hulls) + overlapScore([item], pills) + penalty;
    if (!best || score < best.score) best = { item, score };
  };
  LABEL_RINGS.forEach((ring, ringIndex) => {
    LABEL_POSITIONS.forEach((ratio, rank) => {
      const { point, direction } = pointAlong(link.points, length * ratio);
      const slope = Math.abs(direction[0]) < 0.01 ? 2 : Math.min(2, Math.abs(direction[1] / direction[0]));
      const lift = (PILL_HEIGHT / 2 + 6 + (width / 2) * slope) * ring;
      const reach = (width / 2 + 12) * ring;
      const base = ringIndex * 300 + rank * 40;
      consider(point[0], point[1] - lift, base);
      consider(point[0], point[1] + lift, base + 20);
      consider(point[0] + reach, point[1], base + 30);
      consider(point[0] - reach, point[1], base + 30);
    });
  });
  return best.item;
}

function layoutLink(link, nodesById) {
  const from = nodesById[link.from];
  const to = nodesById[link.to];
  if (!from || !to) return null;
  const world = [
    [from.x, from.y],
    ...link.via.map(([vx, vy]) => [resolveCoordinate(vx, 'x', nodesById), resolveCoordinate(vy, 'y', nodesById)]),
    [to.x, to.y],
  ];
  let points = world.map(([x, y]) => project(x, y, 0));
  points = clipPolylineStart(points, from.outline, 3);
  points = clipPolylineEnd(points, to.outline, link.heads === 'none' ? 3 : 4);
  return { ...link, points, path: roundedPolylinePath(points, 9), labelPill: null };
}

function frame(bounds) {
  let [minX, minY, maxX, maxY] = bounds;
  minX -= FRAME_PADDING;
  minY -= FRAME_PADDING;
  maxX += FRAME_PADDING;
  maxY += FRAME_PADDING;
  const width = Math.max(MIN_FRAME[0], maxX - minX);
  const height = Math.max(MIN_FRAME[1], maxY - minY);
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;
  return [round2(centerX - width / 2), round2(centerY - height / 2), round2(width), round2(height)];
}

/** Computes everything the stage needs to draw one scene: shapes, link paths, packet flows and the camera frame. */
function layoutScene(scene) {
  const nodes = scene.nodes.map(layoutNode).sort((a, b) => a.depth - b.depth);
  const nodesById = Object.fromEntries(nodes.map((node) => [node.id, node]));
  const links = scene.links.map((link) => layoutLink(link, nodesById)).filter(Boolean);

  const placed = nodes.flatMap((node) => node.fixedPills.map(pillRect));
  for (const node of nodes) {
    const otherHulls = nodes.filter((other) => other !== node && other.hull).map((other) => other.hull);
    const tags = placeTags(node, otherHulls, placed);
    placed.push(...tags.map(pillRect));
    node.pills = [...node.fixedPills, ...tags];
    node.bounds = node.pills.reduce((box, item) => unionBounds(box, pillBounds(item)), node.body).map(round2);
  }
  const hulls = nodes.filter((node) => node.hull).map((node) => node.hull);
  for (const link of links) {
    if (!link.label) continue;
    link.labelPill = placeLinkLabel(link, hulls, placed);
    placed.push(pillRect(link.labelPill));
  }

  let bounds = null;
  for (const node of nodes) bounds = unionBounds(bounds, node.bounds);
  for (const link of links) {
    bounds = unionBounds(bounds, boundsOf(link.points));
    if (link.labelPill) bounds = unionBounds(bounds, pillBounds(link.labelPill));
  }
  const viewBox = frame(bounds || [-100, -60, 100, 60]);
  return { nodes, links, flows: scene.flows, viewBox };
}

const distanceBetween = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/** Keyframes for one packet travelling along a flow (and back when it bounces). */
function buildPacketRoute(layout, flow) {
  const linksById = Object.fromEntries(layout.links.map((link) => [link.id, link]));
  let points = [];
  for (const linkId of flow.path) {
    const link = linksById[linkId];
    if (!link) continue;
    let segment = link.points;
    if (points.length && distanceBetween(points.at(-1), segment.at(-1)) < distanceBetween(points.at(-1), segment[0])) {
      segment = [...segment].reverse();
    }
    points = points.concat(segment);
  }
  if (points.length < 2) return null;

  const speed = PACKET_SPEED * (KIND_SPEED[flow.kind] || 1);
  const outbound = samplePolyline(points, SAMPLE_STEP);
  const outboundTime = polylineLength(points) / speed;
  const hold = flow.bounce ? flow.hold : 0;
  const duration = round2(outboundTime * (flow.bounce ? 2 : 1) + hold);

  const frames = outbound.map((point, index) => ({ point, at: (outboundTime * index) / (outbound.length - 1) }));
  if (flow.bounce) {
    if (hold) frames.push({ point: outbound.at(-1), at: outboundTime + hold });
    const inbound = outbound.slice(0, -1).reverse();
    inbound.forEach((point, index) => {
      frames.push({ point, at: outboundTime + hold + (outboundTime * (index + 1)) / inbound.length });
    });
  }

  return {
    xs: frames.map((frameItem) => frameItem.point[0]),
    ys: frames.map((frameItem) => frameItem.point[1]),
    times: frames.map((frameItem) => round2(frameItem.at / duration)),
    duration,
    turnAt: flow.bounce ? round2((outboundTime + hold) / duration) : 1,
    count: Math.max(1, Math.min(4, Math.round(flow.rate * duration))),
    kind: flow.kind,
  };
}

/* ---- scene normalisation ---- */

function localize(value, lang) {
  if (value === undefined || value === null) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.en || '';
}

function toLines(value, lang) {
  const text = localize(value, lang);
  return text ? text.split('\n') : [];
}

const localizeTags = (tags, lang) => (tags || []).map((tag) => ({
  text: localize(tag.text, lang),
  tone: tag.tone || 'paper',
  icon: tag.icon || null,
}));

function normalizeNode(node, lang) {
  return {
    id: node.id,
    type: node.type,
    x: node.at[0],
    y: node.at[1],
    color: node.color || (node.type === 'db' ? 'purple' : 'blue'),
    glyph: node.glyph || (node.type === 'db' ? 'database' : null),
    label: toLines(node.label, lang),
    sub: localize(node.sub, lang),
    tags: localizeTags(node.tags, lang),
    state: node.state || 'normal',
    size: node.size,
    height: node.height,
    span: node.span,
  };
}

function normalizeLink(link, lang) {
  return {
    id: link.id,
    from: link.from,
    to: link.to,
    via: link.via || [],
    style: link.style || 'solid',
    heads: link.heads || 'end',
    label: localize(link.label, lang),
    tone: link.tone || 'paper',
  };
}

const normalizeFlow = (flow) => ({
  path: flow.path,
  kind: flow.kind || 'req',
  bounce: flow.bounce !== false,
  rate: flow.rate || 0.8,
  hold: flow.hold || 0,
});

/** Turns a step's scene into plain nodes, links and flows in one language. */
function expandScene(scene, guide, lang = 'en') {
  if (!scene) return { nodes: [], links: [], flows: [] };
  return {
    nodes: (scene.nodes || []).map((node) => normalizeNode(node, lang)),
    links: (scene.links || []).map((link) => normalizeLink(link, lang)),
    flows: (scene.flows || []).map(normalizeFlow),
  };
}

window.BrainStageMath = { layoutScene, buildPacketRoute, expandScene, project, round2 };
})();
