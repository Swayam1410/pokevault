const { spawn } = require('child_process');

function startTunnel() {
  console.log('Starting Pinggy / Localhost Tunnel...');

  // pinggy.io SSH tunnel for instant stable HTTPS URL
  const pinggy = spawn('ssh', ['-p', '443', '-R0:localhost:3000', '-o', 'StrictHostKeyChecking=no', 'qr@a.pinggy.io'], {
    stdio: ['ignore', 'pipe', 'pipe']
  });

  pinggy.stdout.on('data', (data) => {
    const text = data.toString();
    console.log('PINGGY STDOUT:', text);
  });

  pinggy.stderr.on('data', (data) => {
    const text = data.toString();
    console.log('PINGGY STDERR:', text);
  });
}

startTunnel();
