// https://adventofcode.com/2024/day/3

const Utils = require("../../utils/utils");

function solvePartOne(testCases) {
  let result = 0;
  const regex = new RegExp("mul\\(\\d+,\\d+\\)", "g");

  testCases.forEach((testCase) => {
    const inputs = testCase.trim().split(" ");

    for (let i = 0; i < inputs.length; i++) {
      const multiplicationMatches = inputs[i].match(regex);
      if (multiplicationMatches != null) {
        multiplicationMatches.forEach((match) => {
          const [left, right] = match
            .replace("mul(", "")
            .replace(")", "")
            .split(",");
          result += Number(left) * Number(right);
        });
      }
      // console.log("multiplicationMatches", multiplicationMatches);
    }

    // result++;
  });
  return result;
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
