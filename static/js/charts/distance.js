import { linePanel, mount, number, translate as t } from "./plot.js";

const blue = "var(--chart-blue)", purple = "var(--chart-purple)";
const formatApproximate = number(2);
const approximate = value => "≈ " + formatApproximate(value);

mount("edt-crossings", root => {
  const rows = d3.range(7, 21).map(k => {
    const p = 2 ** k, h = 1 + 2 ** (k - 53), B = 2 ** 100;
    const extent = (p + 2) * h;
    const tolerance = (2 ** -46 * (B + extent * extent)) / h;
    // b = B/2 here. Rearrange b - s before evaluating it to avoid catastrophic cancellation.
    const difference = (B / 2) * (h - 1) / h - h * (p + 0.5);
    return { x: k, ratio: Math.abs(difference) / tolerance };
  });
  linePanel(root, {
    rows, xLabel: t("Expoente k", "Exponent k"), xTicks: [7, 9, 11, 13, 15, 17, 19, 20],
    yLabel: t("Erro / tolerância", "Error / tolerance"), y: d3.scaleLog().domain([0.35, 6200]),
    yTicks: [0.5, 1, 8, 32, 256, 4096],
    series: [{ key: "ratio", label: t("Cruzamento", "Crossing"), color: blue, shape: "circle", hollow: true, format: approximate }],
    rules: [{ value: 1, label: t("Uma tolerância", "One tolerance"), color: "currentColor", dash: "5 4" }],
    note: { x: 13, y: rows[6].ratio, text: "≈ 32", shape: "diamond" }
  });
});

mount("edt-work", root => {
  const pair = root.append("div").attr("class", "chart-pair");
  // The article reports the two endpoints. The middle mean is read from the raster at n = 128.
  const rows = [[64, 1.012], [128, 1.014], [256, 1.017]].map(([n, mean]) =>
    ({ x: n, bernoulli: mean, dense: n }));
  const meanFormat = number(3);
  const unit = t("Avaliações por consulta", "Evaluations per query");
  const yScale = () => d3.scaleLog().domain([0.8, 350]);
  const yTicks = [1, 4, 16, 64, 256];
  const sizes = rows.map(d => d.x);
  linePanel(pair, {
    rows, title: t("Medido", "Measured"), xLabel: t("Comprimento da linha (n)", "Line length (n)"),
    xTicks: sizes, yLabel: unit, y: yScale(), yTicks,
    series: [
      { key: "bernoulli", label: "Bernoulli", color: blue, shape: "circle",
        format: (value, row) => (row.x === 128 ? "≈ " : "") + meanFormat(value) },
      { key: "dense", label: t("Densa anisotrópica", "Dense anisotropic"), color: purple, shape: "diamond", format: number(0) }
    ]
  });
  const formula = d3.range(20, 27).map(r => {
    const n = 2 ** r, tolerance = 2 ** -46 * n * n;
    const g = Math.min(n - 1, Math.floor(tolerance + 0.5));
    return { x: r, average: 1 + (2 * n * g - g * (g + 1)) / n };
  });
  const exponents = formula.map(d => d.x);
  linePanel(pair, {
    rows: formula, title: t("Grade unitária · fórmula", "Unit grid · formula"),
    xLabel: t("Expoente r (n = 2ʳ)", "Exponent r (n = 2ʳ)"), xTicks: exponents,
    yLabel: unit, y: yScale(), yTicks,
    series: [{ key: "average", label: t("Média por consulta", "Mean per query"), color: blue, shape: "square", hollow: true, format: number(5) }]
  });
});

mount("edt-counts", (root, counts) => {
  // reproduce_edt.py, SciPy 1.18.1: subtract counts at each single-rounded radius in meters.
  // The plotted radii are converted to micrometers only after counting.
  const rows = counts.map(([shell, radius, difference]) => ({
    x: radius, shell, difference, agree: difference === 0 ? 0 : null, differ: difference || null
  }));
  const peak = d3.greatest(rows, d => d.difference);
  const radius = number(4);
  const describe = row => `j = ${row.shell} · ${radius(row.x)} µm · ${row.difference} ${row.difference === 1 ? "voxel" : "voxels"}`;
  linePanel(root, {
    rows, xLabel: t("Raio da camada (µm)", "Shell radius (µm)"),
    yLabel: t("Diferença (voxels)", "Difference (voxels)"), y: d3.scaleLinear().domain([-2, 48]), yTicks: [0, 10, 20, 30, 40],
    series: [
      { key: "agree", label: t("Contagens iguais", "Equal counts"), color: blue, line: false, shape: "circle", hollow: true, size: 14, describe },
      { key: "differ", label: t("Enumeração − SciPy", "Enumeration − SciPy"), color: purple, line: false, shape: "diamond", stems: true, size: 48, describe }
    ],
    note: { x: peak.x, y: peak.difference, text: String(peak.difference) }
  });
});
