import type {
  CompetencyBreakdown,
  CompetencyKey,
  GroupBreakdown,
  IrtResult,
  Question,
  QuestionGroup,
} from '../types';
import { isQuestionAnswered, isQuestionCorrect, normalizeAnswer } from './scoring';

const MIN_THETA = -3.0;
const MAX_THETA = 3.0;
const MIN_SCORE = 200;
const MAX_SCORE = 800;

/**
 * 2-Parameter Logistic (2PL) Item Characteristic Curve probability:
 * P(correct | theta, a, b) = 1 / (1 + exp(-a * (theta - b)))
 */
export function probability2PL(theta: number, a: number, b: number): number {
  const z = Math.max(-20, Math.min(20, a * (theta - b)));
  return 1 / (1 + Math.exp(-z));
}

/**
 * Estimates latent ability (theta) using Maximum A Posteriori (MAP)
 * under a standard normal prior N(0, 1) with Newton-Raphson iterations.
 * Unanswered items are treated as incorrect (standard SNBT practice simulation),
 * while also tracked separately in summary statistics.
 */
export function estimateThetaMAP(
  items: Array<{ a: number; b: number; isCorrect: boolean }>,
  priorMean = 0,
  priorSd = 1
): { theta: number; standardError: number } {
  const priorVar = priorSd * priorSd;
  let theta = priorMean;

  for (let iter = 0; iter < 40; iter += 1) {
    let firstDeriv = -(theta - priorMean) / priorVar;
    let secondDeriv = -1 / priorVar;

    for (const item of items) {
      const p = probability2PL(theta, item.a, item.b);
      const u = item.isCorrect ? 1 : 0;
      firstDeriv += item.a * (u - p);
      secondDeriv -= item.a * item.a * p * (1 - p);
    }

    const step = -firstDeriv / secondDeriv;
    const dampedStep = Math.max(-0.75, Math.min(0.75, step));
    theta = Math.max(MIN_THETA, Math.min(MAX_THETA, theta + dampedStep));

    if (Math.abs(step) < 1e-5) {
      break;
    }
  }

  let fisherInfo = 1 / priorVar;
  for (const item of items) {
    const p = probability2PL(theta, item.a, item.b);
    fisherInfo += item.a * item.a * p * (1 - p);
  }
  const standardError = Math.min(1.5, 1 / Math.sqrt(Math.max(0.01, fisherInfo)));

  return {
    theta: Number(theta.toFixed(4)),
    standardError: Number(standardError.toFixed(4)),
  };
}

/**
 * Maps MAP latent ability theta in [-3, +3] linearly to SNBT-like simulation scale [200, 800].
 * With 20 items and a standard normal prior, realistic theta spans roughly [-2.1, +2.3].
 * Using a calibrated spread factor of 130 centers average ability at 500 while giving
 * strong upper/lower differentiation within 200-800.
 */
export function thetaToScaledScore(theta: number): number {
  const raw = 500 + theta * 130;
  return Math.round(Math.max(MIN_SCORE, Math.min(MAX_SCORE, raw)));
}

function getPerformanceTier(score: number): IrtResult['performanceTier'] {
  if (score >= 700) {
    return {
      title: 'Penalaran Luar Biasa',
      summary:
        'Estimasi kemampuan Anda berada pada kategori sangat tinggi. Anda mampu membedakan nuansa makna, struktur sintaksis, dan hubungan argumen kompleks secara konsisten.',
      motivation:
        'Pertahankan ritme latihan HOTS seperti ini—otak tajammu sudah siap melibas soal SNBT 2027 dengan tenang!',
    };
  }
  if (score >= 600) {
    return {
      title: 'Penalaran Kuat & Kompetitif',
      summary:
        'Penguasaan konsep kebahasaan dan analisis wacana Anda sudah solid. Sedikit ketelitian tambahan pada pengecoh mirip akan mendorong skor mendekati puncak.',
      motivation:
        'Sedikit lagi tembus zona elit! Tinjau kembali soal-soal yang sempat mengecoh supaya celahnya tertutup rapat.',
    };
  }
  if (score >= 500) {
    return {
      title: 'Fondasi Cukup Baik',
      summary:
        'Anda sudah memahami gagasan utama dan makna umum teks, namun masih perlu mengasah kepekaan terhadap detail struktur kalimat, afiksasi, dan implikasi tersirat.',
      motivation:
        'Pijakan awal yang mantap! Fokus pada pembahasan cara cepat agar nalarmu makin lincah membaca jebakan soal.',
    };
  }
  if (score >= 380) {
    return {
      title: 'Tahap Penguatan Konsep',
      summary:
        'Beberapa kompetensi inti masih mudah terkecoh oleh distraktor yang mirip secara permukaan. Pelajari pola pembahasan formal untuk membangun kerangka berpikir sistematis.',
      motivation:
        'Tidak apa-apa tersandung di latihan—justru di sinilah tempat paling aman untuk jatuh lalu bangkit jauh lebih kuat!',
    };
  }
  return {
    title: 'Awal yang Berani',
    summary:
      'Hasil ini menunjukkan Anda masih perlu membangun kebiasaan membaca analitis dan memahami pola dasar struktur kalimat, makna kata, serta penalaran kode.',
    motivation:
      'Semua skor tinggi selalu dimulai dari percobaan pertama. Buka tiap pembahasan, dengarkan naratornya, lalu ulangi dengan kepala dingin!',
  };
}

const COMPETENCY_ADVICE: Record<CompetencyKey, string> = {
  koherensi_kalimat:
    'Latih kepekaan menentukan kalimat sumbang, titik pemenggalan paragraf, dan konjungsi antarkalimat dengan selalu memetakan ide pokok tiap kalimat.',
  sintaksis_frasa:
    'Perbanyak latihan mengidentifikasi pola S–P–O–Pel–K, kesejajaran bentuk imbuhan dalam perincian, serta klasifikasi tipe frasa (nominal, verbal, adjektival).',
  morfologi_diksi:
    'Tinjau ulang fungsi imbuhan produktif (seperti pe-, ter-, pe-an), perbedaan ragam formal vs nonformal, serta pemilihan padanan kata baku sesuai konteks.',
  semantik_makna:
    'Biasakan membedakan makna denotatif dan konotatif, mengidentifikasi hipernim–hiponim, kolokasi tetap, serta sinonim kontekstual dalam bacaan ilmiah.',
  analogi_logika:
    'Asah pemetaan relasi sebab-akibat/pengguna-alat pada analogi verbal serta strategi eliminasi matriks pada soal bahasa kode buatan.',
};

export function calculateIrtResult(
  questions: Question[],
  groups: QuestionGroup[],
  answers: Record<number, string>
): IrtResult {
  const outcomes = questions.map((q) => {
    const rawAnswer = answers[q.number] ?? '';
    const isAnswered = isQuestionAnswered(rawAnswer, q.format);
    const isCorrect = isQuestionCorrect(q, rawAnswer);
    return {
      number: q.number,
      isCorrect,
      isAnswered,
      userAnswer: normalizeAnswer(rawAnswer, q.format),
      correctAnswer: q.correctAnswer,
      difficulty: q.irt.b,
      discrimination: q.irt.a,
      competency: q.competency,
      competencyLabel: q.competencyLabel,
      groupId: q.groupId,
    };
  });

  const correctCount = outcomes.filter((o) => o.isCorrect).length;
  const unansweredCount = outcomes.filter((o) => !o.isAnswered).length;
  const wrongCount = outcomes.filter((o) => o.isAnswered && !o.isCorrect).length;
  const totalQuestions = questions.length;
  const accuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const { theta, standardError } = estimateThetaMAP(
    questions.map((q, idx) => ({
      a: q.irt.a,
      b: q.irt.b,
      isCorrect: outcomes[idx].isCorrect,
    }))
  );

  // Ensure exact edge anchors stay cleanly bounded inside 200-800
  const score = thetaToScaledScore(theta);

  const compMap = new Map<CompetencyKey, { label: string; correct: number; total: number }>();
  for (const o of outcomes) {
    const entry = compMap.get(o.competency) ?? { label: o.competencyLabel, correct: 0, total: 0 };
    entry.total += 1;
    if (o.isCorrect) entry.correct += 1;
    compMap.set(o.competency, entry);
  }

  const competencies: CompetencyBreakdown[] = Array.from(compMap.entries()).map(([key, val]) => ({
    key,
    label: val.label,
    correct: val.correct,
    total: val.total,
    accuracy: val.total > 0 ? Math.round((val.correct / val.total) * 100) : 0,
  }));

  const groupResults: GroupBreakdown[] = groups.map((g) => {
    const items = outcomes.filter((o) => o.groupId === g.id);
    const correct = items.filter((o) => o.isCorrect).length;
    return {
      groupId: g.id,
      label: g.shortLabel,
      correct,
      total: items.length,
      accuracy: items.length > 0 ? Math.round((correct / items.length) * 100) : 0,
    };
  });

  const sortedWeak = [...competencies]
    .filter((c) => c.accuracy < 100)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 3);

  const recommendations =
    sortedWeak.length > 0
      ? sortedWeak.map((c) => `${c.label} (${c.correct}/${c.total} benar): ${COMPETENCY_ADVICE[c.key]}`)
      : [
          'Seluruh kompetensi telah dikuasai sempurna pada simulasi ini. Tingkatkan tantangan dengan mempercepat waktu pengerjaan di bawah 15 menit tanpa menurunkan ketelitian.',
        ];

  return {
    score,
    theta,
    standardError,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    performanceTier: getPerformanceTier(score),
    competencies,
    groups: groupResults,
    recommendations,
    questionOutcomes: outcomes.map((o) => ({
      number: o.number,
      isCorrect: o.isCorrect,
      isAnswered: o.isAnswered,
      userAnswer: o.userAnswer,
      correctAnswer: o.correctAnswer,
      difficulty: o.difficulty,
      discrimination: o.discrimination,
    })),
  };
}
