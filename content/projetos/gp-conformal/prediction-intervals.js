(() => {
  const figure = document.getElementById("gp-conformal-intervals");
  if (!figure || !window.d3 || !window.ResizeObserver) return;

  const datasets = JSON.parse(figure.querySelector('script[type="application/json"]').textContent);
  const panels = d3.select(figure).select("#interval-panels");
  const locale = document.documentElement.lang;
  const formatIndex = new Intl.NumberFormat(locale).format;

  function addPanel(dataset, model, series, indexStep, yDomain) {
    const indices = d3.range(series.observed.length);
    const lastIndex = (indices.length - 1) * indexStep;
    const panel = panels.append("div").attr("class", "interval-panel");
    const name = `${model} · ${dataset}`;
    panel.append("div").attr("aria-hidden", "true").text(name);
    const svg = panel.append("svg").attr("role", "img").attr("aria-label", name);
    const x = d3.scaleLinear().domain([-0.05 * lastIndex, 1.05 * lastIndex]);
    const y = d3.scaleLinear().domain(yDomain);
    // Marks use normalized drawing coordinates, rounded to one thousandth of the plot height.
    const position = d3.scaleLinear().domain([0, 1000]);

    const yAxis = svg.append("g").attr("class", "interval-axis value-axis");
    const xAxis = svg.append("g").attr("class", "interval-axis");
    const rawBand = svg.append("path").datum(indices).attr("class", "raw-band");
    const calibratedBand = svg.append("path").datum(indices).attr("class", "calibrated-band");
    const observed = svg.append("g").attr("class", "observed")
      .selectAll("circle").data(indices).join("circle").attr("r", 3);
    const predicted = svg.append("g").attr("class", "predicted")
      .selectAll("path").data(indices).join("path").attr("d", "M-2.6,-2.6L2.6,2.6M-2.6,2.6L2.6,-2.6");
    const xLabel = svg.append("text").attr("class", "axis-label").text(figure.dataset.index);
    const yLabel = svg.append("text").attr("class", "axis-label").text(figure.dataset.value);

    function draw(width, height) {
      const em = parseFloat(getComputedStyle(svg.node()).fontSize);
      const left = 4 * em;
      const right = width - em;
      const top = 0.6 * em;
      const bottom = height - 3.25 * em;
      if (right <= left || bottom <= top) return;
      x.range([left, right]);
      y.range([bottom, top]);
      position.range([bottom, top]);

      const xTicks = Math.max(2, Math.floor((right - left) / (3.5 * em)));
      const yTicks = Math.max(2, Math.floor((bottom - top) / (2 * em)));
      const digits = d3.precisionFixed(d3.tickStep(...yDomain, yTicks));
      const formatValue = new Intl.NumberFormat(locale, {
        minimumFractionDigits: digits, maximumFractionDigits: digits
      }).format;
      yAxis.attr("transform", `translate(${left},0)`)
        .call(d3.axisLeft(y).ticks(yTicks).tickFormat(formatValue).tickSizeInner(left - right).tickSizeOuter(0).tickPadding(5));
      xAxis.attr("transform", `translate(0,${bottom})`)
        .call(d3.axisBottom(x).ticks(xTicks).tickFormat(formatIndex).tickSizeOuter(0));
      xLabel.attr("x", (left + right) / 2).attr("y", height - 0.45 * em);
      yLabel.attr("transform", `translate(${1.1 * em},${(top + bottom) / 2}) rotate(-90)`);

      const sampleX = i => x(i * indexStep);
      const band = d3.area().x(sampleX);
      rawBand.attr("d", band.y0(i => position(series.raw_lower[i])).y1(i => position(series.raw_upper[i])));
      calibratedBand.attr("d", band.y0(i => position(series.calibrated_lower[i])).y1(i => position(series.calibrated_upper[i])));
      observed.attr("cx", sampleX).attr("cy", i => position(series.observed[i]));
      predicted.attr("transform", i => `translate(${sampleX(i)},${position(series.predicted[i])})`);
    }

    const observer = new ResizeObserver(([entry]) => draw(entry.contentRect.width, entry.contentRect.height));
    observer.observe(svg.node());
  }

  for (const [dataset, { models, indexStep, yDomain }] of Object.entries(datasets)) {
    for (const [model, series] of Object.entries(models)) {
      addPanel(dataset, model, series, indexStep, yDomain);
    }
  }

  for (const toggle of figure.querySelectorAll(".interval-key input")) {
    const setVisibility = () => panels.selectAll(`.${toggle.value}-band`).style("display", toggle.checked ? null : "none");
    toggle.addEventListener("change", setVisibility);
    setVisibility();
  }
  figure.querySelector(".interval-fallback").remove();
  for (const item of figure.querySelectorAll(".interval-key [hidden]")) item.hidden = false;
  panels.property("hidden", false);
})();
