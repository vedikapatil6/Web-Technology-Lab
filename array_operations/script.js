const arrayInput = document.getElementById('arrayInput');
const searchInput = document.getElementById('searchInput');
const resultDisplay = document.getElementById('resultDisplay');

const btnReverse = document.getElementById('btnReverse');
const btnMergeSort = document.getElementById('btnMergeSort');
const btnQuickSort = document.getElementById('btnQuickSort');
const btnBubbleSort = document.getElementById('btnBubbleSort');
const btnInsertionSort = document.getElementById('btnInsertionSort');
const btnLinearSearch = document.getElementById('btnLinearSearch');
const btnBinarySearch = document.getElementById('btnBinarySearch');

function getArray() {
    const rawValue = arrayInput.value.trim();
    if (!rawValue) return [];
    return rawValue.split(',').map(item => Number(item.trim())).filter(item => !isNaN(item));
}

function displayResult(message) {
    resultDisplay.textContent = message;
}

btnReverse.addEventListener('click', () => {
    const arr = getArray();
    if (arr.length === 0) {
        displayResult("Please enter a valid array of numbers.");
        return;
    }
    const reversed = arr.reverse();
    displayResult(`Reversed Array: ${reversed.join(', ')}`);
});

function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

function merge(left, right) {
    let result = [];
    let i = 0;
    let j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
}

btnMergeSort.addEventListener('click', () => {
    const arr = getArray();
    if (arr.length === 0) {
        displayResult("Please enter a valid array of numbers.");
        return;
    }
    const sorted = mergeSort(arr);
    displayResult(`Merge Sort Result: ${sorted.join(', ')}`);
});

function quickSort(arr) {
    if (arr.length <= 1) return arr;
    const pivot = arr[arr.length - 1];
    const left = [];
    const right = [];
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }
    return [...quickSort(left), pivot, ...quickSort(right)];
}

btnQuickSort.addEventListener('click', () => {
    const arr = getArray();
    if (arr.length === 0) {
        displayResult("Please enter a valid array of numbers.");
        return;
    }
    const sorted = quickSort(arr);
    displayResult(`Quick Sort Result: ${sorted.join(', ')}`);
});

function bubbleSort(arr) {
    let result = [...arr];
    let n = result.length;
    let swapped;
    do {
        swapped = false;
        for (let i = 0; i < n - 1; i++) {
            if (result[i] > result[i + 1]) {
                let temp = result[i];
                result[i] = result[i + 1];
                result[i + 1] = temp;
                swapped = true;
            }
        }
        n--;
    } while (swapped);
    return result;
}

btnBubbleSort.addEventListener('click', () => {
    const arr = getArray();
    if (arr.length === 0) {
        displayResult("Please enter a valid array of numbers.");
        return;
    }
    const sorted = bubbleSort(arr);
    displayResult(`Bubble Sort Result: ${sorted.join(', ')}`);
});

function insertionSort(arr) {
    let result = [...arr];
    for (let i = 1; i < result.length; i++) {
        let current = result[i];
        let j = i - 1;
        while (j > -1 && current < result[j]) {
            result[j + 1] = result[j];
            j--;
        }
        result[j + 1] = current;
    }
    return result;
}

btnInsertionSort.addEventListener('click', () => {
    const arr = getArray();
    if (arr.length === 0) {
        displayResult("Please enter a valid array of numbers.");
        return;
    }
    const sorted = insertionSort(arr);
    displayResult(`Insertion Sort Result: ${sorted.join(', ')}`);
});

btnLinearSearch.addEventListener('click', () => {
    const arr = getArray();
    const target = Number(searchInput.value);
    
    if (arr.length === 0) {
        displayResult("Please enter a valid array of numbers.");
        return;
    }
    if (isNaN(target) || searchInput.value === '') {
        displayResult("Please enter a valid number to search.");
        return;
    }

    let foundIndex = -1;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            foundIndex = i;
            break;
        }
    }

    if (foundIndex !== -1) {
        displayResult(`Found ${target} at index ${foundIndex}.`);
    } else {
        displayResult(`${target} not found in the array.`);
    }
});

btnBinarySearch.addEventListener('click', () => {
    const originalArr = getArray();
    const target = Number(searchInput.value);

    if (originalArr.length === 0) {
        displayResult("Please enter a valid array of numbers.");
        return;
    }
    if (isNaN(target) || searchInput.value === '') {
        displayResult("Please enter a valid number to search.");
        return;
    }

    const arr = [...originalArr].sort((a, b) => a - b);
    
    let left = 0;
    let right = arr.length - 1;
    let found = false;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            found = true;
            break;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    if (found) {
        displayResult(`Found ${target} using binary search (Note: array was sorted internally for this operation).`);
    } else {
        displayResult(`${target} not found in the array.`);
    }
});
