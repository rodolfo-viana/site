// Interactive figures of lesson 33: a mixture of two ovens, Jensen's inequality, the ELBO and two gradient estimators.
import { button, canvas, clip, controls, curve, figure, format, halo, hint, layer, plane, reading, segment, slider, t } from "./lesson-kit.js";

// The bakery of the lesson: the new oven bakes rolls of 50 g on average, the old one 59 g, both with a standard deviation of 3 g.
const means = [50, 59], spread = 3;
const bell = (x, mean) => Math.exp(-((x - mean) ** 2) / (2 * spread ** 2)) / (spread * Math.sqrt(2 * Math.PI));
// p(x, z) for the two ovens, with the share of rolls that comes out of the new one.
const joint = (weight, share) => [share * bell(weight, means[0]), (1 - share) * bell(weight, means[1])];
const percent = (value, digits = 1) => `${format(100 * value, digits)}%`;
const grams = value => `${format(value, 1)} g`;
const plotHeight = width => Math.min(330, Math.max(240, width * 0.5));

// A row of line samples with their names, each placed after the previous one by its measured width.
function key(svg, items, width) {
  const groups = layer(svg, "key").selectAll("g").data(items).join("g").attr("class", d => d.color);
  groups.selectAll("line").data(d => d.dot ? [] : [d]).join("line").attr("class", "segment").attr("x1", 0).attr("x2", 18).attr("y1", 10).attr("y2", 10)
    .style("stroke-width", d => d.thick ? 4 : null);
  groups.selectAll("circle").data(d => d.dot ? [d] : []).join("circle").attr("class", "dot").attr("r", 6).attr("cx", 8).attr("cy", 10);
  groups.selectAll("text").data(d => [d]).join("text").attr("x", d => d.dot ? 20 : 24).attr("y", 14.5).text(d => d.name);
  const sizes = groups.nodes().map((node, i) => node.getBBox().width || 24 + items[i].name.length * 8.5);
  const gap = Math.max(6, Math.min(28, (width - d3.sum(sizes)) / Math.max(1, items.length - 1)));
  groups.attr("transform", (_, i) => `translate(${d3.sum(sizes.slice(0, i)) + i * gap},0)`);
}

figure("fornos", root => {
  const top = 28, barRoom = 62;
  hint(root, t("Mude o peso do pão. Depois mude a fração dos pães que sai do forno novo.",
    "Change the weight of the roll. Then change the share of the rolls that comes out of the new oven."));
  const bar = controls(root);
  const weight = slider(bar, { label: t("Peso do pão", "Weight of the roll"), min: 40, max: 70, step: 0.5, value: 56, show: grams, onInput: () => update() });
  const share = slider(bar, {
    label: t("Fração do forno novo", "Share of the new oven"), min: 0.05, max: 0.95, step: 0.05, value: 0.6, show: v => percent(v, 0), onInput: () => update()
  });
  const redraw = canvas(root, t("Densidade do peso dos pães de cada forno e da mistura, com a chance de cada forno para o pão pesado",
    "Density of the weight of the rolls of each oven and of the mixture, with the chance of each oven for the weighed roll"),
  width => top + plotHeight(width) + barRoom, (svg, width, tall) => {
    const x = weight.value, a = share.value, parts = joint(x, a), total = parts[0] + parts[1];
    key(svg, [
      { name: t("forno novo", "new oven"), color: "main" }, { name: t("forno velho", "old oven"), color: "accent" },
      { name: t("soma", "sum"), color: "", thick: true }
    ], width);
    const plot = layer(svg, "plot").attr("transform", `translate(0,${top})`);
    const axes = plane(plot, width, tall - top - barRoom, {
      x: [40, 70], y: [0, 0.13], xLabel: t("peso (g)", "weight (g)"), yLabel: t("densidade", "density"),
      xTicks: d3.range(40, 71, 5), yTicks: [0, 0.04, 0.08, 0.12], xFormat: v => format(v, 0), yFormat: v => format(v, 2)
    });
    const inside = clip(plot, axes, "recorte-fornos");
    curve(layer(plot, "sum").attr("clip-path", inside), axes, v => d3.sum(joint(v, a))).style("stroke-width", 4);
    curve(layer(plot, "new").attr("class", "main").attr("clip-path", inside), axes, v => joint(v, a)[0]);
    curve(layer(plot, "old").attr("class", "accent").attr("clip-path", inside), axes, v => joint(v, a)[1]);
    segment(layer(plot, "stick"), [[axes.x(x), axes.bottom, axes.x(x), axes.y(total)]]).attr("class", "guide");
    layer(plot, "points").selectAll("circle").data([["", total], ["main", parts[0]], ["accent", parts[1]]]).join("circle")
      .attr("class", d => `dot ${d[0]}`).attr("r", 6).attr("cx", axes.x(x)).attr("cy", d => axes.y(d[1]));
    // Posterior as one bar split in two, under the plot.
    const posterior = parts[0] / total, y = tall - 30, split = axes.left + (axes.right - axes.left) * posterior;
    const strip = layer(svg, "posterior"), narrow = axes.right - axes.left < 330;
    strip.selectAll("rect").data([["main", axes.left, split], ["accent", split, axes.right]]).join("rect")
      .attr("class", d => `box ${d[0]}`).attr("y", y).attr("height", 22).attr("x", d => d[1]).attr("width", d => Math.max(0, d[2] - d[1]));
    strip.selectAll("text").data([
      [axes.left, "start", `${narrow ? t("novo", "new") : t("forno novo", "new oven")}: ${percent(posterior)}`],
      [axes.right, "end", `${narrow ? t("velho", "old") : t("forno velho", "old oven")}: ${percent(1 - posterior)}`]
    ]).join("text").attr("class", "strong").attr("y", y - 7).attr("x", d => d[0]).attr("text-anchor", d => d[1]).text(d => d[2]);
  });
  const result = reading(root);
  function update() {
    redraw();
    const x = weight.value, a = share.value, parts = joint(x, a), total = parts[0] + parts[1];
    const show = value => format(value, 5, 5);
    result.text(t(
      `Pão de ${grams(x)}. Forno novo: ${format(a)} · ${show(bell(x, means[0]))} ≈ ${show(parts[0])}. ` +
      `Forno velho: ${format(1 - a)} · ${show(bell(x, means[1]))} ≈ ${show(parts[1])}. ` +
      `Densidade da mistura: ${show(total)}. Chance de ter vindo do forno velho: ${percent(parts[1] / total)}.`,
      `A roll of ${grams(x)}. New oven: ${format(a)} · ${show(bell(x, means[0]))} ≈ ${show(parts[0])}. ` +
      `Old oven: ${format(1 - a)} · ${show(bell(x, means[1]))} ≈ ${show(parts[1])}. ` +
      `Density of the mixture: ${show(total)}. Chance that it came from the old oven: ${percent(parts[1] / total)}.`));
  }
  update();
});

figure("jensen", root => {
  const top = 28;
  hint(root, t("Mude os dois números e o peso do segundo na média.", "Change the two numbers and the weight of the second one in the mean."));
  const bar = controls(root);
  const number = (label, value) => slider(bar, { label, min: 0.5, max: 9.5, step: 0.5, value, show: v => format(v, 1), onInput: () => update() });
  const first = number(t("Primeiro número", "First number"), 2), second = number(t("Segundo número", "Second number"), 8);
  const share = slider(bar, {
    label: t("Peso do segundo", "Weight of the second"), min: 0, max: 1, step: 0.05, value: 0.5, show: v => percent(v, 0), onInput: () => update()
  });
  // Mean of the numbers, log of the mean (on the curve) and mean of the logs (on the chord).
  const state = () => {
    const a = first.value, b = second.value, w = share.value, mean = (1 - w) * a + w * b;
    return { a, b, w, mean, onCurve: Math.log(mean), onChord: (1 - w) * Math.log(a) + w * Math.log(b) };
  };
  const redraw = canvas(root, t("Curva do logaritmo natural com uma corda entre dois pontos", "Curve of the natural logarithm with a chord between two points"),
    width => top + plotHeight(width), (svg, width, tall) => {
      const { a, b, mean, onCurve, onChord } = state();
      key(svg, [
        { name: t("ln da média", "ln of the mean"), color: "main", dot: true }, { name: t("média dos ln", "mean of the ln"), color: "accent", dot: true }
      ], width);
      const plot = layer(svg, "plot").attr("transform", `translate(0,${top})`);
      const axes = plane(plot, width, tall - top, {
        x: [0, 10], y: [-1, 2.5], xLabel: "x", yLabel: "ln(x)", xTicks: d3.range(0, 11, 2), yTicks: [-1, 0, 1, 2], xFormat: v => format(v, 0), yFormat: v => format(v, 0)
      });
      curve(layer(plot, "curve").attr("class", "main").attr("clip-path", clip(plot, axes, "recorte-jensen")), axes, Math.log, [0.05, 10]);
      const chord = layer(plot, "chord").attr("class", "accent");
      segment(chord, a === b ? [] : [[axes.x(a), axes.y(Math.log(a)), axes.x(b), axes.y(Math.log(b))]]).attr("class", "segment");
      chord.selectAll("circle").data(a === b ? [] : [a, b]).join("circle").attr("class", "dot").attr("r", 4).attr("cx", v => axes.x(v)).attr("cy", v => axes.y(Math.log(v)));
      segment(layer(plot, "drop"), [[axes.x(mean), axes.bottom, axes.x(mean), axes.y(onCurve)]]).attr("class", "guide");
      segment(layer(plot, "gap"), [[axes.x(mean), axes.y(onChord), axes.x(mean), axes.y(onCurve)]]).attr("class", "segment").style("stroke-width", 4);
      layer(plot, "points").selectAll("circle").data([["accent", onChord], ["main", onCurve]]).join("circle")
        .attr("class", d => `dot ${d[0]}`).attr("r", 6).attr("cx", axes.x(mean)).attr("cy", d => axes.y(d[1]));
    });
  const result = reading(root);
  function update() {
    redraw();
    const { a, b, w, mean, onCurve, onChord } = state();
    if (a === b) {
      result.text(t(`Os dois números são iguais a ${format(a, 1)}: não há corda, e as duas contas dão ln(${format(a, 1)}) ≈ ${format(onCurve, 3)}.`,
        `Both numbers are equal to ${format(a, 1)}: there is no chord, and the two calculations give ln(${format(a, 1)}) ≈ ${format(onCurve, 3)}.`));
      return;
    }
    const gap = Math.max(0, onCurve - onChord);
    result.text(t(
      `Média de ${format(a, 1)} e ${format(b, 1)}, com pesos de ${percent(1 - w, 0)} e ${percent(w, 0)}: ${format(mean, 3)}. ` +
      `ln da média: ${format(onCurve, 3)}. Média dos ln: ${format(onChord, 3)}. Diferença: ${format(gap, 3)}.`,
      `Mean of ${format(a, 1)} and ${format(b, 1)}, with weights of ${percent(1 - w, 0)} and ${percent(w, 0)}: ${format(mean, 3)}. ` +
      `ln of the mean: ${format(onCurve, 3)}. Mean of the ln: ${format(onChord, 3)}. Difference: ${format(gap, 3)}.`));
  }
  update();
});

figure("elbo", root => {
  // The weights of the slider keep ln p(x) between −3.18 and −2.70: the fixed vertical range leaves room over the line for the value of the gap.
  const low = -4.6, high = -2.3, prior = 0.6, top = 28;
  hint(root, t("Mude o palpite e acompanhe o ponto. Depois mude o peso do pão.", "Change the guess and follow the point. Then change the weight of the roll."));
  const bar = controls(root);
  const weight = slider(bar, { label: t("Peso do pão", "Weight of the roll"), min: 52, max: 60, step: 0.5, value: 56, show: grams, onInput: () => update() });
  const guess = slider(bar, {
    label: t("Palpite: forno velho", "Guess: old oven"), min: 0.01, max: 0.99, step: 0.01, value: 0.5, show: v => percent(v, 0), onInput: () => update()
  });
  // ELBO of the guess q(old oven) = q: the mean, under the guess, of ln(p(x, z) / q(z)).
  const elbo = (q, parts) => (1 - q) * Math.log(parts[0] / (1 - q)) + q * Math.log(parts[1] / q);
  const state = () => {
    const parts = joint(weight.value, prior), evidence = Math.log(parts[0] + parts[1]), q = guess.value, floor = elbo(q, parts);
    return { parts, evidence, q, floor, gap: Math.max(0, evidence - floor), posterior: parts[1] / (parts[0] + parts[1]) };
  };
  const redraw = canvas(root, t("ELBO em função do palpite, abaixo da linha de ln p(x)", "ELBO as a function of the guess, under the line of ln p(x)"),
    width => top + Math.min(380, Math.max(300, width * 0.55)), (svg, width, tall) => {
      const { parts, evidence, q, floor, gap, posterior } = state();
      key(svg, [
        { name: `ln p(x) = ${format(evidence, 3, 3)}`, color: "main" }, { name: "ELBO", color: "accent" },
        { name: t("folga", "gap"), color: "", thick: true }
      ], width);
      const plot = layer(svg, "plot").attr("transform", `translate(0,${top})`);
      const axes = plane(plot, width, tall - top, {
        x: [0, 1], y: [low, high], xLabel: t("palpite: chance do forno velho", "guess: chance of the old oven"), yLabel: t("nats", "nats"),
        xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [-4.5, -4, -3.5, -3, -2.5], xFormat: v => percent(v, 0), yFormat: v => format(v, 1, 1)
      });
      const inside = clip(plot, axes, "recorte-elbo");
      const mark = layer(plot, "posterior").attr("class", "main");
      segment(mark, [[axes.x(posterior), axes.bottom, axes.x(posterior), axes.y(evidence)]]).attr("class", "guide");
      const side = posterior > 0.5 ? "end" : "start";
      halo(mark.selectAll("text").data([posterior]).join("text").attr("class", "muted").attr("y", axes.bottom - 8).attr("text-anchor", side)
        .attr("x", axes.x(posterior) + (side === "end" ? -7 : 7)).text(`posterior: ${percent(posterior)}`));
      segment(layer(plot, "evidence").attr("class", "main"), [[axes.left, axes.y(evidence), axes.right, axes.y(evidence)]]).attr("class", "segment");
      curve(layer(plot, "arc").attr("class", "accent").attr("clip-path", inside), axes, v => elbo(v, parts), [0.002, 0.998]);
      const visible = floor >= low, x = axes.x(q), y = axes.y(Math.max(low, floor));
      segment(layer(plot, "gap"), [[x, y, x, axes.y(evidence)]]).attr("class", "segment").style("stroke-width", 4);
      layer(plot, "point").attr("class", "accent").selectAll("circle").data(visible ? [floor] : []).join("circle").attr("class", "dot").attr("r", 7)
        .attr("cx", x).attr("cy", y);
      // The value of the gap sits over the line, the only part of the plot that the arc, the guide and the point never reach.
      const label = halo(layer(plot, "gap-name").selectAll("text").data([gap]).join("text").attr("class", "strong").attr("text-anchor", "middle")
        .text(`KL = ${format(gap, 3, 3)}`));
      const half = label.node().getBBox().width / 2 || 42;
      label.attr("x", Math.max(axes.left + half + 4, Math.min(axes.right - half, x))).attr("y", Math.min(axes.y(evidence) - 9, y - 13));
    });
  const result = reading(root);
  function update() {
    redraw();
    const { evidence, q, floor, gap, posterior } = state();
    const start = t(`Pão de ${grams(weight.value)}, palpite de ${percent(q, 0)} no forno velho. ELBO = ${format(floor, 3, 3)}. ln p(x) = ${format(evidence, 3, 3)}. `,
      `A roll of ${grams(weight.value)}, a guess of ${percent(q, 0)} on the old oven. ELBO = ${format(floor, 3, 3)}. ln p(x) = ${format(evidence, 3, 3)}. `);
    const below = floor < low ? t(" O ponto ficou abaixo do gráfico.", " The point is below the plot.") : "";
    result.text(start + (gap < 0.0005
      ? t(`Folga: menos de 0,001. O palpite está praticamente no posterior (${percent(posterior)} de forno velho).`,
        `Gap: less than 0.001. The guess is practically at the posterior (${percent(posterior)} on the old oven).`)
      : t(`Folga: ${format(gap, 3, 3)}, a KL entre o palpite e o posterior (${percent(posterior)} de forno velho).`,
        `Gap: ${format(gap, 3, 3)}, the KL between the guess and the posterior (${percent(posterior)} on the old oven).`)) + below);
  }
  update();
});

// Small seeded generator (mulberry32), so that the first draw is the same on every visit.
function generator(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

figure("dois-gradientes", root => {
  const mu = 1.5, target = 2 * mu, sizes = [10, 30, 100, 300, 1000], domain = [-15, 45];
  let seed = 48, draws = [];
  hint(root, t("Cada ponto é a estimativa de um sorteio, e as duas linhas usam os mesmos sorteios. O traço grosso é a média da linha.",
    "Each dot is the estimate of one draw, and the two rows use the same draws. The thick mark is the mean of the row."));
  const bar = controls(root);
  const count = slider(bar, {
    label: t("Sorteios", "Draws"), min: 0, max: sizes.length - 1, step: 1, value: 2, show: v => format(sizes[v], 0), onInput: () => sample()
  });
  button(bar, t("Sortear de novo", "Draw again"), () => { seed += 1; sample(); });
  const rows = [
    { name: t("reparametrização: 2z", "reparameterization: 2z"), color: "main", estimate: z => 2 * z },
    { name: t("log-derivative trick: z²(z − μ)", "log-derivative trick: z²(z − μ)"), color: "accent", estimate: z => z * z * (z - mu) }
  ];
  // Standard normal draws by the Box-Muller transform, each with a fixed height inside its row.
  function sample() {
    const random = generator(seed);
    draws = d3.range(sizes[count.value]).map(() => {
      const radius = Math.sqrt(-2 * Math.log(1 - random())), angle = 2 * Math.PI * random();
      return { z: mu + radius * Math.cos(angle), height: random() };
    });
    update();
  }
  const summary = row => {
    const values = draws.map(draw => row.estimate(draw.z));
    return { mean: d3.mean(values), deviation: d3.deviation(values), outside: values.filter(v => v < domain[0] || v > domain[1]).length };
  };
  const top = 34, rowHeight = 86;
  const redraw = canvas(root, t("Estimativas do gradiente por dois caminhos, um ponto por sorteio", "Gradient estimates by two routes, one dot per draw"),
    top + 2 * rowHeight + 50, (svg, width) => {
      const left = 8, right = width - 8, bottom = top + 2 * rowHeight;
      const scale = d3.scaleLinear().domain(domain).range([left, right]).clamp(true);
      layer(svg, "axis").attr("class", "chart-axis").attr("transform", `translate(0,${bottom})`)
        .call(d3.axisBottom(scale).tickValues(d3.range(-10, 41, 10)).tickSizeOuter(0).tickPadding(5).tickFormat(v => format(v, 0)));
      layer(svg, "axis-name").selectAll("text").data([t("estimativa da derivada", "estimate of the derivative")]).join("text").attr("class", "muted")
        .attr("text-anchor", "end").attr("x", right).attr("y", bottom + 42).text(d => d);
      const truth = layer(svg, "truth");
      segment(truth, [[scale(target), 18, scale(target), bottom]]).attr("class", "guide");
      halo(truth.selectAll("text").data([target]).join("text").attr("class", "strong").attr("x", scale(target) + 7).attr("y", 14)
        .text(t(`valor certo: ${format(target)}`, `true value: ${format(target)}`)));
      const groups = layer(svg, "rows").selectAll("g.row").data(rows).join("g").attr("class", d => `row ${d.color}`)
        .attr("transform", (_, i) => `translate(0,${top + i * rowHeight})`);
      groups.selectAll("circle").data(row => draws.map(draw => ({ x: scale(row.estimate(draw.z)), y: 26 + draw.height * (rowHeight - 38) }))).join("circle")
        .attr("r", 3).attr("fill", "currentColor").attr("fill-opacity", draws.length > 100 ? 0.3 : 0.55).attr("cx", d => d.x).attr("cy", d => d.y);
      groups.selectAll("line").data(row => [scale(summary(row).mean)]).join("line").attr("class", "segment").style("stroke-width", 5)
        .attr("x1", d => d).attr("x2", d => d).attr("y1", 20).attr("y2", rowHeight - 6);
      halo(groups.selectAll("text").data(row => [row]).join("text").attr("class", "strong").attr("x", right).attr("y", 14).attr("text-anchor", "end").text(d => d.name));
    });
  const result = reading(root);
  function update() {
    redraw();
    const [path, score] = rows.map(summary), n = draws.length;
    const outside = score.outside + path.outside;
    const edge = outside ? t(` ${outside === 1 ? "1 ponto ficou" : `${outside} pontos ficaram`} na borda do gráfico.`,
      ` ${outside === 1 ? "1 dot is" : `${outside} dots are`} at the edge of the plot.`) : "";
    result.text(t(
      `${format(n, 0)} sorteios. Reparametrização: média ${format(path.mean, 2, 2)}, desvio padrão ${format(path.deviation, 2, 2)}. ` +
      `Log-derivative trick: média ${format(score.mean, 2, 2)}, desvio padrão ${format(score.deviation, 2, 2)}. O valor certo é ${format(target)}.${edge}`,
      `${format(n, 0)} draws. Reparameterization: mean ${format(path.mean, 2, 2)}, standard deviation ${format(path.deviation, 2, 2)}. ` +
      `Log-derivative trick: mean ${format(score.mean, 2, 2)}, standard deviation ${format(score.deviation, 2, 2)}. The true value is ${format(target)}.${edge}`));
  }
  sample();
});
