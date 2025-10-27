import * as crypto from "crypto";

// Ensure the secretKey is loaded and valid
const secretKey = process.env.NEXT_PUBLIC_COOKIES_ENCRYPTION;

if (!secretKey) {
  throw new Error(
    "NEXT_PUBLIC_COOKIES_ENCRYPTION is not defined in environment variables"
  );
}

// Generate a 32-byte (256-bit) key from the secret
const key = crypto.createHash("sha256").update(secretKey).digest();

/**
 * Encrypts a string using AES-256-CBC
 * @param data - The string data to encrypt
 * @returns A string containing IV and encrypted data separated by ':'
 */
export function encrypt(data: string): string {
  if (typeof data !== "string") {
    throw new Error("Data to encrypt must be a string");
  }

  const iv = crypto.randomBytes(16); // 16-byte IV for AES-256-CBC
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);

  const encrypted = Buffer.concat([
    cipher.update(data, "utf8"),
    cipher.final(),
  ]);

  return `${iv.toString("hex")}:${encrypted.toString("hex")}`;
}

/**
 * Decrypts AES-256-CBC encrypted string back to original
 * @param encryptedData - The IV:encrypted string to decrypt
 * @returns The original string or parsed object if JSON
 */
export function decrypt(encryptedData: string): string | object {
  if (typeof encryptedData !== "string") {
    throw new Error("Encrypted data must be a string");
  }

  const [ivHex, encryptedHex] = encryptedData.split(":");
  if (!ivHex || !encryptedHex) {
    throw new Error("Invalid encrypted data format");
  }

  const iv = Buffer.from(ivHex, "hex");
  const encrypted = Buffer.from(encryptedHex, "hex");
  const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);

  const decrypted = Buffer.concat([
    decipher.update(encrypted),
    decipher.final(),
  ]);

  const decryptedString = decrypted.toString("utf8");

  // Try parsing as JSON
  try {
    return JSON.parse(decryptedString);
  } catch {
    return decryptedString;
  }
}
