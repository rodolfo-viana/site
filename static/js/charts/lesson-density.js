// Interactive figures for the lesson on probability as area (densities and the integral).
import {
  canvas, choices, clip, controls, curve, equals, figure, format, halo, hint, layer, plane, reading, segment,
  slider, t, draggable
} from "./lesson-kit.js";

// Small seeded generator (mulberry32), so the first paint is the same for everyone.
function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let z = state;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

const whole = value => format(value, 0);
// "is" when the rounded text shows the exact value, "is about" otherwise.
const is = (value, digits) => equals(value, digits) === "=" ? t("é", "is") : t("é cerca de", "is about");

// Filled region between the horizontal axis and f, from one x to another.
function areaUnder(parent, axes, f, from, to) {
  const count = Math.max(2, Math.round(Math.abs(axes.x(to) - axes.x(from)) / 2));
  const points = d3.range(count + 1).map(i => from + (to - from) * i / count);
  return parent.selectAll("path").data([points]).join("path").attr("class", "box")
    .attr("d", d3.area().x(x => axes.x(x)).y0(axes.y(0)).y1(x => axes.y(f(x))));
}

figure("densidade", root => {
  const height = 0.1, snap = value => Math.max(0, Math.min(10, Math.round(value * 2) / 2));
  const ends = [{ x: 4 }, { x: 6 }];
  const minutes = value => `${format(value, 1)} ${value === 1 ? t("minuto", "minute") : t("minutos", "minutes")}`;
  hint(root, t("Arraste as duas pontas do trecho, ou use as setas do teclado.",
    "Drag the two ends of the stretch, or use the arrow keys."));
  const redraw = canvas(root, t("Densidade da espera pelo ônibus, com um trecho marcado", "Density of the wait for the bus, with a stretch marked"),
    width => Math.min(320, Math.max(250, width * 0.45)), (svg, width, tall) => {
      const axes = plane(svg, width, tall, {
        x: [-1, 11], y: [0, 0.16], xLabel: t("espera (min)", "wait (min)"), yLabel: t("densidade (por minuto)", "density (per minute)"),
        xTicks: d3.range(0, 11, 2), yTicks: [0, 0.05, 0.1, 0.15], left: 40
      });
      const a = Math.min(ends[0].x, ends[1].x), b = Math.max(ends[0].x, ends[1].x), top = axes.y(height);
      layer(svg, "area").attr("class", "accent").selectAll("rect").data([0]).join("rect").attr("class", "box")
        .attr("x", axes.x(a)).attr("y", top).attr("width", axes.x(b) - axes.x(a)).attr("height", axes.y(0) - top);
      const outline = [[-1, 0], [0, 0], [0, height], [10, height], [10, 0], [11, 0]];
      layer(svg, "density").attr("class", "main").selectAll("path").data([outline]).join("path").attr("class", "curve")
        .attr("d", d3.line(d => axes.x(d[0]), d => axes.y(d[1])));
      const middle = Math.max(axes.left + 62, Math.min(axes.right - 62, axes.x((a + b) / 2)));
      halo(layer(svg, "label").selectAll("text").data([0]).join("text").attr("class", "strong").attr("text-anchor", "middle")
        .attr("x", middle).attr("y", top - 12)
        .text(`${format(b - a, 1)} × ${format(height)} = ${format((b - a) * height, 2)}`));

      const handles = layer(svg, "handles").attr("class", "accent").selectAll("g").data(ends).join(enter => {
        const group = enter.append("g").attr("class", "handle").attr("tabindex", 0).attr("role", "slider");
        group.append("circle").attr("class", "hit").attr("r", 22);
        group.append("circle").attr("class", "dot").attr("r", 9);
        return group;
      });
      handles.attr("transform", d => `translate(${axes.x(d.x)},${axes.y(0)})`)
        .attr("aria-label", (_, i) => i === 0 ? t("Uma ponta do trecho", "One end of the stretch") : t("Outra ponta do trecho", "Other end of the stretch"))
        .attr("aria-valuemin", 0).attr("aria-valuemax", 10).attr("aria-valuenow", d => d.x).attr("aria-valuetext", d => minutes(d.x));
      draggable(svg, handles, d => ({ x: axes.x(d.x), y: axes.y(0) }),
        (x, _, d) => { d.x = snap(axes.x.invert(x)); update(); });
      handles.on("keydown", (event, d) => {
        const by = { ArrowLeft: -0.5, ArrowRight: 0.5, ArrowDown: -0.5, ArrowUp: 0.5 }[event.key];
        if (!by) return;
        event.preventDefault();
        d.x = snap(d.x + by);
        update();
      });
    });
  const result = reading(root);
  function update() {
    redraw();
    const a = Math.min(ends[0].x, ends[1].x), b = Math.max(ends[0].x, ends[1].x), area = (b - a) * height;
    result.text(a === b
      ? t(`Exatamente ${minutes(a)}: largura 0 × altura ${format(height)} = área 0. Um instante exato tem chance zero.`,
        `Exactly ${minutes(a)}: width 0 × height ${format(height)} = area 0. An exact instant has zero chance.`)
      : t(`Entre ${format(a, 1)} e ${minutes(b)}: largura ${format(b - a, 1)} × altura ${format(height)} = área ${format(area)}. Chance de ${whole(area * 100)}%.`,
        `Between ${format(a, 1)} and ${minutes(b)}: width ${format(b - a, 1)} × height ${format(height)} = area ${format(area)}. A ${whole(area * 100)}% chance.`));
  }
  update();
});

figure("histograma", root => {
  // Delivery times drawn once from the density p(x) = 2x, through the square root of a uniform number.
  const random = seeded(1), orders = Float64Array.from({ length: 100000 }, () => Math.sqrt(random()));
  const sizes = [{ label: whole(1000), count: 1000 }, { label: whole(100000), count: 100000 }];
  const bins = [5, 10, 20, 50];
  let size = sizes[0];
  hint(root, t("Escolha quantos pedidos entram na conta e em quantas faixas a hora é cortada.",
    "Choose how many orders are counted and how many bins the hour is cut into."));
  const bar = controls(root);
  choices(bar, t("Pedidos", "Orders"), sizes, next => { size = next; update(); });
  const input = slider(bar, {
    label: t("Faixas", "Bins"), min: 0, max: bins.length - 1, step: 1, value: 0, show: i => whole(bins[i]), onInput: () => update()
  });
  const count = () => {
    const n = bins[input.value], counts = new Array(n).fill(0);
    for (let i = 0; i < size.count; i++) counts[Math.min(n - 1, Math.floor(orders[i] * n))]++;
    return counts;
  };
  const redraw = canvas(root, t("Histograma dos tempos de entrega e a reta da densidade", "Histogram of the delivery times and the line of the density"),
    width => Math.min(360, Math.max(280, width * 0.55)), (svg, width, tall) => {
      const axes = plane(svg, width, tall, {
        x: [0, 1], y: [0, 2.6], xLabel: t("tempo até a entrega (h)", "time until delivery (h)"), yLabel: t("altura = fração ÷ largura", "height = fraction ÷ width"),
        xTicks: d3.range(0, 1.01, 0.2), yTicks: d3.range(0, 2.6, 0.5), left: 36
      });
      const counts = count(), n = counts.length;
      layer(svg, "bars").attr("class", "main").selectAll("rect").data(counts).join("rect").attr("class", "box")
        .style("stroke-width", n > 20 && width < 500 ? 0.75 : null)
        .attr("x", (_, i) => axes.x(i / n)).attr("width", (axes.right - axes.left) / n)
        .attr("y", d => axes.y(d / size.count * n)).attr("height", d => axes.y(0) - axes.y(d / size.count * n));
      curve(layer(svg, "line").attr("class", "accent"), axes, x => 2 * x);
      halo(layer(svg, "label").attr("class", "accent").selectAll("text").data([0]).join("text").attr("class", "strong")
        .attr("text-anchor", "end").attr("x", axes.x(0.5) - 10).attr("y", axes.y(1.45)).style("fill", "currentColor").text("p(x) = 2x"));
    });
  const result = reading(root);
  function update() {
    redraw();
    const counts = count(), n = counts.length, last = counts[n - 1], fraction = last / size.count, tall = fraction * n;
    result.text(t(
      `${whole(size.count)} pedidos em ${n} faixas de ${format(1 / n)} hora. A última faixa tem ${whole(last)} pedidos: fração ${format(fraction, 5)}, altura ${format(fraction, 5)} ÷ ${format(1 / n)} ${equals(tall, 3)} ${format(tall, 3)}.`,
      `${whole(size.count)} orders in ${n} bins of ${format(1 / n)} hour. The last bin has ${whole(last)} orders: fraction ${format(fraction, 5)}, height ${format(fraction, 5)} ÷ ${format(1 / n)} ${equals(tall, 3)} ${format(tall, 3)}.`));
  }
  update();
});

figure("fatias", root => {
  const p = x => 2 * x;
  hint(root, t("Aumente o número de fatias e veja a soma das áreas chegar perto da área debaixo da reta.",
    "Raise the number of slices and watch the sum of the areas close in on the area under the line."));
  const bar = controls(root);
  const slices = slider(bar, { label: t("Fatias", "Slices"), min: 1, max: 100, step: 1, value: 4, show: whole, onInput: () => update() });
  const until = slider(bar, { label: t("Até x", "Up to x"), min: 0.1, max: 1, step: 0.1, value: 1, show: v => format(v, 1), onInput: () => update() });
  const redraw = canvas(root, t("Retângulos finos cobrindo a área debaixo da reta p(x) = 2x", "Thin rectangles covering the area under the line p(x) = 2x"),
    width => Math.min(380, Math.max(290, width * 0.58)), (svg, width, tall) => {
      const axes = plane(svg, width, tall, {
        x: [0, 1], y: [0, 2.2], xLabel: "x", yLabel: "p(x)", xTicks: d3.range(0, 1.01, 0.2), yTicks: d3.range(0, 2.1, 0.5), left: 36
      });
      const n = slices.value, x = until.value, step = x / n, wide = axes.x(step) - axes.x(0);
      layer(svg, "slices").attr("class", "main").selectAll("rect").data(d3.range(1, n + 1)).join("rect").attr("class", "box")
        .style("stroke-width", wide < 8 ? 0.75 : null)
        .attr("x", i => axes.x((i - 1) * step)).attr("width", wide)
        .attr("y", i => axes.y(p(i * step))).attr("height", i => axes.y(0) - axes.y(p(i * step)));
      curve(layer(svg, "line").attr("class", "accent"), axes, p);
      halo(layer(svg, "label").attr("class", "accent").selectAll("text").data([0]).join("text").attr("class", "strong")
        .attr("text-anchor", "end").attr("x", axes.x(0.45) - 10).attr("y", axes.y(1.3)).style("fill", "currentColor").text("p(x) = 2x"));
    });
  const result = reading(root);
  function update() {
    redraw();
    const n = slices.value, x = Math.round(until.value * 10) / 10, total = x * x * (1 + 1 / n), exact = x * x;
    const noun = n === 1 ? t("fatia", "slice") : t("fatias", "slices");
    result.text(t(
      `${whole(n)} ${noun} de largura ${format(x / n, 4)}, de 0 até ${format(x, 1)}: a soma das áreas ${is(total, 4)} ${format(total, 4)}. A área exata é ${format(x, 1)}² = ${format(exact)}, e a sobra ${is(total - exact, 4)} ${format(total - exact, 4)}.`,
      `${whole(n)} ${noun} of width ${format(x / n, 4)}, from 0 to ${format(x, 1)}: the sum of the areas ${is(total, 4)} ${format(total, 4)}. The exact area is ${format(x, 1)}² = ${format(exact)}, and the excess ${is(total - exact, 4)} ${format(total - exact, 4)}.`));
  }
  update();
});

figure("acumulada", root => {
  const cases = [
    {
      label: t("Entrega", "Delivery"), p: x => 2 * x, F: x => x * x, x: [0, 1], step: 0.05, start: 0.5, top: 2.2, yTicks: [0, 1, 2],
      xTicks: d3.range(0, 1.01, 0.2), axis: t("tempo até a entrega (h)", "time until delivery (h)"), unit: "h", digits: 2
    },
    {
      label: t("Ônibus", "Bus"), p: () => 0.1, F: x => x / 10, x: [0, 10], step: 0.5, start: 4, top: 0.16, yTicks: [0, 0.05, 0.1, 0.15],
      xTicks: d3.range(0, 11, 2), axis: t("espera (min)", "wait (min)"), unit: "min", digits: 1
    },
    {
      label: t("Mensagem", "Message"), p: x => Math.exp(-x), F: x => 1 - Math.exp(-x), x: [0, 6], step: 0.25, start: 1, top: 1.1, yTicks: [0, 0.5, 1],
      xTicks: d3.range(0, 7), axis: t("espera (min)", "wait (min)"), unit: "min", digits: 2
    }
  ];
  let current = cases[0];
  const options = item => ({ label: "x", min: item.x[0], max: item.x[1], step: item.step, value: item.start, show: v => `${format(v, item.digits)} ${item.unit}` });
  hint(root, t("Mova x. A área pintada em cima é a altura do ponto embaixo.",
    "Move x. The shaded area above is the height of the point below."));
  choices(controls(root), t("Densidade", "Density"), cases, next => { current = next; input.configure(options(next)); update(); });
  const input = slider(controls(root), { ...options(current), onInput: () => update() });
  const upper = canvas(root, t("Densidade com a área até x pintada", "Density with the area up to x shaded"), 220, (svg, width, tall) => {
    const axes = plane(svg, width, tall, { x: current.x, y: [0, current.top], xLabel: current.axis, yLabel: t("densidade p(x)", "density p(x)"), xTicks: current.xTicks, yTicks: current.yTicks, left: 40 });
    const x = input.value;
    areaUnder(layer(svg, "area").attr("class", "main"), axes, current.p, current.x[0], x).style("stroke", "none")
      .style("fill", "color-mix(in srgb, currentColor 22%, var(--bg-color))");
    curve(layer(svg, "curve").attr("class", "main"), axes, current.p);
    segment(layer(svg, "mark").attr("class", "accent"), [[axes.x(x), axes.y(0), axes.x(x), axes.y(current.p(x))]]).attr("class", "guide");
  });
  const lower = canvas(root, t("Função acumulada, com o ponto em x", "Cumulative function, with the point at x"), 220, (svg, width, tall) => {
    const axes = plane(svg, width, tall, { x: current.x, y: [0, 1.1], xLabel: current.axis, yLabel: t("acumulada F(x)", "cumulative F(x)"), xTicks: current.xTicks, yTicks: [0, 0.25, 0.5, 0.75, 1], left: 40 });
    const inside = clip(svg, axes, "recorte-acumulada"), x = input.value, y = current.F(x), slope = current.p(x);
    const reach = (current.x[1] - current.x[0]) * 0.18;
    curve(layer(svg, "curve").attr("class", "main"), axes, current.F);
    const marks = layer(svg, "marks").attr("class", "accent");
    segment(marks, [[axes.x(x), axes.y(0), axes.x(x), axes.y(y)], [axes.left, axes.y(y), axes.x(x), axes.y(y)]]).attr("class", "guide");
    segment(layer(svg, "tangent").attr("class", "accent").attr("clip-path", inside),
      [[axes.x(x - reach), axes.y(y - slope * reach), axes.x(x + reach), axes.y(y + slope * reach)]]).attr("class", "segment");
    layer(svg, "point").attr("class", "accent").selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 7)
      .attr("cx", axes.x(x)).attr("cy", axes.y(y));
  });
  const result = reading(root);
  function update() {
    upper();
    lower();
    const x = input.value, y = current.F(x), slope = current.p(x), at = `${format(x, current.digits)} ${current.unit}`;
    result.text(t(
      `${current.label}: a área até ${at} ${is(y, 3)} ${format(y, 3)}, e essa é a altura da acumulada. A densidade ali ${is(slope, 3)} ${format(slope, 3)}, e essa é a inclinação da acumulada.`,
      `${current.label}: the area up to ${at} ${is(y, 3)} ${format(y, 3)}, and that is the height of the cumulative function. The density there ${is(slope, 3)} ${format(slope, 3)}, and that is the slope of the cumulative function.`));
  }
  update();
});
