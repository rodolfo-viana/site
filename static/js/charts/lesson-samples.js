// Interactive figures for the lesson on samples and uncertainty: the pile of sample accuracies around a known truth,
// a hundred confidence intervals with their hits and misses, and the bootstrap of one test set.
import { button, canvas, choices, clip, controls, figure, format, halo, hint, layer, plane, reading, segment, t } from "./lesson-kit.js";

const truth = 0.85;
const plotHeight = width => Math.min(320, Math.max(230, width * 0.48));
const percent = (part, whole) => format(100 * part / whole, 1);

// Small seeded generator (mulberry32), so the first paint is the same for everyone.
function generator(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

// Right answers in n examples when each one is right with probability p.
function hits(random, n, p) {
  let count = 0;
  for (let i = 0; i < n; i += 1) if (random() < p) count += 1;
  return count;
}

// One draw from the standard normal (Box-Muller).
const normal = random => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());

// Solid histogram bars: `data` holds { center, count }, `step` is the width of a bin in axis units.
function bars(parent, axes, data, step) {
  const wide = Math.max(1.5, axes.x(step) - axes.x(0) - 1);
  parent.selectAll("rect").data(data).join("rect").attr("fill", "currentColor").attr("x", d => axes.x(d.center) - wide / 2).attr("width", wide)
    .attr("y", d => axes.y(d.count)).attr("height", d => axes.bottom - axes.y(d.count));
}

figure("amostras", root => {
  const sizes = [50, 200, 800, 3200].map(n => ({ n, label: `n = ${format(n, 0)}` }));
  let size = sizes[1], random, tally;
  const error = () => Math.sqrt(truth * (1 - truth) / size.n);
  // Bins are 0.005 wide, or one example wide when the sample is too small for that.
  const perUnit = () => Math.min(200, size.n);
  function draw(times) {
    const { n } = size, reach = 1.96 * error();
    for (let i = 0; i < times; i += 1) {
      const k = hits(random, n, truth), share = k / n, bin = Math.floor(k * perUnit() / n + 0.5);
      tally.bins.set(bin, (tally.bins.get(bin) || 0) + 1);
      tally.total += 1;
      tally.sum += share;
      tally.squares += share * share;
      if (Math.abs(share - truth) <= reach) tally.inside += 1;
      tally.last = k;
    }
  }
  function restart() {
    random = generator(394);
    tally = { bins: new Map(), total: 0, sum: 0, squares: 0, inside: 0, last: 0 };
    draw(1);
  }
  hint(root, t("O modelo acerta 85% de todos os exemplos que existem. Cada amostra é um conjunto de teste novo, sorteado desse universo.",
    "The model gets 85% of all the examples in existence right. Each sample is a new test set, drawn from that universe."));
  choices(controls(root), t("Tamanho da amostra", "Sample size"), sizes, option => { size = option; restart(); update(); }, 1);
  const actions = controls(root);
  button(actions, t("Sortear 1 amostra", "Draw 1 sample"), () => { draw(1); update(); });
  button(actions, t("Sortear 500", "Draw 500"), () => { draw(500); update(); });
  const redraw = canvas(root, t("Histograma da acurácia de cada amostra", "Histogram of the accuracy of each sample"), plotHeight, (svg, width, tall) => {
    const highest = d3.max(tally.bins.values()) || 0, reach = 1.96 * error();
    const axes = plane(svg, width, tall, {
      x: [0.7, 1], y: [0, Math.max(8, highest * 1.25)], xLabel: t("acurácia da amostra", "accuracy of the sample"),
      yLabel: t("número de amostras", "number of samples"), xTicks: d3.range(0.75, 1.001, 0.05), xFormat: v => format(v, 2, 2),
      yFormat: v => format(v, 0), left: 40
    });
    const data = [...tally.bins].map(([bin, count]) => ({ center: bin / perUnit(), count }));
    bars(layer(svg, "bars").attr("class", "main").attr("clip-path", clip(svg, axes, "recorte-amostras")), axes, data, 1 / perUnit());
    const marks = layer(svg, "truth");
    segment(marks, [[axes.x(truth), axes.top, axes.x(truth), axes.bottom]]).attr("class", "zero-line").attr("stroke-dasharray", "5 4");
    halo(marks.selectAll("text").data([0]).join("text").attr("class", "strong").attr("x", axes.x(truth) + 7).attr("y", axes.top + 30)
      .text(`p = ${format(truth)}`));
    // Bracket over the values closer than 1.96 standard errors to the truth.
    const low = axes.x(truth - reach), high = axes.x(truth + reach), level = axes.top + 8;
    segment(layer(svg, "reach").attr("class", "accent"), [[low, level, high, level], [low, level - 5, low, level + 5], [high, level - 5, high, level + 5]])
      .attr("class", "segment");
    layer(svg, "last").attr("class", "accent").selectAll("circle").data([tally.last / size.n]).join("circle").attr("class", "dot").attr("r", 6)
      .attr("cx", share => axes.x(Math.max(0.7, share))).attr("cy", axes.bottom);
  });
  const result = reading(root);
  function update() {
    redraw();
    const { n } = size, { total, sum, squares, inside, last } = tally, share = format(last / n, 3), count = format(n, 0);
    if (total === 1) {
      result.text(t(`Amostra de ${count} exemplos: ${format(last, 0)} acertos, acurácia ${share}. Sorteie outras e veja o monte crescer em volta de 0,85.`,
        `Sample of ${count} examples: ${format(last, 0)} right, accuracy ${share}. Draw more and watch the pile grow around 0.85.`));
      return;
    }
    const spread = Math.sqrt((squares - sum * sum / total) / (total - 1)), reach = 1.96 * error();
    result.text(t(
      `${format(total, 0)} amostras de ${count} exemplos; a última teve ${format(last, 0)} acertos (${share}). Desvio padrão das acurácias: ${format(spread, 4)}. A fórmula √(0,85 · 0,15/${count}) dá ${format(error(), 4)}. A menos de 1,96 erro padrão de 0,85 (o colchete, ±${format(reach, 3)}): ${format(inside, 0)} amostras, ou ${percent(inside, total)}%.`,
      `${format(total, 0)} samples of ${count} examples; the last one had ${format(last, 0)} right (${share}). Standard deviation of the accuracies: ${format(spread, 4)}. The formula √(0.85 · 0.15/${count}) gives ${format(error(), 4)}. Within 1.96 standard errors of 0.85 (the bracket, ±${format(reach, 3)}): ${format(inside, 0)} samples, or ${percent(inside, total)}%.`));
  }
  restart();
  update();
});

figure("intervalos", root => {
  const modes = [
    {
      label: t("200 exemplos, 1,96", "200 examples, 1.96"), seeds: false, factor: 1.96, y: [72, 98], ticks: d3.range(75, 96, 5),
      longRun: t("94,4", "94.4")
    },
    { label: t("5 seeds, 1,96", "5 seeds, 1.96"), seeds: true, factor: 1.96, y: [81, 89], ticks: d3.range(81, 90, 2), longRun: t("87,8", "87.8") },
    { label: t("5 seeds, 2,78", "5 seeds, 2.78"), seeds: true, factor: 2.776, y: [81, 89], ticks: d3.range(81, 90, 2), longRun: "95" }
  ];
  let mode = modes[0], round = 0, rows = [], total = 0, caught = 0;
  // The two modes with seeds share the generator: same samples, different factor.
  function sample() {
    const random = generator((mode.seeds ? 34 : 28) + round);
    rows = d3.range(100).map(() => {
      if (!mode.seeds) {
        const share = hits(random, 200, truth) / 200, reach = mode.factor * Math.sqrt(share * (1 - share) / 200);
        return { center: 100 * share, low: 100 * (share - reach), high: 100 * (share + reach) };
      }
      const runs = d3.range(5).map(() => 85 + 0.8 * normal(random)), center = d3.mean(runs), reach = mode.factor * d3.deviation(runs) / Math.sqrt(5);
      return { center, low: center - reach, high: center + reach };
    });
    rows.forEach((row, i) => {
      row.index = i + 1;
      row.hit = row.low <= 85 && row.high >= 85;
    });
    total += 100;
    caught += rows.filter(row => row.hit).length;
  }
  hint(root, t("Cada traço é o intervalo de 95% de uma amostra. Em destaque, os que não contêm o valor verdadeiro, 85.",
    "Each stroke is the 95% interval of one sample. Highlighted, the ones that do not contain the true value, 85."));
  choices(controls(root), t("Tipo de amostra e multiplicador", "Kind of sample and multiplier"), modes, option => {
    mode = option;
    // Back to the first round: the lesson quotes its numbers, and the two modes with seeds must show the same samples.
    round = 0;
    total = 0;
    caught = 0;
    sample();
    update();
  });
  button(controls(root), t("Outras 100 amostras", "Another 100 samples"), () => { round += 1; sample(); update(); });
  const redraw = canvas(root, t("Cem intervalos de confiança e o valor verdadeiro", "One hundred confidence intervals and the true value"), plotHeight,
    (svg, width, tall) => {
      const axes = plane(svg, width, tall, {
        x: [0, 101], y: mode.y, xLabel: t("amostra", "sample"), yLabel: t("acurácia (%)", "accuracy (%)"), xTicks: [1, 25, 50, 75, 100],
        yTicks: mode.ticks, xFormat: v => format(v, 0), yFormat: v => format(v, 0), left: 40
      });
      const inside = clip(svg, axes, "recorte-intervalos"), thin = width < 520;
      const strokes = layer(svg, "intervals").attr("clip-path", inside).selectAll("g").data(rows).join("g").attr("class", row => row.hit ? "main" : "accent");
      strokes.selectAll("line").data(row => [row]).join("line").attr("class", "segment").style("stroke-width", row => row.hit ? (thin ? 1.2 : 1.6) : (thin ? 2 : 2.8))
        .attr("x1", row => axes.x(row.index)).attr("x2", row => axes.x(row.index)).attr("y1", row => axes.y(row.low)).attr("y2", row => axes.y(row.high));
      const line = layer(svg, "truth");
      segment(line, [[axes.left, axes.y(85), axes.right, axes.y(85)]]).attr("class", "zero-line").style("stroke", "var(--text-color)");
      halo(line.selectAll("text").data([0]).join("text").attr("class", "strong").attr("text-anchor", "end").attr("x", axes.right - 4).attr("y", axes.top + 14)
        .text(t("linha: valor verdadeiro", "line: true value")));
    });
  const result = reading(root);
  function update() {
    redraw();
    const now = rows.filter(row => row.hit).length;
    const sum = total > 100
      ? t(` Somando as rodadas: ${format(caught, 0)} de ${format(total, 0)}, ou ${percent(caught, total)}%.`,
        ` Adding up the rounds: ${format(caught, 0)} of ${format(total, 0)}, or ${percent(caught, total)}%.`)
      : "";
    result.text(t(
      `Nesta rodada, ${now} dos 100 intervalos contêm o valor verdadeiro e ${100 - now} não.${sum} No longo prazo, esta receita acerta ${mode.longRun}% das vezes.`,
      `In this round, ${now} of the 100 intervals contain the true value and ${100 - now} do not.${sum} In the long run, this recipe catches it ${mode.longRun}% of the time.`));
  }
  sample();
  update();
});

figure("bootstrap", root => {
  const examples = 200, columns = 20, key = 24;
  // The 30 wrong answers sit at fixed positions scattered over the grid.
  const shuffled = (() => {
    const random = generator(5), order = d3.range(examples);
    for (let i = examples - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  })();
  const right = new Uint8Array(examples).fill(1);
  shuffled.slice(0, 30).forEach(i => { right[i] = 0; });
  let random, rounds, times, spread, last;
  function restart() {
    random = generator(62);
    rounds = 0;
    times = null;
    spread = new Uint32Array(examples + 1);
    last = 170;
  }
  function resample(repeats) {
    for (let r = 0; r < repeats; r += 1) {
      times = new Uint8Array(examples);
      for (let i = 0; i < examples; i += 1) times[Math.floor(random() * examples)] += 1;
      last = d3.sum(times, (count, i) => count * right[i]);
      spread[last] += 1;
      rounds += 1;
    }
  }
  // Smallest accuracy with at least this share of the resamples at or below it.
  function quantile(share) {
    let seen = 0;
    for (let k = 0; k <= examples; k += 1) {
      seen += spread[k];
      if (seen >= share * rounds) return k / examples;
    }
    return 1;
  }
  hint(root, t("Cada quadrado é um exemplo do teste. Depois de reamostrar, o número diz quantas vezes ele entrou, e os apagados ficaram de fora.",
    "Each square is one test example. After resampling, the number says how many times it got in, and the faded ones were left out."));
  const actions = controls(root);
  button(actions, t("Reamostrar 1 vez", "Resample once"), () => { resample(1); update(); });
  button(actions, t("Reamostrar 1.000 vezes", "Resample 1,000 times"), () => { resample(1000); update(); });
  button(actions, t("Recomeçar", "Start over"), () => { restart(); update(); });
  const side = width => Math.max(12, Math.min(22, Math.floor(width / columns)));
  const top = width => key + (examples / columns) * side(width) + 12;
  const redraw = canvas(root, t("Os 200 exemplos do teste e o histograma das acurácias reamostradas", "The 200 test examples and the histogram of the resampled accuracies"),
    width => top(width) + plotHeight(width), (svg, width, tall) => {
      const s = side(width), offset = top(width);
      const names = [{ tone: "main", text: t("acertou (170)", "right (170)") }, { tone: "accent", text: t("errou (30)", "wrong (30)") }];
      const entries = layer(svg, "key").selectAll("g").data(names).join("g").attr("class", d => d.tone).attr("transform", (_, i) => `translate(${i * 150},0)`);
      entries.selectAll("rect").data([0]).join("rect").attr("fill", "currentColor").attr("width", 13).attr("height", 13).attr("y", 1).attr("rx", 2);
      entries.selectAll("text").data(d => [d]).join("text").attr("x", 20).attr("y", 12.5).text(d => d.text);
      const cells = layer(svg, "grid").attr("transform", `translate(0,${key})`).selectAll("g").data(d3.range(examples)).join("g")
        .attr("class", i => right[i] ? "main" : "accent").attr("transform", i => `translate(${(i % columns) * s},${Math.floor(i / columns) * s})`);
      cells.selectAll("rect").data(i => [i]).join("rect").attr("fill", "currentColor").attr("x", 1).attr("y", 1).attr("width", s - 2).attr("height", s - 2)
        .attr("rx", 2).attr("opacity", i => times && !times[i] ? 0.16 : 1);
      cells.selectAll("text").data(i => times && times[i] > 1 ? [times[i]] : []).join("text").attr("class", "strong").attr("text-anchor", "middle")
        .attr("x", s / 2).attr("y", s / 2 + 4).attr("font-size", `${Math.min(12, s - 5)}px`).style("fill", "var(--bg-color)").text(d => d);
      const plot = layer(svg, "plot").attr("transform", `translate(0,${offset})`);
      const highest = d3.max(spread) || 0;
      const axes = plane(plot, width, tall - offset, {
        x: [0.75, 0.95], y: [0, Math.max(8, highest * 1.25)], xLabel: t("acurácia da reamostragem", "accuracy of the resample"),
        yLabel: t("número de reamostragens", "number of resamples"), xTicks: d3.range(0.8, 0.951, 0.05), xFormat: v => format(v, 2, 2),
        yFormat: v => format(v, 0), left: 40
      });
      const data = d3.range(examples + 1).filter(k => spread[k]).map(k => ({ center: k / examples, count: spread[k] }));
      bars(layer(plot, "bars").attr("class", "main").attr("clip-path", clip(plot, axes, "recorte-bootstrap")), axes, data, 1 / examples);
      const limits = rounds >= 200 ? [quantile(0.025), quantile(0.975)] : [];
      segment(layer(plot, "limits").attr("class", "accent"), limits.map(v => [axes.x(v), axes.top, axes.x(v), axes.bottom])).attr("class", "guide accent");
      layer(plot, "last").attr("class", "accent").selectAll("circle").data(rounds ? [last / examples] : []).join("circle").attr("class", "dot").attr("r", 6)
        .attr("cx", share => axes.x(Math.min(0.95, Math.max(0.75, share)))).attr("cy", axes.bottom);
    });
  const result = reading(root);
  function update() {
    redraw();
    if (!rounds) {
      result.text(t("Amostra original: 170 acertos em 200, acurácia 0,85. Reamostre: são 200 sorteios dentre estes mesmos exemplos, com reposição.",
        "Original sample: 170 right out of 200, accuracy 0.85. Resample: 200 draws from these same examples, with replacement."));
      return;
    }
    const out = times.filter(count => count === 0).length, repeated = times.filter(count => count > 1).length, share = format(last / examples, 3);
    if (rounds === 1) {
      result.text(t(
        `Reamostragem 1: ${out} exemplos ficaram de fora e ${repeated} entraram mais de uma vez. Acertos: ${last} de 200, acurácia ${share}.`,
        `Resample 1: ${out} examples were left out and ${repeated} got in more than once. Right answers: ${last} of 200, accuracy ${share}.`));
      return;
    }
    const mean = d3.sum(spread, (count, k) => count * k / examples) / rounds;
    const deviation = Math.sqrt(d3.sum(spread, (count, k) => count * (k / examples - mean) ** 2) / (rounds - 1));
    const middle = rounds >= 200
      ? t(` Os 95% do meio (linhas tracejadas) vão de ${format(quantile(0.025), 3)} a ${format(quantile(0.975), 3)}.`,
        ` The middle 95% (dashed lines) runs from ${format(quantile(0.025), 3)} to ${format(quantile(0.975), 3)}.`)
      : "";
    result.text(t(
      `${format(rounds, 0)} reamostragens; a última teve ${last} acertos (${share}) e deixou ${out} exemplos de fora. Desvio padrão das acurácias: ${format(deviation, 4)}. A fórmula deu 0,0252.${middle}`,
      `${format(rounds, 0)} resamples; the last one had ${last} right (${share}) and left ${out} examples out. Standard deviation of the accuracies: ${format(deviation, 4)}. The formula gave 0.0252.${middle}`));
  }
  restart();
  update();
});
