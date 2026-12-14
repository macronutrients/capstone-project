const fs = require("node:fs");
const path = require("node:path");

let schema = fs.readFileSync("prisma/schema.prisma", "utf8");

const generator = path.resolve(
  "node_modules/prisma-client-v6/generator-build/index.js"
);

schema = schema.replace(
  /provider\s*=\s*"prisma-client-js"/,
  `provider = ${JSON.stringify(`node "${generator}"`)}`
);

schema = schema.replace(
  /output\s*=\s*"[^"]*"/,
  'output = "../generated/prisma-deploy"'
);

schema = schema.replace(
  /datasource db\s*\{[\s\S]*?\}/,
  'datasource db {\n  provider = "postgresql"\n  url = env("DATABASE_URL")\n}'
);

fs.writeFileSync("prisma/schema.client.prisma", schema);
console.log("Deployment schema prepared with the Prisma 6 generator.");
