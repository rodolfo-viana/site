// Interactive figures for the lesson on the bell curve (the normal distribution).
import {
  canvas, choices, controls, curve, figure, format, halo, hint, layer, plane, reading, segment, slider, t,
  draggable
} from "./lesson-kit.js";

const whole = value => format(value, 0);
const bell = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
const normal = (x, mean, deviation) => bell((x - mean) / deviation) / deviation;

// Area under the standard bell between two points, by Simpson's rule.
function areaBetween(from, to) {
  const steps = 400, width = (to - from) / steps;
  let sum = bell(from) + bell(to);
  for (let i = 1; i < steps; i++) sum += bell(from + i * width) * (i % 2 ? 4 : 2);
  return sum * width / 3;
}

// Exact chances of every sum of a number of dice; index 0 is the smallest sum.
function sums(dice) {
  let chances = [1];
  for (let die = 0; die < dice; die++) {
    const next = new Array(chances.length + 5).fill(0);
    chances.forEach((chance, i) => { for (let face = 0; face < 6; face++) next[i + face] += chance / 6; });
    chances = next;
  }
  return chances;
}

// Filled region between the horizontal axis and f, from one x to another.
function areaUnder(parent, axes, f, from, to) {
  const count = Math.max(2, Math.round(Math.abs(axes.x(to) - axes.x(from)) / 2));
  const points = d3.range(count + 1).map(i => from + (to - from) * i / count);
  return parent.selectAll("path").data([points]).join("path").attr("class", "box")
    .attr("d", d3.area().x(x => axes.x(x)).y0(axes.y(0)).y1(x => axes.y(f(x))));
}

figure("dados-somados", root => {
  const modes = [{ label: t("sem", "off"), on: false }, { label: t("com", "on"), on: true }];
  let mode = modes[0];
  hint(root, t("Mude o número de dados. Depois ligue a curva do sino e compare com as barras.",
    "Change the number of dice. Then turn the bell curve on and compare it with the bars."));
  const bar = controls(root);
  const input = slider(bar, { label: t("Dados", "Dice"), min: 1, max: 10, step: 1, value: 10, show: whole, onInput: () => update() });
  choices(bar, t("Curva do sino", "Bell curve"), modes, next => { mode = next; update(); });
  const moments = dice => ({ mean: 3.5 * dice, deviation: Math.sqrt(dice * 35 / 12) });
  const redraw = canvas(root, t("Chance de cada soma dos dados", "Chance of each sum of the dice"),
    width => Math.min(360, Math.max(270, width * 0.5)), (svg, width, tall) => {
      const axes = plane(svg, width, tall, {
        x: [0, 61], y: [0, 0.19], xLabel: t("soma dos dados", "sum of the dice"), yLabel: t("chance", "chance"),
        xTicks: d3.range(0, 61, 10), yTicks: [0, 0.05, 0.1, 0.15], left: 40
      });
      const dice = input.value, chances = sums(dice), wide = axes.x(1) - axes.x(0), { mean, deviation } = moments(dice);
      layer(svg, "bars").attr("class", "main").selectAll("rect").data(chances).join("rect").attr("class", "box")
        .style("stroke-width", wide < 8 ? 0.75 : null)
        .attr("x", (_, i) => axes.x(dice + i - 0.5)).attr("width", wide)
        .attr("y", d => axes.y(d)).attr("height", d => axes.y(0) - axes.y(d));
      const line = layer(svg, "bell").attr("class", "accent").style("display", mode.on ? null : "none");
      curve(line, axes, x => normal(x, mean, deviation));
    });
  const result = reading(root);
  function update() {
    redraw();
    const dice = input.value, chances = sums(dice), top = Math.max(...chances), { mean, deviation } = moments(dice);
    const best = chances.map((chance, i) => [chance, dice + i]).filter(d => top - d[0] < 1e-12).map(d => d[1]);
    const noun = dice === 1 ? t("dado", "die") : t("dados", "dice");
    const likely = best.length > 2
      ? t(`Todas as somas têm chance ${format(top, 4)}.`, `Every sum has chance ${format(top, 4)}.`)
      : best.length === 2
        ? t(`As mais prováveis são ${best[0]} e ${best[1]}, com chance ${format(top, 4)} cada.`, `The most likely are ${best[0]} and ${best[1]}, with chance ${format(top, 4)} each.`)
        : t(`A mais provável é ${best[0]}, com chance ${format(top, 4)}.`, `The most likely is ${best[0]}, with chance ${format(top, 4)}.`);
    const extra = mode.on
      ? t(` No centro, a curva do sino tem altura ${format(bell(0) / deviation, 4)}.`, ` At the center, the bell curve has height ${format(bell(0) / deviation, 4)}.`)
      : "";
    result.text(t(
      `${dice} ${noun}: a soma vai de ${dice} a ${6 * dice}. ${likely} Média ${format(mean, 1)}, desvio padrão ${format(deviation)}.${extra}`,
      `${dice} ${noun}: the sum goes from ${dice} to ${6 * dice}. ${likely} Mean ${format(mean, 1)}, standard deviation ${format(deviation)}.${extra}`));
  }
  update();
});

figure("sino", root => {
  const start = { mean: 500, deviation: 4 };
  hint(root, t("Mexa na média e no desvio padrão. A curva tracejada é a do café, para comparar.",
    "Move the mean and the standard deviation. The dashed curve is the one for the coffee, for comparison."));
  const bar = controls(root);
  const mean = slider(bar, { label: t("Média μ", "Mean μ"), min: 490, max: 510, step: 1, value: start.mean, show: v => `${whole(v)} g`, onInput: () => update() });
  const deviation = slider(bar, { label: t("Desvio padrão σ", "Standard deviation σ"), min: 2, max: 8, step: 0.5, value: start.deviation, show: v => `${format(v, 1)} g`, onInput: () => update() });
  const redraw = canvas(root, t("Curva do sino com a média e o desvio padrão escolhidos", "Bell curve with the chosen mean and standard deviation"),
    width => Math.min(360, Math.max(270, width * 0.5)), (svg, width, tall) => {
      const axes = plane(svg, width, tall, {
        x: [476, 524], y: [0, 0.22], xLabel: t("peso do pacote (g)", "weight of the bag (g)"), yLabel: t("densidade (por grama)", "density (per gram)"),
        xTicks: d3.range(480, 521, 10), yTicks: [0, 0.05, 0.1, 0.15, 0.2], xFormat: whole, left: 40
      });
      const mu = mean.value, sigma = deviation.value, p = x => normal(x, mu, sigma);
      const from = Math.max(476, mu - sigma), to = Math.min(524, mu + sigma);
      areaUnder(layer(svg, "band").attr("class", "main"), axes, p, from, to).style("stroke", "none")
        .style("fill", "color-mix(in srgb, currentColor 22%, var(--bg-color))");
      const moved = mu !== start.mean || sigma !== start.deviation;
      curve(layer(svg, "reference").attr("class", "muted").style("display", moved ? null : "none"), axes,
        x => normal(x, start.mean, start.deviation)).style("stroke-dasharray", "5 4").style("stroke-width", 1.5);
      curve(layer(svg, "curve").attr("class", "main"), axes, p);
      segment(layer(svg, "center").attr("class", "accent"), [[axes.x(mu), axes.y(0), axes.x(mu), axes.y(p(mu))]]).attr("class", "guide");
      const side = mu > 506 ? -1 : 1;
      halo(layer(svg, "label").selectAll("text").data([0]).join("text").attr("class", "strong")
        .attr("text-anchor", side > 0 ? "start" : "end").attr("x", axes.x(mu) + side * 10).attr("y", Math.max(axes.top + 12, axes.y(p(mu)) - 8))
        .text(`${format(0.399, 3)} ÷ ${format(sigma, 1)}`));
    });
  const result = reading(root);
  function update() {
    redraw();
    const mu = mean.value, sigma = deviation.value, peak = bell(0) / sigma;
    result.text(t(
      `Média ${whole(mu)} g e desvio padrão ${format(sigma, 1)} g: o pico fica em ${whole(mu)} g, com altura 0,399 ÷ ${format(sigma, 1)} ≈ ${format(peak, 4)}. A faixa pintada vai de ${format(mu - sigma, 1)} g a ${format(mu + sigma, 1)} g, um desvio padrão para cada lado. A área total continua 1.`,
      `Mean ${whole(mu)} g and standard deviation ${format(sigma, 1)} g: the peak is at ${whole(mu)} g, with height 0.399 ÷ ${format(sigma, 1)} ≈ ${format(peak, 4)}. The shaded band goes from ${format(mu - sigma, 1)} g to ${format(mu + sigma, 1)} g, one standard deviation to each side. The total area is still 1.`));
  }
  update();
});

figure("area", root => {
  const limit = 4, coffee = { mean: 500, deviation: 4 };
  const snap = value => Math.max(-limit, Math.min(limit, Math.round(value * 10) / 10));
  const ends = [{ z: -1 }, { z: 1 }];
  const grams = z => `${format(coffee.mean + coffee.deviation * z, 1)} g`;
  const place = z => z === 0 ? "μ" : `μ ${z < 0 ? "−" : "+"} ${format(Math.abs(z), 1)}σ`;
  hint(root, t("Arraste as duas pontas do trecho, ou use as setas do teclado.",
    "Drag the two ends of the stretch, or use the arrow keys."));
  const redraw = canvas(root, t("Normal padrão com a área de um trecho pintada", "Standard normal with the area of a stretch shaded"),
    width => Math.min(340, Math.max(270, width * 0.46)), (svg, width, tall) => {
      const axes = plane(svg, width, tall, {
        x: [-4.4, 4.4], y: [0, 0.46], xLabel: "", yLabel: t("densidade de z", "density of z"),
        xTicks: d3.range(-4, 5), yTicks: [0, 0.1, 0.2, 0.3, 0.4], left: 40,
        xFormat: z => z === 0 ? "μ" : width < 560 && z % 2 ? "" : `${z < 0 ? "−" : "+"}${Math.abs(z)}σ`
      });
      const a = Math.min(ends[0].z, ends[1].z), b = Math.max(ends[0].z, ends[1].z);
      areaUnder(layer(svg, "area").attr("class", "accent"), axes, bell, a, b);
      curve(layer(svg, "curve").attr("class", "main"), axes, bell);
      layer(svg, "grams").attr("class", "muted").selectAll("text").data([-4, -2, 0, 2, 4]).join("text")
        .attr("text-anchor", "middle").attr("x", z => axes.x(z)).attr("y", tall - 6).style("fill", "currentColor")
        .text(z => grams(z));
      const middle = Math.max(axes.left + 34, Math.min(axes.right - 34, axes.x((a + b) / 2)));
      halo(layer(svg, "label").selectAll("text").data([0]).join("text").attr("class", "strong").attr("text-anchor", "middle")
        .attr("x", middle).attr("y", axes.y(Math.max(bell(a), bell(b), a < 0 && b > 0 ? bell(0) : 0)) - 10)
        .text(format(areaBetween(a, b), 4)));

      const handles = layer(svg, "handles").attr("class", "accent").selectAll("g").data(ends).join(enter => {
        const group = enter.append("g").attr("class", "handle").attr("tabindex", 0).attr("role", "slider");
        group.append("circle").attr("class", "hit").attr("r", 22);
        group.append("circle").attr("class", "dot").attr("r", 9);
        return group;
      });
      handles.attr("transform", d => `translate(${axes.x(d.z)},${axes.y(0)})`)
        .attr("aria-label", (_, i) => i === 0 ? t("Uma ponta do trecho", "One end of the stretch") : t("Outra ponta do trecho", "Other end of the stretch"))
        .attr("aria-valuemin", -limit).attr("aria-valuemax", limit).attr("aria-valuenow", d => d.z).attr("aria-valuetext", d => place(d.z));
      draggable(svg, handles, d => ({ x: axes.x(d.z), y: axes.y(0) }),
        (x, _, d) => { d.z = snap(axes.x.invert(x)); update(); });
      handles.on("keydown", (event, d) => {
        const by = { ArrowLeft: -0.1, ArrowRight: 0.1, ArrowDown: -0.1, ArrowUp: 0.1, PageDown: -1, PageUp: 1 }[event.key];
        if (!by) return;
        event.preventDefault();
        d.z = snap(d.z + by);
        update();
      });
    });
  const result = reading(root);
  function update() {
    redraw();
    const a = Math.min(ends[0].z, ends[1].z), b = Math.max(ends[0].z, ends[1].z), area = areaBetween(a, b);
    result.text(a === b
      ? t(`Exatamente em ${place(a)}, ou ${grams(a)} de café: largura zero, área 0.`,
        `Exactly at ${place(a)}, or ${grams(a)} of coffee: zero width, area 0.`)
      : t(`De ${place(a)} a ${place(b)}, ou de ${grams(a)} a ${grams(b)} de café: área ${format(area, 4)}. Cerca de ${format(area * 100, area < 0.1 ? 2 : 1)}% dos pacotes.`,
        `From ${place(a)} to ${place(b)}, or from ${grams(a)} to ${grams(b)} of coffee: area ${format(area, 4)}. About ${format(area * 100, area < 0.1 ? 2 : 1)}% of the bags.`));
  }
  update();
});
