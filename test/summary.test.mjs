import assert from 'node:assert/strict';
import { test } from 'node:test';
import { QUESTION_VERSION, SUMMARY_FORMAT, draft, intakeQuestions, resolveQuestionAnswer, typoSuggestions, validateIntake } from '../lib/engine.mjs';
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

// Counterexamples from the independent review of #26.
function withAnswers(complaint, answers, overrides) {
  const input = intake(complaint, overrides);
  for (const slot of intakeQuestions(input)) {
    if (answers[slot.id] !== undefined) input.answers[slot.id] = answers[slot.id];
    else if (slot.candidate) input.answers[slot.id] = slot.candidate.value;
  }
  return input;
}

test('횟수 외의 내용이 붙은 횟수 답변은 숫자로 줄이지 않고 인용한다', () => {
  for (const answer of ['세 번 토하려다 안 했어요', '두 번 토했는데 지금은 안 해요', '두 번 토하고 쓰러졌어요',
    '세 번 토했는데 마지막엔 피가 나왔어요', '오늘 두 번 토했어요', '두 번 더 토했어요']) {
    const input = withAnswers('어제부터 토했어요. 밥은 절반 먹었어요.', {'vomit-onset':'어제','vomit-count':answer});
    assert.equal(validateIntake(input), null, answer);
    assert.match(summaryOf(draft(input).hpi), new RegExp('구토 횟수는 “' + answer + '”\\.', 'u'), answer);
  }
  for (const [answer, value] of [['세 번이요','3회'],['2번','2회'],['두 번 토했어요','2회'],['0','0회'],['없어요','0회']]) {
    const input = withAnswers('어제부터 토했어요. 밥은 절반 먹었어요.', {'vomit-onset':'어제','vomit-count':answer});
    assert.match(summaryOf(draft(input).hpi), new RegExp('구토 횟수는 ' + value + '\\.', 'u'), answer);
  }
});

test('관찰일을 정정한 횟수에는 보호자 정정을 표시한다', () => {
  const input = withAnswers('어제 두 번 토했어요. 오늘 한 번 토했어요. 사료를 절반만 먹었어요.', {'vomit-onset':'그저께'});
  const seen = intakeQuestions(input).find(slot => slot.id.startsWith('vomit-seen-') && slot.candidate.value === '어제');
  input.answers[seen.id] = '그저께';
  assert.equal(validateIntake(input), null);
  assert.match(summaryOf(draft(input).hpi), /구토 횟수는 그저께 2회 \(보호자 정정\), 오늘 1회\./u);
});

test('평소와 비교하는 질문의 없어요는 인용하고 존재 질문만 없음으로 쓴다', () => {
  const input = withAnswers('어제부터 두 번 토했어요.', {meal:'없어요', activity:'없어요', 'vomit-appearance':'없어요',
    'vomit-blood':'없어요', meds:'없어요'});
  const summary = summaryOf(draft(input).hpi);
  for (const text of ['식사량은 “없어요”라고 보고함.', '활력은 “없어요”라고 보고함.', '구토 내용물은 “없어요”라고 보고함.',
    '구토에 혈액 없음.', '현재 복용약·영양제 없음.']) assert.ok(summary.includes(text), text);
});

test('긴 답변은 요약에서 문진 응답을 가리켜 수정 없이 승인할 수 있다', () => {
  const rep = text => Array(200).fill(text).join(' ').slice(0, 1190);
  const fill = {meal:rep('사료를 평소의 절반만 먹었어요.'), history:rep('2년 전에 췌장염 진단을 받았어요.'),
    followup:rep('지난 진료 이후 사흘 정도 괜찮았어요.'), meds:rep('심장약을 하루 두 번 먹고 있어요.'),
    water:rep('물은 평소보다 많이 마셨어요.'), activity:rep('평소보다 기운이 없어요.'),
    'vomit-course':rep('점점 줄었어요.'), 'vomit-appearance':rep('노란 물이었어요.')};
  const input = intake('어제 저녁부터 두 번 토했어요. 사료를 절반만 먹었어요. ' + '그리고 '.repeat(700), {visitType:'return'});
  for (const slot of intakeQuestions(input)) {
    const value = fill[slot.id];
    if (value && !resolveQuestionAnswer(value, false, false, slot).clarify) input.answers[slot.id] = value;
    else if (slot.candidate) input.answers[slot.id] = slot.candidate.value;
    else if (slot.required) input.answers[slot.id] = '모르겠어요';
  }
  assert.equal(validateIntake(input), null);
  assert.match(summaryOf(draft(input).hpi), /식사량은 문진 응답 참조(?: \(보호자 정정\))?\./u);
  const {id} = pages('/api/intakes',{method:'POST',body:input});
  pages('/api/login',{method:'POST',body:{role:'vet'}});
  try {
    const record = pages('/api/intakes/'+id);
    pages('/api/intakes/'+id+'/review',{method:'POST',body:{version:record.version,status:'approved',
      hpi:record.draft.hpi,soapS:record.draft.soapS,note:'',confirmed:true,riskAcknowledged:true}});
  } finally {
    pages('/api/logout');
  }
});

test('인용 안의 따옴표와 줄바꿈을 정리하고 방금은 부터 없이 쓴다', () => {
  const input = withAnswers('방금 두 번 토했어요.', {'vomit-onset':'방금', meal:'밥은 “절반”\n먹었어요'});
  assert.equal(validateIntake(input), null);
  const summary = summaryOf(draft(input).hpi);
  assert.ok(summary.includes('구토는 방금 시작됨.'), summary);
  assert.ok(summary.includes('식사량은 “밥은 ‘절반’ 먹었어요”라고 보고함.'), summary);
});
