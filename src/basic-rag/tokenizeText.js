// Splits text into lowercase word and number tokens, dropping punctuation.
export function tokenizeText(text) {
    return text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+(?:['’][\p{L}\p{M}\p{N}]+)*/gu) ?? [];
}
