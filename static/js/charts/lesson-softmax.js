import { button, canvas, controls, figure, format, halo, hint, layer, reading, slider, t } from "./lesson-kit.js";

function softmax(scores, temperature = 1) {
  const highest = d3.max(scores), powers = scores.map(z => Math.exp((z - highest) / temperature)), total = d3.sum(powers);
  return powers.map(power => power / total);
}
// The softmax never returns exactly 0 or 1, so rounding must not suggest that it does.
const percent = value => value > 0 && value < 0.0005 ? `< ${format(0.1, 1)}%`
  : value < 1 && value >= 0.9995 ? `> ${format(99.9, 1)}%` : `${format(100 * value, 1)}%`;

// One horizontal bar per name. Values go from 0 to 1. An optional `dot` in the same scale pushes the label to its right.
function drawBars(svg, width, rows) {
  const left = 82, scale = d3.scaleLinear().domain([0, 1]).range([left, width - 76]);
  const groups = layer(svg, "bars").selectAll("g.row").data(rows).join("g").attr("class", d => `row ${d.tone || "main"}`)
    .attr("transform", (_, i) => `translate(0,${i * 44})`);
  groups.selectAll("text.name").data(d => [d]).join("text").attr("class", "name strong").attr("x", 0).attr("y", 26).text(d => d.name);
  groups.selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("x", left).attr("y", 5).attr("height", 32)
    .attr("width", d => Math.max(1, scale(d.value) - left));
  halo(groups.selectAll("text.value").data(d => [d]).join("text").attr("class", "value strong")
    .attr("x", d => Math.max(scale(d.value), scale(d.dot ?? 0) + 6) + 8).attr("y", 26).text(d => percent(d.value)));
  return { groups, scale };
}

figure("softmax", root => {
  const names = t(["Gato", "Cachorro", "Pato"], ["Cat", "Dog", "Duck"]), start = [2, 1, -1];
  hint(root, t("Mude uma nota de cada vez e olhe o que acontece com as outras probabilidades.",
    "Change one score at a time and watch the other probabilities."));
  const bar = controls(root);
  const scores = names.map((label, i) => slider(bar, {
    label, min: -5, max: 5, step: 0.5, value: start[i], show: v => format(v), onInput: () => update()
  }));
  const values = () => scores.map(score => score.value);
  const redraw = canvas(root, t("Probabilidade de cada classe", "Probability of each class"), 136, (svg, width) => {
    const p = softmax(values()), highest = d3.max(p);
    drawBars(svg, width, names.map((name, i) => ({ name, value: p[i], tone: p[i] === highest ? "accent" : "main" })));
  });
  const result = reading(root);
  function update() {
    redraw();
    const powers = values().map(z => Math.exp(z));
    result.text(`${t("Exponenciais", "Exponentials")}: ${powers.map(v => format(v, 3)).join(" + ")} ≈ ${format(d3.sum(powers), 3)}. ` +
      `${names[0]}: ${format(powers[0], 3)} ÷ ${format(d3.sum(powers), 3)} ≈ ${format(softmax(values())[0], 3)}.`);
  }
  update();
});

figure("sorteio", root => {
  const words = t(["pão", "fruta", "ovo", "pizza"], ["bread", "fruit", "eggs", "pizza"]), scores = [3, 2, 1, 0], draws = 100;
  let counts = null;
  hint(root, t("Barras: probabilidade. Bolinhas: quantas vezes a palavra saiu em 100 sorteios.",
    "Bars: probability. Dots: how many times the word came up in 100 draws."));
  const bar = controls(root);
  const temperature = slider(bar, {
    label: t("Temperatura T", "Temperature T"), min: 0.1, max: 5, step: 0.1, value: 1, show: v => format(v),
    onInput: () => { counts = null; update(); }
  });
  button(bar, t("Sortear 100 vezes", "Draw 100 times"), () => {
    const limits = d3.cumsum(softmax(scores, temperature.value));
    counts = words.map(() => 0);
    for (let i = 0; i < draws; i++) {
      const drawn = Math.random() * limits.at(-1);
      counts[limits.findIndex(limit => drawn < limit)] += 1;
    }
    update();
  });
  const redraw = canvas(root, t("Probabilidade e sorteios de cada palavra", "Probability and draws for each word"), 180, (svg, width) => {
    const p = softmax(scores, temperature.value);
    const { groups, scale } = drawBars(svg, width, words.map((name, i) => ({ name, value: p[i], dot: counts ? counts[i] / draws : undefined })));
    groups.selectAll("g.accent").data(d => d.dot === undefined ? [] : [d]).join("g").attr("class", "accent")
      .selectAll("circle").data(d => [d]).join("circle").attr("class", "dot").attr("r", 6)
      .attr("cx", d => scale(d.dot)).attr("cy", 21);
  });
  const result = reading(root);
  function update() {
    redraw();
    result.text(counts
      ? `${t("Em 100 sorteios", "In 100 draws")}: ${words.map((word, i) => `${word} ${counts[i]}`).join(", ")}.`
      : t("Aperte o botão para sortear.", "Press the button to draw."));
  }
  update();
});
