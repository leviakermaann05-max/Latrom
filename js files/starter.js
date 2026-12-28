// ---------- Latrom: starter code for new projects ----------
// Loads after script.js, projects.js and changelog.js

RELEASES[0].changes.push(
  ["new", "PROJECTS", "New empty projects start with HTML, CSS and JavaScript starter code"]
);

function starterFiles(title) {
  const safeTitle = title.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  return {
    "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello, world!</h1>
<h1>(please share to others so i can update and add more features in the future..thank you!)</h1>

</body>
</html>
`,
    "style.css": `body {
  margin: 0;
  padding: 24px;
  font-family: sans-serif;
  text-align: center;
}

button {
  padding: 12px 24px;
  font-size: 16px;
}
`,
    "script.js": `const btn = document.getElementById("btn");
let taps = 0;

btn.addEventListener("click", () => {
  taps++;
  btn.textContent = "Tapped " + taps;
});
`
  };
}

const openWithoutStarter = openFile;

openFile = function (...args) {
  const p = project();

  if (p && !p.started) {
    const names = Object.keys(p.files);
    if (!p.repo && names.length === 1 && names[0] === "index.html" && p.files["index.html"] === "") {
      Object.assign(p.files, starterFiles(p.name));
      docs.clear();
    }
    p.started = true;
    save();
  }

  return openWithoutStarter(...args);
};

// END OF STARTER
