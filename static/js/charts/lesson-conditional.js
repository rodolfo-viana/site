// Interactive figures for the lesson on conditional probability: a thousand people and a
// test, the joint table drawn as areas, and the probability of a sentence word by word.
import { canvas, choices, controls, equals, figure, format, halo, hint, layer, plane, reading, slider, t } from "./lesson-kit.js";

const raised = "⁰¹²³⁴⁵⁶⁷⁸⁹", power = n => String(n).split("").map(digit => raised[digit]).join("");
// Very small probabilities are shown as a power of ten instead of a row of zeros.
function small(value) {
  if (value === 0 || value >= 1e-5) return format(value, 5);
  const exponent = Math.floor(Math.log10(value) + 1e-9);
  return `${format(value / 10 ** exponent, 1)} · 10⁻${power(-exponent)}`;
}

figure("pessoas", root => {
  const total = 1000, percent = value => `${format(value, 1)}%`;
  let onlyPositives = false;
  hint(root, t("Cada quadrado é uma pessoa. Cheio: exame positivo. Vazio: negativo. Na cor de destaque: doentes.",
    "Each square is a person. Filled: positive test. Empty: negative. In the highlight color: ill."));
  const bar = controls(root);
  const prevalence = slider(bar, { label: t("Doentes", "Ill"), min: 0, max: 50, step: 0.5, value: 1, show: percent, onInput: () => update() });
  const detection = slider(bar, { label: t("Detecta", "Detects"), min: 0, max: 100, step: 1, value: 90, show: percent, onInput: () => update() });
  const alarm = slider(bar, { label: t("Alarme falso", "False alarm"), min: 0, max: 50, step: 1, value: 9, show: percent, onInput: () => update() });
  choices(controls(root), t("Quem aparece", "Who is shown"),
    [{ label: t("Todos", "Everyone"), only: false }, { label: t("Só os positivos", "Positives only"), only: true }],
    option => { onlyPositives = option.only; update(); });
  // Whole people: each count is rounded.
  function counts() {
    const ill = Math.round(total * prevalence.value / 100);
    return { ill, hits: Math.round(ill * detection.value / 100), alarms: Math.round((total - ill) * alarm.value / 100) };
  }
  const columns = width => width >= 560 ? 50 : 40;
  const side = width => Math.max(6, Math.min(15, Math.floor((width - 2) / columns(width))));
  const redraw = canvas(root, t("Grade com 1.000 pessoas, separadas por saúde e por resultado do exame",
    "Grid of 1,000 people, split by health and by test result"), width => total / columns(width) * side(width) + 6, (svg, width) => {
    const { ill, hits, alarms } = counts(), perRow = columns(width), s = side(width), left = (width - perRow * s) / 2;
    // Order: ill with a positive, ill with a negative, healthy with a positive, healthy with a negative.
    const people = d3.range(total).map(i => ({ ill: i < ill, positive: i < hits || (i >= ill && i < ill + alarms) }));
    layer(svg, "people").selectAll("rect").data(people).join("rect")
      .attr("x", (_, i) => left + (i % perRow) * s + 1).attr("y", (_, i) => 3 + Math.floor(i / perRow) * s + 1)
      .attr("width", s - 2).attr("height", s - 2)
      .attr("class", d => d.ill ? "accent" : d.positive ? "main" : null)
      .attr("fill", d => d.positive ? "currentColor" : "none").attr("stroke", "currentColor")
      .attr("stroke-opacity", d => d.ill || d.positive ? 1 : 0.3)
      .attr("opacity", d => onlyPositives && !d.positive ? 0.12 : 1);
  });
  const result = reading(root);
  function update() {
    redraw();
    const { ill, hits, alarms } = counts(), positives = hits + alarms;
    const start = `${t("Doentes", "Ill")}: ${format(ill, 0)} ${t("de", "out of")} ${format(total, 0)}. `;
    result.text(positives === 0
      ? start + t("Ninguém recebeu positivo, então não há grupo onde fazer a conta.", "Nobody tested positive, so there is no group to do the calculation in.")
      : start + `${t("Positivos", "Positives")}: ${hits} ${t("doentes", "ill")} + ${alarms} ${t("saudáveis", "healthy")} = ${positives}. ` +
        `${t("Doentes entre os positivos", "Ill among the positives")}: ${hits}/${positives} ${equals(hits / positives, 3)} ${format(hits / positives, 3)}.`);
  }
  update();
});

figure("tabela", root => {
  const detection = 0.9, alarm = 0.09;
  let given = "none";
  hint(root, t("O quadrado inteiro vale 1. Largura: doentes e saudáveis. Parte pintada: exame positivo (90% dos doentes, 9% dos saudáveis).",
    "The whole square is worth 1. Width: ill and healthy. Shaded part: positive test (90% of the ill, 9% of the healthy)."));
  const bar = controls(root);
  const prior = slider(bar, { label: t("P(doente)", "P(ill)"), min: 0.01, max: 0.99, step: 0.01, value: 0.01, show: value => format(value, 2), onInput: () => update() });
  choices(bar, t("Condição", "Condition"), [
    { label: t("Sem condição", "No condition"), given: "none" },
    { label: t("Dado positivo", "Given positive"), given: "positive" },
    { label: t("Dado doente", "Given ill"), given: "ill" }
  ], option => { given = option.given; update(); });
  const side = width => Math.max(150, Math.min(300, width - 136));
  const redraw = canvas(root, t("Quadrado de área 1 dividido pela saúde e pelo resultado do exame", "Square of area 1 split by health and by test result"),
    width => side(width) + 58, (svg, width) => {
      const s = side(width), left = (width - s) / 2, top = 28, p = prior.value, split = left + s * p;
      const cells = [
        { ill: true, positive: true, x: left, width: s * p, y: top + s * (1 - detection), height: s * detection, value: p * detection },
        { ill: true, positive: false, x: left, width: s * p, y: top, height: s * (1 - detection), value: p * (1 - detection) },
        { ill: false, positive: true, x: split, width: s * (1 - p), y: top + s * (1 - alarm), height: s * alarm, value: (1 - p) * alarm },
        { ill: false, positive: false, x: split, width: s * (1 - p), y: top, height: s * (1 - alarm), value: (1 - p) * (1 - alarm) }
      ];
      const kept = d => given === "none" || (given === "positive" ? d.positive : d.ill);
      const groups = layer(svg, "cells").selectAll("g").data(cells).join("g")
        .attr("class", d => d.ill ? "accent" : "main").attr("opacity", d => kept(d) ? 1 : 0.18);
      groups.selectAll("rect").data(d => [d]).join("rect").attr("x", d => d.x).attr("y", d => d.y)
        .attr("width", d => d.width).attr("height", d => d.height).attr("class", d => d.positive ? "box" : null)
        .attr("fill", "none").attr("stroke", "currentColor").attr("stroke-width", 1.5);
      // A value goes inside its rectangle when it fits, and beside the square when it does not.
      const fits = d => d.width >= 62 && d.height >= 18;
      halo(layer(svg, "values").selectAll("text").data(cells).join("text").attr("class", d => d.positive ? "strong" : "muted")
        .attr("opacity", d => kept(d) ? 1 : 0.3).attr("dy", "0.35em")
        .attr("text-anchor", d => fits(d) ? "middle" : d.ill ? "end" : "start")
        .attr("x", d => fits(d) ? d.x + d.width / 2 : d.ill ? left - 7 : left + s + 7)
        .attr("y", d => d.y + d.height / 2).text(d => format(d.value, 4)));
      const wide = p >= 0.5;
      layer(svg, "names").selectAll("text").data([
        { text: `${t("doentes", "ill")}: ${format(p, 2)}`, x: wide ? left + s * p / 2 : left, y: 16, anchor: wide ? "middle" : "start" },
        { text: `${t("saudáveis", "healthy")}: ${format(1 - p, 2)}`, x: wide ? left + s : split + s * (1 - p) / 2, y: top + s + 20, anchor: wide ? "end" : "middle" }
      ]).join("text").attr("x", d => d.x).attr("y", d => d.y).attr("text-anchor", d => d.anchor).text(d => d.text);
    });
  const result = reading(root);
  function update() {
    redraw();
    const p = prior.value, hit = p * detection, false_ = (1 - p) * alarm, positive = hit + false_;
    const ill = t("doente", "ill"), plus = t("positivo", "positive"), healthy = t("saudável", "healthy");
    result.text(given === "positive"
      ? `${t("Dado positivo, sobra a parte pintada", "Given positive, the shaded part is what remains")}: P(${ill} | ${plus}) = ` +
        `${format(hit, 4)} / ${format(positive, 4)} ${equals(hit / positive, 3)} ${format(hit / positive, 3)}.`
      : given === "ill"
        ? `${t("Dado doente, sobra a coluna dos doentes", "Given ill, the column of the ill is what remains")}: P(${plus} | ${ill}) = ` +
          `${format(hit, 4)} / ${format(p, 2)} = ${format(detection, 1)}.`
        : `P(${ill}, ${plus}) = ${format(p, 2)} · ${format(detection, 1)} = ${format(hit, 4)}. ` +
          `P(${healthy}, ${plus}) = ${format(1 - p, 2)} · ${format(alarm, 2)} = ${format(false_, 4)}. ` +
          `P(${plus}) = ${format(hit, 4)} + ${format(false_, 4)} = ${format(positive, 4)}.`);
  }
  update();
});

figure("frase", root => {
  // Invented conditional probabilities: each word given the words before it.
  const sentences = [
    { words: t("o gato bebe leite", "the cat drinks milk").split(" "), chances: [0.1, 0.01, 0.05, 0.4] },
    { words: t("leite bebe o gato", "milk drinks the cat").split(" "), chances: [0.001, 0.002, 0.2, 0.01] }
  ];
  let sentence = sentences[0];
  hint(root, t("Cada barra é a probabilidade de uma palavra, dadas as anteriores. O produto das barras é a probabilidade da frase.",
    "Each bar is the probability of one word, given the ones before it. The product of the bars is the probability of the sentence."));
  const bar = controls(root);
  choices(bar, t("Frase", "Sentence"), sentences.map(option => ({ label: `"${option.words.join(" ")}"`, option })),
    choice => { sentence = choice.option; update(); });
  const read = slider(bar, { label: t("Palavras lidas", "Words read"), min: 1, max: 4, step: 1, value: 4, show: value => format(value, 0), onInput: () => update() });
  const redraw = canvas(root, t("Probabilidade condicional de cada palavra da frase", "Conditional probability of each word of the sentence"), 260,
    (svg, width, height) => {
      const axes = plane(svg, width, height, {
        x: [0.4, 4.6], y: [0, 0.5], xTicks: [1, 2, 3, 4], xLabel: "", yLabel: t("P(palavra | anteriores)", "P(word | previous ones)"),
        xFormat: position => sentence.words[position - 1]
      });
      const half = Math.min(34, (axes.x(2) - axes.x(1)) * 0.32), rows = sentence.chances.map((chance, i) => ({ chance, position: i + 1 }));
      const groups = layer(svg, "bars").selectAll("g").data(rows).join("g").attr("class", "main")
        .attr("opacity", d => d.position <= read.value ? 1 : 0.25);
      groups.selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("x", d => axes.x(d.position) - half)
        .attr("width", 2 * half).attr("y", d => axes.y(d.chance)).attr("height", d => axes.bottom - axes.y(d.chance));
      halo(groups.selectAll("text").data(d => [d]).join("text").attr("class", "strong").attr("text-anchor", "middle")
        .attr("x", d => axes.x(d.position)).attr("y", d => axes.y(d.chance) - 7).text(d => format(d.chance, 3)));
    });
  const result = reading(root);
  function update() {
    redraw();
    const count = read.value, chances = sentence.chances.slice(0, count), words = sentence.words.slice(0, count).join(" ");
    const product = chances.reduce((total, chance) => total * chance, 1), logs = d3.sum(chances, Math.log);
    result.text(`P(${words}) = ${chances.map(chance => format(chance, 3)).join(" · ")}${count > 1 ? ` = ${small(product)}` : ""}. ` +
      `${count > 1 ? t("Soma dos logaritmos", "Sum of the logarithms") : t("Logaritmo", "Logarithm")}: ${format(logs, 2)}. ` +
      `${t("Loss média por palavra", "Mean loss per word")}: ${format(-logs / count, 2, 2)}.`);
  }
  update();
});
