// https://adventofcode.com/2023/day/4

const Utils = require('../utils/utils');

function isWinByBinarySearch(values, target) {
  let low = 0;
  let high = values.length - 1;

  while (low <= high) {
    const mid = Math.floor(low + (high - low) / 2);

    if (values[mid] === target) {
      return true;
    } else if (values[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return false;
}

function solvePartOne(testCases) {
  let grandTotal = 0;

  testCases
    .filter(Boolean)
    .map((tc) => tc.split(': ')[1])
    .map((tc) => tc.split(' | '))
    .forEach((tc) => {
      const winningNumbers = tc[0].split(' ').filter(Boolean);
      const myNumbers = tc[1].split(' ').filter(Boolean).sort();

      let totalPoint = 0;

      for (let i = 0; i < winningNumbers.length; i++) {
        // do binary search comparing myNumbers and winningNumbers
        const isWin = isWinByBinarySearch(myNumbers, winningNumbers[i]);
        if (isWin) {
          totalPoint++;
        }
      }

      if (totalPoint > 0) {
        grandTotal += Math.pow(2, totalPoint - 1);
      }
    });
  return grandTotal;
}

function solvePartTwo(testCases) {
  /** @type Map<number, number> */
  let scratchcards = new Map();
  let grandTotal = 0;

  testCases
    .filter(Boolean)
    .map((tc) => tc.split(': ')[1])
    .map((tc) => tc.split(' | '))
    .forEach((tc, cardNumber) => {
      const winningNumbers = tc[0].split(' ').filter(Boolean);
      const myNumbers = tc[1].split(' ').filter(Boolean).sort();

      let totalPoint = 0;

      for (let i = 0; i < winningNumbers.length; i++) {
        // do binary search comparing myNumbers and winningNumbers
        const isWin = isWinByBinarySearch(myNumbers, winningNumbers[i]);
        if (isWin) {
          totalPoint++;
        }
      }

      // cardNumber is `index of card`
      // card is start from 1, so need to +1
      const currentCardNumber = cardNumber + 1;
      let totalCard = scratchcards.get(currentCardNumber) ?? 0;
      totalCard += 1;
      scratchcards.set(currentCardNumber, totalCard);

      for (let j = 1; j <= totalPoint; j++) {
        // this iteration should start from next card index
        const nextCard = currentCardNumber + j;
        let nextTotalCard = scratchcards.get(nextCard) ?? 0;
        nextTotalCard += totalCard;
        scratchcards.set(nextCard, nextTotalCard);
      }

      grandTotal += totalCard;
    });

  return grandTotal;
}

function solve(simpleTestCases = [], fullTestCases = []) {
  return {
    partOne: {
      simple: solvePartOne(simpleTestCases) ?? null,
      full: solvePartOne(fullTestCases) ?? null
    },
    partTwo: {
      simple: solvePartTwo(simpleTestCases) ?? null,
      full: solvePartTwo(fullTestCases) ?? null
    }
  };
}

const simpleTestCases = Utils.getTestCases('./test-cases-1.txt');
const fullTestCases = Utils.getTestCases('./test-cases-2.txt');

const result = JSON.stringify(solve(simpleTestCases, fullTestCases), null, 2);

console.log(result);
