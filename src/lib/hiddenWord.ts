export const HIDDEN_WORD_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/** Reduz uma letra à sua forma base: "Ã" vira "A", "ç" vira "C". */
export function baseLetter(character: string) {
  return character
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase();
}

export function isGuessableCharacter(character: string) {
  return /^[A-Z]$/.test(baseLetter(character));
}

/** Letras distintas (na forma base) que o jogador precisa descobrir. */
export function lettersToFind(word: string) {
  return new Set(
    [...word].filter(isGuessableCharacter).map(baseLetter),
  );
}

export function isWordSolved(word: string, guessed: ReadonlySet<string>) {
  return [...lettersToFind(word)].every((letter) => guessed.has(letter));
}

export function isLetterInWord(word: string, letter: string) {
  return lettersToFind(word).has(baseLetter(letter));
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function foldForSearch(value: string) {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/**
 * Substitui, na passagem de dica, cada ocorrência da palavra (ignorando acentos
 * e maiúsculas) por traços do mesmo tamanho, para que a dica não entregue a
 * resposta.
 */
export function maskWordInText(text: string, word: string) {
  // Cada letra é dobrada separadamente sobre o texto já composto (NFC), para
  // que as posições encontradas no texto dobrado valham para o original.
  const composedText = text.normalize("NFC");
  const characters = [...composedText];
  const folded = characters.map((character) => foldForSearch(character)[0] ?? character);
  const foldedText = folded.join("");
  const pattern = new RegExp(
    `(?<![\\p{L}])${escapeRegExp(foldForSearch(word))}(?![\\p{L}])`,
    "gu",
  );
  const masked = [...characters];

  for (const match of foldedText.matchAll(pattern)) {
    const start = [...foldedText.slice(0, match.index ?? 0)].length;
    const length = [...match[0]].length;
    for (let index = start; index < start + length; index += 1) masked[index] = "_";
  }

  return masked.join("");
}

export function textContainsWord(text: string, word: string) {
  return maskWordInText(text, word) !== text.normalize("NFC");
}
