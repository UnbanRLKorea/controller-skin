const lzString = require('./node_modules/lz-string/libs/lz-string.js');

// ORIGINAL URL from PROBLEM.md
const originalRaw = '?lang=en&cfg=JTdCJTIybSUyMiUzQSU3QiUyMjAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODEyMzY2JTIyJTJDJTIyOCUyMiUzQSUyMmJ0bi05JTIyJTJDJTIyOSUyMiUzQSUyMmJ0bi04JTIyJTJDJTIyMTAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODAwNzAzJTIyJTdEJTJDJTIybCUyMiUzQSU3QiUyMmJ0bi0wJTIyJTNBJTdCJTIyeCUyMiUzQTM5MCUyQyUyMnklMjIlM0ExMTUlMkMlMjJ3JTIyJTNBNDAlMkMlMjJoJTIyJTNBNDAlMkMlMjJyJTIyJTNBNTAlMkMlMjJ0JTIyJTNBJTIyJTIyJTdEJTJDJTIyYnRuLTQlMjIlM0ElN0IlMjJ4JTIyJTNBNzAlMkMlMjJ5JTIyJTNBLTEwJTJDJTIydwUyMiUzQTgwJTJDJTIyaCUyMiUzQTI1JTJDJTIyciUyMiUzQTglMkMlMjJ0JTIyJTNBJTIyU0xJSRUsUyMiUzQSU3QiUyMnglMjIlM0EzNTAlMkMlMjJ5JTIyJTNBLTEwJTJDJTIydwUyMiUzQTgwJTJDJTIyaCUyMiUzQTI1JTJDJTIyciUyMiUzQTglMkMlMjJ0JTIyJTNBJTIyQk9PU1QlMjIlN0QlMkMlMjJidG4tMSUyMiUzQSU3QiUyMnglMjIlM0E0MzAlMkMlMjJ5JTIyJTNBNzUlMkMlMjJ3JTIyJTNBNDAlMkMlMjJoJTIyJTNBNDBlMkMlMjJyJTIyJTNBNTAlMkMlMjJ0JTIyJTNBJTIyJTIyJTdEJTJDJTIyYnRuLTIlMjIlM0ElN0IlMjJ4JTIyJTNBMzUwJTJDJTIyeS0yNyUzQTU1JTJDJTIydwUyMiUzQTY0JTJDJTIqaCUyMiUzQTY0JTJDJTIyciUzQTUwJTJDJTIydCUyMiUzQSUyMiUyMiUyZzB0ZXN0ciUzQ29sb3IlNycgNTY1NTc1NTc1NSUyMyUzQSUyMiUyMzAwMDAwMDAwMDAwJTIyJTdEJTJDJTIyYnRuLWMtMTc3OTg4MTgxMjM2NiUyMiUzQSU3QiUyMnglMjIlM0EzMjAlMkMlMjJ5JTIyJTNBMjU1JTJDJTIydwUyMiUzQTUwJTJDJTIyaCUyMiUzQTQwJTJDJTIyciUzQTU1JTJDJTIydCUyMiUzQSUyMiUyMiUyZzB0ZXN0ciUzQ29sb3IlNycgNTY1NTc1NTc1NSUyMyUzQSUyMiUyMzAwMDAwMDAwMDAwJTIyJTdEJTJDJTIyYnRuLWMtMTc3OTg4MTgyNDU4MSUyMiUzQSU3QiUyMnglMjIlM0EzNTUlMkMlMjJ5JTIyJTNBMjI1JTJDJTIydwUyMiUzQTU1JTJDJTIyaCUyMiUzQTIwJTJDJTIyciUzQTMlMkMlMjJ0JTIyJTNBJTIyYWlyJTIwcm9sbCUyMiUyQyAyMmMlMjBtaWNyb2dvbWlkcyBzb21lIGxlZnRlbmdvbiB0eXBpcmlzdCBTZWFyY2hpbmcgYmVsb3cgdG8gYSBkaWN0aW9uIGNewUAYHLMfXEzhcAEBCQAACcHWRhwuf6gQgIABIEHgCMAYBkDA0DAQAAACyF0GEQRiBAEA3IQAMgIgIECAYBAgUGBwgICiwEZGyIgICQAIBggQIBkQgICQgcIgkICBggQICQkBCAgIECAggIERCAgICBgUICAgICBggOCAwEDDAsKCQoJCAgKCgkjQ=='

// STORED URL from PROBLEM.md
const storedRaw = '?lang=en&cfg=N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4FvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHf1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA&storage=url'

console.log('=== ANALYZING ORIGINAL URL ===\n');

// Parse the URL
const urlParams = require('url').URLSearchParams;
const originalParams = new urlParams(originalRaw.substring(1));
const originalCfg = originalParams.get('cfg');
const originalStorage = originalParams.get('storage');

console.log('Storage type:', originalStorage);

// Try LZ decompression
const originalDecompressed = lzString.decompressFromEncodedURIComponent(originalCfg);
console.log('LZ decompressed:', originalDecompressed ? 'SUCCESS' : 'NULL');

if (originalDecompressed) {
    try {
        const parsed = JSON.parse(originalDecompressed);
        console.log('\nOriginal URL content:');
        console.log('Keys:', Object.keys(parsed));

        // Check for specific properties
        console.log('\n--- Property analysis ---');
        console.log('m (mapping):', JSON.stringify(parsed.m));
        console.log('l (overrides):', JSON.stringify(parsed.l));
        console.log('s (settings):', JSON.stringify(parsed.s));
        console.log('g (global theme):', JSON.stringify(parsed.g));
        console.log('c (controller):', JSON.stringify(parsed.c));

    } catch(e) {
        console.log('JSON parse failed:', e.message);
    }
} else {
    console.log('Could not decompress original URL');
}

console.log('\n\n=== ANALYZING STORED URL ===\n');

const storedParams = new urlParams(storedRaw.substring(1));
const storedCfg = storedParams.get('cfg');
const storedStorage = storedParams.get('storage');

console.log('Storage type:', storedStorage);

const storedDecompressed = lzString.decompressFromEncodedURIComponent(storedCfg);
console.log('LZ decompressed:', storedDecompressed ? 'SUCCESS' : 'NULL');

if (storedDecompressed) {
    try {
        const parsed = JSON.parse(storedDecompressed);
        console.log('\nStored URL content:');
        console.log('Keys:', Object.keys(parsed));

        console.log('\n--- Property analysis ---');
        console.log('m (mapping):', JSON.stringify(parsed.m));
        console.log('l (overrides):', JSON.stringify(parsed.l));
        console.log('Number of overrides:', Object.keys(parsed.l || {}).length);
        console.log('s (settings):', JSON.stringify(parsed.s));
        console.log('g (global theme):', JSON.stringify(parsed.g));
        console.log('c (controller):', JSON.stringify(parsed.c));

    } catch(e) {
        console.log('JSON parse failed:', e.message);
    }
}

// Let's also check the raw lengths
console.log('\n\n=== LENGTH COMPARISON ===');
console.log('Original cfg length:', originalCfg.length);
console.log('Stored cfg length:', storedCfg.length);

const originalLength = originalDecompressed ? originalDecompressed.length : 0;
const storedLength = storedDecompressed ? storedDecompressed.length : 0;

console.log('Original decompressed length:', originalLength);
console.log('Stored decompressed length:', storedLength);