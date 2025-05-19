module.exports = {
  apps: [{
    name: 'nextjs-app',
    script: 'npm',
    args: 'next start', // or "next start" if using Next.js built-in script
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
};
