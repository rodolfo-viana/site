import {
  arrowHead, canvas, choices, clip, controls, curve, figure, format, hint, layer, plane, reading, segment, slider, t
} from "./lesson-kit.js";

figure("chuveiro", root => {
  const taps = [{ label: t("Mexer na quente", "Move the hot one"), hot: true }, { label: t("Mexer na fria", "Move the cold one"), hot: false }];
  let moving = taps[0];
  const temperature = (q, f) => (60 * q + 20 * f) / (q + f);
  const flow = v => `${format(v)} L/min`;
  hint(root, t("O gráfico mostra a temperatura quando uma torneira varia e a outra fica parada.",
    "The plot shows the temperature when one tap varies and the other stays put."));
  choices(controls(root), t("Torneira", "Tap"), taps, next => { moving = next; update(); });
  const bar = controls(root), options = { min: 0.5, max: 6, step: 0.5, value: 2, show: flow, onInput: () => update() };
  const hot = slider(bar, { ...options, label: t("Quente q", "Hot q") });
  const cold = slider(bar, { ...options, label: t("Fria f", "Cold f") });
  const slope = () => (moving.hot ? 40 * cold.value : -40 * hot.value) / (hot.value + cold.value) ** 2;
  const redraw = canvas(root, t("Temperatura em função de uma torneira", "Temperature as a function of one tap"), width => Math.min(360, Math.max(290, width * 0.55)), (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [0, 6.5], y: [15, 65], xLabel: moving.hot ? t("água quente (L/min)", "hot water (L/min)") : t("água fria (L/min)", "cold water (L/min)"),
      yLabel: t("temperatura (°C)", "temperature (°C)"), xTicks: d3.range(7), yTicks: d3.range(20, 61, 10), left: 32
    });
    const inside = clip(svg, axes, "recorte-chuveiro"), f = v => moving.hot ? temperature(v, cold.value) : temperature(hot.value, v);
    const x = moving.hot ? hot.value : cold.value, y = f(x), line = at => axes.y(y + slope() * (at - x));
    curve(layer(svg, "curve").attr("class", "main").attr("clip-path", inside), axes, f);
    segment(layer(svg, "tangent").attr("class", "accent").attr("clip-path", inside), [[axes.x(x - 1.5), line(x - 1.5), axes.x(x + 1.5), line(x + 1.5)]]).attr("class", "segment");
    layer(svg, "point").attr("class", "accent").selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 7).attr("cx", axes.x(x)).attr("cy", axes.y(y));
  });
  const result = reading(root);
  function update() {
    redraw();
    result.text(t(
      `T = ${format(temperature(hot.value, cold.value), 1)} °C. ${moving.hot ? "∂T/∂q" : "∂T/∂f"} ≈ ${format(slope())} graus por L/min.`,
      `T = ${format(temperature(hot.value, cold.value), 1)} °C. ${moving.hot ? "∂T/∂q" : "∂T/∂f"} ≈ ${format(slope())} degrees per L/min.`));
  }
  update();
});

// A map needs the same scale on both axes, or right angles would not look right.
const mapHeight = width => Math.min(440, (width - 50) * 0.75 + 74);
function mapPlane(svg, width, height, names) {
  const half = (width - 50) / ((height - 74) / 6) / 2, ticks = d3.range(-Math.floor(half), Math.floor(half) + 1);
  return plane(svg, width, height, { x: [-half, half], y: [-3, 3], ...names, xTicks: half > 5 ? ticks.filter(v => v % 2 === 0) : ticks, yTicks: d3.range(-3, 4), left: 36 });
}
const contours = (parent, axes, radii) => parent.selectAll("ellipse").data(radii).join("ellipse").attr("class", "curve")
  .attr("style", "stroke-width: 1.5; opacity: 0.7").attr("cx", axes.x(0)).attr("cy", axes.y(0))
  .attr("rx", d => axes.x(d[0]) - axes.x(0)).attr("ry", d => axes.y(0) - axes.y(d[1]));

figure("mapa", root => {
  const point = { x: 2, y: 1 }, height = ({ x, y }) => x ** 2 + 3 * y ** 2;
  const clamp = (value, limit) => Math.max(-limit, Math.min(limit, Math.round(value * 10) / 10));
  hint(root, t("Arraste o ponto. No teclado, use Tab para escolher o ponto e as setas para mover. As linhas ligam lugares da mesma altura.",
    "Drag the point. On a keyboard, use Tab to pick the point and the arrow keys to move it. The lines join places at the same height."));
  const redraw = canvas(root, t("Curvas de nível e a flecha do gradiente", "Contour lines and the gradient arrow"), mapHeight, (svg, width, tall) => {
    arrowHead(svg, "ponta-mapa");
    const axes = mapPlane(svg, width, tall, { xLabel: "x", yLabel: "y" }), inside = clip(svg, axes, "recorte-mapa");
    contours(layer(svg, "contours").attr("class", "main").attr("clip-path", inside), axes, d3.range(4, 49, 4).map(c => [Math.sqrt(c), Math.sqrt(c / 3)]));
    const gx = 2 * point.x, gy = 6 * point.y, size = 0.13, flat = gx === 0 && gy === 0;
    const arrow = sign => [axes.x(point.x), axes.y(point.y), axes.x(point.x + sign * size * gx), axes.y(point.y + sign * size * gy)];
    const up = layer(svg, "up").attr("clip-path", inside), down = layer(svg, "down").attr("clip-path", inside);
    segment(up, flat ? [] : [arrow(1)]).attr("class", "segment accent").attr("marker-end", "url(#ponta-mapa)");
    segment(down, flat ? [] : [arrow(-1)]).attr("class", "guide accent").attr("marker-end", "url(#ponta-mapa)");
    const handle = layer(svg, "handle").attr("class", "accent").selectAll("g").data([point]).join(enter => {
      const group = enter.append("g").attr("class", "handle").attr("tabindex", 0).attr("role", "slider");
      group.append("circle").attr("class", "hit").attr("r", 22);
      group.append("circle").attr("class", "dot").attr("r", 9);
      return group;
    });
    handle.attr("transform", `translate(${axes.x(point.x)},${axes.y(point.y)})`).attr("aria-label", t("Ponto no mapa", "Point on the map"))
      .attr("aria-valuemin", -4).attr("aria-valuemax", 4).attr("aria-valuenow", point.x)
      .attr("aria-valuetext", `x ${format(point.x)}, y ${format(point.y)}`);
    const move = (x, y) => {
      point.x = clamp(x, 4);
      point.y = clamp(y, 3);
      update();
    };
    handle.call(d3.drag().container(svg.node()).subject(() => ({ x: axes.x(point.x), y: axes.y(point.y) }))
      .on("drag", event => move(axes.x.invert(event.x), axes.y.invert(event.y))));
    handle.on("keydown", event => {
      const by = { ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] }[event.key];
      if (!by) return;
      event.preventDefault();
      move(point.x + by[0], point.y + by[1]);
    });
  });
  const result = reading(root);
  function update() {
    redraw();
    const { x, y } = point;
    result.text(t(
      `Em (${format(x)}; ${format(y)}), a altura é ${format(height(point))} e o gradiente é (${format(2 * x)}; ${format(6 * y)}). Cheia: subida. Tracejada: descida.`,
      `At (${format(x)}, ${format(y)}), the height is ${format(height(point))} and the gradient is (${format(2 * x)}, ${format(6 * y)}). Solid: uphill. Dashed: downhill.`));
  }
  update();
});

figure("ravina", root => {
  hint(root, t("Aumente o alongamento. Cada caminho usa a melhor learning rate fixa para aquele vale.",
    "Increase the stretch. Each path uses the best fixed learning rate for that valley."));
  const stretch = slider(controls(root), {
    label: t("Alongamento", "Stretch"), min: 1, max: 20, step: 1, value: 1, show: v => format(v), onInput: () => update()
  });
  // Loss (x² + k·y²) / 2. With η = 2 / (1 + k), both distances shrink by the same factor.
  const setup = () => {
    const k = stretch.value, rate = 2 / (1 + k);
    return { k, rate, factor: (k - 1) / (k + 1) };
  };
  const redraw = canvas(root, t("Trinta passos de gradient descent no mapa", "Thirty steps of gradient descent on the map"), mapHeight, (svg, width, height) => {
    const axes = mapPlane(svg, width, height, { xLabel: t("parâmetro 1", "parameter 1"), yLabel: t("parâmetro 2", "parameter 2") });
    const inside = clip(svg, axes, "recorte-ravina"), { k, rate } = setup(), path = [[-3.5, 1.5]];
    for (let i = 0; i < 30; i++) {
      const [x, y] = path.at(-1);
      path.push([x - rate * x, y - rate * k * y]);
    }
    // Equal height steps, up to the loss at the corner of the map.
    const top = (4 ** 2 + k * 3 ** 2) / 2, levels = d3.range(1, 13).map(i => top * i / 13);
    contours(layer(svg, "contours").attr("class", "main").attr("clip-path", inside), axes, levels.map(c => [Math.sqrt(2 * c), Math.sqrt(2 * c / k)]));
    const walk = layer(svg, "walk").attr("class", "accent").attr("clip-path", inside);
    segment(walk, d3.pairs(path).map(([a, b]) => [axes.x(a[0]), axes.y(a[1]), axes.x(b[0]), axes.y(b[1])])).attr("class", "segment").attr("style", "stroke-width: 1.5");
    walk.selectAll("circle").data(path).join("circle").attr("class", "dot").attr("r", (_, i) => i === 0 ? 7 : 4)
      .attr("cx", d => axes.x(d[0])).attr("cy", d => axes.y(d[1]));
  });
  const result = reading(root);
  function update() {
    redraw();
    const { rate, factor } = setup(), left = 100 * factor ** 30, remaining = left > 0 && left < 0.1 ? `< ${format(0.1)}` : format(left, 1);
    result.text(factor === 0
      ? t("η = 1. O vale é redondo, e um passo basta.", "η = 1. The valley is round, and one step is enough.")
      : t(`η ≈ ${format(rate, 3)}. Cada passo multiplica a distância até o fundo por ${format(factor, 3)}. Depois de 30 passos, sobra ${remaining}% dela.`,
        `η ≈ ${format(rate, 3)}. Each step multiplies the distance to the bottom by ${format(factor, 3)}. After 30 steps, ${remaining}% of it is left.`));
  }
  update();
});
