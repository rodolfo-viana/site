import {
  arrowHead, button, canvas, controls, curve, equals, figure, format, halo, hint, layer, plane, reading, segment,
  slider, t, wrap, draggable
} from "./lesson-kit.js";

// A vector written as in the text: (3; 4) in Portuguese, (3, 4) in English.
const pair = (x, y) => `(${format(x)}${t(";", ",")} ${format(y)})`;
// "= 5" or "≈ 2,24".
const about = (value, digits = 2) => `${equals(value, digits)} ${format(value, digits)}`;
const INK = "stroke: var(--text-color)", MAIN = "stroke: var(--lesson-main)";

// One unit has the same length on both axes: the y range is fixed and the x range grows with the width.
const squareHeight = (x, y, tallest = 440) => width => Math.min(tallest, (width - 50) * (y[1] - y[0]) / (x[1] - x[0]) + 74);
function squarePlane(svg, width, height, x, y) {
  const unit = (height - 74) / (y[1] - y[0]), extra = Math.max(0, (width - 50) / unit - (x[1] - x[0])) / 2;
  const domain = [x[0] - extra, x[1] + extra], step = unit >= 34 ? 1 : unit >= 14 ? 2 : 5;
  const ticks = ([low, high]) => d3.range(Math.ceil(low / step) * step, high + 1e-9, step);
  return plane(svg, width, height, { x: domain, y, xTicks: ticks(domain), yTicks: ticks(y), left: 36 });
}

// Arrows in data units, [x1, y1, x2, y2]. One with no length is left out: its head would have no direction.
function arrows(parent, axes, list, head) {
  const drawn = list.filter(d => d[0] !== d[2] || d[1] !== d[3]).map(d => [axes.x(d[0]), axes.y(d[1]), axes.x(d[2]), axes.y(d[3])]);
  return segment(parent, drawn).attr("marker-end", `url(#${head})`);
}

// Labels in pixels, [x, y, text, anchor], over a halo so that grid lines do not cross the letters.
const labels = (parent, list, tone = "strong") => halo(parent.selectAll("text").data(list).join("text").attr("class", tone)
  .attr("x", d => d[0]).attr("y", d => d[1]).attr("text-anchor", d => d[3] || "middle").attr("dominant-baseline", "middle").text(d => d[2]));

// Where to write the name of an arrow: at a fraction of its length, a few pixels to one side.
function beside(axes, [x1, y1, x2, y2], fraction, side, gap = 14) {
  const from = [axes.x(x1), axes.y(y1)], to = [axes.x(x2), axes.y(y2)];
  const dx = to[0] - from[0], dy = to[1] - from[1], length = Math.hypot(dx, dy) || 1;
  return [from[0] + fraction * dx + side * gap * dy / length, from[1] + fraction * dy - side * gap * dx / length];
}

const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

// A point that can be dragged, or moved with the arrow keys, in steps of half a unit.
// A ring leaves the arrowhead under it visible. `fit` narrows the box when the drawing depends on other points.
function grip(svg, axes, { name, point, label, box, ring = true, tone = "accent", fit, onMove }) {
  const snap = (value, [low, high]) => clamp(Math.round(value * 2) / 2, low, high);
  const move = (x, y) => {
    const next = [snap(x, box.x), snap(y, box.y)];
    [point.x, point.y] = fit ? fit(...next) : next;
    onMove();
  };
  const group = layer(svg, name).attr("class", tone).selectAll("g").data([point]).join(enter => {
    const made = enter.append("g").attr("class", "handle").attr("tabindex", 0).attr("role", "slider");
    made.append("circle").attr("class", "hit").attr("r", 22);
    if (ring) made.append("circle").attr("r", 11).attr("fill", "none").attr("stroke", "currentColor").attr("stroke-width", 2.5);
    else made.append("circle").attr("class", "dot").attr("r", 8);
    return made;
  });
  group.attr("transform", `translate(${axes.x(point.x)},${axes.y(point.y)})`).attr("aria-label", label)
    .attr("aria-valuemin", box.x[0]).attr("aria-valuemax", box.x[1]).attr("aria-valuenow", point.x)
    .attr("aria-valuetext", `x ${format(point.x)}, y ${format(point.y)}`);
  draggable(svg, group, () => ({ x: axes.x(point.x), y: axes.y(point.y) }),
    (x, y) => move(axes.x.invert(x), axes.y.invert(y)));
  group.on("keydown", event => {
    const by = { ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] }[event.key];
    if (!by) return;
    event.preventDefault();
    move(point.x + by[0], point.y + by[1]);
  });
}

const dragHint = (pt, en) => [
  `${pt} No teclado, use Tab para escolher um ponto e as setas para mover.`,
  `${en} On a keyboard, use Tab to pick a point and the arrow keys to move it.`
];


const dot = (a, b) => a.x * b.x + a.y * b.y, norm = a => Math.hypot(a.x, a.y);
const tidy = value => (Math.abs(value) < 1e-9 ? 0 : value);
// Angle between two arrows, in degrees, from 0 to 180.
const between = (a, b) => Math.acos(clamp(dot(a, b) / (norm(a) * norm(b)), -1, 1)) * 180 / Math.PI;
// A handle may go anywhere except the origin: an arrow with no length has no direction.
const awake = point => (x, y) => (x || y ? [x, y] : [point.x, point.y]);
const PALE = "stroke: var(--text-pale-color)";

// The stretch of the line point + s · direction that lies inside the plane, as [s1, s2], or null.
function inside(axes, point, direction) {
  let low = -Infinity, high = Infinity;
  [[point.x, direction.x, axes.x.domain()], [point.y, direction.y, axes.y.domain()]].forEach(([p, d, [min, max]]) => {
    if (Math.abs(d) < 1e-12) {
      if (p < min || p > max) low = Infinity;
      return;
    }
    const s1 = (min - p) / d, s2 = (max - p) / d;
    low = Math.max(low, Math.min(s1, s2));
    high = Math.min(high, Math.max(s1, s2));
  });
  return low < high ? [low, high] : null;
}

// A small square corner at a pixel point, between two pixel directions.
function corner(parent, at, toward1, toward2, size = 9) {
  const unit = to => {
    const dx = to[0] - at[0], dy = to[1] - at[1], length = Math.hypot(dx, dy);
    return length < 1 ? null : [dx / length * size, dy / length * size];
  };
  const u = unit(toward1), v = unit(toward2);
  const path = u && v ? [`M${at[0] + u[0]},${at[1] + u[1]}L${at[0] + u[0] + v[0]},${at[1] + u[1] + v[1]}L${at[0] + v[0]},${at[1] + v[1]}`] : [];
  parent.selectAll("path").data(path).join("path").attr("class", "curve").attr("style", `${INK}; stroke-width: 1.5`).attr("d", d => d);
}

figure("angulo", root => {
  const a = { x: 3, y: 4 }, b = { x: 5, y: 0 }, x = [-6, 6], y = [-5, 5], box = { x, y };
  hint(root, t(...dragHint("Arraste as pontas de a e de b.", "Drag the tips of a and b.")));
  const redraw = canvas(root, t("Duas setas e o ângulo entre elas", "Two arrows and the angle between them"), squareHeight(x, y), (svg, width, height) => {
    arrowHead(svg, "ponta-angulo");
    const axes = squarePlane(svg, width, height, x, y), unit = axes.x(1) - axes.x(0);
    // The arc goes from b to a by the shorter side.
    const from = Math.atan2(b.y, b.x);
    let turn = Math.atan2(a.y, a.x) - from;
    if (turn > Math.PI) turn -= 2 * Math.PI;
    if (turn < -Math.PI) turn += 2 * Math.PI;
    const side = turn >= 0 ? 1 : -1, r = clamp(0.45 * Math.min(norm(a), norm(b)) * unit, 14, 34);
    const around = (angle, radius) => [axes.x(0) + radius * Math.cos(angle), axes.y(0) - radius * Math.sin(angle)];
    layer(svg, "arc").selectAll("path").data([d3.range(41).map(i => around(from + turn * i / 40, r))]).join("path")
      .attr("class", "curve").attr("style", `${INK}; stroke-width: 1.5`).attr("d", d3.line());
    const va = [0, 0, a.x, a.y], vb = [0, 0, b.x, b.y];
    arrows(layer(svg, "b"), axes, [vb], "ponta-angulo").attr("class", "segment accent");
    arrows(layer(svg, "a"), axes, [va], "ponta-angulo").attr("class", "segment main");
    labels(layer(svg, "labels"), [
      [...beside(axes, va, 0.6, side), "a"], [...beside(axes, vb, 0.6, -side), "b"], [...(Math.abs(turn) < 0.6 ? around(from - side * 0.45, r + 4) : around(from + turn / 2, r + 13)), "θ"]
    ]);
    grip(svg, axes, { name: "grip-a", point: a, label: t("Ponta de a", "Tip of a"), box, tone: "main", fit: awake(a), onMove: update });
    grip(svg, axes, { name: "grip-b", point: b, label: t("Ponta de b", "Tip of b"), box, fit: awake(b), onMove: update });
  });
  const result = reading(root);
  function update() {
    redraw();
    const product = dot(a, b), na = norm(a), nb = norm(b), cos = tidy(product / (na * nb)), theta = between(a, b);
    const exact = [na, nb, cos].every(value => equals(value) === "=") ? "=" : "≈";
    const sum = `${wrap(a.x)} · ${wrap(b.x)} + ${wrap(a.y)} · ${wrap(b.y)} = ${format(product)}`;
    const lengths = `‖a‖ ${about(na)}, ‖b‖ ${about(nb)}`, check = `${format(na)} · ${format(nb)} · ${wrap(cos)} ${exact} ${format(product)}`;
    const sign = product > 0
      ? t("O produto é positivo: as setas abrem menos de 90°.", "The product is positive: the arrows open less than 90°.")
      : product < 0
        ? t("O produto é negativo: as setas abrem mais de 90°.", "The product is negative: the arrows open more than 90°.")
        : t("O produto é zero: as setas são ortogonais.", "The product is zero: the arrows are orthogonal.");
    result.text(t(
      `Pelas componentes: a · b = ${sum}. Pelo ângulo: ${lengths} e θ ${about(theta)}°, com cos θ ${about(cos)}, e ${check}. ${sign}`,
      `By components: a · b = ${sum}. By the angle: ${lengths} and θ ${about(theta)}°, with cos θ ${about(cos)}, and ${check}. ${sign}`));
  }
  update();
});

figure("projecao", root => {
  const a = { x: 3, y: 4 }, b = { x: 5, y: 0 }, x = [-6, 6], y = [-5, 5], box = { x, y };
  hint(root, t(...dragHint("Arraste as pontas de a e de b. A faixa escura ao lado de b é a sombra de a.",
    "Drag the tips of a and b. The dark band beside b is the shadow of a.")));
  const redraw = canvas(root, t("Duas setas e a sombra de uma sobre a outra", "Two arrows and the shadow of one on the other"), squareHeight(x, y), (svg, width, height) => {
    arrowHead(svg, "ponta-projecao");
    const axes = squarePlane(svg, width, height, x, y), pixel = p => [axes.x(p.x), axes.y(p.y)];
    const scale = dot(a, b) / dot(b, b), foot = { x: scale * b.x, y: scale * b.y };
    const span = inside(axes, { x: 0, y: 0 }, b), origin = pixel({ x: 0, y: 0 }), tip = pixel(a), base = pixel(foot);
    segment(layer(svg, "line"), [[...pixel({ x: span[0] * b.x, y: span[0] * b.y }), ...pixel({ x: span[1] * b.x, y: span[1] * b.y })]])
      .attr("class", "guide").attr("style", PALE);
    const tall = Math.hypot(tip[0] - base[0], tip[1] - base[1]);
    segment(layer(svg, "drop"), tall < 1 ? [] : [[...tip, ...base]]).attr("class", "guide").attr("style", INK);
    corner(layer(svg, "corner"), base, tall < 1 ? base : tip, Math.hypot(base[0] - origin[0], base[1] - origin[1]) < 12 ? pixel(b) : origin);
    // The shadow is drawn beside the line of b, on the side away from a, so that b does not hide it.
    const along = [pixel(b)[0] - origin[0], pixel(b)[1] - origin[1]], length = Math.hypot(...along);
    const turned = (b.x * a.y - b.y * a.x) >= 0 ? 1 : -1, out = [-turned * along[1] / length, turned * along[0] / length];
    const shifted = (point, gap) => [point[0] + out[0] * gap, point[1] + out[1] * gap];
    const long = Math.hypot(base[0] - origin[0], base[1] - origin[1]);
    segment(layer(svg, "shadow"), long < 4 ? [] : [[...shifted(origin, 9), ...shifted(base, 9)]]).attr("class", "segment")
      .attr("style", `${INK}; stroke-width: 4.5`).attr("marker-end", long < 16 ? null : "url(#ponta-projecao)");
    const va = [0, 0, a.x, a.y], vb = [0, 0, b.x, b.y], side = scale < 0 ? -turned : turned;
    const past = [pixel(b)[0] + 23 * along[0] / length, pixel(b)[1] + 23 * along[1] / length];
    const fits = past[0] > axes.left + 8 && past[0] < axes.right - 8 && past[1] > axes.top + 8 && past[1] < axes.bottom - 8;
    // With no room past the tip, the name goes beside b, away from the foot of the dashed line.
    const where = Math.abs(scale - 0.8) >= 0.18 ? 0.8 : 0.45;
    arrows(layer(svg, "b"), axes, [vb], "ponta-projecao").attr("class", "segment accent");
    arrows(layer(svg, "a"), axes, [va], "ponta-projecao").attr("class", "segment main");
    const middle = [(origin[0] + base[0]) / 2, (origin[1] + base[1]) / 2];
    labels(layer(svg, "labels"), [
      [...beside(axes, va, 0.6, side), "a"], [...(fits ? past : shifted(pixel({ x: b.x * where, y: b.y * where }), -15)), "b"],
      [...shifted(middle, 25), long < 4 ? "" : t("sombra", "shadow")]
    ]);
    grip(svg, axes, { name: "grip-a", point: a, label: t("Ponta de a", "Tip of a"), box, tone: "main", fit: awake(a), onMove: update });
    grip(svg, axes, { name: "grip-b", point: b, label: t("Ponta de b", "Tip of b"), box, fit: awake(b), onMove: update });
  });
  const result = reading(root);
  function update() {
    redraw();
    const product = dot(a, b), nb = norm(b), shadow = tidy(product / nb), scale = tidy(product / dot(b, b));
    const foot = [tidy(scale * b.x), tidy(scale * b.y)], rest = [tidy(a.x - foot[0]), tidy(a.y - foot[1])];
    const note = shadow < 0
      ? t(" A sombra cai para o lado contrário de b, e por isso a medida é negativa.", " The shadow falls on the side opposite to b, which is why the measure is negative.")
      : shadow === 0 ? t(" As setas são ortogonais, e a sombra some.", " The arrows are orthogonal, and the shadow vanishes.") : "";
    result.text(t(
      `a · b = ${format(product)} e ‖b‖ ${about(nb)}: a sombra de a sobre b mede ${format(product)} / ${format(nb)} ${about(shadow)}. Como seta, a projeção é ${wrap(scale)} · b ${equals(scale) === "=" ? "=" : "≈"} ${pair(...foot)}, e a sobra, ${pair(...rest)}, é ortogonal a b.${note}`,
      `a · b = ${format(product)} and ‖b‖ ${about(nb)}: the shadow of a on b measures ${format(product)} / ${format(nb)} ${about(shadow)}. As an arrow, the projection is ${wrap(scale)} · b ${equals(scale) === "=" ? "=" : "≈"} ${pair(...foot)}, and the leftover, ${pair(...rest)}, is orthogonal to b.${note}`));
  }
  update();
});

figure("direcao", root => {
  const g = { x: 3, y: 4 }, peak = Math.atan2(g.y, g.x) * 180 / Math.PI, size = norm(g), WIDE = 600, STACK = 300, U = 46;
  let angle = 0;
  const step = () => ({ x: tidy(Math.cos(angle * Math.PI / 180)), y: tidy(Math.sin(angle * Math.PI / 180)) });
  const gain = degrees => g.x * Math.cos(degrees * Math.PI / 180) + g.y * Math.sin(degrees * Math.PI / 180);
  hint(root, t("O gradiente g = (3; 4) fica parado. O passo d tem sempre comprimento 1, e a faixa grossa é a sombra de g na direção dele.",
    "The gradient g = (3, 4) stays still. The step d always has length 1, and the thick band is the shadow of g along it."));
  const bar = controls(root);
  // The buttons set directions that fall between two positions of the slider.
  const turn = slider(bar, {
    label: t("Direção de d", "Direction of d"), min: 0, max: 360, step: 1, value: 0,
    show: value => `${format(Math.round(angle) === value ? angle : value)}°`, onInput: value => { angle = value; turn.value = value; update(); }
  });
  const jumps = controls(root);
  [[t("na direção de g", "along g"), 0], [t("em ângulo reto", "at a right angle"), 90], [t("contra g", "against g"), 180]].forEach(([label, extra]) =>
    button(jumps, label, () => { angle = peak + extra; turn.value = Math.round(angle); update(); }));
  const redraw = canvas(root, t("O gradiente, o passo e a subida prevista em cada direção", "The gradient, the step and the predicted climb in each direction"),
    width => (width >= WIDE ? 330 : STACK + 250), (svg, width, height) => {
      arrowHead(svg, "ponta-direcao");
      const wide = width >= WIDE, ox = (wide ? 24 : (width - 5.8 * U) / 2) + 1.6 * U, oy = 12 + 4.6 * U;
      const at = (px, py) => [ox + px * U, oy - py * U], d = step(), rise = tidy(gain(angle)), foot = at(rise * d.x, rise * d.y);
      const scene = layer(svg, "scene"), away = d.x * g.y - d.y * g.x >= 0 ? 1 : -1;
      segment(layer(scene, "cross"), [[...at(-1.6, 0), ...at(4.2, 0)], [...at(0, -1.6), ...at(0, 4.6)]]).attr("class", "zero-line");
      layer(scene, "circle").selectAll("circle").data([0]).join("circle").attr("class", "guide").attr("style", PALE).attr("cx", ox).attr("cy", oy).attr("r", U);
      segment(layer(scene, "drop"), Math.hypot(foot[0] - at(g.x, g.y)[0], foot[1] - at(g.x, g.y)[1]) < 1 ? [] : [[...at(g.x, g.y), ...foot]])
        .attr("class", "guide").attr("style", INK);
      segment(layer(scene, "shadow"), Math.abs(rise) < 0.02 ? [] : [[ox, oy, ...foot]]).attr("class", "segment").attr("style", `${MAIN}; stroke-width: 7; stroke-linecap: round`);
      segment(layer(scene, "g"), [[ox, oy, ...at(g.x, g.y)]]).attr("class", "segment").attr("style", `${INK}; stroke-width: 2.5`).attr("marker-end", "url(#ponta-direcao)");
      segment(layer(scene, "d"), [[ox, oy, ...at(d.x, d.y)]]).attr("class", "segment accent").attr("marker-end", "url(#ponta-direcao)");
      labels(layer(scene, "names"), [
        [at(g.x, g.y)[0] + 12, at(g.x, g.y)[1] - 4, "g", "start"],
        [ox + (0.7 * d.x + away * 0.34 * d.y) * U, oy - (0.7 * d.y - away * 0.34 * d.x) * U, "d", "middle", "fill: var(--lesson-accent)"]
      ]).attr("style", item => item[4] || null);
      const plot = layer(svg, "plot").attr("transform", wide ? null : `translate(0,${STACK})`);
      const axes = plane(plot, width, wide ? height : 250, {
        x: [0, 360], y: [-6, 6], xLabel: t("direção do passo", "direction of the step"), yLabel: "",
        xTicks: d3.range(0, 361, 90), yTicks: [-5, 0, 5], xFormat: value => `${format(value)}°`, left: wide ? 370 : 44
      });
      segment(layer(plot, "peak"), [[axes.x(peak), axes.top, axes.x(peak), axes.bottom]]).attr("class", "guide").attr("style", PALE);
      curve(layer(plot, "curve"), axes, gain).attr("style", MAIN);
      segment(layer(plot, "bar"), [[axes.x(angle), axes.y(0), axes.x(angle), axes.y(rise)]]).attr("class", "segment").attr("style", `${MAIN}; stroke-width: 5`);
      layer(plot, "point").selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("style", "color: var(--lesson-accent)")
        .attr("r", 6).attr("cx", axes.x(angle)).attr("cy", axes.y(rise));
      labels(layer(plot, "notes"), [
        [axes.x(peak) + 6, axes.bottom - 10, t("direção de g", "direction of g"), "start"],
        [axes.left - 30, 14, t("subida prevista", "predicted climb"), "start"]
      ], "muted");
    });
  const result = reading(root);
  function update() {
    redraw();
    const d = step(), rise = tidy(gain(angle)), theta = between(g, d);
    const note = theta < 0.01
      ? t(" É a maior subida possível: o passo aponta para onde o gradiente aponta.", " It is the largest possible climb: the step points where the gradient points.")
      : Math.abs(theta - 90) < 0.01
        ? t(" O passo anda sobre a curva de nível, e a função não muda.", " The step walks along the contour line, and the function does not change.")
        : theta > 179.99 ? t(" É a descida mais íngreme, a direção que gradient descent usa.", " It is the steepest descent, the direction gradient descent uses.") : "";
    result.text(t(
      `Passo d ${equals(d.x) === "=" && equals(d.y) === "=" ? "=" : "≈"} ${pair(d.x, d.y)}, a ${format(theta)}° do gradiente. Subida prevista: g · d = 3 · ${wrap(d.x)} + 4 · ${wrap(d.y)} ${about(rise)}, o mesmo que ${format(size)} · cos ${format(theta)}°.${note}`,
      `Step d ${equals(d.x) === "=" && equals(d.y) === "=" ? "=" : "≈"} ${pair(d.x, d.y)}, at ${format(theta)}° from the gradient. Predicted climb: g · d = 3 · ${wrap(d.x)} + 4 · ${wrap(d.y)} ${about(rise)}, the same as ${format(size)} · cos ${format(theta)}°.${note}`));
  }
  update();
});

figure("gosto", root => {
  const w = { x: 4, y: -3 }, x = [-2, 7], y = [-4, 6], box = { x, y };
  const films = [{ name: "A", x: 4, y: 1 }, { name: "B", x: 1, y: 5 }, { name: "C", x: 3, y: 4 }, { name: "D", x: 5, y: 4 }];
  hint(root, t(...dragHint("Arraste a ponta do gosto w e mude o viés. Na área colorida, a nota é positiva.",
    "Drag the tip of the taste w and change the bias. In the tinted area, the score is positive.")));
  const bias = slider(controls(root), { label: t("Viés b", "Bias b"), min: -10, max: 10, step: 1, value: 0, show: value => format(value), onInput: () => update() });
  const score = film => tidy(dot(w, film) + bias.value);
  const redraw = canvas(root, t("Os filmes, o gosto e a fronteira", "The movies, the taste and the boundary"), squareHeight(x, y, 460), (svg, width, height) => {
    arrowHead(svg, "ponta-gosto");
    const axes = squarePlane(svg, width, height, x, y), pixel = p => [axes.x(p.x), axes.y(p.y)];
    const [x0, x1] = axes.x.domain(), [y0, y1] = axes.y.domain(), corners = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    // The part of the plane where w · x + b >= 0: walk around the rectangle and cut each side at the boundary.
    const value = p => w.x * p[0] + w.y * p[1] + bias.value, area = [];
    corners.forEach((p, i) => {
      const q = corners[(i + 1) % 4], vp = value(p), vq = value(q);
      if (vp >= 0) area.push(p);
      if (vp * vq < 0) area.push([p[0] + vp / (vp - vq) * (q[0] - p[0]), p[1] + vp / (vp - vq) * (q[1] - p[1])]);
    });
    layer(svg, "area").selectAll("path").data(area.length > 2 ? [area] : []).join("path")
      .attr("style", "fill: var(--lesson-main); fill-opacity: 0.13; stroke: none").attr("d", d3.line(p => axes.x(p[0]), p => axes.y(p[1])));
    // The boundary passes through the point of the line of w whose shadow on w is -b / ‖w‖.
    const near = { x: -bias.value * w.x / dot(w, w), y: -bias.value * w.y / dot(w, w) }, along = { x: -w.y, y: w.x };
    const span = inside(axes, near, along), ends = span && span.map(s => pixel({ x: near.x + s * along.x, y: near.y + s * along.y }));
    segment(layer(svg, "border"), ends ? [[...ends[0], ...ends[1]]] : []).attr("class", "segment").attr("style", `${INK}; stroke-width: 3`);
    const seen = near.x >= x0 && near.x <= x1 && near.y >= y0 && near.y <= y1, origin = pixel({ x: 0, y: 0 }), far = Math.hypot(near.x, near.y) * (axes.x(1) - axes.x(0));
    segment(layer(svg, "link"), seen && far > 4 && dot(near, w) < 0 ? [[...origin, ...pixel(near)]] : []).attr("class", "guide").attr("style", INK);
    corner(layer(svg, "corner"), pixel(near), seen && ends ? ends[1] : pixel(near), pixel({ x: near.x + w.x, y: near.y + w.y }));
    arrows(layer(svg, "w"), axes, [[0, 0, w.x, w.y]], "ponta-gosto").attr("class", "segment main");
    const tone = film => (score(film) > 0 ? "var(--lesson-main)" : score(film) < 0 ? "var(--lesson-accent)" : "var(--text-color)");
    layer(svg, "films").selectAll("circle").data(films).join("circle").attr("class", "dot").attr("r", 7)
      .attr("cx", film => axes.x(film.x)).attr("cy", film => axes.y(film.y)).attr("style", film => `color: ${tone(film)}`);
    // A short arrow has no room beside it: its name goes past the tip.
    const tip = pixel(w), reach = Math.hypot(tip[0] - origin[0], tip[1] - origin[1]);
    const name = reach < 60 ? [tip[0] + 24 * (tip[0] - origin[0]) / reach, tip[1] + 24 * (tip[1] - origin[1]) / reach + 4] : beside(axes, [0, 0, w.x, w.y], 0.55, -1, 15);
    labels(layer(svg, "labels"), [
      ...films.map(film => [axes.x(film.x) + 12, axes.y(film.y) - 11, `${film.name}: ${format(score(film))}`, "start"]),
      [...name, "w"]
    ]);
    grip(svg, axes, { name: "grip", point: w, label: t("Ponta do gosto w", "Tip of the taste w"), box, tone: "main", fit: awake(w), onMove: update });
  });
  const result = reading(root);
  function update() {
    redraw();
    const b = bias.value, away = Math.abs(b) / norm(w), scores = films.map(film => `${film.name} = ${format(score(film))}`).join(", ");
    const where = b === 0
      ? t("A fronteira passa pela origem, em ângulo reto com w.", "The boundary passes through the origin, at a right angle to w.")
      : t(`A fronteira fica a ${format(away)} da origem, para o lado ${b < 0 ? "que w aponta" : "contrário ao de w"}, em ângulo reto com w.`,
        `The boundary is ${format(away)} away from the origin, on the side ${b < 0 ? "w points to" : "opposite to w"}, at a right angle to w.`);
    result.text(t(`Gosto w = ${pair(w.x, w.y)} e viés b = ${format(b)}. Notas w · x + b: ${scores}. ${where}`,
      `Taste w = ${pair(w.x, w.y)} and bias b = ${format(b)}. Scores w · x + b: ${scores}. ${where}`));
  }
  update();
});
