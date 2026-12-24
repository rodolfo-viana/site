import {
  arrowHead, canvas, choices, controls, duration, equals, figure, format, halo, hint, layer, plane, reading,
  segment, slider, t, draggable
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

figure("seta", root => {
  const tail = { x: 0, y: 0 }, tip = { x: 3, y: 4 }, x = [-2, 7], y = [-2, 6], box = { x, y };
  // Moving the tail carries the whole arrow, so the vector stays the same. It stops where the tip would leave the box.
  const carry = (px, py) => {
    const dx = tip.x - tail.x, dy = tip.y - tail.y;
    const next = [clamp(px, x[0] - Math.min(0, dx), x[1] - Math.max(0, dx)), clamp(py, y[0] - Math.min(0, dy), y[1] - Math.max(0, dy))];
    [tip.x, tip.y] = [next[0] + dx, next[1] + dy];
    return next;
  };
  hint(root, t(...dragHint("Arraste o começo (ponto cheio) para levar a seta inteira, ou a ponta (anel) para mudar o vetor.",
    "Drag the tail (solid dot) to carry the whole arrow, or the tip (ring) to change the vector.")));
  const redraw = canvas(root, t("Uma seta com as duas componentes", "An arrow and its two components"), squareHeight(x, y), (svg, width, height) => {
    arrowHead(svg, "ponta-seta");
    const axes = squarePlane(svg, width, height, x, y), dx = tip.x - tail.x, dy = tip.y - tail.y;
    // The two legs: sideways first, then up or down.
    const legs = [[tail.x, tail.y, tip.x, tail.y], [tip.x, tail.y, tip.x, tip.y]].filter(d => d[0] !== d[2] || d[1] !== d[3]);
    segment(layer(svg, "legs"), legs.map(d => [axes.x(d[0]), axes.y(d[1]), axes.x(d[2]), axes.y(d[3])])).attr("class", "guide accent");
    arrows(layer(svg, "arrow"), axes, [[tail.x, tail.y, tip.x, tip.y]], "ponta-seta").attr("class", "segment main");
    const names = [];
    if (dx !== 0) names.push([axes.x(tail.x + dx / 2), axes.y(tail.y) + (dy >= 0 ? 15 : -15), format(dx)]);
    if (dy !== 0) names.push([axes.x(tip.x) + (dx >= 0 ? 10 : -10), axes.y(tail.y + dy / 2), format(dy), dx >= 0 ? "start" : "end"]);
    labels(layer(svg, "names"), names);
    grip(svg, axes, { name: "tail", point: tail, label: t("Começo da seta", "Tail of the arrow"), box, ring: false, tone: "main", fit: carry, onMove: update });
    grip(svg, axes, { name: "tip", point: tip, label: t("Ponta da seta", "Tip of the arrow"), box, onMove: update });
  });
  const result = reading(root);
  function update() {
    redraw();
    const dx = tip.x - tail.x, dy = tip.y - tail.y, size = v => format(Math.abs(v));
    const sideways = dx === 0 ? t("nada para os lados", "nothing sideways") : `${size(dx)} ${dx > 0 ? t("para a direita", "to the right") : t("para a esquerda", "to the left")}`;
    const upward = dy === 0 ? t("nada para cima", "nothing up") : `${size(dy)} ${dy > 0 ? t("para cima", "up") : t("para baixo", "down")}`;
    result.text(dx === 0 && dy === 0
      ? t(`O começo e a ponta estão em ${pair(tip.x, tip.y)}. É o vetor nulo, v = ${pair(0, 0)}.`,
        `The tail and the tip are both at ${pair(tip.x, tip.y)}. This is the zero vector, v = ${pair(0, 0)}.`)
      : t(`Do começo ${pair(tail.x, tail.y)} até a ponta ${pair(tip.x, tip.y)}: ${sideways} e ${upward}. O vetor é v = ${pair(dx, dy)}.`,
        `From the tail ${pair(tail.x, tail.y)} to the tip ${pair(tip.x, tip.y)}: ${sideways} and ${upward}. The vector is v = ${pair(dx, dy)}.`));
  }
  update();
});

figure("soma", root => {
  const a = { x: 3, y: 4 }, b = { x: 2, y: -1 }, x = [-4, 8], y = [-4, 8], box = { x: [-3, 5], y: [-3, 5] };
  // A tip stops where the sum would leave the plane (one unit above the bottom, to leave room for its name).
  const keep = other => (px, py) => [clamp(px, x[0] - other.x, x[1] - other.x), clamp(py, y[0] + 1 - other.y, y[1] - other.y)];
  const modes = [
    { label: "a + b", kind: "sum" }, { label: "b − a", kind: "difference" }, { label: t("mistura", "mixture"), kind: "mix" }
  ];
  let mode = modes[0];
  hint(root, t(...dragHint("Arraste as pontas de a e de b.", "Drag the tips of a and b.")));
  choices(controls(root), t("Conta", "Operation"), modes, next => { mode = next; update(); });
  const bar = controls(root);
  const share = slider(bar, { label: "t", min: 0, max: 1, step: 0.1, value: 0.5, show: v => format(v, 1), onInput: () => update() });
  const redraw = canvas(root, t("Duas setas e o resultado da conta", "Two arrows and the result of the operation"), squareHeight(x, y, 500), (svg, width, height) => {
    arrowHead(svg, "ponta-soma");
    const axes = squarePlane(svg, width, height, x, y);
    const sum = [a.x + b.x, a.y + b.y], s = share.value, mix = [(1 - s) * a.x + s * b.x, (1 - s) * a.y + s * b.y];
    const va = [0, 0, a.x, a.y], vb = [0, 0, b.x, b.y];
    const result = { sum: [0, 0, ...sum], difference: [a.x, a.y, b.x, b.y], mix: [0, 0, ...mix] }[mode.kind];
    // Copies of each arrow starting at the tip of the other one.
    arrows(layer(svg, "copy-b"), axes, mode.kind === "sum" ? [[a.x, a.y, ...sum]] : [], "ponta-soma").attr("class", "guide accent");
    arrows(layer(svg, "copy-a"), axes, mode.kind === "sum" ? [[b.x, b.y, ...sum]] : [], "ponta-soma").attr("class", "guide").attr("style", MAIN);
    segment(layer(svg, "between"), mode.kind === "mix" ? [[axes.x(a.x), axes.y(a.y), axes.x(b.x), axes.y(b.y)]] : []).attr("class", "guide").attr("style", INK);
    arrows(layer(svg, "a"), axes, [va], "ponta-soma").attr("class", "segment main");
    arrows(layer(svg, "b"), axes, [vb], "ponta-soma").attr("class", "segment accent");
    arrows(layer(svg, "result"), axes, [result], "ponta-soma").attr("class", "segment").attr("style", `${INK}; stroke-width: 3.5`);
    const name = { sum: "a + b", difference: "b − a", mix: t("mistura", "mixture") }[mode.kind];
    // The sum is named past its tip, where no other arrow passes. Near an edge of the plane the name
    // moves to the inner side, above or below the tip so that it stays off the arrow.
    const tipX = axes.x(sum[0]), tipY = axes.y(sum[1]), room = 60;
    const outward = sum[0] < 0 ? -1 : 1, fits = outward > 0 ? tipX + room <= width - 2 : tipX - room >= axes.left + 2;
    const toward = fits ? outward : -outward;
    const place = {
      sum: [tipX + 14 * toward, tipY + (fits ? -4 : sum[1] < 0 ? 14 : -14)],
      difference: beside(axes, result, 0.5, 1, 16), mix: [axes.x(mix[0]) + 14, axes.y(mix[1]) - 12]
    }[mode.kind];
    labels(layer(svg, "names"), [
      [...beside(axes, va, 0.55, 1), "a"], [...beside(axes, vb, 0.6, -1), "b"],
      [...place, name, mode.kind === "sum" && toward < 0 ? "end" : "start"]
    ]);
    grip(svg, axes, { name: "grip-a", point: a, label: t("Ponta de a", "Tip of a"), box, tone: "main", fit: keep(b), onMove: update });
    grip(svg, axes, { name: "grip-b", point: b, label: t("Ponta de b", "Tip of b"), box, fit: keep(a), onMove: update });
  });
  const result = reading(root);
  function update() {
    bar.style("display", mode.kind === "mix" ? null : "none");
    redraw();
    const s = share.value, pa = pair(a.x, a.y), pb = pair(b.x, b.y);
    result.text({
      sum: t(`a + b = ${pa} + ${pb} = ${pair(a.x + b.x, a.y + b.y)}. Por a e depois b, ou por b e depois a, o caminho termina no mesmo ponto.`,
        `a + b = ${pa} + ${pb} = ${pair(a.x + b.x, a.y + b.y)}. Along a and then b, or along b and then a, the path ends at the same point.`),
      difference: t(`b − a = ${pb} − ${pa} = ${pair(b.x - a.x, b.y - a.y)}. É o caminho da ponta de a até a ponta de b.`,
        `b − a = ${pb} − ${pa} = ${pair(b.x - a.x, b.y - a.y)}. It is the way from the tip of a to the tip of b.`),
      mix: t(`Com t = ${format(s, 1)}: ${format(1 - s, 1)} · ${pa} + ${format(s, 1)} · ${pb} = ${pair((1 - s) * a.x + s * b.x, (1 - s) * a.y + s * b.y)}.`,
        `With t = ${format(s, 1)}: ${format(1 - s, 1)} · ${pa} + ${format(s, 1)} · ${pb} = ${pair((1 - s) * a.x + s * b.x, (1 - s) * a.y + s * b.y)}.`)
    }[mode.kind]);
  }
  update();
});

figure("pitagoras", root => {
  const layouts = [
    { label: t("Quadrado inclinado", "Tilted square"), split: false }, { label: t("Dois quadrados", "Two squares"), split: true }
  ];
  let layout = layouts[0], moving = false;
  hint(root, t("Os quatro triângulos são iguais. Os números dentro das figuras são áreas.", "The four triangles are equal. The numbers inside the shapes are areas."));
  choices(controls(root), t("Arranjo", "Arrangement"), layouts, next => { layout = next; moving = true; update(); });
  const bar = controls(root), options = { min: 1, max: 6, step: 0.5, show: v => format(v), onInput: () => update() };
  const legA = slider(bar, { ...options, label: t("Cateto a", "Leg a"), value: 3 });
  const legB = slider(bar, { ...options, label: t("Cateto b", "Leg b"), value: 4 });
  const side = width => Math.min(330, width - 64);
  const redraw = canvas(root, t("Quatro triângulos dentro de um quadrado", "Four triangles inside a square"), width => side(width) + 56, (svg, width) => {
    const a = legA.value, b = legB.value, s = a + b, unit = side(width) / s, left = (width - side(width)) / 2, top = 30;
    const at = (px, py) => [left + px * unit, top + py * unit], points = list => list.map(p => at(...p).join(",")).join(" ");
    // Each triangle with the slide that takes it from the corners to the two rectangles.
    const triangles = [
      { corners: [[0, 0], [a, 0], [0, b]], slide: [0, a] }, { corners: [[a, 0], [s, 0], [s, a]], slide: [0, 0] },
      { corners: [[s, a], [s, s], [b, s]], slide: [-b, 0] }, { corners: [[b, s], [0, s], [0, b]], slide: [a, -b] }
    ];
    layer(svg, "square").attr("class", "accent").selectAll("rect").data([0]).join("rect").attr("class", "box")
      .attr("x", left).attr("y", top).attr("width", s * unit).attr("height", s * unit);
    const shift = d => layout.split ? `translate(${d.slide[0] * unit},${d.slide[1] * unit})` : "translate(0,0)";
    const drawn = layer(svg, "triangles").attr("class", "main").selectAll("polygon").data(triangles).join("polygon").attr("class", "box")
      .attr("style", "fill: color-mix(in srgb, currentColor 30%, var(--bg-color))").attr("points", d => points(d.corners));
    drawn.interrupt();
    (moving ? drawn.transition().duration(duration(700)) : drawn).attr("transform", shift);
    // The c sits just inside the tilted square, next to the hypotenuse of the first triangle.
    const inward = 13 / Math.hypot(a, b), [cx, cy] = at(a / 2, b / 2);
    const areas = layout.split
      ? [[...at(a / 2, a / 2), format(a * a)], [...at(a + b / 2, a + b / 2), format(b * b)]]
      : [[...at(s / 2, s / 2), format(a * a + b * b)], [cx + inward * b, cy + inward * a, "c"]];
    const shown = labels(layer(svg, "areas"), areas);
    shown.interrupt();
    if (moving) shown.attr("opacity", 0).transition().delay(duration(500)).duration(duration(300)).attr("opacity", 1);
    else shown.attr("opacity", 1);
    // Lengths along the top and the left side of the large square. On the left, the order depends on the layout.
    const upper = layout.split ? a : b, above = top - 12, before = left - 10;
    labels(layer(svg, "lengths"), [
      [at(a / 2, 0)[0], above, format(a)], [at(a + b / 2, 0)[0], above, format(b)],
      [before, at(0, upper / 2)[1], format(upper), "end"], [before, at(0, upper + (s - upper) / 2)[1], format(s - upper), "end"]
    ], "muted");
    moving = false;
  });
  const result = reading(root);
  function update() {
    redraw();
    const a = legA.value, b = legB.value, s = a + b, four = 2 * a * b, c = Math.hypot(a, b);
    result.text(layout.split
      ? t(`Os mesmos quatro triângulos ocupam ${format(four)}. Sobram dois quadrados: ${format(a * a)} + ${format(b * b)} = ${format(a * a + b * b)}.`,
        `The same four triangles take up ${format(four)}. Two squares are left: ${format(a * a)} + ${format(b * b)} = ${format(a * a + b * b)}.`)
      : t(`Quadrado grande: ${format(s)} × ${format(s)} = ${format(s * s)}. Quatro triângulos: 4 × ${format(a * b / 2)} = ${format(four)}. Sobra ${format(s * s)} − ${format(four)} = ${format(a * a + b * b)}, e a hipotenusa mede √${format(a * a + b * b)} ${about(c)}.`,
        `Big square: ${format(s)} × ${format(s)} = ${format(s * s)}. Four triangles: 4 × ${format(a * b / 2)} = ${format(four)}. What is left is ${format(s * s)} − ${format(four)} = ${format(a * a + b * b)}, and the hypotenuse is √${format(a * a + b * b)} ${about(c)}.`));
  }
  update();
});

figure("normas", root => {
  const v = { x: 3, y: 4 }, x = [-8.5, 8.5], y = [-8.5, 8.5], box = { x: [-5, 5], y: [-5, 5] };
  // The diamond of the L1 norm reaches |x| + |y| on the axes, and it has to stay on the plane.
  const fit = (px, py) => [px, Math.sign(py) * Math.min(Math.abs(py), 8 - Math.abs(px))];
  const rulers = [{ label: "L1", kind: "one" }, { label: "L2", kind: "two" }, { label: "L∞", kind: "max" }];
  let ruler = rulers[1];
  const measure = () => {
    const ax = Math.abs(v.x), ay = Math.abs(v.y);
    return { ax, ay, one: ax + ay, two: Math.hypot(ax, ay), max: Math.max(ax, ay) };
  };
  hint(root, t(...dragHint("Escolha a régua e arraste a ponta da seta. A linha colorida junta os pontos com a mesma norma.",
    "Pick the ruler and drag the tip of the arrow. The colored line joins the points with the same norm.")));
  choices(controls(root), t("Régua", "Ruler"), rulers, next => { ruler = next; update(); }, 1);
  const redraw = canvas(root, t("Um vetor e os pontos com a mesma norma", "A vector and the points with the same norm"), squareHeight(x, y, 500), (svg, width, height) => {
    arrowHead(svg, "ponta-normas");
    const axes = squarePlane(svg, width, height, x, y), m = measure(), r = m[ruler.kind];
    const px = (qx, qy) => `${axes.x(qx)},${axes.y(qy)}`;
    const outline = {
      one: `M${px(r, 0)}L${px(0, r)}L${px(-r, 0)}L${px(0, -r)}Z`,
      two: `M${px(r, 0)}A${axes.x(r) - axes.x(0)},${axes.y(0) - axes.y(r)} 0 1 0 ${px(-r, 0)}A${axes.x(r) - axes.x(0)},${axes.y(0) - axes.y(r)} 0 1 0 ${px(r, 0)}Z`,
      max: `M${px(r, r)}L${px(-r, r)}L${px(-r, -r)}L${px(r, -r)}Z`
    }[ruler.kind];
    layer(svg, "outline").attr("class", "accent").selectAll("path").data(r > 0 ? [outline] : []).join("path").attr("class", "curve").attr("d", d => d);
    // What each ruler adds up: both legs, the straight line, or only the longer leg.
    const across = [0, 0, v.x, 0], upward = [v.x, 0, v.x, v.y];
    const counted = { one: [across, upward], two: [], max: [m.ax >= m.ay ? across : upward] }[ruler.kind].filter(d => d[0] !== d[2] || d[1] !== d[3]);
    segment(layer(svg, "legs"), counted.map(d => [axes.x(d[0]), axes.y(d[1]), axes.x(d[2]), axes.y(d[3])])).attr("class", "guide").attr("style", INK);
    arrows(layer(svg, "arrow"), axes, [[0, 0, v.x, v.y]], "ponta-normas").attr("class", "segment main");
    layer(svg, "mark").attr("class", "accent").selectAll("circle").data(r > 0 ? [0] : []).join("circle").attr("class", "dot").attr("r", 5)
      .attr("cx", axes.x(r)).attr("cy", axes.y(0));
    labels(layer(svg, "names"), r > 0 ? [[axes.x(r) + 9, axes.y(0) - 13, format(r), "start"]] : []);
    grip(svg, axes, { name: "grip", point: v, label: t("Ponta do vetor", "Tip of the vector"), box, fit, onMove: update });
  });
  const result = reading(root);
  function update() {
    redraw();
    const m = measure(), ax = format(m.ax), ay = format(m.ay), all = `L1 = ${format(m.one)}, L2 ${about(m.two)}, L∞ = ${format(m.max)}.`;
    const shape = {
      one: t(`L1: ${ax} + ${ay} = ${format(m.one)}, e o losango junta os pontos com essa norma L1.`, `L1: ${ax} + ${ay} = ${format(m.one)}, and the diamond joins the points with this L1 norm.`),
      two: t(`L2: √(${ax}² + ${ay}²) ${about(m.two)}, e o círculo junta os pontos com essa norma L2.`, `L2: √(${ax}² + ${ay}²) ${about(m.two)}, and the circle joins the points with this L2 norm.`),
      max: t(`L∞: o maior entre ${ax} e ${ay} é ${format(m.max)}, e o quadrado junta os pontos com essa norma L∞.`, `L∞: the larger of ${ax} and ${ay} is ${format(m.max)}, and the square joins the points with this L∞ norm.`)
    }[ruler.kind];
    result.text(m.one === 0
      ? t("O vetor nulo mede 0 nas três réguas.", "The zero vector measures 0 with all three rulers.")
      : t(`Vetor ${pair(v.x, v.y)}. ${shape} As três: ${all}`, `Vector ${pair(v.x, v.y)}. ${shape} All three: ${all}`));
  }
  update();
});

figure("clipping", root => {
  const g = { x: 3, y: 4 }, x = [-6.5, 6.5], y = [-6.5, 6.5], box = { x: [-6, 6], y: [-6, 6] };
  hint(root, t(...dragHint("Arraste a ponta do gradiente e mude o limite. A seta cheia é o gradiente que o treino usa.",
    "Drag the tip of the gradient and change the limit. The solid arrow is the gradient the training uses.")));
  const limit = slider(controls(root), {
    label: t("Limite", "Limit"), min: 0.5, max: 6, step: 0.5, value: 2.5, show: v => format(v, 1), onInput: () => update()
  });
  // The factor is 1 inside the circle, so the zero vector never reaches the division.
  const clipped = () => {
    const size = Math.hypot(g.x, g.y), factor = size > limit.value ? limit.value / size : 1;
    return { size, factor, x: factor * g.x, y: factor * g.y };
  };
  const redraw = canvas(root, t("Um gradiente e o círculo do limite", "A gradient and the circle of the limit"), squareHeight(x, y, 500), (svg, width, height) => {
    arrowHead(svg, "ponta-clipping");
    const axes = squarePlane(svg, width, height, x, y), used = clipped(), cut = used.factor < 1;
    layer(svg, "circle").attr("class", "main").selectAll("circle").data([0]).join("circle").attr("class", "curve")
      .attr("cx", axes.x(0)).attr("cy", axes.y(0)).attr("r", axes.x(limit.value) - axes.x(0));
    arrows(layer(svg, "raw"), axes, cut ? [[0, 0, g.x, g.y]] : [], "ponta-clipping").attr("class", "guide accent");
    arrows(layer(svg, "used"), axes, [[0, 0, used.x, used.y]], "ponta-clipping").attr("class", "segment accent").attr("style", "stroke-width: 3.5");
    grip(svg, axes, { name: "grip", point: g, label: t("Ponta do gradiente", "Tip of the gradient"), box, onMove: update });
  });
  const result = reading(root);
  function update() {
    redraw();
    const used = clipped(), c = format(limit.value, 1), size = `‖g‖ ${about(used.size)}`;
    result.text(used.factor < 1
      ? t(`${size} passa do limite ${c}. Fator: ${c} / ${format(used.size)} ${about(used.factor)}. O gradiente usado é ${pair(used.x, used.y)}, de norma ${c}.`,
        `${size} is over the limit ${c}. Factor: ${c} / ${format(used.size)} ${about(used.factor)}. The gradient used is ${pair(used.x, used.y)}, with norm ${c}.`)
      : t(`${size} não passa do limite ${c}. O gradiente ${pair(g.x, g.y)} é usado como está.`,
        `${size} is not over the limit ${c}. The gradient ${pair(g.x, g.y)} is used as it is.`));
  }
  update();
});
