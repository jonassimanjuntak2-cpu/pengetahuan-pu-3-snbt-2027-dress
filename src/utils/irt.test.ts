import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTION_GROUPS, QUESTIONS } from '../data/questions';
import { calculateIrtResult, estimateThetaMAP, probability2PL, thetaToScaledScore } from './irt';
import { decodeQuestion20Rule, isQuestionCorrect, normalizeAnswer } from './scoring';

test('dataset preserves exact PDF count (20), ordering (1..20), and 5 stimulus groups', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.equal(QUESTION_GROUPS.length, 5);

  const numbers = QUESTIONS.map((q) => q.number);
  const expected = Array.from({ length: 20 }, (_, i) => i + 1);
  assert.deepEqual(numbers, expected);

  // Verify group mapping matches exact PDF structure: 1-5, 6-10, 11-15, 16-19, 20
  assert.deepEqual(
    QUESTION_GROUPS.map((g) => g.questionNumbers),
    [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15],
      [16, 17, 18, 19],
      [20],
    ]
  );

  // Verify unique motivation quote per slide
  const motivations = new Set(QUESTION_GROUPS.map((g) => g.motivation));
  assert.equal(motivations.size, QUESTION_GROUPS.length);

  // Every question has complete formal + caraCepat explanation & valid IRT parameters
  for (const q of QUESTIONS) {
    assert.ok(q.explanation.correctLabel.length > 0);
    assert.ok(q.explanation.formal.alasanBenar.length > 20);
    assert.ok(q.explanation.formal.langkahPenalaran.length >= 2);
    assert.ok(q.explanation.formal.evaluasiOpsiLain.length >= 3);
    assert.ok(q.explanation.caraCepat.kataKunci.length >= 2);
    assert.ok(q.explanation.caraCepat.trikCepat.length > 10);
    assert.ok(q.irt.a > 0 && q.irt.a <= 3);
    assert.ok(q.irt.b >= -3 && q.irt.b <= 3);

    if (q.format === 'multiple_choice') {
      assert.equal(q.options?.length, 5);
      const keys = q.options!.map((o) => o.key);
      assert.deepEqual(keys, ['A', 'B', 'C', 'D', 'E']);
      assert.ok(keys.includes(q.correctAnswer as 'A' | 'B' | 'C' | 'D' | 'E'));
    }
  }
});

test('question 11 preserves numeric short-answer format and normalizes input cleanly', () => {
  const q11 = QUESTIONS.find((q) => q.number === 11);
  assert.ok(q11);
  assert.equal(q11.format, 'numeric_short');
  assert.equal(q11.correctAnswer, '6');
  assert.equal(normalizeAnswer(' 06 ', 'numeric_short'), '6');
  assert.equal(isQuestionCorrect(q11, '6'), true);
  assert.equal(isQuestionCorrect(q11, '06'), true);
  assert.equal(isQuestionCorrect(q11, '7'), false);
});

test('question 20 artificial language code system is uniquely solvable and matches key 783', () => {
  const codeGroup = QUESTION_GROUPS.find((g) => g.id === 'kode-20');
  assert.ok(codeGroup && codeGroup.stimulus.kind === 'code_table');

  const dict = {
    Analis: '9',
    Peneliti: '4',
    Kurator: '3',
    menguji: '7',
    membaca: '5',
    hipotesis: '2',
    dokumen: '8',
  };

  for (const entry of codeGroup.stimulus.entries) {
    const [s, p, o] = entry.meaning.split(' ') as Array<keyof typeof dict>;
    assert.equal(decodeQuestion20Rule(dict[s], dict[p], dict[o]), entry.code);
  }

  const targetCode = decodeQuestion20Rule(dict.Kurator, dict.menguji, dict.dokumen);
  assert.equal(targetCode, '783');

  const q20 = QUESTIONS.find((q) => q.number === 20)!;
  const chosenOption = q20.options!.find((o) => o.key === q20.correctAnswer);
  assert.equal(chosenOption?.text, targetCode);
});

test('2PL IRT probability and MAP estimation stay within 200-800 and reward harder items', () => {
  assert.equal(Number(probability2PL(0, 1.5, 0).toFixed(4)), 0.5);
  assert.ok(probability2PL(1, 1.5, 0) > 0.5);
  assert.ok(probability2PL(-1, 1.5, 0) < 0.5);

  const allCorrectAnswers = Object.fromEntries(QUESTIONS.map((q) => [q.number, q.correctAnswer]));
  const allWrongAnswers = Object.fromEntries(
    QUESTIONS.map((q) => [q.number, q.format === 'numeric_short' ? '99' : q.correctAnswer === 'A' ? 'B' : 'A'])
  );

  const high = calculateIrtResult(QUESTIONS, QUESTION_GROUPS, allCorrectAnswers);
  const low = calculateIrtResult(QUESTIONS, QUESTION_GROUPS, allWrongAnswers);
  const empty = calculateIrtResult(QUESTIONS, QUESTION_GROUPS, {});

  assert.ok(high.score >= 700 && high.score <= 800, `Expected high score in [700, 800], got ${high.score}`);
  assert.ok(low.score >= 200 && low.score <= 350, `Expected low score in [200, 350], got ${low.score}`);
  assert.equal(high.correctCount, 20);
  assert.equal(low.wrongCount, 20);
  assert.equal(empty.unansweredCount, 20);

  // Verify true 2PL property: 1 correct hard item yields higher theta than 1 correct easy item
  const hardOnly = estimateThetaMAP([
    { a: 1.8, b: 1.7, isCorrect: true },
    { a: 1.1, b: -0.5, isCorrect: false },
  ]);
  const easyOnly = estimateThetaMAP([
    { a: 1.8, b: 1.7, isCorrect: false },
    { a: 1.1, b: -0.5, isCorrect: true },
  ]);
  assert.ok(
    hardOnly.theta > easyOnly.theta,
    `Expected harder correct item (${hardOnly.theta}) > easier correct item (${easyOnly.theta})`
  );
  assert.ok(thetaToScaledScore(hardOnly.theta) >= thetaToScaledScore(easyOnly.theta));
});
