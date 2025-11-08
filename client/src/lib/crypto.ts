import CryptoJS from "crypto-js";

export function encrypt(data: string, key: string): string {
  return CryptoJS.AES.encrypt(data, key).toString();
}

export function decrypt(encryptedData: string, key: string): string {
  const bytes = CryptoJS.AES.decrypt(encryptedData, key);
  return bytes.toString(CryptoJS.enc.Utf8);
}

export async function checkPasswordBreach(password: string): Promise<{
  isBreached: boolean;
  count: number;
}> {
  const sha1Hash = CryptoJS.SHA1(password).toString(CryptoJS.enc.Hex).toUpperCase();
  const prefix = sha1Hash.substring(0, 5);
  const suffix = sha1Hash.substring(5);
  
  try {
    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
    const text = await response.text();
    
    const hashes = text.split('\n');
    for (const line of hashes) {
      const [hashSuffix, count] = line.split(':');
      if (hashSuffix === suffix) {
        return {
          isBreached: true,
          count: parseInt(count, 10)
        };
      }
    }
    
    return { isBreached: false, count: 0 };
  } catch (error) {
    console.error('Breach check failed:', error);
    throw new Error('Failed to check password breach');
  }
}
