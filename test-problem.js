const lzString = require('./node_modules/lz-string/libs/lz-string.js');

console.log('=== TESTING THE PROBLEM ===\n');

// From PROBLEM.md line 7 - original config (base64 encoded, URL encoded)
const originalEncoded = 'JTdCJTIybSUyMiUzQSU3QiUyMjAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODEyMzY2JTIyJTJDJTIyOCUyMiUzQSUyMmJ0bi05JTIyJTJDJTIyOSUyMiUzQSUyMmJ0bi04JTIyJTJDJTIyMTAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODAwNzAzJTIyJTdEJTJDJTIybCUyMiUzQSU3QiUyMmJ0bi0wJTIyJTNBJTdCJTIyeCUyMiUzQTM5MCUyQyUyMnklMjIlM0ExMTUlMkMlMjJ3JTIyJTNBNDAlMkMlMjJoJTIyJTNBNDAlMkMlMjJyJTIyJTNBNTAlMkMlMjJ0JTIyJTNBJTIyJTIyJTdEJTJDJTIyYnRuLTQlMjIlM0ElN0IlMjJ4JTIyJTNBNzElMkMlMjJ5JTIyJTNBLTEwJTJDJTIydwUyMiUzQTgwJTJDJTIyaCUyMiUzQTI1JTJDJTIyciUyMiUzQTglMkMlMjJ0JTIyJTNBJTIyU0xJSRUsUyJiMzNDE2NTZzZG9ub2NvbnRyYWN0b3Igc3VycGV4IHRlc3QgY29tcGxldGlvbiBkaWdlc2VkJyUwIw=='

console.log('Original encoded (line 7 from PROBLEM.md):');
console.log('Length:', originalEncoded.length);

// Decode the original config
try {
    const step1 = decodeURIComponent(originalEncoded);
    const step2 = Buffer.from(step1, 'base64').toString('utf8');
    const step3 = decodeURIComponent(step2);
    const parsed = JSON.parse(step3);
    console.log('\nOriginal config parsed successfully!');
    console.log('Keys:', Object.keys(parsed));
    console.log('l keys:', Object.keys(parsed.l || {}));
} catch(e) {
    console.log('Error parsing original:', e.message);
}

// From PROBLEM.md line 11 - stored config after save
const storedEncoded = 'N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHf1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA';

console.log('\n\nStored config (line 11 from PROBLEM.md):');
console.log('Length:', storedEncoded.length);

try {
    const decoded = decodeURIComponent(storedEncoded);
    const decompressed = lzString.decompressFromEncodedURIComponent(decoded);
    if (decompressed) {
        const parsed = JSON.parse(decompressed);
        console.log('\nStored config parsed successfully!');
        console.log('Keys:', Object.keys(parsed));
        console.log('l keys:', Object.keys(parsed.l || {}));

        // Look for btn-2 specifically
        if (parsed.l && parsed.l['btn-2']) {
            console.log('\nbtn-2 found:', parsed.l['btn-2']);
        } else {
            console.log('\nbtn-2 NOT FOUND in l!');
        }
    } else {
        console.log('\nDecompression returned null');
    }
} catch(e) {
    console.log('Error parsing stored:', e.message);
}

// Now test what happens when we save the original config using the same logic
console.log('\n\n=== TESTING SAVE LOGIC ===\n');

// Simulate what would happen if we load original and save
const loadOriginal = () => {
    const step1 = decodeURIComponent(originalEncoded);
    const step2 = Buffer.from(step1, 'base64').toString('utf8');
    const step3 = decodeURIComponent(step2);
    return JSON.parse(step3);
};

const originalData = loadOriginal();
console.log('Original data loaded, l keys:', Object.keys(originalData.l));

// Now compress it using the same logic as saveToURL
const jsonString = JSON.stringify(originalData);
console.log('\nJSON size:', jsonString.length);

// Try LZ compression
const compressed = lzString.compressToEncodedURIComponent(jsonString);
console.log('Compressed size:', compressed.length);
console.log('Compression ratio:', (compressed.length / jsonString.length * 100).toFixed(1) + '%');

// Decompress to verify
const decompressed = lzString.decompressFromEncodedURIComponent(compressed);
console.log('\nRound-trip test:');
if (decompressed) {
    const reparsed = JSON.parse(decompressed);
    console.log('Reparsed keys:', Object.keys(reparsed));
    console.log('Reparsed l keys:', Object.keys(reparsed.l || {}));

    // Check if btn-2 exists
    if (reparsed.l && reparsed.l['btn-2']) {
        console.log('btn-2 after round-trip:', reparsed.l['btn-2']);
    } else {
        console.log('btn-2 MISSING after round-trip!');
    }
}