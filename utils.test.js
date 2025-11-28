const { restrictLength } = require('./utils');

describe('restrictLength string truncation tests', () => {
  test.each([
    ['Hello world', 5, 'Hello...'],
    ['Testing', 7, 'Testing'],
    ['JavaScript', 4, 'Java...'],
    ['Short', 10, 'Short'],
    ['Long text that needs cutting', 8, 'Long tex...'],
    ['', 5, ''],
    ['abc', 3, 'abc'],
  ])('for string "%s" with maxLength %i should return "%s"', (str, maxLength, expected) => {
    expect(restrictLength(str, maxLength)).toBe(expected);
  });
});

describe('restrictLength error handling tests', () => {
  test.each([
    [123, 5],
    [null, 10],
    [undefined, 3],
    [{}, 7],
    [[], 5],
    [true, 4],
    [42, 2],
  ])('for non-string input %p with maxLength %i should throw error', (input, maxLength) => {
    expect(() => restrictLength(input, maxLength)).toThrow('Input must be a string');
  });
});