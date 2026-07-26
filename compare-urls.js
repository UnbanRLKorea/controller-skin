const lzString = require('./node_modules/lz-string/libs/lz-string.js');

// ORIGINAL URL from PROBLEM.md
const originalRaw = '?lang=en&cfg=JTdCJTIybSUyMiUzQSU3QiUyMjAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODEyMzY2JTIyJTJDJTIyOCUyMiUzQSUyMmJ0bi05JTIyJTJDJTIyOSUyMiUzQSUyMmJ0bi04JTIyJTJDJTIyMTAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODAwNzAzJTIyJTdEJTJDJTIybCUyMiUzQSU3QiUyMmJ0bi0wJTIyJTNBJTdCJTIyeCUyMiUzQTM5MCUyQyUyMnklMjIlM0ExMTUlMkMlMjJ3JTIyJTNBNDAlMkMlMjJoJTIyJTNBNDAlMkMlMjJyJTIyJTNBNTAlMkMlMjJ0JTIyJTNBJTIyJTIyJTdEJTJDJTIyYnRuLTQlMjIlM0ElN0IlMjJ4JTIyJTNBNzElMkMlMjJ5JTIyJTNBLTEwJTJDJTIydwUyMiUzQTgwJTJDJTIyaCUyMiUzQTI1JTJDJTIyciUyMiUzQTglMkMlMjJ0JTIyJTNBJTIyU0xJSRUsUyMiUzQSU3QiUyMnglMjIlM0EzNTAlMkMlMjJ5JTIyJTNBLTEwJTJDJTIydwUyMiUzQTgwJTJDJTIyaCUyMiUzQTI1JTJDJTIyciUyMiUzQTglMkMlMjJ0JTIyJTNBJTIyQk9PU1QlMjIlN0QlMkMlMjJidG4tMSUyMiUzQSU3QiUyMnglMjIlM0E0MzAlMkMlMjJ5JTIyJTNBNzUlMkMlMjJ3JTIyJTNBNDAlMkMlMjJoJTIyJTNBNDBlMkMlMjJyJTIyJTNBNTAlMkMlMjJ0JTIyJTNBJTIyJTIyJTdEJTJDJTIyYnRuLTIlMjIlM0ElN0IlMjJ4JTIyJTNBMzUwJTJDJTIyeS0yNyUzQTU1JTJDJTIydwUyMiUzQTY0JTJDJTIqaCUyMiUzQTY0JTJDJTIyciUzQTUwJTJDJTIydCUyMiUzQSUyMiUyMiUyZzB0ZXN0ciUzQ29sb3IlNycgNTY1NTc1NTc1NSUyMyUzQSUyMiUyMzAwMDAwMDAwMDAwJTIyJTdEJTJDJTIyYnRuLWMtMTc3OTg4MTgxMjM2NiUyMiUzQSU3QiUyMnglMjIlM0EzMjAlMkMlMjJ5JTIyJTNBMjU1JTJDJTIydwUyMiUzQTUwJTJDJTIyaCUyMiUzQTQwJTJDJTIyciUzQTU1JTJDJTIydCUyMiUzQSUyMiUyMiUyZzB0ZXN0ciUzQ29sb3IlNycgNTY1NTc1NTc1NSUyMyUzQSUyMiUyMzAwMDAwMDAwMDAwJTIyJTdEJTJDJTIyYnRuLWMtMTc3OTg4MTgyNDU4MSUyMiUzQSU3QiUyMnglMjIlM0EzNTUlMkMlMjJ5JTIyJTNBMjI1JTJDJTIydwUyMiUzQTU1JTJDJTIyaCUyMiUzQTIwJTJDJTIyciUzQTMlMkMlMjJ0JTIyJTNBJTIyYWlyJTIwcm9sbCUyMiUyQyAyMmMlMjBtaWNyb2dvbWlkcyBzb21lIGxlZnRlbmdvbiB0eXBpcmlzdCBTZWFyY2hpbmcgYmVsb3cgdG8gYSBkaWN0aW9uIGNewUAAHZzQml46CnDgAAAAACAFZOiLHYKAAAAA==';

// STORED URL from PROBLEM.md
const storedRaw = '?lang=en&cfg=N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4FvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHf1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA&storage=url';

console.log('=== DECODING ORIGINAL URL ===\n');

// Parse URL params
const originalParams = new URLSearchParams(originalRaw.substring(1));
const originalCfg = originalParams.get('cfg');

// Step 1: URL decode
const step1 = decodeURIComponent(originalCfg);
console.log('Step 1 - URL decoded:', step1.substring(0, 100), '...');

// Step 2: Base64 decode
const step2 = Buffer.from(step1, 'base64').toString('utf8');
console.log('Step 2 - Base64 decoded:', step2.substring(0, 100), '...');

// Step 3: URL decode again
let originalParsed;
try {
    const step3 = decodeURIComponent(step2);
    console.log('Step 3 - URL decoded:', step3.substring(0, 100), '...');

    // Now parse as JSON
    originalParsed = JSON.parse(step3);
    console.log('Parsed successfully!');
} catch(e) {
    console.log('Error in step 3:', e.message);
    // Try to fix the JSON
}

console.log('\n=== DECODING STORED URL ===\n');

const storedParams = new URLSearchParams(storedRaw.substring(1));
const storedCfg = storedParams.get('cfg');
console.log('Storage:', storedParams.get('storage'));

const storedDecompressed = lzString.decompressFromEncodedURIComponent(storedCfg);
if (storedDecompressed) {
    const storedParsed = JSON.parse(storedDecompressed);
    console.log('Parsed successfully!');

    // Compare structures
    if (originalParsed && storedParsed) {
        console.log('\n=== COMPARISON ===\n');

        console.log('Original keys:', Object.keys(originalParsed));
        console.log('Stored keys:', Object.keys(storedParsed));

        console.log('\nOriginal m (mapping):', JSON.stringify(originalParsed.m));
        console.log('Stored m (mapping):', JSON.stringify(storedParsed.m));

        console.log('\nOriginal l (overrides) count:', Object.keys(originalParsed.l || {}).length);
        console.log('Stored l (overrides) count:', Object.keys(storedParsed.l || {}).length);

        console.log('\nOriginal s (settings):', JSON.stringify(originalParsed.s));
        console.log('Stored s (settings):', JSON.stringify(storedParsed.s));

        console.log('\nOriginal g (global theme):', JSON.stringify(originalParsed.g));
        console.log('Stored g (global theme):', JSON.stringify(storedParsed.g));

        console.log('\nOriginal c (controller):', JSON.stringify(originalParsed.c));
        console.log('Stored c (controller):', JSON.stringify(storedParsed.c));

        // Check for missing items in stored
        console.log('\n=== MISSING IN STORED ===');
        if (originalParsed.l) {
            Object.keys(originalParsed.l).forEach(key => {
                if (!storedParsed.l || !storedParsed.l[key]) {
                    console.log('Missing override:', key, originalParsed.l[key]);
                }
            });
        }
    }
}