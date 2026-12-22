import {
  button, canvas, choices, controls, figure, format, halo, hint, layer, money, reading, segment, slider, t
} from "./lesson-kit.js";

const receipt = [
  { name: t("Arroz", "Rice"), price: 6, count: 2 },
  { name: t("Leite", "Milk"), price: 5, count: 4 },
  { name: t("Café", "Coffee"), price: 18, count: 1 },
  { name: t("Banana", "Bananas"), price: 4, count: 3 }
];

figure("somatorio", root => {
  const cost = item => item.price * item.count, totals = d3.cumsum(receipt, cost), whole = d3.sum(receipt, cost);
  let step = 0;
  hint(root, t("Aperte o botão para passar cada item no caixa.", "Press the button to scan each item."));
  const bar = controls(root);
  button(bar, t("Próximo item", "Next item"), () => { step = Math.min(receipt.length, step + 1); update(); });
  button(bar, t("Recomeçar", "Start over"), () => { step = 0; update(); });
  const redraw = canvas(root, t("Total acumulado item por item", "Running total item by item"), 250, (svg, width) => {
    const left = 74, right = width - 12, x = d3.scaleLinear().domain([0, whole]).range([left, right]);
    const rows = layer(svg, "rows").selectAll("g").data(receipt).join("g").attr("class", (_, i) => i === step - 1 ? "accent" : "main")
      .style("opacity", (_, i) => i < step ? 1 : 0.35);
    rows.selectAll("text.name").data(d => [d]).join("text").attr("class", "name strong").attr("x", 0).text(d => d.name);
    rows.each(function (_, i) { d3.select(this).attr("transform", `translate(0,${26 + i * 42})`); });
    rows.selectAll("rect").data((d, i) => i < step ? [[d, i]] : []).join("rect").attr("class", "box").attr("y", -19).attr("height", 28)
      .attr("x", ([d, i]) => x(totals[i] - cost(d))).attr("width", ([d]) => x(cost(d)) - left);
    halo(rows.selectAll("text.sum").data((d, i) => i < step ? [[d, i]] : []).join("text").attr("class", "sum").attr("text-anchor", "middle")
      .attr("x", ([d, i]) => Math.max(left + 24, x(totals[i] - cost(d) / 2))).text(([d]) => `${d.price} · ${d.count}`));
    const total = layer(svg, "total").attr("class", "main"), value = step ? totals[step - 1] : 0;
    segment(total, [[0, 184, right, 184]]).attr("class", "guide");
    total.selectAll("text.name").data([0]).join("text").attr("class", "name strong").attr("x", 0).attr("y", 220).text("Total");
    total.selectAll("rect").data([value]).join("rect").attr("class", "box").attr("x", left).attr("y", 200).attr("height", 30)
      .attr("width", x(value) - left);
    halo(total.selectAll("text.sum").data([value]).join("text").attr("class", "sum strong").attr("y", 220)
      .attr("text-anchor", x(value) > width - 80 ? "end" : "start").attr("x", x(value) + (x(value) > width - 80 ? -8 : 8)).text(money));
  });
  const result = reading(root);
  function update() {
    redraw();
    if (step === 0) {
      result.text(t("total = 0. Nenhum item passou ainda.", "total = 0. No item has been scanned yet."));
      return;
    }
    const item = receipt[step - 1], before = step > 1 ? totals[step - 2] : 0;
    result.text(`i = ${step}: ${before} + ${item.price} · ${item.count} = ${totals[step - 1]}.` + (step === receipt.length ? t(" Fim da soma.", " The sum is done.") : ""));
  }
  update();
});

figure("media", root => {
  const others = [2, 3, 3, 4];
  hint(root, t("Quatro pessoas ganham 2, 3, 3 e 4 mil reais. Mude a renda da quinta.",
    "Four people earn 2, 3, 3 and 4 thousand dollars. Change the income of the fifth."));
  const fifth = slider(controls(root), {
    label: t("Quinta pessoa", "Fifth person"), min: 0, max: 28, step: 1, value: 3, show: v => t(`${v} mil`, `${v} thousand`), onInput: () => update()
  });
  const redraw = canvas(root, t("Rendas em uma linha e o ponto de equilíbrio", "Incomes on a line and the balance point"), 190, (svg, width) => {
    const x = d3.scaleLinear().domain([0, 28]).range([16, width - 16]), base = 112;
    layer(svg, "axis").attr("class", "chart-axis").attr("transform", `translate(0,${base})`)
      .call(d3.axisBottom(x).ticks(Math.min(14, Math.floor(width / 45))).tickSizeOuter(0).tickPadding(6).tickFormat(v => format(v)));
    const seen = new Map();
    const people = [...others.map(value => ({ value })), { value: fifth.value, moved: true }].map(person => {
      const level = seen.get(person.value) || 0;
      seen.set(person.value, level + 1);
      return { ...person, level };
    });
    layer(svg, "people").selectAll("g").data(people).join("g").attr("class", d => d.moved ? "accent" : "main")
      .selectAll("circle").data(d => [d]).join("circle").attr("class", "dot").attr("r", 8)
      .attr("cx", d => x(d.value)).attr("cy", d => base - 12 - d.level * 19);
    const mean = d3.mean(people, d => d.value), px = x(mean), pivot = layer(svg, "pivot").attr("class", "main");
    pivot.selectAll("path").data([0]).join("path").attr("class", "box").attr("d", `M${px},${base + 28}l11,18h-22z`);
    const edge = px < 60 ? "start" : px > width - 60 ? "end" : "middle";
    halo(pivot.selectAll("text").data([mean]).join("text").attr("class", "strong").attr("text-anchor", edge).attr("x", px).attr("y", base + 66)
      .text(v => `${t("média", "mean")} ${format(v)}`));
  });
  const result = reading(root);
  function update() {
    redraw();
    const all = [...others, fifth.value], mean = d3.mean(all), below = all.filter(v => v < mean).length;
    result.text(`(2 + 3 + 3 + 4 + ${fifth.value}) / 5 = ${format(mean)}. ` +
      t(`Abaixo da média: ${below} de 5.`, `Below the mean: ${below} of 5.`));
  }
  update();
});

figure("tabela", root => {
  const scores = [[8, 6], [5, 9], [10, 7]], people = ["Ana", "Bruno", "Carla"];
  const exams = [t("Prova 1", "Exam 1"), t("Prova 2", "Exam 2")];
  const picks = [
    ...people.map((label, i) => ({ label, inside: row => row === i, formula: `Σⱼ x${"₁₂₃"[i]}ⱼ` })),
    ...exams.map((label, j) => ({ label, inside: (_, column) => column === j, formula: `Σᵢ xᵢ${"₁₂"[j]}` })),
    { label: t("Tudo", "Everything"), inside: () => true, formula: "Σᵢ Σⱼ xᵢⱼ" }
  ];
  let current = picks[0];
  hint(root, t("Escolha o que somar. Um índice fica parado e o outro anda.", "Choose what to add. One index stays put and the other one moves."));
  choices(controls(root), t("Parte da tabela", "Part of the table"), picks, next => { current = next; update(); });
  const cells = scores.flatMap((row, i) => row.map((value, j) => ({ value, i, j })));
  const redraw = canvas(root, t("Tabela de notas com as células somadas em destaque", "Score table with the added cells highlighted"), 190, (svg, width) => {
    const inner = Math.min(width, 420), start = (width - inner) / 2, side = 70, cell = (inner - side) / 2;
    const heads = layer(svg, "heads").attr("class", "main");
    heads.selectAll("text.exam").data(exams).join("text").attr("class", "exam strong").attr("text-anchor", "middle")
      .attr("x", (_, j) => start + side + (j + 0.5) * cell).attr("y", 20).text(d => d);
    heads.selectAll("text.person").data(people).join("text").attr("class", "person strong")
      .attr("x", start).attr("y", (_, i) => 62 + i * 50).text(d => d);
    const groups = layer(svg, "cells").selectAll("g").data(cells).join("g")
      .attr("class", d => current.inside(d.i, d.j) ? "accent" : "main").style("opacity", d => current.inside(d.i, d.j) ? 1 : 0.35)
      .attr("transform", d => `translate(${start + side + d.j * cell + 4},${34 + d.i * 50})`);
    groups.selectAll("rect").data(d => [d]).join("rect").attr("class", "box").attr("width", cell - 8).attr("height", 42);
    groups.selectAll("text").data(d => [d]).join("text").attr("class", "strong").attr("text-anchor", "middle")
      .attr("x", cell / 2 - 4).attr("y", 27).text(d => d.value);
  });
  const result = reading(root);
  function update() {
    redraw();
    const chosen = cells.filter(d => current.inside(d.i, d.j)).map(d => d.value);
    result.text(`${current.formula} = ${chosen.join(" + ")} = ${d3.sum(chosen)}`);
  }
  update();
});
