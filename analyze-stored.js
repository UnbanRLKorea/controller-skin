const lzString = require('./node_modules/lz-string/libs/lz-string.js');

// The stored config from PROBLEM.md line 11
const stored = 'N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHn1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA';

console.log('=== Analyzing stored config ===');
console.log('Stored length:', stored.length);

// URL decode
const decoded = decodeURIComponent(stored);
console.log('Decoded length:', decoded.length);

// Look for unusual characters in the decoded string
console.log('\nChecking for unusual characters in encoded string...');
for (let i = 0; i < decoded.length; i++) {
    const c = decoded[i];
    const code = c.charCodeAt(0);
    if (code > 127 || (code < 32 && c !== '\n' && c !== '\r' && c !== '\t')) {
        console.log('Unusual char at', i, ':', code, '->', JSON.stringify(decoded.substring(i - 10, i + 10)));
    }
}

// Try to decompress
const decompressed = lzString.decompressFromEncodedURIComponent(decoded);

if (decompressed) {
    console.log('\nDecompressed length:', decompressed.length);

    // Look for control characters in decompressed
    console.log('\nChecking for control characters in decompressed...');
    for (let i = 0; i < decompressed.length; i++) {
        const code = decompressed.charCodeAt(i);
        if (code < 32 || (code > 126 && code < 160)) {
            console.log('Control char at', i, ':', code, '->', JSON.stringify(decompressed.substring(i - 10, i + 10)));
            if (code === 1) console.log('Found null byte!');
            if (code === 0x19) console.log('Found 0x19 character!');
            if (code === 0x98) console.log('Found 0x98 character!');
            if (i > 200) break;
        }
    }

    // Show the first part that's corrupted
    console.log('\nFirst 150 chars of decompressed:');
    console.log(JSON.stringify(decompressed.substring(0, 150)));
} else {
    console.log('Decompression returned null');
}

// Let's also check if maybe the stored was compressed with a different version
console.log('\n=== Checking if stored might have been compressed differently ===');

// Check if replacing + with space helps (LZString sometimes uses spaces)
const withSpaces = decoded.replace(/\+/g, ' ');
const decompressedWithSpaces = lzString.decompressFromUTF16(withSpaces);

if (decompressedWithSpaces) {
    console.log('UTF16 decompressed length:', decompressedWithSpaces.length);
}

// Let's look at the specific difference between our compression and the stored
console.log('\n=== Building expected config and comparing ===');

// Build the exact config from what we expect
const expectedConfig = {
    m: {"0":"btn-c-1779881812366","8":"btn-9","9":"btn-8","10":"btn-c-1779881800703"},
    l: {
        "btn-0":{"x":390,"y":115,"w":40,"h":40,"r":50,"t":""},
        "btn-4":{"x":70,"y":-10,"w":80,"h":25,"r":8,"t":"SLIDE"},
        "btn-5":{"x":350,"y":-10,"w":80,"h":25,"r":8,"t":"BOOST"},
        "btn-1":{"x":430,"y":75,"w":40,"h":40,"r":50,"t":""},
        "btn-2":{"x":350,"y":75,"w":40,"h":40,"r":50,"t":""},
        "btn-3":{"x":390,"y":35,"w":40,"h":40,"r":50,"t":""},
        "btn-8":{"x":190,"y":75,"w":30,"h":20,"r":10,"t":"MENU"},
        "btn-9":{"x":280,"y":75,"w":30,"h":20,"r":10,"t":""},
        "btn-c-1779881800703":{"x":130,"y":255,"w":50,"h":40,"r":5,"t":"CAM","c":true,"bgC":"#444444ff","efC":"#00ff88ff","txtC":"#888888ff","txtAC":"#000000ff"},
        "btn-c-1779881812366":{"x":320,"y":255,"w":50,"h":40,"r":5,"t":"JUMP","c":true},
        "btn-c-1779881824581":{"x":355,"y":225,"w":55,"h":20,"r":3,"t":"air roll","c":true,"bgC":"#44444400","efC":"#00ff88ff","txtC":"#888888b3","txtAC":"#000000ff"},
        "btn-c-1779882009779":{"x":15,"y":125,"w":110,"h":40,"r":3,"t":"air pitch/steer","c":true,"bgC":"#44444400","efC":"#00ff88ff","txtC":"#888888b3","txtAC":"#000000ff"},
        "trigger-box-6":{"x":80,"y":-80,"w":44,"h":64,"r":5,"t":""}
    },
    s: {"showStickLine":true},
    g: {"bgC":"#444444cc","efC":"#00ff88cc","txtC":"#888888cc","txtAC":"#000000cc","bgI":"","efI":""},
    c: {"bgC":"#222222ff","bgI":"","w":500,"h":270}
};

const expectedJson = JSON.stringify(expectedConfig);
const ourCompressed = lzString.compressToEncodedURIComponent(expectedJson);
const ourDecompressed = lzString.decompressFromEncodedURIComponent(ourCompressed);

console.log('\nOur compressed length:', ourCompressed.length);
console.log('Our decompressed matches expected?', ourDecompressed === expectedJson);

// Compare character by character
console.log('\nComparing compressed strings character by character...');
let differences = [];
for (let i = 0; i < Math.min(ourCompressed.length, decoded.length); i++) {
    if (ourCompressed[i] !== decoded[i]) {
        differences.push({
            pos: i,
            ours: ourCompressed[i],
            oursCode: ourCompressed.charCodeAt(i),
            stored: decoded[i],
            storedCode: decoded.charCodeAt(i)
        });
        if (differences.length > 20) break;
    }
}

console.log('First 20 differences:');
differences.forEach(d => {
    console.log(`  Pos ${d.pos}: ours='${d.ours}' (${d.oursCode}) vs stored='${d.stored}' (${d.storedCode})`);
});

if (differences.length === 0) {
    console.log('Compressed strings are identical!');
}