import {
  arrowHead, button, canvas, choices, controls, curve, duration, equals, figure, format, halo, hint, layer, plane, reading, segment, slider, t, wrap
} from "./lesson-kit.js";

// A point written as in the text: (0,87; 0,5) in Portuguese, (0.87, 0.5) in English.
const pair = (x, y, digits = 2) => `(${format(x, digits)}${t(";", ",")} ${format(y, digits)})`;
// "= 0,5" or "≈ 0,87".
const about = (value, digits = 2) => `${equals(value, digits)} ${format(value, digits)}`;
const INK = "stroke: var(--text-color)", MAIN = "stroke: var(--lesson-main)", PALE = "stroke: var(--text-pale-color)";
// Sine is always drawn in the main color and cosine in the accent color, labels included.
const SINE = "fill: var(--lesson-main)", COSINE = "fill: var(--lesson-accent)";
const radians = degrees => degrees * Math.PI / 180;
// Sine and cosine of an angle in degrees. Multiples of 90° give an exact 0 instead of something like 1e-16.
const tidy = value => (Math.abs(value) < 1e-12 ? 0 : value);
const cos = degrees => tidy(Math.cos(radians(degrees))), sin = degrees => tidy(Math.sin(radians(degrees)));

// Labels in pixels, [x, y, text, anchor, style], over a halo so that lines do not cross the letters.
const plain = (parent, list, tone = "strong") => parent.selectAll("text").data(list).join("text").attr("class", tone)
  .attr("x", d => d[0]).attr("y", d => d[1]).attr("text-anchor", d => d[3] || "middle").attr("dominant-baseline", "middle")
  .attr("style", d => d[4] || null).text(d => d[2]);
const labels = (parent, list, tone) => halo(plain(parent, list, tone));

figure("roda", root => {
  const views = [{ label: t("coordenadas", "coordinates"), kind: "point" }, { label: t("velocidade", "velocity"), kind: "speed" }];
  const WIDE = 600, STACK = 300, idle = t("Girar uma volta", "Spin one turn");
  let view = views[0], angle = 30, timer = null;
  hint(root, t("Mude o ângulo ou aperte o botão para o ponto dar uma volta. O controle vai de −360° a 720°, que são duas voltas.",
    "Change the angle or press the button to send the point around once. The slider goes from −360° to 720°, which is two turns."));
  const turn = slider(controls(root), {
    label: t("Ângulo θ", "Angle θ"), min: -360, max: 720, step: 15, value: angle, show: v => `${format(v)}°`,
    onInput: value => { halt(); angle = value; update(); }
  });
  const bar = controls(root);
  choices(bar, t("Mostrar", "Show"), views, next => { view = next; update(); });
  const play = button(bar, idle, () => (timer ? stop() : start()));

  const redraw = canvas(root, t("Um ponto no círculo unitário e as curvas do seno e do cosseno", "A point on the unit circle and the curves of sine and cosine"),
    width => (width >= WIDE ? 330 : STACK + 230), (svg, width, height) => {
      arrowHead(svg, "ponta-roda");
      // Side by side, one unit measures the same in the circle and in the plot, so the height carries straight across.
      const wide = width >= WIDE, tall = wide ? height : 230, unit = wide ? (tall - 74) / 3 : Math.min(85, (width / 2 - 48) / Math.SQRT2);
      const cx = wide ? 150 : width / 2, cy = wide ? 30 + 1.5 * unit : STACK / 2;
      const c = cos(angle), s = sin(angle), px = cx + c * unit, py = cy - s * unit, speed = view.kind === "speed";

      const wave = layer(svg, "wave").attr("transform", wide ? null : `translate(0,${STACK})`);
      const axes = plane(wave, width, tall, {
        x: [-360, 720], y: [-1.5, 1.5], xLabel: t("ângulo θ", "angle θ"), yLabel: "", xTicks: d3.range(-360, 721, wide ? 180 : 360), yTicks: [-1, 0, 1],
        xFormat: value => `${format(value)}°`, left: wide ? 330 : 40
      });
      const wx = axes.x(angle), ws = axes.y(s), wc = axes.y(c), zero = axes.y(0);
      segment(layer(wave, "now"), [[wx, axes.top, wx, axes.bottom]]).attr("class", "guide").attr("style", `${PALE}; stroke-width: 1.25`);
      curve(layer(wave, "cosine").attr("class", "accent"), axes, cos).attr("style", "stroke-width: 1.75");
      curve(layer(wave, "sine").attr("class", "main"), axes, sin);
      segment(layer(wave, "value"), [[wx, zero, wx, speed ? wc : ws]]).attr("class", speed ? "segment accent" : "segment main").attr("style", "stroke-width: 3.5");
      // The tangent to the sine curve: its slope per radian is the cosine.
      const reach = 50, rise = c * radians(reach);
      segment(layer(wave, "tangent"), speed ? [[axes.x(angle - reach), axes.y(s - rise), axes.x(angle + reach), axes.y(s + rise)]] : [])
        .attr("class", "segment").attr("style", `${INK}; stroke-width: 3`);
      layer(wave, "dots").selectAll("circle").data([[wc, "accent"], [ws, "main"]]).join("circle").attr("class", d => `dot ${d[1]}`)
        .attr("r", 5.5).attr("cx", wx).attr("cy", d => d[0]);
      labels(layer(wave, "legend"), [[axes.left + 4, 15, "sin θ", "start", SINE], [axes.left + 62, 15, "cos θ", "start", COSINE]]);
      // The height of the point carried to the plot. The line skips the numbers of the vertical axis.
      segment(layer(svg, "link"), wide && !speed ? [[px, py, axes.left - 34, py], [axes.left, ws, wx, ws]] : [])
        .attr("class", "guide").attr("style", `${PALE}; stroke-width: 1.25`);

      const dial = layer(svg, "dial"), edge = 1.45 * unit;
      segment(layer(dial, "cross"), [[cx - edge, cy, cx + edge, cy], [cx, cy - edge, cx, cy + edge]]).attr("class", "zero-line");
      layer(dial, "rim").selectAll("circle").data([0]).join("circle").attr("class", "curve").attr("style", `${INK}; stroke-width: 1.5`)
        .attr("cx", cx).attr("cy", cy).attr("r", unit);
      // The angle as a coil that widens a little with each turn, so that 390° does not look like 30°.
      const total = radians(angle), steps = Math.max(2, Math.ceil(Math.abs(angle) / 6));
      const coilRadius = a => (0.2 + 0.035 * Math.abs(a) / (2 * Math.PI)) * unit;
      const coil = d3.range(steps + 1).map(i => total * i / steps).map(a => [cx + coilRadius(a) * Math.cos(a), cy - coilRadius(a) * Math.sin(a)]);
      layer(dial, "coil").selectAll("path").data(Math.abs(angle) >= 10 ? [coil] : []).join("path").attr("class", "curve")
        .attr("style", `${PALE}; stroke-width: 1.75`).attr("marker-end", "url(#ponta-roda)").attr("d", d3.line());
      segment(layer(dial, "radius"), [[cx, cy, px, py]]).attr("class", "segment").attr("style", `${INK}; stroke-width: 2`);
      segment(layer(dial, "cosine"), speed ? [] : [[cx, cy, px, cy]]).attr("class", "segment accent").attr("style", "stroke-width: 3.5");
      segment(layer(dial, "sine"), speed ? [] : [[px, cy, px, py]]).attr("class", "segment main").attr("style", "stroke-width: 3.5");
      // The velocity is the radius turned a quarter turn: (−sin θ; cos θ), drawn with its two components.
      const tx = px - s * unit, ty = py - c * unit;
      segment(layer(dial, "across"), speed && Math.abs(s) > 1e-9 ? [[px, py, tx, py]] : []).attr("class", "guide").attr("style", MAIN);
      segment(layer(dial, "upward"), speed && Math.abs(c) > 1e-9 ? [[tx, py, tx, ty]] : []).attr("class", "guide accent");
      segment(layer(dial, "velocity"), speed ? [[px, py, tx, ty]] : []).attr("class", "segment").attr("style", `${INK}; stroke-width: 3`)
        .attr("marker-end", "url(#ponta-roda)");
      layer(dial, "point").selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("style", "color: var(--text-color)")
        .attr("r", 6).attr("cx", px).attr("cy", py);

      // The ±1 marks sit on the side of the axis that the sine segment leaves free.
      const below = s >= 0 ? 14 : -13;
      labels(layer(dial, "ticks"), [[cx + unit + 5, cy + below, "1", "start"], [cx - unit - 5, cy + below, "−1", "end"]], "muted");
      const names = [];
      if (Math.abs(angle) >= 30) {
        // θ goes inside the opening. Past half a turn it takes a fixed direction, away from the radius.
        const turned = ((angle % 360) + 360) % 360, sign = angle < 0 ? -1 : 1;
        const apart = d => Math.abs(((sign * d - turned + 540) % 360) - 180);
        const toward = Math.abs(angle) <= 120 ? angle / 2 : sign * [60, 25, 95].find(d => apart(d) > 22);
        const far = coilRadius(total) + (Math.abs(angle) < 60 ? 22 : 14);
        names.push([cx + far * cos(toward), cy - far * sin(toward), "θ"]);
      }
      if (!speed) {
        if (Math.abs(c) >= 0.2) names.push([cx + c * unit / 2, cy + (s >= 0 ? 15 : -14), "cos θ", "middle", COSINE]);
        if (Math.abs(s) >= 0.2) names.push([px + (c >= 0 ? 9 : -9), cy - s * unit / 2, "sin θ", c >= 0 ? "start" : "end", SINE]);
      } else {
        if (Math.abs(s) >= 0.25) names.push([px - s * unit / 2, py + (c >= 0 ? 14 : -13), "−sin θ", "middle", SINE]);
        if (Math.abs(c) >= 0.25) names.push([tx + (s >= 0 ? -8 : 8), py - c * unit / 2, "cos θ", s >= 0 ? "end" : "start", COSINE]);
      }
      labels(layer(dial, "names"), names);
    });

  const result = reading(root);
  function halt() {
    if (!timer) return;
    timer.stop();
    timer = null;
    play.text(idle);
  }
  // Stopping in the middle of a turn leaves the angle on a step of the slider.
  function stop() {
    halt();
    angle = Math.round(angle / 15) * 15;
    turn.value = angle;
    update();
  }
  function start() {
    const from = angle + 360 > 720 ? angle - 360 : angle, time = duration(6000);
    if (!time) {
      angle = from + 360;
      turn.value = angle;
      update();
      return;
    }
    play.text(t("Parar", "Stop"));
    timer = d3.timer(elapsed => {
      angle = from + 360 * Math.min(1, elapsed / time);
      if (elapsed >= time) stop();
      else update();
    });
  }
  function update() {
    redraw();
    const shown = Math.round(angle), c = cos(shown), s = sin(shown), rest = shown % 360;
    const exact = equals(c) === "=" && equals(s) === "=" ? "=" : "≈";
    const theta = `θ = ${format(shown)}° ${about(radians(shown))} rad`;
    let note = "";
    if (shown >= 360 && rest === 0) {
      note = shown === 360 ? t(" É uma volta completa, e o ponto voltou ao começo.", " This is one full turn, and the point is back at the start.")
        : t(" São duas voltas completas, e o ponto voltou ao começo.", " These are two full turns, and the point is back at the start.");
    } else if (shown > 360) {
      note = t(` É uma volta e mais ${format(rest)}°: o mesmo ponto de ${format(rest)}°.`, ` This is one turn plus ${format(rest)}°: the same point as ${format(rest)}°.`);
    } else if (shown < 0) {
      note = t(" Ângulo negativo: o giro é no sentido horário.", " A negative angle: the turn is clockwise.");
    }
    result.text(view.kind === "speed"
      ? t(`${theta}. A velocidade do ponto é (−sin θ; cos θ) ${exact} ${pair(-s, c)}. A parte vertical, ${format(c)}, é a inclinação da curva do seno neste ângulo, e é o valor do cosseno.`,
        `${theta}. The velocity of the point is (−sin θ, cos θ) ${exact} ${pair(-s, c)}. Its vertical part, ${format(c)}, is the slope of the sine curve at this angle, and it is the value of the cosine.`)
      : t(`${theta}. O ponto está em (cos θ; sin θ) ${exact} ${pair(c, s)}.${note} Na roda-gigante, a cabine está a 12 + 10 · ${wrap(s, 2)} ${about(12 + 10 * s)} m.`,
        `${theta}. The point is at (cos θ, sin θ) ${exact} ${pair(c, s)}.${note} On the Ferris wheel, the cabin is at 12 + 10 · ${wrap(s, 2)} ${about(12 + 10 * s)} m.`));
  }
  update();
});

figure("triangulos", root => {
  const cases = [{ label: "45°", angle: 45 }, { label: "60°", angle: 60 }, { label: "30°", angle: 30 }];
  const X = [-0.24, 1.24], Y = [-0.2, 1.12];
  let chosen = cases[0];
  hint(root, t("O arco é um quarto do círculo de raio 1, e os números são comprimentos.", "The arc is a quarter of the circle of radius 1, and the numbers are lengths."));
  choices(controls(root), t("Ângulo", "Angle"), cases, next => { chosen = next; update(); });
  const side = width => Math.min(400, width - 8);
  const redraw = canvas(root, t("O triângulo retângulo de um ângulo no círculo unitário", "The right triangle of an angle on the unit circle"),
    width => side(width) * (Y[1] - Y[0]) / (X[1] - X[0]) + 12, (svg, width) => {
      const unit = side(width) / (X[1] - X[0]), left = (width - side(width)) / 2;
      const at = (x, y) => [left + (x - X[0]) * unit, 6 + (Y[1] - y) * unit];
      const line = (from, to) => [...at(...from), ...at(...to)], points = list => list.map(p => at(...p).join(",")).join(" ");
      const degrees = chosen.angle, c = cos(degrees), s = sin(degrees), [ox, oy] = at(0, 0), [px, py] = at(c, s);
      segment(layer(svg, "cross"), [line([0, 0], [1.18, 0]), line([0, 0], [0, 1.08])]).attr("class", "zero-line");
      layer(svg, "arc").selectAll("path").data([0]).join("path").attr("class", "curve").attr("style", `${INK}; stroke-width: 1.5`)
        .attr("d", `M${at(1, 0)}A${unit},${unit} 0 0 0 ${at(0, 1)}`);
      // The shape that gives the value: a square cut by its diagonal, or a triangle with three sides of length 1.
      const outline = { 45: [[0, 0], [c, 0], [c, s], [0, s]], 60: [[0, 0], [1, 0], [c, s]], 30: [[0, 0], [0, 1], [c, s]] }[degrees];
      layer(svg, "outline").attr("class", "accent").selectAll("polygon").data([outline]).join("polygon").attr("class", "box").attr("points", points);
      layer(svg, "triangle").attr("class", "main").selectAll("polygon").data([[[0, 0], [c, 0], [c, s]]]).join("polygon").attr("class", "box")
        .attr("style", "fill: color-mix(in srgb, currentColor 30%, var(--bg-color))").attr("points", points);
      segment(layer(svg, "middle"), degrees === 30 ? [line([0, s], [c, s])] : []).attr("class", "guide accent");
      const mark = 0.055;
      layer(svg, "corner").selectAll("polyline").data([[[c - mark, 0], [c - mark, mark], [c, mark]]]).join("polyline").attr("fill", "none")
        .attr("style", `${INK}; stroke-width: 1.25`).attr("points", points);
      const opening = 0.17 * unit;
      layer(svg, "opening").selectAll("path").data([0]).join("path").attr("class", "curve").attr("style", `${INK}; stroke-width: 1.5`)
        .attr("d", `M${ox + opening},${oy}A${opening},${opening} 0 0 0 ${ox + opening * c},${oy - opening * s}`);
      layer(svg, "point").selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("style", "color: var(--text-color)")
        .attr("r", 6).attr("cx", px).attr("cy", py);

      const value = number => format(number, 3), [mx, my] = at(c / 2, s / 2), far = 0.3 * unit;
      const names = [
        [ox + far * cos(degrees / 2), oy - far * sin(degrees / 2), `${degrees}°`],
        [mx - 17 * s, my - 17 * c, "1"],
        degrees === 30 ? [px - 9, at(c, s / 2)[1], value(s), "end"] : [px + 9, at(c, s / 2)[1], value(s), "start"]
      ];
      if (degrees === 60) {
        // The base in two halves, and the other slanted side, which also measures 1.
        const [sx, sy] = at(0.75, s / 2);
        names.push([at(0.25, 0)[0], oy + 15, value(0.5)], [at(0.75, 0)[0], oy + 15, value(0.5)], [sx + 17 * s, sy - 17 * c, "1"]);
      } else {
        names.push([at(c / 2, 0)[0], oy + 15, value(c)]);
      }
      if (degrees === 30) {
        const [sx, sy] = at(c / 2, 0.75);
        names.push([ox - 9, at(0, 0.25)[1], value(0.5), "end"], [ox - 9, at(0, 0.75)[1], value(0.5), "end"], [sx + 17 * s, sy - 17 * c, "1"]);
      }
      if (degrees === 45) names.push([ox - 9, at(0, s / 2)[1], value(s), "end"]);
      labels(layer(svg, "names"), names);
    });
  const result = reading(root);
  function update() {
    redraw();
    result.text({
      45: t("O triângulo é metade de um quadrado, e os dois catetos medem o mesmo, s. Por Pitágoras, s² + s² = 1, então s = √(1/2) ≈ 0,707. cos 45° = sin 45° ≈ 0,707.",
        "The triangle is half of a square, and the two legs have the same length, s. By the Pythagorean theorem, s² + s² = 1, so s = √(1/2) ≈ 0.707. cos 45° = sin 45° ≈ 0.707."),
      60: t("O triângulo de fora tem três lados iguais a 1 e três cantos de 60°. A ponta de cima fica sobre o meio da base: cos 60° = 0,5. Por Pitágoras, sin 60° = √(1 − 0,25) ≈ 0,866.",
        "The outer triangle has three sides of length 1 and three corners of 60°. Its top sits above the middle of the base: cos 60° = 0.5. By the Pythagorean theorem, sin 60° = √(1 − 0.25) ≈ 0.866."),
      30: t("É o triângulo de 60° deitado: os eixos trocaram de papel. O ponto fica na altura do meio do lado vertical: sin 30° = 0,5 e cos 30° ≈ 0,866.",
        "This is the 60° triangle lying down: the axes have swapped roles. The point is level with the middle of the vertical side: sin 30° = 0.5 and cos 30° ≈ 0.866.")
    }[chosen.angle]);
  }
  update();
});

figure("onda", root => {
  // A phase in steps of 30°, written as a fraction of π: 90° is π/2.
  const piFraction = degrees => {
    const k = Math.abs(degrees) / 30, divisor = [6, 1, 2, 3, 2, 1, 6][k % 6 === 0 ? 0 : k], whole = k / divisor, parts = 6 / divisor;
    if (!k) return "0";
    return `${whole === 1 ? "" : whole}π${parts === 1 ? "" : `/${parts}`}`;
  };
  hint(root, t("A linha tracejada é a onda de referência, com A = 1, f = 1 e φ = 0.", "The dashed line is the reference wave, with A = 1, f = 1 and φ = 0."));
  const bar = controls(root), onInput = () => update();
  const amplitude = slider(bar, { label: t("Amplitude A", "Amplitude A"), min: 0.5, max: 2, step: 0.25, value: 1, show: v => format(v), onInput });
  const frequency = slider(bar, {
    label: t("Frequência f", "Frequency f"), min: 0.5, max: 3, step: 0.25, value: 1, show: v => `${format(v)} ${t("por s", "per s")}`, onInput
  });
  const phase = slider(bar, {
    label: t("Fase φ", "Phase φ"), min: -180, max: 180, step: 30, value: 0,
    show: v => (v ? `${format(v)}° = ${v < 0 ? "−" : ""}${piFraction(v)}` : "0°"), onInput
  });
  const redraw = canvas(root, t("Uma onda e a onda de referência", "A wave and the reference wave"), 310, (svg, width, height) => {
    arrowHead(svg, "ponta-onda");
    const a = amplitude.value, f = frequency.value, shift = radians(phase.value), period = 1 / f;
    const axes = plane(svg, width, height, {
      x: [0, 4], y: [-2.5, 2.5], xLabel: t("tempo t, em segundos", "time t, in seconds"), yLabel: "y", xTicks: [0, 1, 2, 3, 4], yTicks: [-2, -1, 0, 1, 2]
    });
    curve(layer(svg, "reference"), axes, time => Math.sin(2 * Math.PI * time)).attr("class", "guide").attr("style", `${PALE}; stroke-width: 1.5`);
    curve(layer(svg, "wave").attr("class", "main"), axes, time => a * Math.sin(2 * Math.PI * f * time + shift));
    // The first crest, where the amplitude is read, and the next one, a period later.
    // A crest too close to the vertical axis gives its place to the next one.
    const earliest = (((Math.PI / 2 - shift) / (2 * Math.PI * f)) % period + period) % period;
    const first = axes.x(earliest) - axes.left < 26 ? earliest + period : earliest;
    const x1 = axes.x(first), x2 = axes.x(first + period), top = axes.y(a), above = top - 13;
    segment(layer(svg, "amplitude"), [[x1, axes.y(0), x1, top]]).attr("class", "guide accent");
    const heads = x2 - x1 >= 36 ? "url(#ponta-onda)" : null;
    segment(layer(svg, "period"), [[x1, above, x2, above]]).attr("class", "segment").attr("style", `${INK}; stroke-width: 1.5`)
      .attr("marker-start", heads).attr("marker-end", heads);
    segment(layer(svg, "ends"), heads ? [] : [[x1, above - 5, x1, above + 5], [x2, above - 5, x2, above + 5]]).attr("class", "segment")
      .attr("style", `${INK}; stroke-width: 1.5`);
    layer(svg, "start").attr("class", "main").selectAll("circle").data([0]).join("circle").attr("class", "dot").attr("r", 5.5)
      .attr("cx", axes.x(0)).attr("cy", axes.y(a * Math.sin(shift)));
    labels(layer(svg, "names"), [[x1 + 9, (axes.y(0) + top) / 2, "A", "start", COSINE], [(x1 + x2) / 2, above - 11, "T"]]);
  });
  const result = reading(root);
  function update() {
    redraw();
    const a = amplitude.value, f = frequency.value, degrees = phase.value, start = a * sin(degrees);
    const added = degrees ? ` ${degrees < 0 ? "−" : "+"} ${piFraction(degrees)}` : "";
    result.text(t(
      `y = ${format(a)} · sin(2π · ${format(f)} · t${added}). A onda vai de ${format(-a)} a ${format(a)} e se repete a cada T = 1/${format(f)} ${about(1 / f)} s. A velocidade do giro é ω = 2π · ${format(f)} ${about(2 * Math.PI * f)} rad/s, e em t = 0 a onda vale ${format(a)} · sin(${format(degrees)}°) ${about(start)}.`,
      `y = ${format(a)} · sin(2π · ${format(f)} · t${added}). The wave goes from ${format(-a)} to ${format(a)} and repeats every T = 1/${format(f)} ${about(1 / f)} s. The turning speed is ω = 2π · ${format(f)} ${about(2 * Math.PI * f)} rad/s, and at t = 0 the wave is ${format(a)} · sin(${format(degrees)}°) ${about(start)}.`));
  }
  update();
});

figure("posicao", root => {
  const sizes = [{ label: "d = 4", d: 4 }, { label: "d = 8", d: 8 }];
  let size = sizes[0];
  const bar = controls(root);
  const place = slider(bar, { label: t("Posição", "Position"), min: 0, max: 200, step: 1, value: 1, show: v => format(v), onInput: () => update() });
  choices(bar, t("Dimensão", "Dimension"), sizes, next => { size = next; update(); });
  // Hand i turns pos / 10000^(2i/d) radians and fills components 2i (sine) and 2i + 1 (cosine).
  const hands = () => d3.range(size.d / 2).map(i => {
    const slow = Math.round(10000 ** (2 * i / size.d)), turned = place.value / slow;
    return { i, slow, turned, sin: Math.sin(turned), cos: Math.cos(turned) };
  });
  // On a narrow screen the four dials of d = 8 go in two rows.
  const columns = width => (size.d === 8 && width < 520 ? 2 : size.d / 2);
  const radius = width => Math.min(60, width / columns(width) / 2 - 14), block = width => 2 * radius(width) + 128;
  const redraw = canvas(root, t("Um mostrador para cada ponteiro e as componentes do vetor", "One dial for each hand and the components of the vector"),
    width => block(width) * size.d / 2 / columns(width), (svg, width) => {
      const list = hands(), across = columns(width), slot = width / across, r = radius(width), cell = Math.min(64, slot / 2 - 3);
      const cx = d => slot * (d.i % across + 0.5), top = d => block(width) * Math.floor(d.i / across);
      const center = d => top(d) + 30 + r, cells = d => center(d) + r + 44;
      const groups = layer(svg, "dials").selectAll("g").data(list).join("g");
      groups.selectAll("*").remove();
      groups.each(function (d) {
        const group = d3.select(this), x = cx(d), cy = center(d), row = cells(d), hx = x + d.cos * r, hy = cy - d.sin * r;
        group.append("circle").attr("class", "curve").attr("style", `${INK}; stroke-width: 1.5`).attr("cx", x).attr("cy", cy).attr("r", r);
        group.append("line").attr("class", "zero-line").attr("x1", x - r).attr("x2", x + r).attr("y1", cy).attr("y2", cy);
        group.append("line").attr("class", "zero-line").attr("x1", x).attr("x2", x).attr("y1", cy - r).attr("y2", cy + r);
        group.append("line").attr("class", "segment accent").attr("x1", x).attr("y1", cy).attr("x2", hx).attr("y2", cy);
        group.append("line").attr("class", "segment main").attr("x1", hx).attr("y1", cy).attr("x2", hx).attr("y2", hy);
        group.append("line").attr("class", "segment").attr("style", `${INK}; stroke-width: 3`).attr("x1", x).attr("y1", cy).attr("x2", hx).attr("y2", hy);
        group.append("circle").attr("class", "dot").attr("style", "color: var(--text-color)").attr("r", 5).attr("cx", hx).attr("cy", hy);
        // One cell for each component, tinted by how far the value is from zero.
        [[d.sin, "main", -cell - 1], [d.cos, "accent", 1]].forEach(([number, tone, dx]) => {
          group.append("rect").attr("x", x + dx).attr("y", row).attr("width", cell).attr("height", 28).attr("stroke", "var(--text-pale-color)")
            .attr("fill", `color-mix(in srgb, var(--lesson-${tone}) ${Math.round(38 * Math.abs(number))}%, var(--bg-color))`);
        });
      });
      labels(layer(svg, "names"), list.map(d => [cx(d), top(d) + 13, d.slow === 1 ? "pos" : `pos/${d.slow}`]));
      plain(layer(svg, "values"), list.flatMap(d => [
        [cx(d) - cell / 2 - 1, cells(d) + 15, format(d.sin, 3, 3)], [cx(d) + cell / 2 + 1, cells(d) + 15, format(d.cos, 3, 3)]
      ]));
      const notes = list.flatMap(d => [
        [cx(d), center(d) + r + 17, `${format(d.turned, 3)} rad`],
        [cx(d) - cell / 2 - 1, cells(d) - 9, "sin", "middle", SINE], [cx(d) + cell / 2 + 1, cells(d) - 9, "cos", "middle", COSINE],
        [cx(d) - cell / 2 - 1, cells(d) + 41, `${2 * d.i}`], [cx(d) + cell / 2 + 1, cells(d) + 41, `${2 * d.i + 1}`]
      ]);
      labels(layer(svg, "notes"), notes, "muted");
    });
  const result = reading(root);
  function update() {
    redraw();
    const list = hands(), pos = place.value, vector = list.flatMap(d => [d.sin, d.cos]).map(v => format(v, 3, 3)).join(t("; ", ", "));
    const turns = pos / (2 * Math.PI), last = list[list.length - 1];
    result.text(t(
      `Posição ${format(pos)}: PE = (${vector}). O ponteiro rápido girou ${format(pos)} rad, o que dá ${format(turns, 1)} ${turns >= 2 ? "voltas" : "volta"}. O mais lento girou ${format(last.turned, 3)} rad.`,
      `Position ${format(pos)}: PE = (${vector}). The fast hand has turned ${format(pos)} rad, which is ${format(turns, 1)} ${format(turns, 1) === "1" ? "turn" : "turns"}. The slowest has turned ${format(last.turned, 3)} rad.`));
  }
  update();
});
