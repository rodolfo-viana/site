(() => {
  const source = document.getElementById("bardin-data");
  if (!source || !window.d3 || !window.ResizeObserver) return;

  const data = JSON.parse(source.textContent);
  const locale = document.documentElement.lang;
  const english = locale.startsWith("en");
  const words = english
    ? { year: "Year", topic: "Topic", campus: "Campus", theses: "Theses", documents: "Documents", share: "Share of classified documents" }
    : { year: "Ano", topic: "Tópico", campus: "Campus", theses: "TCCs", documents: "Documentos", share: "Proporção dos documentos classificados" };
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format;
  const nameOf = name => english ? data.englishNames[name] : name;
  const topicName = topic => `${words.topic} ${topic}`;
  const shapes = [d3.symbolCircle, d3.symbolDiamond, d3.symbolSquare, d3.symbolTriangle, d3.symbolCross]
    .map(type => d3.symbol(type, 42)());
  const seriesColor = (_, i) => `var(--bardin-series-${i + 1})`;

  function timeChart(chart, root, title) {
    const { years } = data;
    const bars = chart === "temporal_distribution";
    const series = bars ? [[null, data[chart]]] : data[chart];
    const unit = bars ? words.theses : words.documents;
    const toolbar = root.append("div").attr("class", "bardin-toolbar");
    const yearLabel = toolbar.append("label").text(words.year);
    const select = yearLabel.append("select");
    select.selectAll("option").data(years).join("option").text(year => year);
    const key = toolbar.append("div").attr("class", "bardin-key").selectAll("span.bardin-series")
      .data(series).join("span").attr("class", "bardin-series");
    if (!bars) {
      key.append("svg").attr("viewBox", "-8 -8 16 16").attr("aria-hidden", "true")
        .append("path").attr("d", (_, i) => shapes[i]).attr("fill", seriesColor);
      key.append("span").text(([topic]) => topicName(topic));
    }
    const values = key.append("span").attr("class", "bardin-reading");
    const svg = root.append("svg").attr("class", "bardin-time").attr("role", "img").attr("aria-label", title);
    const x = d3.scaleBand().domain(years).padding(0.2);
    const y = d3.scaleLinear().domain([0, d3.max(series, ([, counts]) => d3.max(counts))]).nice(5);
    const center = year => x(year) + x.bandwidth() / 2;
    const yAxis = svg.append("g").attr("class", "bardin-axis bardin-grid");
    const xAxis = svg.append("g").attr("class", "bardin-axis");
    svg.append("text").attr("class", "bardin-unit").attr("y", "1em").text(unit);
    const cursor = svg.append("line").attr("class", "bardin-cursor");
    const marks = svg.selectAll("g.bardin-marks").data(series).join("g")
      .attr("class", "bardin-marks").style("color", seriesColor);
    let columns, lines, points;
    if (bars) {
      columns = marks.selectAll("rect").data(([, counts]) => counts).join("rect").attr("fill", "currentColor");
    } else {
      lines = marks.append("path").attr("class", "bardin-line");
      points = marks.selectAll("path.bardin-point")
        .data(([, counts], i) => counts.map((count, j) => ({ count, year: years[j], shape: shapes[i] })))
        .join("path").attr("class", "bardin-point").attr("d", d => d.shape);
    }

    function selectYear(year) {
      const index = years.indexOf(year);
      select.property("value", year);
      values.text(([, counts]) => bars ? `${number(counts[index])} ${unit}` : `(${number(counts[index])})`);
      cursor.attr("x1", center(year)).attr("x2", center(year));
      if (bars) columns.classed("bardin-selected", (_, i) => i === index);
    }

    function draw(width, height) {
      const em = parseFloat(getComputedStyle(svg.node()).fontSize);
      const left = (bars ? 3.4 : 2) * em;
      const right = width - em;
      const top = 2 * em;
      const bottom = height - 2 * em;
      if (right <= left || bottom <= top) return;
      x.range([left, right]);
      y.range([bottom, top]);
      const count = Math.max(2, Math.min(years.length, Math.floor((right - left) / (3.2 * em))));
      const ticks = d3.range(count).map(i => years[Math.round(i * (years.length - 1) / (count - 1))]);
      yAxis.attr("transform", `translate(${left},0)`)
        .call(d3.axisLeft(y).tickValues(y.ticks(5).filter(Number.isInteger)).tickFormat(number)
          .tickSizeInner(left - right).tickSizeOuter(0).tickPadding(6));
      xAxis.attr("transform", `translate(0,${bottom})`)
        .call(d3.axisBottom(x).tickValues(ticks).tickSize(0).tickPadding(8));
      if (bars) {
        columns.attr("x", (_, i) => x(years[i])).attr("width", x.bandwidth())
          .attr("y", y).attr("height", value => bottom - y(value));
      } else {
        const line = d3.line().x((_, i) => center(years[i])).y(y);
        lines.attr("d", ([, counts]) => line(counts));
        points.attr("transform", d => `translate(${center(d.year)},${y(d.count)})`);
      }
      cursor.attr("y1", top).attr("y2", bottom);
      selectYear(Number(select.property("value")));
    }

    select.property("value", years[years.length - 1]).on("change", () => selectYear(Number(select.property("value"))));
    svg.on("pointerdown pointermove", event => {
      const [px, py] = d3.pointer(event, svg.node());
      if (px < x.range()[0] || px > x.range()[1] || py < y.range()[1] || py > y.range()[0]) return;
      selectYear(d3.least(years, year => Math.abs(center(year) - px)));
    });
    new ResizeObserver(([entry]) => draw(entry.contentRect.width, entry.contentRect.height)).observe(svg.node());
  }

  function ranking(root, rows, label, maximum) {
    const width = d3.scaleLinear().domain([0, maximum]).range([0, 100]);
    const items = root.append("ol").attr("class", "bardin-bars").attr("role", "list")
      .selectAll("li").data(rows).join("li");
    items.append("span").attr("class", "bardin-name").text(([name]) => label(name));
    items.append("span").attr("class", "bardin-track").attr("aria-hidden", "true")
      .append("span").style("width", ([, count]) => width(count) + "%");
    items.append("span").attr("class", "bardin-count").text(([, count]) => number(count));
  }

  function campusPanels(root) {
    const rows = data.campus_topic_distribution;
    const maximum = d3.max(rows, ([, topics]) => d3.max(topics, ([, count]) => count));
    root.append("div").attr("class", "bardin-unit").text(words.documents);
    const panels = root.append("div").attr("class", "bardin-panels").selectAll("section")
      .data(rows).join("section").attr("aria-label", ([name]) => nameOf(name));
    panels.append("div").attr("class", "bardin-panel-name").text(([name]) => nameOf(name));
    panels.each(function ([, topics]) { ranking(d3.select(this), topics, topicName, maximum); });
  }

  function textColor(fill) {
    const { r, g, b } = d3.rgb(fill);
    function linear(channel) {
      const value = channel / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    }
    const luminance = 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
    return luminance > 0.179 ? "#000" : "#fff";
  }

  function heatmap(chart, root, title) {
    const temporal = chart === "temporal_heatmap";
    const columns = temporal ? data.years : data[chart].topics;
    const rows = temporal ? data[chart] : data[chart].campuses;
    const interpolate = temporal ? d3.interpolateYlOrRd : d3.interpolateViridis;
    const maximum = d3.max(rows, ([, cells]) => d3.max(cells));
    const color = d3.scaleSequential([0, maximum], interpolate);
    const legend = root.append("div").attr("class", "bardin-scale");
    legend.append("span").text(words.share);
    const ramp = legend.append("span").attr("class", "bardin-ramp");
    ramp.append("span").text("0%");
    ramp.append("i").attr("aria-hidden", "true").style("background-image",
      `linear-gradient(to right, ${d3.ticks(0, 1, 10).map(interpolate).join(", ")})`);
    ramp.append("span").text(number(maximum) + "%");

    const table = root.append("div").attr("class", "table-scroll bardin-heat-scroll")
      .attr("tabindex", 0).attr("role", "region").attr("aria-label", title)
      .append("table").attr("class", "bardin-heat").attr("aria-label", title + " (%)");
    const header = table.append("thead").append("tr");
    header.append("th").attr("scope", "col").text(temporal ? words.topic + " / " + words.year : words.campus + " / " + words.topic);
    header.selectAll("th.bardin-column").data(columns).join("th").attr("class", "bardin-column")
      .attr("scope", "col").text(value => value);
    const body = table.append("tbody").selectAll("tr").data(rows).join("tr");
    body.append("th").attr("scope", "row").text(([key]) => temporal ? key : nameOf(key));
    body.selectAll("td").data(([, cells]) => cells).join("td")
      .style("background-color", color).style("color", value => textColor(color(value))).text(number);
  }

  for (const figure of document.querySelectorAll(".bardin-chart")) {
    const chart = figure.dataset.chart;
    const title = figure.getAttribute("aria-label");
    const root = d3.create("div");
    root.append("div").attr("class", "bardin-title").text(title);
    switch (chart) {
      case "temporal_distribution":
      case "emerging_topics":
      case "declining_topics":
        timeChart(chart, root, title);
        break;
      case "campus_distribution":
      case "course_distribution":
        ranking(root, data[chart], nameOf, d3.max(data[chart], ([, count]) => count));
        break;
      case "temporal_heatmap":
      case "geographic_heatmap":
        heatmap(chart, root, title);
        break;
      case "campus_topic_distribution":
        campusPanels(root);
        break;
      default:
        continue;
    }
    figure.replaceChildren(root.node());
  }
})();
