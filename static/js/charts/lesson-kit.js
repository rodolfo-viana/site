// Shared pieces for the interactive figures of the lessons.
import { mount, translate as t } from "./plot.js";

export { t };

const locale = document.documentElement.lang;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Same as mount, but a broken figure must not stop the others on the page.
export function figure(id, render) {
  try {
    mount(id, render);
  } catch (error) {
    console.error(`Figure ${id} failed`, error);
  }
}

export function format(value, digits = 2, minimum = 0) {
  const rounded = Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value;
  return new Intl.NumberFormat(locale, { maximumFractionDigits: digits, minimumFractionDigits: minimum })
    .format(rounded).replace("-", "−");
}

// "=" when the rounded text shows the exact value, "≈" otherwise.
export const equals = (value, digits = 2) => Math.abs(value - Number(value.toFixed(digits))) < 1e-9 ? "=" : "≈";
export const money = value => t("R$ ", "$") + format(value, 2, Number.isInteger(value) ? 0 : 2);
// A negative number needs parentheses after a multiplication sign.
export const wrap = (value, digits) => value < 0 ? `(${format(value, digits)})` : format(value, digits);
export const plus = (value, digits) => (value < 0 ? "− " : "+ ") + format(Math.abs(value), digits);
export const duration = ms => reducedMotion.matches ? 0 : ms;

export const hint = (root, text) => root.append("p").attr("class", "lesson-hint").text(text);
export const controls = root => root.append("div").attr("class", "lesson-controls");
export const reading = root => root.append("p").attr("class", "lesson-reading").attr("aria-live", "polite");

export function slider(root, { label, min, max, step, value, show, onInput }) {
  const wrapper = root.append("label").attr("class", "lesson-slider");
  const text = wrapper.append("span").text(label);
  const input = wrapper.append("input").attr("type", "range").attr("min", min).attr("max", max).attr("step", step);
  const output = wrapper.append("output");
  const node = input.node();
  const refresh = () => {
    const shown = show(node.valueAsNumber);
    output.text(shown);
    input.attr("aria-valuetext", shown);
  };
  node.value = value;
  refresh();
  node.addEventListener("input", () => { refresh(); onInput(node.valueAsNumber); });
  return {
    get value() { return node.valueAsNumber; },
    set value(next) { node.value = next; refresh(); },
    // Reuse one slider for functions with different units and ranges.
    configure(options) {
      text.text(options.label);
      input.attr("min", options.min).attr("max", options.max).attr("step", options.step);
      show = options.show;
      node.value = options.value;
      refresh();
    }
  };
}

export function choices(root, label, options, onChange, selected = 0) {
  const group = root.append("div").attr("class", "lesson-choices").attr("role", "group").attr("aria-label", label);
  const buttons = group.selectAll("button").data(options).join("button").attr("type", "button")
    .attr("aria-pressed", (_, i) => i === selected).text(option => option.label)
    .on("click", function (_, option) {
      buttons.attr("aria-pressed", item => item === option);
      onChange(option);
    });
}

export const button = (root, label, onClick) =>
  root.append("button").attr("type", "button").attr("class", "lesson-button").text(label).on("click", onClick);

const NARROWEST = 292;
// Responsive SVG: draw(svg, width, height) runs again whenever the width changes.
export function canvas(root, label, height, draw) {
  const svg = root.append("svg").attr("class", "lesson-plot").attr("role", "group").attr("aria-label", label);
  let width = 0, shown = 0;
  const redraw = () => {
    if (!width) return;
    const tall = typeof height === "function" ? height(width) : height;
    svg.attr("height", tall * shown / width).attr("viewBox", `0 0 ${width} ${tall}`);
    draw(svg, width, tall);
  };
  new ResizeObserver(([entry]) => {
    if (Math.abs(entry.contentRect.width - shown) < 0.5) return;
    shown = entry.contentRect.width;
    // On the smallest phones, the figure is drawn at the narrowest width and shrunk, so nothing gets cut.
    width = Math.max(NARROWEST, shown);
    redraw();
  }).observe(svg.node());
  return redraw;
}

// One persistent layer per name, so redraws never remove a handle being dragged.
export function layer(svg, name) {
  const found = svg.select(`:scope > g[data-layer="${name}"]`);
  return found.empty() ? svg.append("g").attr("data-layer", name) : found;
}

// Drag handles. subject(datum) gives the position of a handle in pixels and move(x, y, datum) receives the new one.
// Figures call this on every redraw, but the listeners are attached once: a touch drag lives in the listeners of the
// handle, so replacing them in the middle of a gesture would end it and the page would scroll instead.
const drags = new WeakMap();
export function draggable(svg, handles, subject, move) {
  handles.each(function () {
    const attached = drags.has(this);
    drags.set(this, { subject, move });
    if (attached) return;
    d3.select(this).call(d3.drag().container(svg.node())
      .subject((_, d) => drags.get(this).subject(d))
      .on("drag", (event, d) => drags.get(this).move(event.x, event.y, d)));
  });
}

// Axes, grid and zero lines. Returns the two scales.
export function plane(svg, width, height, { x, y, xLabel, yLabel, xTicks, yTicks, xFormat, yFormat, left = 48, margin = 14 }) {
  const top = 30, right = width - margin, bottom = height - 44;
  const scaleX = d3.scaleLinear().domain(x).range([left, right]);
  const scaleY = d3.scaleLinear().domain(y).range([bottom, top]);
  const show = value => format(value, 2);
  let xs = xTicks || scaleX.ticks(Math.max(3, Math.floor((right - left) / 55)));
  while (xs.length > 3 && (right - left) / (xs.length - 1) < 26) xs = xs.filter((_, i) => i % 2 === 0);
  const ys = yTicks || scaleY.ticks(6);
  layer(svg, "y-axis").attr("class", "chart-axis chart-grid").attr("transform", `translate(${left},0)`)
    .call(d3.axisLeft(scaleY).tickValues(ys).tickFormat(yFormat || show)
      .tickSizeInner(left - right).tickSizeOuter(0).tickPadding(7));
  layer(svg, "x-axis").attr("class", "chart-axis chart-grid").attr("transform", `translate(0,${bottom})`)
    .call(d3.axisBottom(scaleX).tickValues(xs).tickFormat(xFormat || show)
      .tickSizeInner(top - bottom).tickSizeOuter(0).tickPadding(9));
  const zeros = [];
  if (y[0] <= 0 && y[1] >= 0) zeros.push([left, right, scaleY(0), scaleY(0)]);
  if (x[0] <= 0 && x[1] >= 0) zeros.push([scaleX(0), scaleX(0), top, bottom]);
  layer(svg, "zeros").selectAll("line").data(zeros).join("line").attr("class", "zero-line")
    .attr("x1", d => d[0]).attr("x2", d => d[1]).attr("y1", d => d[2]).attr("y2", d => d[3]);
  const names = layer(svg, "names").selectAll("text").data([yLabel, xLabel]).join("text").text(d => d);
  names.filter((_, i) => i === 0).attr("x", 2).attr("y", 14);
  names.filter((_, i) => i === 1).attr("x", right).attr("y", height - 6).attr("text-anchor", "end");
  return { x: scaleX, y: scaleY, left, right, top, bottom };
}

// Text with a halo in the background color, readable over grid lines.
export function halo(selection) {
  return selection.attr("paint-order", "stroke").attr("stroke", "var(--bg-color)")
    .attr("stroke-width", 5).attr("stroke-linejoin", "round");
}

// Arrowheads take the color of their line. Safari has no context-stroke, so there each color gets its own arrowhead.
const copiesStroke = CSS.supports("fill", "context-stroke");
const withArrows = new Set();
function paintArrows(svg) {
  svg.selectAll("[marker-start], [marker-end]").each(function () {
    const color = getComputedStyle(this).stroke;
    if (color === "none") return;
    for (const side of ["marker-start", "marker-end"]) {
      const id = this.getAttribute(side)?.match(/#(.+?)(?:--.*)?\)$/)?.[1];
      if (!id) continue;
      const own = `${id}--${color.replace(/\W+/g, "-")}`;
      if (svg.select(`[id="${own}"]`).empty()) {
        svg.select(`#${id}`).clone(true).attr("id", own).select("path").attr("fill", color);
      }
      this.setAttribute(side, `url(#${own})`);
    }
  });
}
// The colors change with the light and dark themes.
if (!copiesStroke) {
  new MutationObserver(() => withArrows.forEach(paintArrows)).observe(document.body, { attributeFilter: ["class"] });
}

export function arrowHead(svg, id) {
  // Figures call this before drawing the lines, so wait until the current drawing ends.
  if (!copiesStroke) {
    withArrows.add(svg);
    queueMicrotask(() => paintArrows(svg));
  }
  if (!svg.select(`#${id}`).empty()) return;
  svg.append("defs").append("marker").attr("id", id).attr("viewBox", "0 0 10 10").attr("refX", 9).attr("refY", 5)
    .attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto-start-reverse")
    .append("path").attr("d", "M0,0L10,5L0,10z").attr("fill", "context-stroke");
}

export const segment = (parent, data) => parent.selectAll("line").data(data).join("line")
  .attr("x1", d => d[0]).attr("y1", d => d[1]).attr("x2", d => d[2]).attr("y2", d => d[3]);

// Hide what a layer draws outside the axes. The id must be unique in the page.
export function clip(svg, axes, id) {
  svg.selectAll("clipPath").data([0]).join("clipPath").attr("id", id).selectAll("rect").data([0]).join("rect")
    .attr("x", axes.left).attr("y", axes.top).attr("width", axes.right - axes.left).attr("height", axes.bottom - axes.top);
  return `url(#${id})`;
}

// Draw y = f(x) over the visible domain, one sample every two pixels or so.
export function curve(parent, axes, f, [from, to] = axes.x.domain()) {
  const count = Math.max(60, Math.round((axes.right - axes.left) / 2));
  const points = d3.range(count + 1).map(i => from + (to - from) * i / count);
  // Values far outside the axes would overflow the SVG path.
  const [low, high] = axes.y.domain(), room = 2 * (high - low);
  const y = x => Math.max(low - room, Math.min(high + room, f(x)));
  return parent.selectAll("path").data([points]).join("path").attr("class", "curve")
    .attr("d", d3.line(x => axes.x(x), x => axes.y(y(x))));
}
