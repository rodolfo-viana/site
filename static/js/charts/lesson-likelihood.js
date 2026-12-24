import {
  button, canvas, choices, clip, controls, curve, equals, figure, format, halo, hint, layer, plane, reading, segment, slider, t
} from "./lesson-kit.js";

const plotHeight = width => Math.min(330, Math.max(240, width * 0.5));
const raised = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = n => (n < 0 ? "⁻" : "") + [...String(Math.abs(n))].map(digit => raised[digit]).join("");

// Small positive numbers: plain decimals down to 0.0001, a power of ten below that.
function small(value) {
  if (value === 0) return { text: "0", sign: "=" };
  let exponent = Math.floor(Math.log10(value));
  if (exponent >= -4) {
    const digits = Math.max(2, 1 - exponent);
    return { text: format(value, digits), sign: equals(value, digits) };
  }
  let mantissa = Number((value / 10 ** exponent).toFixed(1));
  if (mantissa >= 10) {
    mantissa /= 10;
    exponent += 1;
  }
  return { text: `${format(mantissa, 1)} × 10${sup(exponent)}`, sign: "≈" };
}

// k · ln(p) + m · ln(1 − p), skipping the 0 · ln(0) that would give NaN at the edges.
const logLikelihood = (p, k, m) => (k ? k * Math.log(p) : 0) + (m ? m * Math.log(1 - p) : 0);

figure("moeda", root => {
  const top = 80;
  let scale = "linear";
  hint(root, t("Mude p e acompanhe a probabilidade da sequência. Depois mude os lançamentos.",
    "Change p and follow the probability of the sequence. Then change the tosses."));
  const counts = controls(root);
  const heads = slider(counts, { label: t("Caras", "Heads"), min: 0, max: 20, step: 1, value: 7, show: v => String(v), onInput: () => update() });
  const tails = slider(counts, { label: t("Coroas", "Tails"), min: 0, max: 20, step: 1, value: 3, show: v => String(v), onInput: () => update() });
  const bias = slider(controls(root), { label: "p", min: 0.01, max: 0.99, step: 0.01, value: 0.5, show: v => format(v, 2, 2), onInput: () => update() });
  choices(controls(root), t("Escala", "Scale"), [
    { label: t("Verossimilhança", "Likelihood"), value: "linear" }, { label: t("Log-verossimilhança", "Log-likelihood"), value: "log" }
  ], option => { scale = option.value; update(); });
  // In the log scale the plot keeps 10 units below the peak, so far away points fall under it.
  const range = peak => scale === "log" ? [Math.floor(peak - 10), Math.ceil(peak + 1)] : [0, Math.exp(peak) * 1.15];
  const redraw = canvas(root, t("Lançamentos e curva de verossimilhança", "Tosses and likelihood curve"), width => top + plotHeight(width), (svg, width, tall) => {
    const k = heads.value, m = tails.value, n = k + m, p = bias.value;
    const key = layer(svg, "key").attr("class", "main");
    key.selectAll("circle").data([false, true]).join("circle").attr("class", flipped => flipped ? "box" : "dot").attr("r", 6)
      .attr("cx", (_, i) => 8 + i * 112).attr("cy", 10);
    key.selectAll("text").data([`${k} ${t(k === 1 ? "cara" : "caras", "heads")}`, `${m} ${t(m === 1 ? "coroa" : "coroas", "tails")}`])
      .join("text").attr("x", (_, i) => 20 + i * 112).attr("y", 14.5).text(d => d);
    // Tails are spread evenly along the sequence, so that 7 heads and 3 tails give the order in the text.
    const perRow = n <= 20 ? Math.max(n, 1) : Math.ceil(n / 2), size = Math.min(24, (width - 2) / perRow), rows = Math.ceil(n / perRow);
    const isTails = i => Math.floor((i + 1) * m / n + 0.5) > Math.floor(i * m / n + 0.5);
    layer(svg, "coins").attr("class", "main").selectAll("circle").data(d3.range(n)).join("circle").attr("class", i => isTails(i) ? "box" : "dot")
      .attr("r", Math.max(3, size / 2 - 2)).attr("cx", i => 1 + (i % perRow + 0.5) * size)
      .attr("cy", i => 26 + (48 - rows * size) / 2 + (Math.floor(i / perRow) + 0.5) * size);
    const plot = layer(svg, "plot").attr("transform", `translate(0,${top})`);
    const best = n ? k / n : 0.5, peak = logLikelihood(best, k, m), domain = range(peak);
    const value = scale === "log" ? q => logLikelihood(q, k, m) : q => Math.exp(logLikelihood(q, k, m));
    const ticks = d3.scaleLinear().domain(domain).ticks(4), name = scale === "log" ? (v => format(v, 0)) : (v => small(v).text);
    const axes = plane(plot, width, tall - top, {
      x: [0, 1], y: domain, xLabel: t("p, a probabilidade de cara", "p, the probability of heads"),
      yLabel: scale === "log" ? t("log-verossimilhança", "log-likelihood") : t("verossimilhança", "likelihood"),
      xTicks: d3.range(0, 1.01, 0.2), yTicks: ticks, xFormat: v => format(v, 1), yFormat: name,
      left: Math.max(40, 16 + 6.6 * d3.max(ticks, v => name(v).length))
    });
    curve(layer(plot, "curve").attr("class", "main").attr("clip-path", clip(plot, axes, "recorte-moeda")), axes, value);
    const peakLine = layer(plot, "best").attr("class", "main");
    segment(peakLine, n ? [[axes.x(best), axes.top, axes.x(best), axes.bottom]] : []).attr("class", "guide");
    halo(peakLine.selectAll("text").data(n ? [best] : []).join("text").attr("class", "strong").attr("y", axes.top + 13)
      .attr("text-anchor", best <= 0.5 ? "start" : "end").attr("x", axes.x(best) + (best <= 0.5 ? 7 : -7)).text(t("máx.", "max.")));
    const visible = value(p) >= domain[0] ? [p] : [];
    segment(layer(plot, "stick").attr("class", "accent"), visible.map(q => [axes.x(q), axes.bottom, axes.x(q), axes.y(value(q))])).attr("class", "segment");
    layer(plot, "point").attr("class", "accent").selectAll("circle").data(visible).join("circle").attr("class", "dot").attr("r", 7)
      .attr("cx", q => axes.x(q)).attr("cy", q => axes.y(value(q)));
  });
  const result = reading(root);
  function update() {
    redraw();
    const k = heads.value, m = tails.value, n = k + m, p = bias.value;
    if (!n) {
      result.text(t("Sem lançamentos não há o que explicar: toda moeda tem verossimilhança 1.",
        "With no tosses there is nothing to explain: every coin has likelihood 1."));
      return;
    }
    const best = k / n, here = logLikelihood(p, k, m), peak = logLikelihood(best, k, m);
    const now = small(Math.exp(here)), most = small(Math.exp(peak));
    const where = `p = ${k}/${n} ${equals(best)} ${format(best)}`;
    if (scale === "log") {
      const terms = [[k, p], [m, 1 - p]].filter(([count]) => count).map(([count, base]) => `${count} · ln(${format(base)})`).join(" + ");
      const below = here < range(peak)[0] ? t(" O ponto ficou abaixo do gráfico.", " The point is below the plot.") : "";
      result.text(t(`Com p = ${format(p)}: ${terms} ≈ ${format(here)}. O máximo fica em ${where}, com ${format(peak)}.${below}`,
        `With p = ${format(p)}: ${terms} ≈ ${format(here)}. The maximum is at ${where}, with ${format(peak)}.${below}`));
      return;
    }
    const factors = [[k, p], [m, 1 - p]].filter(([count]) => count).map(([count, base]) => format(base) + (count > 1 ? sup(count) : "")).join(" · ");
    result.text(t(
      `Com p = ${format(p)}: ${factors} ${now.sign} ${now.text} (log ${format(here)}). O máximo fica em ${where}, onde a conta dá ${most.text} (log ${format(peak)}).`,
      `With p = ${format(p)}: ${factors} ${now.sign} ${now.text} (log ${format(here)}). The maximum is at ${where}, where the product is ${most.text} (log ${format(peak)}).`));
  }
  update();
});

const commutes = [27, 29, 30, 31, 33];
const logDensity = (x, mu, sigma) => -Math.log(sigma) - 0.5 * Math.log(2 * Math.PI) - (x - mu) ** 2 / (2 * sigma ** 2);
const density = (x, mu, sigma) => Math.exp(logDensity(x, mu, sigma));

figure("sino-nos-dados", root => {
  hint(root, t("Mexa na média e no desvio padrão até a soma dos logs parar de subir.",
    "Move the mean and the standard deviation until the sum of the logs stops rising."));
  const bar = controls(root);
  const mean = slider(bar, { label: t("Média μ", "Mean μ"), min: 24, max: 36, step: 0.5, value: 28, show: v => format(v, 1), onInput: () => update() });
  const spread = slider(bar, { label: t("Desvio σ", "Deviation σ"), min: 1, max: 6, step: 0.25, value: 2, show: v => format(v, 2), onInput: () => update() });
  button(controls(root), t("Ir para o máximo", "Jump to the maximum"), () => {
    mean.value = 30;
    spread.value = 2;
    update();
  });
  const redraw = canvas(root, t("Curva normal sobre os cinco dados", "Normal curve over the five data points"), plotHeight, (svg, width, tall) => {
    const mu = mean.value, sigma = spread.value, height = x => density(x, mu, sigma);
    const axes = plane(svg, width, tall, {
      x: [22, 38], y: [0, 0.42], xLabel: t("minutos", "minutes"), yLabel: t("densidade", "density"),
      xTicks: d3.range(22, 39, 2), yTicks: d3.range(0, 0.41, 0.1), xFormat: v => format(v, 0), yFormat: v => format(v, 1), left: 40
    });
    curve(layer(svg, "curve").attr("class", "main").attr("clip-path", clip(svg, axes, "recorte-sino")), axes, height);
    segment(layer(svg, "sticks").attr("class", "accent"), commutes.map(x => [axes.x(x), axes.bottom, axes.x(x), axes.y(height(x))])).attr("class", "segment");
    layer(svg, "data").attr("class", "main").selectAll("circle").data(commutes).join("circle").attr("class", "dot").attr("r", 5.5)
      .attr("cx", x => axes.x(x)).attr("cy", axes.bottom);
    layer(svg, "tops").attr("class", "accent").selectAll("circle").data(commutes).join("circle").attr("class", "dot").attr("r", 5)
      .attr("cx", x => axes.x(x)).attr("cy", x => axes.y(height(x)));
  });
  const result = reading(root);
  function update() {
    redraw();
    const mu = mean.value, sigma = spread.value, total = d3.sum(commutes, x => logDensity(x, mu, sigma)), product = small(Math.exp(total));
    const heights = commutes.map(x => density(x, mu, sigma)).map(h => h >= 0.0005 ? format(h, 3) : small(h).text).join(t("; ", ", "));
    const verdict = mu === 30 && sigma === 2
      ? t("É o máximo: nenhum outro par de μ e σ chega mais alto.", "This is the maximum: no other pair of μ and σ gets higher.")
      : t("O máximo é −10,56, em μ = 30 e σ = 2.", "The maximum is −10.56, at μ = 30 and σ = 2.");
    result.text(t(`Alturas do sino nos cinco dados: ${heights}. Produto ${product.sign} ${product.text}. Soma dos logs ≈ ${format(total, 2, 2)}. ${verdict}`,
      `Heights of the bell at the five data points: ${heights}. Product ${product.sign} ${product.text}. Sum of the logs ≈ ${format(total, 2, 2)}. ${verdict}`));
  }
  update();
});

figure("prior", root => {
  const cases = [
    { label: t("3 caras em 3", "3 heads in 3"), k: 3, n: 3 }, { label: t("7 em 10", "7 in 10"), k: 7, n: 10 }, { label: t("70 em 100", "70 in 100"), k: 70, n: 100 }
  ];
  const names = [
    { tone: "main", text: t("verossimilhança", "likelihood") }, { tone: "", text: "prior" }, { tone: "accent", text: "posterior" }
  ];
  let data = cases[0];
  hint(root, t("Escolha os dados e a força do prior. O controle a é o número de caras imaginárias, e também o de coroas, vistas antes do primeiro lançamento.",
    "Pick the data and the strength of the prior. The slider a is the number of imaginary heads, and also of imaginary tails, seen before the first toss."));
  choices(controls(root), t("Dados", "Data"), cases, option => { data = option; update(); });
  const strength = slider(controls(root), {
    label: t("Força do prior", "Prior strength"), min: 0, max: 20, step: 1, value: 1, show: v => `a = ${v}`, onInput: () => update()
  });
  // The key takes one row when it fits and three rows on a narrow screen.
  const stacked = width => width < 420, top = width => stacked(width) ? 68 : 28;
  // p^A (1 − p)^B divided by its own peak, so that every curve tops out at 1.
  const shape = (A, B) => {
    const peak = A + B ? logLikelihood(A / (A + B), A, B) : 0;
    return p => Math.exp(logLikelihood(p, A, B) - peak);
  };
  const redraw = canvas(root, t("Verossimilhança, prior e posterior da moeda", "Likelihood, prior and posterior of the coin"),
    width => top(width) + plotHeight(width), (svg, width, tall) => {
      const a = strength.value, { k, n } = data, m = n - k, offset = top(width);
      const entries = layer(svg, "key").selectAll("g").data(names).join("g").attr("class", d => d.tone)
        .attr("transform", (_, i) => stacked(width) ? `translate(0,${14 + i * 20})` : `translate(${[0, 172, 262][i]},14)`);
      // The prior uses the pale line of the zero axes, dashed: a third color that follows the theme.
      entries.selectAll("line").data(d => [d]).join("line").attr("class", d => d.tone ? "segment" : "zero-line")
        .attr("stroke-dasharray", d => d.tone ? null : "6 4").attr("x1", 0).attr("x2", 26).attr("y1", -4).attr("y2", -4);
      entries.selectAll("text").data(d => [d]).join("text").attr("x", 34).text(d => d.text);
      const plot = layer(svg, "plot").attr("transform", `translate(0,${offset})`);
      const axes = plane(plot, width, tall - offset, {
        x: [0, 1], y: [0, 1.12], xLabel: t("p, a probabilidade de cara", "p, the probability of heads"),
        yLabel: t("altura em relação ao pico", "height relative to the peak"),
        xTicks: d3.range(0, 1.01, 0.2), yTicks: [0, 0.5, 1], xFormat: v => format(v, 1), yFormat: v => format(v, 1), left: 40
      });
      const inside = clip(plot, axes, "recorte-prior"), mle = k / n, map = (k + a) / (n + 2 * a);
      curve(layer(plot, "prior").attr("clip-path", inside), axes, shape(a, a)).attr("class", "zero-line").attr("fill", "none").attr("stroke-dasharray", "6 4");
      curve(layer(plot, "likelihood").attr("class", "main").attr("clip-path", inside), axes, shape(k, m));
      curve(layer(plot, "posterior").attr("class", "accent").attr("clip-path", inside), axes, shape(k + a, m + a));
      const peaks = [{ tone: "main", p: mle }, { tone: "accent", p: map }];
      const marks = layer(plot, "peaks").selectAll("g").data(peaks).join("g").attr("class", d => d.tone);
      marks.selectAll("line").data(d => [d]).join("line").attr("class", "guide").attr("x1", d => axes.x(d.p)).attr("x2", d => axes.x(d.p))
        .attr("y1", axes.y(1)).attr("y2", axes.bottom);
      marks.selectAll("circle").data(d => [d]).join("circle").attr("class", "dot").attr("r", 6).attr("cx", d => axes.x(d.p)).attr("cy", axes.y(1));
    });
  const result = reading(root);
  function update() {
    redraw();
    const a = strength.value, { k, n } = data, mle = k / n, map = (k + a) / (n + 2 * a);
    const first = `${k}/${n} ${equals(mle)} ${format(mle)}`;
    result.text(a === 0
      ? t(`Com a = 0 não há prior, e a MAP coincide com a máxima verossimilhança: ${first}.`,
        `With a = 0 there is no prior, and the MAP estimate equals the maximum likelihood one: ${first}.`)
      : t(`Máxima verossimilhança: ${first}. MAP com a = ${a}: (${k} + ${a})/(${n} + ${2 * a}) = ${k + a}/${n + 2 * a} ${equals(map, 3)} ${format(map, 3)}.`,
        `Maximum likelihood: ${first}. MAP with a = ${a}: (${k} + ${a})/(${n} + ${2 * a}) = ${k + a}/${n + 2 * a} ${equals(map, 3)} ${format(map, 3)}.`));
  }
  update();
});
