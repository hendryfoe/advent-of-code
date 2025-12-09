// https://adventofcode.com/2024/day/1

const Utils = require("../../utils/utils");

// Source - https://stackoverflow.com/a
// Posted by Enrique, modified by community. See post 'Timeline' for change history
// Retrieved 2025-12-08, License - CC BY-SA 4.0
// there is a condition where dialStartIndex is less than -100 or more than 100
function mod(value, modulus) {
  return ((value % modulus) + modulus) % modulus;
}

function divmod(value, modulus) {
  return {
    div: Math.floor(value / modulus),
    mod: mod(value, modulus),
  };
}

function solvePartOne(testCases) {
  const directionsRotation = [];
  let rotationStart = 50;
  let passwordCount = 0;

  testCases.forEach((testData) => {
    const direction = testData.slice(0, 1); // L or R
    const rotation = Number(testData.slice(1)); // number of steps
    directionsRotation.push({ direction, rotation });
  });

  directionsRotation.forEach(({ direction, rotation }) => {
    if (direction === "L") {
      const distance = rotationStart - rotation;
      rotationStart = mod(distance, 100);
    } else if (direction === "R") {
      const distance = rotationStart + rotation;
      rotationStart = mod(distance, 100);
    }

    if (rotationStart === 0) {
      passwordCount += 1;
    }
  });

  return passwordCount;
}

// https://github.com/hyperneutrino/advent-of-code/blob/main/2025/day-01/part-2.py
function solvePartTwo(testCases) {
  const directionsDistance = [];
  let rotationStart = 50;
  let passwordCount = 0;
  let realRotation = 50;

  testCases.forEach((testData) => {
    const direction = testData.slice(0, 1); // L or R
    const rotation = Number(testData.slice(1)); // number of steps
    directionsDistance.push({ direction, rotation });
  });

  directionsDistance.forEach(({ direction, rotation }) => {
    const previousRotationStart = rotationStart;

    if (direction === "L") {
      const distance = rotationStart - rotation;
      const { div, mod: modd } = divmod(-rotation, -100);
      passwordCount += div;

      if (rotationStart !== 0 && rotationStart + modd <= 0) {
        passwordCount += 1;
      }

      rotationStart = mod(distance, 100);
    } else if (direction === "R") {
      const distance = rotationStart + rotation;
      const { div, mod: modd } = divmod(rotation, 100);
      passwordCount += div;

      if (rotationStart + modd >= 100) {
        passwordCount += 1;
      }

      rotationStart = mod(distance, 100);
    }
  });

  return passwordCount;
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
