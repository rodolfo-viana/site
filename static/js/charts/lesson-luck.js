// Interactive figures for the lesson on significance tests: the 32 sign patterns of five paired differences,
// the labels shuffled with and without pairing, and twenty tests of models that do not differ.
import { button, canvas, choices, clip, controls, equals, figure, format, halo, hint, layer, plane, reading, segment, t } from "./lesson-kit.js";

// Accuracies in tenths of a point, so every sum is an exact integer. New minus old: 8, 3, 6, 1 and 7 tenths.
const news = [841, 853, 850, 862, 844], olds = [833, 850, 844, 861, 837];
const gaps = news.map((value, i) => value - olds[i]);
const observed = d3.sum(gaps);
const signed = (value, digits = 1) => (value < 0 ? "−" : "+") + format(Math.abs(value), digits, digits);
const percent = (part, whole, digits = 1) => format(100 * part / whole, digits);

// Small seeded generator (mulberry32), so the first paint is the same for everyone.
function generator(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

figure("sinais", root => {
  // Every way of putting a sign on the five differences, from the smallest sum to the largest.
  const patterns = d3.range(32).map(code => {
    const signs = gaps.map((_, i) => (code >> i) & 1 ? -1 : 1);
    return { signs, sum: d3.sum(signs, (sign, i) => sign * gaps[i]) };
  }).sort((a, b) => a.sum - b.sum);
  const sides = [{ label: t("Unilateral", "One-sided"), both: false }, { label: t("Bilateral", "Two-sided"), both: true }];
  let chosen = gaps.map(() => 1), side = sides[0];
  const total = () => d3.sum(chosen, (sign, i) => sign * gaps[i]);
  const extreme = pattern => side.both ? Math.abs(pattern.sum) >= Math.abs(total()) : pattern.sum >= total();
  hint(root, t(
    "Cada coluna é um dos 32 jeitos de pôr sinais nas cinco diferenças. Quadrado cheio é sinal de mais, quadrado claro é sinal de menos. Troque os sinais e veja onde o padrão cai.",
    "Each column is one of the 32 ways of putting signs on the five differences. A solid square is a plus sign, a pale square is a minus sign. Flip the signs and see where the pattern lands."));
  choices(controls(root), t("Lados que contam como extremos", "Sides that count as extreme"), sides, option => { side = option; update(); });
  const flips = controls(root);
  const toggles = gaps.map((_, i) => button(flips, "", () => { chosen[i] = -chosen[i]; update(); }));
  button(flips, t("Voltar ao que aconteceu", "Back to what happened"), () => { chosen = gaps.map(() => 1); update(); });
  // Rows of the sign matrix are at least as tall as their labels, also on a phone.
  const upper = 230, cell = width => Math.max(13, Math.min(18, (width - 66) / 32));
  const redraw = canvas(root, t("Média das diferenças em cada um dos 32 padrões de sinais", "Mean of the differences in each of the 32 sign patterns"),
    width => upper - 34 + 5 * cell(width) + 26, (svg, width) => {
      const axes = plane(svg, width, upper, {
        x: [0, 32], y: [-0.6, 0.6], yLabel: t("média das diferenças (pontos)", "mean of the differences (points)"), xTicks: [],
        yTicks: [-0.5, -0.25, 0, 0.25, 0.5], yFormat: v => format(v, 2), left: 52
      });
      const wide = axes.x(1) - axes.x(0), size = cell(width), base = axes.y(0), now = total();
      const groups = [{ tone: "main", data: patterns.filter(pattern => !extreme(pattern)) }, { tone: "accent", data: patterns.filter(extreme) }];
      layer(svg, "bars").selectAll("g").data(groups).join("g").attr("class", d => d.tone).selectAll("rect").data(d => d.data).join("rect")
        .attr("fill", "currentColor").attr("x", d => axes.x(patterns.indexOf(d)) + 1).attr("width", wide - 2)
        .attr("y", d => Math.min(base, axes.y(d.sum / 50))).attr("height", d => Math.abs(axes.y(d.sum / 50) - base));
      // The sign matrix under the bars: one row per seed, one column per pattern.
      const matrix = layer(svg, "matrix").attr("class", "main").attr("transform", `translate(0,${axes.bottom + 10})`);
      const cells = patterns.flatMap((pattern, column) => pattern.signs.map((sign, row) => ({ sign, column, row })));
      matrix.selectAll("rect").data(cells).join("rect").attr("x", d => axes.x(d.column) + 1).attr("y", d => d.row * size + 1).attr("width", wide - 2)
        .attr("height", size - 2).attr("rx", 1.5).attr("class", d => d.sign > 0 ? null : "box").attr("fill", d => d.sign > 0 ? "currentColor" : null)
        .style("stroke-width", d => d.sign > 0 ? null : 1);
      const notes = [...gaps.map((_, row) => ({ text: `seed ${row + 1}`, x: axes.left - 8, y: row * size + size / 2 + 4, anchor: "end" })),
        { text: t("os 32 padrões, da menor média para a maior", "the 32 patterns, from the smallest mean to the largest"), x: axes.right, y: 5 * size + 17, anchor: "end" }];
      matrix.selectAll("text").data(notes).join("text").attr("class", "muted").attr("font-size", "12px").attr("x", d => d.x).attr("y", d => d.y)
        .attr("text-anchor", d => d.anchor).text(d => d.text);
      // A frame around the column of the chosen pattern.
      const column = patterns.findIndex(pattern => pattern.signs.every((sign, i) => sign === chosen[i]));
      const frame = layer(svg, "chosen");
      frame.selectAll("rect").data([column]).join("rect").attr("fill", "none").style("stroke", "var(--text-color)").style("stroke-width", 1.5)
        .attr("x", axes.x(column) - 1).attr("width", wide + 2).attr("y", axes.top).attr("height", axes.bottom + 10 + 5 * size - axes.top + 2);
      const right = column >= 16;
      halo(frame.selectAll("text").data([0]).join("text").attr("class", "strong").attr("text-anchor", right ? "end" : "start")
        .attr("x", right ? axes.x(column) - 7 : axes.x(column + 1) + 7).attr("y", axes.top + 13)
        .text(now === observed ? t("o que aconteceu", "what happened") : t("padrão escolhido", "chosen pattern")));
    });
  const result = reading(root);
  function update() {
    toggles.forEach((toggle, i) => toggle.text(`seed ${i + 1}: ${signed(chosen[i] * gaps[i] / 10)}`));
    redraw();
    const now = total(), count = patterns.filter(extreme).length, share = count / 32, mean = format(Math.abs(now) / 50, 2, 2);
    const signs = chosen.map(sign => sign > 0 ? "+" : "−").join(" "), value = `${equals(share, 4)} ${format(share, 4)}`;
    const what = now === observed ? t(" (o que aconteceu)", " (what happened)") : "";
    const tally = side.both
      ? t(`Padrões com média a ${mean} ou mais do zero, para qualquer lado: ${count} de 32, e o valor-p bilateral é ${count}/32 ${value}.`,
        `Patterns with a mean ${mean} or more away from zero, on either side: ${count} of 32, and the two-sided p-value is ${count}/32 ${value}.`)
      : t(`Padrões com média de ${signed(now / 50, 2)} ou mais: ${count} de 32, e o valor-p unilateral é ${count}/32 ${value}.`,
        `Patterns with a mean of ${signed(now / 50, 2)} or more: ${count} of 32, and the one-sided p-value is ${count}/32 ${value}.`);
    result.text(t(`Padrão ${signs}${what}: média das diferenças ${signed(now / 50, 2)}. `, `Pattern ${signs}${what}: mean of the differences ${signed(now / 50, 2)}. `) + tally);
  }
  update();
});

figure("permutacao", root => {
  const runs = news.flatMap((value, i) => [{ seed: i + 1, value }, { seed: i + 1, value: olds[i] }]);
  const all = d3.sum(runs, run => run.value);
  const modes = [
    {
      label: t("Sem par: embaralhar os 10", "Unpaired: shuffle all 10"), paired: false, exact: 118, ways: 252,
      name: t("as 252 divisões possíveis", "the 252 possible splits")
    },
    {
      label: t("Com par: trocar dentro do seed", "Paired: swap within a seed"), paired: true, exact: 2, ways: 32,
      name: t("os 32 padrões de troca", "the 32 swap patterns")
    }
  ];
  let mode = modes[0], random, labels, tally, rounds, far, last;
  function restart() {
    random = generator(mode.paired ? 280 : 31);
    labels = runs.map((_, i) => i % 2 === 0);
    tally = new Map();
    rounds = 0;
    far = 0;
    last = observed;
  }
  // `labels[i]` says whether run i is called "new" in this shuffle.
  function shuffle(times) {
    for (let r = 0; r < times; r += 1) {
      if (mode.paired) {
        for (let i = 0; i < 5; i += 1) {
          const swap = random() < 0.5;
          labels[2 * i] = !swap;
          labels[2 * i + 1] = swap;
        }
      } else {
        labels = runs.map((_, i) => i < 5);
        for (let i = 9; i > 0; i -= 1) {
          const j = Math.floor(random() * (i + 1));
          [labels[i], labels[j]] = [labels[j], labels[i]];
        }
      }
      last = d3.sum(runs, (run, i) => labels[i] ? run.value : -run.value);
      tally.set(last, (tally.get(last) || 0) + 1);
      rounds += 1;
      if (Math.abs(last) >= observed) far += 1;
    }
  }
  hint(root, t(
    "Cada linha é um seed, com as duas rodadas dele. Círculo cheio: rodada chamada de \"novo\". Círculo vazado: chamada de \"antigo\". Os triângulos marcam a média de cada grupo, e as linhas tracejadas, a diferença que aconteceu e o espelho dela.",
    "Each row is a seed, with its two runs. Solid circle: run called \"new\". Hollow circle: run called \"old\". The triangles mark the mean of each group, and the dashed lines mark the difference that happened and its mirror image."));
  choices(controls(root), t("Jeito de embaralhar", "Way of shuffling"), modes, option => { mode = option; restart(); update(); });
  const actions = controls(root);
  button(actions, t("Embaralhar 1 vez", "Shuffle once"), () => { shuffle(1); update(); });
  button(actions, t("Embaralhar 1.000 vezes", "Shuffle 1,000 times"), () => { shuffle(1000); update(); });
  button(actions, t("Recomeçar", "Start over"), () => { restart(); update(); });
  const upper = 190, lower = width => Math.min(300, Math.max(220, width * 0.42));
  const redraw = canvas(root, t("As dez rodadas com os rótulos embaralhados e o histograma das diferenças", "The ten runs with shuffled labels and the histogram of the differences"),
    width => upper + lower(width), (svg, width, tall) => {
      const rows = layer(svg, "rows");
      const top = plane(rows, width, upper, {
        x: [83, 86.5], y: [5.6, 0.4], xLabel: t("acurácia (%)", "accuracy (%)"), yLabel: "seed", xTicks: d3.range(83, 86.6, 0.5),
        yTicks: [1, 2, 3, 4, 5], xFormat: v => format(v, 1), yFormat: v => format(v, 0), left: 40
      });
      const place = run => top.x(run.value / 10);
      segment(layer(rows, "pairs"), d3.range(5).map(i => [place(runs[2 * i]), top.y(i + 1), place(runs[2 * i + 1]), top.y(i + 1)])).attr("class", "zero-line");
      const marks = runs.map((run, i) => ({ ...run, fresh: labels[i] })).sort((a, b) => a.fresh - b.fresh);
      layer(rows, "runs").selectAll("circle").data(marks).join("circle").attr("class", d => d.fresh ? "main" : "accent").attr("r", width < 520 ? 5 : 6.5)
        .attr("cx", place).attr("cy", d => top.y(d.seed)).style("fill", d => d.fresh ? "currentColor" : "var(--bg-color)").style("stroke", "currentColor")
        .style("stroke-width", d => d.fresh ? 0 : 2.5);
      const means = [{ fresh: false, value: (all - last) / 100 }, { fresh: true, value: (all + last) / 100 }];
      layer(rows, "means").selectAll("path").data(means).join("path").attr("class", d => d.fresh ? "main" : "accent").attr("d", "M0,0L7,-12L-7,-12z")
        .attr("transform", d => `translate(${top.x(d.value)},${top.top + 3})`).style("fill", d => d.fresh ? "currentColor" : "var(--bg-color)")
        .style("stroke", "currentColor").style("stroke-width", 2);
      const plot = layer(svg, "plot").attr("transform", `translate(0,${upper})`);
      const highest = d3.max(tally.values()) || 0;
      const axes = plane(plot, width, tall - upper, {
        x: [-1.7, 1.7], y: [0, Math.max(8, highest * 1.25)], xLabel: t("diferença das médias (novo − antigo)", "difference of the means (new − old)"),
        yLabel: t("número de embaralhamentos", "number of shuffles"), xTicks: d3.range(-1.5, 1.51, 0.5), xFormat: v => format(v, 1),
        yFormat: v => format(v, 0), left: 40
      });
      const inside = clip(plot, axes, "recorte-permutacao"), wide = Math.max(1.5, axes.x(0.04) - axes.x(0) - 1);
      const groups = [{ tone: "main", far: false }, { tone: "accent", far: true }]
        .map(group => ({ ...group, data: [...tally].filter(([sum]) => (Math.abs(sum) >= observed) === group.far) }));
      layer(plot, "bars").attr("clip-path", inside).selectAll("g").data(groups).join("g").attr("class", d => d.tone).selectAll("rect").data(d => d.data).join("rect")
        .attr("fill", "currentColor").attr("x", d => axes.x(d[0] / 50) - wide / 2).attr("width", wide).attr("y", d => axes.y(d[1]))
        .attr("height", d => axes.bottom - axes.y(d[1]));
      const limits = layer(plot, "limits").attr("class", "accent");
      segment(limits, [-observed, observed].map(sum => [axes.x(sum / 50), axes.top, axes.x(sum / 50), axes.bottom])).attr("class", "guide accent");
      halo(limits.selectAll("text").data([-observed, observed]).join("text").attr("class", "strong").attr("text-anchor", sum => sum < 0 ? "end" : "start")
        .attr("x", sum => axes.x(sum / 50) + (sum < 0 ? -6 : 6)).attr("y", axes.top + 13).text(sum => signed(sum / 50)));
      layer(plot, "last").attr("class", "accent").selectAll("circle").data(rounds ? [last / 50] : []).join("circle").attr("class", "dot").attr("r", 6)
        .attr("cx", axes.x).attr("cy", axes.bottom);
    });
  const result = reading(root);
  function update() {
    redraw();
    const fresh = format((all + last) / 100, 2, 1), old = format((all - last) / 100, 2, 1), gap = signed(last / 50, 2);
    if (!rounds) {
      result.text(t(
        `Rótulos verdadeiros: a média do novo é ${fresh} e a do antigo é ${old}. Diferença: ${gap}. Embaralhe para ver que diferenças aparecem quando os rótulos não querem dizer nada.`,
        `True labels: the mean of the new one is ${fresh} and the mean of the old one is ${old}. Difference: ${gap}. Shuffle to see what differences show up when the labels mean nothing.`));
      return;
    }
    const exact = t(`A contagem exata, com ${mode.name}: ${mode.exact}, ou ${percent(mode.exact, mode.ways, 2)}%.`,
      `The exact count, over ${mode.name}: ${mode.exact}, or ${percent(mode.exact, mode.ways, 2)}%.`);
    const count = format(rounds, 0), many = rounds > 1;
    result.text(t(
      `${count} ${many ? "embaralhamentos; no último" : "embaralhamento"}: média do novo ${fresh}, do antigo ${old}, diferença ${gap}. Diferenças a 0,5 ou mais do zero até agora: ${format(far, 0)} de ${count}, ou ${percent(far, rounds)}%. ${exact}`,
      `${count} ${many ? "shuffles; in the last one" : "shuffle"}: mean of the new one ${fresh}, of the old one ${old}, difference ${gap}. Differences 0.5 or more away from zero so far: ${format(far, 0)} of ${count}, or ${percent(far, rounds)}%. ${exact}`));
  }
  restart();
  update();
});

figure("alarmes-falsos", root => {
  const tests = 20;
  const levels = [
    { label: t("Limiar 0,05", "Threshold 0.05"), cut: 0.05, sum: t("1 − 0,95²⁰", "1 − 0.95²⁰"), shown: t("0,05", "0.05") },
    { label: t("Bonferroni: 0,0025", "Bonferroni: 0.0025"), cut: 0.0025, sum: t("1 − 0,9975²⁰", "1 − 0.9975²⁰"), shown: t("0,0025", "0.0025") }
  ];
  levels.forEach(level => { level.long = 1 - (1 - level.cut) ** tests; });
  let level = levels[0], random, values, rounds, alarms, passed;
  // Both thresholds are counted in every round, so changing the threshold keeps the same draws.
  function run(times) {
    for (let r = 0; r < times; r += 1) {
      values = d3.range(tests).map(() => random());
      rounds += 1;
      levels.forEach((item, i) => {
        const count = values.filter(value => value < item.cut).length;
        passed[i] += count;
        if (count) alarms[i] += 1;
      });
    }
  }
  function restart() {
    random = generator(2068);
    rounds = 0;
    alarms = [0, 0];
    passed = [0, 0];
    run(1);
  }
  // Truncated, never rounded, so a value just under the threshold is not shown as the threshold.
  function show(value) {
    const digits = value >= 0.1 ? 2 : value >= 0.01 ? 3 : 4;
    return format(Math.floor(value * 10 ** digits) / 10 ** digits, digits, digits);
  }
  hint(root, t(
    "Vinte comparações entre modelos idênticos. Cada casa traz o valor-p de uma delas. Em destaque, as que ficaram abaixo do limiar: todas são alarmes falsos.",
    "Twenty comparisons between identical models. Each cell holds the p-value of one of them. Highlighted, the ones that fell below the threshold: all of them are false alarms."));
  choices(controls(root), t("Limiar", "Threshold"), levels, option => { level = option; update(); });
  const actions = controls(root);
  button(actions, t("Outros 20 testes", "Another 20 tests"), () => { run(1); update(); });
  button(actions, t("Rodar 1.000 rodadas", "Run 1,000 rounds"), () => { run(1000); update(); });
  button(actions, t("Recomeçar", "Start over"), () => { restart(); update(); });
  const tall = 40, columns = width => width < 520 ? 5 : 10;
  const redraw = canvas(root, t("Os valores-p de vinte testes e a fração de rodadas com alarme falso", "The p-values of twenty tests and the share of rounds with a false alarm"),
    width => tests / columns(width) * tall + 84, (svg, width) => {
      const across = columns(width), wide = width / across, down = tests / across * tall, index = levels.indexOf(level);
      const cells = layer(svg, "cells").selectAll("g").data(values).join("g").attr("class", value => value < level.cut ? "accent" : "main")
        .attr("transform", (_, i) => `translate(${(i % across) * wide},${Math.floor(i / across) * tall})`);
      cells.selectAll("rect").data(value => [value]).join("rect").attr("x", 2).attr("y", 2).attr("width", wide - 4).attr("height", tall - 4).attr("rx", 3)
        .attr("class", value => value < level.cut ? null : "box").attr("fill", value => value < level.cut ? "currentColor" : null)
        .style("stroke-width", 1);
      cells.selectAll("text").data(value => [value]).join("text").attr("text-anchor", "middle").attr("x", wide / 2).attr("y", tall / 2 + 5)
        .attr("class", value => value < level.cut ? "strong" : null).style("fill", value => value < level.cut ? "var(--bg-color)" : null).text(show);
      // Share of the rounds with at least one false alarm, and the share the formula predicts.
      const share = alarms[index] / rounds, base = down + 34, mark = width * level.long;
      const bar = layer(svg, "share");
      bar.selectAll("rect").data([1, share]).join("rect").attr("x", 0).attr("y", base).attr("height", 16).attr("width", d => Math.max(0, width * d))
        .attr("class", (_, i) => i ? "accent" : "main box").attr("fill", (_, i) => i ? "currentColor" : null);
      segment(bar, [[mark, base - 5, mark, base + 21]]).style("stroke", "var(--text-color)").style("stroke-width", 2);
      const anchor = mark < 90 ? "start" : mark > width - 90 ? "end" : "middle";
      const notes = [
        { text: width < 360 ? t("rodadas com algum alarme falso", "rounds with a false alarm") : t("rodadas com pelo menos um alarme falso", "rounds with at least one false alarm"), x: 0, y: base - 10, anchor: "start", tone: "muted" },
        { text: t(`a conta: ${percent(level.long, 1)}%`, `the formula: ${percent(level.long, 1)}%`), x: mark, y: base + 37, anchor, tone: "strong" }
      ];
      bar.selectAll("text").data(notes).join("text").attr("class", d => d.tone).attr("x", d => d.x).attr("y", d => d.y).attr("text-anchor", d => d.anchor)
        .text(d => d.text);
    });
  const result = reading(root);
  function update() {
    redraw();
    const index = levels.indexOf(level), now = values.filter(value => value < level.cut).length, count = format(rounds, 0);
    const first = now === 1
      ? t(`1 dos 20 testes deu p abaixo de ${level.shown}`, `1 of the 20 tests gave p below ${level.shown}`)
      : t(`${now} dos 20 testes deram p abaixo de ${level.shown}`, `${now} of the 20 tests gave p below ${level.shown}`);
    const share = rounds > 1 ? t(`, ou ${percent(alarms[index], rounds)}%`, `, or ${percent(alarms[index], rounds)}%`) : "";
    result.text(t(
      `Rodada ${count}: ${first}, e não havia diferença em nenhum. Rodadas com pelo menos um alarme falso: ${format(alarms[index], 0)} de ${count}${share}. A conta ${level.sum} dá ${percent(level.long, 1)}%. Alarmes falsos por rodada, em média: ${format(passed[index] / rounds, 2)}.`,
      `Round ${count}: ${first}, and there was no difference in any of them. Rounds with at least one false alarm: ${format(alarms[index], 0)} of ${count}${share}. The formula ${level.sum} gives ${percent(level.long, 1)}%. False alarms per round, on average: ${format(passed[index] / rounds, 2)}.`));
  }
  restart();
  update();
});
