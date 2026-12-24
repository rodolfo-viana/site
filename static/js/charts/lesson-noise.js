// Interactive figures for the lesson on adding noise (reparameterization, 2D Gaussians, diffusion).
import { canvas, clip, controls, figure, format, halo, hint, layer, plane, reading, segment, slider, t } from "./lesson-kit.js";

const whole = value => format(value, 0);
const tidy = value => Math.abs(value) < 0.005 ? 0 : value;
const wrapped = (value, digits = 1) => value < 0 ? `(${format(value, digits)})` : format(value, digits);
const bell = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);

// Small seeded generator (mulberry32), so the first paint is the same for everyone.
function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let z = state;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

// Standard normal draws from a uniform generator (Box-Muller).
function gaussian(random) {
  return () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
}

figure("reparam", root => {
  const draw = gaussian(seeded(7));
  const draws = d3.range(11).map(() => Math.max(-3.2, Math.min(3.2, draw())));
  hint(root, t("Mude a média, o desvio padrão e o ε destacado. Os pontos de cima nunca saem do lugar.",
    "Change the mean, the standard deviation and the highlighted ε. The points on top never move."));
  const bar = controls(root);
  const mean = slider(bar, { label: t("Média μ", "Mean μ"), min: 140, max: 160, step: 1, value: 150, show: whole, onInput: () => update() });
  const deviation = slider(bar, { label: t("Desvio σ", "Deviation σ"), min: 1, max: 6, step: 0.5, value: 3, show: v => format(v, 1), onInput: () => update() });
  const noise = slider(bar, { label: t("Ruído ε", "Noise ε"), min: -3, max: 3, step: 0.1, value: 2, show: v => format(v, 1), onInput: () => update() });
  const redraw = canvas(root, t("Sorteios de ε levados a x = μ + σε", "Draws of ε carried to x = μ + σε"), 320, (svg, width, tall) => {
    const left = 16, right = width - 16, top = 96, bottom = tall - 46;
    const above = d3.scaleLinear().domain([-3.6, 3.6]).range([left, right]);
    const below = d3.scaleLinear().domain([120, 180]).range([left, right]);
    const mu = mean.value, sigma = deviation.value, eps = noise.value, carry = e => below(mu + sigma * e);
    const high = z => top - bell(z) * 130, low = x => bottom - bell((x - mu) / sigma) / sigma * 280;

    const shape = (scale, y, [from, to], base) => {
      const points = d3.range(121).map(i => from + (to - from) * i / 120);
      return d3.area().x(v => scale(v)).y0(base).y1(v => y(v))(points);
    };
    layer(svg, "bells").attr("class", "main").selectAll("path").data([shape(above, high, [-3.6, 3.6], top), shape(below, low, [120, 180], bottom)])
      .join("path").attr("class", "box").style("stroke-width", 1).attr("d", d => d);
    layer(svg, "rulers").selectAll("line").data([top, bottom]).join("line").attr("class", "zero-line")
      .attr("x1", left).attr("x2", right).attr("y1", d => d).attr("y2", d => d);

    layer(svg, "links").selectAll("line").data(draws).join("line").style("stroke", "var(--text-pale-color)").style("stroke-width", 1)
      .attr("x1", e => above(e)).attr("y1", top).attr("x2", e => carry(e)).attr("y2", bottom);
    layer(svg, "ends").selectAll("circle").data(draws.flatMap(e => [[above(e), top], [carry(e), bottom]])).join("circle")
      .style("fill", "var(--text-pale-color)").attr("r", 3).attr("cx", d => d[0]).attr("cy", d => d[1]);

    const marks = [...d3.range(-3, 4).map(v => ({ x: above(v), y: top + 17, text: format(v, 0) })),
      ...d3.range(130, 171, 10).map(v => ({ x: below(v), y: bottom + 17, text: format(v, 0) }))];
    layer(svg, "ticks").selectAll("line").data(marks).join("line").attr("class", "zero-line").style("stroke-width", 1)
      .attr("x1", d => d.x).attr("x2", d => d.x).attr("y1", d => d.y - 17).attr("y2", d => d.y - 12);
    halo(layer(svg, "numbers").attr("class", "muted").selectAll("text").data(marks).join("text").attr("text-anchor", "middle")
      .attr("x", d => d.x).attr("y", d => d.y).text(d => d.text));
    layer(svg, "names").selectAll("text").data([
      { x: left, y: 14, anchor: "start", text: t("ruído puro ε", "pure noise ε") },
      { x: right, y: tall - 6, anchor: "end", text: "x = μ + σε" }
    ]).join("text").attr("x", d => d.x).attr("y", d => d.y).attr("text-anchor", d => d.anchor).text(d => d.text);

    const chosen = layer(svg, "chosen").attr("class", "accent");
    segment(chosen, [[above(eps), top, carry(eps), bottom]]).attr("class", "segment accent");
    chosen.selectAll("circle").data([[above(eps), top], [carry(eps), bottom]]).join("circle").attr("class", "dot").attr("r", 6)
      .attr("cx", d => d[0]).attr("cy", d => d[1]);
    const labels = [
      { x: above(eps), y: top - 12, text: `ε = ${format(eps, 1)}` },
      { x: carry(eps), y: bottom - 12, text: `x = ${format(mu + sigma * eps, 1)}` }
    ];
    halo(layer(svg, "labels").selectAll("text").data(labels).join("text").attr("class", "strong")
      .attr("text-anchor", d => d.x > width - 90 ? "end" : "start").attr("x", d => d.x + (d.x > width - 90 ? -10 : 10)).attr("y", d => d.y).text(d => d.text));
  });
  const result = reading(root);
  function update() {
    redraw();
    const mu = mean.value, sigma = deviation.value, eps = tidy(noise.value), x = mu + sigma * eps;
    result.text(t(
      `ε = ${format(eps, 1)} vira x = ${whole(mu)} + ${format(sigma, 1)} · ${wrapped(eps)} = ${format(x, 1)}. Um empurrãozinho de 0,1 em μ soma 0,1 a x. Um de 0,1 em σ soma ${format(tidy(0.1 * eps), 2)} a x, que é 0,1 · ε.`,
      `ε = ${format(eps, 1)} becomes x = ${whole(mu)} + ${format(sigma, 1)} · ${wrapped(eps)} = ${format(x, 1)}. A little nudge of 0.1 in μ adds 0.1 to x. One of 0.1 in σ adds ${format(tidy(0.1 * eps), 2)} to x, which is 0.1 · ε.`));
  }
  update();
});

figure("nuvem", root => {
  const draw = gaussian(seeded(28)), draws = d3.range(300).map(() => [draw(), draw()]);
  hint(root, t("Mude os dois desvios padrão e a correlação. Os 300 sorteios de ε são sempre os mesmos.",
    "Change the two standard deviations and the correlation. The 300 draws of ε are always the same."));
  const bar = controls(root);
  const first = slider(bar, { label: t("Desvio σ₁", "Deviation σ₁"), min: 0.5, max: 2, step: 0.1, value: 1, show: v => format(v, 1), onInput: () => update() });
  const second = slider(bar, { label: t("Desvio σ₂", "Deviation σ₂"), min: 0.5, max: 2, step: 0.1, value: 1, show: v => format(v, 1), onInput: () => update() });
  const link = slider(bar, { label: t("Correlação", "Correlation"), min: -0.9, max: 0.9, step: 0.1, value: 0.6, show: v => format(tidy(v), 1), onInput: () => update() });

  // Covariance matrix, its triangular factor and its eigenvectors, from the three sliders.
  function state() {
    const s1 = first.value, s2 = second.value, rho = tidy(link.value);
    const a = s1 * s1, b = rho * s1 * s2, c = s2 * s2;
    const factor = [[s1, 0], [rho * s2, s2 * Math.sqrt(1 - rho * rho)]];
    const middle = (a + c) / 2, spread = Math.hypot((a - c) / 2, b);
    const angle = Math.atan2(2 * b, a - c) / 2;
    return {
      a, b, c, factor, round: spread < 1e-9,
      long: Math.sqrt(middle + spread), short: Math.sqrt(Math.max(0, middle - spread)),
      along: [Math.cos(angle), Math.sin(angle)], across: [Math.sin(angle), -Math.cos(angle)]
    };
  }
  const side = width => Math.min(width - 54, 380);
  const redraw = canvas(root, t("Nuvem de pontos de uma normal em duas dimensões", "Cloud of points of a normal in two dimensions"),
    width => side(width) + 74, (svg, width, tall) => {
      const left = Math.max(40, (width - side(width)) / 2);
      const axes = plane(svg, width, tall, {
        x: [-4.4, 4.4], y: [-4.4, 4.4], xLabel: "x₁", yLabel: "x₂", xTicks: [-4, -2, 0, 2, 4], yTicks: [-4, -2, 0, 2, 4],
        left, margin: width - left - side(width)
      });
      const { factor, long, short, along, across } = state();
      const place = ([e1, e2]) => [axes.x(factor[0][0] * e1), axes.y(factor[1][0] * e1 + factor[1][1] * e2)];
      const inside = clip(svg, axes, "nuvem-clip");
      layer(svg, "cloud").attr("class", "main").attr("clip-path", inside).selectAll("circle").data(draws).join("circle")
        .attr("r", 2.4).style("fill", "currentColor").style("opacity", 0.55)
        .attr("cx", d => place(d)[0]).attr("cy", d => place(d)[1]);
      const ring = radius => d3.line()(d3.range(97).map(i => place([radius * Math.cos(i * Math.PI / 48), radius * Math.sin(i * Math.PI / 48)])));
      layer(svg, "rings").attr("class", "accent").attr("clip-path", inside).selectAll("path").data([1, 2]).join("path").attr("class", "curve")
        .style("stroke-width", d => d === 1 ? 2.5 : 1.5).style("stroke-dasharray", d => d === 1 ? null : "5 4").attr("d", d => ring(d));
      const ends = [[along, long], [across, short]].map(([direction, length]) => [
        axes.x(-direction[0] * length), axes.y(-direction[1] * length), axes.x(direction[0] * length), axes.y(direction[1] * length)]);
      segment(layer(svg, "axes").attr("class", "accent"), ends).attr("class", "segment accent").style("stroke-width", 2);
      const unit = axes.x(1) - axes.x(0);
      const tags = [[along, long], [across, short]].map(([direction, length]) => ({
        x: axes.x(0) + direction[0] * (length * unit + 20), y: axes.y(0) - direction[1] * (length * unit + 20) + 5, text: format(length, 2)
      }));
      halo(layer(svg, "tags").selectAll("text").data(tags).join("text").attr("class", "strong").attr("text-anchor", "middle")
        .attr("x", d => d.x).attr("y", d => d.y).text(d => d.text));
    });
  const result = reading(root);
  function update() {
    redraw();
    const { a, b, c, round, long, short, along, across } = state();
    const pair = (u, v) => `(${format(tidy(u), 2)}; ${format(tidy(v), 2)})`, pairEn = (u, v) => `(${format(tidy(u), 2)}, ${format(tidy(v), 2)})`;
    const start = t(
      `Desvios padrão ${format(first.value, 1)} e ${format(second.value, 1)}, correlação ${format(tidy(link.value), 1)}: a matriz de covariância tem linhas ${pair(a, b)} e ${pair(b, c)}.`,
      `Standard deviations ${format(first.value, 1)} and ${format(second.value, 1)}, correlation ${format(tidy(link.value), 1)}: the covariance matrix has rows ${pairEn(a, b)} and ${pairEn(b, c)}.`);
    result.text(round
      ? start + t(` A nuvem é redonda: desvio padrão ${format(long, 2)} em qualquer direção.`, ` The cloud is round: standard deviation ${format(long, 2)} in every direction.`)
      : start + t(
        ` A elipse tem desvio padrão ${format(long, 2)} ao longo de ${pair(...along)} e ${format(short, 2)} ao longo de ${pair(...across)}.`,
        ` The ellipse has standard deviation ${format(long, 2)} along ${pairEn(...along)} and ${format(short, 2)} along ${pairEn(...across)}.`));
  }
  update();
});

figure("difusao", root => {
  const size = 16, steps = 1000, marked = { column: 11, row: 10, noise: -0.5 };
  // Cumulative product of 1 - beta, with beta rising in a straight line from 0.0001 to 0.02.
  const kept = [1];
  for (let step = 1; step <= steps; step++) kept.push(kept[step - 1] * (1 - (0.0001 + (0.02 - 0.0001) * (step - 1) / (steps - 1))));

  // A crescent moon and three stars, from -1 (sky) to 1 (moon), with soft edges.
  const stars = [[1, 2], [14, 1], [2, 13]];
  const lit = (x, y) => Math.hypot(x - 8.4, y - 8) < 6.3 && Math.hypot(x - 4.6, y - 6.4) > 5;
  const draw = gaussian(seeded(5));
  const pixels = d3.range(size * size).map(index => {
    const column = index % size, row = Math.floor(index / size);
    let inside = 0;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) inside += lit(column + (i + 0.5) / 4, row + (j + 0.5) / 4) ? 1 : 0;
    const star = stars.some(([c, r]) => c === column && r === row);
    const chosen = column === marked.column && row === marked.row;
    return { column, row, start: star ? 1 : inside / 8 - 1, noise: chosen ? (draw(), marked.noise) : draw() };
  });
  const origin = pixels[marked.row * size + marked.column].start;
  const paint = d3.interpolateRgbBasis(["#231251", "#5f187f", "#982d80", "#d3436e", "#f8765c", "#feba80"]);
  const at = (pixel, step) => Math.sqrt(kept[step]) * pixel.start + Math.sqrt(1 - kept[step]) * pixel.noise;

  hint(root, t("Ande com o passo t, do 0 ao 1.000. O quadradinho marca um pixel da Lua.",
    "Move the step t, from 0 to 1,000. The small square marks one pixel of the Moon."));
  const bar = controls(root);
  const time = slider(bar, { label: t("Passo t", "Step t"), min: 0, max: steps, step: 10, value: 250, show: whole, onInput: () => update() });
  const picture = width => Math.max(140, Math.min(300, width * 0.46));
  const redraw = canvas(root, t("Imagem de 16 por 16 pixels com ruído, e barras do sinal e do ruído", "A 16 by 16 pixel image with noise, and bars for the signal and the noise"),
    width => picture(width) + 16, (svg, width) => {
      const step = time.value, side = picture(width), cell = side / size, top = 8;
      layer(svg, "picture").attr("shape-rendering", "crispEdges").selectAll("rect").data(pixels).join("rect")
        .attr("x", d => d.column * cell).attr("y", d => top + d.row * cell).attr("width", cell + 0.5).attr("height", cell + 0.5)
        .style("fill", d => paint((Math.max(-1, Math.min(1, at(d, step))) + 1) / 2));
      layer(svg, "frame").selectAll("rect").data([0]).join("rect").attr("x", 0).attr("y", top).attr("width", side).attr("height", side)
        .style("fill", "none").style("stroke", "var(--text-pale-color)").style("stroke-width", 1);
      layer(svg, "mark").attr("class", "accent").selectAll("rect").data([5, 2.5]).join("rect")
        .attr("x", marked.column * cell - 2).attr("y", top + marked.row * cell - 2).attr("width", cell + 4).attr("height", cell + 4)
        .style("fill", "none").style("stroke", (_, i) => i === 0 ? "var(--bg-color)" : "currentColor").style("stroke-width", d => d);

      const from = side + 22, room = width - from - 4, signal = Math.sqrt(kept[step]), noise = Math.sqrt(1 - kept[step]);
      const rows = [
        { name: "main", y: top + side * 0.2, value: signal, text: `${t("sinal", "signal")}: ${format(signal, 2)}` },
        { name: "accent", y: top + side * 0.55, value: noise, text: `${t("ruído", "noise")}: ${format(noise, 2)}` }
      ];
      const groups = layer(svg, "bars").selectAll("g").data(rows).join(enter => {
        const group = enter.append("g");
        group.append("text");
        group.append("rect").attr("class", "track");
        group.append("rect").attr("class", "box");
        return group;
      }).attr("class", d => d.name);
      groups.select("text").attr("x", from).attr("y", d => d.y - 8).text(d => d.text);
      groups.select(".track").attr("x", from).attr("y", d => d.y).attr("width", room).attr("height", 16)
        .style("fill", "none").style("stroke", "var(--text-pale-color)").style("stroke-width", 1);
      groups.select(".box").attr("x", from).attr("y", d => d.y).attr("width", d => Math.max(1, d.value * room)).attr("height", 16)
        .style("fill", "color-mix(in srgb, currentColor 45%, var(--bg-color))");
      const squares = [room < 135 ? t("os quadrados", "the squares") : t("soma dos quadrados", "sum of the squares"), `${format(signal * signal, 2)} + ${format(noise * noise, 2)} = 1`];
      layer(svg, "sum").selectAll("text").data(squares).join("text").attr("class", (_, i) => i ? null : "muted")
        .attr("x", from).attr("y", (_, i) => top + side * 0.86 + i * 20).text(d => d);
    });
  const result = reading(root);
  function update() {
    redraw();
    const step = time.value, signal = Math.sqrt(kept[step]), noise = Math.sqrt(1 - kept[step]);
    const value = tidy(at(pixels[marked.row * size + marked.column], step));
    result.text(step === 0
      ? t(`Passo 0: a imagem original, sem ruído. O pixel marcado vale ${format(origin, 2)}.`, `Step 0: the original image, with no noise. The marked pixel is worth ${format(origin, 2)}.`)
      : t(
        `Passo ${whole(step)} de 1.000: sinal ${format(signal, 2)}, ruído ${format(noise, 2)}. O pixel marcado valia ${format(origin, 2)} e recebeu ε = ${format(marked.noise, 1)}: agora vale ${format(signal, 2)} · ${format(origin, 2)} + ${format(noise, 2)} · ${wrapped(marked.noise)} ≈ ${format(value, 2)}.`,
        `Step ${whole(step)} of 1,000: signal ${format(signal, 2)}, noise ${format(noise, 2)}. The marked pixel was worth ${format(origin, 2)} and got ε = ${format(marked.noise, 1)}: it is now ${format(signal, 2)} · ${format(origin, 2)} + ${format(noise, 2)} · ${wrapped(marked.noise)} ≈ ${format(value, 2)}.`));
  }
  update();
});
