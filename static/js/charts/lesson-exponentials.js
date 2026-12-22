import {
  canvas, choices, clip, controls, curve, figure, format, halo, hint, layer, money, plane, reading, segment, slider, t
} from "./lesson-kit.js";

const plotHeight = width => Math.min(380, Math.max(300, width * 0.6));
const sigmoid = x => 1 / (1 + Math.exp(-x));
const adding = day => 100 * day, doubling = day => 2 ** (day - 1);
const safes = [
  { name: t("A (soma)", "A (adds)"), tone: "main", value: adding },
  { name: t("B (dobra)", "B (doubles)"), tone: "accent", value: doubling }
];

// One dot per day for each safe, joined by a line, with the name at the end.
function drawSafes(svg, axes, days, y) {
  safes.forEach((safe, i) => {
    const group = layer(svg, `safe-${i}`).attr("class", safe.tone), points = d3.range(1, days + 1);
    group.selectAll("path").data([points]).join("path").attr("class", "curve")
      .attr("d", d3.line(day => axes.x(day), day => y(safe.value(day))));
    group.selectAll("circle").data(points).join("circle").attr("class", "dot").attr("r", 4)
      .attr("cx", day => axes.x(day)).attr("cy", day => y(safe.value(day)));
  });
  const ends = safes.map(safe => y(safe.value(days)));
  if (Math.abs(ends[0] - ends[1]) < 18) {
    const middle = d3.mean(ends), sign = ends[0] < ends[1] ? -1 : 1;
    ends[0] = Math.min(axes.bottom - 4, middle + 11 * sign);
    ends[1] = ends[0] - 22 * sign;
  }
  safes.forEach((safe, i) => {
    halo(layer(svg, `name-${i}`).attr("class", safe.tone).selectAll("text").data([safe.name]).join("text").attr("class", "strong")
      .attr("text-anchor", "end").attr("x", axes.x(days) - 10).attr("y", ends[i] - 8).text(d => d));
  });
}
const wholeDays = count => d3.range(1, count + 1).filter(day => count <= 10 || day % 2 === 0);

figure("cofres", root => {
  hint(root, t("Mude o prazo. O eixo vertical se ajusta ao maior dos dois valores.",
    "Change the number of days. The vertical axis adapts to the larger of the two amounts."));
  const days = slider(controls(root), { label: t("Dias", "Days"), min: 5, max: 20, step: 1, value: 8, show: v => format(v), onInput: () => update() });
  const redraw = canvas(root, t("Dinheiro nos dois cofres a cada dia", "Money in both safes on each day"), plotHeight, (svg, width, height) => {
    const count = days.value, top = Math.max(adding(count), doubling(count));
    const axes = plane(svg, width, height, {
      x: [1, count], y: [0, top * 1.08], xLabel: t("dia", "day"), yLabel: t("dinheiro em R$", "money in $"),
      xTicks: wholeDays(count), left: 80
    });
    drawSafes(svg, axes, count, axes.y);
  });
  const result = reading(root);
  function update() {
    redraw();
    const day = days.value;
    result.text(t(`Dia ${day}: A tem ${money(adding(day))} e B tem ${money(doubling(day))}.`,
      `Day ${day}: A has ${money(adding(day))} and B has ${money(doubling(day))}.`));
  }
  update();
});

figure("juros", root => {
  const splits = [1, 2, 4, 12, 52, 365, 8760];
  const names = t(["1 vez", "2 vezes", "4 vezes", "12 vezes (todo mês)", "52 vezes (toda semana)", "365 vezes (todo dia)", "8.760 vezes (toda hora)"],
    ["once", "2 times", "4 times", "12 times (monthly)", "52 times (weekly)", "365 times (daily)", "8,760 times (hourly)"]);
  const amount = n => (1 + 1 / n) ** n;
  hint(root, t("Divida o rendimento do ano em mais parcelas.", "Split the year's interest into more payments."));
  const pick = slider(controls(root), { label: t("O rendimento entra", "Interest is paid"), min: 0, max: splits.length - 1, step: 1, value: 0, show: i => names[i], onInput: () => update() });
  const redraw = canvas(root, t("Valor depois de um ano para cada número de parcelas", "Amount after one year for each number of payments"), 280, (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [0.5, splits.length + 0.5], y: [0, 3], xLabel: t("parcelas no ano", "payments per year"), yLabel: t("valor depois de um ano", "amount after one year"),
      xTicks: d3.range(1, splits.length + 1), xFormat: i => format(splits[i - 1]), yTicks: [0, 1, 2, 3], left: 32
    });
    const band = Math.min(44, (axes.right - axes.left) / splits.length * 0.62);
    layer(svg, "bars").selectAll("g").data(splits).join("g").attr("class", (_, i) => i === pick.value ? "accent" : "main")
      .style("opacity", (_, i) => i <= pick.value ? 1 : 0)
      .selectAll("rect").data((n, i) => [[n, i]]).join("rect").attr("class", "box").attr("width", band)
      .attr("x", ([, i]) => axes.x(i + 1) - band / 2).attr("y", ([n]) => axes.y(amount(n))).attr("height", ([n]) => axes.bottom - axes.y(amount(n)));
    const limit = layer(svg, "limit").attr("class", "accent");
    segment(limit, [[axes.left, axes.y(Math.E), axes.right, axes.y(Math.E)]]).attr("class", "guide");
    halo(limit.selectAll("text").data([`e ≈ ${format(Math.E, 3)}`]).join("text").attr("class", "strong").attr("x", axes.left + 8).attr("y", axes.y(Math.E) - 8).text(d => d));
  });
  const result = reading(root);
  function update() {
    redraw();
    const n = splits[pick.value];
    result.text(`(1 + 1/${format(n)})^${format(n)} ${n < 4 ? "=" : "≈"} ${format(amount(n), 4)}`);
  }
  update();
});

figure("escala", root => {
  const scales = [{ label: t("Escala comum", "Linear scale") }, { label: t("Escala logarítmica", "Logarithmic scale"), log: true }];
  let current = scales[0];
  hint(root, t("São os mesmos 20 dias nas duas escalas. Compare as marcas do eixo vertical.",
    "Both scales show the same 20 days. Compare the ticks on the vertical axis."));
  choices(controls(root), t("Escala", "Scale"), scales, next => { current = next; update(); });
  const days = 20, power = value => format(10 ** value);
  const redraw = canvas(root, t("Os dois cofres na escala escolhida", "Both safes on the chosen scale"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [1, days], y: current.log ? [0, 6] : [0, 600000], xLabel: t("dia", "day"), yLabel: t("dinheiro em R$", "money in $"),
      xTicks: wholeDays(days), yTicks: current.log ? d3.range(7) : d3.range(0, 600001, 100000),
      yFormat: current.log ? power : v => format(v), left: 80
    });
    drawSafes(svg, axes, days, current.log ? value => axes.y(Math.log10(value)) : axes.y);
  });
  const result = reading(root);
  function update() {
    redraw();
    result.text(current.log
      ? t("Cada marca do eixo vale 10 vezes a anterior. Dobrar todo dia vira uma reta.", "Each tick on the axis is 10 times the previous one. Doubling every day becomes a line.")
      : t("Cada marca do eixo soma 100.000. O cofre A, que chega a R$ 2.000, some no fundo.", "Each tick on the axis adds 100,000. Safe A, which reaches $2,000, disappears at the bottom."));
  }
  update();
});

figure("surpresa", root => {
  hint(root, t("Mude a probabilidade que o modelo deu à resposta certa.", "Change the probability the model gave to the correct answer."));
  const p = slider(controls(root), { label: t("Probabilidade p", "Probability p"), min: 0.01, max: 1, step: 0.01, value: 0.5, show: v => format(v), onInput: () => update() });
  const redraw = canvas(root, t("Loss para cada probabilidade", "Loss for each probability"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [0, 1], y: [0, 5], xLabel: t("probabilidade da resposta certa", "probability of the correct answer"), yLabel: "loss",
      xTicks: d3.range(0, 1.01, 0.1), yTicks: d3.range(6), left: 32
    });
    const inside = clip(svg, axes, "recorte-surpresa");
    curve(layer(svg, "curve").attr("class", "main").attr("clip-path", inside), axes, x => -Math.log(x), [0.004, 1]);
    const marks = layer(svg, "marks").attr("class", "accent"), px = axes.x(p.value), py = axes.y(-Math.log(p.value));
    segment(marks, [[px, axes.bottom, px, py]]).attr("class", "guide");
    marks.selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 7).attr("cx", px).attr("cy", py);
  });
  const result = reading(root);
  function update() {
    redraw();
    result.text(`−ln(${format(p.value)}) ${p.value === 1 ? "=" : "≈"} ${format(-Math.log(p.value), 3)}`);
  }
  update();
});

figure("sigmoid", root => {
  hint(root, t("Primeiro mexa nas horas. Depois mude w e b e veja a curva se deslocar.",
    "Start with the hours. Then change w and b and watch the curve shift."));
  const bar = controls(root), options = { show: v => format(v), onInput: () => update() };
  const hours = slider(bar, { ...options, label: t("Horas x", "Hours x"), min: 0, max: 10, step: 0.5, value: 6 });
  const w = slider(bar, { ...options, label: "w", min: -2, max: 3, step: 0.25, value: 1 });
  const b = slider(bar, { ...options, label: "b", min: -8, max: 4, step: 0.5, value: -4 });
  const redraw = canvas(root, t("Probabilidade de passar conforme as horas de estudo", "Probability of passing by hours of study"), plotHeight, (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [0, 10], y: [0, 1], xLabel: t("horas de estudo", "hours of study"), yLabel: t("probabilidade de passar", "probability of passing"),
      xTicks: d3.range(11), yTicks: [0, 0.25, 0.5, 0.75, 1], left: 44
    });
    curve(layer(svg, "curve").attr("class", "main"), axes, x => sigmoid(w.value * x + b.value));
    const px = axes.x(hours.value), py = axes.y(sigmoid(w.value * hours.value + b.value));
    const marks = layer(svg, "marks").attr("class", "accent");
    marks.selectAll("path").data([`M${px},${axes.bottom}V${py}H${axes.left}`]).join("path").attr("class", "guide").attr("d", d => d);
    marks.selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 7).attr("cx", px).attr("cy", py);
  });
  const result = reading(root);
  function update() {
    redraw();
    const score = w.value * hours.value + b.value, value = sigmoid(score);
    result.text(`wx + b = ${format(score, 3)}. σ(${format(score, 3)}) ${score === 0 ? "=" : "≈"} ${format(value, 3)}.`);
  }
  update();
});
