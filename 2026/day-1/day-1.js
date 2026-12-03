// https://adventofcode.com/2026/day/1

const Utils = require("../../utils/utils");

function solvePartOne(testCases) {
  const numWithQty = new Map();

  for (let i = 0; i < testCases.length - 1; i++) {
    const num = Number(testCases[i]);
    const hasQty = numWithQty.has(num);

    numWithQty.set(num, hasQty ? numWithQty.get(num) + 1 : 1);
  }

  let result = 1;
  const sortedData = Array.from(numWithQty.entries())
    .toSorted((a, b) => a[0] - b[0])
    .toSorted((a, b) => b[1] - a[1])
    .slice(0, 3);
  sortedData.forEach(([value]) => {
    result *= value;
  });

  return result;
}

function solvePartTwo(testCases) {
  const numWithQty = new Map();

  for (let i = 0; i < testCases.length - 1; i++) {
    const num = Number(testCases[i]);
    const hasQty = numWithQty.has(num);

    numWithQty.set(num, hasQty ? numWithQty.get(num) + 1 : 1);
  }

  let result = 1;
  const sortedData = Array.from(numWithQty.entries())
    .toSorted((a, b) => b[0] - a[0])
    .toSorted((a, b) => a[1] - b[1])
    .slice(0, 3);
  sortedData.forEach(([value]) => {
    result *= value;
  });

  return result;
}

function solve(simpleTestCases = [], fullTestCases = []) {
  return {
    partOne: {
      simple: solvePartOne(simpleTestCases) ?? null,
      full: solvePartOne(fullTestCases) ?? null,
    },
    partTwo: {
      simple: solvePartTwo(simpleTestCases) ?? null,
      full: solvePartTwo(fullTestCases) ?? null,
    },
  };
}

const simpleTestCases = Utils.getTestCases("./test-cases-1.txt");
const fullTestCases = Utils.getTestCases("./test-cases-2.txt");

const result = JSON.stringify(solve(simpleTestCases, fullTestCases), null, 2);

console.log(result);
