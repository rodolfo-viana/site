import "./dice.js";
import { mount, translate as t } from "./plot.js";

const encoder = t("Codificador", "Encoder");
const decoder = t("Decodificador", "Decoder");
const operations = {
  conv: t("Convolução", "Convolution"),
  pool: "Max pooling",
  join: t("Concatenação", "Concatenation"),
  head: t("Saída 1×1", "1×1 output"),
  up: "Upsampling",
  skip: "Skip connection"
};
const square = side => `${side} × ${side}`;
const channelUnit = t("canais", "channels");
const levelName = depth => t(`nível ${depth + 1}`, `level ${depth + 1}`);

// The bilinear U-Net in the study: train.py, models/unet.py and common_blocks.py
// under disciplinas_2025S2/aprendizado_profundo/artigo/code in mestrado_unesp.
function network() {
  const sizes = [256, 128, 64, 32, 16];
  const encoded = [64, 128, 256, 512, 512];
  const decoded = [64, 64, 128, 256];
  const nodes = [], edges = [], skips = [], order = [];
  let previous;

  function block(kind, depth, side, title, dimensions, detail, incoming) {
    const node = { kind, depth, side, title, dimensions, detail };
    if (previous) {
      const edge = { from: previous, to: node, ...incoming };
      edges.push(edge);
      if (incoming) order.push(edge);
    }
    order.push(node);
    nodes.push(node);
    previous = node;
    return node;
  }

  function doubleConv(depth, side, channels) {
    const stage = depth === 4 ? t("Gargalo", "Bottleneck") : side === "left" ? encoder : decoder;
    for (let i = 0; i < 2; i++) {
      const from = channels[i], to = channels[i + 1];
      const title = t(`${i + 1}ª convolução · ${stage} · ${levelName(depth)}`,
        `Convolution ${i + 1} · ${stage} · ${levelName(depth)}`);
      const dimensions = `${square(sizes[depth])} px · ${from} → ${to} ${channelUnit}`;
      block("conv", depth, side, title, dimensions, t(
        "A convolução 3×3 combina informações de pixels vizinhos. O padding mantém a resolução. Em seguida, o bloco aplica batch normalization e ReLU.",
        "The 3×3 convolution combines information from neighboring pixels. Padding preserves the resolution. Batch normalization and ReLU follow."
      ));
    }
  }

  for (const [depth, size] of sizes.entries()) {
    const input = depth === 0 ? 3 : encoded[depth - 1];
    const side = depth === 4 ? "bottom" : "left";
    if (depth > 0) {
      block("pool", depth, side, `Max pooling · ${levelName(depth - 1)} → ${depth + 1}`,
        `${square(sizes[depth - 1])} → ${square(size)} px · ${input} ${channelUnit}`, t(
          "Em cada canal, escolhe o maior valor de cada janela 2×2. A altura e a largura caem pela metade.",
          "In each channel, it keeps the largest value in each 2×2 window. Height and width are halved."
        ));
    }
    doubleConv(depth, side, [input, encoded[depth], encoded[depth]]);
    skips.push(previous);
  }

  for (let depth = 3; depth >= 0; depth--) {
    const size = sizes[depth], lateral = encoded[depth], up = decoded[depth + 1] ?? encoded[4];
    const dimensions = `${square(size)} px · ${lateral} + ${up} → ${up + lateral} ${channelUnit}`;
    const upsampling = { kind: "up", title: `Upsampling · ${levelName(depth + 1)} → ${depth + 1}`,
      dimensions: `${square(sizes[depth + 1])} → ${square(size)} px · ${up} ${channelUnit}`, detail: t(
        "A interpolação bilinear dobra a altura e a largura dos mapas antes da concatenação. Cada canal é interpolado separadamente.",
        "Bilinear interpolation doubles the height and width of the maps before concatenation. Each channel is interpolated separately."
      ) };
    const join = block("join", depth, "right", `${operations.join} · ${levelName(depth)}`, dimensions, t(
      `Junta os ${lateral} canais da skip connection aos ${up} canais ampliados. Cada pixel passa a reunir informação dos dois caminhos.`,
      `Joins the ${lateral} skip-connection channels with the ${up} upsampled channels. Each pixel now carries information from both paths.`
    ), upsampling);
    const skip = { kind: "skip", from: skips[depth], to: join,
      title: `Skip connection · ${levelName(depth)}`, dimensions: `${square(size)} px · ${lateral} ${channelUnit}`, detail: t(
        "Leva os mapas do codificador diretamente à concatenação na mesma resolução. Assim, o decodificador recebe os detalhes espaciais guardados antes do pooling.",
        "Carries the encoder maps directly to the concatenation at the same resolution. The decoder receives spatial detail saved before pooling."
      ) };
    edges.push(skip);
    order.push(skip);
    doubleConv(depth, "right", [up + lateral, (up + lateral) / 2, decoded[depth]]);
  }
  block("head", 0, "right", t("Projeção de saída 1×1", "1×1 output projection"),
    `${square(256)} px · 64 ${channelUnit} → 1 logit`, t(
      "Combina os 64 canais em um logit por pixel. Na avaliação, a sigmoide converte os logits em probabilidades e o limiar de 0,5 produz a máscara binária.",
      "Combines the 64 channels into one logit per pixel. During evaluation, a sigmoid converts the logits into probabilities and a threshold of 0.5 produces the binary mask."
    ));
  return { nodes, edges, order };
}

mount("unet-architecture", root => {
  const { nodes, edges, order } = network();
  const stages = d3.groups(nodes, d => d.side, d => d.depth);
  root.attr("class", "unet-diagram");
  const svg = root.append("svg").attr("class", "unet-plot").attr("role", "group")
    .attr("aria-label", t("Arquitetura da U-Net", "U-Net architecture"))
    .attr("aria-describedby", "unet-navigation");
  const marker = svg.append("defs").append("marker").attr("id", "unet-arrow")
    .attr("viewBox", "0 0 6 6").attr("refX", 6).attr("refY", 3)
    .attr("markerWidth", 5).attr("markerHeight", 5).attr("orient", "auto");
  marker.append("path").attr("d", "M0,0 L6,3 L0,6 Z");
  const captions = svg.append("g").attr("aria-hidden", "true").selectAll("text")
    .data([encoder, decoder]).join("text").attr("y", "1em").text(d => d);
  const links = svg.append("g").selectAll("g").data(edges).join("g")
    .attr("class", d => d.kind ? `unet-link unet-${d.kind}` : "unet-link");
  const paths = links.append("path").attr("class", "unet-wire").attr("marker-end", "url(#unet-arrow)");
  const inspectedLinks = links.filter(d => d.kind);
  const hitLines = inspectedLinks.append("path").attr("class", "unet-hit-line");
  const blocks = svg.append("g").selectAll("g").data(nodes).join("g")
    .attr("class", d => `unet-block unet-${d.kind}`);
  const targets = blocks.append("rect").attr("class", "unet-hit-box");
  const faces = blocks.append("rect").attr("class", "unet-face");
  const poolSymbol = blocks.filter(d => d.kind === "pool").append("path").attr("class", "unet-symbol");
  const joinSeam = blocks.filter(d => d.kind === "join").append("line").attr("class", "unet-symbol");
  blocks.filter(d => d.kind === "head").append("circle").attr("class", "unet-symbol").attr("r", 2);
  const key = root.append("div").attr("class", "unet-key").attr("aria-hidden", "true");
  for (const [kind, label] of Object.entries(operations)) {
    const item = key.append("span");
    item.append("i").attr("class", `unet-swatch unet-${kind}`)
      .text(({ pool: "⌄", head: "·", skip: "⇢", up: "↑" })[kind] || "");
    item.append("span").text(label);
  }

  const tip = root.append("div").attr("class", "unet-tooltip").attr("role", "tooltip").property("hidden", true);
  const tipTitle = tip.append("div").attr("class", "unet-tip-title");
  const tipSize = tip.append("div").attr("class", "unet-tip-size");
  const tipBody = tip.append("div");
  let active;
  function hide() {
    if (active) active.classList.remove("unet-active");
    active = null;
    tip.property("hidden", true);
  }
  function place() {
    if (!active) return;
    const box = active.getBoundingClientRect(), frame = root.node().getBoundingClientRect();
    const { width, height } = tip.node().getBoundingClientRect();
    const left = Math.max(0, Math.min(box.left - frame.left + (box.width - width) / 2, frame.width - width));
    const top = box.top >= height ? box.top - height : Math.min(box.bottom, Math.max(0, window.innerHeight - height));
    tip.style("left", `${left}px`).style("top", `${top - frame.top}px`);
  }
  function show(event, d) {
    if (event.type === "pointerenter" && event.pointerType === "touch") return;
    hide();
    active = event.currentTarget;
    active.classList.add("unet-active");
    tipTitle.text(d.title);
    tipSize.text(d.dimensions);
    tipBody.text(d.detail);
    tip.property("hidden", false);
    place();
  }
  function leave(event) {
    if (event.pointerType !== "touch" && !tip.node().contains(event.relatedTarget)) hide();
  }
  for (const selection of [blocks, inspectedLinks]) {
    selection.attr("tabindex", d => d === order[0] ? 0 : -1).attr("role", "img")
      .attr("aria-label", d => `${d.title}. ${d.dimensions}. ${d.detail}`)
      .on("pointerenter focus click", show).on("pointerleave", leave).on("blur", hide);
  }
  root.append("span").attr("class", "visually-hidden").attr("id", "unet-navigation")
    .text(t("Use as setas para percorrer a rede. Escape fecha o detalhe.",
      "Use the arrow keys to follow the network. Escape closes the tooltip."));
  const items = new Map([...blocks.nodes(), ...inspectedLinks.nodes()].map(el => [el.__data__, el]));
  svg.on("keydown", event => {
    const index = order.indexOf(d3.select(event.target).datum());
    if (index < 0) return;
    let next;
    switch (event.key) {
      case "ArrowRight": case "ArrowDown": next = Math.min(index + 1, order.length - 1); break;
      case "ArrowLeft": case "ArrowUp": next = Math.max(index - 1, 0); break;
      case "Home": next = 0; break;
      case "End": next = order.length - 1; break;
      case "Enter": case " ": event.preventDefault(); show({ currentTarget: event.target }, order[index]); return;
      default: return;
    }
    event.preventDefault();
    items.get(order[next]).focus();
  });
  svg.on("focusin", event => {
    if (!items.has(d3.select(event.target).datum())) return;
    svg.select('[tabindex="0"]').attr("tabindex", -1);
    d3.select(event.target).attr("tabindex", 0);
  });
  tip.on("pointerleave", event => { if (event.pointerType !== "touch" && !active?.contains(event.relatedTarget)) hide(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") hide(); });
  document.addEventListener("pointerdown", event => {
    if (active && !active.contains(event.target) && !tip.node().contains(event.target)) hide();
  });

  function draw(width, height) {
    const em = parseFloat(getComputedStyle(svg.node()).fontSize);
    if (width <= 0 || height <= 0) return;
    const margin = 0.8 * em;
    const xs = d3.scaleLinear().domain([0, 1]).range([margin, width - margin]);
    const ys = d3.scaleLinear().domain([0, 4]).range([3.85 * em, height - 1.9 * em]);
    // The arms converge toward the bottleneck. Reserve room for the last block and its touch target.
    const leftStarts = [0.01, 0.037, 0.135, 0.235];
    const rightStarts = [0.842, 0.798, 0.704, 0.605];
    for (const [side, levels] of stages) {
      for (const [depth, group] of levels) {
        const w = Math.min(em * (0.65 + depth * 0.26), width * (0.034 + depth * 0.004));
        const h = em * (3.25 - depth * 0.32);
        const gap = Math.max(w + 6, Math.min(width * 0.089, (1.55 + depth * 0.26) * em));
        let first = width / 2 - gap;
        if (side === "left") first = xs(leftStarts[depth]);
        if (side === "right") first = Math.min(xs(rightStarts[depth]), width - margin - (group.length - 1) * gap);
        group.forEach((node, index) => Object.assign(node, {
          x: first + index * gap, y: ys(depth), w, h, hit: Math.min(gap - 2, Math.max(24, w + 5))
        }));
      }
    }
    captions.attr("x", (_, i) => i ? width : 0).attr("text-anchor", (_, i) => i ? "end" : "start");
    for (const edge of edges) {
      const { from, to } = edge;
      if (from.depth === to.depth) {
        edge.path = `M${from.x + from.w / 2},${from.y}H${to.x - to.w / 2}`;
      } else {
        const sign = Math.sign(to.depth - from.depth);
        const y1 = from.y + sign * from.h / 2, y2 = to.y - sign * to.h / 2;
        edge.path = `M${from.x},${y1}V${(y1 + y2) / 2}H${to.x}V${y2}`;
      }
    }
    paths.attr("d", d => d.path);
    hitLines.attr("d", d => d.path);
    blocks.attr("transform", d => `translate(${d.x},${d.y})`);
    targets.attr("x", d => -d.hit / 2).attr("y", d => -d.h / 2).attr("width", d => d.hit).attr("height", d => d.h);
    faces.attr("x", d => -d.w / 2).attr("y", d => -d.h / 2).attr("width", d => d.w).attr("height", d => d.h);
    poolSymbol.attr("d", d => `M${-d.w / 4},-2l${d.w / 4},4l${d.w / 4},-4`);
    joinSeam.attr("y1", d => -d.h / 2).attr("y2", d => d.h / 2);
    place();
  }
  new ResizeObserver(([entry]) => draw(entry.contentRect.width, entry.contentRect.height)).observe(svg.node());
});
