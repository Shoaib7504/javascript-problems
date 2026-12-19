// Merge overlapping intervals and return the merged intervals
const mergeIntervals = (intervals) => {
    if (intervals.length === 0) {
        return console.log(`Merged intervals of []: []`);
    }

    const sorted = intervals.map((interval) => [...interval]).sort((a, b) => a[0] - b[0]);
    const merged = [sorted[0]];

    for (let i = 1; i < sorted.length; i++) {
        const last = merged[merged.length - 1];
        const current = sorted[i];

        if (current[0] <= last[1]) {
            last[1] = Math.max(last[1], current[1]);
        } else {
            merged.push(current);
        }
    }

    return console.log(`Merged intervals of ${JSON.stringify(intervals)}: ${JSON.stringify(merged)}`);
}

mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]);
mergeIntervals([[1, 4], [4, 5]]);
mergeIntervals([[5, 7], [1, 2], [3, 4]]);
mergeIntervals([]);
