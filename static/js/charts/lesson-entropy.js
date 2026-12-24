// Interactive figures of lesson 32: surprise, entropy, cross-entropy and KL divergence.
import { canvas, controls, figure, format, halo, hint, layer, reading, segment, slider, t } from "./lesson-kit.js";

const animals = t(["Gato", "Cachorro", "Pato", "Coelho"], ["Cat", "Dog", "Duck", "Rabbit"]);
// The deck of the lesson: 4 cats, 2 dogs, 1 duck and 1 rabbit.
const deck = [4, 2, 1, 1];

// Surprise of an outcome with chance p, in bits. The maximum avoids a negative zero for p = 1.
const surprise = p => Math.max(0, -Math.log2(p));
const share = counts => { const total = d3.sum(counts); return counts.map(count => total ? count / total : 0); };
// Outcomes with chance zero add nothing: the term p log(1/p) goes to zero with p.
const entropy = p => d3.sum(p, chance => chance > 0 ? chance * surprise(chance) : 0);
// Average surprise of someone who believes q when outcomes follow p. Null stands for infinity: q rules out something that happens.
function cross(p, q) {
  if (p.some((chance, i) => chance > 0 && q[i] === 0)) return null;
  return d3.sum(p, (chance, i) => chance > 0 ? chance * surprise(q[i]) : 0);
}

// Portuguese keeps the unit in the singular below 2. English only for exactly 1.
function inBits(value, digits = 3) {
  const rounded = Number(value.toFixed(digits));
  return `${format(value, digits)} ${t(rounded >= 2 ? "bits" : "bit", rounded === 1 ? "bit" : "bits")}`;
}
const cards = count => t(count === 1 ? "1 carta" : `${count} cartas`, count === 1 ? "1 card" : `${count} cards`);

// Axis in bits under the bars, with its name at the right end.
function bitAxis(svg, scale, y, right, name) {
  const count = Math.max(2, Math.min(8, Math.floor((scale.range()[1] - scale.range()[0]) / 34)));
  layer(svg, "axis").attr("class", "chart-axis").attr("transform", `translate(0,${y})`)
    .call(d3.axisBottom(scale).ticks(count).tickSizeOuter(0).tickPadding(5).tickFormat(v => format(v)));
  layer(svg, "axis-name").selectAll("text").data([name]).join("text").attr("class", "muted").attr("text-anchor", "end")
    .attr("x", right).attr("y", y + 44).text(d => d);
}

figure("duas-surpresas", root => {
  hint(root, t("A e B são dois resultados independentes. Mude a chance de cada um.",
    "A and B are two independent outcomes. Change the chance of each one."));
  const bar = controls(root);
  const chance = (label, value) => slider(bar, {
    label, min: 0.005, max: 1, step: 0.005, value, show: v => format(v, 3), onInput: () => update()
  });
  const a = chance(t("Chance de A", "Chance of A"), 0.5), b = chance(t("Chance de B", "Chance of B"), 0.125);
  const redraw = canvas(root, t("Surpresa de A, de B e dos dois juntos, em bits", "Surprise of A, of B and of both together, in bits"), 186,
    (svg, width) => {
      const first = surprise(a.value), second = surprise(b.value), total = first + second;
      const left = 66, right = width - 92;
      const scale = d3.scaleLinear().domain([0, Math.max(8, Math.ceil(total))]).range([left, right]);
      const rows = [
        { name: "A", parts: [[0, first, "main"]], value: first },
        { name: "B", parts: [[0, second, "accent"]], value: second },
        { name: t("A e B", "A and B"), parts: [[0, first, "main"], [first, total, "accent"]], value: total }
      ];
      const groups = layer(svg, "rows").selectAll("g.row").data(rows).join("g").attr("class", "row")
        .attr("transform", (_, i) => `translate(0,${i * 44})`);
      groups.selectAll("text.name").data(d => [d]).join("text").attr("class", "name strong").attr("x", 0).attr("y", 27).text(d => d.name);
      groups.selectAll("g.part").data(d => d.parts).join("g").attr("class", d => `part ${d[2]}`)
        .selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("y", 6).attr("height", 32)
        .attr("x", d => scale(d[0])).attr("width", d => Math.max(0, scale(d[1]) - scale(d[0])));
      halo(groups.selectAll("text.value").data(d => [d]).join("text").attr("class", "value strong").attr("y", 27)
        .attr("x", d => scale(d.value) + 8).text(d => inBits(d.value, 2)));
      bitAxis(svg, scale, 138, right, t("surpresa (bits)", "surprise (bits)"));
    });
  const result = reading(root);
  function update() {
    redraw();
    const first = surprise(a.value), second = surprise(b.value), both = a.value * b.value;
    result.text(t(
      `Chance de A e B: ${format(a.value, 3)} · ${format(b.value, 3)} = ${format(both, 6)}. ` +
      `Surpresa: ${format(first, 2)} + ${format(second, 2)} = ${inBits(first + second, 2)}.`,
      `Chance of A and B: ${format(a.value, 3)} · ${format(b.value, 3)} = ${format(both, 6)}. ` +
      `Surprise: ${format(first, 2)} + ${format(second, 2)} = ${inBits(first + second, 2)}.`));
  }
  update();
});

figure("baralho", root => {
  hint(root, t("Monte o baralho. O comprimento de cada barra é a surpresa do bicho, e a espessura é a chance dele.",
    "Build the deck. The length of each bar is the animal's surprise, and its thickness is the animal's chance."));
  const bar = controls(root);
  const counts = animals.map((label, i) => slider(bar, {
    label, min: 0, max: 8, step: 1, value: deck[i], show: cards, onInput: () => update()
  }));
  const chances = () => share(counts.map(count => count.value));
  const top = 30, rowHeight = 52, thick = chance => Math.max(2, 40 * chance);
  const redraw = canvas(root, t("Surpresa e chance de cada bicho, com a entropia do baralho", "Surprise and chance of each animal, with the entropy of the deck"),
    top + 4 * rowHeight + 56, (svg, width) => {
      const p = chances(), left = 112, right = width - 68, bottom = top + 4 * rowHeight;
      // One card among 25 is the rarest case the sliders allow: log2(25) is about 4.64 bits.
      const scale = d3.scaleLinear().domain([0, 4.7]).range([left, right]);
      const rows = animals.map((name, i) => ({ name, chance: p[i], bits: p[i] > 0 ? surprise(p[i]) : 0 }));
      // The mean line goes under the bars, so that the values stay readable where it crosses them.
      const guide = layer(svg, "mean").attr("class", "accent");
      const groups = layer(svg, "rows").selectAll("g.row").data(rows).join("g").attr("class", "row main")
        .attr("transform", (_, i) => `translate(0,${top + i * rowHeight})`);
      groups.selectAll("text.name").data(d => [d]).join("text").attr("class", "name strong").attr("x", 0).attr("y", 21).text(d => d.name);
      groups.selectAll("text.chance").data(d => [d]).join("text").attr("class", "chance muted").attr("x", 0).attr("y", 41)
        .text(d => d.chance > 0 ? `${t("chance", "chance")} ${format(d.chance, 3)}` : t("sem cartas", "no cards"));
      groups.selectAll("rect").data(d => d.chance > 0 ? [d] : []).join("rect").attr("class", "box").attr("x", left)
        .attr("y", d => 26 - thick(d.chance) / 2).attr("height", d => thick(d.chance))
        .attr("width", d => Math.max(2, scale(d.bits) - left));
      halo(groups.selectAll("text.value").data(d => d.chance > 0 ? [d] : []).join("text").attr("class", "value").attr("y", 31)
        .attr("x", d => scale(d.bits) + 8).text(d => inBits(d.bits, 2)));
      const total = d3.sum(p), mean = entropy(p), x = scale(mean);
      segment(guide, total ? [[x, 20, x, bottom]] : []).attr("class", "guide accent");
      const anchor = x > right - 30 ? "end" : "start";
      halo(guide.selectAll("text").data(total ? [mean] : []).join("text").attr("class", "strong").attr("y", 14)
        .attr("text-anchor", anchor).attr("x", anchor === "end" ? x + 4 : x - 4).text(v => `${t("média", "mean")}: ${inBits(v)}`));
      bitAxis(svg, scale, bottom + 4, right, t("surpresa (bits)", "surprise (bits)"));
    });
  const result = reading(root);
  function update() {
    redraw();
    const p = chances(), present = p.filter(chance => chance > 0);
    if (!present.length) {
      result.text(t("Baralho vazio: ponha ao menos uma carta.", "Empty deck: add at least one card."));
      return;
    }
    const terms = present.map(chance => `${format(chance, 3)} · ${format(surprise(chance), 2)}`).join(" + ");
    const ceiling = t(`Teto com ${present.length} bichos: ${inBits(Math.log2(present.length), 2)}.`,
      `Ceiling with ${present.length} animals: ${inBits(Math.log2(present.length), 2)}.`);
    result.text(present.length === 1
      ? t("Um bicho só: chance 1, surpresa 0, e a entropia é 0 bit. Não há o que perguntar.",
        "A single animal: chance 1, surprise 0, and the entropy is 0 bits. There is nothing to ask.")
      : `${t("Entropia", "Entropy")}: ${terms} ${Math.abs(entropy(p) - Number(entropy(p).toFixed(3))) < 1e-9 ? "=" : "≈"} ${inBits(entropy(p))}. ${ceiling}`);
  }
  update();
});

figure("kl", root => {
  const imagined = [1, 4, 2, 1], p = share(deck);
  hint(root, t("O baralho de verdade tem 4 gatos, 2 cachorros, 1 pato e 1 coelho. Monte o baralho que você imagina.",
    "The real deck has 4 cats, 2 dogs, 1 duck and 1 rabbit. Build the deck you imagine."));
  const bar = controls(root);
  const counts = animals.map((label, i) => slider(bar, {
    label, min: 0, max: 8, step: 1, value: imagined[i], show: cards, onInput: () => update()
  }));
  const guess = () => share(counts.map(count => count.value));
  const top = 28, rowHeight = 40, sumTop = top + 4 * rowHeight + 30;
  const redraw = canvas(root, t("Chances de verdade e imaginadas, e a cross-entropy dividida em entropia e KL",
    "Real and imagined chances, and the cross-entropy split into entropy and KL"), sumTop + 86, (svg, width) => {
    const q = guess(), left = 86, right = width - 14;
    const key = layer(svg, "key").selectAll("g").data([
      { tone: "main", label: t("de verdade, p", "real, p"), x: 0 },
      { tone: "accent", label: t("imaginado, q", "imagined, q"), x: Math.min(190, width / 2) }
    ]).join("g").attr("class", d => d.tone).attr("transform", d => `translate(${d.x},0)`);
    key.selectAll("rect").data([0]).join("rect").attr("class", "box").attr("x", 1).attr("y", 3).attr("width", 16).attr("height", 12);
    key.selectAll("text").data(d => [d.label]).join("text").attr("x", 24).attr("y", 14).text(d => d);
    const scale = d3.scaleLinear().domain([0, 1]).range([left, right]);
    const groups = layer(svg, "rows").selectAll("g.row").data(animals.map((name, i) => ({ name, bars: [[p[i], "main"], [q[i], "accent"]] })))
      .join("g").attr("class", "row").attr("transform", (_, i) => `translate(0,${top + i * rowHeight})`);
    groups.selectAll("text").data(d => [d.name]).join("text").attr("class", "strong").attr("x", 0).attr("y", 24).text(d => d);
    groups.selectAll("g.bar").data(d => d.bars).join("g").attr("class", d => `bar ${d[1]}`)
      .selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("x", left).attr("y", (_, i, nodes) =>
        d3.select(nodes[i].parentNode).classed("accent") ? 21 : 5).attr("height", 13).attr("width", d => Math.max(0, scale(d[0]) - left));
    // Cross-entropy as one bar: the entropy of the real deck, then what the wrong table adds.
    const own = entropy(p), mixed = d3.sum(q) ? cross(p, q) : own, bits = d3.scaleLinear().domain([0, 3.5]).range([1, right]);
    const empty = !d3.sum(q), extra = mixed === null ? 3.5 - own : mixed - own;
    const sum = layer(svg, "sum");
    const sign = Math.abs(extra - Number(extra.toFixed(3))) < 1e-9 ? "=" : "≈";
    sum.selectAll("text").data([0]).join("text").attr("class", "strong").attr("x", 0).attr("y", sumTop)
      .text(empty ? `H(p) = ${format(own, 3)}` : mixed === null ? `H(p) + KL(p‖q) = ${format(own, 3)} + ∞`
        : `H(p) + KL(p‖q) ${sign} ${format(own, 3)} + ${format(extra, 3)} ${sign} ${format(mixed, 3)}`);
    sum.selectAll("g").data([[0, own, "main"], [own, own + extra, "accent"]]).join("g").attr("class", d => d[2])
      .selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("y", sumTop + 10).attr("height", 24)
      .attr("x", d => bits(d[0])).attr("width", d => Math.max(0, bits(d[1]) - bits(d[0])));
    bitAxis(svg, bits, sumTop + 38, right, t("perguntas por carta (bits)", "questions per card (bits)"));
  });
  const result = reading(root);
  function update() {
    redraw();
    const q = guess();
    if (!d3.sum(q)) {
      result.text(t("Baralho imaginado vazio: ponha ao menos uma carta.", "Empty imagined deck: add at least one card."));
      return;
    }
    const own = entropy(p), mixed = cross(p, q), back = cross(q, p) - entropy(q);
    const swapped = t(` Com os papéis trocados, a KL é ${format(back, 3)}.`, ` With the roles swapped, the KL is ${format(back, 3)}.`);
    if (mixed === null) {
      const missing = animals.filter((_, i) => q[i] === 0).map(name => name.toLowerCase());
      const list = missing.length > 1 ? `${missing.slice(0, -1).join(", ")} ${t("nem", "or")} ${missing.at(-1)}` : missing[0];
      result.text(t(`O baralho imaginado não tem ${list}, e o de verdade tem: a KL é infinita.`,
        `The imagined deck has no ${list}, and the real one does: the KL is infinite.`) + swapped);
    } else if (mixed - own < 1e-9) {
      result.text(t(`As duas tabelas são iguais: a KL é 0, e a média é a própria entropia, ${inBits(own)}.`,
        `The two tables are the same: the KL is 0, and the average is the entropy itself, ${inBits(own)}.`));
    } else {
      result.text(t(
        `Com a tabela imaginada, a média é ${inBits(mixed)} por carta: ${format(own, 3)} de entropia mais ${format(mixed - own, 3)} de KL.`,
        `With the imagined table, the average is ${inBits(mixed)} per card: ${format(own, 3)} of entropy plus ${format(mixed - own, 3)} of KL.`) + swapped);
    }
  }
  update();
});
