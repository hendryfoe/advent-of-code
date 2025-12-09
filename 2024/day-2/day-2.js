// https://adventofcode.com/2024/day/2

const Utils = require("../../utils/utils");

function solvePartOne(testCases) {
  let result = 0;
  testCases.forEach((testCase) => {
    const levels = testCase.trim().split(" ");
    let previous;
    let isDecreasing;

    for (let i = 0; i < levels.length; i++) {
      const current = Number(levels[i]);

      if (previous != null) {
        // The levels are either "all increasing" or "all decreasing"
        if (isDecreasing == null) {
          isDecreasing = current < previous;
        } else {
          if (isDecreasing && current > previous) {
            return;
          }

          if (!isDecreasing && current < previous) {
            return;
          }
        }

        // Any two adjacent levels differ by "at least one" and "at most three".
        if (
          Math.abs(previous - current) < 1 ||
          Math.abs(previous - current) > 3
        ) {
          return;
        }
      }

      previous = current;
    }

    result++;
  });

  return result;
}

function solvePartTwo(testCases) {
  let result = 0;
  testCases.forEach((testCase) => {
    const levels = testCase.trim().split(" ");

    let previous;
    let isDecreasing;
    let tolerance = 1;
    let previousIndex = 0;
    let currentIndex = 0;
    let clonedLevels = [...levels];

    while (currentIndex !== clonedLevels.length) {
      const current = Number(clonedLevels[currentIndex]);

      if (tolerance < 0) {
        console.log(levels.join(" "));
        // console.log(
        //   "levels",
        //   { currentIndex, current, previousIndex, previous, tolerance },
        //   clonedLevels,
        //   levels
        // );
        return;
      }

      /**
       * [90, 90, 93, 90, 83, 82, 80, 79]
       * [90, __, 93, 90, 83, 82, 80, 79]
       * [90, __, __, 90, 83, 82, 80, 79]
       */

      // [90, 93, 90, 83, 82, 80, 79][(90, (93)[p], (90)[c])];
      // prevIndex = 1;
      // currIndex = 2;
      // [90, 93, 83, 82, 80, 79];

      if (previous != null && previousIndex < currentIndex) {
        // The levels are either "all increasing" or "all decreasing"
        if (isDecreasing == null) {
          isDecreasing = current < previous;
        } else {
          if (isDecreasing && current > previous) {
            tolerance--;
            // console.log(
            //   "111",
            //   { currentIndex, current, previousIndex, previous },
            //   clonedLevels,
            //   clonedLevels[currentIndex]
            // );
            clonedLevels.splice(currentIndex, 1);
            currentIndex = 0;
            previousIndex = 0;
            previous = null;
            // isDecreasing = null;
            // currentIndex = previousIndex;
            // if (previousIndex === 0) {
            //   previous = null;
            // } else {
            //   previousIndex--;
            //   previous = Number(clonedLevels[previousIndex]);
            // }
            continue;
          }

          if (!isDecreasing && current < previous) {
            tolerance--;
            // console.log(
            //   "222",
            //   { currentIndex, current, previousIndex, previous },
            //   clonedLevels,
            //   clonedLevels[currentIndex]
            // );
            clonedLevels.splice(previousIndex, 1);
            currentIndex = 0;
            previousIndex = 0;
            previous = null;
            // isDecreasing = null;
            // currentIndex = previousIndex;
            // if (previousIndex === 0) {
            //   previous = null;
            // } else {
            //   previousIndex--;
            //   previous = Number(clonedLevels[previousIndex]);
            // }
            continue;
          }
        }

        // Any two adjacent levels differ by "at least one" and "at most three".
        if (
          Math.abs(previous - current) < 1 ||
          Math.abs(previous - current) > 3
        ) {
          tolerance--;
          // console.log(
          //   "333",
          //   { currentIndex, current, previousIndex, previous },
          //   clonedLevels,
          //   clonedLevels[currentIndex]
          // );
          clonedLevels.splice(previousIndex, 1);
          currentIndex = 0;
          previousIndex = 0;
          previous = null;
          // isDecreasing = null;
          continue;
        }
      }

      // console.log("currentIndex", {
      //   previous,
      //   current,
      //   currentIndex,
      //   "clonedLevels.length": clonedLevels.length,
      //   clonedLevels,
      //   levels,
      // });
      previous = current;
      previousIndex = currentIndex;

      currentIndex++;
    }

    // console.log("tolerance", { previous, tolerance }, levels, clonedLevels);
    result++;
  });

  return result;
}

function solve(simpleTestCases = [], fullTestCases = []) {
  return {
    // partOne: {
    //   simple: solvePartOne(simpleTestCases) ?? null,
    //   full: solvePartOne(fullTestCases) ?? null,
    // },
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
