const lzString = require('./node_modules/lz-string/libs/lz-string.js');

// Create the exact config from the problem
const config = {
    m: {0: "btn-c-1779881812366", 8: "btn-9", 9: "btn-8", 10: "btn-c-1779881800703"},
    l: {
        "btn-0": {x: 390, y: 115, w: 40, h: 40, r: 50, t: ""},
        "btn-4": {x: 70, y: -10, w: 80, h: 25, r: 8, t: "SLIDE"},
        "btn-5": {x: 350, y: -10, w: 80, h: 25, r: 8, t: "BOOST"},
        "btn-1": {x: 430, y: 75, w: 40, h: 40, r: 50, t: ""},
        "btn-2": {x: 350, y: 75, w: 40, h: 40, r: 50, t: ""},
        "btn-3": {x: 390, y: 35, w: 40, h: 40, r: 50, t: ""},
        "btn-8": {x: 190, y: 75, w: 30, h: 20, r: 10, t: "MENU"},
        "btn-9": {x: 280, y: 75, w: 30, h: 20, r: 10, t: ""},
        "btn-c-1779881800703": {x: 130, y: 255, w: 50, h: 40, r: 5, t: "CAM", c: true, bgC: "#444444ff", efC: "#00ff88ff", txtC: "#888888ff", txtAC: "#000000ff"},
        "btn-c-1779881812366": {x: 320, y: 255, w: 50, h: 40, r: 5, t: "JUMP", c: true},
        "btn-c-1779881824581": {x: 355, y: 225, w: 55, h: 20, r: 3, t: "air roll", c: true, bgC: "#44444400", efC: "#00ff88ff", txtC: "#888888b3", txtAC: "#000000ff"},
        "btn-c-1779882009779": {x: 15, y: 125, w: 110, h: 40, r: 3, t: "air pitch/steer", c: true, bgC: "#44444400", efC: "#00ff88ff", txtC: "#888888b3", txtAC: "#000000ff"},
        "trigger-box-6": {x: 80, y: -80, w: 44, h: 64, r: 5, t: ""}
    },
    s: {showStickLine: true},
    g: {bgC: "#444444cc", efC: "#00ff88cc", txtC: "#888888cc", txtAC: "#000000cc", bgI: "", efI: ""},
    c: {bgC: "#222222ff", bgI: "", w: 500, h: 270}
};

const json = JSON.stringify(config);
console.log('Config JSON length:', json.length);

const compressed = lzString.compressToEncodedURIComponent(json);
console.log('Compressed length:', compressed.length);

const decompressed = lzString.decompressFromEncodedURIComponent(compressed);
console.log('Decompressed matches original?', decompressed === json);

const parsed = JSON.parse(decompressed);
console.log('btn-2 exists:', 'btn-2' in parsed.l);

// Now show the stored config comparison
const stored = 'N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHn1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA';

const storedDecompressed = lzString.decompressFromEncodedURIComponent(stored);

console.log('\n=== Stored config ===');
const storedParsed = JSON.parse(storedDecompressed);
console.log('Stored has btn-2:', 'btn-2' in storedParsed.l);

// Find where the difference is in the compressed strings
console.log('\n=== Finding difference ===');
for (let i = 0; i < Math.min(compressed.length, stored.length); i++) {
    if (compressed[i] !== stored[i]) {
        console.log('First difference at position', i);
        console.log('Ours:', JSON.stringify(compressed.substring(i - 10, i + 10)));
        console.log('Stored:', JSON.stringify(stored.substring(i - 10, i + 10)));
        console.log('Ours char codes:', [...compressed.substring(i - 10, i + 10)].map(c => c.charCodeAt(0)));
        console.log('Stored char codes:', [...stored.substring(i - 10, i + 10)].map(c => c.charCodeAt(0)));
        break;
    }
}

// Now let's check what characters could cause btn-2 to become 1tn-2
console.log('\n=== Checking character encoding ===');
console.log('b char code:', 'b'.charCodeAt(0));
console.log('0 char code:', '0'.charCodeAt(0));
console.log('1 char code:', '1'.charCodeAt(0));
console.log('t char code:', 't'.charCodeAt(0));

// Check the compressed string for 'btn-2' representation
const btn2Search = compressed.search(/btn-2/);
console.log('\nbtn-2 in compressed:', btn2Search);

const storedBtn2Search = stored.search(/btn-2/);
console.log('btn-2 in stored:', storedBtn2Search);