// Interactive figures for the lesson on matrices that move space.
import {
  arrowHead, canvas, choices, clip, controls, equals, figure, format, halo, hint, layer, plane, reading, segment,
  slider, t, wrap, draggable
} from "./lesson-kit.js";

// A vector written as in the text: (3; 1) in Portuguese, (3, 1) in English.
const pair = ([x, y], digits = 2) => `(${format(x, digits)}${t(";", ",")} ${format(y, digits)})`;
// A matrix is kept as [a, b, c, d], with rows (a, b) and (c, d). Its columns are (a, c) and (b, d).
const apply = ([a, b, c, d], [x, y]) => [a * x + b * y, c * x + d * y];
const outline = points => `M${points.map(point => point.join(",")).join("L")}Z`;
const INK = "color: var(--text-color)", PALE = "color: var(--text-pale-color)";

// The letter F inside a box. It has no symmetry, so a mirrored copy is easy to tell from a turned one.
const letter = (x, y, width, height) => [[0, 0], [0.36, 0], [0.36, 0.45], [0.8, 0.45], [0.8, 0.65], [0.36, 0.65], [0.36, 0.8], [1, 0.8], [1, 1], [0, 1]]
  .map(([u, v]) => [x + u * width, y + v * height]);

// The kit's plane keeps 30 px above and 44 px below the drawing. These figures keep 36 px on the left and 14 on the right.
const LEFT = 36, SIDES = LEFT + 14, FRAME = 74;
// One unit has the same length on both axes: the y range is fixed and the x range grows with the width.
const squareHeight = (x, y, tallest) => width => Math.min(tallest, (width - SIDES) * (y[1] - y[0]) / (x[1] - x[0]) + FRAME);
function squarePlane(svg, width, height, x, y) {
  const unit = (height - FRAME) / (y[1] - y[0]), extra = Math.max(0, (width - SIDES) / unit - (x[1] - x[0])) / 2;
  const domain = [x[0] - extra, x[1] + extra], whole = ([low, high]) => d3.range(Math.ceil(low), Math.floor(high) + 1);
  return plane(svg, width, height, { x: domain, y, xTicks: whole(domain), yTicks: whole(y), left: LEFT });
}

// A rough box around a label, [left, top, right, bottom], good enough to keep two labels apart.
function around({ x, y, text, anchor }) {
  const width = 6.8 * text.length + 6, left = anchor === "end" ? x - width : anchor === "middle" ? x - width / 2 : x;
  return [left, y - 14, left + width, y + 5];
}
const touching = (p, q) => p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3];

figure("grade", root => {
  const presets = [
    { label: "Original", matrix: [1, 0, 0, 1] },
    { label: t("Esticar", "Stretch"), matrix: [2, 0, 0, 1] },
    { label: t("Espelhar", "Mirror"), matrix: [-1, 0, 0, 1] },
    { label: t("Inclinar", "Slant"), matrix: [1, 1, 0, 1] },
    { label: t("Girar 90°", "Rotate 90°"), matrix: [0, -1, 1, 0] },
    { label: t("Achatar", "Flatten"), matrix: [1, 0, 0, 0] }
  ];
  const start = 3, matrix = [...presets[start].matrix], probe = [2, 1], shape = letter(0.5, 0.5, 1.25, 2);
  const x = [-4.5, 4.5], y = [-3.5, 3.5], reach = 14;
  // The sliders go down the first column and then down the second one.
  const places = [0, 2, 1, 3], names = t(
    ["Coluna 1, cima", "Coluna 1, baixo", "Coluna 2, cima", "Coluna 2, baixo"],
    ["Column 1, upper", "Column 1, lower", "Column 2, upper", "Column 2, lower"]);
  hint(root, t("A grade clara é o plano antes da matriz, e a escura, depois. As duas setas são as colunas. Escolha um botão ou mude os quatro números.",
    "The pale grid is the plane before the matrix, and the dark one, after. The two arrows are the columns. Pick a button or change the four numbers."));
  const panel = controls(root);
  choices(panel, t("Movimento", "Move"), presets, option => {
    matrix.splice(0, 4, ...option.matrix);
    sliders.forEach((control, i) => { control.value = matrix[places[i]]; });
    update();
  }, start);
  const sliders = names.map((label, i) => slider(panel, {
    label, min: -2, max: 2, step: 0.1, value: matrix[places[i]], show: value => format(value, 1),
    onInput: value => {
      matrix[places[i]] = value;
      root.selectAll(".lesson-choices button").attr("aria-pressed", false);
      update();
    }
  }));
  const redraw = canvas(root, t("A grade, a letra F e o ponto (2; 1), antes e depois da matriz", "The grid, the letter F and the point (2, 1), before and after the matrix"),
    squareHeight(x, y, 430), (svg, width, height) => {
      arrowHead(svg, "ponta-grade");
      const axes = squarePlane(svg, width, height, x, y), cut = clip(svg, axes, "recorte-grade");
      const pixel = ([px, py]) => [axes.x(px), axes.y(py)], moved = point => pixel(apply(matrix, point));
      const lines = d3.range(-reach, reach + 1).flatMap(i => [[[i, -reach], [i, reach]], [[-reach, i], [reach, i]]]);
      segment(layer(svg, "moved-grid").attr("clip-path", cut), lines.map(([from, to]) => [...moved(from), ...moved(to)]))
        .attr("class", "segment").attr("style", "stroke: var(--text-color); stroke-width: 1.2; opacity: 0.5");
      layer(svg, "before").attr("clip-path", cut).selectAll("path").data([shape.map(pixel)]).join("path")
        .attr("class", "guide").attr("style", `${PALE}; stroke-width: 1.5`).attr("d", outline);
      layer(svg, "after").attr("clip-path", cut).selectAll("path").data([shape.map(moved)]).join("path")
        .attr("class", "box").attr("style", INK).attr("d", outline);
      // An arrow with no length is left out: its head would have no direction.
      const columns = [[matrix[0], matrix[2]], [matrix[1], matrix[3]]].map((tip, i) => ({ tip, i, size: Math.hypot(...tip) }));
      layer(svg, "columns").selectAll("line").data(columns.filter(d => d.size > 0)).join("line")
        .attr("class", d => `segment ${d.i ? "accent" : "main"}`).attr("style", "stroke-width: 3.5").attr("marker-end", "url(#ponta-grade)")
        .attr("x1", axes.x(0)).attr("y1", axes.y(0)).attr("x2", d => axes.x(d.tip[0])).attr("y2", d => axes.y(d.tip[1]));
      // The point (2; 1) and its image, which is drawn only when it falls inside the frame.
      const target = apply(matrix, probe), [low, high] = axes.x.domain(), [tx, ty] = pixel(target);
      const inside = target[0] >= low && target[0] <= high && target[1] >= y[0] && target[1] <= y[1];
      // Labels are placed one at a time. Each takes the first spot that stays in the frame and off the dots and the labels already there.
      const taken = [pixel(probe), ...(inside ? [[tx, ty]] : [])].map(([px, py]) => [px - 8, py - 8, px + 8, py + 8]), labels = [];
      const side = value => value < -0.3 ? "end" : value > 0.3 ? "start" : "middle";
      const place = (text, tone, spots) => {
        const options = spots.map(([px, py, anchor]) => ({ text, tone, x: px, y: py, anchor }));
        const free = option => {
          const box = around(option);
          return box[0] >= axes.left && box[2] <= axes.right && box[1] >= axes.top && box[3] <= axes.bottom && !taken.some(other => touching(box, other));
        };
        const chosen = options.find(free) || options[0];
        labels.push(chosen);
        taken.push(around(chosen));
      };
      // Each column carries its coordinates just past its tip, or beside the tip when that spot is taken.
      columns.forEach(({ tip, i, size }) => {
        const [ux, uy] = size > 0 ? [tip[0] / size, -tip[1] / size] : [-0.7, 0.7], [px, py] = pixel(tip);
        place(pair(tip), i ? "accent" : "main", [[px + 16 * ux, py + 16 * uy + 5, side(ux)], [px - 20 * uy, py + 20 * ux + 5, side(-uy)],
          [px + 20 * uy, py - 20 * ux + 5, side(uy)], [px - 16 * ux, py - 16 * uy + 5, side(-ux)]]);
      });
      if (inside) place(pair(target), "", [[10, -9, "start"], [-10, -9, "end"], [10, 20, "start"], [-10, 20, "end"], [0, -18, "middle"], [0, 30, "middle"],
        [10, -32, "start"], [-10, -32, "end"]].map(([dx, dy, anchor]) => [tx + dx, ty + dy, anchor]));
      layer(svg, "probe-before").selectAll("circle").data([probe]).join("circle").attr("r", 4.5)
        .attr("style", "fill: var(--text-pale-color)").attr("cx", d => axes.x(d[0])).attr("cy", d => axes.y(d[1]));
      layer(svg, "probe-after").attr("style", INK).selectAll("circle").data(inside ? [target] : []).join("circle")
        .attr("class", "dot").attr("r", 6).attr("cx", tx).attr("cy", ty);
      halo(layer(svg, "labels").selectAll("text").data(labels).join("text").attr("class", d => `strong ${d.tone}`)
        .attr("style", d => d.tone ? "fill: currentColor" : null).attr("x", d => d.x).attr("y", d => d.y)
        .attr("text-anchor", d => d.anchor).text(d => d.text));
    });
  const result = reading(root);
  function update() {
    redraw();
    const [a, b, c, d] = matrix;
    result.text(t(
      `Matriz de linhas ${pair([a, b])} e ${pair([c, d])}. A seta ${pair([1, 0])} vai para ${pair([a, c])}, a seta ${pair([0, 1])} vai para ${pair([b, d])} ` +
      `e o ponto ${pair(probe)} vai para ${pair(apply(matrix, probe))}.`,
      `Matrix with rows ${pair([a, b])} and ${pair([c, d])}. The arrow ${pair([1, 0])} goes to ${pair([a, c])}, the arrow ${pair([0, 1])} goes to ${pair([b, d])} ` +
      `and the point ${pair(probe)} goes to ${pair(apply(matrix, probe))}.`));
  }
  update();
});

figure("determinante", root => {
  const columns = [[3, 1], [1, 2]], low = -2, high = 3, shape = letter(0.25, 0.15, 0.5, 0.7);
  const snap = value => Math.max(low, Math.min(high, Math.round(value * 2) / 2));
  const x = [-2.5, 4.5], y = [-2.5, 4.5];
  // With four positive numbers and a positive determinant, the parallelogram sits in a rectangle with six pieces left over.
  function leftovers() {
    const [[a, c], [b, d]] = columns;
    if (!(a > 0 && b > 0 && c > 0 && d > 0 && a * d - b * c > 0)) return [];
    return [
      { points: [[0, 0], [a, 0], [a, c]], area: a * c / 2 },
      { points: [[a, 0], [a + b, 0], [a + b, c], [a, c]], area: b * c },
      { points: [[a, c], [a + b, c], [a + b, c + d]], area: b * d / 2 },
      { points: [[0, 0], [b, d], [0, d]], area: b * d / 2 },
      { points: [[0, d], [b, d], [b, c + d], [0, c + d]], area: b * c },
      { points: [[b, d], [b, c + d], [a + b, c + d]], area: a * c / 2 }
    ];
  }
  hint(root, t("Arraste as pontas das duas setas, que são as colunas da matriz. No teclado, use Tab para escolher uma ponta e as setas para mover.",
    "Drag the tips of the two arrows, which are the columns of the matrix. On a keyboard, use Tab to pick a tip and the arrow keys to move it."));
  const redraw = canvas(root, t("As duas colunas, o paralelogramo e as sobras do retângulo", "The two columns, the parallelogram and the leftovers of the rectangle"),
    squareHeight(x, y, 440), (svg, width, height) => {
      const axes = squarePlane(svg, width, height, x, y), cut = clip(svg, axes, "recorte-determinante");
      const pixel = ([px, py]) => [axes.x(px), axes.y(py)], unit = axes.x(1) - axes.x(0);
      const [[a, c], [b, d]] = columns, matrix = [a, b, c, d], pieces = leftovers();
      layer(svg, "pieces").attr("clip-path", cut).attr("style", PALE).selectAll("path").data(pieces).join("path")
        .attr("class", "box").attr("d", piece => outline(piece.points.map(pixel)));
      layer(svg, "area").attr("clip-path", cut).selectAll("path").data([[[0, 0], [a, c], [a + b, c + d], [b, d]]]).join("path")
        .attr("class", "box main").attr("d", corners => outline(corners.map(pixel)));
      layer(svg, "letter").attr("clip-path", cut).selectAll("path").data([shape]).join("path")
        .attr("class", "box").attr("style", INK).attr("d", points => outline(points.map(point => pixel(apply(matrix, point)))));
      // The area of a piece is written inside it when there is room. A triangle has half the room of its box.
      const named = pieces.map(piece => {
        const xs = piece.points.map(point => point[0]), ys = piece.points.map(point => point[1]), text = format(piece.area);
        const room = (piece.points.length === 3 ? 0.5 : 1) * (d3.max(xs) - d3.min(xs)) * unit, rise = (d3.max(ys) - d3.min(ys)) * unit;
        return { text, x: axes.x(d3.mean(xs)), y: axes.y(d3.mean(ys)) + 4, fits: room >= 6.8 * text.length + 8 && rise >= 36 };
      }).filter(piece => piece.fits);
      layer(svg, "piece-areas").attr("clip-path", cut).selectAll("text").data(named).join("text").attr("class", "muted")
        .attr("text-anchor", "middle").attr("x", piece => piece.x).attr("y", piece => piece.y).text(piece => piece.text);
      layer(svg, "columns").selectAll("line").data(columns).join("line").attr("class", (_, i) => `segment ${i ? "accent" : "main"}`)
        .attr("style", "stroke-width: 3.5").attr("x1", axes.x(0)).attr("y1", axes.y(0)).attr("x2", tip => axes.x(tip[0])).attr("y2", tip => axes.y(tip[1]));
      const handles = layer(svg, "handles").selectAll("g").data(columns).join(enter => {
        const group = enter.append("g").attr("class", (_, i) => `handle ${i ? "accent" : "main"}`).attr("tabindex", 0).attr("role", "slider");
        group.append("circle").attr("class", "hit").attr("r", 22);
        group.append("circle").attr("class", "dot").attr("r", 9);
        return group;
      });
      handles.attr("transform", tip => `translate(${pixel(tip)})`)
        .attr("aria-label", (_, i) => i ? t("Ponta da segunda coluna", "Tip of the second column") : t("Ponta da primeira coluna", "Tip of the first column"))
        .attr("aria-valuemin", low).attr("aria-valuemax", high).attr("aria-valuenow", tip => tip[0]).attr("aria-valuetext", tip => pair(tip));
      const move = (tip, px, py) => {
        tip[0] = snap(px);
        tip[1] = snap(py);
        update();
      };
      draggable(svg, handles, tip => ({ x: axes.x(tip[0]), y: axes.y(tip[1]) }),
        (x, y, tip) => move(tip, axes.x.invert(x), axes.y.invert(y)));
      handles.on("keydown", (event, tip) => {
        const by = { ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] }[event.key];
        if (!by) return;
        event.preventDefault();
        move(tip, tip[0] + by[0], tip[1] + by[1]);
      });
    });
  const result = reading(root);
  function update() {
    redraw();
    const [[a, c], [b, d]] = columns, det = a * d - b * c, size = format(Math.abs(det)), pieces = leftovers();
    const head = `${t("Colunas", "Columns")} ${pair([a, c])} ${t("e", "and")} ${pair([b, d])}. ` +
      `${t("Determinante", "Determinant")}: ${wrap(a)} · ${wrap(d)} − ${wrap(b)} · ${wrap(c)} = ${format(det)}.`;
    const whole = format((a + b) * (c + d)), spare = format(d3.sum(pieces, piece => piece.area));
    const tail = det === 0 ? t("O paralelogramo fechou, e não sobra área nenhuma.", "The parallelogram has closed, and no area is left.")
      : det < 0 ? t(`A área é multiplicada por ${size}, e a figura sai espelhada: o F fica do avesso.`,
        `Areas are multiplied by ${size}, and the figure comes out mirrored: the F is backwards.`)
        : pieces.length ? t(`O retângulo em volta tem área ${whole}, as sobras somam ${spare} e o paralelogramo fica com ${size}.`,
          `The rectangle around it has area ${whole}, the leftovers add up to ${spare} and the parallelogram is left with ${size}.`)
          : t(`A área é multiplicada por ${size}.`, `Areas are multiplied by ${size}.`);
    result.text(`${head} ${tail}`);
  }
  update();
});

figure("posto", root => {
  // Sixteen orders, from 0 to 3 trays of bread and of cake. The four with 3 trays in all are marked.
  const bread = [3, 1], orders = d3.range(4).flatMap(loaves => d3.range(4).map(cakes => ({ loaves, cakes, marked: loaves + cakes === 3 })));
  // The cake recipe goes from (1; 2) to the bread recipe, (3; 1).
  let blend = 0;
  const cake = () => [1 + 2 * blend, 2 - blend];
  const lists = () => orders.map(order => ({
    ...order, flour: order.loaves * bread[0] + order.cakes * cake()[0], eggs: order.loaves * bread[1] + order.cakes * cake()[1]
  }));
  const key = list => `${list.flour.toFixed(6)} ${list.eggs.toFixed(6)}`;
  const isWide = width => width >= 620;
  hint(root, t("Cada ponto do quadro Encomendas vira um ponto do quadro Listas. Em destaque, as quatro encomendas com 3 fornadas ao todo. As setas são as duas colunas da matriz.",
    "Each dot in the Orders panel becomes a dot in the Lists panel. Highlighted: the four orders with 3 trays in all. The arrows are the two columns of the matrix."));
  slider(controls(root), {
    label: t("Receita do bolo", "Cake recipe"), min: 0, max: 1, step: 0.05, value: blend, show: value => pair([1 + 2 * value, 2 - value]),
    onInput: value => {
      blend = value;
      update();
    }
  });
  const redraw = canvas(root, t("As 16 encomendas e as listas de farinha e ovos que elas geram", "The 16 orders and the lists of flour and eggs they produce"),
    width => isWide(width) ? 330 : 540, (svg, width, height) => {
      arrowHead(svg, "ponta-posto");
      const wide = isWide(width), gap = wide ? 28 : 12, firstWidth = wide ? 300 : width, firstHeight = wide ? height : 230;
      const secondWidth = wide ? width - firstWidth - gap : width, secondHeight = wide ? height : height - firstHeight - gap;
      const first = layer(svg, "orders"), second = layer(svg, "lists").attr("transform", wide ? `translate(${firstWidth + gap},0)` : `translate(0,${firstHeight + gap})`);
      const counts = d3.range(4);
      const grid = plane(first, firstWidth, firstHeight, {
        x: [-0.5, 3.5], y: [-0.5, 3.5], xTicks: counts, yTicks: counts, left: 30,
        xLabel: t("fornadas de pão", "trays of bread"), yLabel: t("fornadas de bolo", "trays of cake")
      });
      const axes = plane(second, secondWidth, secondHeight, {
        x: [0, 19], y: [0, 10], xTicks: d3.range(0, 19, 3), yTicks: d3.range(0, 11, 2), left: 30,
        xLabel: t("farinha (kg)", "flour (kg)"), yLabel: t("ovos", "eggs")
      });
      const titles = [[first, grid, t("Encomendas", "Orders")], [second, axes, t("Listas", "Lists")]];
      titles.forEach(([panel, frame, title]) => layer(panel, "title").selectAll("text").data([title]).join("text")
        .attr("class", "strong").attr("x", frame.right).attr("y", 14).attr("text-anchor", "end").text(title));
      const tone = order => `dot ${order.marked ? "accent" : "main"}`, byMark = (p, q) => p.marked - q.marked;
      layer(first, "dots").selectAll("circle").data(orders).join("circle").attr("class", tone).attr("r", 6.5)
        .attr("cx", order => grid.x(order.loaves)).attr("cy", order => grid.y(order.cakes));
      // The two columns, drawn as arrows that stop just short of the dots they point at.
      const tips = [bread, cake()].map(([px, py]) => {
        const dx = axes.x(px) - axes.x(0), dy = axes.y(py) - axes.y(0), length = Math.hypot(dx, dy), short = (length - 10) / length;
        return [axes.x(0), axes.y(0), axes.x(0) + dx * short, axes.y(0) + dy * short];
      });
      segment(layer(second, "columns"), tips).attr("class", "segment").attr("style", "stroke: var(--text-color); stroke-width: 2")
        .attr("marker-end", "url(#ponta-posto)");
      const all = lists().sort(byMark);
      layer(second, "dots").selectAll("circle").data(all).join("circle").attr("class", tone).attr("r", 6.5)
        .attr("cx", list => axes.x(list.flour)).attr("cy", list => axes.y(list.eggs));
      // Lists that fall on the same spot get a count, and the two recipes share one label when they meet.
      const same = blend === 1, [cakeFlour, cakeEggs] = cake();
      const stacked = d3.groups(all, key).filter(([, group]) => group.length > 1)
        .map(([, group]) => ({ text: `×${group.length}`, x: axes.x(group[0].flour) + 9, y: axes.y(group[0].eggs) - 12, anchor: "start", tone: "muted" }));
      const recipes = same
        ? [{ text: t("pão = bolo", "bread = cake"), x: axes.x(bread[0]) + 11, y: axes.y(bread[1]) + 5, anchor: "start", tone: "strong" }]
        : [{ text: t("pão", "bread"), x: axes.x(bread[0]) + 11, y: axes.y(bread[1]) + 5, anchor: "start", tone: "strong" },
          { text: t("bolo", "cake"), x: axes.x(cakeFlour) + 11, y: axes.y(cakeEggs) + 5, anchor: "start", tone: "strong" }];
      halo(layer(second, "labels").selectAll("text").data([...stacked, ...recipes]).join("text").attr("class", d => d.tone)
        .attr("x", d => d.x).attr("y", d => d.y).attr("text-anchor", d => d.anchor).text(d => d.text));
    });
  const result = reading(root);
  function update() {
    redraw();
    const [flour, eggs] = cake(), det = bread[0] * eggs - flour * bread[1], different = new Set(lists().map(key)).size;
    const count = different < orders.length
      ? t(`As 16 encomendas dão só ${different} listas diferentes, todas em uma reta. Posto 1.`,
        `The 16 orders give only ${different} different lists, all on one line. Rank 1.`)
      : t("As 16 encomendas dão 16 listas diferentes. Posto 2.", "The 16 orders give 16 different lists. Rank 2.");
    result.text(`${t("Receita do bolo", "Cake recipe")}: ${pair([flour, eggs])}. ${t("Determinante", "Determinant")}: ` +
      `${format(bread[0])} · ${wrap(eggs)} − ${wrap(flour)} · ${format(bread[1])} ${equals(det)} ${format(det)}. ${count}`);
  }
  update();
});
