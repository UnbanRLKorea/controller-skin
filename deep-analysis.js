const lzString = require('./node_modules/lz-string/libs/lz-string.js');

// Let's trace through the exact problem step by step

// Step 1: Simulate the loading of the original config from PROBLEM.md line 7
const originalEncoded = 'JTdCJTIybSUyMiUzQSU3QiUyMjAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODEyMzY2JTIyJTJDJTIyOCUyMiUzQSUyMmJ0bi05JTIyJTJDJTIyOSUyMiUzQSUyMmJ0bi04JTIyJTJDJTIyMTAlMjIlM0ElMjJidG4tYy0xNzc5ODgxODAwNzAzJTIyJTdEJTJDJTIybCUyMiUzQSU3QiUyMmJ0bi0wJTIyJTNBJTdCJTIyeCUyMiUzQTM5MCUyQyUyMnklMjIlM0ExMTUlMkMlMjJ3JTIyJTNBNDAlMkMlMjJoJTIyJTNBNDAlMkMlMjJyJTIyJTNBNTAlMkMlMjJ0JTIyJTNBJTIyJTIyJTdEJTJDJTIyYnRuLTQlMjIlM0ElN0IlMjJ4JTIyJTNBNzElMkMlMjJ5JTIyJTNBLTEwJTJDJTIydwUyMiUzQTgwJTJDJTIyaCUyMiUzQTI1JTJDJTIyciUyMiUzQTglMkMlMjJ0JTIyJTNBJTIyU0xJSRUsSyZiMzQ0NDQ0NGZmJTJFJTIyZWZDJTIyJTNBJTIyJTIzMDBmZjg4ZmYlMjIlMkMlMjJ0eHRDJTIyJTNBJTIyJTIzODg4ODg4ZmYlMjIlMkMlMjJ0eXRCQyUyMiUzQSUyCiAyMmNlbm9yZGljdGlvbiBjb25zdHJ1Y3Rpb25fY29sb3JzX3ByZXZpdGVkJ3N5c3RlbSB3ZWxsZXQgKG1hbnkgdG9vcyk=';

console.log('=== Step 1: Decode original encoded config ===');

try {
    const step1 = decodeURIComponent(originalEncoded);
    console.log('Line 1 (URL decoded):', step1.substring(0, 100));

    const step2 = Buffer.from(step1, 'base64').toString('utf8');
    console.log('Line 2 (base64 decoded):', step2.substring(0, 100));

    // Now we need to URL decode again to get the JSON
    const step3 = decodeURIComponent(step2);
    console.log('Line 3 (URL decoded):', step3.substring(0, 100));

    // Try to parse
    const parsed = JSON.parse(step3);
    console.log('Parsed successfully!');
    console.log('l keys:', Object.keys(parsed.l || {}));
} catch(e) {
    console.log('Error:', e.message);
}

// Step 2: Now look at what happens when we save
console.log('\n=== Step 2: Simulating save process ===');

// The saved config from PROBLEM.md line 11
const savedConfig = '{"m":{"0":"btn-c-1779881812366","8":"btn-9","9":"btn-8","10":"btn-c-1779881800703"},"l":{"btn-0":{"x":390,"y":115,"w":40,"h":40,"r":50},"btn-4":{"x":70,"y":-10,"w":80,"h":25,"r":8,"t":"SLIDE"},"btn-5":{"x":350,"y":-10,"w":80,"h":25,"r":8,"t":"BOOST"},"btn-1":{"x":430,"y":75,"w":40,"h":40,"r":50},"btn-2":{"x":350,"y":75,"w":40,"h":40,"r":50},"btn-3":{"x":390,"y":35,"w":40,"h":20,"r":50},"btn-8":{"x":190,"y":75,"w":30,"h":20,"r":10,"t":"MENU"},"btn-9":{"x":280,"y":75,"w":30,"h":20,"r":10},"btn-c-1779881800703":{"x":130,"y":255,"w":50,"h":40,"r":5,"t":"CAM","c":true,"bgC":"#444444ff","efC":"#00ff88ff","txtC":"#888888ff","txtAC":"#000000ff"},"btn-c-1779881812366":{"x":320,"y":255,"w":50,"h":40,"r":5,"t":"JUMP","c":true},"btn-c-1779881824581":{"x":355,"y":225,"w":55,"h":20,"r":3,"t":"air roll","c":true,"bgC":"#44444400","efC":"#00ff88ff","txtC":"#888888b3","txtAC":"#000000ff"},"btn-c-1779882009779":{"x":15,"y":125,"w":110,"h":40,"r":3,"t":"air pitch/steer","c":true,"bgC":"#44444400","efC":"#00ff88ff","txtC":"#888888b3","txtAC":"#000000ff"},"trigger-box-6":{"x":80,"y":-80,"w":44,"h":64,"r":5}},"s":{"showStickLine":true},"g":{"bgC":"#444444cc","efC":"#00ff88cc","txtC":"#888888cc","txtAC":"#000000cc","bgI":"","efI":""},"c":{"bgC":"#222222ff","bgI":"","w":500,"h":270}}';

try {
    const parsed = JSON.parse(savedConfig);
    console.log('Saved config has btn-2:', 'btn-2' in parsed.l);
    console.log('btn-2 value:', parsed.l['btn-2']);

    // Now compress it the way the app does
    const jsonStr = JSON.stringify(parsed);
    console.log('\\nCompressed size:', lzString.compressToEncodedURIComponent(jsonStr).length);

    // Decompress and check
    const decompressed = lzString.decompressFromEncodedURIComponent(lzString.compressToEncodedURIComponent(jsonStr));
    const reparsed = JSON.parse(decompressed);
    console.log('After round-trip, btn-2 exists:', 'btn-2' in reparsed.l);
} catch(e) {
    console.log('Error:', e.message);
}

// Now check if the issue is in the inline LZString
console.log('\\n=== Checking inline LZString from index.html ===');

const html = require('fs').readFileSync('./index.html', 'utf8');

// Find the inline LZString
const startIdx = html.indexOf('var LZString=');
const endIdx = html.indexOf('</script>', startIdx);
const lzCode = html.substring(startIdx, endIdx);

// Check if there's any difference in the compression logic
// The key is compressToEncodedURIComponent and decompressFromEncodedURIComponent

// Let's check the keyStrUriSafe
const keyMatch = html.match(/n="[^"]+"/);
if (keyMatch) {
    console.log('Inline keyStr:', keyMatch[0]);
}

const npmMatch = lzString.decompressFromEncodedURIComponent('N4IgNiBcoEYC4DsC0AmKoAeUCMBffQA');
console.log('NPM test decompress:', npmMatch);

// Now let's create the inline LZString and test it
eval(lzCode);

const testConfig2 = {l: {"btn-2": {x: 1}}};
const testJson2 = JSON.stringify(testConfig2);
const testCompressed2 = LZString.compressToEncodedURIComponent(testJson2);
const testDecompressed2 = LZString.decompressFromEncodedURIComponent(testCompressed2);

console.log('\\n=== Testing with eval\'d inline LZString ===');
console.log('Compressed:', testCompressed2);
console.log('Decompressed:', testDecompressed2);

const testParsed2 = JSON.parse(testDecompressed2);
console.log('btn-2 exists:', 'btn-2' in testParsed2.l);

// Check the actual stored config from PROBLEM.md with the inline version
console.log('\\n=== Testing stored config with inline LZString ===');

const storedEncoded = 'N4IgtiBcoAxSAjALgOwLQGM0EYDsuBOADiO1ICYBmANmpABoQj5l0CGR3JFU1nHscbq0w58xUkRgxcMSiAC%2BjADZRQIoaAAeUSgRiMAnlGzYArIwDuUACwGQAC1v2ATlDMwlPdDbUgdkLJGUDj21pBSjE6Q5BYgbhGMSPAAygAyAJIAIgCiiowiZn4BlB7BkKFWUJGOULGMCURJ8ABCAPJtKQAq%2Bd44xbaU9saBceF2Uc4N7p4CvOQDkKXDULhjU7WQE-EzXiLy0P66%2BuWlVVv20dsJHnu8zIcB2CcgI2vnQ5Mxrib2ydwAWRyADkAKq9ERcbR1GpvdZLS51H6QQR3dBYPCEEhkaSyA7QlGfV51Mzwsqba7uZrcADCAEEARwMFAkC4AK4AUwKAHMafAAMQ2IXCgBmIo4HJFfO4-OkYpIYo4SC0SGlIH5JE1REVSRVdLVsukRsVaNEmIkZGwVFoi0o5BWMVJ53JV2RcX%2BIAAUqCAQAFJks9kc00Y8TYojkGxmUi2p3EmL1EDhOPRe3TJbUkAAQwAli4AAQuAD2ylUjGZkFZnJ5BuFwukEqlArlIoV4t1qoFWpICHkHn1zaNLYhvFDWIj0gI4kW5nKVvhpkRF3TlEzuYLAAcc0gMA4APQAZyQHI5bnLgeriF5ArrQobjElBpbbaVKoN3aIvdfSAHMqHw68Vkc25blTzQBAiy0NA6EeaoHT4MJbBsL5qGQnZIDMBQvAPPwDwcItLBSJAcwwABrNIcxQDkL2DRhuT8BBrxlW8bAwZkHybP8YHlIg2O-d9uz4-sn3-ISrwyeBGwk7hegrdQmPVcglOUnVxMk51pC%2BchZCwoA';

const decoded = decodeURIComponent(storedEncoded);
const inlineDecompressed = LZString.decompressFromEncodedURIComponent(decoded);

console.log('Inline decompressed length:', inlineDecompressed ? inlineDecompressed.length : 'null');

if (inlineDecompressed) {
    try {
        const parsed = JSON.parse(inlineDecompressed);
        console.log('Inline parsed l keys:', Object.keys(parsed.l));
        console.log('btn-2 in inline?', 'btn-2' in parsed.l);
    } catch(e) {
        console.log('Parse error:', e.message);
    }
}