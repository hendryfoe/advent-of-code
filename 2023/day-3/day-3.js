// https://adventofcode.com/2023/day/3

const Utils = require('../utils/utils');

function prepare(testCases) {
  // determine the "number index" per "row"
  // row index 0 => [
  //   {
  //     value: '467',
  //     columns: [0,1,2]
  //   },
  //   {
  //     value: '114',
  //     columns: [5,6,7]
  //   }
  // ]
  const numbersMatrix = new Map();
  let totalData = 0;
  const matrix = testCases.map((tc, tcIndex) => {
    const columns = tc.split('');

    let numbers = new Map();
    let numberStringIndexes = [];
    let numberString = '';

    columns.forEach((c, cIndex) => {
      const charIsNaN = Number.isNaN(Number(c));

      if (c !== '' && charIsNaN === false) {
        numberString += c;
        numberStringIndexes.push(cIndex);
      }

      // edge case: when column index is last and last char is digit
      if (
        (charIsNaN === true || cIndex === columns.length - 1) &&
        numberString !== '' &&
        numberStringIndexes.length > 0
      ) {
        // calculate all total directly
        totalData += Number(numberString);

        numbers.set(numbers.size, {
          value: Number(numberString),
          columns: numberStringIndexes
        });
      }

      if (charIsNaN === true) {
        numberString = '';
        numberStringIndexes = [];
      }
    });

    if (numbers.size > 0) {
      numbersMatrix.set(tcIndex, numbers);
    }

    return columns;
  });

  return { matrix, numbersMatrix, totalData };
}

function isValidChar(value) {
  return /[^\d\.]/.test(value);
}

function solvePartOne(testCases) {
  let { matrix, numbersMatrix, totalData } = prepare(testCases);

  for (const [rowIndex, numbers] of numbersMatrix) {
    for (const [_, { columns, value }] of numbers) {
      const numberMapValueColumns = columns;
      let isValidNumber = false;

      for (let i = 0; i < numberMapValueColumns.length; i++) {
        const columnIndex = numberMapValueColumns[i];

        // check surrounding characters
        // TL T TR
        // L  5  R
        // BL B BR
        for (let x = -1; x <= 1; x++) {
          if (matrix[rowIndex + x] == null) {
            continue;
          }
          for (let y = -1; y <= 1; y++) {
            if (matrix[rowIndex + x][columnIndex + y] != null) {
              if (isValidChar(matrix[rowIndex + x][columnIndex + y])) {
                isValidNumber = true;
                break;
              }
            }
          }
        }
      }

      if (!isValidNumber) {
        totalData -= Number(value);
      }
    }
  }

  return totalData;
}

function solvePartTwo(testCases) {
  let { matrix, numbersMatrix } = prepare(testCases);
  let total = 0;

  for (let i = 0; i < matrix.length; i++) {
    const row = matrix[i];
    // console.log('numbersMatrix', numbersMatrix.get(i));

    for (let j = 0; j < row.length; j++) {
      const column = row[j];

      if (column === '*') {
        let data = [];

        for (const [rowIndex, numbers] of numbersMatrix) {
          for (const [_, { columns, value }] of numbers) {
            const numberMapValueColumns = columns;
            let isValidNumber = false;

            for (let i = 0; i < numberMapValueColumns.length; i++) {
              const columnIndex = numberMapValueColumns[i];

              // check surrounding characters
              // TL T TR
              // L  5  R
              // BL B BR
              for (let x = -1; x <= 1; x++) {
                if (matrix[rowIndex + x] == null) {
                  continue;
                }
                for (let y = -1; y <= 1; y++) {
                  if (matrix[rowIndex + x][columnIndex + y] != null) {
                    if (isValidChar(matrix[rowIndex + x][columnIndex + y])) {
                      isValidNumber = true;
                      break;
                    }
                  }
                }
              }
            }

            if (!isValidNumber) {
              totalData -= Number(value);
            }
          }
        }
        // check surrounding characters
        // TL T TR
        // L  5  R
        // BL B BR
        //   for (let x = -1; x <= 1; x++) {
        //     if (matrix[i + x] == null) {
        //       continue;
        //     }
        //     for (let y = -1; y <= 1; y++) {
        //       const value = matrix[i + x][j + y];
        //       let tempValue = null;
        //       if (value != null && /[\d]/.test(value) === true) {
        //         for (const [_, { value, columns }] of numbersMatrix.get(i + x)) {
        //           if (columns.includes(j + y)) {
        //             // console.log('columns', i + x, j + y, value, columns);
        //             tempValue = value;
        //             data.push(value);
        //             // console.log('aaaa', value, a);
        //             // break;
        //           }
        //         }
        //         // if (tempValue != null) {
        //         //   break;
        //         // }
        //       }
        //     }
        //   }
        //   // console.log('data', data);

        //   if (data.length === 2) {
        //     console.log('data', data);
        //     const [first, last] = data;
        //     total += first * last;
        //   }
      }
    }
  }

  return total;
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
