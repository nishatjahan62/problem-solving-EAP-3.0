// 01=> Reverse a string without using built-in reverse methods.
const reverseString = (str: string): string => {
    let result = '';
    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }
    return result;
};


// 02=> Check if a string is a palindrome (ignore case, spaces, punctuation)
const checkPalindromeString = (str: string): boolean => {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    let left = 0;
    let right = cleaned.length - 1;

    while (left < right) {
        if (cleaned[left] !== cleaned[right]) return false;
        left++;
        right--;
    }
    return true;
};

// 03=>Find the longest substring without repeating characters.
const findLongestSubstring = (str: string): number => {
    const seen = new Map<string, number>();
    let maxLen = 0;
    let left = 0;

    for (let right = 0; right < str.length; right++) {
        const char = str[right];

        if (seen.has(char) && seen.get(char)! >= left) {
            left = seen.get(char)! + 1;  
        }

        seen.set(char, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
};



// 04=>Count the frequency of each character in a string.
const countCharFrequency = (str: string): Map<string, number> => {
    const freq = new Map<string, number>();

    for (const char of str) {
        freq.set(char, (freq.get(char) || 0) + 1);
    }
    return freq;
};


// 05=>Check if two strings are anagrams of each other.
const checkAnagram = (a: string, b: string): boolean => {
    if (a.length !== b.length) return false;

    const count = new Map<string, number>();

    for (const char of a) {
        count.set(char, (count.get(char) || 0) + 1);
    }

    for (const char of b) {
        if (!count.has(char)) return false;
        count.set(char, count.get(char)! - 1);
        if (count.get(char)! < 0) return false;
    }
    return true;
};
// 06=>Capitalize the first letter of each word in a string.
const capitalizeFirstLetter = (str: string): string => {
    return str
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
};


// 07=>Remove duplicates from an array (multiple methods).
const arr = [1, 2, 2, 3, 4, 4, 5];

// Set Method
const method1 = [...new Set(arr)];


//filter + indexOf Method 
const method2 = arr.filter((item, index) => arr.indexOf(item) === index);


//  Reduce Method
const method3 = arr.reduce((acc: number[], item) => {
    if (!acc.includes(item)) acc.push(item);
    return acc;
}, []);

// 08=>Merge two sorted arrays into one sorted array without using sort().
const mergeSortedArrays = (a: number[], b: number[]): number[] => {
    const result: number[] = [];
    let i = 0, j = 0;

    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) result.push(a[i++]);
        else               result.push(b[j++]);
    }
    while (i < a.length) result.push(a[i++]);
    while (j < b.length) result.push(b[j++]);

    return result;
};

// 09=>Move all zeros in an array to the end while maintaining order.
const moveAllZerosToEnd = (arr: number[]): number[] => {
    let insertPos = 0;

    for (const num of arr) {
        if (num !== 0) arr[insertPos++] = num;
    }
    while (insertPos < arr.length) arr[insertPos++] = 0;

    return arr;
};

// 10=>Find the intersection of two arrays.
const findIntersectionOFArrays = (a: number[], b: number[]): number[] => {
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



// 11=>Generate the first n Fibonacci numbers.
const GenerateFibonacci = (n: number): number[] => {
    if (n <= 0) return [];
    if (n === 1) return [0];

    const fibs = [0, 1];
    for (let i = 2; i < n; i++) {
        fibs.push(fibs[i-1] + fibs[i-2]);
    }
    return fibs;
};

// 12=>Find the factorial of a number using recursion.
const findFactorial = (n: number): number => {
    if (n < 0) return -1;   
    if (n === 0) return 1;  
    return n * findFactorial(n - 1);
};


// 13=>Check if a number is a perfect square without using Math.sqrt().
const checkSquare = (n: number): boolean => {
    if (n < 1) return false;
    let left = 1, right = n;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const sq = mid * mid;

        if (sq === n)  return true;
        if (sq < n)    left = mid + 1;
        else           right = mid - 1;
    }
    return false;
};


// 14=>Find the second largest number in an array.
const findSecondLargest = (arr: number[]): number | null => {
    if (arr.length < 2) return null;

    let first = -Infinity;
    let second = -Infinity;

    for (const num of arr) {
        if (num > first) {
            second = first;
            first = num;
        } else if (num > second && num !== first) {
            second = num;
        }
    }
    return second === -Infinity ? null : second;
};



// 15=>Find the maximum sum of a contiguous subarray (Kadane’s algorithm).
const maxSubarraySum = (arr: number[]): number => {
    let maxSum = arr[0];
    let currentSum = arr[0];

    for (let i = 1; i < arr.length; i++) {
        currentSum = Math.max(arr[i], currentSum + arr[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
};



// 16=>Flatten a nested array of arbitrary depth.
const flattenNestedArray = (arr: any[]): any[] => {
    const result: any[] = [];

    for (const item of arr) {
        if (Array.isArray(item)) {
            result.push(...flattenNestedArray(item)); 
        } else {
            result.push(item);
        }
    }
    return result;
};

// 17=>Generate all subsets (power set) of an array.
const powerSet = (arr: number[]): number[][] => {
    const result: number[][] = [[]];

    for (const num of arr) {
        const newSubsets = result.map(subset => [...subset, num]);
        result.push(...newSubsets);
    }
    return result;
};

// 18=>Solve the N-th stair climbing problem (classic recursion + memoization).
const climbStairs = (n: number, memo: Map<number, number> = new Map()): number => {
    if (n <= 1) return 1;
    if (memo.has(n)) return memo.get(n)!;

    const result = climbStairs(n - 1, memo) + climbStairs(n - 2, memo);
    memo.set(n, result);
    return result;
};

// 19=>Find all permutations of a string.
const findPermutations = (str: string): string[] => {
    if (str.length <= 1) return [str];

    const result: string[] = [];

    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        const remaining = str.slice(0, i) + str.slice(i + 1);
        const perms = findPermutations(remaining);

        for (const perm of perms) {
            result.push(char + perm);
        }
    }
    return result;
};

// 20=>Solve the “trapping rain water” problem for an array of heights.
const trapRainWater = (heights: number[]): number => {
    let left = 0, right = heights.length - 1;
    let leftMax = 0, rightMax = 0;
    let water = 0;

    while (left < right) {
        if (heights[left] < heights[right]) {
            if (heights[left] >= leftMax) leftMax = heights[left];
            else water += leftMax - heights[left];
            left++;
        } else {
            if (heights[right] >= rightMax) rightMax = heights[right];
            else water += rightMax - heights[right];
            right--;
        }
    }
    return water;
};


// 21=>Find the first non-repeating character in a string.
const firstNonRepeating = (str: string): string | null => {
    const count = new Map<string, number>();

    for (const char of str) {
        count.set(char, (count.get(char) || 0) + 1);
    }
    for (const char of str) {
        if (count.get(char) === 1) return char;
    }
    return null;
};


// 22=>Two sum problem: find indices of two numbers adding up to a target.
const twoSum = (arr: number[], target: number): [number, number] | null => {
    const seen = new Map<number, number>();  

    for (let i = 0; i < arr.length; i++) {
        const complement = target - arr[i];

        if (seen.has(complement)) {
            return [seen.get(complement)!, i];
        }
        seen.set(arr[i], i);
    }
    return null;
};

// 23=>Group an array of strings into anagrams.
const groupAnagrams = (words: string[]): string[][] => {
    const map = new Map<string, string[]>();

    for (const word of words) {
        const key = word.split('').sort().join(''); 

        if (!map.has(key)) map.set(key, []);
        map.get(key)!.push(word);
    }
    return Array.from(map.values());
};


// 24=>Find the majority element in an array (element appearing > n/2 times).
const majorityElement = (arr: number[]): number | null => {
    let candidate = arr[0], count = 1;

    for (let i = 1; i < arr.length; i++) {
        if (count === 0) { candidate = arr[i]; count = 1; }
        else if (arr[i] === candidate) count++;
        else count--;
    }

    const freq = arr.filter(n => n === candidate).length;
    return freq > arr.length / 2 ? candidate : null;
};

// 25=>Count all pairs in an array whose sum equals a target.
const countPairs = (arr: number[], target: number): number => {
    const seen = new Map<number, number>();
    let count = 0;

    for (const num of arr) {
        const complement = target - num;
        if (seen.has(complement)) {
            count += seen.get(complement)!;
        }
        seen.set(num, (seen.get(num) || 0) + 1);
    }
    return count;
};


// 26=>Given a list of meeting time intervals, merge overlapping intervals.
const mergeIntervals = (intervals: [number,number][]): [number,number][] => {
    if (intervals.length === 0) return [];

    intervals.sort((a, b) => a[0] - b[0]); 
    const merged: [number,number][] = [intervals[0]];

    for (let i = 1; i < intervals.length; i++) {
        const last = merged[merged.length - 1];
        const curr = intervals[i];

        if (curr[0] <= last[1]) {
            last[1] = Math.max(last[1], curr[1]);  
            merged.push(curr);
        }
    }
    return merged;
};

// 27=>Implement your own map() or filter() function.
const customMap = <T, U>(arr: T[], cb: (item: T, i: number) => U): U[] => {
    const result: U[] = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(cb(arr[i], i));
    }
    return result;
};

// Custom filter()
const myFilter = <T>(arr: T[], cb: (item: T, i: number) => boolean): T[] => {
    const result: T[] = [];
    for (let i = 0; i < arr.length; i++) {
        if (cb(arr[i], i)) result.push(arr[i]);
    }
    return result;
};


// 28=>Serialize and deserialize a nested object to/from a string.
const serialize = (obj: object): string => {
    return JSON.stringify(obj);
};

const deserialize = (str: string): object => {
    return JSON.parse(str);
};

// 29=>Implement a simple LRU cache with O(1) get and put operations.
class LRUCache {
    private capacity: number;
    private cache: Map<number, number>;  

    constructor(capacity: number) {
        this.capacity = capacity;
        this.cache = new Map();
    }

    get(key: number): number {
        if (!this.cache.has(key)) return -1;

        const val = this.cache.get(key)!;
        this.cache.delete(key);     
        this.cache.set(key, val);   
        return val;
    }

    put(key: number, value: number): void {
        if (this.cache.has(key)) this.cache.delete(key);

        if (this.cache.size >= this.capacity) {
            const oldestKey = this.cache.keys().next().value as number; 
            this.cache.delete(oldestKey);
        }
        this.cache.set(key, value);
    }
}



//30=> Given a matrix of 0s and 1s, find the largest square submatrix containing only 1s.
const largestSquare = (matrix: number[][]): number => {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const dp = Array.from({ length: rows }, () => new Array(cols).fill(0));
    let maxSize = 0;

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (matrix[i][j] === 1) {
                if (i === 0 || j === 0) {
                    dp[i][j] = 1;
                } else {
                    dp[i][j] = Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1;
                }
                maxSize = Math.max(maxSize, dp[i][j]);
            }
        }
    }
    return maxSize * maxSize;  
};
