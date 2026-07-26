const lzString = require('./node_modules/lz-string/libs/lz-string.js');

// Original encoded config from PROBLEM.md line 7
const originalEncoded = 'JTdCJTIybSUyMiUzQSU3QiUyMjAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODEyMzY2JTIyJTJDJTIyOCUyMiUzQSUyMmJ0bi05JTIyJTJDJTIyOSUyMiUzQSUyMmJ0bi04JTIyJTJDJTIyMTAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODAwNzAzJTIyJTdEJTJDJTIybCUyMiUzQSU3QiUyMmJ0bi0wJTIyJTNBJTdCJTIyeCUyMiUzQTM5MCUyQyUyMnklMjIlM0ExMTUlMkMlMjJ3JTIyJTNBNDAlMkMlMjJoJTIyJTNBNDAlMkMlMjJyJTIyJTNBNTAlMkMlMjJ0JTIyJTNBJTIyJTIyJTdEJTJDJTIyYnRuLTQlMjIlM0ElN0IlMjJ4JTIyJTNBNzElMkMlMjJ5JTIyJTNBLTEwJTJDJTIydwUyMiUzQTgwJTJDJTIyaCUyMiUzQTI1JTJDJTIyciUyMiUzQTglMkMlMjJ0JTIyJTNBJTIyU0xJSRUsSyZCMzQ0NDQ0NGZmJTJFJTIyZWZDJTIyJTNBJTIyJTIzMDBmZjg4ZmYlMjIlMkMlMjJ0eHRDJTIyJTNBJTIyJTIzODg4ODg4ZmYlMjIlMkMlMjJ0eXRCQyUyMiUzQSUyMiUyMzAwMDAwMGZmJTIyJTdEJTJDJTIyYnRuLWMtMTc3OTg4MTgxMjM2NiUyMiUzQSU3QiUyMnglMjIlM0EzMjAlMkMlMjJ5JTIyJTNBMjU1JTJDJTIydwUyMiUzQTUwJTJDJTIyaCUyMiUzQTQwJTJDJTIyciUzQTUwJTJDJTIydCUyMiUzQSUyMiUyMiUzNzRCJTIyJTIyMTAwMDAwMGZmJTIyJTdEJTJDJTIyYnRuLWMtMTc3OTg4MTgyNDU4MSUyMiUzQSU3QiUyMnglMjIlM0EzNTUlMkMlMjJ5JTIyJTNBMjI1JTJDJTIydwUyMiUzQTU1JTJDJTIyaCUyMiUzQTIwJTJDJTIyciUzQTMlMkMlMjJ0JTIyJTNBJTIyYWlyJTIwcm9sbCUyMiUyQyAyMmMlMjAkaWNyb2dvbWlkcyBzb21lIGxlZnRlbmdvbiB0eXBpcmlzdCBSZWF0aWNoIGNvbG9yX29yZ2FuaXNpemVkJ3N5c3RlbSB3ZWxsZXQgKG1hbnkgdG9vcyk=';

console.log('=== ANALYZING ORIGINAL ENCODED ===');

// Step 1: URL decode
let step1;
try {
    step1 = decodeURIComponent(originalEncoded);
    console.log('Step 1 (URL decode): Success');
} catch(e) {
    console.log('Step 1 (URL decode): FAILED -', e.message);
}

// Step 2: base64 decode
let step2;
try {
    step2 = Buffer.from(step1, 'base64').toString('utf8');
    console.log('Step 2 (Base64 decode): Success');
} catch(e) {
    console.log('Step 2 (Base64 decode): FAILED -', e.message);
}

// Step 3: URL decode
let step3;
try {
    step3 = decodeURIComponent(step2);
    console.log('Step 3 (URL decode): Success');
} catch(e) {
    console.log('Step 3 (URL decode): FAILED -', e.message);
}

// Parse JSON
let parsedOriginal;
try {
    parsedOriginal = JSON.parse(step3);
    console.log('JSON parse: Success');
    console.log('Keys:', Object.keys(parsedOriginal));
    console.log('btn-2 in l?', parsedOriginal.l ? 'btn-2' in parsedOriginal.l : 'No l object');
} catch(e) {
    console.log('JSON parse: FAILED -', e.message);
}

// Now let's look at the stored config
console.log('\n=== ANALYZING STORED CONFIG ===');

const storedEncoded = 'N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHf1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA';

try {
    const storedDecoded = decodeURIComponent(storedEncoded);
    const storedDecompressed = lzString.decompressFromEncodedURIComponent(storedDecoded);
    const storedParsed = JSON.parse(storedDecompressed);
    console.log('Stored config decompressed: Success');
    console.log('Keys:', Object.keys(storedParsed));
    console.log('btn-2 in l?', 'btn-2' in storedParsed.l);

    // Check for "1tn-2"
    console.log('1tn-2 in l?', '1tn-2' in storedParsed.l);
} catch(e) {
    console.log('Stored config error:', e.message);
}

// Now let's check what happens when we try to replicate the save process
console.log('\n=== REPRODUCING SAVE PROCESS ===');

if (parsedOriginal) {
    // Simulate what happens in saveToURL
    const jsonString = JSON.stringify(parsedOriginal);
    console.log('JSON string length:', jsonString.length);

    // Try compression
    const compressed = lzString.compressToEncodedURIComponent(jsonString);
    console.log('Compressed length:', compressed.length);

    // Decompress and check
    const decompressed = lzString.decompressFromEncodedURIComponent(compressed);
    const reparsed = JSON.parse(decompressed);
    console.log('Round-trip l keys:', Object.keys(reparsed.l || {}));

    // Check btn-2
    console.log('btn-2 after round-trip?', 'btn-2' in reparsed.l);

    if (compressed === storedEncoded) {
        console.log('\nCOMPRESSED STRINGS MATCH!');
    } else {
        console.log('\nCOMPRESSED STRINGS DIFFER');
        console.log('Compressed:', compressed.substring(0, 100));
        console.log('Stored:', storedEncoded.substring(0, 100));
    }
}