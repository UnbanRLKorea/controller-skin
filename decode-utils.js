const LZString = require('./node_modules/lz-string/libs/lz-string.js');

/**
 * Base64 decode function
 * Decodes a base64-encoded string to UTF-8
 * @param {string} base64Str - The base64 encoded string
 * @returns {string|null} - Decoded string or null on failure
 */
function base64Decode(base64Str) {
    if (!base64Str || typeof base64Str !== 'string') {
        return null;
    }
    try {
        return Buffer.from(base64Str, 'base64').toString('utf8');
    } catch (e) {
        return null;
    }
}

/**
 * URL decode function
 * Decodes a URI-encoded string
 * @param {string} urlStr - The URL-encoded string
 * @returns {string|null} - Decoded string or null on failure
 */
function urlDecode(urlStr) {
    if (!urlStr || typeof urlStr !== 'string') {
        return null;
    }
    try {
        return decodeURIComponent(urlStr);
    } catch (e) {
        return null;
    }
}

/**
 * LZString decompress function
 * Decompresses a LZString-compressed string using encoded URI component format
 * @param {string} compressedStr - The LZString-compressed string
 * @returns {string|null} - Decompressed string or null on failure
 */
function lzStringDecompress(compressedStr) {
    if (!compressedStr || typeof compressedStr !== 'string') {
        return null;
    }
    try {
        return LZString.decompressFromEncodedURIComponent(compressedStr);
    } catch (e) {
        return null;
    }
}

/**
 * Decode configuration from URL storage format
 * Uses LZString decompression for compressed configs
 * @param {string} cfgValue - The config value from URL
 * @returns {Object|null} - Parsed JSON object or null on failure
 */
function decodeLZConfig(cfgValue) {
    if (!cfgValue || typeof cfgValue !== 'string') {
        return null;
    }
    try {
        const decompressed = lzStringDecompress(cfgValue);
        if (!decompressed) return null;
        return JSON.parse(decompressed);
    } catch (e) {
        return null;
    }
}

/**
 * Decode configuration using fallback chain (LZ → base64 → raw base64)
 * Matches the logic in window.loadFromURL() from state.js
 * @param {string} cfg - The config value from URL
 * @returns {Object|null} - Parsed JSON object or null on failure
 */
function decodeConfig(cfg) {
    if (!cfg || typeof cfg !== 'string') {
        return null;
    }

    try {
        // Try LZ decompression first
        let decompressed = lzStringDecompress(cfg);
        if (decompressed) {
            try {
                return JSON.parse(decompressed);
            } catch (e) {}
        }

        // Try URL decode then base64 decode for backward compatibility
        try {
            const b64Decoded = base64Decode(urlDecode(cfg));
            if (b64Decoded) {
                const urlDecoded = urlDecode(b64Decoded);
                if (urlDecoded) {
                    return JSON.parse(urlDecoded);
                }
            }
        } catch (e) {}

        // Try raw base64 (legacy format)
        try {
            const b64Decoded = base64Decode(cfg);
            if (b64Decoded) {
                return JSON.parse(urlDecode(b64Decoded));
            }
        } catch (e) {}

        return null;
    } catch (e) {
        return null;
    }
}

module.exports = {
    base64Decode,
    urlDecode,
    lzStringDecompress,
    decodeLZConfig,
    decodeConfig
};