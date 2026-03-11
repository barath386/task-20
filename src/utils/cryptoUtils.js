import CryptoJS from 'crypto-js';

// 🔐 Industry Standard: Secret key-ah environment variable-la vaikirathu nallathu
const SECRET_KEY = process.env.REACT_APP_ENCRYPTION_KEY || "health-sync-secure-key-2026";

/**
 * 🛡️ ENCRYPT DATA (AES-256)
 * Patient names matrum sensitive data-ah gibberish-ah mathum.
 */
export const encryptData = (text) => {
  if (!text) return "";
  try {
    // Standard AES Encryption
    return CryptoJS.AES.encrypt(text.trim(), SECRET_KEY).toString();
  } catch (error) {
    console.error("Encryption Error:", error);
    return "";
  }
};

/**
 * 🔓 DECRYPT DATA
 * Cipher text-ah thirumba readable format-la mathum (UI display-ku mattum).
 */
export const decryptData = (cipherText) => {
  if (!cipherText) return "";
  
  // Check if it's already plain text (optional safety check)
  if (!cipherText.startsWith("U2FsdGVkX1")) return cipherText;

  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    
    // Inga logic: Empty string vandha decryption fail aagi iruku nu artham
    if (!originalText) throw new Error("Decryption failed - possibly wrong key");
    
    return originalText;
  } catch (error) {
    // Professional Logging
    console.warn("🛡️ Security Note: Data decryption failed or invalid format.");
    return "Confidential Data"; 
  }
};

/**
 * 🔍 SEARCH HASH (Intermediate Concept)
 * Database-la encrypted data-ah search panna mudiyathu. 
 * Athunala name-ku oru unique hash create panni search-ku use pannuvom.
 */
export const generateSearchHash = (text) => {
  if (!text) return "";
  return CryptoJS.SHA256(text.trim().toLowerCase()).toString();
};