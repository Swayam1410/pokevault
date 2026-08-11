const { execSync } = require('child_process');
const fs = require('fs');

async function deploy() {
  console.log('Fetching surge...');
  const res = await fetch('https://registry.npmjs.org/surge/latest');
  const json = await res.json();
  console.log('Surge latest version:', json.version);

  // We can also deploy using free static host or surge
  try {
    const output = execSync('npx.cmd surge . pokevault-trader.surge.sh').toString();
    console.log('Deploy output:', output);
  } catch(e) {
    console.log(e.stdout ? e.stdout.toString() : e.message);
  }
}

deploy().catch(console.error);
