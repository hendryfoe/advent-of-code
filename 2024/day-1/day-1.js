// https://adventofcode.com/2024/day/1

const Utils = require("../../utils/utils");

function solvePartOne(testCases) {
  const leftNumbers = [];
  const rightNumbers = [];
  let totalDistance = 0;

  testCases.forEach((testData) => {
    const [leftNumber, rightNumber] = testData.split(" ");
    leftNumbers.push(Number(leftNumber));
    rightNumbers.push(Number(rightNumber));
  });

  leftNumbers.sort((a, b) => a - b);
  rightNumbers.sort((a, b) => a - b);

  leftNumbers.forEach((leftNumber, index) => {
    const currentRightNumber = rightNumbers[index];
    totalDistance += Math.abs(leftNumber - currentRightNumber);
  });

  return totalDistance;
}

function solvePartTwo(testCases) {
  const leftNumbers = [];
  const rightNumbersMap = new Map();
  let similarityScore = 0;

  testCases.forEach((testData) => {
    const [leftNumber, rightNumber] = testData.split(" ");
    leftNumbers.push(Number(leftNumber));

    const key = Number(rightNumber);
    const count = rightNumbersMap.get(key) || 0;
    rightNumbersMap.set(key, count + 1);
  });

  leftNumbers.forEach((value) => {
    similarityScore += value * (rightNumbersMap.get(value) || 0);
  });

  return similarityScore;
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
