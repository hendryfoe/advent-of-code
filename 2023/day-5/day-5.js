// https://adventofcode.com/2023/day/5

const Utils = require("../utils/utils");

function solvePartOne(testCases) {
  const seeds = testCases[0].split(" ").slice(1);
  const categories = new Map();

  let isNextCategory = false;
  testCases.slice(2).forEach((tc) => {
    if (tc === "" || tc == null) {
      isNextCategory = true;
    } else if (tc.indexOf("map:")) {
      // seed-to-soil map:
      const [sourceCategory, _, destinationCategory] = tc
        .split(" ")[0]
        .split("-");
    } else {
      // 50 98 2
      const [destinationRangeStart, sourceRangeStart, rangeLength] =
        tc.split(" ");
    }
  });
}

function solvePartTwo(testCases) {}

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
