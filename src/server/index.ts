import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import z from "zod";

const server = new McpServer(
  {
    name: "matched-resume",
    version: "0.0.1",
    description: "this is a service for finding matched resumes",
  },
  {
    capabilities: {
      tools: {
        listChanged: true,
      },
    },
  }
);

export { server };
