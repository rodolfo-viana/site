import { mount, number, translate as t } from "./plot.js";

mount("unet-dice", (root, models) => {
  // plot_results.py in mestrado_unesp (25a63a03): best-epoch train/validation Dice
  // and summary test Dice, one score per seed. With three seeds the whiskers reach both extrema.
  const splits = [
    { key: "train", label: t("Treinamento", "Training"), color: "var(--chart-orange)" },
    { key: "validation", label: t("Validação", "Validation"), color: "var(--chart-green)" },
    { key: "test", label: t("Teste", "Test"), color: "var(--chart-blue)" }
  ];
  const modelName = name => name === "U-Net++_DS"
    ? t("U-Net++ (supervisão profunda)", "U-Net++ (deep supervision)") : name;
  const groups = Object.entries(models).map(([name, summaries]) => ({
    name: modelName(name), boxes: splits.map(split => ({ ...split, values: summaries[split.key] }))
  }));
  const boxes = groups.flatMap(group => group.boxes);
  const labels = [t("Mínimo", "Minimum"), "Q1", t("Mediana", "Median"), "Q3", t("Máximo", "Maximum")];
  const format = number(4);
  root.append("div").attr("class", "chart-unit").text(t("Coeficiente de Dice", "Dice coefficient"));
  const minimum = d3.min(boxes, d => d.values[0]);
  const maximum = d3.max(boxes, d => d.values[4]);
  const facets = root.append("div").attr("class", "dice-facets");
  const tooltip = root.append("div").attr("class", "box-tooltip").attr("aria-hidden", "true").property("hidden", true);
  const hideDetails = () => tooltip.property("hidden", true);
  for (const group of groups) {
    const facet = facets.append("div").attr("class", "chart-panel");
    facet.append("div").attr("class", "chart-panel-title").text(group.name);
    const svg = facet.append("svg").attr("class", "dice-plot").attr("role", "group").attr("aria-label", group.name);
    const axis = svg.append("g").attr("class", "chart-axis");
    const x = d3.scaleLinear().domain([minimum - 0.02, maximum + 0.02]);
    const describe = box => [group.name, box.label, ...labels.map((label, i) => label + " " + format(box.values[i]))].join(" · ");
    const row = svg.selectAll("g.dice-box").data(group.boxes).join("g")
      .attr("class", "dice-box").attr("role", "img").style("color", d => d.color)
      .attr("aria-label", describe).attr("tabindex", 0);
    function showDetails(event, box) {
      const bounds = event.currentTarget.getBoundingClientRect();
      const figure = root.node().getBoundingClientRect();
      tooltip.text(describe(box)).property("hidden", false)
        .style("left", `${bounds.left - figure.left}px`).style("width", `${bounds.width}px`)
        .style("top", `${bounds.top - figure.top}px`);
    }
    row.on("pointerenter", (event, box) => {
      if (event.pointerType !== "touch") showDetails(event, box);
    }).on("pointerleave", event => {
      if (event.pointerType !== "touch" && event.relatedTarget !== tooltip.node()) hideDetails();
    }).on("focus click", showDetails).on("blur", hideDetails);
    const hit = row.append("rect").attr("fill", "transparent");
    const names = row.append("text").attr("class", "box-split").attr("dy", "0.32em").text(d => d.label);
    const whiskers = row.append("path").attr("class", "box-whiskers");
    const boxesDrawn = row.append("rect").attr("class", "box-body");
    const medians = row.append("line").attr("class", "box-median");

    function draw(width, height) {
      const em = parseFloat(getComputedStyle(svg.node()).fontSize);
      const left = d3.max(names.nodes(), node => node.getComputedTextLength()) + 0.65 * em;
      const right = width - 1.15 * em;
      if (right <= left) return;
      hideDetails();
      x.range([left, right]);
      const axisY = height - 1.8 * em;
      const halfBox = em * 0.36, halfCap = em * 0.22;
      const ticks = Math.min(4, Math.max(2, Math.floor((right - left) / (3.1 * em))));
      axis.attr("transform", `translate(0,${axisY})`).call(d3.axisBottom(x).ticks(ticks)
        .tickFormat(number(2)).tickSizeOuter(0).tickPadding(4));
      row.attr("transform", (_, i) => `translate(0,${(i + 0.5) * axisY / 3})`);
      hit.attr("width", width).attr("height", axisY / 3).attr("y", -axisY / 6);
      whiskers.attr("d", ({ values }) => {
        const [lo, , , , hi] = values;
        return `M${x(lo)},0H${x(hi)} M${x(lo)},${-halfCap}V${halfCap} M${x(hi)},${-halfCap}V${halfCap}`;
      });
      boxesDrawn.attr("x", d => x(d.values[1])).attr("width", d => x(d.values[3]) - x(d.values[1]))
        .attr("y", -halfBox).attr("height", 2 * halfBox);
      medians.attr("x1", d => x(d.values[2])).attr("x2", d => x(d.values[2])).attr("y1", -halfBox).attr("y2", halfBox);
    }
    const observer = new ResizeObserver(([entry]) => draw(entry.contentRect.width, entry.contentRect.height));
    observer.observe(svg.node());
    // A webfont can finish loading without changing the SVG's outer dimensions.
    document.fonts.ready.then(() => draw(svg.node().clientWidth, svg.node().clientHeight));
  }
  tooltip.on("pointerleave", event => { if (event.pointerType !== "touch") hideDetails(); });
  document.addEventListener("pointerdown", event => {
    if (!root.node().contains(event.target.closest(".dice-box, .box-tooltip"))) hideDetails();
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape") hideDetails(); });
});
