// Interactive figures for the lesson on counting chances: events on two dice,
// observed frequency against counted probability, and the binomial distribution.
import { button, canvas, choices, controls, equals, figure, format, halo, hint, layer, plane, reading, slider, t } from "./lesson-kit.js";

const faces = d3.range(1, 7);
// The 36 outcomes as [first die, second die].
const outcomes = faces.flatMap(first => faces.map(second => [first, second]));
const fraction = count => `${count}/36 ${equals(count / 36, 3)} ${format(count / 36, 3)}`;

// Small seeded generator (mulberry32), so everyone sees the same rolls.
function generator(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

// A die face centered on the origin of `group`.
const pips = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
function die(group, value, size) {
  group.selectAll("rect").data([value]).join("rect").attr("x", -size / 2).attr("y", -size / 2).attr("width", size).attr("height", size)
    .attr("rx", size / 6).attr("fill", "none").attr("stroke", "currentColor").attr("stroke-width", 1.5);
  group.selectAll("circle").data(pips[value]).join("circle").attr("r", size / 11).attr("fill", "currentColor")
    .attr("cx", d => d[0] * size * 0.27).attr("cy", d => d[1] * size * 0.27);
}

figure("dados", root => {
  const cells = count => count === 1 ? t("1 casa", "1 cell") : `${count} ${t("casas", "cells")}`;
  const optionsA = [
    { label: t("A: soma 7", "A: sum 7"), name: t("Soma 7", "Sum 7"), test: ([a, b]) => a + b === 7 },
    { label: t("A: soma 12", "A: sum 12"), name: t("Soma 12", "Sum 12"), test: ([a, b]) => a + b === 12 },
    { label: t("A: dados iguais", "A: doubles"), name: t("Dados iguais", "Doubles"), test: ([a, b]) => a === b },
    { label: t("A: 1º dado 6", "A: first die 6"), name: t("1º dado 6", "First die 6"), test: ([a]) => a === 6 }
  ];
  const optionsB = [
    { label: t("B: nenhum", "B: none"), test: null },
    { label: t("B: soma pelo menos 10", "B: sum at least 10"), test: ([a, b]) => a + b >= 10 },
    { label: t("B: 2º dado 6", "B: second die 6"), test: ([, b]) => b === 6 }
  ];
  let eventA = optionsA[0], eventB = optionsB[0];
  hint(root, t("Casas pintadas: evento A. Círculos: evento B. A linha é o primeiro dado, a coluna é o segundo.",
    "Shaded cells: event A. Circles: event B. The row is the first die, the column is the second."));
  choices(controls(root), t("Evento A", "Event A"), optionsA, option => { eventA = option; update(); });
  choices(controls(root), t("Evento B", "Event B"), optionsB, option => { eventB = option; update(); });
  const side = width => Math.max(34, Math.min(52, Math.floor((width - 52) / 6)));
  const inA = d => eventA.test(d), inB = d => Boolean(eventB.test) && eventB.test(d);
  const redraw = canvas(root, t("Tabela com a soma das 36 combinações de dois dados", "Table with the sum of the 36 combinations of two dice"),
    width => 6 * side(width) + 56, (svg, width) => {
      const s = side(width), left = (width - 6 * s - 48) / 2 + 48, top = 50;
      layer(svg, "columns").selectAll("g").data(faces).join("g")
        .attr("transform", v => `translate(${left + (v - 0.5) * s},${top - 16})`).each(function (v) { die(d3.select(this), v, 22); });
      layer(svg, "rows").selectAll("g").data(faces).join("g")
        .attr("transform", v => `translate(${left - 16},${top + (v - 0.5) * s})`).each(function (v) { die(d3.select(this), v, 22); });
      layer(svg, "names").selectAll("text").data([t("segundo dado", "second die"), t("primeiro dado", "first die")]).join("text")
        .attr("class", "muted").attr("text-anchor", "middle").attr("font-size", "0.85em").text(d => d)
        .attr("transform", (_, i) => i === 0 ? `translate(${left + 3 * s},12)` : `translate(${left - 36},${top + 3 * s}) rotate(-90)`);
      const groups = layer(svg, "cells").selectAll("g").data(outcomes).join("g")
        .attr("class", d => inA(d) ? "main" : null)
        .attr("transform", ([a, b]) => `translate(${left + (b - 1) * s},${top + (a - 1) * s})`);
      groups.selectAll("rect").data(d => [d]).join("rect").attr("x", 2).attr("y", 2).attr("width", s - 4).attr("height", s - 4)
        .attr("class", d => inA(d) ? "box" : null).attr("fill", "none").attr("stroke", "currentColor")
        .attr("stroke-opacity", d => inA(d) ? 1 : 0.25);
      groups.selectAll("circle").data(d => inB(d) ? [d] : []).join("circle").attr("class", "segment accent")
        .attr("cx", s / 2).attr("cy", s / 2).attr("r", s / 2 - 7);
      groups.selectAll("text").data(d => [d]).join("text").attr("x", s / 2).attr("y", s / 2).attr("dy", "0.35em")
        .attr("text-anchor", "middle").attr("class", d => inA(d) || inB(d) ? "strong" : "muted").text(([a, b]) => a + b);
    });
  const result = reading(root);
  function update() {
    redraw();
    const a = outcomes.filter(inA).length, b = outcomes.filter(inB).length;
    const both = outcomes.filter(d => inA(d) && inB(d)).length, either = a + b - both;
    result.text(eventB.test
      ? `A: ${cells(a)}. B: ${cells(b)}. ${t("Nos dois", "In both")}: ${both}. ${t("Em pelo menos um", "In at least one")}: ` +
        `${a} + ${b} − ${both} = ${cells(either)}, P = ${fraction(either)}.`
      : `${eventA.name}: ${cells(a)} ${t("de 36", "out of 36")}, P = ${fraction(a)}. ` +
        `${t("Não acontecer", "Not happening")}: ${cells(36 - a)}, P = ${fraction(36 - a)}.`);
  }
  update();
});

figure("frequencia", root => {
  const sums = d3.range(2, 13), counted = sum => (6 - Math.abs(7 - sum)) / 36;
  const cameUp = count => count === 0 ? t("não saiu", "never came up") : count === 1 ? t("saiu 1 vez", "came up once")
    : `${t("saiu", "came up")} ${format(count, 0)} ${t("vezes", "times")}`;
  let rolls = 36, seed = 3;
  hint(root, t("Barras: frequência de cada soma nas jogadas. Traços: probabilidade contada nas 36 casas.",
    "Bars: frequency of each sum in the rolls. Marks: probability counted from the 36 cells."));
  const bar = controls(root);
  choices(bar, t("Número de jogadas", "Number of rolls"),
    [36, 360, 3600, 36000].map(n => ({ label: format(n, 0), n })), option => { rolls = option.n; update(); });
  button(bar, t("Outra rodada", "Another round"), () => { seed += 1; update(); });
  // Same seed, more rolls: the first rolls stay the same and the new ones pile on top.
  function play() {
    const next = generator(seed), counts = new Map(sums.map(sum => [sum, 0]));
    const roll = () => 1 + Math.floor(6 * next());
    for (let i = 0; i < rolls; i++) { const sum = roll() + roll(); counts.set(sum, counts.get(sum) + 1); }
    return counts;
  }
  let counts = play();
  const redraw = canvas(root, t("Frequência de cada soma e probabilidade contada", "Frequency of each sum and counted probability"), 280,
    (svg, width, height) => {
      const highest = Math.max(0.2, Math.ceil(d3.max(sums, sum => counts.get(sum) / rolls) * 20 - 1e-9) / 20);
      const axes = plane(svg, width, height, {
        x: [1.3, 12.7], y: [0, highest], xTicks: sums, xLabel: t("soma dos dois dados", "sum of the two dice"),
        yLabel: t("frequência", "frequency"), xFormat: value => format(value, 0)
      });
      const half = Math.min(22, (axes.x(3) - axes.x(2)) * 0.36);
      layer(svg, "bars").attr("class", "main").selectAll("rect").data(sums).join("rect").attr("class", "box")
        .attr("x", sum => axes.x(sum) - half).attr("width", 2 * half)
        .attr("y", sum => axes.y(counts.get(sum) / rolls)).attr("height", sum => axes.bottom - axes.y(counts.get(sum) / rolls));
      layer(svg, "counted").selectAll("line").data(sums).join("line").attr("class", "segment accent")
        .attr("x1", sum => axes.x(sum) - half - 3).attr("x2", sum => axes.x(sum) + half + 3)
        .attr("y1", sum => axes.y(counted(sum))).attr("y2", sum => axes.y(counted(sum)));
    });
  const result = reading(root);
  function update() {
    counts = play();
    redraw();
    const top = d3.max(sums, sum => counts.get(sum)), frequent = sums.filter(sum => counts.get(sum) === top);
    const line = (sum, cases) => `${t("o", "the")} ${sum} ${cameUp(counts.get(sum))}, ` +
      `${t("frequência", "frequency")} ${format(counts.get(sum) / rolls, 3)} (${t("contagem", "counted")}: ${fraction(cases)})`;
    result.text(`${t("Em", "In")} ${format(rolls, 0)} ${t("jogadas", "rolls")}, ${line(7, 6)}, ${t("e", "and")} ${line(12, 1)}. ` +
      `${frequent.length > 1 ? t("Somas mais frequentes", "Most frequent sums") : t("Soma mais frequente", "Most frequent sum")}: ` +
      `${frequent.join(t(" e ", " and "))}.`);
  }
  update();
});

figure("binomial", root => {
  const raised = "⁰¹²³⁴⁵⁶⁷⁸⁹", power = n => String(n).split("").map(digit => raised[digit]).join("");
  // Number of ways to choose k positions out of n.
  function choose(n, k) {
    let ways = 1;
    for (let i = 0; i < k; i++) ways = ways * (n - i) / (i + 1);
    return Math.round(ways);
  }
  // Very small probabilities are shown as a power of ten instead of a row of zeros.
  function small(value) {
    if (value === 0 || value >= 1e-4) return `${equals(value, 5)} ${format(value, 5)}`;
    const exponent = Math.floor(Math.log10(value));
    return `≈ ${format(value / 10 ** exponent, 1, 1)} · 10⁻${power(-exponent)}`;
  }
  hint(root, t("Cada barra é a probabilidade de um número de sucessos. Mude n, p e o k destacado.",
    "Each bar is the probability of one number of successes. Change n, p and the highlighted k."));
  const bar = controls(root);
  const showK = value => format(value, 0);
  const tries = slider(bar, {
    label: t("Tentativas n", "Trials n"), min: 1, max: 20, step: 1, value: 5, show: value => format(value, 0),
    onInput: n => {
      successes.configure({ label: t("Sucessos k", "Successes k"), min: 0, max: n, step: 1, value: Math.min(successes.value, n), show: showK });
      update();
    }
  });
  const chance = slider(bar, {
    label: t("Probabilidade p", "Probability p"), min: 0, max: 1, step: 0.05, value: 0.5, show: value => format(value, 2), onInput: () => update()
  });
  const successes = slider(bar, {
    label: t("Sucessos k", "Successes k"), min: 0, max: 5, step: 1, value: 2, show: showK, onInput: () => update()
  });
  const mass = k => choose(tries.value, k) * chance.value ** k * (1 - chance.value) ** (tries.value - k);
  const redraw = canvas(root, t("Probabilidade de cada número de sucessos", "Probability of each number of successes"), 280,
    (svg, width, height) => {
      const n = tries.value, chosen = successes.value, ks = d3.range(n + 1);
      const highest = Math.max(0.2, Math.ceil(d3.max(ks, mass) * 10 - 1e-9) / 10);
      const axes = plane(svg, width, height, {
        x: [-0.7, n + 0.7], y: [0, highest], xTicks: ks, xLabel: t("sucessos k", "successes k"),
        yLabel: t("probabilidade", "probability"), xFormat: value => format(value, 0)
      });
      // k = 0 is a bar like the others, so the vertical line the plane draws at zero would only confuse.
      layer(svg, "zeros").selectAll("line").filter(d => d[0] === d[1]).remove();
      const half = Math.min(26, (axes.x(1) - axes.x(0)) * 0.38);
      layer(svg, "bars").selectAll("g").data(ks).join("g").attr("class", k => k === chosen ? "accent" : "main")
        .selectAll("rect").data(k => [k]).join("rect").attr("class", "box").attr("x", k => axes.x(k) - half).attr("width", 2 * half)
        .attr("y", k => axes.y(mass(k))).attr("height", k => axes.bottom - axes.y(mass(k)));
      const anchor = chosen < n * 0.15 ? "start" : chosen > n * 0.85 ? "end" : "middle";
      halo(layer(svg, "value").selectAll("text").data([chosen]).join("text").attr("class", "strong").attr("text-anchor", anchor)
        .attr("x", k => axes.x(k) + (anchor === "start" ? -half : anchor === "end" ? half : 0))
        .attr("y", k => Math.max(axes.top + 12, axes.y(mass(k)) - 7)).text(k => small(mass(k)).replace(/^= /, "")));
    });
  const result = reading(root);
  function update() {
    redraw();
    const n = tries.value, k = successes.value, p = chance.value, ways = choose(n, k), each = p ** k * (1 - p) ** (n - k);
    const sequences = ways === 1 ? t("1 sequência, com probabilidade", "1 sequence, with probability")
      : `${format(ways, 0)} ${t("sequências, cada uma com probabilidade", "sequences, each with probability")}`;
    result.text(`${k} ${k === 1 ? t("sucesso", "success") : t("sucessos", "successes")} ${t("em", "in")} ${n}: ${sequences} ` +
      `${format(p, 2)}${power(k)} · ${format(1 - p, 2)}${power(n - k)} ${small(each)}. ` +
      `${t("Barra", "Bar")}: ${format(ways, 0)} · ${small(each).replace(/^[=≈] /, "")} ${small(ways * each)}.`);
  }
  update();
});
