module.exports = {
  apps: [
    {
      name: "api",
      script: "server.js",
      instances: 1,
      autorestart: true,
      env: {
        NODE_ENV: "production"
      }
    }
  ]
}
