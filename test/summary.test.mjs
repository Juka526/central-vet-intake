import assert from 'node:assert/strict';
import { test } from 'node:test';
import { QUESTION_VERSION, SUMMARY_FORMAT, draft, intakeQuestions, typoSuggestions, validateIntake } from '../lib/engine.mjs';
import { request as pages } from '../pages/demo.mjs';
import { fixture } from './fixture.mjs';
import { leoCases } from './leo-cases.mjs';

function intake(complaint, overrides) {
  return {...fixture({petId:'demo-leo',complaint}), questionVersion:QUESTION_VERSION,
    categories:['digestive'], answers:{}, ...overrides};
}
// Confirm candidates, then answer each remaining required slot in turn: a value, then "모르겠어요".
function answerAll(input) {
  let turn = 0;
  for (const slot of intakeQuestions(input)) {
    if (slot.candidate) { input.answers[slot.id] = slot.candidate.value; continue; }
    if (!slot.required) continue;
    const known = turn++ % 2 === 0;
    input.answers[slot.id] = !known ? '모르겠어요' : slot.id.includes('-count') ? '두 번이요'
      : slot.id.endsWith('-onset') ? '어제' : slot.id === 'meal' ? '평소의 절반만 먹었어요'
      : slot.id === 'meds' || slot.id === 'history' ? '없어요' : '모르겠어요';
  }
  return input;
}
const summaryOf = hpi => hpi.split('\n요약:\n')[1].split('\n문진 응답:\n')[0];

const corpus = [
  ...leoCases.map(item => [item.complaint, item.visitType]),
  ['어제부터 토했어요. 어제 두 번 토했고 오늘 설사를 세 번 했어요. 밥은 절반 먹었어요.'],
  ['어제와 오늘 구토가 있었어요. 사료를 절반만 먹었어요.'],
  ['오늘 아침에 한 번 토했어요. 저녁에도요.'],
  ['그저께도 토했어요. 어제 두 번 토했어요.'],
];

test('요약은 문장형이고 확인된 숫자·인용·정정·미확인을 모두 보존한다', () => {
  for (const [complaint, visitType = 'first'] of corpus) {
    const input = answerAll(intake(complaint, {visitType}));
    assert.equal(validateIntake(input), null, complaint);
    const result = draft(input);
    assert.equal(result.format, SUMMARY_FORMAT);
    const summary = summaryOf(result.hpi);
    assert.doesNotMatch(summary, /[?？]/u, complaint);
    for (const slot of intakeQuestions(input)) {
      if (slot.id.includes('-seen-') || !slot.answer && !slot.required) continue;
      if (slot.status === 'unknown') continue;
      if (slot.id.includes('-count')) {
        const n = /^\d+회$/u.test(slot.answer) ? slot.answer : slot.answer === '두 번이요' ? '2회' : null;
        if (n) assert.ok(summary.includes((slot.period ? slot.period + ' ' : '') + n), complaint + ' · ' + slot.id);
      } else if (!/^없어요$/u.test(slot.answer) && !slot.id.endsWith('-onset')) {
        assert.ok(summary.includes('“' + slot.answer + '”'), complaint + ' · ' + slot.id);
      }
    }
    const unknown = intakeQuestions(input).filter(slot => slot.required && slot.status === 'unknown' && !slot.id.includes('-seen-'));
    assert.ok((summary.match(/미확인/gu) ?? []).length >= unknown.length, complaint);
  }
});

test('고정 문구와 조사를 스냅숏으로 고정한다', () => {
  const input = intake('어제부터 토했어요. 어제 두 번 토했고 오늘 기침을 세 번 했어요. 밥은 절반 먹었어요.',
    {petId:'demo-bori', categories:['digestive','respiratory']});
  answerAll(input);
  input.answers['vomit-blood'] = '없어요';
  input.answers['vomit-appearance'] = '노란 물 같았어요';
  const count = intakeQuestions(input).find(slot => slot.id.startsWith('vomit-count-'));
  input.answers[count.id] = '1회';
  input.corrections = [count.id];
  assert.equal(validateIntake(input), null);
  assert.equal(summaryOf(draft(input).hpi), [
    '7세 중성화 수컷 말티즈(강아지).',
    '구토는 어제부터 시작됨. 구토 횟수는 어제 1회 (보호자 정정). 구토 내용물은 “노란 물 같았어요”라고 보고함. 구토에 혈액 없음.',
    '기침은 어제부터 시작됨. 기침 횟수는 오늘 3회.',
    '식사량은 “밥은 절반 먹었어요”라고 보고함.',
  ].join('\n'));
  // Optional slots left unanswered stay out of the sentences and remain in 누락·불확실.
  assert.match(draft(input).hpi, /누락·불확실: .*구토 경과는 어떻게 달라졌나요\?/u);
});

test('레오 정정 사례는 Pages 승인 흐름의 초안에 1회 정정으로 남는다', () => {
  const correction = leoCases.find(item => item.id === 'correction');
  const input = answerAll(intake(correction.complaint));
  const count = intakeQuestions(input).find(slot => slot.id.startsWith('vomit-count'));
  input.answers[count.id] = '1회';
  input.corrections = [count.id];
  const {id} = pages('/api/intakes',{method:'POST',body:input});
  pages('/api/login',{method:'POST',body:{role:'vet'}});
  try {
    const {draft:saved} = pages('/api/intakes/'+id);
    assert.equal(saved.format, SUMMARY_FORMAT);
    assert.match(summaryOf(saved.hpi), /구토 횟수는 (?:\S+ )?1회 \(보호자 정정\)/u);
  } finally {
    pages('/api/logout');
  }
});

test('기존 형식 접수는 요약 없이 이전 초안을 유지한다', () => {
  const result = draft(fixture());
  assert.equal(result.format, undefined);
  assert.doesNotMatch(result.hpi, /요약:/u);
});

test('오타는 후보로만 제안하고 숫자·부정어는 바꾸지 않는다', () => {
  assert.deepEqual(typoSuggestions('어재부터 토햇어요. 설싸도 햇어요.'), [
    {from:'어재부터',to:'어제부터'}, {from:'토햇어요',to:'토했어요'}, {from:'설싸도',to:'설사도'}, {from:'햇어요',to:'했어요'},
  ]);
  assert.deepEqual(typoSuggestions('안 토했어요. 두 번 토했고 3회 설사했어요.'), []);
});
