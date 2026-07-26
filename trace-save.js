const lzString = require('./node_modules/lz-string/libs/lz-string.js');

// Simulate the exact save process from state.js

// This simulates loading from URL and then saving
function simulateSaveProcess() {
    // Start with the config that should have btn-2
    const config = {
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

    console.log('=== Initial config ===');
    console.log('l keys:', Object.keys(config.l));
    console.log('btn-2 exists:', 'btn-2' in config.l);

    // Step 1: Apply the cleanup logic from state.js lines 89-100
    const g = config.g;
    for (const id of Object.keys(config.l)) {
        const l = config.l[id];

        // This is the exact logic from state.js lines 93-99
        if (l.bgC && l.bgC.toLowerCase() === g.bgC.toLowerCase()) delete l.bgC;
        if (l.efC && l.efC.toLowerCase() === g.efC.toLowerCase()) delete l.efC;
        if (l.txtC && l.txtC.toLowerCase() === g.txtC.toLowerCase()) delete l.txtC;
        if (l.txtAC && l.txtAC.toLowerCase() === g.txtAC.toLowerCase()) delete l.txtAC;
        if (!l.bgI || l.bgI === g.bgI) delete l.bgI;
        if (!l.efI || l.efI === g.efI) delete l.efI;
        if (!l.t) delete l.t;
    }

    console.log('\n=== After cleanup (lines 89-100) ===');
    console.log('l keys:', Object.keys(config.l));
    console.log('btn-2 exists:', 'btn-2' in config.l);

    // Step 2: JSONify
    const jsonString = JSON.stringify(config);
    console.log('\n=== After stringify ===');
    console.log('JSON length:', jsonString.length);

    // Step 3: Compress
    const compressed = lzString.compressToEncodedURIComponent(jsonString);
    console.log('\n=== After compression ===');
    console.log('Compressed length:', compressed.length);

    // Step 4: Decompress to verify
    const decompressed = lzString.decompressFromEncodedURIComponent(compressed);
    const parsed = JSON.parse(decompressed);
    console.log('\n=== After decompression ===');
    console.log('l keys:', Object.keys(parsed.l));
    console.log('btn-2 exists:', 'btn-2' in parsed.l);

    return {config, compressed};
}

// Run the simulation
const {config, compressed} = simulateSaveProcess();

// Now compare with the stored config from PROBLEM.md
console.log('\n\n=== Comparing with stored config ===');

const storedEncoded = 'N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHn1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA';

const storedDecoded = decodeURIComponent(storedEncoded);

console.log('Our compressed length:', compressed.length);
console.log('Stored decoded length:', storedDecoded.length);

// Find differences
console.log('\nFirst difference at:');
for (let i = 0; i < Math.min(compressed.length, storedDecoded.length); i++) {
    if (compressed[i] !== storedDecoded[i]) {
        console.log(`Position ${i}: ours='${compressed[i]}' (${compressed.charCodeAt(i)}) vs stored='${storedDecoded[i]}' (${storedDecoded.charCodeAt(i)})`);
        console.log(`Context: ours="${compressed.substring(Math.max(0, i-20), i+20)}" vs stored="${storedDecoded.substring(Math.max(0, i-20), i+20)}"`);
        break;
    }
}

// Check if the issue is in how the config should have been saved
// Let's look at the stored decompressed version
const storedDecompressed = lzString.decompressFromEncodedURIComponent(storedDecoded);
console.log('\nStored decompressed l keys:', Object.keys(JSON.parse(storedDecompressed).l));
console.log('btn-2 in stored:', 'btn-2' in JSON.parse(storedDecompressed).l);
console.log('1tn-2 in stored:', '1tn-2' in JSON.parse(storedDecompressed).l);

// The key issue: btn-2 became 1tn-2
// Let's check if there's something wrong with the JSON string itself
console.log('\n=== Checking JSON structure ===');
const testJson = JSON.stringify(config.l);
console.log('Test JSON (just l):', testJson.substring(0, 200));

// Search for btn-2
const btn2Idx = testJson.indexOf('"btn-2"');
console.log('btn-2 at index:', btn2Idx);

// Now let's see if the issue is in the compression algorithm itself
// by testing with a simpler config that matches exactly
const simpleTest = {
    m: {0: "btn-c-1779881812366"},
    l: {"btn-2": {x: 350, y: 75}},
    s: {},
    g: {},
    c: {}
};

const simpleJson = JSON.stringify(simpleTest);
const simpleCompressed = lzString.compressToEncodedURIComponent(simpleJson);
const simpleDecompressed = lzString.decompressFromEncodedURIComponent(simpleCompressed);

console.log('\n=== Simple test ===');
console.log('Original l keys:', Object.keys(simpleTest.l));
console.log('Decompressed l keys:', Object.keys(JSON.parse(simpleDecompressed).l));
console.log('btn-2 matches:', JSON.stringify(simpleTest.l) === JSON.stringify(JSON.parse(simpleDecompressed).l));