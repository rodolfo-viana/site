(() => {
  const figure = document.getElementById("gp-confusion-matrix");
  if (!figure || !window.d3 || !CSS.supports("color", "color-mix(in srgb, black, white)")) return;

  const table = figure.querySelector("table");
  const classes = Array.from(table.tHead.rows[0].cells)
    .slice(1)
    .map(cell => cell.textContent.trim());
  const rows = Array.from(table.tBodies[0].rows, row => {
    const [header, ...entries] = row.cells;
    const counts = entries.map(cell => Number(cell.textContent));
    return { actual: header.textContent.trim(), counts, total: d3.sum(counts) };
  });
  const cells = rows.flatMap(row => row.counts.map((count, column) => ({
    actual: row.actual,
    predicted: classes[column],
    count,
    total: row.total,
    share: count / row.total
  })));
  const percent = new Intl.NumberFormat(document.documentElement.lang, {
    style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1
  });
  const { actual, predicted } = figure.dataset;
  const describe = cell =>
    `${actual} (${cell.actual}), ${predicted} (${cell.predicted}) · ${cell.count}/${cell.total} (${percent.format(cell.share)})`;

  // Size the grid in percentages so SVG text keeps the article's CSS font size.
  const band = d3.scaleBand().domain(classes).range([0, 100]).paddingInner(0.025);
  const start = label => `${band(label)}%`;
  const center = label => `${band(label) + band.bandwidth() / 2}%`;
  const cellSize = `${band.bandwidth()}%`;
  const svg = d3.create("svg")
    .attr("role", "img")
    .attr("aria-label", figure.getAttribute("aria-label"))
    .attr("aria-describedby", "gp-matrix-description");
  svg.append("desc").attr("id", "gp-matrix-description").text(cells.map(describe).join(". "));
  svg.append("text").attr("class", "matrix-axis")
    .attr("x", "50%").attr("y", "-2.125em").text(predicted);
  svg.append("text").attr("class", "matrix-axis")
    .attr("x", "-50%").attr("y", "-5.25em").attr("transform", "rotate(-90)").text(actual);
  svg.selectAll(".column-label").data(classes).join("text").attr("class", "column-label")
    .attr("x", center).attr("y", "-0.625em").text(label => label);

  const rowLabels = svg.selectAll(".row-label").data(rows).join("g").attr("class", "row-label")
    .attr("text-anchor", "end");
  rowLabels.append("text").attr("x", "-0.625em").attr("y", row => center(row.actual))
    .attr("dy", "-0.125em").text(row => row.actual);
  rowLabels.append("text").attr("class", "matrix-total").attr("x", "-0.625em").attr("y", row => center(row.actual))
    .attr("dy", "1em").text(row => `n = ${row.total}`);

  const plot = figure.querySelector("#gp-matrix-plot");
  const tooltip = d3.create("span").attr("class", "matrix-tooltip")
    .attr("aria-hidden", "true").property("hidden", true);
  const hideTooltip = () => tooltip.property("hidden", true);
  tooltip.on("pointerleave", hideTooltip);
  const marks = svg.selectAll(".matrix-cell").data(cells).join("g").attr("class", "matrix-cell")
    .on("pointerenter", (event, cell) => {
      if (event.pointerType === "touch") return;
      const top = event.currentTarget.getBoundingClientRect().top - plot.getBoundingClientRect().top;
      tooltip.text(describe(cell)).style("top", `${top}px`).property("hidden", false);
    })
    .on("pointerleave", event => {
      if (event.relatedTarget !== tooltip.node()) hideTooltip();
    })
    .on("pointercancel", hideTooltip);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") hideTooltip();
  });
  const tiles = marks.append("rect")
    .attr("x", cell => start(cell.predicted)).attr("y", cell => start(cell.actual))
    .attr("width", cellSize).attr("height", cellSize);
  const values = marks.append("text").attr("class", "matrix-value")
    .attr("x", cell => center(cell.predicted)).attr("y", cell => center(cell.actual)).attr("dy", "0.35em");

  const toggle = figure.querySelector("input");
  const maxCount = d3.max(cells, cell => cell.count);
  function update() {
    const fraction = cell => toggle.checked ? cell.share : cell.count / maxCount;
    tiles.attr("fill", cell => `color-mix(in srgb, var(--primary-color) ${8 + 92 * fraction(cell)}%, var(--bg-color))`);
    values.attr("fill", cell => fraction(cell) > 0.75 ? "var(--bg-color)" : "var(--matrix-ink)")
      .text(cell => toggle.checked ? percent.format(cell.share) : cell.count);
  }

  update();
  plot.classList.add("matrix-chart");
  plot.replaceChildren(svg.node(), tooltip.node());
  toggle.addEventListener("change", update);
  toggle.parentElement.hidden = false;
})();
