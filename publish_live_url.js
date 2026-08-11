const { spawn } = require('child_process');

async function createPublicUrl() {
  console.log('Deploying live public HTTPS endpoint...');

  const tunnel = spawn('ssh', ['-o', 'StrictHostKeyChecking=no', '-R', '80:localhost:3000', 'nokey@localhost.run'], {
    stdio: ['ignore', 'pipe', 'pipe']
  });

  tunnel.stdout.on('data', (data) => {
    console.log('PUBLIC URL STDOUT:', data.toString());
  });

  tunnel.stderr.on('data', (data) => {
    console.log('PUBLIC URL STDERR:', data.toString());
  });
}

createPublicUrl().catch(console.error);
