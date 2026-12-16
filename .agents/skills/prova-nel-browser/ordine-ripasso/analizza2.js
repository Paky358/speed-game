// come analizza.js ma per ogni partita di un diario con più partite (oserie): node analizza2.js <cartella>
const fs = require("fs"), path = require("path"), cp = require("child_process");
const dir = process.argv[2], f = fs.readdirSync(dir).find(x => x.endsWith("-diario.json"));
const L = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
L.filter(x => x.fasi).forEach((R, i) => { const tmp = path.join(dir, "_" + (R.run || i)); fs.mkdirSync(tmp, { recursive: true }); fs.writeFileSync(path.join(tmp, (R.run || i) + "-diario.json"), JSON.stringify([R])); console.log(cp.execFileSync(process.execPath, [path.join(__dirname, "analizza.js"), tmp]).toString()); fs.rmSync(tmp, { recursive: true }); });
