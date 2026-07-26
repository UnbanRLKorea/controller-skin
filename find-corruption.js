const lzString = require('./node_modules/lz-string/libs/lz-string.js');

console.log('=== Investigating btn-2 -> 1tn-2 corruption ===');

// Let's look at exactly what happens when we compress a string with "btn-2"
const testStrings = [
    { desc: 'simple btn-2', str: '{"btn-2":1}' },
    { desc: 'nested btn-2', str: '{"l":{"btn-2":1}}' },
    { desc: 'btn-2 with multiple keys', str: '{"btn-0":{},"btn-2":{},"btn-3":{}}' },
    { desc: 'all btn keys', str: '{"btn-0":{},"btn-1":{},"btn-2":{},"btn-3":{},"btn-4":{}}' }
];

for (const test of testStrings) {
    console.log(`\n${test.desc}: "${test.str}"`);

    const compressed = lzString.compressToEncodedURIComponent(test.str);
    const decompressed = lzString.decompressFromEncodedURIComponent(compressed);

    console.log('Compressed:', compressed);
    console.log('Round-trip matches?', decompressed === test.str);

    // Check for btn-2 in both
    if (test.str.includes('btn-2')) {
        console.log('btn-2 preserved?', decompressed.includes('btn-2'));
    }
}

// Now let's check the surrounding context of btn-2 in the full config
console.log('\n\n=== Checking button ordering ===');

// In the config, the buttons are ordered: btn-0, btn-4, btn-5, btn-1, btn-2, btn-3, btn-8, btn-9
// What if the order matters?

const orderedConfig = {
    l: {
        "btn-0": {x: 1},
        "btn-1": {x: 2},
        "btn-2": {x: 3},
        "btn-3": {x: 4}
    }
};

const orderedJson = JSON.stringify(orderedConfig);
console.log('Ordered JSON:', orderedJson);

const orderedCompressed = lzString.compressToEncodedURIComponent(orderedJson);
const orderedDecompressed = lzString.decompressFromEncodedURIComponent(orderedCompressed);

console.log('Ordered decompressed:', orderedDecompressed);
console.log('btn-2 preserved?', orderedDecompressed.includes('"btn-2"'));

// Now let's look at what's special about the stored config's btn-2
console.log('\n\n=== Analyzing the stored button config ===');

const storedBtn2Config = {
    "btn-0":{"x":390,"y":115,"w":40,"h":40,"r":50},
    "btn-4":{"x":70,"y":-10,"w":80,"h":25,"r":8,"t":"SLIDE"},
    "btn-5":{"x":350,"y":-10,"w":80,"h":25,"r":8,"t":"BOOST"},
    "btn-1":{"x":430,"y":75,"w":40,"h":40,"r":50},
    "btn-2":{"x":350,"y":75,"w":40,"h":40,"r":50},
};

const storedJson = JSON.stringify(storedBtn2Config);
console.log('Stored button JSON:', storedJson);

const storedCompressed = lzString.compressToEncodedURIComponent(storedJson);
const storedDecompressed = lzString.decompressFromEncodedURIComponent(storedCompressed);

console.log('Stored compressed:', storedCompressed);
console.log('Stored decompressed:', storedDecompressed);
console.log('btn-2 preserved?', storedDecompressed.includes('"btn-2"'));

// Now compare with what we get from the full stored config
console.log('\n\n=== Full config analysis ===');

// The issue might be that there are unicode characters or special chars in other parts
// that interfere with btn-2 compression

// Let's check the structure of the problem more carefully
const fullConfig = {
    m: {"0":"btn-c-1779881812366"},
    l: {"btn-2":{"x":350,"y":75}},
    s: {showStickLine:true},
    g: {"bgC":"#444444cc"},
    c: {"bgC":"#222222ff"}
};

const fullJson = JSON.stringify(fullConfig);
console.log('Full JSON contains btn-2?', fullJson.includes('"btn-2"'));

const fullCompressed = lzString.compressToEncodedURIComponent(fullJson);
const fullDecompressed = lzString.decompressFromEncodedURIComponent(fullCompressed);

console.log('Full decompressed contains btn-2?', fullDecompressed.includes('"btn-2"'));

// Now check what might be different about the stored config
console.log('\n\n=== Looking for hidden characters in stored config ===');

const stored = 'N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHn1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA';

const decoded = decodeURIComponent(stored);

// Look for the btn-2 sequence in the compressed string
const btn2InCompressed = decoded.indexOf('btn-2');
const btn2InRaw = stored.indexOf('btn-2');

console.log('btn-2 in decoded (URL decoded):', btn2InCompressed);
console.log('btn-2 in raw stored:', btn2InRaw);

// Also look for 1tn-2
const altBtn2InDecoded = decoded.indexOf('1tn-2');
const altBtn2InRaw = stored.indexOf('1tn-2');

console.log('1tn-2 in decoded:', altBtn2InDecoded);
console.log('1tn-2 in raw:', altBtn2InRaw);

// The key insight: btn-2 is clearly present in the raw stored string but gets corrupted
// Let's check the specific character positions
console.log('\n=== Character analysis around btn-2 position ===');

if (btn2InRaw >= 0) {
    console.log('Raw stored around btn-2 position 0:');
    console.log('Context:', stored.substring(btn2InRaw - 30, btn2InRaw + 30));
}

if (btn2InRaw === -1 && altBtn2InRaw >= 0) {
    console.log('Raw stored around 1tn-2:');
    console.log('Context:', stored.substring(altBtn2InRaw - 30, altBtn2InRaw + 30));
}