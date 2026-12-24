// Interactive figures of lesson 22: a circle turned into an ellipse, a drawing rebuilt from a few pieces of its SVD
// and a line that turns to find the direction in which the data spread the most.
import { arrowHead, canvas, clip, controls, equals, figure, format, halo, hint, layer, plane, reading, segment, slider, t } from "./lesson-kit.js";

// A vector written as in the text: (3; 4) in Portuguese, (3, 4) in English.
const pair = (x, y, digits = 2) => `(${format(x, digits)}${t(";", ",")} ${format(y, digits)})`;
// "= 5" or "≈ 2,24".
const about = (value, digits = 2) => `${equals(value, digits)} ${format(value, digits)}`;
const INK = "stroke: var(--text-color)";
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const sum = (list, f) => list.reduce((total, item) => total + f(item), 0);

// One unit has the same length on both axes: the y range is fixed and the x range grows with the width.
const squareHeight = (x, y, tallest = 440) => width => Math.min(tallest, (width - 50) * (y[1] - y[0]) / (x[1] - x[0]) + 74);
function squarePlane(svg, width, height, x, y, names = {}) {
  const unit = (height - 74) / (y[1] - y[0]), extra = Math.max(0, (width - 50) / unit - (x[1] - x[0])) / 2;
  const domain = [x[0] - extra, x[1] + extra], step = unit >= 34 ? 1 : 2;
  const ticks = ([low, high]) => d3.range(Math.ceil(low / step) * step, high + 1e-9, step);
  return plane(svg, width, height, { x: domain, y, xTicks: ticks(domain), yTicks: ticks(y), left: 36, ...names });
}

// Labels in pixels, [x, y, text, anchor], over a halo so that grid lines do not cross the letters.
const labels = (parent, list, tone = "strong") => halo(parent.selectAll("text").data(list).join("text").attr("class", tone)
  .attr("x", d => d[0]).attr("y", d => d[1]).attr("text-anchor", d => d[3] || "middle").attr("dominant-baseline", "middle").text(d => d[2]));

figure("circulo-elipse", root => {
  // The matrix of the lesson, with rows (3, 0) and (4, 5).
  const m = [3, 0, 4, 5], x = [-4, 4], y = [-7, 7];
  const apply = ([px, py]) => [m[0] * px + m[1] * py, m[2] * px + m[3] * py];
  hint(root, t("O círculo são as pontas das entradas de comprimento 1, e a elipse, as pontas das saídas. Gire o par de entradas v e w.",
    "The circle is the tips of the inputs of length 1, and the ellipse is the tips of the outputs. Turn the pair of inputs v and w."));
  const angle = slider(controls(root), {
    label: t("Ângulo de v", "Angle of v"), min: 0, max: 180, step: 5, value: 0, show: value => `${format(value)}°`, onInput: () => update()
  });
  // v at the chosen angle, w a quarter turn ahead of it, and what the matrix does to each.
  const state = () => {
    const turn = angle.value * Math.PI / 180, v = [Math.cos(turn), Math.sin(turn)], w = [-Math.sin(turn), Math.cos(turn)];
    const av = apply(v), aw = apply(w), long = Math.hypot(...av), short = Math.hypot(...aw);
    const between = Math.acos(clamp((av[0] * aw[0] + av[1] * aw[1]) / (long * short), -1, 1)) * 180 / Math.PI;
    return { v, w, av, aw, long, short, between, square: Math.abs(between - 90) < 1e-6 };
  };
  const redraw = canvas(root, t("O círculo das entradas, a elipse das saídas e as setas v, w, Av e Aw", "The circle of inputs, the ellipse of outputs and the arrows v, w, Av and Aw"), squareHeight(x, y, 520), (svg, width, height) => {
    arrowHead(svg, "ponta-circulo-elipse");
    const axes = squarePlane(svg, width, height, x, y), unit = axes.x(1) - axes.x(0);
    const { v, w, av, aw } = state(), at = ([px, py]) => [axes.x(px), axes.y(py)];
    const outline = d3.range(121).map(i => at(apply([Math.cos(i * Math.PI / 60), Math.sin(i * Math.PI / 60)])));
    layer(svg, "ellipse").attr("class", "accent").selectAll("path").data([outline]).join("path").attr("class", "curve")
      .attr("style", "stroke-width: 2; opacity: 0.75").attr("d", d3.line());
    layer(svg, "circle").attr("class", "main").selectAll("circle").data([0]).join("circle").attr("class", "curve")
      .attr("style", "stroke-width: 2; opacity: 0.75").attr("cx", axes.x(0)).attr("cy", axes.y(0)).attr("r", unit);
    const arrow = tip => [...at([0, 0]), ...at(tip)];
    segment(layer(svg, "outputs"), [arrow(av), arrow(aw)]).attr("class", "segment accent").attr("marker-end", "url(#ponta-circulo-elipse)");
    segment(layer(svg, "inputs"), [arrow(v), arrow(w)]).attr("class", "segment main").attr("marker-end", "url(#ponta-circulo-elipse)");
    // A name `gap` pixels past the tip of its arrow, moved `aside` pixels to the right of the direction of the arrow.
    const beyond = (tip, gap, aside = 0) => {
      const length = Math.hypot(...tip);
      return [axes.x(tip[0]) + (gap * tip[0] + aside * tip[1]) / length, axes.y(tip[1]) - (gap * tip[1] - aside * tip[0]) / length];
    };
    // The angle between two arrows, and the side of an input on which its name stays farther from the other three arrows.
    const apart = (p, q) => Math.abs(Math.atan2(p[0] * q[1] - p[1] * q[0], p[0] * q[0] + p[1] * q[1]));
    const clear = (tip, aside, others) => d3.min(others, other => apart([(unit + 4) * tip[0] + aside * tip[1], (unit + 4) * tip[1] - aside * tip[0]], other));
    const side = (tip, first, others) => clear(tip, first, others) >= clear(tip, -first, others) ? first : -first;
    labels(layer(svg, "tags"), [[...beyond(av, 15), "Av"], [...beyond(aw, 15), "Aw"],
      [...beyond(v, 4, side(v, 13, [w, av, aw])), "v"], [...beyond(w, 4, side(w, -13, [v, av, aw])), "w"]]);
  });
  const result = reading(root);
  function update() {
    redraw();
    const { v, w, av, aw, long, short, between, square } = state();
    const head = t(
      `v = ${pair(...v)} vai em Av = ${pair(...av)}, com ‖Av‖ ${about(long)}. w = ${pair(...w)} vai em Aw = ${pair(...aw)}, com ‖Aw‖ ${about(short)}.`,
      `v = ${pair(...v)} goes to Av = ${pair(...av)}, with ‖Av‖ ${about(long)}. w = ${pair(...w)} goes to Aw = ${pair(...aw)}, with ‖Aw‖ ${about(short)}.`);
    const tail = square
      ? t(` As saídas fazem 90° entre si: são os eixos da elipse. ${format(Math.max(long, short))} é o maior esticão possível e ${format(Math.min(long, short))}, o menor.`,
        ` The outputs are 90° apart: they are the axes of the ellipse. ${format(Math.max(long, short))} is the largest possible stretch and ${format(Math.min(long, short))} the smallest.`)
      : t(` As entradas fazem 90° entre si, e as saídas, ${format(between, 1)}°.`, ` The inputs are 90° apart, and the outputs ${format(between, 1)}°.`);
    result.text(head + tail);
  }
  update();
});

// A face on a square grid: 0.9 inside the head, 0.1 in the eyes, in the mouth and in the background.
function face(size) {
  const middle = (size - 1) / 2;
  return Array.from({ length: size }, (_, i) => Array.from({ length: size }, (_, j) => {
    const px = j - middle, py = i - middle, ring = px * px + (py + 1) ** 2;
    const head = px * px + py * py <= 10.5 ** 2, eye = (Math.abs(px) - 4) ** 2 + (py + 3.5) ** 2 <= 1.8 ** 2;
    const mouth = ring >= 5.5 ** 2 && ring <= 7.5 ** 2 && py >= 2.5;
    return head && !eye && !mouth ? 0.9 : 0.1;
  }));
}

// The pieces of the SVD of a table, largest first, by one-sided Jacobi rotations: the columns are turned in pairs
// until all of them are perpendicular. Each piece comes as { sigma, column, row }, with column = σu and row = v.
function pieces(table) {
  const count = table[0].length, a = table.map(row => row.slice());
  const v = Array.from({ length: count }, (_, i) => Array.from({ length: count }, (_, j) => Number(i === j)));
  for (let sweep = 0; sweep < 60; sweep++) {
    let turned = 0;
    for (let p = 0; p < count - 1; p++) {
      for (let q = p + 1; q < count; q++) {
        const alpha = sum(a, row => row[p] ** 2), beta = sum(a, row => row[q] ** 2), gamma = sum(a, row => row[p] * row[q]);
        if (Math.abs(gamma) <= 1e-13 * Math.sqrt(alpha * beta)) continue;
        turned += 1;
        const zeta = (beta - alpha) / (2 * gamma), tangent = (zeta < 0 ? -1 : 1) / (Math.abs(zeta) + Math.hypot(1, zeta));
        const cosine = 1 / Math.hypot(1, tangent), sine = cosine * tangent;
        for (const row of [...a, ...v]) {
          [row[p], row[q]] = [cosine * row[p] - sine * row[q], sine * row[p] + cosine * row[q]];
        }
      }
    }
    if (!turned) break;
  }
  return Array.from({ length: count }, (_, j) => ({ sigma: Math.sqrt(sum(a, row => row[j] ** 2)), column: a.map(row => row[j]), row: v.map(row => row[j]) }))
    .sort((first, second) => second.sigma - first.sigma);
}

figure("compressao", root => {
  const size = 24, original = face(size), parts = pieces(original).filter(part => part.sigma > 1e-9);
  const total = sum(parts, part => part.sigma ** 2), cost = 2 * size + 1, full = size * size;
  // The gradient of the site's palette, light for 0 and dark for 1.
  const shade = d3.scaleLinear().domain(d3.range(6).map(i => i / 5)).range(["#feba80", "#f8765c", "#d3436e", "#982d80", "#5f187f", "#231251"]).clamp(true);
  const rebuilt = k => original.map((_, i) => original[i].map((__, j) => sum(parts.slice(0, k), part => part.column[i] * part.row[j])));
  const plural = k => k === 1 ? t("1 peça", "1 piece") : t(`${k} peças`, `${k} pieces`);
  hint(root, t("À esquerda, o desenho original. À direita, a soma das k maiores peças da SVD dele. Mude k.",
    "On the left, the original drawing. On the right, the sum of the k largest pieces of its SVD. Change k."));
  const kept = slider(controls(root), {
    label: t("Peças k", "Pieces k"), min: 1, max: parts.length, step: 1, value: 3, show: value => format(value), onInput: () => update()
  });
  const side = width => Math.min(300, (width - 28) / 2);
  const redraw = canvas(root, t("O desenho original e a versão refeita com k peças", "The original drawing and the version rebuilt from k pieces"), width => side(width) + 40, (svg, width) => {
    const edge = side(width), cell = edge / size, start = (width - 2 * edge - 28) / 2;
    const pictures = [{ title: "original", grid: original }, { title: t(`soma de ${plural(kept.value)}`, `sum of ${plural(kept.value)}`), grid: rebuilt(kept.value) }];
    const groups = layer(svg, "pictures").selectAll("g").data(pictures).join("g").attr("transform", (_, i) => `translate(${start + i * (edge + 28)},30)`);
    groups.selectAll("rect.cell").data(picture => picture.grid.flatMap((row, i) => row.map((value, j) => ({ i, j, value })))).join("rect").attr("class", "cell")
      .attr("shape-rendering", "crispEdges").attr("x", d => d.j * cell).attr("y", d => d.i * cell).attr("width", cell + 0.5).attr("height", cell + 0.5)
      .attr("fill", d => shade(d.value));
    groups.selectAll("rect.frame").data([0]).join("rect").attr("class", "frame").attr("fill", "none").attr("style", `${INK}; stroke-width: 1`)
      .attr("width", edge + 0.5).attr("height", edge + 0.5);
    groups.selectAll("text").data(picture => [picture.title]).join("text").attr("x", edge / 2).attr("y", -10).attr("text-anchor", "middle").text(title => title);
  });
  const result = reading(root);
  function update() {
    redraw();
    const k = kept.value, stored = k * cost, share = 100 * sum(parts.slice(0, k), part => part.sigma ** 2) / total;
    const head = t(
      `Com ${plural(k)}: ${k} · ${cost} = ${format(stored)} números no lugar de ${format(full)}, ou ${format(100 * stored / full, 1)}%. Fica guardada ${format(share, 1)}% da soma dos quadrados.`,
      `With ${plural(k)}: ${k} · ${cost} = ${format(stored)} numbers instead of ${format(full)}, or ${format(100 * stored / full, 1)}%. This keeps ${format(share, 1)}% of the sum of squares.`);
    const tail = k === parts.length
      ? t(` O desenho voltou inteiro: o posto dele é ${parts.length}.`, ` The drawing is back in full: its rank is ${parts.length}.`)
      : "";
    result.text(head + tail);
  }
  update();
});

figure("pca", root => {
  const scores = [[8, 5], [6, 7], [4, 1], [2, 3], [5, 4]], mean = [d3.mean(scores, d => d[0]), d3.mean(scores, d => d[1])];
  const centered = scores.map(d => [d[0] - mean[0], d[1] - mean[1]]), total = sum(centered, d => d[0] ** 2 + d[1] ** 2);
  // The largest and the smallest spread are the eigenvalues of the 2 by 2 matrix with rows (a, b) and (b, c).
  const a = sum(centered, d => d[0] ** 2), b = sum(centered, d => d[0] * d[1]), c = sum(centered, d => d[1] ** 2);
  const best = (a + c) / 2 + Math.hypot((a - c) / 2, b), worst = total - best, x = [0, 10], y = [0, 8];
  hint(root, t("Cada ponto é um aluno. A reta gira em torno da média (5; 4), onde está o aluno 5. As marcas na reta são as sombras dos pontos.",
    "Each dot is a student. The line turns around the mean (5, 4), where student 5 sits. The marks on the line are the shadows of the dots."));
  const angle = slider(controls(root), {
    label: t("Ângulo da reta", "Angle of the line"), min: 0, max: 175, step: 5, value: 0, show: value => `${format(value)}°`, onInput: () => update()
  });
  // The shadow of each centered point on the line, and the sum of the squared shadows.
  const state = () => {
    const turn = angle.value * Math.PI / 180, d = [Math.cos(turn), Math.sin(turn)], shadows = centered.map(p => p[0] * d[0] + p[1] * d[1]);
    return { d, shadows, spread: sum(shadows, shadow => shadow ** 2) };
  };
  const redraw = canvas(root, t("As notas dos cinco alunos, a reta que gira e as sombras dos pontos nela", "The scores of the five students, the turning line and the shadows of the dots on it"), squareHeight(x, y, 520), (svg, width, height) => {
    const axes = squarePlane(svg, width, height, x, y, { xLabel: t("prova 1", "exam 1"), yLabel: t("prova 2", "exam 2") });
    const inside = clip(svg, axes, "recorte-pca"), { d, shadows } = state(), at = (px, py) => [axes.x(px), axes.y(py)];
    const feet = shadows.map(shadow => [mean[0] + shadow * d[0], mean[1] + shadow * d[1]]);
    segment(layer(svg, "line").attr("clip-path", inside), [[...at(mean[0] - 30 * d[0], mean[1] - 30 * d[1]), ...at(mean[0] + 30 * d[0], mean[1] + 30 * d[1])]])
      .attr("class", "segment accent").attr("style", "stroke-width: 2");
    segment(layer(svg, "drops").attr("clip-path", inside), scores.map((score, i) => [...at(...score), ...at(...feet[i])]))
      .attr("class", "guide").attr("style", `${INK}; stroke-width: 1.5; opacity: 0.6`);
    layer(svg, "shadows").attr("class", "accent").attr("clip-path", inside).selectAll("circle").data(feet).join("circle").attr("class", "dot").attr("r", 4.5)
      .attr("cx", foot => axes.x(foot[0])).attr("cy", foot => axes.y(foot[1]));
    layer(svg, "points").attr("class", "main").selectAll("circle").data(scores).join("circle").attr("class", "dot").attr("r", 6.5)
      .attr("cx", score => axes.x(score[0])).attr("cy", score => axes.y(score[1]));
    // Each number sits on the far side of its dot from the line, where neither the line nor the dashed drop crosses it.
    const above = d[0] < 0 ? [d[1], -d[0]] : [-d[1], d[0]];
    labels(layer(svg, "tags"), scores.map((score, i) => {
      const away = [score[0] - feet[i][0], score[1] - feet[i][1]], far = Math.hypot(...away);
      const [nx, ny] = far > 1e-9 ? [away[0] / far, away[1] / far] : above;
      return [axes.x(score[0]) + 16 * nx, axes.y(score[1]) - 16 * ny, String(i + 1)];
    }));
  });
  const result = reading(root);
  function update() {
    redraw();
    const { shadows, spread } = state(), list = shadows.map(shadow => format(shadow)).join(t("; ", ", "));
    const head = t(
      `Reta a ${format(angle.value)}°. Sombras dos alunos 1 a 5: ${list}. Espalhamento ${about(spread, 1)} de ${format(total)}, ou ${format(100 * spread / total, 1)}%.`,
      `Line at ${format(angle.value)}°. Shadows of students 1 to 5: ${list}. Spread ${about(spread, 1)} out of ${format(total)}, or ${format(100 * spread / total, 1)}%.`);
    const tail = Math.abs(spread - best) < 1e-9
      ? t(" É o máximo: esta direção é a primeira componente principal.", " That is the maximum: this direction is the first principal component.")
      : Math.abs(spread - worst) < 1e-9
        ? t(" É o mínimo: esta direção é a segunda componente principal.", " That is the minimum: this direction is the second principal component.")
        : "";
    result.text(head + tail);
  }
  update();
});
