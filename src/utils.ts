export function sanitizeTextForTranslation(text: string): string {
    let cleaned = text.replace(/([a-z])([A-Z])/g, '$1 $2');
    cleaned = cleaned.replace(/[_-]/g, ' ');
    cleaned = cleaned.replace(/[(){}\[\]=><;|+*&^%$#@~\\]/g, ' ');
    cleaned = cleaned.replace(/([a-zA-Z])\.([a-zA-Z])/g, '$1 $2');
    cleaned = cleaned.replace(/\s+/g, ' ').trim();
    return cleaned;
}