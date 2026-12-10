export const ALLOWED_ORIGIN = 'https://muse.ai';
export function isAllowedMuseUrl(rawUrl: string | undefined): boolean {
 if (!rawUrl) return false;
 try { return new URL(rawUrl).origin === ALLOWED_ORIGIN; } catch { return false; }
}
