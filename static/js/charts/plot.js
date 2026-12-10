const locale = document.documentElement.lang;
export const translate = (pt, en) => locale.startsWith("en") ? en : pt;
export const number = digits => new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format;
const formatX = number(1);

export function mount(id, render) {
  const figure = document.getElementById(id);
  if (!figure || !window.d3 || !window.ResizeObserver) return;
  const source = figure.querySelector('script[type="application/json"]');
  const root = d3.create("div");
  render(root, source ? JSON.parse(source.textContent) : null);
  figure.replaceChildren(root.node());
}

function marker(shape, size) {
  const types = { circle: d3.symbolCircle, square: d3.symbolSquare, diamond: d3.symbolDiamond };
  return d3.symbol(types[shape], size)();
}

function swatch(key, series) {
  const icon = key.append("svg").attr("class", "chart-swatch").attr("aria-hidden", "true")
    .attr("viewBox", "0 0 24 16").style("color", series.color);
  if (series.line !== false) {
    icon.append("path").attr("d", "M1,8H23").attr("class", "series-line").attr("stroke-dasharray", series.dash);
  }
  if (series.shape) {
    icon.append("path").attr("transform", "translate(12,8)").attr("d", marker(series.shape, 32))
      .attr("class", series.hollow ? "series-point hollow" : "series-point");
  }
  return key.append("span").text(series.label);
}

export function linePanel(root, config) {
  const { rows, series, y, yTicks, xLabel, yLabel, steps } = config;
  const panel = root.append("div").attr("class", "chart-panel");
  if (config.title) panel.append("div").attr("class", "chart-panel-title").text(config.title);
  const key = panel.append("div").attr("class", "chart-key");
  const hasPoints = series.some(item => item.shape);
  const svg = panel.append("svg").attr("class", "series-plot").attr("role", hasPoints ? "group" : "img")
    .attr("aria-label", [config.title, yLabel, xLabel].filter(Boolean).join(" · "));
  svg.append("text").attr("class", "chart-unit").attr("y", "1em").text(yLabel);
  const yAxis = svg.append("g").attr("class", "chart-axis chart-grid");
  const xAxis = svg.append("g").attr("class", "chart-axis");
  const x = d3.scaleLinear().domain(d3.extent(rows, row => row.x));
  const xAt = row => x(row.x);
  const rules = config.rules || [];
  const reference = svg.append("g").selectAll("line").data(rules).join("line")
    .attr("class", "chart-rule").attr("stroke-dasharray", rule => rule.dash);

  const layers = series.map(item => {
    const entry = key.append("span").attr("class", "chart-key-item");
    const label = swatch(entry, item);
    const group = svg.append("g").attr("class", "chart-series").style("color", item.color);
    const present = rows.filter(row => row[item.key] != null);
    const stems = item.stems && group.selectAll("line").data(present).join("line").attr("class", "series-stem");
    const path = item.line !== false && group.append("path")
      .attr("class", "series-line").attr("stroke-dasharray", item.dash);
    const yAt = row => y(row[item.key]);
    const line = d3.line().defined(row => row[item.key] != null).x(xAt).y(yAt);
    const points = item.shape && group.selectAll("path.series-point").data(present).join("path")
      .attr("class", item.hollow ? "series-point hollow" : "series-point").attr("role", "img")
      .attr("d", marker(item.shape, item.size || 32));
    if (points) {
      points.append("title").text(row => item.describe ? item.describe(row) :
        `${xLabel} = ${formatX(row.x)} · ${item.label}: ${item.format(row[item.key], row)}`);
    }
    const endpoint = steps && group.append("circle").attr("class", "series-endpoint").attr("r", 4);
    const reading = steps && label.append("span").attr("class", "chart-reading");
    return { item, yAt, line, path, stems, points, endpoint, reading };
  });
  for (const rule of rules) {
    if (rule.label) swatch(key.append("span").attr("class", "chart-key-item"), rule);
  }

  const note = config.note;
  let callout;
  if (note) {
    callout = svg.append("g").attr("class", "chart-callout");
    if (note.shape) callout.append("path").attr("d", marker(note.shape, 62));
    callout.append("text").attr("text-anchor", "end").attr("dx", "-0.5em").attr("dy", "-0.55em").text(note.text);
  }
  panel.append("div").attr("class", "chart-x-label").text(xLabel);

  function drawLines() {
    const visible = steps ? rows.slice(0, steps.valueAsNumber) : rows;
    const last = visible[visible.length - 1];
    for (const { item, yAt, line, path, endpoint, reading } of layers) {
      if (path) path.datum(visible).attr("d", line);
      if (endpoint) {
        endpoint.attr("cx", xAt(last)).attr("cy", yAt(last));
        reading.text("(" + item.format(last[item.key]) + ")");
      }
    }
  }

  function draw(width, height) {
    const em = parseFloat(getComputedStyle(svg.node()).fontSize);
    const left = 3.65 * em, right = width - 1.45 * em;
    const top = 2.1 * em, bottom = height - 1.9 * em;
    if (right <= left || bottom <= top) return;
    x.range([left, right]);
    y.range([bottom, top]);
    const budget = Math.max(2, Math.floor((right - left) / (3 * em)));
    let ticks = config.xTicks || x.ticks(budget);
    if (config.xTicks && ticks.length > budget) {
      const stride = Math.ceil((ticks.length - 1) / (budget - 1));
      const last = ticks[ticks.length - 1];
      ticks = ticks.filter((_, i) => i % stride === 0);
      if (ticks[ticks.length - 1] !== last) {
        if (x(last) - x(ticks[ticks.length - 1]) < 2.5 * em) ticks.pop();
        ticks.push(last);
      }
    }
    xAxis.attr("transform", `translate(0,${bottom})`).call(d3.axisBottom(x).tickValues(ticks)
      .tickFormat(formatX).tickSizeOuter(0).tickPadding(5));
    yAxis.attr("transform", `translate(${left},0)`).call(d3.axisLeft(y).tickValues(yTicks)
      .tickFormat(config.yFormat || number(2)).tickSizeInner(left - right).tickSizeOuter(0).tickPadding(6));
    reference.attr("x1", left).attr("x2", right).attr("y1", d => y(d.value)).attr("y2", d => y(d.value));
    drawLines();
    for (const { yAt, stems, points } of layers) {
      if (stems) stems.attr("x1", xAt).attr("x2", xAt).attr("y1", y(0)).attr("y2", yAt);
      if (points) points.attr("transform", row => `translate(${xAt(row)},${yAt(row)})`);
    }
    if (note) callout.attr("transform", `translate(${x(note.x)},${y(note.y)})`);
  }

  if (steps) steps.addEventListener("input", drawLines);
  new ResizeObserver(([entry]) => draw(entry.contentRect.width, entry.contentRect.height)).observe(svg.node());
}
