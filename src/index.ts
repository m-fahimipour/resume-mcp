import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { server } from "~/server/index.ts";

// @SideEffect Import Tools
import "~/tools/resume/index.ts";

async function main() {
  const transport = new StdioServerTransport();

  try {
    await server.connect(transport);
    console.error("Server connected and running.");
  } catch (error) {
    console.error("Error starting server:", error);
  }
}

await main();
