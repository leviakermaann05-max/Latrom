/* Latrom - Create from Template */
(() => {
  const END = "<\/script>";
  const js = src => '<script src="' + src + '">' + END;
  const page = (title, body, libs = []) => [
    '<!DOCTYPE html>',
    '<html lang="en">',
    '<head>',
    '  <meta charset="UTF-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
    '  <title>' + title + '</title>',
    '  <link rel="stylesheet" href="style.css">',
    '</head>',
    '<body>',
    body,
    ...libs.map(l => '  ' + js(l)),
    '  ' + js("script.js"),
    '</body>',
    '</html>',
    ''
  ].join("\n");

  const BASE = `body{margin:0;padding:16px;font-family:system-ui,sans-serif;background:#14161c;color:#e8eaf2}
button{background:#4672c9;color:#fff;border:0;border-radius:6px;padding:10px 16px;margin:0 6px 6px 0;font:inherit}
`;

  const TEMPLATES = [
    {
      name: "HTML",
      text: "A simple starter HTML webpage.",
      art: '<path d="M10 4h44l-4 48-18 6-18-6z" fill="#e44d26"/><text x="32" y="42" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">5</text>',
      files: () => ({
        "index.html": page("HTML", '  <h1>Hello, world!</h1>\n  <button id="hi">Tap me</button>'),
        "style.css": BASE,
        "script.js": `document.getElementById("hi").onclick = () => alert("Hi!");
`
      })
    },
    {
      name: "Snake Game",
      text: "Easy to get started snake game built with JavaScript.",
      art: '<g fill="#4caf50"><path d="M34 14h11v11H34zM45 14h11v11H45zM12 26h11v11H12zM23 26h11v11H23zM34 26h11v11H34zM34 37h11v11H34z"/></g><path d="M51 39h11v11H51z" fill="#f44336"/>',
      files: () => ({
        "index.html": page("Snake", '  <h2>Score: <span id="score">0</span></h2>\n  <canvas id="game" width="300" height="300"></canvas>\n  <div id="pad">\n    <button data-d="0,-1">Up</button><br>\n    <button data-d="-1,0">Left</button>\n    <button data-d="0,1">Down</button>\n    <button data-d="1,0">Right</button>\n  </div>'),
        "style.css": BASE + `body{text-align:center}
canvas{background:#000;max-width:100%}
`,
        "script.js": `const c = document.getElementById("game").getContext("2d");
let snake, dir, next, food, score;

function reset() {
  snake = [[7, 7]];
  dir = [1, 0];
  next = dir;
  score = 0;
  place();
}

function place() {
  do {
    food = [Math.floor(Math.random() * 15), Math.floor(Math.random() * 15)];
  } while (snake.some(p => p[0] === food[0] && p[1] === food[1]));
}

function turn(x, y) {
  if (x !== -dir[0] || y !== -dir[1]) next = [x, y];
}

function step() {
  dir = next;
  const head = [snake[0][0] + dir[0], snake[0][1] + dir[1]];
  const hit = head[0] < 0 || head[1] < 0 || head[0] > 14 || head[1] > 14 ||
    snake.some(p => p[0] === head[0] && p[1] === head[1]);
  if (hit) return reset();
  snake.unshift(head);
  if (head[0] === food[0] && head[1] === food[1]) {
    score++;
    place();
  } else snake.pop();
  document.getElementById("score").textContent = score;
  c.clearRect(0, 0, 300, 300);
  c.fillStyle = "#f44336";
  c.fillRect(food[0] * 20, food[1] * 20, 18, 18);
  c.fillStyle = "#4caf50";
  snake.forEach(p => c.fillRect(p[0] * 20, p[1] * 20, 18, 18));
}

document.querySelectorAll("[data-d]").forEach(b => {
  b.onclick = () => turn(...b.dataset.d.split(",").map(Number));
});
document.onkeydown = e => {
  const k = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
  if (k) turn(...k);
};

reset();
setInterval(step, 150);
`
      })
    },
    {
      name: "Python (Pyodide)",
      badge: "New",
      text: "Run Python in the browser with Pyodide loaded from a CDN. Edit the Python in index.html and tap Run.",
      art: '<rect x="4" y="8" width="56" height="48" rx="4" fill="#2b2d33"/><text x="32" y="40" font-size="20" fill="#7fc4ff" text-anchor="middle">Py</text>',
      files: () => ({
        "index.html": page("Python", '  <h2>Python in the Browser</h2>\n  <button id="run" disabled>Loading...</button>\n  <pre id="out"></pre>\n  <script type="text/python" id="code">\nimport sys\nimport math\n\nprint("Python", sys.version.split()[0])\nprint("Pi is", math.pi)\n  ' + END, ["https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js"]),
        "style.css": BASE + `pre{background:#000;padding:12px;border-radius:6px;white-space:pre-wrap}
`,
        "script.js": `const out = document.getElementById("out");
const run = document.getElementById("run");
const print = text => out.textContent += text + String.fromCharCode(10);

loadPyodide({ stdout: print, stderr: print }).then(py => {
  run.disabled = false;
  run.textContent = "Run";
  run.onclick = () => {
    out.textContent = "";
    try { py.runPython(document.getElementById("code").textContent.trim()); }
    catch (e) { print(e.message); }
  };
}).catch(e => print("Could not load Python: " + e.message));
`
      })
    },
    {
      name: "Getting Started with Three.js",
      text: "Learn Three.js with three full-screen demos: a particle galaxy, lit PBR materials, and a spinning cube.",
      art: '<rect width="64" height="64" rx="6" fill="#000"/><g fill="none" stroke="#a98bff" stroke-width="2"><ellipse cx="32" cy="32" rx="26" ry="10"/><ellipse cx="32" cy="32" rx="16" ry="6"/></g><circle cx="32" cy="32" r="4" fill="#ffe0b0"/>',
      files: () => ({
        "index.html": page("Three.js", '  <div id="menu"><button data-s="0">Galaxy</button><button data-s="1">PBR</button><button data-s="2">Cube</button></div>', ["https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"]),
        "style.css": BASE + `body{padding:0;overflow:hidden}
#menu{position:fixed;top:10px;left:10px}
canvas{display:block}
`,
        "script.js": `const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 2, 6);
camera.lookAt(0, 0, 0);

function galaxy() {
  const scene = new THREE.Scene();
  const points = [];
  for (let i = 0; i < 6000; i++) {
    const r = Math.random() * 4;
    const a = r * 1.6 + (i % 3) * Math.PI * 2 / 3 + Math.random() * 0.5;
    points.push(Math.cos(a) * r, (Math.random() - 0.5) * 0.2, Math.sin(a) * r);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 0.03, color: 0xa98bff })));
  return scene;
}

function lights(scene) {
  const sun = new THREE.DirectionalLight(0xffffff, 1.2);
  sun.position.set(3, 4, 5);
  scene.add(sun, new THREE.AmbientLight(0x404060));
}

function pbr() {
  const scene = new THREE.Scene();
  [-1.6, 0, 1.6].forEach((x, i) => {
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.7, 48, 48),
      new THREE.MeshStandardMaterial({ color: 0xc9a14a, metalness: i / 2, roughness: 0.3 })
    );
    ball.position.x = x;
    scene.add(ball);
  });
  lights(scene);
  return scene;
}

function cube() {
  const scene = new THREE.Scene();
  const box = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshStandardMaterial({ color: 0x4672c9 }));
  scene.add(box);
  lights(scene);
  return scene;
}

const scenes = [galaxy(), pbr(), cube()];
let current = 0;
document.querySelectorAll("[data-s]").forEach(b => b.onclick = () => current = Number(b.dataset.s));
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

(function loop() {
  requestAnimationFrame(loop);
  scenes[current].rotation.y += 0.005;
  renderer.render(scenes[current], camera);
})();
`
      })
    },
    {
      name: "Code Test Runner",
      text: "Visual test runner with pass/fail indicators, console capture, and progress tracking. Includes a Two Sum starter problem.",
      art: '<rect x="4" y="6" width="56" height="52" rx="4" fill="#111318"/><rect x="32" y="12" width="22" height="8" rx="2" fill="#4d8dff"/><g fill="none" stroke="#3ddc84" stroke-width="3"><path d="M12 32l4 4 7-7M12 46l4 4 7-7"/></g>',
      files: () => ({
        "index.html": page("Test Runner", '  <h2>Two Sum</h2>\n  <p>Return the positions of two numbers that add up to the target.</p>\n  <button id="run">Run Tests</button>\n  <progress id="bar" value="0" max="1"></progress>\n  <div id="results"></div>\n  <pre id="log"></pre>', ["solution.js"]),
        "style.css": BASE + `progress{width:100%}
.pass{color:#3ddc84}
.fail{color:#ff7b7b}
pre{color:#9aa0b0;white-space:pre-wrap}
`,
        "solution.js": `// Write your answer here
function twoSum(nums, target) {
  return [];
}
`,
        "script.js": `const tests = [
  { nums: [2, 7, 11, 15], target: 9, want: [0, 1] },
  { nums: [3, 2, 4], target: 6, want: [1, 2] },
  { nums: [3, 3], target: 6, want: [0, 1] }
];
const log = document.getElementById("log");
const oldLog = console.log;
console.log = (...a) => {
  log.textContent += a.join(" ") + String.fromCharCode(10);
  oldLog(...a);
};

document.getElementById("run").onclick = () => {
  const results = document.getElementById("results");
  results.innerHTML = "";
  log.textContent = "";
  let passed = 0;
  tests.forEach((t, i) => {
    let got;
    try { got = twoSum(t.nums.slice(), t.target); }
    catch (e) { got = e.message; }
    const ok = JSON.stringify(got) === JSON.stringify(t.want);
    if (ok) passed++;
    const row = document.createElement("p");
    row.className = ok ? "pass" : "fail";
    row.textContent = (ok ? "PASS" : "FAIL") + " test " + (i + 1) + ": got " + JSON.stringify(got);
    results.appendChild(row);
  });
  document.getElementById("bar").value = passed / tests.length;
};
`
      })
    },
    {
      name: "Getting Started with Phaser",
      text: "A classic Space Invaders clone built with Phaser 3. Covers scenes, procedural textures, input, and game loop basics.",
      art: '<rect width="64" height="64" rx="6" fill="#050522"/><path d="M10 14h44" stroke="#ff5fbf" stroke-width="6" stroke-dasharray="6 4"/><path d="M10 26h44" stroke="#ffe14d" stroke-width="6" stroke-dasharray="6 4"/><path d="M26 52h12l-6-8z" fill="#4dd2ff"/>',
      files: () => ({
        "index.html": page("Space Invaders", '  <div id="game"></div>', ["https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.min.js"]),
        "style.css": `body{margin:0;background:#000}
`,
        "script.js": `class Game extends Phaser.Scene {
  create() {
    const g = this.add.graphics();
    g.fillStyle(0x4dd2ff).fillTriangle(0, 20, 30, 20, 15, 0).generateTexture("ship", 30, 20).clear();
    g.fillStyle(0xff5fbf).fillRect(0, 0, 24, 18).generateTexture("alien", 24, 18).clear();
    g.fillStyle(0xffffff).fillRect(0, 0, 4, 12).generateTexture("shot", 4, 12).destroy();

    this.ship = this.physics.add.image(180, 600, "ship");
    this.shots = this.physics.add.group();
    this.aliens = this.physics.add.group();
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 7; x++) this.aliens.create(40 + x * 40, 70 + y * 34, "alien");
    }
    this.speed = 40;
    this.score = 0;
    this.label = this.add.text(10, 10, "SCORE 0");
    this.physics.add.overlap(this.shots, this.aliens, (shot, alien) => {
      shot.destroy();
      alien.destroy();
      this.label.setText("SCORE " + (this.score += 10));
    });
    this.time.addEvent({ delay: 400, loop: true, callback: () => {
      this.shots.create(this.ship.x, 575, "shot").setVelocityY(-420);
    } });
  }

  update() {
    const p = this.input.activePointer;
    if (p.isDown) this.ship.x = p.x;
    const list = this.aliens.getChildren();
    if (!list.length) return this.scene.restart();
    if (list.some(a => a.x > 345)) this.drop(-Math.abs(this.speed));
    if (list.some(a => a.x < 15)) this.drop(Math.abs(this.speed));
    this.aliens.setVelocityX(this.speed);
    if (list.some(a => a.y > 560)) this.scene.restart();
  }

  drop(speed) {
    if (this.speed === speed) return;
    this.speed = speed;
    this.aliens.getChildren().forEach(a => a.y += 16);
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: "game",
  width: 360,
  height: 640,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  physics: { default: "arcade" },
  scene: Game
});
`
      })
    },
    {
      name: "React",
      text: "Getting started with React 18. Covers components, props, useState, useEffect, and builds a Todo app.",
      art: '<rect width="64" height="64" rx="6" fill="#fff"/><text x="8" y="20" font-size="11" font-weight="700" fill="#111">Todo App</text><path d="M8 32h34" stroke="#ccc" stroke-width="8"/><path d="M46 32h12" stroke="#4d8dff" stroke-width="8"/>',
      files: () => ({
        "index.html": page("React Todo", '  <div id="root"></div>', [
          "https://unpkg.com/react@18/umd/react.production.min.js",
          "https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"
        ]),
        "style.css": BASE + `input{padding:10px;border-radius:6px;border:1px solid #343844;background:#000;color:#fff;margin-right:6px}
li{padding:8px 0}
.done{text-decoration:line-through;opacity:.5}
`,
        "script.js": `const h = React.createElement;
const { useState, useEffect } = React;

function read() {
  try { return JSON.parse(localStorage.getItem("todos")) || []; }
  catch (e) { return []; }
}

function Item({ todo, onToggle }) {
  return h("li", { className: todo.done ? "done" : "", onClick: onToggle }, todo.text);
}

function App() {
  const [todos, setTodos] = useState(read);
  const [text, setText] = useState("");

  useEffect(() => {
    try { localStorage.setItem("todos", JSON.stringify(todos)); }
    catch (e) {}
  }, [todos]);

  const add = () => {
    if (!text.trim()) return;
    setTodos([...todos, { text: text.trim(), done: false }]);
    setText("");
  };
  const toggle = i => setTodos(todos.map((t, n) => n === i ? { ...t, done: !t.done } : t));

  return h("div", null,
    h("h1", null, "Todo App"),
    h("p", null, "Remaining: " + todos.filter(t => !t.done).length),
    h("input", { value: text, placeholder: "What needs to be done?", onChange: e => setText(e.target.value) }),
    h("button", { onClick: add }, "Add"),
    h("ul", null, todos.map((t, i) => h(Item, { key: i, todo: t, onToggle: () => toggle(i) })))
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
`
      })
    },
    {
      name: "Getting Started with D3",
      text: "Learn D3.js with three practical chart examples: scatter plot, bar chart, and line chart.",
      art: '<rect width="64" height="64" rx="6" fill="#fff"/><g fill="#56b8f5"><circle cx="14" cy="50" r="4"/><circle cx="24" cy="38" r="5"/><circle cx="36" cy="28" r="6"/><circle cx="49" cy="17" r="7"/></g>',
      files: () => ({
        "index.html": page("D3 Charts", '  <button data-c="scatter">Scatter</button>\n  <button data-c="bar">Bar</button>\n  <button data-c="line">Line</button>\n  <svg id="chart" viewBox="0 0 320 240"></svg>', ["https://cdn.jsdelivr.net/npm/d3@7"]),
        "style.css": BASE + `svg{width:100%;background:#fff;border-radius:8px}
`,
        "script.js": `const data = [12, 25, 19, 40, 33, 52, 61, 58, 74, 90];
const x = d3.scaleBand().domain(d3.range(data.length)).range([30, 310]).padding(0.2);
const y = d3.scaleLinear().domain([0, 100]).range([210, 10]);

function draw(type) {
  const svg = d3.select("#chart");
  svg.selectAll("*").remove();
  svg.append("g").attr("transform", "translate(0,210)").call(d3.axisBottom(x));
  svg.append("g").attr("transform", "translate(30,0)").call(d3.axisLeft(y));
  const mid = (d, i) => x(i) + x.bandwidth() / 2;

  if (type === "bar") {
    svg.selectAll(".bar").data(data).join("rect")
      .attr("x", (d, i) => x(i)).attr("width", x.bandwidth())
      .attr("y", 210).attr("height", 0).attr("fill", "#4672c9")
      .transition().attr("y", d => y(d)).attr("height", d => 210 - y(d));
    return;
  }
  if (type === "line") {
    svg.append("path").attr("fill", "none").attr("stroke", "#4672c9").attr("stroke-width", 2)
      .attr("d", d3.line().x((d, i) => mid(d, i)).y(d => y(d))(data));
  }
  svg.selectAll(".dot").data(data).join("circle")
    .attr("cx", mid).attr("cy", d => y(d)).attr("fill", "#56b8f5")
    .attr("r", 0).transition().attr("r", d => type === "line" ? 3 : 3 + d / 15);
}

document.querySelectorAll("[data-c]").forEach(b => b.onclick = () => draw(b.dataset.c));
draw("scatter");
`
      })
    },
    {
      name: "Anime.js Tutorial",
      text: "Interactive tutorial covering anime.js essentials: transforms, easing, keyframes, timelines, stagger, and playback controls.",
      art: '<rect width="64" height="64" rx="6" fill="#111318"/><path d="M36 16l8-8 8 8-8 8z" fill="#ff5c6c"/><rect x="36" y="28" width="16" height="16" rx="3" fill="#ffc233"/><rect x="39" y="49" width="10" height="10" rx="2" fill="#1f8a55"/>',
      files: () => ({
        "index.html": page("Anime.js", '  <button id="play">Play</button><button id="pause">Pause</button><button id="restart">Restart</button>\n  <p>translateX</p><div class="box a"></div>\n  <p>rotate and keyframes</p><div class="box b"></div>\n  <p>scale</p><div class="box c"></div>\n  <p>stagger</p><div id="dots"><i></i><i></i><i></i><i></i><i></i></div>', ["https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.2/anime.min.js"]),
        "style.css": BASE + `.box{width:40px;height:40px;border-radius:6px}
.a{background:#ff5c6c}
.b{background:#ffc233}
.c{background:#1f8a55}
#dots i{display:inline-block;width:20px;height:20px;margin:6px;border-radius:50%;background:#4d8dff}
`,
        "script.js": `const timeline = anime.timeline({ easing: "easeInOutQuad", duration: 800, loop: true, direction: "alternate" });

timeline
  .add({ targets: ".a", translateX: 220 })
  .add({ targets: ".b", keyframes: [{ translateX: 110 }, { rotate: 180 }, { translateX: 220 }] })
  .add({ targets: ".c", scale: 1.8, translateX: 60, easing: "easeOutElastic(1, .5)" })
  .add({ targets: "#dots i", translateY: -20, delay: anime.stagger(100) });

document.getElementById("play").onclick = () => timeline.play();
document.getElementById("pause").onclick = () => timeline.pause();
document.getElementById("restart").onclick = () => timeline.restart();
`
      })
    }
  ];

  const CSS = `
    *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
    .root{position:absolute;inset:0;font-family:Roboto,system-ui,sans-serif;color:#e8eaf2;line-height:1.4;text-align:left}
    .dim{position:absolute;inset:0;background:rgba(0,0,0,.55);animation:fade .2s ease}
    .sheet{position:absolute;left:0;right:0;bottom:0;margin:0 auto;max-width:560px;height:82%;display:flex;flex-direction:column;
      background:#1f222a;border-top:1px solid #343844;border-radius:18px 18px 0 0;animation:up .25s ease}
    .head{flex:none;display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid #343844;font-size:17px;font-weight:700}
    .x{background:none;border:0;color:#c9ccd8;font-size:20px;width:34px;height:34px}
    .body{flex:1;min-height:0;overflow-y:auto;padding:6px 0}
    .item{display:flex;align-items:center;gap:16px;width:100%;padding:12px 18px 12px 26px;background:none;border:0;color:inherit;font:inherit;text-align:left}
    .item:active{background:#272b35}
    .item svg{flex:none;width:50px;height:50px}
    .name{font-size:16px}
    .badge{margin-left:8px;padding:2px 8px;border-radius:8px;background:#203a40;color:#3fd0c9;font-size:12px;font-weight:700}
    .text{font-size:13px;color:#9aa0b0;margin-top:3px}
    @keyframes up{from{transform:translateY(100%)}to{transform:none}}
    @keyframes fade{from{opacity:0}to{opacity:1}}
  `;

  async function create(template, zipRow) {
    if (typeof JSZip === "undefined") return alert("ZIP tool did not load. Check your internet.");
    const zip = new JSZip();
    Object.entries(template.files()).forEach(([name, code]) => zip.file(name, code));
    const blob = await zip.generateAsync({ type: "blob" });
    const file = new File([blob], template.name + ".zip", { type: "application/zip" });

    /* hand the ZIP to Latrom's own Import ZIP */
    const realClick = HTMLInputElement.prototype.click;
    let input = null;
    HTMLInputElement.prototype.click = function () {
      if (this.type === "file") input = this;
      else realClick.call(this);
    };
    try { zipRow.click(); }
    finally { HTMLInputElement.prototype.click = realClick; }

    if (!input) return alert("Could not reach Import ZIP.");
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function openSheet(zipRow) {
    const box = document.createElement("dialog");
    box.style.cssText = "position:fixed!important;inset:0!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;overflow:hidden!important;transform:none!important;animation:none!important";
    const host = document.createElement("div");
    host.style.cssText = "position:absolute;inset:0";
    box.appendChild(host);
    const root = host.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${CSS}</style><div class="root"><div class="dim"></div><div class="sheet">
      <div class="head"><span>Create from Template</span><button class="x">✕</button></div>
      <div class="body">${TEMPLATES.map((t, i) => `
        <button class="item" data-i="${i}"><svg viewBox="0 0 64 64">${t.art}</svg>
        <div><div class="name">${t.name}${t.badge ? `<span class="badge">${t.badge}</span>` : ""}</div>
        <div class="text">${t.text}</div></div></button>`).join("")}
      </div></div></div>`;
    document.body.appendChild(box);
    box.showModal();

    const close = () => { box.close(); box.remove(); };
    box.addEventListener("cancel", e => { e.preventDefault(); close(); });
    root.querySelector(".x").onclick = close;
    root.querySelector(".dim").onclick = close;
    root.querySelectorAll(".item").forEach(b => b.onclick = () => {
      close();
      create(TEMPLATES[b.dataset.i], zipRow);
    });
  }

  window.addEventListener("click", e => {
    let row = e.composedPath()[0];
    while (row && row.parentElement) {
      const text = row.textContent;
      const around = row.parentElement.textContent;
      if (text.includes("From a template") && !text.includes("Import ZIP") && around.includes("Import ZIP")) {
        const zipRow = [...row.parentElement.children].find(c => c.textContent.includes("Import ZIP"));
        e.stopImmediatePropagation();
        e.preventDefault();
        openSheet(zipRow);
        return;
      }
      row = row.parentElement;
    }
  }, true);

  if (typeof RELEASES !== "undefined") {
    RELEASES[0].changes.push([RELEASES[0].changes[0][0], "Projects", "New templates: Snake, Python, Three.js, Phaser, React and more"]);
  }
})();
// END OF TEMPLATES
