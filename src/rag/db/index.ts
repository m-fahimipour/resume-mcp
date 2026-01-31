import { OllamaEmbeddingFunction } from "@chroma-core/ollama";
import { ChromaClient } from "chromadb";

const chromaClient = new ChromaClient({});

// await chromaClient.deleteCollection({
//   name: "resume",
// });

const resumeCollection = await chromaClient.getOrCreateCollection({
  name: "resume",
  embeddingFunction: new OllamaEmbeddingFunction({
    model: "qwen3-embedding:0.6b",
  }),
  configuration: {
    hnsw: {
      space: "l2",
    },
  },
});

export { resumeCollection };
