const lzString = require('./node_modules/lz-string/libs/lz-string.js');

// Test with a simple config
const testConfig = {
    m: {0: 'test'},
    l: {'btn-2': {x: 100, y: 100, r: 50, t: 'test'}},
    s: {showStickLine: true},
    g: {bgC: '#444444cc'},
    c: {bgC: '#222222ff'}
};

console.log('Test config:', testConfig);

const jsonStr = JSON.stringify(testConfig);
console.log('\nJSON string:', jsonStr);

const compressed = lzString.compressToEncodedURIComponent(jsonStr);
console.log('\nCompressed:', compressed);

const decompressed = lzString.decompressFromEncodedURIComponent(compressed);
console.log('\nDecompressed:', decompressed);

const parsed = JSON.parse(decompressed);
console.log('\nParsed:', parsed);

// Now check for the issue with btn-2
console.log('\n\n=== Testing btn-2 key specifically ===');

// Look at what happens when we have 'btn-2' in the key
const configWithBtn2 = {
    l: {
        'btn-2': {x: 100, y: 100}
    }
};

const jsonWithBtn2 = JSON.stringify(configWithBtn2);
console.log('JSON with btn-2:', jsonWithBtn2);

const compressedBtn2 = lzString.compressToEncodedURIComponent(jsonWithBtn2);
console.log('Compressed:', compressedBtn2);

const decompressedBtn2 = lzString.decompressFromEncodedURIComponent(compressedBtn2);
console.log('Decompressed:', decompressedBtn2);

// What if there's a space or something that affects compression?
const configWithBtn2Space = {
    l: {
        'btn-2': {x: 100, y: 100, t: ' '}
    }
};

const jsonWithBtn2Space = JSON.stringify(configWithBtn2Space);
console.log('\nJSON with btn-2 and space t:', jsonWithBtn2Space);

const compressedBtn2Space = lzString.compressToEncodedURIComponent(jsonWithBtn2Space);
console.log('Compressed:', compressedBtn2Space);

const decompressedBtn2Space = lzString.decompressFromEncodedURIComponent(compressedBtn2Space);
console.log('Decompressed:', decompressedBtn2Space);

// Now let's test the exact scenario from PROBLEM.md
console.log('\n\n=== Testing exact scenario from PROBLEM.md ===');

// The stored config from PROBLEM.md
const storedCfg = 'N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHf1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA';

console.log('Stored cfg from PROBLEM.md:');
console.log('Length:', storedCfg.length);

const decodedStored = decodeURIComponent(storedCfg);

// Try to find the issue in the raw compressed string
console.log('\nLooking for issues in compressed string...');

// Check for unusual characters (like spaces)
for (let i = 0; i < decodedStored.length; i++) {
    const c = decodedStored[i];
    if (c === ' ') {
        console.log('Space found at position', i);
    }
    if (c.charCodeAt(0) > 127 || c.charCodeAt(0) < 32) {
        console.log('Unusual char at', i, ':', c.charCodeAt(0), '=', JSON.stringify(c));
    }
}

const decompressedStored = lzString.decompressFromEncodedURIComponent(decodedStored);
console.log('\nDecompressed stored config:');
console.log(decompressedStored);

try {
    const parsedStored = JSON.parse(decompressedStored);
    console.log('\nParsed stored config keys:', Object.keys(parsedStored));
    console.log('l keys:', Object.keys(parsedStored.l || {}));

    // Check for btn-2
    if (parsedStored.l['btn-2']) {
        console.log('\nbtn-2 found:', parsedStored.l['btn-2']);
    } else {
        console.log('\nbtn-2 MISSING!');
        console.log('Looking for similar keys...');
        for (const key of Object.keys(parsedStored.l || {})) {
            if (key.includes('tn-')) {
                console.log('Found suspicious key:', key, '->', parsedStored.l[key]);
            }
        }
    }
} catch(e) {
    console.log('\nParse error:', e.message);
}