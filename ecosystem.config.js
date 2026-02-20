module.exports = {
  apps: [
    {
      name: "node-app",
      script: "server.js",
      instances: "4",   // Use all CPU cores
      exec_mode: "cluster"
    }
  ]
};
