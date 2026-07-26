const fs = require('fs');
const lzString = require('./node_modules/lz-string/libs/lz-string.js');

// URL from PROBLEM.md - original has the config directly
const originalCfg = 'JTdCJTIybSUyMiUzQSU3QiUyMjAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODEyMzY2JTIyJTJDJTIyOCUyMiUzQSUyMmJ0bi05JTIyJTJDJTIyOSUyMiUzQSUyMmJ0bi04JTIyJTJDJTIyMTAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODAwNzAzJTIyJTdEJTJDJTIybCUyMiUzQSU3QiUyMmJ0bi0wJTIyJTNBJTdCJTIyeCUyMiUzQTM5MCUyQyUyMnklMjIlM0ExMTUlMkMlMjJ3JTIyJTNBNDAlMkMlMjJoJTIyJTNBNDAlMkMlMjJyJTIyJTNBNTAlMkMlMjJ0JTIyJTNBJTIyJTIyJTdEJTJDJTIyYnRuLTQlMjIlM0ElN0IlMjJ4JTIyJTNBNzAlMkMlMjJ5JTIyJTNBLTEwJTJDJTIydwUyMiUzQTgwJTJDJTIyaCUyMiUzQTI1JTJDJTIyciUyMiUzQTglMkMlMjJ0JTIyJTNBJTIyU0xJREUlMjIlN0QlMkMlMjJidG4tNSUyMiUzQSU3QiUyMnglMjIlM0EzNTAlMkMlMjJ5JTIyJTNBLTEwJTJDJTIydwUyMiUzQTgwJTJDJTIyaCUyMiUzQTI1JTJDJTIyciUyMiUzQTglMkMlMjJ0JTIyJTNBJTIyQk9PU1QlMjIlN0QlMkMlMjJidG4tMSUyMiUzQSU3QiUyMnglMjIlM0E0MzAlMkMlMjJ5JTIyJTNBNzUlMkMlMjJ3JTIyJTNBNDAlMkMlMjJoJTIyJTNBNDAlMkMlMjJyJTIyJTNBNTAlMkMlMjJ0JTIyJTNBJTIyJTIyJTdEJTJDJTIyYnRuLTIlMjIlM0ElN0IlMjJ4JTIyJTNBMzUwJTJDJTIyeSUyMiUzQTc1JTJDJTIydwUyMiUzQTQwJTJDJTIyaCUyMiUzQTQwJTJDJTIyciUyMiUzQTUwJTJDJTIydCUyMiUzQSUyMiUyMiU3RCUyQyAyMmMlMjB0eXRciUzQ29udHJhY3RvcmeAiU=';

// FROM PROBLEM.md - stored URL has cfg param plus storage param
const storedUrl = '?lang=en&cfg=N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHf1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA&storage=url';

console.log('=== DECODING ORIGINAL URL (LZ-compressed) ===');
try {
    const decompressed = lzString.decompressFromEncodedURIComponent(originalCfg);
    if (decompressed) {
        const parsed = JSON.parse(decompressed);
        console.log('Successfully decompressed:');
        console.log(JSON.stringify(parsed, null, 2));
    }
} catch (e) {
    console.log('LZ decode failed:', e.message);
}

console.log('\n=== DECODING STORED URL ===');
try {
    // Parse the stored URL - it's a query string
    const params = new URLSearchParams(storedUrl);
    const cfg = params.get('cfg');
    const storage = params.get('storage');
    console.log('Storage type:', storage);
    console.log('cfg value length:', cfg ? cfg.length : 'null');

    if (storage === 'url') {
        // This is a URL storage - try LZ decompression
        const decompressed = lzString.decompressFromEncodedURIComponent(cfg);
        if (decompressed) {
            const parsed = JSON.parse(decompressed);
            console.log('Successfully decompressed from stored URL:');
            console.log(JSON.stringify(parsed, null, 2));
        } else {
            console.log('LZ decompression returned null');
        }
    }
} catch (e) {
    console.log('Decode error:', e.message);
    console.log(e.stack);
}

// Also test base64 decode of stored
console.log('\n=== TRYING BASE64 OF STORED CFG ===');
const params = new URLSearchParams(storedUrl);
const cfg = params.get('cfg');
console.log('cfg value:', cfg ? cfg.substring(0, 100) + '...' : 'null');