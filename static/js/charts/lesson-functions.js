import {
  arrowHead, button, canvas, choices, controls, duration, figure, format, halo, hint, layer, money, plane, reading,
  slider, t, wrap
} from "./lesson-kit.js";

const machines = [
  {
    label: t("Balança da padaria", "Bakery scale"), rule: "× 20", start: 0.35,
    input: { label: t("Pão na balança", "Bread on the scale"), min: 0, max: 1, step: 0.05, show: x => `${format(x)} kg` },
    apply: x => 20 * x, out: money, steps: x => `${format(x)} × 20 = ${format(20 * x)}`
  },
  {
    label: t("Celsius para Fahrenheit", "Celsius to Fahrenheit"), rule: t("× 1,8 e depois + 32", "× 1.8, then + 32"), start: 25,
    input: { label: t("Temperatura", "Temperature"), min: -10, max: 40, step: 1, show: x => `${format(x)} °C` },
    apply: x => 1.8 * x + 32, out: y => `${format(y)} °F`,
    steps: x => `${wrap(x)} × ${format(1.8)} = ${format(1.8 * x)}, ${t("e", "and")} ${format(1.8 * x)} + 32 = ${format(1.8 * x + 32)}`
  },
  {
    label: t("Número ao quadrado", "Number squared"), rule: t("vezes ele mesmo", "times itself"), start: -3,
    input: { label: t("Número", "Number"), min: -5, max: 5, step: 1, show: x => format(x) },
    apply: x => x * x, out: y => format(y), steps: x => `${wrap(x)} × ${wrap(x)} = ${format(x * x)}`
  }
];

// A box with a title and a value. Machines are solid, values are plain.
function block(parent, { x, y, width, title, value, tone }) {
  const height = 62;
  const group = parent.append("g").attr("class", tone).attr("transform", `translate(${x},${y})`);
  if (tone !== "plain") group.append("rect").attr("class", "box").attr("width", width).attr("height", height);
  group.append("text").attr("class", "muted").attr("x", width / 2).attr("y", 24).attr("text-anchor", "middle").text(title);
  group.append("text").attr("class", "strong").attr("x", width / 2).attr("y", 46).attr("text-anchor", "middle").text(value);
}

// Values and machines in a row; on narrow screens the chain runs top to bottom.
function drawChain(svg, width, items, arrowId) {
  arrowHead(svg, arrowId);
  const vertical = width < 118 * items.length;
  const group = layer(svg, "chain");
  group.selectAll("*").remove();
  const gap = 26, tall = 62;
  const size = vertical ? Math.min(width, 260) : (width - gap * (items.length - 1)) / items.length;
  items.forEach((item, i) => {
    const x = vertical ? (width - size) / 2 : i * (size + gap);
    const y = vertical ? i * (tall + gap) : 6;
    block(group, { x: x + 1, y: y + 1, width: size - 2, ...item });
    if (i === items.length - 1) return;
    const line = group.append("line").attr("class", "zero-line").attr("marker-end", `url(#${arrowId})`);
    if (vertical) {
      line.attr("x1", width / 2).attr("x2", width / 2).attr("y1", y + tall + 4).attr("y2", y + tall + gap - 3);
    } else {
      line.attr("x1", x + size + 3).attr("x2", x + size + gap - 3).attr("y1", y + tall / 2).attr("y2", y + tall / 2);
    }
  });
}
const chainHeight = count => width => width < 118 * count ? count * 62 + (count - 1) * 26 + 4 : 76;

figure("maquina", root => {
  hint(root, t("Escolha uma máquina e mude o que entra nela.", "Pick a machine and change what goes in."));
  let machine = machines[0];
  choices(controls(root), t("Máquina", "Machine"), machines, next => {
    machine = next;
    input.configure({ ...machine.input, value: machine.start });
    update();
  });
  const input = slider(controls(root), { ...machine.input, value: machine.start, onInput: () => update() });
  const redraw = canvas(root, t("Uma entrada, a máquina e a saída", "An input, the machine and the output"), chainHeight(3), (svg, width) => {
    const x = input.value;
    drawChain(svg, width, [
      { title: t("entra", "in"), value: machine.input.show(x), tone: "plain" },
      { title: t("a máquina faz", "the machine does"), value: machine.rule, tone: "main" },
      { title: t("sai", "out"), value: machine.out(machine.apply(x)), tone: "accent" }
    ], "seta-maquina");
  });
  const result = reading(root);
  function update() {
    redraw();
    result.text(`${t("Conta", "Working")}: ${machine.steps(input.value)}.`);
  }
  update();
});

figure("setas", root => {
  const people = ["Ana", "Bruno", "Carla"];
  const months = [t("março", "March"), t("julho", "July"), t("outubro", "October")];
  const cases = [
    {
      label: t("Pessoa → mês em que nasceu", "Person → birth month"), from: people, to: months,
      links: [[0, 0], [1, 1], [2, 0]],
      verdict: t("É função. Cada pessoa nasceu em um mês só. Ana e Carla nasceram em março, e isso não atrapalha: entradas diferentes podem dar a mesma saída.",
        "It is a function. Each person was born in a single month. Ana and Carla were both born in March, and that is fine: different inputs can give the same output.")
    },
    {
      label: t("Mês → pessoa que nasceu nele", "Month → person born in it"), from: months, to: people,
      links: [[0, 0], [0, 2], [1, 1]],
      verdict: t("Não é função. De março saem duas setas, para Ana e para Carla, e a máquina não saberia qual devolver. Outubro tem outro defeito: ninguém do grupo nasceu nele, e a entrada fica sem saída.",
        "It is not a function. Two arrows leave March, one to Ana and one to Carla, and the machine would not know which to return. October has a different problem: nobody in the group was born in it, so that input has no output.")
    },
    {
      label: t("Número → quadrado", "Number → square"), from: ["−2", "2", "3"], to: ["4", "9"], links: [[0, 0], [1, 0], [2, 1]],
      verdict: t("É função. O quadrado de −2 e o de 2 são o mesmo 4, mas cada número tem um único quadrado.",
        "It is a function. The squares of −2 and 2 are both 4, but each number has only one square.")
    },
    {
      label: t("Quadrado → número de origem", "Square → original number"), from: ["4", "9"], to: ["−3", "−2", "2", "3"],
      links: [[0, 1], [0, 2], [1, 0], [1, 3]],
      verdict: t("Não é função. Quem recebe o 4 não tem como saber se ele veio de 2 ou de −2.",
        "It is not a function. Given the 4, there is no way to tell whether it came from 2 or from −2.")
    }
  ];
  hint(root, t("Uma relação é função quando de cada item da esquerda sai exatamente uma seta.",
    "A relation is a function when exactly one arrow leaves each item on the left."));
  let current = cases[0];
  choices(controls(root), t("Relação", "Relation"), cases, next => { current = next; update(); });
  const redraw = canvas(root, t("Setas ligando entradas a saídas", "Arrows from inputs to outputs"), 216, (svg, width) => {
    arrowHead(svg, "seta-relacao");
    const inner = Math.min(width, 460), start = (width - inner) / 2;
    const place = (names, i) => 60 + (i + 0.5) * 144 / names.length;
    const count = d3.rollup(current.links, links => links.length, link => link[0]);
    const group = layer(svg, "relation");
    group.selectAll("*").remove();
    group.append("text").attr("class", "muted").attr("x", start + 44).attr("y", 22).attr("text-anchor", "middle").text(t("entra", "in"));
    group.append("text").attr("class", "muted").attr("x", start + inner - 44).attr("y", 22).attr("text-anchor", "middle").text(t("sai", "out"));
    for (const [i, j] of current.links) {
      const wrong = count.get(i) > 1;
      group.append("line").attr("class", wrong ? "guide accent" : "segment main").attr("marker-end", "url(#seta-relacao)")
        .attr("x1", start + 92).attr("x2", start + inner - 92)
        .attr("y1", place(current.from, i)).attr("y2", place(current.to, j));
    }
    for (const [names, x] of [[current.from, start + 44], [current.to, start + inner - 44]]) {
      names.forEach((name, i) => {
        const broken = names === current.from && count.get(i) !== 1;
        const item = group.append("g").attr("class", broken ? "accent" : "main").attr("transform", `translate(${x},${place(names, i)})`);
        item.append("rect").attr("class", "box").attr("x", -43).attr("y", -15).attr("width", 86).attr("height", 30);
        item.append("text").attr("text-anchor", "middle").attr("dy", "0.33em").text(name);
      });
    }
  });
  const result = reading(root);
  function update() {
    redraw();
    result.text(current.verdict);
  }
  update();
});

const clock = h => t(`${h}h`, `${h}:00`);
// Invented hourly readings for one day, midnight to midnight.
const temperatures = [18, 17.5, 17, 16.5, 16, 16, 16.5, 18, 20, 22, 24, 25.5, 27, 28, 28.5, 28, 27, 25.5, 24, 22.5, 21, 20, 19, 18.5, 18];

figure("temperatura", root => {
  hint(root, t("Escolha a hora. Suba até a curva e siga até o eixo da esquerda.",
    "Pick an hour. Go up to the curve, then across to the axis on the left."));
  const hour = slider(controls(root), {
    label: t("Hora", "Hour"), min: 0, max: 24, step: 1, value: 10, show: clock, onInput: () => update()
  });
  const redraw = canvas(root, t("Temperatura ao longo de um dia", "Temperature over one day"), 300, (svg, width, height) => {
    const axes = plane(svg, width, height, {
      x: [0, 24], y: [14, 30], xLabel: t("hora do dia (entrada)", "hour of the day (input)"), yLabel: t("temperatura em °C (saída)", "temperature in °C (output)"),
      xTicks: [0, 3, 6, 9, 12, 15, 18, 21, 24], yTicks: [14, 18, 22, 26, 30], xFormat: h => t(`${h}h`, h)
    });
    const h = hour.value, value = temperatures[h];
    const px = axes.x(h), py = axes.y(value);
    layer(svg, "curve").attr("class", "main").selectAll("path").data([temperatures]).join("path").attr("class", "curve")
      .attr("d", d3.line((_, i) => axes.x(i), d => axes.y(d)).curve(d3.curveMonotoneX));
    const guides = layer(svg, "guides").attr("class", "accent");
    guides.selectAll("path").data([`M${px},${axes.bottom}V${py}H${axes.left}`]).join("path").attr("class", "guide").attr("d", d => d);
    guides.selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 7).attr("cx", px).attr("cy", py);
    const onRight = px < width * 0.7;
    halo(guides.selectAll("text").data([`${format(value, 1)} °C`]).join("text").attr("class", "strong")
      .attr("x", px + (onRight ? 12 : -12)).attr("y", py - 12).attr("text-anchor", onRight ? "start" : "end").text(d => d));
  });
  const result = reading(root);
  function update() {
    redraw();
    const value = format(temperatures[hour.value], 1), time = clock(hour.value);
    result.text(`T(${hour.value}) = ${value}. ${t(`Às ${time} fazia ${value} °C.`, `At ${time} it was ${value} °C.`)}`);
  }
  update();
});

figure("encadeadas", root => {
  const discount = { name: t("desconto", "discount"), rule: `× ${format(0.9)}`, apply: x => 0.9 * x };
  const freight = { name: t("frete", "shipping"), rule: "+ 15", apply: x => x + 15 };
  let chain = [discount, freight];
  hint(root, t("Mude o preço e troque a ordem das duas máquinas.", "Change the price and swap the order of the two machines."));
  const bar = controls(root);
  const price = slider(bar, {
    label: t("Preço do produto", "Product price"), min: 0, max: 300, step: 10, value: 100, show: money, onInput: () => update()
  });
  button(bar, t("Trocar a ordem", "Swap the order"), () => { chain = [chain[1], chain[0]]; update(); });
  const redraw = canvas(root, t("Preço, primeira máquina, segunda máquina e valor final", "Price, first machine, second machine and final amount"), chainHeight(5), (svg, width) => {
    const x = price.value, middle = chain[0].apply(x);
    drawChain(svg, width, [
      { title: t("entra", "in"), value: money(x), tone: "plain" },
      { title: chain[0].name, value: chain[0].rule, tone: "main" },
      { title: t("no meio", "in between"), value: money(middle), tone: "plain" },
      { title: chain[1].name, value: chain[1].rule, tone: "main" },
      { title: t("sai", "out"), value: money(chain[1].apply(middle)), tone: "accent" }
    ], "seta-cadeia");
    layer(svg, "chain").style("opacity", 0.25).interrupt().transition().duration(duration(250)).style("opacity", 1);
  });
  const result = reading(root);
  function update() {
    redraw();
    const x = price.value;
    const discountFirst = money(freight.apply(discount.apply(x))), freightFirst = money(discount.apply(freight.apply(x)));
    result.text(t(`Desconto antes do frete: ${discountFirst}. Frete antes do desconto: ${freightFirst}.`,
      `Discount before shipping: ${discountFirst}. Shipping before discount: ${freightFirst}.`));
  }
  update();
});
