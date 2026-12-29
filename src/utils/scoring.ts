import type { Question } from '../types';

/**
 * Normalizes a user answer for comparison.
 * - For multiple choice: trims and uppercases letter A-E.
 * - For numeric short answer: extracts digits only after trimming spaces.
 */
export function normalizeAnswer(value: string, format: Question['format']): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (format === 'multiple_choice') {
    return trimmed.toUpperCase();
  }
  // Accept plain numeric string like "6", "06", "kalimat 6" -> "6"
  const digits = trimmed.replace(/\D+/g, '');
  if (!digits) return trimmed;
  return String(parseInt(digits, 10));
}

export function isQuestionAnswered(answer: string | undefined, format: Question['format']): boolean {
  if (!answer) return false;
  return normalizeAnswer(answer, format).length > 0;
}

export function isQuestionCorrect(
  question: Pick<Question, 'format' | 'correctAnswer'>,
  userAnswer: string | undefined
): boolean {
  if (!userAnswer) return false;
  const normalizedUser = normalizeAnswer(userAnswer, question.format);
  const normalizedKey = normalizeAnswer(question.correctAnswer, question.format);
  if (!normalizedUser) return false;
  return normalizedUser === normalizedKey;
}

/**
 * Verifies the structured code decoding system for Question 20.
 * System rule: P - O - S order where:
 *   729 : Analis menguji hipotesis
 *   724 : Peneliti menguji hipotesis
 *   529 : Analis membaca hipotesis
 *   584 : Peneliti membaca dokumen
 */
export function decodeQuestion20Rule(
  subjectCode: string,
  predicateCode: string,
  objectCode: string
): string {
  return `${predicateCode}${objectCode}${subjectCode}`;
}
