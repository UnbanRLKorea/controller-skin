const lzString = require('./node_modules/lz-string/libs/lz-string.js');

console.log('=== Testing LZString compression ===');

// Test with btn-2 specifically
const testConfig = {
    m: {0: "btn-c-1779881812366"},
    l: {
        "btn-2": {x: 350, y: 75, w: 40, h: 40, r: 50, t: ""}
    }
};

const json = JSON.stringify(testConfig);
console.log('Original JSON:', json.substring(0, 100));

const compressed = lzString.compressToEncodedURIComponent(json);
console.log('Compressed:', compressed);

const decompressed = lzString.decompressFromEncodedURIComponent(compressed);
console.log('Decompressed:', decompressed);

const parsed = JSON.parse(decompressed);
console.log('Parsed l keys:', Object.keys(parsed.l));
console.log('btn-2 exists:', 'btn-2' in parsed.l);

// Now let's test the exact stored config from PROBLEM.md
console.log('\n=== Testing stored config from PROBLEM.md ===');

const stored = 'N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHn1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA';

const storedDecoded = decodeURIComponent(stored);
const storedDecompressed = lzString.decompressFromEncodedURIComponent(storedDecoded);

console.log('Stored decompressed length:', storedDecompressed ? storedDecompressed.length : 'null');

if (storedDecompressed) {
    // Search for the corruption
    console.log('\nSearching for btn-2 pattern...');

    // Look for any occurrence of 'btn-2'
    const btn2Idx = storedDecompressed.indexOf('"btn-2"');
    const btn2AltIdx = storedDecompressed.indexOf('"1tn-2"');

    console.log('btn-2 at index:', btn2Idx);
    console.log('1tn-2 at index:', btn2AltIdx);

    // Look at the raw decompressed string around the problem area
    const jsonStart = storedDecompressed.indexOf('"l":');
    console.log('\nStarting from l section:');
    console.log(storedDecompressed.substring(jsonStart, jsonStart + 500));
}

// Let's also check what happens when we compress a simple object with btn-2
console.log('\n=== Simple round-trip test ===');
const simple = {l: {"btn-2": {x: 1}}};
const simpleJson = JSON.stringify(simple);
const simpleCompressed = lzString.compressToEncodedURIComponent(simpleJson);
const simpleDecompressed = lzString.decompressFromEncodedURIComponent(simpleCompressed);
const simpleParsed = JSON.parse(simpleDecompressed);
console.log('Simple btn-2 exists:', 'btn-2' in simpleParsed.l);
console.log('Simple compressed:', simpleCompressed);

// Now compare compressed strings
console.log('\n=== Comparing compressed strings ===');
const ourCompressed = lzString.compressToEncodedURIComponent(json);
console.log('Our compressed length:', ourCompressed.length);
console.log('Stored decoded length:', storedDecoded.length);

// Check if they match for the common parts
console.log('\nOur vs Stored (first 100 chars):');
console.log('Ours:  ', ourCompressed.substring(0, 100));
console.log('Stored:', storedDecoded.substring(0, 100));

// Check character by character differences
console.log('\nChecking for differences...');
let diffCount = 0;
for (let i = 0; i < Math.min(ourCompressed.length, storedDecoded.length); i++) {
    if (ourCompressed[i] !== storedDecoded[i]) {
        console.log('Difference at', i, ':', ourCompressed.charCodeAt(i), 'vs', storedDecoded.charCodeAt(i));
        console.log('Context:', storedDecoded.substring(Math.max(0, i-10), i+10));
        diffCount++;
        if (diffCount > 10) break;
    }
}