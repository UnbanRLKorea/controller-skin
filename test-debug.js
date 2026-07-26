const lzString = require('./node_modules/lz-string/libs/lz-string.js');

// Original encoded config from PROBLEM.md line 7
const originalEncoded = 'JTdCJTIybSUyMiUzQSU3QiUyMjAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODEyMzY2JTIyJTJDJTIyOCUyMiUzQSUyMmJ0bi05JTIyJTJDJTIyOSUyMiUzQSUyMmJ0bi04JTIyJTJDJTIyMTAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODAwNzAzJTIyJTdEJTJDJTIybCUyMiUzQSU3QiUyMmJ0bi0wJTIyJTNBJTdCJTIyeCUyMiUzQTM5MCUyQyUyMnklMjIlM0ExMTUlMkMlMjJ3JTIyJTNBNDAlMkMlMjJoJTIyJTNBNDAlMkMlMjJyJTIyJTNBNTAlMkMlMjJ0JTIyJTNBJTIyJTIyJTdEJTJDJTIyYnRuLTQlMjIlM0ElN0IlMjJ4JTIyJTNBNzElMkMlMjJ5JTIyJTNBLTEwJTJDJTIydwUyMiUzQTgwJTJDJTIyaCUyMiUzQTI1JTJDJTIyciUyMiUzQTglMkMlMjJ0JTIyJTNBJTIyU0xJSRUsSyZCMzQ0NDQ0NGZmJTIyJTJDJTIyZWZDJTIyJTNBJTIyJTIzMDBmZjg4ZmYlMjIlMkMlMjJ0eHRDJTIyJTNBJTIyJTIzODg4ODg4ZmYlMjIlMkMlMjJ0eXRCQyUyMiUzQSUyMiUyMzAwMDAwMGZmJTIyJTdEJTJDJTIyYnRuLWMtMTc3OTg4MTgxMjM2NiUyMiUzQSU3QiUyMnglMjIlM0EzMjAlMkMlMjJ5JTIyJTNBMjU1JTJDJTIydwUyMiUzQTUwJTJDJTIyaCUyMiUzQTQwJTJDJTIyciUzQTUwJTJDJTIydCUyMiUzQSUyMiUyMiUzNzRCJTIyJTIyMTAwMDAwMGZmJTIyJTdEJTJDJTIyYnRuLWMtMTc3OTg4MTgyNDU4MSUyMiUzQSU3QiUyMnglMjIlM0EzNTUlMkMlMjJ5JTIyJTNBMjI1JTJDJTIydwUyMiUzQTU1JTJDJTIyaCUyMiUzQTIwJTJDJTIyciUzQTMlMkMlMjJ0JTIyJTNBJTIyYWlyJTIwcm9sbCUyMiUyQyAyMmMlMjAkaWNyb2dvbWlkcyBzb21lIGxlZnRlbmdvbiB0eXBpcmlzdCBSZWF0aWNoIGNvbG9yX29yZ2FuaXNpemVkJ3N5c3RlbSB3ZWxsZXQgKG1hbnkgdG9vcyk=';

console.log('=== ANALYZING ORIGINAL CONFIG ===\n');

// Step 1: URL decode
let step1;
try {
    step1 = decodeURIComponent(originalEncoded);
    console.log('Step 1 - URL decode: SUCCESS');
    console.log('First 100 chars:', step1.substring(0, 100));
} catch(e) {
    console.log('Step 1 - URL decode: FAILED -', e.message);
    process.exit(1);
}

// Step 2: base64 decode
let step2;
try {
    step2 = Buffer.from(step1, 'base64').toString('utf8');
    console.log('\nStep 2 - Base64 decode: SUCCESS');
    console.log('First 100 chars:', step2.substring(0, 100));
} catch(e) {
    console.log('Step 2 - Base64 decode: FAILED -', e.message);
    process.exit(1);
}

// Step 3: URL decode again
let step3;
try {
    step3 = decodeURIComponent(step2);
    console.log('\nStep 3 - URL decode: SUCCESS');
    console.log('First 100 chars:', step3.substring(0, 100));
} catch(e) {
    console.log('\nStep 3 - URL decode: FAILED -', e.message);
    console.log('The string may have embedded special characters');
    // Try to find the issue
    for (let i = 0; i < step2.length; i++) {
        try {
            decodeURIComponent(step2.substring(i, i+1));
        } catch(e2) {
            console.log('Problem at position', i, ':', step2.substring(i-10, i+10));
            break;
        }
    }
}

// Check the stored config from PROBLEM.md
console.log('\n\n=== ANALYZING STORED CONFIG ===\n');

const storedEncoded = 'N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHf1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA';

try {
    const decoded = decodeURIComponent(storedEncoded);
    const decompressed = lzString.decompressFromEncodedURIComponent(decoded);
    if (decompressed) {
        const parsed = JSON.parse(decompressed);
        console.log('Stored config decompressed: SUCCESS');
        console.log('Keys:', Object.keys(parsed));
        console.log('l keys:', Object.keys(parsed.l || {}));

        // Look for any keys that look wrong
        console.log('\nChecking for corrupted keys in l:');
        for (const key of Object.keys(parsed.l || {})) {
            if (!key.startsWith('btn-') && !key.startsWith('trigger')) {
                console.log('  SUSPICIOUS KEY:', key, '->', parsed.l[key]);
            }
        }
    } else {
        console.log('LZ decompression returned null');
    }
} catch(e) {
    console.log('Error:', e.message);
}

// Now let's check what the saved config should look like
console.log('\n\n=== TESTING ROUND-TRIP ===\n');

// Let's create a proper config that matches what's expected
const expectedConfig = {
    "m": {"0":"btn-c-1779881812366","8":"btn-9","9":"btn-8","10":"btn-c-1779881800703"},
    "l": {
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
    "s":{"showStickLine":true},
    "g":{"bgC":"#444444cc","efC":"#00ff88cc","txtC":"#888888cc","txtAC":"#000000cc","bgI":"","efI":""},
    "c":{"bgC":"#222222ff","bgI":"","w":500,"h":270}
};

const jsonString = JSON.stringify(expectedConfig);
console.log('Original JSON size:', jsonString.length);

const compressed = lzString.compressToEncodedURIComponent(jsonString);
console.log('Compressed size:', compressed.length);

// Now decompress to verify round-trip
const decompressed = lzString.decompressFromEncodedURIComponent(compressed);
const reparsed = JSON.parse(decompressed);
console.log('Round-trip l keys:', Object.keys(reparsed.l));

// Check if btn-2 exists
if (reparsed.l['btn-2']) {
    console.log('\nbtn-2 found correctly:', reparsed.l['btn-2']);
} else {
    console.log('\nbtn-2 MISSING after round-trip!');
}

// Now compare with the stored config
console.log('\n\n=== COMPARISON WITH STORED CONFIG ===\n');

const storedDecompressed = lzString.decompressFromEncodedURIComponent(storedEncoded);
const storedParsed = JSON.parse(storedDecompressed);

console.log('Expected btn-2:', expectedConfig.l['btn-2']);
console.log('Stored l keys:', Object.keys(storedParsed.l));
console.log('Has btn-2?:', 'btn-2' in storedParsed.l);

// Find the difference
console.log('\nKeys that exist in expected but not in stored:');
for (const key of Object.keys(expectedConfig.l)) {
    if (!storedParsed.l[key]) {
        console.log('  Missing:', key);
    }
}

console.log('\nKeys that exist in stored but not in expected:');
for (const key of Object.keys(storedParsed.l)) {
    if (!expectedConfig.l[key]) {
        console.log('  Extra:', key, '->', storedParsed.l[key]);
    }
}