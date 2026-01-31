import path from "path";
import fs from "fs/promises";
import { PDFParse } from "pdf-parse";

async function readFile(fileName: string) {
  const filePath = path.resolve(
    process.cwd(),
    `${process.env.FILE_DIR_RELATIVE_PATH}/${fileName}`,
  );

  const pdfParser = new PDFParse({
    url: filePath,
  });

  const content = await pdfParser.getText();

  return {
    text: content.text,
    filePath,
  };
}

async function getFileNameList() {
  const entries = await fs.readdir(`${process.env.FILE_DIR_RELATIVE_PATH}`, {
    withFileTypes: true,
  });

  const fileNameList = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name);

  return fileNameList;
}

async function readAllFiles() {
  const promiseReadFile = [];
  const fileNameList = await getFileNameList();

  for (const fileName of fileNameList) {
    promiseReadFile.push(readFile(fileName));
  }

  const finalResult = await Promise.all(promiseReadFile);

  return finalResult;
}

export { readAllFiles };
