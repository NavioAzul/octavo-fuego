import { describe, it, expect } from 'vitest';
import { verifyPassword, hashPassword } from './auth';

// Fixture generada con bcryptjs (cost 10) para el password "test-password-123".
// Se congela para detectar cualquier regresión en el formato bcrypt.
const BCRYPT_HASH = '$2b$10$JfMxdRHf0uyYUQdIH91WaOEo0nV6rRcsiyWwXbrEdQmaP7A6Gguk2';
const BCRYPT_PASSWORD = 'test-password-123';

describe('verifyPassword — bcrypt (hashes heredados de la tabla usuarios)', () => {
  it('acepta un hash bcrypt $2b$ con la contraseña correcta', async () => {
    await expect(verifyPassword(BCRYPT_PASSWORD, BCRYPT_HASH)).resolves.toBe(true);
  });

  it('rechaza una contraseña incorrecta contra un hash bcrypt', async () => {
    await expect(verifyPassword('otra-cosa', BCRYPT_HASH)).resolves.toBe(false);
  });

  it('reconoce los prefijos $2a$ y $2y$ como bcrypt', async () => {
    const asA = BCRYPT_HASH.replace('$2b$', '$2a$');
    const asY = BCRYPT_HASH.replace('$2b$', '$2y$');

    await expect(verifyPassword(BCRYPT_PASSWORD, asA)).resolves.toBe(true);
    await expect(verifyPassword(BCRYPT_PASSWORD, asY)).resolves.toBe(true);
  });
});

describe('verifyPassword — PBKDF2 (formato nativo)', () => {
  it('acepta el hash que produce hashPassword()', async () => {
    const stored = await hashPassword(BCRYPT_PASSWORD);
    expect(stored.startsWith('pbkdf2:sha256:600000:')).toBe(true);
    await expect(verifyPassword(BCRYPT_PASSWORD, stored)).resolves.toBe(true);
  });

  it('rechaza una contraseña incorrecta contra pbkdf2', async () => {
    const stored = await hashPassword(BCRYPT_PASSWORD);
    await expect(verifyPassword('otra-cosa', stored)).resolves.toBe(false);
  });
});

describe('verifyPassword — formatos desconocidos', () => {
  it('rechaza SHA-256 legacy y strings arbitrarios', async () => {
    await expect(verifyPassword('x', 'sha256:abcdef')).resolves.toBe(false);
    await expect(verifyPassword('x', '')).resolves.toBe(false);
    await expect(verifyPassword('x', 'pbkdf2:malformado')).resolves.toBe(false);
  });
});
