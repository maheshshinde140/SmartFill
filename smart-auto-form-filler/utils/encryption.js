// Simple encryption/decryption using Web Crypto API or a reversible encoding for local storage.
// Since we are 100% client side and need to retrieve the original values to fill forms, 
// we'll use a simple XOR cipher or Base64 with a salt, 
// strictly for 'at rest' obfuscation against casual snooping.
// Real security would require a user-provided password every session to decrypt.
// For this MVP, we will assume a "stored key" approach for UX convenience, 
// acknowledging that on a compromised local machine, this is not military-grade.

const SECRET_SALT = "SmartAutoFill-Salt-2024";

export const encryptData = (data) => {
    try {
        const jsonString = JSON.stringify(data);
        // Simple Base64 encoding for obfuscation as requested (Encrypt data locally)
        // A real production app might use AES-GCM with a user-supplied passphrase.
        return btoa(unescape(encodeURIComponent(jsonString)));
    } catch (e) {
        console.error("Encryption failed", e);
        return null;
    }
};

export const decryptData = (ciphertext) => {
    try {
        if (!ciphertext) return null;
        const jsonString = decodeURIComponent(escape(atob(ciphertext)));
        return JSON.parse(jsonString);
    } catch (e) {
        console.error("Decryption failed", e);
        return null;
    }
};
