// Interactive figures for the lesson on mean and spread: squares on the distances
// to the mean, a point cloud with a chosen correlation, and the spread of a dot product.
import { canvas, choices, controls, equals, figure, format, halo, hint, layer, plane, reading, slider, t } from "./lesson-kit.js";

// Small seeded generator (mulberry32), so everyone sees the same draws.
function generator(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

// Draws from the standard normal out of a uniform generator (Box-Muller).
const normal = next => () => Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next());

figure("espalhamento", root => {
  // The five trips of line A as distances to their mean of 30 minutes.
  const base = [-3, -1, 0, 1, 3], domain = [21.5, 38.5];
  const signed = value => `${value > 0 ? "+" : value < 0 ? "−" : ""}${format(Math.abs(value), 0)} min`;
  hint(root, t("O lado de cada quadrado é a distância de um tempo até a média, e o número dentro é a área. A variância é a área média dos cinco quadrados.",
    "The side of each square is the distance from one time to the mean, and the number inside is its area. The variance is the average area of the five squares."));
  const bar = controls(root);
  const stretch = slider(bar, {
    label: t("Esticar", "Stretch"), min: 0, max: 2, step: 0.5, value: 1, show: value => `${format(value, 1)}×`, onInput: () => update()
  });
  const shift = slider(bar, { label: t("Deslocar", "Shift"), min: -2, max: 2, step: 1, value: 0, show: signed, onInput: () => update() });
  // Pixels per minute. The same scale goes up the page, so the squares are squares.
  const unit = width => Math.min(40, (width - 28) / (domain[1] - domain[0]));
  const redraw = canvas(root, t("Cinco tempos em uma reta, com um quadrado sobre cada distância até a média",
    "Five times on a line, with a square on each distance to the mean"), width => Math.round(6 * unit(width)) + 104, (svg, width, height) => {
    const step = unit(width), span = step * (domain[1] - domain[0]), start = (width - span) / 2;
    const x = d3.scaleLinear().domain(domain).range([start, start + span]);
    const mean = 30 + shift.value, floor = height - 80, deviation = 2 * stretch.value;
    const distances = base.map(distance => distance * stretch.value);
    layer(svg, "axis").attr("class", "chart-axis").attr("transform", `translate(0,${floor})`)
      .call(d3.axisBottom(x).tickValues(d3.range(22, 39, 2)).tickFormat(value => format(value, 0)).tickSizeOuter(0).tickPadding(8));
    layer(svg, "unit").selectAll("text").data([t("minutos", "minutes")]).join("text").attr("class", "muted")
      .attr("x", start + span).attr("y", height - 4).attr("text-anchor", "end").attr("font-size", "0.85em").text(d => d);
    // Larger squares first, so the smaller ones stay visible on top of them.
    const sorted = distances.filter(distance => distance !== 0).sort((p, q) => Math.abs(q) - Math.abs(p));
    const side = distance => Math.abs(distance) * step, area = distance => format(distance * distance, 2);
    layer(svg, "squares").attr("class", "main").selectAll("rect").data(sorted).join("rect").attr("class", "box")
      .attr("x", distance => x(mean + Math.min(0, distance))).attr("y", distance => floor - side(distance))
      .attr("width", side).attr("height", side);
    // The area goes in the middle of its square, when the square has room for it.
    layer(svg, "areas").selectAll("text").data(sorted.filter(distance => side(distance) >= 8 * area(distance).length + 8)).join("text")
      .attr("x", distance => x(mean + distance / 2)).attr("y", distance => floor - side(distance) / 2).attr("dy", "0.35em")
      .attr("text-anchor", "middle").attr("font-size", "0.9em").text(area);
    layer(svg, "mean").selectAll("line").data([mean]).join("line").attr("class", "zero-line")
      .attr("x1", x).attr("x2", x).attr("y1", 20).attr("y2", floor);
    halo(layer(svg, "mean-name").selectAll("text").data([mean]).join("text").attr("x", x).attr("y", 14).attr("text-anchor", "middle")
      .text(value => `${t("média", "mean")} ${format(value, 0)}`));
    layer(svg, "dots").attr("class", "main").selectAll("circle").data(distances).join("circle").attr("class", "dot")
      .attr("cx", distance => x(mean + distance)).attr("cy", floor).attr("r", 5.5);
    // One standard deviation to each side of the mean.
    const reach = deviation > 0 ? [[x(mean - deviation), x(mean + deviation)]] : [];
    const band = layer(svg, "deviation").attr("class", "accent");
    band.selectAll("line.span").data(reach).join("line").attr("class", "segment accent span")
      .attr("x1", d => d[0]).attr("x2", d => d[1]).attr("y1", floor + 38).attr("y2", floor + 38);
    band.selectAll("line.end").data(reach.flat()).join("line").attr("class", "segment accent end")
      .attr("x1", d => d).attr("x2", d => d).attr("y1", floor + 32).attr("y2", floor + 44);
    layer(svg, "deviation-name").selectAll("text").data(reach).join("text").attr("x", x(mean)).attr("y", floor + 60)
      .attr("text-anchor", "middle").attr("font-size", "0.9em")
      .text(`${t("desvio padrão", "standard deviation")} ${format(deviation, 1)} ${t("para cada lado", "to each side")}`);
  });
  const result = reading(root);
  function update() {
    redraw();
    const mean = 30 + shift.value, distances = base.map(distance => distance * stretch.value);
    const squares = distances.map(distance => distance * distance), total = d3.sum(squares);
    const list = values => values.map(value => format(value, 2)).join(t("; ", ", "));
    result.text(`${t("Tempos", "Times")}: ${list(distances.map(distance => mean + distance))}. ${t("Média", "Mean")} ${format(mean, 0)}. ` +
      `${t("Quadrados das distâncias", "Squared distances")}: ${squares.map(value => format(value, 2)).join(" + ")} = ${format(total, 2)}. ` +
      `${t("Variância", "Variance")} ${format(total, 2)}/5 = ${format(total / 5, 2)}. ` +
      `${t("Desvio padrão", "Standard deviation")} ${format(Math.sqrt(total / 5), 2)}.`);
  }
  update();
});

figure("correlacao", root => {
  const count = 200, draw = normal(generator(11));
  // Two columns with mean 0, variance 1 and no correlation between them in this very sample.
  // Mixing them then gives a cloud whose measured correlation is exactly the chosen one.
  const center = values => { const mean = d3.mean(values); return values.map(value => value - mean); };
  const scaled = values => { const size = Math.sqrt(d3.mean(values, value => value * value)); return values.map(value => value / size); };
  const first = scaled(center(d3.range(count).map(draw)));
  const raw = center(d3.range(count).map(draw)), overlap = d3.mean(raw, (value, i) => value * first[i]);
  const second = scaled(raw.map((value, i) => value - overlap * first[i]));
  const limit = Math.ceil(2 * d3.max(first, (value, i) => Math.hypot(value, second[i]))) / 2;
  hint(root, t("Cada ponto é um par (x, y), medido em desvios padrão a partir das duas médias. Nos quadrantes pintados o produto das distâncias é positivo. Os anéis são os pontos de produto negativo.",
    "Each dot is a pair (x, y), measured in standard deviations from the two means. In the shaded quadrants the product of the distances is positive. The rings are the points with a negative product."));
  const chosen = slider(controls(root), {
    label: t("Correlação", "Correlation"), min: -1, max: 1, step: 0.05, value: 0.8, show: value => format(value, 2, 2), onInput: () => update()
  });
  const points = () => first.map((x, i) => [x, chosen.value * x + Math.sqrt(1 - chosen.value ** 2) * second[i]]);
  const ticks = d3.range(-Math.floor(limit), Math.floor(limit) + 1);
  const redraw = canvas(root, t("Nuvem de 200 pontos com a correlação escolhida", "Cloud of 200 points with the chosen correlation"),
    width => Math.min(width - 62, 380) + 74, (svg, width, height) => {
      // A square plot in the middle: the same pixels per unit on both axes, so correlation 0 looks round.
      const pad = (width - 62 - (height - 74)) / 2;
      const shade = layer(svg, "same-side").attr("class", "main");
      const axes = plane(svg, width, height, {
        x: [-limit, limit], y: [-limit, limit], left: 48 + pad, margin: 14 + pad, xTicks: ticks, yTicks: ticks,
        xLabel: t("distância de x até a média", "distance from x to its mean"), xFormat: value => format(value, 0), yFormat: value => format(value, 0)
      });
      shade.selectAll("rect").data([[0, limit], [-limit, 0]]).join("rect").attr("class", "box").style("stroke-width", 0)
        .attr("x", d => axes.x(d[0])).attr("width", axes.x(limit) - axes.x(0)).attr("y", d => axes.y(d[1])).attr("height", axes.y(0) - axes.y(limit));
      // The plane writes the name of the vertical axis at the far left, away from a centered plot.
      layer(svg, "y-name").selectAll("text").data([t("distância de y até a média", "distance from y to its mean")]).join("text")
        .attr("x", Math.max(2, axes.left - 46)).attr("y", 14).text(d => d);
      layer(svg, "dots").selectAll("circle").data(points()).join("circle").attr("class", d => d[0] * d[1] >= 0 ? "dot main" : "curve accent")
        .attr("cx", d => axes.x(d[0])).attr("cy", d => axes.y(d[1])).attr("r", d => d[0] * d[1] >= 0 ? 4 : 3);
    });
  const result = reading(root);
  function update() {
    redraw();
    const positive = points().filter(d => d[0] * d[1] > 1e-12).length, negative = points().filter(d => d[0] * d[1] < -1e-12).length;
    result.text(`${t("Correlação", "Correlation")} ${format(chosen.value, 2)}. ${t("Dos", "Of the")} ${count} ${t("pontos", "points")}, ` +
      `${positive} ${t("têm produto positivo (mesmo lado das duas médias) e", "have a positive product (same side of both means) and")} ` +
      `${negative} ${t("têm produto negativo", "have a negative product")}.`);
  }
  update();
});

figure("soma-dos-termos", root => {
  const samples = 4000, largest = 64, edge = 26;
  // sums[s * largest + d - 1] is the dot product of the first d components of pair s,
  // so moving the slider adds terms to the same draws instead of drawing everything again.
  const draw = normal(generator(5)), sums = new Float32Array(samples * largest);
  for (let s = 0; s < samples; s++) {
    let total = 0;
    for (let d = 0; d < largest; d++) { total += draw() * draw(); sums[s * largest + d] = total; }
  }
  let divided = false;
  hint(root, t("4.000 pares de vetores sorteados, cada componente com média 0 e variância 1. As barras mostram onde caem os produtos internos. Tracejado: um desvio padrão para cada lado.",
    "4,000 pairs of drawn vectors, each component with mean 0 and variance 1. The bars show where the dot products fall. Dashed: one standard deviation to each side."));
  const bar = controls(root);
  const size = slider(bar, { label: t("Componentes d", "Components d"), min: 1, max: largest, step: 1, value: 16, show: value => format(value, 0), onInput: () => update() });
  choices(bar, t("O que medir", "What to measure"), [
    { label: t("Produto interno", "Dot product"), divided: false }, { label: t("Dividido por √d", "Divided by √d"), divided: true }
  ], option => { divided = option.divided; update(); });
  const values = () => {
    const d = size.value, scale = divided ? Math.sqrt(d) : 1;
    return d3.range(samples).map(s => sums[s * largest + d - 1] / scale);
  };
  const spread = list => Math.sqrt(d3.mean(list, value => value * value) - d3.mean(list) ** 2);
  const redraw = canvas(root, t("Distribuição dos produtos internos sorteados", "Distribution of the drawn dot products"), 290,
    (svg, width, height) => {
      const list = values(), deviation = spread(list), bins = d3.range(-edge, edge + 1);
      // One bin of width 1 around each whole number. The rare values past the ends go into the last bins.
      const shares = new Map(bins.map(bin => [bin, 0]));
      for (const value of list) { const bin = Math.max(-edge, Math.min(edge, Math.round(value))); shares.set(bin, shares.get(bin) + 1 / samples); }
      const highest = Math.max(0.1, Math.ceil(d3.max(bins, bin => shares.get(bin)) * 20 - 1e-9) / 20);
      const axes = plane(svg, width, height, {
        x: [-edge - 0.5, edge + 0.5], y: [0, highest], xTicks: [-20, -10, 0, 10, 20], xFormat: value => format(value, 0),
        xLabel: divided ? t("produto interno dividido por √d", "dot product divided by √d") : t("produto interno", "dot product"),
        yLabel: t("fração dos sorteios", "share of the draws")
      });
      // The bar centered on zero already marks the middle.
      layer(svg, "zeros").selectAll("line").filter(d => d[0] === d[1]).remove();
      const half = (axes.x(1) - axes.x(0)) / 2;
      layer(svg, "bars").attr("class", "main").selectAll("rect").data(bins).join("rect").attr("class", "box")
        .attr("x", bin => axes.x(bin) - half).attr("width", 2 * half)
        .attr("y", bin => axes.y(shares.get(bin))).attr("height", bin => axes.bottom - axes.y(shares.get(bin)));
      layer(svg, "deviation").selectAll("line").data([-deviation, deviation]).join("line").attr("class", "guide accent")
        .attr("x1", d => axes.x(d)).attr("x2", d => axes.x(d)).attr("y1", axes.top).attr("y2", axes.bottom);
      halo(layer(svg, "deviation-name").selectAll("text").data([deviation]).join("text").attr("class", "strong")
        .attr("x", d => axes.x(d) + 8).attr("y", axes.top + 16).text(d => `σ ≈ ${format(d, 2)}`));
    });
  const result = reading(root);
  function update() {
    redraw();
    const d = size.value, root2 = Math.sqrt(d), measured = spread(values());
    const exact = `√${d} ${equals(root2, 2)} ${format(root2, 2)}`;
    result.text(divided
      ? `d = ${d}: ${t("cada produto interno dividido por", "each dot product divided by")} ${exact}. ` +
        `${t("Desvio padrão medido", "Measured standard deviation")}: ${format(measured, 2)}. ${t("A conta dá 1 para qualquer d.", "The calculation gives 1 for any d.")}`
      : `d = ${d}: ${t("desvio padrão medido nos 4.000 produtos internos", "standard deviation measured on the 4,000 dot products")}: ` +
        `${format(measured, 2)}. ${t("A conta dá", "The calculation gives")} ${exact}.`);
  }
  update();
});
