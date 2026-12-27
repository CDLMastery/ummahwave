const sky = $("#sky"),
  earth = $("#earth"),
  ctx = earth.getContext("2d"),
  pins = $("#pins");
let lon = 36,
  lat = 23,
  z = 1,
  w,
  h,
  r,
  cx,
  cy,
  drag,
  hover = "",
  frame,
  scale;
const land = topojson.feature(world, world.objects.land),
  borders = topojson.mesh(world, world.objects.countries, (a, b) => a !== b);
const projection = d3.geoOrthographic().precision(0.5),
  path = d3.geoPath(projection, ctx),
  grid = d3.geoGraticule().step([15, 15])();
const buf = document.createElement("canvas");
buf.width = 1800;
buf.height = 900;
const g = buf.getContext("2d");
g.beginPath();
d3.geoPath(
  d3
    .geoEquirectangular()
    .scale(900 / Math.PI)
    .translate([900, 450]),
  g,
)(land);
g.fill();
const pixels = g.getImageData(0, 0, 1800, 900).data,
  dots = [];
for (let y = -68; y <= 84; y += 0.67) {
  let a = (y * Math.PI) / 180,
    b = Math.cos(a);
  for (let x = -180; x < 180; x += 0.67 / b) {
    if (
      pixels[
        4 * (Math.floor(450 - y * 5) * 1800 + Math.floor((x + 180) * 5)) + 3
      ] > 80
    )
      dots.push(
        b * Math.cos((x * Math.PI) / 180),
        b * Math.sin((x * Math.PI) / 180),
        Math.sin(a),
      );
  }
}
function resize() {
  w = sky.clientWidth;
  h = sky.clientHeight;
  if (!w || !h) return;
  scale = Math.min(2, devicePixelRatio || 1);
  for (let canvas of [earth, $("#stars")]) {
    canvas.width = w * scale;
    canvas.height = h * scale;
    canvas.getContext("2d").scale(scale, scale);
  }
  let bg = $("#stars").getContext("2d");
  for (let i = 0; i < (w * h) / 700; i++) {
    bg.fillStyle = "rgba(164,205,255," + (Math.random() * 0.63 + 0.11) + ")";
    bg.beginPath();
    bg.arc(
      Math.random() * w,
      Math.random() * h,
      Math.random() ** 3 * 1 + 0.28,
      0,
      7,
    );
    bg.fill();
  }
  draw();
}
function draw() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(paint);
}
function paint() {
  if (!w || !h) return;
  r = Math.min(w * 0.444, h * (w < 600 ? 0.415 : 0.41)) * z;
  cx = w * 0.5;
  cy = h * (w < 600 ? 0.535 : 0.49);
  projection.scale(r).translate([cx, cy]).rotate([-lon, -lat, 0]);
  ctx.clearRect(0, 0, w, h);
  function grad(a, b, colors) {
    let f = ctx.createRadialGradient(cx, cy, r * a, cx, cy, r * b);
    colors.forEach(([n, c]) => f.addColorStop(n, c));
    return f;
  }
  function circle(rad, color) {
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  circle(
    r * 1.23,
    grad(1, 1.23, [
      [0, "#348eff99"],
      [0.14, "#1779fa49"],
      [0.5, "#0f62dd15"],
      [1, "#146af000"],
    ]),
  );
  circle(
    r,
    grad(0, 1, [
      [0, "#0c2544"],
      [0.75, "#0a2040"],
      [1, "#0b3259"],
    ]),
  );
  function geo(shape, stroke, width, fill) {
    ctx.beginPath();
    path(shape);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  geo(grid, "#5784b138", 0.65);
  geo(land, "#669eda99", 0.8, "#173f69");
  geo(borders, "#6fa7da88", 0.72);
  let a = (lon * Math.PI) / 180,
    b = (lat * Math.PI) / 180,
    cos = Math.cos(a),
    sin = Math.sin(a),
    tilt = Math.sin(b),
    up = Math.cos(b);
  ctx.fillStyle = grad(0, 1, [
    [0, "#64b6ed"],
    [0.75, "#559dd9"],
    [1, "#337bb4"],
  ]);
  for (let i = 0; i < dots.length; i += 3) {
    let x = dots[i],
      y = dots[i + 1],
      q = dots[i + 2],
      d = x * cos + y * sin,
      f = d * up + q * tilt;
    if (f < 0.02) continue;
    let size = r * 0.0057 * Math.sqrt(f);
    ctx.fillRect(
      cx + r * (y * cos - x * sin) - size / 2,
      cy - r * (q * up - d * tilt) - size / 2,
      size,
      size,
    );
  }
  circle(
    r,
    grad(0.6, 1, [
      [0, "#020b1d00"],
      [0.74, "#04112650"],
      [0.94, "#499dff33"],
      [1, "#7fcaffb8"],
    ]),
  );
  ctx.strokeStyle = "#83ccff";
  ctx.lineWidth = 1.25;
  ctx.stroke();
  let groups = d3.group(
    (filter.c ? subset("c") : ordered()).filter((s) => s.c),
    (s) => s.c,
  );
  let active = hover || filter.c || (groups.has(current.c) ? current.c : "sa");
  for (let [c, arr] of groups) {
    let pos = regions[c],
      el = document.getElementById("pin-" + c);
    if (!el) {
      el = document.createElement("button");
      el.id = "pin-" + c;
      el.onclick = () => choose("c", c);
      el.onpointerenter = (e) => {
        if (e.pointerType === "mouse") {
          hover = c;
          draw();
        }
      };
      el.onpointerleave = () => {
        hover = "";
        draw();
      };
      pins.append(el);
    }
    let [x, y] = projection(pos);
    el.hidden =
      d3.geoDistance(pos, [lon, lat]) > 1.51 ||
      x < 0 ||
      x > w ||
      y < 0 ||
      y > h;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.className = "pin" + (active === c ? " hot" : "");
    el.ariaLabel = country(c);
    el.innerHTML =
      active === c && !drag
        ? '<span class="bubble flex">' +
          flag(c) +
          country(c) +
          " <b>" +
          arr.length +
          "</b></span>"
        : "";
  }
  for (let el of pins.children)
    if (!groups.has(el.id.slice(4))) el.hidden = true;
}
function zoom(n) {
  z = Math.max(0.65, Math.min(4, z * n));
  draw();
}
function resetMap() {
  lon = 36;
  lat = 23;
  z = 1;
  draw();
}
function focusMap(c) {
  [lon, lat] = regions[c];
  hover = "";
  draw();
}
earth.onpointerdown = (e) => {
  earth.setPointerCapture(e.pointerId);
  drag = [e.clientX, e.clientY, lon, lat];
};
earth.onpointermove = (e) => {
  if (drag) {
    lon = drag[2] - ((e.clientX - drag[0]) * 67) / r;
    lat = Math.max(
      -85,
      Math.min(85, drag[3] + ((e.clientY - drag[1]) * 67) / r),
    );
    draw();
  }
};
earth.onlostpointercapture = () => {
  drag = null;
  draw();
};
earth.onwheel = (e) => {
  if (innerWidth > 850) {
    e.preventDefault();
    zoom(Math.exp(-e.deltaY * 0.001));
  }
};
new ResizeObserver(resize).observe(sky);
