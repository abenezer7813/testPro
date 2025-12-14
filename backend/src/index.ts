import { Hono } from "hono";
import { serve } from "@hono/node-server";
import employees from "./routes/employees"

const app = new Hono();

app.get("/", (c) => c.text("Backend running"));

app.route('/api',employees)

serve({
  fetch: app.fetch,
  port: 3001
});
console.log(`Backend running on port 3001`);
