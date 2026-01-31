import z from "zod";
import { resumeRagPipeline } from "~/rag/index.ts";
import { server } from "~/server/index.ts";

server.registerTool(
  "matched-list-resumes",
  {
    description:
      "this tool is used to find matched resumes based on user query",
    inputSchema: {
      userQuery: z.string().describe("The user's job query"),
      maxResults: z
        .number()
        .default(1)
        .describe("Maximum number of results to return"),
    },
    outputSchema: {
      documents: z.array(
        z.object({
          resumeText: z.string().describe("The text content of the resume"),
          filePath: z.string().describe("The file path of the resume"),
        }),
      ),
    },
  },
  async ({ userQuery, maxResults }) => {
    const result = await resumeRagPipeline({
      query: userQuery,
      nResults: maxResults,
    });

    console.error(result.embeddings[0]);
    console.error(result.rows());
    return {
      content: [
        
      ],
      structuredContent: {},
    };
  },
);
