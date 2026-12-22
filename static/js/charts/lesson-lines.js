import {
  button, canvas, controls, figure, format, halo, hint, layer, money, plane, plus, reading, segment, slider, t, wrap
} from "./lesson-kit.js";

figure("taxi", root => {
  const base = 6, perKm = 3;
  hint(root, t("Cada bloco é um pedaço do preço. Aumente a distância e veja o que muda e o que fica igual.",
    "Each block is a piece of the price. Increase the distance and see what changes and what stays the same."));
  const km = slider(controls(root), {
    label: t("Distância", "Distance"), min: 0, max: 8, step: 1, value: 4, show: x => `${x} km`, onInput: () => update()
  });
  const redraw = canvas(root, t("Preço da corrida montado em blocos", "Price of the ride built from blocks"), 112, (svg, width) => {
    const x = d3.scaleLinear().domain([0, 30]).range([1, width - 1]);
    const blocks = [{ from: 0, to: base, text: (width < 420 ? "" : t("bandeirada ", "base fare ")) + money(base), tone: "accent" }]
      .concat(d3.range(km.value).map(i => ({ from: base + i * perKm, to: base + (i + 1) * perKm, text: "+3", tone: "main" })));
    const group = layer(svg, "blocks");
    const items = group.selectAll("g").data(blocks).join(enter => {
      const item = enter.append("g");
      item.append("rect").attr("class", "box").attr("y", 8).attr("height", 48);
      item.append("text").attr("y", 37).attr("text-anchor", "middle");
      return item;
    }).attr("class", d => d.tone).attr("transform", d => `translate(${x(d.from)},0)`);
    items.select("rect").attr("width", d => x(d.to) - x(d.from) - 2);
    items.select("text").attr("x", d => (x(d.to) - x(d.from) - 2) / 2).text(d => d.text);
    layer(svg, "scale").attr("class", "chart-axis").attr("transform", "translate(0,68)")
      .call(d3.axisBottom(x).tickValues(width < 420 ? [0, 6, 12, 18, 24, 30] : d3.range(0, 31, 3))
        .tickFormat(d => d === 0 || d === 30 ? "" : format(d)).tickSizeOuter(0));
    layer(svg, "unit").selectAll("text").data([t("reais", "dollars")]).join("text").attr("class", "muted")
      .attr("x", width - 2).attr("y", 104).attr("text-anchor", "end").text(d => d);
  });
  const result = reading(root);
  function update() {
    redraw();
    const price = 3 * km.value + 6;
    const sentence = t(`A corrida de ${km.value} km custa ${money(price)}.`, `The ${km.value} km ride costs ${money(price)}.`);
    result.text(`c(${km.value}) = 3 × ${km.value} + 6 = ${price}. ${sentence}`);
  }
  update();
});

figure("corrida", root => {
  const fares = d3.range(5).map(km => [km, 3 * km + 6]);
  canvas(root, t("Preço da corrida por distância", "Price of the ride by distance"), width => Math.min(360, Math.max(280, width * 0.55)), (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [0, 5], y: [0, 24], xLabel: t("distância em km", "distance in km"), yLabel: t("preço em R$", "price in $"), xTicks: d3.range(6), yTicks: d3.range(0, 25, 6), left: 36
    });
    segment(layer(svg, "line").attr("class", "main"), [[axes.x(0), axes.y(6), axes.x(5), axes.y(21)]]).attr("class", "segment");
    const points = layer(svg, "points").attr("class", "accent");
    points.selectAll("circle").data(fares).join("circle").attr("class", "dot").attr("r", 7)
      .attr("cx", d => axes.x(d[0])).attr("cy", d => axes.y(d[1]));
    halo(points.selectAll("text").data(fares).join("text").attr("class", "strong")
      .attr("x", d => axes.x(d[0]) + 10).attr("y", d => axes.y(d[1]) + 20).text(d => `(${d[0]}, ${d[1]})`));
  })();
});

figure("inclinacao", root => {
  const points = [{ x: 2, y: 3, name: "A" }, { x: 6, y: 5, name: "B" }];
  hint(root, t("Arraste os pontos A e B. No teclado, use Tab para escolher um ponto e as setas para mover.",
    "Drag points A and B. On a keyboard, use Tab to pick a point and the arrow keys to move it."));
  const clamp = value => Math.max(0, Math.min(10, Math.round(value)));
  const redraw = canvas(root, t("Reta que passa por dois pontos", "Line through two points"), width => Math.min(400, Math.max(300, width * 0.62)), (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [0, 10], y: [0, 10], xLabel: "x", yLabel: "y", xTicks: d3.range(11), yTicks: d3.range(0, 11, 2), left: 32
    });
    const [a, b] = points;
    const dx = b.x - a.x, dy = b.y - a.y;
    const px = p => axes.x(p.x), py = p => axes.y(p.y);
    let ends = [];
    if (dx !== 0) {
      const at = x => a.y + dy / dx * (x - a.x);
      // Clip the line to the visible square.
      const xs = [0, 10];
      if (dy !== 0) xs.push(a.x + (0 - a.y) * dx / dy, a.x + (10 - a.y) * dx / dy);
      const visible = xs.filter(x => x >= -1e-9 && x <= 10 + 1e-9 && at(x) >= -1e-9 && at(x) <= 10 + 1e-9);
      const [first, last] = d3.extent(visible);
      ends = [[axes.x(first), axes.y(at(first)), axes.x(last), axes.y(at(last))]];
    } else if (dy !== 0) {
      ends = [[px(a), axes.top, px(a), axes.bottom]];
    }
    segment(layer(svg, "line").attr("class", "main"), ends).attr("class", "segment");
    const legs = [];
    if (dx !== 0) legs.push([px(a), py(a), px(b), py(a)]);
    if (dy !== 0) legs.push([px(b), py(a), px(b), py(b)]);
    const triangle = layer(svg, "legs").attr("class", "accent");
    segment(triangle, legs).attr("class", "guide");
    const labels = [];
    if (dx !== 0) labels.push({ x: (px(a) + px(b)) / 2, y: py(a) + (dy >= 0 ? 20 : -10), anchor: "middle", text: `Δx = ${format(dx)}` });
    if (dy !== 0) {
      // Keep the label outside the triangle unless it would leave the plot.
      const left = dx < 0 ? b.x > 2 : b.x > 7;
      labels.push({ x: px(b) + (left ? -10 : 10), y: (py(a) + py(b)) / 2 + 5, anchor: left ? "end" : "start", text: `Δy = ${format(dy)}` });
    }
    halo(triangle.selectAll("text").data(labels).join("text").attr("class", "strong")
      .attr("x", d => d.x).attr("y", d => d.y).attr("text-anchor", d => d.anchor).text(d => d.text));

    const handles = layer(svg, "handles").attr("class", "main").selectAll("g").data(points).join(enter => {
      const handle = enter.append("g").attr("class", "handle").attr("tabindex", 0).attr("role", "slider");
      handle.append("circle").attr("class", "hit").attr("r", 22);
      handle.append("circle").attr("class", "dot").attr("r", 9);
      halo(handle.append("text").attr("class", "strong").attr("text-anchor", "middle").attr("y", -16).text(d => d.name));
      return handle;
    });
    handles.attr("transform", d => `translate(${px(d)},${py(d)})`)
      .attr("aria-label", d => `${t("Ponto", "Point")} ${d.name}`).attr("aria-valuenow", d => d.x)
      .attr("aria-valuemin", 0).attr("aria-valuemax", 10).attr("aria-valuetext", d => `x ${d.x}, y ${d.y}`);
    // Points hold data values, so give the drag their position in pixels.
    const inPixels = (_, d) => ({ x: px(d), y: py(d) });
    handles.call(d3.drag().container(svg.node()).subject(inPixels).on("drag", (event, d) => {
      d.x = clamp(axes.x.invert(event.x));
      d.y = clamp(axes.y.invert(event.y));
      update();
    }));
    handles.on("keydown", (event, d) => {
      const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key];
      if (!move) return;
      event.preventDefault();
      d.x = clamp(d.x + move[0]);
      d.y = clamp(d.y + move[1]);
      update();
    });
  });
  const result = reading(root);
  function update() {
    redraw();
    const [a, b] = points;
    const dx = b.x - a.x, dy = b.y - a.y;
    if (dx === 0) {
      result.text(dy === 0
        ? t("Os dois pontos estão no mesmo lugar. Um ponto só não define uma reta.",
          "The two points are in the same place. A single point does not define a line.")
        : t("Δx = 0: a reta ficou em pé. A conta pediria uma divisão por zero, então a inclinação não existe.",
          "Δx = 0: the line is vertical. We would have to divide by zero, so the slope does not exist."));
      return;
    }
    const slope = dy / dx;
    const direction = slope > 0 ? t("A reta sobe.", "The line goes up.")
      : slope < 0 ? t("A reta desce.", "The line goes down.") : t("A reta é plana.", "The line is flat.");
    const exact = Math.abs(slope * 100 - Math.round(slope * 100)) < 1e-9 ? "=" : "≈";
    result.text(`${t("Inclinação", "Slope")} = Δy ÷ Δx = ${wrap(dy)} ÷ ${wrap(dx)} ${exact} ${format(slope)}. ${direction}`);
  }
  update();
});

figure("botoes", root => {
  hint(root, t("Mexa em um controle de cada vez e descreva em voz alta o que a reta fez.",
    "Move one control at a time and say out loud what the line did."));
  const bar = controls(root);
  const w = slider(bar, { label: t("Inclinação w", "Slope w"), min: -3, max: 3, step: 0.5, value: 1, show: v => format(v), onInput: () => update() });
  const b = slider(bar, { label: t("Intercepto b", "Intercept b"), min: -4, max: 4, step: 0.5, value: 2, show: v => format(v), onInput: () => update() });
  const redraw = canvas(root, t("Reta com inclinação e intercepto ajustáveis", "Line with adjustable slope and intercept"), width => Math.min(380, Math.max(300, width * 0.6)), (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [-5, 5], y: [-8, 8], xLabel: "x", yLabel: "y", xTicks: d3.range(-5, 6), yTicks: d3.range(-8, 9, 4), left: 32
    });
    const at = x => w.value * x + b.value;
    const clip = svg.selectAll("clipPath").data([0]).join("clipPath").attr("id", "recorte-botoes")
      .selectAll("rect").data([0]).join("rect");
    clip.attr("x", axes.left).attr("y", axes.top).attr("width", axes.right - axes.left).attr("height", axes.bottom - axes.top);
    segment(layer(svg, "line").attr("class", "main").attr("clip-path", "url(#recorte-botoes)"),
      [[axes.x(-5), axes.y(at(-5)), axes.x(5), axes.y(at(5))]]).attr("class", "segment");
    // One step to the right, starting at the intercept.
    const step = layer(svg, "step").attr("class", "accent");
    const x0 = axes.x(0), x1 = axes.x(1), y0 = axes.y(at(0)), y1 = axes.y(at(1));
    segment(step, [[x0, y0, x1, y0], [x1, y0, x1, y1]]).attr("class", "guide");
    halo(step.selectAll("text").data(w.value === 0 ? [] : [`w = ${format(w.value)}`]).join("text").attr("class", "strong")
      .attr("x", x1 + 8).attr("y", (y0 + y1) / 2 + 5).text(d => d));
    const start = layer(svg, "start").attr("class", "main");
    start.selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 7).attr("cx", x0).attr("cy", y0);
    halo(start.selectAll("text").data([`b = ${format(b.value)}`]).join("text").attr("class", "strong")
      .attr("x", x0 - 12).attr("y", y0 + (w.value >= 0 ? -10 : 20)).attr("text-anchor", "end").text(d => d));
  });
  const result = reading(root);
  function update() {
    redraw();
    const atZero = format(b.value), atOne = format(w.value + b.value);
    result.text(`f(x) = ${wrap(w.value)} · x ${plus(b.value)}. ` + t(`Em x = 0 a reta vale ${atZero}, e em x = 1 vale ${atOne}.`,
      `At x = 0 the line is at ${atZero}, and at x = 1 it is at ${atOne}.`));
  }
  update();
});

// Invented listings: area in square meters and monthly rent.
const rents = [[30, 1300], [40, 1500], [50, 1950], [60, 2100], [70, 2550], [80, 2600]];
const best = (() => {
  const meanX = d3.mean(rents, d => d[0]), meanY = d3.mean(rents, d => d[1]);
  const w = d3.sum(rents, d => (d[0] - meanX) * (d[1] - meanY)) / d3.sum(rents, d => (d[0] - meanX) ** 2);
  return { w, b: meanY - w * meanX };
})();
const meanSquaredError = (w, b) => d3.mean(rents, d => (d[1] - (w * d[0] + b)) ** 2);

figure("ajuste", root => {
  hint(root, t("Cada ponto é um apartamento. Mova a reta e tente deixar a média dos erros ao quadrado a menor possível.",
    "Each point is an apartment. Move the line and try to make the mean of the squared errors as small as you can."));
  const bar = controls(root);
  const w = slider(bar, { label: t("Inclinação w", "Slope w"), min: 0, max: 50, step: 1, value: 10, show: v => format(v), onInput: () => update() });
  const b = slider(bar, { label: t("Intercepto b", "Intercept b"), min: 0, max: 1600, step: 20, value: 800, show: v => format(v), onInput: () => update() });
  button(bar, t("Mostrar a melhor reta", "Show the best line"), () => { w.value = best.w; b.value = best.b; update(); });
  let record = Infinity;
  const redraw = canvas(root, t("Aluguel de seis apartamentos e uma reta ajustável", "Rent of six apartments and an adjustable line"), width => Math.min(400, Math.max(320, width * 0.62)), (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [20, 90], y: [0, 3500], xLabel: t("área em m²", "area in m²"), yLabel: t("aluguel em R$", "rent in $"),
      xTicks: [20, 30, 40, 50, 60, 70, 80, 90], yTicks: d3.range(0, 3501, 500), left: 58
    });
    const at = x => w.value * x + b.value;
    const clip = svg.selectAll("clipPath").data([0]).join("clipPath").attr("id", "recorte-ajuste")
      .selectAll("rect").data([0]).join("rect");
    clip.attr("x", axes.left).attr("y", axes.top).attr("width", axes.right - axes.left).attr("height", axes.bottom - axes.top);
    segment(layer(svg, "line").attr("class", "main").attr("clip-path", "url(#recorte-ajuste)"),
      [[axes.x(20), axes.y(at(20)), axes.x(90), axes.y(at(90))]]).attr("class", "segment");
    segment(layer(svg, "errors").attr("class", "accent").attr("clip-path", "url(#recorte-ajuste)"),
      rents.map(([x, y]) => [axes.x(x), axes.y(y), axes.x(x), axes.y(at(x))])).attr("class", "guide");
    layer(svg, "points").attr("class", "accent").selectAll("circle").data(rents).join("circle").attr("class", "dot").attr("r", 7)
      .attr("cx", d => axes.x(d[0])).attr("cy", d => axes.y(d[1]))
      .selectAll("title").data(d => [d]).join("title")
      .text(d => `${d[0]} m²: ${money(d[1])}, ${t("a reta diz", "the line says")} ${money(at(d[0]))}`);
  });
  const result = reading(root);
  function update() {
    redraw();
    const error = meanSquaredError(w.value, b.value);
    record = Math.min(record, error);
    result.text(t(`Média dos erros ao quadrado: ${format(error, 0)}. Sua menor até agora: ${format(record, 0)}.`,
      `Mean of the squared errors: ${format(error, 0)}. Your lowest so far: ${format(record, 0)}.`));
  }
  update();
});
