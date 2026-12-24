// Interactive figures of lesson 21: the directions a matrix keeps, the bike stations day by day
// and gradient descent along the axes of a tilted bowl.
import {
  arrowHead, button, canvas, choices, clip, controls, equals, figure, format, halo, hint, layer, plane, reading,
  segment, slider, t, draggable
} from "./lesson-kit.js";

// A vector written as in the text: (3; 4) in Portuguese, (3, 4) in English.
const pair = (x, y, digits = 2) => `(${format(x, digits)}${t(";", ",")} ${format(y, digits)})`;
// "= 5" or "≈ 2,24".
const about = (value, digits = 2) => `${equals(value, digits)} ${format(value, digits)}`;
const INK = "stroke: var(--text-color)";
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

// One unit has the same length on both axes: the y range is fixed and the x range grows with the width.
const squareHeight = (x, y, tallest = 440) => width => Math.min(tallest, (width - 50) * (y[1] - y[0]) / (x[1] - x[0]) + 74);
function squarePlane(svg, width, height, x, y, names = {}) {
  const unit = (height - 74) / (y[1] - y[0]), extra = Math.max(0, (width - 50) / unit - (x[1] - x[0])) / 2;
  const domain = [x[0] - extra, x[1] + extra], step = unit >= 34 ? 1 : 2;
  const ticks = ([low, high]) => d3.range(Math.ceil(low / step) * step, high + 1e-9, step);
  return plane(svg, width, height, { x: domain, y, xTicks: ticks(domain), yTicks: ticks(y), left: 36, ...names });
}

// Arrows in data units, [x1, y1, x2, y2]. One with no length is left out: its head would have no direction.
function arrows(parent, axes, list, head) {
  const drawn = list.filter(d => d[0] !== d[2] || d[1] !== d[3]).map(d => [axes.x(d[0]), axes.y(d[1]), axes.x(d[2]), axes.y(d[3])]);
  return segment(parent, drawn).attr("marker-end", `url(#${head})`);
}

// Labels in pixels, [x, y, text, anchor], over a halo so that grid lines do not cross the letters.
const labels = (parent, list, tone = "strong") => halo(parent.selectAll("text").data(list).join("text").attr("class", tone)
  .attr("x", d => d[0]).attr("y", d => d[1]).attr("text-anchor", d => d[3] || "middle").attr("dominant-baseline", "middle").text(d => d[2]));

figure("direcoes", root => {
  // Each matrix as [a, b, c, d], with rows (a, b) and (c, d).
  const matrices = [
    { label: t("A da aula", "A of the lesson"), m: [2, 1, 1, 2] },
    { label: t("bicicletas", "bikes"), m: [0.9, 0.2, 0.1, 0.8] },
    { label: t("giro de 90°", "90° turn"), m: [0, -1, 1, 0] },
    { label: t("cisalhamento", "shear"), m: [1, 1, 0, 1] }
  ];
  let matrix = matrices[0];
  const v = { x: 1, y: 0 }, x = [-3.5, 3.5], y = [-3.5, 3.5], reach = 1;
  const image = () => [matrix.m[0] * v.x + matrix.m[1] * v.y, matrix.m[2] * v.x + matrix.m[3] * v.y];
  // The cross product is zero when the two arrows lie on the same line.
  const state = () => {
    const [ax, ay] = image(), size = Math.hypot(v.x, v.y), cross = v.x * ay - v.y * ax, dot = v.x * ax + v.y * ay;
    const stretch = size ? Math.hypot(ax, ay) / size : 0;
    const angle = size && stretch ? Math.acos(clamp(dot / (size * size * stretch), -1, 1)) * 180 / Math.PI : 0;
    return { ax, ay, size, stretch, angle, steady: size > 0 && Math.abs(cross) < 1e-9, value: size ? dot / size ** 2 : 0 };
  };
  hint(root, t("Arraste a ponta de v (o anel). No teclado, use Tab para escolher a ponta e as setas para mover.",
    "Drag the tip of v (the ring). On a keyboard, use Tab to pick the tip and the arrow keys to move it."));
  choices(controls(root), t("Matriz", "Matrix"), matrices, next => { matrix = next; update(); });
  const redraw = canvas(root, t("A seta v, a seta Av e a reta de v", "The arrow v, the arrow Av and the line of v"), squareHeight(x, y), (svg, width, height) => {
    arrowHead(svg, "ponta-direcoes");
    const axes = squarePlane(svg, width, height, x, y), inside = clip(svg, axes, "recorte-direcoes");
    const { ax, ay, size, steady } = state(), far = size ? 20 / size : 0;
    // The line of v, on which Av has to land for v to be an eigenvector.
    segment(layer(svg, "line").attr("clip-path", inside), size ? [[axes.x(-far * v.x), axes.y(-far * v.y), axes.x(far * v.x), axes.y(far * v.y)]] : [])
      .attr("class", "guide").attr("style", `${INK}; stroke-width: 1.5; opacity: 0.6`);
    // On the same line the two arrows would overlap, so the image is drawn a few pixels to the side.
    const aside = steady ? 6 / Math.hypot(axes.x(v.x) - axes.x(0), axes.y(v.y) - axes.y(0)) : 0;
    const shift = [aside * (axes.y(v.y) - axes.y(0)), -aside * (axes.x(v.x) - axes.x(0))];
    segment(layer(svg, "image"), size && (ax || ay) ? [[axes.x(0) + shift[0], axes.y(0) + shift[1], axes.x(ax) + shift[0], axes.y(ay) + shift[1]]] : [])
      .attr("class", "segment accent").attr("marker-end", "url(#ponta-direcoes)");
    arrows(layer(svg, "arrow"), axes, [[0, 0, v.x, v.y]], "ponta-direcoes").attr("class", "segment main");
    // Each name sits beside its arrow, on the side away from the other one.
    // `turn` is +1 when Av is counterclockwise from v. A point at `fraction` of the arrow is moved `gap` pixels sideways.
    const turn = Math.sign(v.x * ay - v.y * ax) || 1;
    const beside = (px, py, fraction, side, gap) => {
      const length = Math.hypot(px, py) || 1;
      return [axes.x(fraction * px) - side * gap * py / length, axes.y(fraction * py) - side * gap * px / length];
    };
    const names = size ? [[...beside(v.x, v.y, 1, -turn, 25), "v"], [...beside(ax, ay, 0.75, turn, steady ? 22 : 16), "Av"]] : [];
    labels(layer(svg, "tags"), names);
    labels(layer(svg, "rows"), [[axes.right - 4, 14, `${t("linhas", "rows")} ${pair(matrix.m[0], matrix.m[1])} ${t("e", "and")} ${pair(matrix.m[2], matrix.m[3])}`, "end"]], "muted");
    const snap = value => clamp(Math.round(value * 2) / 2, -reach, reach);
    const move = (px, py) => {
      v.x = snap(px);
      v.y = snap(py);
      update();
    };
    const handle = layer(svg, "handle").attr("class", "main").selectAll("g").data([v]).join(enter => {
      const group = enter.append("g").attr("class", "handle").attr("tabindex", 0).attr("role", "slider");
      group.append("circle").attr("class", "hit").attr("r", 22);
      group.append("circle").attr("r", 11).attr("fill", "none").attr("stroke", "currentColor").attr("stroke-width", 2.5);
      return group;
    });
    handle.attr("transform", `translate(${axes.x(v.x)},${axes.y(v.y)})`).attr("aria-label", t("Ponta de v", "Tip of v"))
      .attr("aria-valuemin", -reach).attr("aria-valuemax", reach).attr("aria-valuenow", v.x)
      .attr("aria-valuetext", `x ${format(v.x)}, y ${format(v.y)}`);
    draggable(svg, handle, () => ({ x: axes.x(v.x), y: axes.y(v.y) }),
      (x, y) => move(axes.x.invert(x), axes.y.invert(y)));
    handle.on("keydown", event => {
      const by = { ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] }[event.key];
      if (!by) return;
      event.preventDefault();
      move(v.x + by[0], v.y + by[1]);
    });
  });
  const result = reading(root);
  function update() {
    redraw();
    const { ax, ay, size, stretch, angle, steady, value } = state(), both = `v = ${pair(v.x, v.y)}`;
    if (!size) {
      result.text(t("v é o vetor zero, que não conta como autovetor. Arraste a ponta para fora da origem.",
        "v is the zero vector, which does not count as an eigenvector. Drag the tip away from the origin."));
    } else if (steady) {
      result.text(t(
        `${both} e Av = ${pair(ax, ay)}: as duas setas estão na mesma reta. v é um autovetor, com autovalor λ ${about(value)}.`,
        `${both} and Av = ${pair(ax, ay)}: the two arrows are on the same line. v is an eigenvector, with eigenvalue λ ${about(value)}.`));
    } else {
      result.text(t(
        `${both} e Av = ${pair(ax, ay)}. A matriz girou a seta em ${format(angle, 1)}° e multiplicou o comprimento por ${format(stretch)}. Não é um autovetor.`,
        `${both} and Av = ${pair(ax, ay)}. The matrix turned the arrow by ${format(angle, 1)}° and multiplied its length by ${format(stretch)}. Not an eigenvector.`));
    }
  }
  update();
});

figure("estacoes", root => {
  const total = 300, last = 30, superscripts = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const power = n => String(n).split("").map(digit => superscripts[digit]).join("");
  let days = 0;
  hint(root, t("Escolha quantas bicicletas começam no Centro e avance um dia de cada vez. Cada ponto é um dia.",
    "Choose how many bikes start Downtown and advance one day at a time. Each dot is one day."));
  const bar = controls(root);
  const start = slider(bar, {
    label: t("Centro no dia 0", "Downtown on day 0"), min: 0, max: total, step: 10, value: total, show: value => format(value),
    onInput: () => { days = 0; update(); }
  });
  button(bar, t("Avançar 1 dia", "Advance 1 day"), () => { days = Math.min(last, days + 1); update(); });
  button(bar, t("Recomeçar", "Start over"), () => { days = 0; update(); });
  // One application of the matrix with rows (0.9, 0.2) and (0.1, 0.8) per day.
  const trail = () => {
    const list = [[start.value, total - start.value]];
    for (let day = 0; day < days; day++) {
      const [downtown, park] = list.at(-1);
      list.push([0.9 * downtown + 0.2 * park, 0.1 * downtown + 0.8 * park]);
    }
    return list;
  };
  const redraw = canvas(root, t("As bicicletas nas duas estações, um ponto por dia", "The bikes at the two stations, one dot per day"), width => clamp(width * 0.62, 280, 380), (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [0, 330], y: [0, 330], xLabel: t("bicicletas no Centro", "bikes Downtown"), yLabel: t("bicicletas no Parque", "bikes at the Park"),
      xTicks: [0, 100, 200, 300], yTicks: [0, 100, 200, 300], left: 40
    });
    const inside = clip(svg, axes, "recorte-estacoes"), at = (a, b) => [axes.x(a), axes.y(b)];
    segment(layer(svg, "total"), [[...at(total, 0), ...at(0, total)]]).attr("class", "guide").attr("style", `${INK}; stroke-width: 1.5; opacity: 0.6`);
    segment(layer(svg, "steady").attr("clip-path", inside), [[...at(0, 0), ...at(340, 170)]]).attr("class", "guide accent");
    labels(layer(svg, "tags"), [
      [axes.x(60) + 8, axes.y(240) - 6, t("300 bicicletas", "300 bikes"), "start"],
      [axes.x(318), axes.y(159) - 14, t(`reta de ${pair(2, 1)}`, `line of ${pair(2, 1)}`), "end"]
    ], "muted");
    layer(svg, "balance").attr("class", "accent").selectAll("circle").data([0]).join("circle").attr("r", 10).attr("fill", "none")
      .attr("stroke", "currentColor").attr("stroke-width", 2).attr("cx", axes.x(200)).attr("cy", axes.y(100));
    const list = trail();
    layer(svg, "trail").attr("class", "main").selectAll("circle").data(list).join("circle").attr("class", "dot")
      .attr("r", (_, i) => i === list.length - 1 ? 7 : 4).attr("cx", d => axes.x(d[0])).attr("cy", d => axes.y(d[1]));
  });
  const result = reading(root);
  function update() {
    redraw();
    const [downtown, park] = trail().at(-1), gap = Math.abs(start.value - 200), left = gap * 0.7 ** days;
    const where = t(`Dia ${days}: ${format(downtown, 1)} no Centro e ${format(park, 1)} no Parque.`,
      `Day ${days}: ${format(downtown, 1)} Downtown and ${format(park, 1)} at the Park.`);
    const end = days === last ? t(" A figura para no dia 30.", " The figure stops at day 30.") : "";
    result.text(gap === 0
      ? where + t(" É o equilíbrio: saem 20 do Centro, chegam 20 do Parque, e nada muda.", " This is the equilibrium: 20 leave Downtown, 20 arrive from the Park, and nothing changes.")
      : where + t(
        ` Distância até o equilíbrio, 200 e 100: ${format(gap)} · ${format(0.7)}${power(days)} ${about(left, 1)} bicicletas.`,
        ` Distance to the equilibrium, 200 and 100: ${format(gap)} · ${format(0.7)}${power(days)} ${about(left, 1)} bikes.`) + end);
  }
  update();
});

figure("ravina-eixos", root => {
  const x = [-4, 4], y = [-3, 3], steps = 30, first = [-3, 1];
  hint(root, t("Mexa na learning rate e no termo cruzado c. As retas tracejadas são os autovetores da hessiana.",
    "Change the learning rate and the cross term c. The dashed lines are the eigenvectors of the Hessian."));
  const bar = controls(root);
  const cross = slider(bar, { label: t("Termo cruzado c", "Cross term c"), min: 0, max: 1.8, step: 0.1, value: 1, show: value => format(value, 1), onInput: () => update() });
  const rate = slider(bar, { label: "Learning rate η", min: 0.05, max: 1, step: 0.05, value: 0.5, show: value => format(value), onInput: () => update() });
  // Loss x² + c·xy + y². Its Hessian has rows (2, c) and (c, 2), with eigenvalues 2 + c along (1, 1) and 2 − c along (1, −1).
  const setup = () => {
    const c = cross.value, eta = rate.value, steep = 2 + c, flat = 2 - c;
    return { c, eta, steep, flat, fast: 1 - eta * steep, slow: 1 - eta * flat };
  };
  const redraw = canvas(root, t("Curvas de nível, eixos da hessiana e trinta passos de gradient descent", "Contour lines, axes of the Hessian and thirty steps of gradient descent"), squareHeight(x, y), (svg, width, height) => {
    const axes = squarePlane(svg, width, height, x, y, { xLabel: "x", yLabel: "y" }), inside = clip(svg, axes, "recorte-ravina-eixos");
    const { c, eta, steep, flat } = setup(), unit = axes.x(1) - axes.x(0), path = [first];
    for (let i = 0; i < steps; i++) {
      const [px, py] = path.at(-1);
      // Far outside the map nothing is visible, and the numbers would only grow.
      if (Math.hypot(px, py) > 200) break;
      path.push([px - eta * (2 * px + c * py), py - eta * (c * px + 2 * py)]);
    }
    // Equal height steps, up to the loss at the corner (3, 3). Each level is an ellipse with its axes on the eigenvectors.
    const top = 18 + 9 * c, levels = d3.range(1, 13).map(i => top * i / 13);
    layer(svg, "contours").attr("class", "main").attr("clip-path", inside).selectAll("ellipse").data(levels).join("ellipse").attr("class", "curve")
      .attr("style", "stroke-width: 1.5; opacity: 0.7").attr("transform", `translate(${axes.x(0)},${axes.y(0)}) rotate(-45)`)
      .attr("rx", level => unit * Math.sqrt(2 * level / steep)).attr("ry", level => unit * Math.sqrt(2 * level / flat));
    segment(layer(svg, "eigen").attr("clip-path", inside), [[axes.x(-9), axes.y(-9), axes.x(9), axes.y(9)], [axes.x(-9), axes.y(9), axes.x(9), axes.y(-9)]])
      .attr("class", "guide").attr("style", `${INK}; stroke-width: 1.5`);
    const walk = layer(svg, "walk").attr("class", "accent").attr("clip-path", inside);
    segment(walk, d3.pairs(path).map(([a, b]) => [axes.x(a[0]), axes.y(a[1]), axes.x(b[0]), axes.y(b[1])])).attr("class", "segment").attr("style", "stroke-width: 1.5");
    walk.selectAll("circle").data(path).join("circle").attr("class", "dot").attr("r", (_, i) => i === 0 ? 7 : 4)
      .attr("cx", d => axes.x(d[0])).attr("cy", d => axes.y(d[1]));
    labels(layer(svg, "tags"), [
      [axes.x(2.45) + 10, axes.y(2.45) + 12, `λ = ${format(steep, 1)}`, "start"],
      [axes.x(2.45) + 10, axes.y(-2.45) - 12, `λ = ${format(flat, 1)}`, "start"]
    ]);
  });
  const result = reading(root);
  function update() {
    redraw();
    const { eta, steep, flat, fast, slow } = setup(), limit = 2 / steep, worst = Math.max(Math.abs(fast), Math.abs(slow));
    const left = 100 * worst ** steps, share = left > 0 && left < 0.1 ? `< ${format(0.1)}` : format(left, 1);
    const head = t(
      `Curvaturas ${format(steep, 1)} e ${format(flat, 1)}, κ ${about(steep / flat, 1)}. Limite: η < ${format(limit)}. Com η = ${format(eta)}, cada passo multiplica a parte íngreme por ${format(fast)} e a parte plana por ${format(slow)}.`,
      `Curvatures ${format(steep, 1)} and ${format(flat, 1)}, κ ${about(steep / flat, 1)}. Limit: η < ${format(limit)}. With η = ${format(eta)}, each step multiplies the steep part by ${format(fast)} and the flat part by ${format(slow)}.`);
    const verdict = Math.abs(worst - 1) < 1e-9
      ? t(" Com fator −1, o caminho fica pulando de um lado para o outro.", " With a factor of −1, the path keeps jumping from one side to the other.")
      : worst > 1
        ? t(" Passou do limite: o caminho escapa pelo eixo íngreme.", " Past the limit: the path escapes along the steep axis.")
        : t(` Converge, e depois de 30 passos sobra ${share}% da parte mais lenta.`, ` It converges, and after 30 steps ${share}% of the slowest part is left.`);
    result.text(head + verdict);
  }
  update();
});
