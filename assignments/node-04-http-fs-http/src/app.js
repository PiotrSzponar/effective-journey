const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const url = require("node:url");

const calculations = new Map([
  ["add", (a, b) => a + b],
  ["sub", (a, b) => a - b],
  ["mul", (a, b) => a * b],
  ["div", (a, b) => a / b],
]);

function sendText(res, status, text) {
  res.writeHead(status, { "Content-Type": "text/html" });
  res.end(text);
}

function parseOperand(value) {
  return typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;
}

function handleCalculator(res, { operation, a, b }) {
  const calculate = calculations.get(operation);
  if (!calculate) {
    return sendText(res, 400, "Operation unknown");
  }

  const left = parseOperand(a);
  const right = parseOperand(b);
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    return sendText(res, 400, "Invalid arguments");
  }
  if (operation === "div" && right === 0) {
    return sendText(res, 400, "Division by zero");
  }

  sendText(res, 200, String(calculate(left, right)));
}

function handleFile(res, { operation, filename, text }) {
  if (operation !== "create" && operation !== "read") {
    return sendText(res, 400, "Operation unknown");
  }

  const needsText = operation === "create" || text !== undefined;
  if (typeof filename !== "string" || filename === "" ||
      path.isAbsolute(filename) || filename.includes("\0") ||
      (needsText && typeof text !== "string")) {
    return sendText(res, 400, "Invalid arguments");
  }

  try {
    if (operation === "read") {
      const contents = fs.readFileSync(filename, "utf8");
      return sendText(res, 200, contents);
    }

    try {
      fs.writeFileSync(filename, text, { encoding: "utf8", flag: "wx" });
    } catch (error) {
      if (error.code !== "EEXIST") {
        throw error;
      }
      fs.writeFileSync(filename, text, "utf8");
      return sendText(res, 200, `${filename} was updated`);
    }
    return sendText(res, 201, `${filename} was created`);
  } catch (error) {
    if (error.code === "ENOENT") {
      return sendText(res, 404, "File not found");
    }
    return sendText(res, 500, "Internal server error");
  }
}

const app = http.createServer((req, res) => {
  if (req.method !== "GET") {
    return sendText(res, 405, "Method not allowed");
  }

  const { pathname, query } = url.parse(req.url, true);
  if (pathname === "/calc") {
    return handleCalculator(res, query);
  }
  if (pathname === "/fs") {
    return handleFile(res, query);
  }
  return sendText(res, 404, "Not found");
});

module.exports = app;
