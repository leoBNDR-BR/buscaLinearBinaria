function linearSearch(array, target) {
    let index = -1;
    let count = 0;
    for (let i = 0; i < array.length; i++) {
        count++;
        if (array[i] == target) {
            console.log(`Linear Search Count: ${count}`);
            index = i;
        }
    }
    return index;
}

function binarySearch(array, target) {
    // Ensure the array is sorted
    let firstIndex = 0;
    let lastIndex = array.length - 1;
    let midIndex  = 0;
    count = 0;

    while (lastIndex >= firstIndex) {
        count++;
        midIndex = Math.floor((firstIndex + lastIndex) / 2);
        if (target > array[midIndex]) {
            firstIndex = midIndex + 1;
        } else if (target < array[midIndex]) {
            lastIndex = midIndex - 1;
        } else {
            console.log(`Binary Search Count: ${count}`);
            return midIndex;
        }
    }
    return -1;
}

const array = [1,2,3,4,5,6,7,8];
const target = 7;
const linearIndex = linearSearch(array, target);
const binaryIndex = binarySearch(array, target);
console.log(`Linear Search: Target found at index ${linearIndex}`);
console.log(`Binary Search: Target found at index ${binaryIndex}`);