const fs = require("fs");
const path = require("path");
const filesDir = "./files";
const supportedExtensions = new Set([".txt", ".csv", ".json", ".xml"]);

function printTotal(total) {
  console.log(
    total === undefined
      ? "No numbers for calculating"
      : `The sum of the numbers in the files: ${total}`
  );
}

fs.readdir(filesDir, (error, fileNames) => {
  if (error) {
    return printTotal();
  }

  const files = fileNames.filter((fileName) =>
    supportedExtensions.has(path.extname(fileName))
  );
  let remaining = files.length;
  if (remaining === 0) {
    return printTotal();
  }

  let total;
  for (const fileName of files) {
    const filePath = path.join(filesDir, fileName);
    fs.readFile(filePath, "utf8", (readError, contents) => {
      if (!readError) {
        for (const [digits] of contents.matchAll(/\d+/g)) {
          total = (total ?? 0n) + BigInt(digits);
        }
      }

      remaining -= 1;
      if (remaining === 0) {
        printTotal(total);
      }
    });
  }
});
