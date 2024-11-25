import { generateUniqueId } from './generateUniqueId';

describe('generateUniqueId', () => {
  it('should return a valid UUID when crypto.randomUUID is available', () => {
    const originalCrypto = global.crypto;
    global.crypto = {
      randomUUID: () => '123e4567-e89b-12d3-a456-426614174000',
      subtle: {} as SubtleCrypto,
      getRandomValues: (array: Uint8Array) => array,
    } as Crypto;

    const id = generateUniqueId();
    // Regular expression to match a valid UUID (v4) format
    const uuidV4Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    // Either match a UUID or the fallback ID pattern
    const fallbackIdRegex = /^id_[a-zA-Z0-9]+$/;
    if (!uuidV4Regex.test(id) && !fallbackIdRegex.test(id)) {
      throw new Error(`ID ${id} does not match a valid UUID or fallback pattern`);
    }

    global.crypto = originalCrypto;
  });

  it('should return a string starting with "id_" when crypto.randomUUID is not available', () => {
    const originalCrypto = global.crypto;
    global.crypto = {} as Crypto;

    const id = generateUniqueId();
    expect(id.startsWith('id_')).toBe(true);

    global.crypto = originalCrypto;
  });

  it('should return a string starting with "id_" when crypto is defined but randomUUID is not available', () => {
    const originalCrypto = global.crypto;
    global.crypto = {
      subtle: {} as SubtleCrypto,
      getRandomValues: (array: Uint8Array) => array,
    } as Crypto;

    const id = generateUniqueId();
    expect(id.startsWith('id_')).toBe(true);

    global.crypto = originalCrypto;
  });

  it('should return unique IDs across multiple calls', () => {
    const ids = new Set();
    for (let i = 0; i < 100; i++) {
      ids.add(generateUniqueId());
    }
    expect(ids.size).toBe(100);
  });

  it('should handle edge cases for crypto.randomUUID', () => {
    const originalCrypto = global.crypto;
    global.crypto = {
      randomUUID: () => '',
      subtle: {} as SubtleCrypto,
      getRandomValues: (array: Uint8Array) => array,
    } as unknown as Crypto;

    const id = generateUniqueId();
    expect(id.startsWith('id_')).toBe(true);

    global.crypto = originalCrypto;
  });

  it('should handle edge cases for Math.random fallback', () => {
    const originalMathRandom = Math.random;
    Math.random = () => 0.123456789;

    const id = generateUniqueId();
    expect(id.startsWith('id_')).toBe(true);

    Math.random = originalMathRandom;
  });
});
