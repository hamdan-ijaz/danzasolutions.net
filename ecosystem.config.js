module.exports = {
  apps: [
    {
      name: "danza-web",
      cwd: "/home/danza/apps/web",
      script: "node_modules/.bin/next",
      args: "start -p 4000",
      env: { NODE_ENV: "production", PORT: "4000" },
    },
    {
      name: "danza-academy",
      cwd: "/home/danza/apps/academy",
      script: "node_modules/.bin/next",
      args: "start -p 4001",
      env: { NODE_ENV: "production", PORT: "4001" },
    },
  ],
};
