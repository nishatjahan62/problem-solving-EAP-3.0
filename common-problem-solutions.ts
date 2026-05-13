/*

Remove duplicates from a string
Write a function to remove duplicate characters from a string while maintaining order.

Find the longest increasing subsequence
Given an array of numbers, find the length of the longest strictly increasing subsequence.

Count the number of vowels in a string
Write a function to count all vowels (a, e, i, o, u) in a given string.

Find the majority element in an array
Given an array, find the element that appears more than n/2 times, if it exists.

Rotate a string by k positions
Write a function to rotate a string to the right by k positions.
Example: "hello", k=2 → "lohel"

Find the missing elements in a consecutive sequence
Given an unsorted array of numbers that should form a consecutive sequence, return all missing numbers.

Rotate an array by k positions
Write a function to rotate an array to the right by k positions without using built-in rotate functions.

Find the missing number in an array
Given an array of numbers from 1 to n with one number missing, find the missing number efficiently.

Merge two sorted arrays
Write a function to merge two sorted arrays into one sorted array without using sort().

Find the longest substring without repeating characters
Given a string, find the length of the longest substring that contains no repeated characters.

Check if two arrays are equal
Write a function to check whether two arrays contain the same elements, regardless of order.

Move all zeros to the end of an array
Given an array, move all zeros to the end while maintaining the order of non-zero elements.

Implement your own map() function
Write a custom map() function that works like the built-in array map method.

Find the intersection of two arrays
Write a function that returns the common elements between two arrays.

Find the first non-repeating character in a string
Given a string, return the first character that does not repeat.

Check if a number is a perfect square without using Math.sqrt()
Write a function to determine if a number is a perfect square using loops or binary search.

*/

// Solutions of common Problem 1 (Reverse words in a sentence)

const reverseWord = (sentence: string): string => {
  const reversedSentence = sentence.trim().split(/\s+/).reverse().join(" ");
  return reversedSentence;
};

// Solutions of common Problem 2 (Find all pairs with a given sum in an array)

const findPairs = (arr: number[], target: number): [number, number][] => {
  const seen = new Set<number>();
  const pairs: [number, number][] = [];

  for (const num of arr) {
    const complement = target - num;

    if (seen.has(complement)) {
      pairs.push([complement, num]);
    }
    seen.add(num);
  }
  return pairs;
};

// Solutions of common Problem 3 (Check if an array is a palindrome)

const checkPalindrome = (arr: number[]): boolean => {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    if (arr[left] !== arr[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
};

// Solutions of common Problem 4 (Rotate a matrix 90 degrees clockwise)

const rotateMat90 = (matrix: number[][]): void => {
  const n = matrix.length;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], (matrix[j][i] = matrix[j][i]), matrix[i][j]];
    }
  }
  for (let i = 0; i < n; i++) {
    matrix[i].reverse();
  }
};

// Solutions of common Problem 5 (Remove duplicates from a string)

const removeDuplicates =(str : string):string=>{
const seen =new Set<string>()
let removedDuplicates=" "

for(const char of str){
  if(!seen.has(char)){
    seen.add(char)
    removedDuplicates += char
  }
}
return removedDuplicates
}

// Solutions of common Problem 6 (Find the longest increasing subsequence)

const findLongestIncreasingSub = (arr: number[]): number => {
    if (arr.length === 0) return 0;

    const dp = new Array(arr.length).fill(1);

    for (let i = 1; i < arr.length; i++) {
        for (let j = 0; j < i; j++) {
            if (arr[j] < arr[i]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
    }

    return Math.max(...dp);
};


// Solutions of common Problem 7 (Count the number of vowels in a string)

const countVowels = (str: string): number => {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    let count = 0;

    for (const char of str.toLowerCase()) {
        if (vowels.has(char)) count++;
    }

    return count;
};

// Solutions of common Problem 8 (Find the majority element in an array)

const findMajorityElement = (arr: number[]): number | null => {
    let candidate = arr[0];
    let count = 1;

  
    for (let i = 1; i < arr.length; i++) {
        if (count === 0) {
            candidate = arr[i];
            count = 1;
        } else if (arr[i] === candidate) {
            count++;
        } else {
            count--;
        }
    }

    const freq = arr.filter(n => n === candidate).length;
    return freq > arr.length / 2 ? candidate : null;
};

// Solutions of common Problem 9 (Rotate a string by k positions)
const rotateString = (str: string, k: number): string => {
    const n = str.length;
    const shift = k % n;         

    return str.slice(n - shift) + str.slice(0, n - shift);
};

// Solutions of common Problem 10 (Find the missing elements in a consecutive sequence)

const findMissingElements = (arr: number[]): number[] => {
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const seen = new Set(arr);
    const missing: number[] = [];

    for (let i = min; i <= max; i++) {
        if (!seen.has(i)) missing.push(i);
    }

    return missing;
};


// Solutions of common Problem 11 (Rotate an array by k positions)

const rotateArray = (arr: number[], k: number): number[] => {
    const n = arr.length;
    const shift = k % n;  

    return [...arr.slice(n - shift), ...arr.slice(0, n - shift)];
};

// Solutions of common Problem 12 (Find the missing number in an array)

const findMissingNumbers = (arr: number[]): number => {
    const n = arr.length + 1;           
    const expectedSum = (n * (n + 1)) / 2; 
    const actualSum = arr.reduce((a, b) => a + b, 0);

    return expectedSum - actualSum;
};


// Solutions of common Problem 13 (Merge two sorted arrays)
const mergeSorted = (a: number[], b: number[]): number[] => {
    const result: number[] = [];
    let i = 0, j = 0;

    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            result.push(a[i++]);
        } else {
            result.push(b[j++]);
        }
    }
    while (i < a.length) result.push(a[i++]);
    while (j < b.length) result.push(b[j++]);

    return result;
};

// Solutions of common Problem 14 (Find the longest substring without repeating characters)
const findLongestSubString = (str: string): number => {
    const seen = new Map<string, number>();  
    let maxLen = 0;
    let left = 0;

    for (let right = 0; right < str.length; right++) {
        const char = str[right];

        if (seen.has(char) && seen.get(char)! >= left) {
            left = seen.get(char)! + 1;  // 
        }

        seen.set(char, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }

    return maxLen;
};

// Solutions of common Problem 15 (Check if two arrays are equal)
const checkEqualArrays = (a: number[], b: number[]): boolean => {
    if (a.length !== b.length) return false;

    const count = new Map<number, number>();

    for (const num of a) {
        count.set(num, (count.get(num) || 0) + 1);
    }

    for (const num of b) {
        if (!count.has(num)) return false;
        count.set(num, count.get(num)! - 1);
        if (count.get(num)! < 0) return false;
    }

    return true;
};

// Solutions of common Problem 16 (Move all zeros to the end of an array)
const moveZerosToEnd = (arr: number[]): number[] => {
    let insertPos = 0;


    for (const num of arr) {
        if (num !== 0) arr[insertPos++] = num;
    }


    while (insertPos < arr.length) {
        arr[insertPos++] = 0;
    }

    return arr;
};


// Solutions of common Problem 17 (Implement your own map() function)
const myMap = <T, U>(arr: T[], callback: (item: T, index: number, array: T[]) => U): U[] => {
    const result: U[] = [];

    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i], i, arr));
    }

    return result;
};


// Solutions of common Problem 18 (Find the intersection of two arrays)
const findIntersection = (a: number[], b: number[]): number[] => {
    const setA = new Set(a);
    const result: number[] = [];

    for (const num of b) {
        if (setA.has(num)) {
            result.push(num);
            setA.delete(num); 
        }
    }

    return result;
};



// Solutions of common Problem 19 (Find the first non-repeating character in a string)
const firstNonRepeatingChar = (str: string): string | null => {
    const count = new Map<string, number>();

    for (const char of str) {
        count.set(char, (count.get(char) || 0) + 1);
    }

    for (const char of str) {
        if (count.get(char) === 1) return char;
    }

    return null;
};


// Solutions of common Problem 20 (Check if a number is a perfect square without using Math.sqrt())
const checkPerfectSquare = (n: number): boolean => {
    if (n < 1) return false;

    let left = 1, right = n;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const sq = mid * mid;

        if (sq === n) return true;
        if (sq < n)  left = mid + 1;
        else         right = mid - 1;
    }

    return false;
};



