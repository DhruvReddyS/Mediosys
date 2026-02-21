import crypto from "crypto";

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 16;
const TAG_LENGTH = 16;

export function encrypt(data: Buffer, key: string): Buffer {
  const keyBuffer = Buffer.from(key, "hex");
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, keyBuffer, iv);

  const encrypted = Buffer.concat([cipher.update(data), cipher.final()]);
  const authTag = cipher.getAuthTag();

  // Format: [IV (16 bytes)][Auth Tag (16 bytes)][Encrypted Data]
  return Buffer.concat([iv, authTag, encrypted]);
}

export function decrypt(encryptedData: Buffer, key: string): Buffer {
  const keyBuffer = Buffer.from(key, "hex");

  const iv = encryptedData.subarray(0, IV_LENGTH);
  const authTag = encryptedData.subarray(IV_LENGTH, IV_LENGTH + TAG_LENGTH);
  const data = encryptedData.subarray(IV_LENGTH + TAG_LENGTH);

  const decipher = crypto.createDecipheriv(ALGORITHM, keyBuffer, iv);
  decipher.setAuthTag(authTag);

  return Buffer.concat([decipher.update(data), decipher.final()]);
}

export function generateDocumentKey(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function hashKey(key: string, salt?: string): string {
  const s = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(key, s, 100000, 32, "sha256").toString("hex");
  return `${s}:${hash}`;
}
