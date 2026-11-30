import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { loadTs } from './audit-loader.mjs';

test('App interest survey stays disabled while optional feedback remains available', () => {
  const prompt = readFileSync('src/components/FeedbackPrompt.tsx', 'utf8');
  assert.doesNotMatch(prompt, /AppInterestDialog/);
  assert.match(prompt, /href=\{feedbackFormUrl\}/);
  assert.match(prompt, /feedback_open/);
});

const { quizQuestions } = loadTs('src/data/quizQuestions.ts');
const { memoryGameModes } = loadTs('src/data/memoryGamePairs.ts');
const { whoAmICharacters } = loadTs('src/data/whoAmICharacters.ts');
const { couplesRecreationalQuiz } = loadTs('src/data/recreationalGuides.ts');
const { resolveBibleReference } = loadTs('src/lib/bibleReference.ts');

test('Reviewed General quiz, memory, characters and couples references remain readable', () => {
  const items = [
    ...quizQuestions.filter(question => question.topics.includes('geral')),
    ...whoAmICharacters,
    ...couplesRecreationalQuiz,
    ...memoryGameModes.flatMap(mode => mode.pairs.map(pair => ({
      reference: mode.id === 'references' ? pair.second : pair.note.match(/(?:[1-3] )?[\p{L}]+ \d+:\d+(?:-\d+)?/u)?.[0],
    }))),
  ];
  assert.equal(items.length, 104);
  for (const item of items) {
    assert.ok(item.reference);
    const resolved = resolveBibleReference(item.reference);
    assert.ok(resolved.sections.length && resolved.sections.every(section => section.verses.length), item.reference);
    assert.equal(resolved.notice, undefined, item.reference);
  }
});

test('Each memory verse explanation identifies its source and the card wording is described honestly', () => {
  const mode = memoryGameModes.find(mode => mode.id === 'references');
  assert.match(mode.description, /linguagem simplificada/);
  for (const pair of mode.pairs) assert.ok(pair.note.includes(pair.second), pair.id);
  const page = readFileSync('src/app/jogo-da-memoria-biblico/page.tsx', 'utf8');
  assert.match(page, /não uma transcrição uniforme de uma tradução/);
});

test('Nehemiah correction covers every gate named in the explanation and alternatives', () => {
  const question = quizQuestions.find(question => question.id === 529);
  const verses = resolveBibleReference(question.reference).sections.flatMap(section => section.verses);
  for (const verse of [1, 3, 13, 15]) assert.ok(verses.some(item => item.chapter === 3 && item.number === verse));
  assert.equal(question.correctAnswer, 'A Porta das Ovelhas');
});

test('Luke question asks for the action offered by its alternatives', () => {
  const question = quizQuestions.find(question => question.id === 520);
  assert.match(question.question, /^O que Jesus orientou/);
  assert.equal(question.correctAnswer, 'Apresentar-se aos sacerdotes');
});

test('General first journey mixes four organization, six scene and four teaching questions', () => {
  const groups = [[2, 11, 23, 43], [12, 19, 21, 22, 26, 44], [9, 20, 24, 25]];
  const first = quizQuestions.filter(q => q.topics.includes('geral') && (q.journey ?? 1) === 1);
  assert.equal(first.length, 14);
  assert.deepEqual(groups.flat().sort((a, b) => a - b), first.map(q => q.id).sort((a, b) => a - b));
  for (const q of first) {
    assert.equal(new Set(q.options).size, 4);
    assert.equal(q.options.filter(o => o === q.correctAnswer).length, 1);
    const passage = resolveBibleReference(q.reference);
    assert.equal(passage.notice, undefined, q.reference);
    assert.ok(passage.sections.every(s => s.verses.length));
  }
});

test('Replacement questions do not repeat prompts or source verses from other quiz items', () => {
  const replacements = new Set([19, 20, 21, 22, 24, 25, 26, 44]);
  const verseKeys = q => new Set(resolveBibleReference(q.reference).sections.flatMap(s =>
    s.verses.map(v => `${s.reference.replace(/\s+\d.*$/, '')}:${v.chapter}:${v.number}`)));
  for (const q of quizQuestions.filter(q => replacements.has(q.id))) {
    const source = verseKeys(q);
    for (const other of quizQuestions.filter(other => other.id !== q.id)) {
      assert.notEqual(q.question, other.question);
      assert.ok([...verseKeys(other)].every(key => !source.has(key)), `${q.id} overlaps ${other.id}`);
    }
  }
});

test('Only obsolete General first journey saves are invalidated; new saves are versioned', () => {
  const progress = loadTs('src/lib/quizProgress.ts');
  let value;
  globalThis.window = { localStorage: { getItem: () => value, setItem: (_, next) => { value = next; }, removeItem: () => { value = null; } }, dispatchEvent: () => {} };
  try {
    const base = { version: 1, topic: 'geral', topicLabel: 'Geral', topicPath: '/quiz-biblico', journey: 1, currentIndex: 2, selectedAnswer: null, score: 1, total: 14 };
    value = JSON.stringify({ ...base, updatedAt: Date.now() });
    assert.equal(progress.readQuizProgress(), null);
    progress.saveQuizProgress(base);
    assert.equal(progress.readQuizProgress()?.contentRevision, 2);
    value = JSON.stringify({ ...base, journey: 2, total: 12, updatedAt: Date.now() });
    assert.equal(progress.readQuizProgress()?.journey, 2);
    value = JSON.stringify({ ...base, topic: 'antigo-testamento', topicPath: '/quiz-biblico/antigo-testamento', updatedAt: Date.now() });
    assert.equal(progress.readQuizProgress()?.topic, 'antigo-testamento');
    value = JSON.stringify({ version: 1, completed: { 'geral:1': { topic: 'geral', journey: 1, score: 10, total: 14, completedAt: Date.now() } } });
    assert.equal(progress.readQuizHistory()['geral:1']?.score, 10);
  } finally {
    delete globalThis.window;
  }
});
