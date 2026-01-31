import { readAllFiles } from "~/rag/read-file/index.ts";
import { randomUUID } from "crypto";
import { resumeCollection } from "~/rag/db/index.ts";

async function initialResumeCollection() {
  const filesData = await readAllFiles();

  await resumeCollection.add({
    ids: filesData.map(() => randomUUID()),
    documents: filesData.map((fileData) => fileData.text),
    metadatas: filesData.map((fileData) => ({ filePath: fileData.filePath })),
  });
}

async function resumeRagPipeline({
  query,
  nResults,
}: {
  query: string;
  nResults: number;
}) {
  const resumeCount = await resumeCollection.count();

  if (resumeCount === 0) {
    await initialResumeCollection();
  }

  const result = await resumeCollection.query({
    queryTexts: [query],
    nResults: nResults,
    include: ["documents", "metadatas", "embeddings", "distances"],
  });

  return result;
}

export { resumeRagPipeline };
