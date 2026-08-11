const { execSync } = require('child_process');
const path = require('path');

try {
  console.log('Installing surge deployment engine...');
  execSync('& "C:\\Users\\swaya\\AppData\\Roaming\\Antigravity\\bin\\agy-node.cmd" -e "const {execSync} = require(\'child_process\'); execSync(\'npm install surge --no-save\');"', { shell: 'powershell.exe' });
} catch(e) {
  console.log('Installation step note:', e.message);
}

try {
  console.log('Deploying website...');
  const surgeBin = path.join(__dirname, 'node_modules', 'surge', 'lib', 'cli.js');
  const out = execSync(`& "C:\\Users\\swaya\\AppData\\Roaming\\Antigravity\\bin\\agy-node.cmd" "${surgeBin}" dist pokevault-trader-app.surge.sh`, { shell: 'powershell.exe' });
  console.log(out.toString());
} catch(e) {
  console.log('Deploy result:', e.stdout ? e.stdout.toString() : e.message);
}
