import { linePanel, mount, number, translate as t } from "./plot.js";

mount("gradient-convergence", root => {
  // Closed forms for the two constant initializations at theta = eta = 1.
  const rows = d3.range(1, 401).map(k => {
    const q = 0.99 ** k;
    return { x: k, fromZero: -1 + q + q * q, fromOne: -1 + 2 * q, error: q, gap: 0.005 * q * q };
  });
  const xLabel = t("Número de passos (K)", "Number of steps (K)");
  const xTicks = [1, 50, 100, 150, 200, 250, 300, 350, 400];
  const label = t("Mostrar até o passo", "Show up to step");
  const control = root.append("label").attr("class", "step-limit").text(label);
  const steps = control.append("input").attr("type", "range").attr("min", 1).attr("max", rows.length)
    .attr("aria-label", label).attr("aria-controls", "gradient-panels").property("value", rows.length).node();
  const limit = control.append("span").attr("aria-hidden", "true").text(steps.value);
  steps.addEventListener("input", () => limit.text(steps.value));
  const panels = root.append("div").attr("id", "gradient-panels");
  linePanel(panels, {
    rows, steps, xLabel, xTicks,
    yLabel: t("Derivada da perda externa", "Outer-loss derivative"),
    y: d3.scaleLinear().domain([-1.08, 1.08]), yTicks: [-1, -0.5, 0, 0.5, 1],
    series: [
      { key: "fromZero", label: t("Início em (0, 0)", "Start at (0, 0)"), color: "var(--chart-blue)", format: number(4) },
      { key: "fromOne", label: t("Início em (1, 1)", "Start at (1, 1)"), color: "var(--chart-orange)", dash: "7 4", format: number(4) }
    ],
    rules: [
      { value: -1, label: t("Gradiente da solução (−1)", "Solution gradient (−1)"), color: "currentColor" },
      { value: 0, dash: "2 4" }
    ]
  });
  const decades = [1, 0.1, 0.01, 0.001, 0.0001, 0.00001, 0.000001];
  const powers = ["1", "10⁻¹", "10⁻²", "10⁻³", "10⁻⁴", "10⁻⁵", "10⁻⁶"];
  const gapFormat = new Intl.NumberFormat(document.documentElement.lang, { maximumSignificantDigits: 3 }).format;
  linePanel(panels, {
    rows, steps, xLabel, xTicks,
    title: t("Inicialização em (0, 0)", "Initialization at (0, 0)"),
    yLabel: t("Escala logarítmica", "Logarithmic scale"), y: d3.scaleLog().domain([1e-6, 1.5]),
    yTicks: decades, yFormat: tick => powers[decades.indexOf(tick)],
    series: [
      { key: "error", label: t("Erro na solução", "Solution error"), color: "var(--chart-blue)", format: number(4) },
      { key: "gap", label: t("Diferença de objetivo interno", "Inner objective gap"), color: "var(--chart-green)", dash: "9 3 2 3", format: gapFormat }
    ]
  });
});
