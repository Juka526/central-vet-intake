export const ENGINE_VERSION = 'rules-ko-0.1';
export const CONSENT_VERSION = 'demo-2026-11-23-v1';
export const SAFETY = '이 문진은 진단·처방 또는 응급 판단을 대신하지 않습니다. 위험 징후가 있거나 상태가 걱정되면 문진 완료나 답변을 기다리지 말고 병원에 즉시 연락하세요.';
export const PETS = [
  { id:'demo-bori', name:'보리', species:'강아지', breed:'말티즈', age:'7세', sex:'중성화 수컷', owner:'가상 보호자 A', history:'[가상 병력] 2026-10-14 피부 가려움 상담. 현재 약물·알레르기는 보호자에게 재확인 필요.' },
  { id:'demo-nabi', name:'나비', species:'고양이', breed:'코리안 쇼트헤어', age:'4세', sex:'중성화 수컷', owner:'가상 보호자 B', history:'[가상 병력] 2026-09-02 정기 검진. 현재 상태와의 관련성은 수의사 확인 필요.' },
  { id:'demo-dubu', name:'두부', species:'강아지', breed:'푸들', age:'2세', sex:'중성화 암컷', owner:'가상 보호자 C', history:'[가상 병력] 이전 문진 없음. 인투벳 GE에서 조회한 자료가 아닙니다.' },
  { id:'demo-leo', name:'레오', species:'강아지', breed:'품종 미입력', age:'나이 미입력', sex:'성별 미입력', owner:'가상 보호자 D', history:'등록된 이전 병력이 없습니다.' }
];
export const CATEGORIES = [
  ['digestive','구토·설사'],['respiratory','기침·호흡'],['skin','피부·귀'],['urinary','배뇨·음수'],['mobility','보행·통증'],['neuro','행동·신경'],['eye','눈'],['oral','입·치아'],['general','식욕·활력'],['other','기타 증상']
].map(([id,label])=>({id,label}));
export const RISKS = [
  ['breathing','숨쉬기 힘듦·입을 벌리고 호흡·잇몸이 파래짐',/숨.{0,7}(못|힘|어려)|호흡\s*곤란|입.{0,5}벌.{0,8}호흡|잇몸.{0,4}(파래|파랗)/],
  ['collapse','의식 저하·쓰러짐·현재 지속되거나 반복되는 경련',/의식.{0,5}(없|잃|저하)|쓰러|경련|발작/],
  ['bleeding','멈추지 않는 출혈·큰 외상',/피.{0,5}(안\s*멈|멈추지)|출혈|교통\s*사고|추락|큰\s*외상/],
  ['toxin','독성 물질·사람 약·이물 섭취 의심',/독성|중독|초콜릿|포도|쥐약|사람\s*약|이물|백합/],
  ['urine','힘을 줘도 소변이 안 나옴',/(소변|오줌).{0,12}(안\s*나|못|없)|배뇨\s*불가/],
  ['abdomen','배가 갑자기 부풀고 헛구역질·심한 통증',/헛구역|배.{0,8}(부풀|빵빵)|극심한\s*통증/],
  ['heat','고온 노출 후 심한 헐떡임·갑작스러운 쇠약',/열사병|고온|더위.{0,10}(쓰러|쇠약)|차\s*안.{0,10}(갇|방치)/],
  ['birth','출산 중 심한 어려움·새끼가 나오지 않음',/난산|출산.{0,10}(어려|안\s*나|못)/]
].map(([id,label,pattern])=>({id,label,pattern}));
const q = (id,label,help='모르면 “모름”으로 답해 주세요.')=>({id,label,help});
const COMMON = [q('onset','언제부터 시작됐나요?','처음 관찰한 날짜·시간을 알려 주세요.'),q('course','얼마나 자주 나타나고, 어떻게 달라졌나요?','횟수와 지속 시간, 좋아짐·나빠짐을 알려 주세요.'),q('daily','식사·물·활력·배변은 평소와 다른가요?'),q('meds','현재 먹는 약·영양제와 마지막 투약은?','없음 / 이름·양·횟수 / 모름 중 아는 만큼 적어 주세요.'),q('history','기존 질환·수술·알레르기가 있나요?')];
const BRANCH = {
  digestive:[q('vomit','구토·설사의 횟수와 내용물·혈액 여부는?'),q('exposure','사료 변경이나 평소와 다른 것을 먹었나요?')],
  respiratory:[q('breath','쉬고 있을 때도 숨이 힘들거나 기침하나요?'),q('trigger','운동·식사·수면 등 언제 두드러지나요?')],
  skin:[q('skin_location','어느 부위를 긁거나 핥고, 피부·귀에 어떤 변화가 있나요?'),q('skin_change','새 음식·목욕·환경·외부기생충 예방의 변화가 있나요?')],
  urinary:[q('urine_detail','소변 횟수·양·색과 힘주기·통증의 변화는?'),q('water','물을 마시는 양이 달라졌나요?')],
  mobility:[q('limb','어느 부위가 불편하며 걷거나 일어설 수 있나요?'),q('injury','넘어짐·충돌·운동 이후 시작됐나요?')],
  neuro:[q('episode','행동 변화나 떨림이 언제, 얼마나 지속됐나요?'),q('awareness','발생 중 반응과 이후 회복은 어땠나요?')],
  eye:[q('eye_detail','어느 눈이며 충혈·눈물·찡그림·시력 변화가 있나요?'),q('eye_injury','외상이나 이물 접촉, 사용 중인 안약이 있나요?')],
  oral:[q('oral_detail','먹기·씹기·삼키기와 침·출혈에 변화가 있나요?'),q('oral_onset','입의 어느 부위가 불편해 보이나요?')],
  general:[q('general_detail','체중·수면·식욕·활력에 어떤 변화가 있나요?'),q('environment','최근 여행·접촉 동물·생활환경 변화가 있나요?')],
  other:[q('other_detail','어느 부위에 어떤 변화가 있나요?'),q('other_trigger','언제 심해지고, 함께 나타나는 변화는 무엇인가요?')]
};
export function questions(category, complaint='', visitType='first', answers={}) {
  const base = BRANCH[category] || BRANCH.other;
  const extras = [];
  const context=[complaint,...Object.values(answers)].join('\n');
  const patterns = {digestive:/구토|설사|토했|토해/,respiratory:/기침|호흡|숨/,urinary:/소변|오줌|배뇨/,skin:/가려|피부|긁|귀/,mobility:/절뚝|다리|걷/};
  for(const [key,pattern] of Object.entries(patterns)) if(key!==category && pattern.test(context)) extras.push(BRANCH[key][0]);
  const selected = [...COMMON,...base,...extras.slice(0,2)];
  if(visitType==='return') selected.push(q('followup','지난 진료 이후 변화와 처방 이행·불편했던 점은?','가상 이전 기록과 다른 부분도 알려 주세요.'));
  return selected.slice(0,10);
}
// Keep these rules tied to explicit wording. Do not resolve relative dates,
// add counts across time periods, or derive a count from "구토하지 않았어요".
const calendarDay = /^(?:(?<![0-9])\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])(?![0-9-])|그저께|엊그제|그제|어제|오늘|지난\s*주|이번\s*주|(?:\d{4}년\s*)?\d{1,2}월\s*\d{1,2}일)/u;
const dayPart = /^(?:새벽|아침|오전|점심|오후|저녁|밤)/u;
const weekday = '[월화수목금토일]요일';
const dayPattern = calendarDay.source.slice(1);
const observationDay = new RegExp('^(?:'+dayPattern+'|'+weekday+')','u');
const observationDayWithLastNight = '어젯밤|' + observationDay.source.slice(1);
const numericObservationDay = /(?<![0-9])(?:1[0-2]|0?[1-9])\/(?:3[01]|[12][0-9]|0?[1-9])(?![0-9/])/u.source;
const nextObservationDay = /(?:그\s*)?다음\s*날(?=에도|에는|에서|에|은|는|도|[^가-힣]|$)/u.source;
const currentObservationDay = [observationDayWithLastNight,numericObservationDay,nextObservationDay].join('|');
const explicitWeekWithWeekday = '(?:지난|이번)\\s*주\\s*' + weekday;
const weekWithWeekday = '(?:지난|이번)\\s*(?:주\\s*)?' + weekday;
const previousQualifiedDay = weekWithWeekday + '|' + currentObservationDay;
const calendarDateWithWeekday = /(?:\d{4}년\s*)?\d{1,2}월\s*\d{1,2}일\s+/u.source + weekday;
const qualifiedObservationDay = calendarDateWithWeekday + '|' + previousQualifiedDay;
const previousObservationCalendar = new RegExp('^(?:'+currentObservationDay+')','u');
const currentObservationCalendar = new RegExp('^(?:'+qualifiedObservationDay+')','u');
const partPattern = dayPart.source.slice(1);
const observationPart = '(?:' + partPattern + '|자정|정오)';
const numericHour = /\d{1,2}\s*시/u.source;
const koreanHour = /(?<![가-힣])(?:열\s*(?:한|두)?|한|두|세|네|다섯|여섯|일곱|여덟|아홉)\s*시(?!간)/u.source;
const clockMinutes = /\s*\d{1,2}\s*분/u.source;
const numericClock = numericHour + '(?:' + clockMinutes + ')?';
const clock = '(?:' + numericClock + '|' + koreanHour + '(?:' + clockMinutes + ')?)';
const clockTime = '\\s*' + clock;
const relativeTime = /(?:\d+|한|두|세|네|며칠)\s*(?:시간|일|주|달)\s*전|(?:하루|이틀|사흘|나흘|닷새|엿새|이레|여드레|아흐레|열흘)\s*전|방금/u.source;
function dateExpression(topic = '', bareClock = '', day = dayPattern, part = partPattern) {
  return new RegExp(
    `(?<value>(?:${day}|지난달)(?:${topic}\\s*${part})?(?:${clockTime})?|${part}(?:${clockTime})?|${relativeTime}${bareClock})`, 'u'
  );
}
const onsetDate = dateExpression();
const countWord = '[0-9]+|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열';
const onsetTime = new RegExp(`${onsetDate.source}\\s*부터`, 'gu');
const firstVomit = new RegExp(`${onsetDate.source}(?:은|는)?\\s*처음(?:으로)?\\s*(?:구)?토(?:했|해)[가-힣]*`, 'gu');
const countUnit = '(?:번|회|차례)';
const count = `(?<value>${countWord})\\s*${countUnit}(?=$|[\\s을를은는이가와과,.!?。]|였|입니다|이에요|이요|예요)`;
const vomitCount = [
  new RegExp(`(?<![가-힣0-9.,+-])${count}\\s*(?:더\\s*)?(?:구)?토(?:했(?:어요|습니다|고|는데)?|하(?:고|는)?|해(?:요|서)?|함|한(?=\\s+(?:뒤|후|다음))|(?=[\\s,.!?。]|$))`, 'gu'),
  new RegExp(`(?:구토(?:를|는|가|도|했어요|했습니다|했는데)?|(?<![가-힣])토(?:했어요|했습니다|했는데|를|는|도)?(?=\\s))\\s*(?:총\\s*)?${count}(?:\\s*했(?:어요|습니다|고|는데))?`, 'gu')
];
const mealChange = /(?:(?:식사량|먹는\s*양|식욕)(?:이|가|은|는)?\s*(?:평소보다\s*)?(?:줄었|늘었|감소했|증가했|없|평소와\s*같|그대로)[가-힣]*|(?:밥|사료|식사)(?:을|를|은|는|도|이|가)?\s+(?:(?:평소의\s*)?(?:절반|반|[0-9]+\s*%)(?:을|를)?\s*(?:만\s*)?먹[가-힣]*|(?:(?:전혀|거의|아예|하나도)\s+)?(?:안\s+먹|못\s+먹|먹지\s*(?:않|못))[가-힣]*|(?:평소보다\s*(?:덜|더|적게|많이)|평소(?:처럼|대로))\s*먹[가-힣]*|평소와\s*같[가-힣]*|거르[가-힣]*|걸렀[가-힣]*))/gu;
const koreanCounts = ['한','두','세','네','다섯','여섯','일곱','여덟','아홉','열'];
const countNumber = word => koreanCounts.includes(word) ? koreanCounts.indexOf(word) + 1 : Number(word);

// Match the whole assertion separately so the evidence patterns keep their original spans.
const ending = '(?:어요|아요|여요|해요|요|습니다|ㅂ니다|니다|다|고요?|는데|지만|으며)';
const predicateEnding = `(?:았|었|였|했)?${ending}`;
const datePrefix = date => `(?:${date.source.replace('(?<value>', '(?:')}(?:부터|에)?(?:은|는)?\\s+)?`;
const timePrefix = datePrefix(onsetDate);
const countAmount = `(?:${countWord})\\s*${countUnit}`;
const vomitPredicate = `(?:구)?토(?:했${ending}?|해(?:요)?|하고|함)`;
const countAssertion = new RegExp(
  `^${timePrefix}(?:${countAmount}\\s*(?:구토|${vomitPredicate})|(?:구토(?:를|는|가|도|했어요|했습니다|했는데)?|(?<![가-힣])토(?:했어요|했습니다|했는데|를|는|도)?(?=\\s))\\s*(?:총\\s*)?${countAmount}(?:(?:을|를)?\\s*했${ending}?|였${ending}|입니다)?)$`, 'u'
);
const mealAssertion = new RegExp(
  `^${timePrefix}${mealChange.source.replaceAll('[가-힣]*', predicateEnding)}$`, 'u'
);
const firstVomitAssertion = new RegExp(
  `^${onsetDate.source}(?:은|는)?\\s*처음(?:으로)?\\s*${vomitPredicate}$`, 'u'
);
const explicitStartTail = `(?:에\\s*|\\s+)(?:증상(?:이|은)?\\s*)?시작(?:됐|되었|했)${ending}`;
const explicitOnset = new RegExp(`^${onsetDate.source}${explicitStartTail}$`, 'u');
const symptomStartTail = new RegExp(`^${explicitStartTail}[.!。]?$`, 'u');
const namedSymptomStart = `(?:(?:구토|설사|기침|경련|발작|떨림)(?:을|를|이|가|은|는)?|토하기(?:를)?)\\s*시작(?:됐|되었|했)${ending}[.!。]?$`;
const namedSymptomStartTail = new RegExp(`^(?:에\\s*|\\s+)${namedSymptomStart}`, 'u');
const timedSymptomStartTail = new RegExp(`^부터\\s*${namedSymptomStart}`, 'u');
const symptomAssertion = new RegExp(
  `^(?:${vomitPredicate}|상태가\\s*달라(?:요|졌${ending})|메스꺼워(?:요|\\s*보(?:여요|이고|입니다))|(?:증상(?:이|은)?\\s*(?:시작됐|생겼)|구토(?:를)?\\s*시작(?:했|됐|되었)|설사(?:를\\s*)?했|기침(?:을\\s*)?했|숨(?:쉬기\\s*)?\\s*힘들|절뚝거렸|경련(?:을\\s*)?했|가려웠|식욕(?:이\\s*)?줄었|기운이\\s*없)${ending})$`, 'u'
);
const detachedQualifier = /^(?:(?:그건|그게|그\s*말은)\s+)?(?:아직\s+)?(?:(?:정확히(?:는)?|잘)\s+)*(?:모르|몰라|모름|미확인|확실(?:하지|치|한\s*건\s*아니)|불확실|정확하지|기억(?:이|은|는)?\s*(?:안|나지\s*않)|확인\s*중|착오|잘못)/u;
const standaloneGuess = /^(?:아마(?:요|\s+(?:그랬을|그럴)\s*거\s*(?:예요|같아요))?|(?:그렇게\s*)?(?:짐작|추측|추정)(?:해요|합니다|했어요))[.!?。！？,，;]?$/u;
const correction = /^(?:아니|정정(?:하면|하자면))(?:[,，]?\s+|[,，]$)/u;
const detachedModifier = /^(?:아마|어쩌면|대충|대략|얼추|약)\s*[,，]$/u;
// Keep the connective in the first clause so its evidence stays verbatim.
const independentClause = /(?<=[가-힣](?:지만|는데|으며)|(?:았|었|했|이|하|없|있|먹|않|마시|마셨)고)\s+(?=(?:식사량|먹는\s*양|식욕|밥|사료|식사|물|음수량|구토|설사|기침)[이가은는을를도]?\s|(?:오늘|어제|그저께|그제|엊그제)\s*(?:부터|\s))/u;
const scopedQualifier = /^(?<topic>시작\s*시점|시점|구토\s*횟수|횟수|식사\s*(?:량|변화)|먹는\s*양|식욕(?:\s*변화)?)(?:은|는|이|가)\s+(?<qualifier>.+)$/u;
const estimateQualifier = /^(?:(?:(?:제|저의|내)\s+)?(?:짐작|추측|추정|추정치|추정값|(?:짐작|추측|추정)한\s*것)\s*(?:예요|이에요|입니다|이다|였어요|였습니다)|(?:짐작|추측|추정)한\s*거\s*(?:예요|였어요|였습니다))[.!?。！？,，;]?$/u;

function assertedUtterance(part, preceding, following) {
  if (/[?？]$/u.test(part) || detachedModifier.test(preceding)) return '';
  const refersBack = /^(?:그건|그게|그\s*말은)\s/u.test(following);
  if (standaloneGuess.test(following) || estimateQualifier.test(following) || correction.test(following) || ((/[,，]$/u.test(part) || refersBack) && detachedQualifier.test(following))) return '';
  return part.replace(correction, '').replace(/^실제로\s+/u, '').replace(/[.!。！,，;]+$/u, '').trimEnd();
}

export function extractCandidates(complaint = '') {
  return extractFields(complaint);
}
function extractFields(complaint,countPatterns = null) {
  const matches = { onset: [], vomitCount: [], mealChange: [] };
  const parts = complaint.trim()
    .split(/(?<=[.!?。！？,，;])(?![0-9])|\n/u)
    .flatMap(part => part.trim().split(independentClause));
  for (const [index, part] of parts.entries()) {
    const scope = scopedQualifier.exec(part)?.groups;
    if (scope && (detachedQualifier.test(scope.qualifier) ||
      standaloneGuess.test(scope.qualifier) || estimateQualifier.test(scope.qualifier))) {
      const field = scope.topic.endsWith('시점') ? 'onset'
        : scope.topic.endsWith('횟수') ? 'vomitCount' : 'mealChange';
      matches[field].length = 0;
      continue;
    }
    const clause = assertedUtterance(part, parts[index - 1] ?? '', parts[index + 1] ?? '');
    if (!clause) continue;

    for (const match of clause.matchAll(onsetTime)) {
      if (match.index !== 0) continue;
      const following = clause.slice(match[0].length).trimStart();
      if (symptomAssertion.test(following) || countAssertion.test(following) || mealAssertion.test(following)) {
        matches.onset.push({ value: match.groups.value, evidence: match[0] });
      }
    }
    const explicitStart = explicitOnset.exec(clause);
    if (explicitStart) matches.onset.push({ value: explicitStart.groups.value, evidence: explicitStart[0] });
    if (firstVomitAssertion.test(clause)) {
      for (const match of clause.matchAll(firstVomit)) {
        matches.onset.push({ value: match.groups.value, evidence: match[0] });
      }
    }

    if (countPatterns ? !ambiguousSymptomCount(clause) : countAssertion.test(clause)) {
      for (const pattern of countPatterns ?? vomitCount) {
        for (const match of clause.matchAll(pattern)) {
          const word = match.groups.value;
          const value = countNumber(word);
          if (Number.isSafeInteger(value)) matches.vomitCount.push({ value, evidence: match[0] });
        }
      }
    }

    if (mealAssertion.test(clause)) {
      for (const match of clause.matchAll(mealChange)) {
        matches.mealChange.push({ value: match[0], evidence: match[0] });
      }
    }
  }

  return Object.fromEntries(Object.entries(matches).map(([field, candidates]) => [
    field,
    candidates.length === 1 ? candidates[0] : { value: null, evidence: null }
  ]));
}

const onsetAlternativePrefix = new RegExp(
  `${onsetDate.source}\\s*(?:부터\\s*)?(?:이나|나|또는|혹은|아니면|부터|에서|[/~～–-])\\s*$`, 'u'
);
const negatedVomit = /구토\s*(?:하지\s*않|안|없|말고)|토하지\s*않|안\s*토/u;
const alternativeCount = new RegExp(`(?:${countWord})(?:\\s*${countUnit})?\\s*(?:또는|혹은|아니면|내지|이나|나|[/~～–-])\\s*(?:${countWord})\\s*${countUnit}`, 'u');
const countCorrection = new RegExp(
  `(?<![가-힣0-9.,+-])(?<rejected>${countWord})\\s*${countUnit}\\s*(?:이|가)?\\s*아니라\\s*(?<replacement>${countWord})\\s*${countUnit}(?:\\s*(?:(?:이었|였|했)(?:어요|습니다|다)|입니다|예요|이에요))?[.!。]?$`, 'u'
);
const boundedCount = new RegExp(
  `(?:최소(?:한)?|최대|적어도|많아야)\\s*(?:${countWord})\\s*${countUnit}`, 'u'
);
const uncertain = /모르|몰라|모름|미확인|아마|어쩌면|추정|추측|기억.{0,8}(?:안|않)|(?:것|거)\s*같|것으로\s*보[여이였]|듯|쯤|정도|가량|확실하지|(?:을|ㄹ)\s*수\s*(?:도|있)|(?:다고|라고)\s*생각|는지\s*확인\s*중|모양(?:이|인)|(?:^|\s)약\s*[0-9]|[?？]/u;
const uncertaintyAfterComma = /^(?:(?:정확히(?:는)?|잘)\s*)*(?:모르|몰라|모름|미확인|확실하지|기억(?:이|은|는)?\s*(?:안|나지\s*않)|확인\s*중)/u;

const compactCountRange = /(?:한두|두세|두서너|서너|네다섯|대여섯|몇)\s*(?:번|회|차례)/u;
const standaloneCountAnswer = /^(?:\d+|없(?:어요|습니다|음)|아니요)[.!]?$/u;
const countMentions = new RegExp(`(?<![가-힣0-9.,+-])${count}`, 'gu');

function ambiguousSymptomCount(clause) {
  return negatedVomit.test(clause) || alternativeCount.test(clause) || boundedCount.test(clause) ||
    /(?:번|회|차례)\s*(?:안\s*했|(?:이|가)?\s*아니|미만|이상|이하|초과)/u.test(clause) || compactCountRange.test(clause);
}

export const QUESTION_VERSION = 1;
const countedVomitNoun = new RegExp('(?<![가-힣])토(?=\\s+(?:(?:한두|두세|몇)|(?:'+countWord+'))\\s*' + countUnit + ')','u');
const coordinatedVomit = /(?<![가-힣])토(?=(?:와|랑|이랑)\s+(?:설사|기침|경련|발작|떨림))/u;
const recurringVomit = /(?<![가-힣])토할\s*때마다/u;
const symptomTypes = [
  ['vomit','구토','digestive',/구토|토했|토해|토하|토한|(?<![가-힣])토(?:를|는|도)\s*(?:(?:\d+|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*(?:번|회|차례)\s*)?(?:했|해|하|한)/u],
  ['diarrhea','설사','digestive',/설사/u],
  ['digestive','메스꺼움','digestive',/메스꺼|메스껍/u],
  ['cough','기침','respiratory',/기침/u],
  ['breath','호흡 변화','respiratory',/호흡|숨쉬|숨이/u],
  ['urine','배뇨 변화','urinary',/소변|오줌|배뇨/u],
  ['limb','보행 변화','mobility',/절뚝|다리|걷기/u],
  ['skin','피부·귀 증상','skin',/가려(?!고)|피부|긁|(?<![가-힣])귀(?:를|가|에|에서|는|쪽)?\s*(?:(?:계속|자꾸|많이|심하게)\s*)?(?:털|흔들|긁|아파|붉|빨갛|냄새|분비물)|귓바퀴|귓속/u],
  ['neuro','행동·신경 증상','neuro',/경련|발작|떨림/u],
  ['eye','눈 증상','eye',/충혈|눈물/u],
  ['oral','입·치아 증상','oral',/치아|잇몸|씹기/u],
];
export const SELECTABLE_SYMPTOMS = symptomTypes.filter(([id, , category]) =>
  (category === 'digestive' && id !== 'digestive') || category === 'respiratory').map(([id,label,category]) => ({id,label,category}));

export function suggestedCategory(complaint) {
  return symptomTypes.find(symptom => mentionsSymptom(symptom,complaint))?.[2] ?? 'general';
}
function mentionsSymptom([id,,,pattern], clause, legacyEpisodeContext = false) {
  return pattern.test(clause) || id === 'vomit' && !legacyEpisodeContext && recurringVomit.test(clause);
}
const counted = new Set(['vomit','diarrhea','cough','neuro']);
const commonSlots = [
  ['exposure','최근 사료를 바꿨나요?', /(?<!\S)사료(?:를|는)?\s*(?:최근\s*)?(?:바꿨(?:어요|습니다)|안\s*바꿨(?:어요|습니다)|바꾸지\s*않았(?:어요|습니다)|변경(?:은|이)?\s*없(?:어요|습니다))[.!。]?$/u],
  ['meal','밥은 평소와 비교해 얼마나 먹었나요?'],
  ['water','물은 평소와 비교해 얼마나 마셨나요?', /(?:물|음수량)(?:을|은|이|는)?\s*(?:평소보다\s*(?:덜|더|적게|많이)\s*마[가-힣]*|평소와\s*(?:같|비슷)[가-힣]*|(?:(?:거의|전혀|아예|하나도)\s+)?(?:안|못)\s*마(?:셨어요|셨습니다|셨다|셨고|셔요|십니다)(?=$|[.!。！,，;\s])|(?:\d+(?:[.,]\d+)?\s*(?:ml|mL|cc|밀리리터|컵|그릇)|(?:한|두|세|네|반)\s*(?:컵|그릇))(?:만)?\s*마(?:셨어요|셨습니다|셨다|셨고|시고|셔요)(?=$|[.!。！,，;\s]))/u],
  ['activity','활력은 평소와 비교해 어땠나요?', /(?:평소보다\s*)?(?:기운|활력)이\s*(?:조금\s*)?(?:없|줄)[가-힣]*|(?:기운|활력)(?:은|이)\s*평소와\s*(?:같|비슷)[가-힣]*/u],
  ['stool','배변 상태는 평소와 비교해 어땠나요?', /배변(?:은|이)?\s*평소와\s*(?:같|비슷)[가-힣]*/u],
  ['meds','현재 먹는 약이나 영양제가 있나요?', /(?:현재\s*)?(?:먹는|복용\s*중인)\s*(?:약|영양제)[^.!?,\n]{0,25}없[가-힣]*/u],
  ['history','이전에 진단받은 질환이 있나요?', /(?:기존\s*질환|병력)(?:은|이|는)?\s*없[가-힣]*/u],
  ['followup','지난 진료 이후 상태는 어떻게 달라졌나요?', /지난\s*진료\s*(?:뒤|이후)\s*[^.!?,\n]{0,25}괜찮았[가-힣]*/u],
];
const detailSlots = {
  urine: [['amount','소변 양은 평소와 비교해 어땠나요?', /(?:소변|오줌)\s*양(?:이|은)?\s*(?:줄었|늘었|같았)[가-힣]*/u], ['frequency','소변을 얼마나 자주 봤나요?']],
  limb: [['location','어느 부위가 불편해 보이나요?'], ['walking','걸을 수 있나요?', /(?:걸을\s*때\s*)?절뚝[가-힣]*/u]],
  skin: [['location','어느 부위가 가렵거나 불편해 보이나요?']],
  eye: [['location','어느 눈이 불편해 보이나요?']],
  oral: [['location','입의 어느 부위가 불편해 보이나요?']],
};
const unknownAnswer = /모르|몰라|모름|미확인|기억.{0,8}(?:안|않)/u;
const currentNegative = {
  vomit: /구토(?:는|를|도)?\s*(?:안|없|하지\s*않)|(?<![가-힣])토(?:를|는|도)\s*(?:안|없|하지\s*않)|안\s*토|토하지\s*않/u,
  diarrhea: /설사(?:는|를)?\s*(?:안\s*했|없|하지\s*않)/u,
  cough: /기침(?:은|을)?\s*(?:안\s*했|없|하지\s*않)/u,
  breath: /(?:호흡\s*곤란|숨쉬기\s*힘들어하는\s*모습)(?:은|이|는)?\s*없/u,
};
const currentVomitContrast = /(?<=토했지만|토했는데|토했으며|토했고|토한\s(?:뒤|후|다음)(?:에)?)\s+(?=(?:지금은|(?:그\s*)?(?:뒤|후)로?는)\s*(?:안\s*토|(?:구)?토(?:는|를)?\s*(?:안|없|하지\s*않)))/u;
// A day topic can qualify the time of day without becoming part of its slot ID.
const bareClock = '(?<![0-9.,])' + clock + '(?![0-9]|간)';
const previousObservationDate = dateExpression('(?:은|는)?', '|' + bareClock);
const preVisitTime = '내원\\s*직전';
const previousCompoundObservationDate = dateExpression('(?:은|는)?', '|' + bareClock, observationDay.source.slice(1));
const observationDayParticle = '(?:은|는|도|에도|에는|엔|에)';
const previousNamedTimeDate = dateExpression(observationDayParticle + '?', '|' + bareClock + '|' + preVisitTime, observationDay.source.slice(1));
const recentObservation = /조금\s*전(?=에(?:\s|$)|[^가-힣]|$)/u.source;
const laterObservation = /(?:조금\s*)?(?:있다가|이따가)|(?:잠시|얼마)\s*(?:뒤|후)/u.source;
const elapsedObservation = /(?<![가-힣0-9.,])(?:(?:\d+|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열|몇)\s*(?:분|시간|일|주|달)|하루|이틀|사흘|나흘|닷새|엿새|이레|여드레|아흐레|열흘)\s*(?:뒤|후)(?=에도|에는|엔|에|은|는|도|[^가-힣]|$)/u.source;
const minutesAgo = /(?<![가-힣0-9.,])(?:\d+|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열|몇)\s*분\s*전(?=부터|에도|에는|엔|에|은|는|도|[^가-힣]|$)/u.source;
const onWayToVisit = /병원에\s*오는\s*길(?=에(?:\s|$)|[^가-힣]|$)/u.source;
const previousObservationTail = '|' + bareClock + '|' + preVisitTime;
const previousObservationDateWithNamedTimes = dateExpression(observationDayParticle + '?',
  previousObservationTail, observationDay.source.slice(1), observationPart);
const observationPartWithMealAnchor = '(?:' + /(?:아침|점심|저녁)을?\s*먹고/u.source + '|' + observationPart + ')';
const previousMealAnchorDate = dateExpression(observationDayParticle + '?',
  previousObservationTail + '|' + recentObservation, observationDay.source.slice(1), observationPartWithMealAnchor);
const mealRelativeTime = /(?:식\s*[전후]|(?:밥|식사|아침|점심|저녁)(?:을)?\s*(?:먹기\s*전|먹(?:고\s*나서|은\s*(?:뒤|후))))(?=에도|에는|엔|에|은|는|도|[^가-힣]|$)/u.source;
const observationPartWithMealRelativeTime = '(?:' + mealRelativeTime + '|' + observationPartWithMealAnchor + ')';
const daytimeObservation = /낮(?=이랑|랑|하고|에도|에는|엔|에|은|는|도|과|및|그리고|[^가-힣]|$)/u.source;
const currentObservationPart = '(?:' + daytimeObservation + '|' + observationPartWithMealRelativeTime + ')';
const relativeFollowup = /그\s*(?:뒤|후)(?=(?:에)?[.!。]?$|에?(?:도|는)?\s+(?:(?:또|다시)\s+)?(?:토|구토|설사|기침|경련|발작|떨림))/u.source;
const intervalObservation = /그\s*사이(?=(?:에)?[.!。]?$|(?:에(?:도|는)?|엔|도)?\s+)/u.source;
const intervalPeriod = new RegExp('^'+intervalObservation,'u');
const episodeTail = previousObservationTail + '|' + recentObservation + '|' + onWayToVisit + '|' + laterObservation;
const previousEpisodeDate = dateExpression(observationDayParticle + '?', episodeTail,
  currentObservationDay, observationPartWithMealAnchor);
const previousMealRelativeDate = dateExpression(observationDayParticle + '?', episodeTail,
  currentObservationDay, observationPartWithMealRelativeTime);
const previousTimeListDate = dateExpression(observationDayParticle + '?', episodeTail,
  currentObservationDay, currentObservationPart);
const previousElapsedDate = dateExpression(observationDayParticle + '?', '|' + elapsedObservation + episodeTail,
  currentObservationDay, currentObservationPart);
const previousQualifiedObservationDate = dateExpression(observationDayParticle + '?', '|' + minutesAgo + '|' + elapsedObservation + episodeTail,
  currentObservationDay, currentObservationPart);
const halfHour = /\s*반(?=에도|에는|엔|에|은|는|도|[^가-힣]|$)/u.source;
const observationClock = '(?:(?:' + numericHour + '|' + koreanHour + ')(?:' + clockMinutes + '|' + halfHour + ')?)';
const justNow = /방금(?=도|은|에는|에|[^가-힣]|$)/u.source;
const previousActivityAnchor = /(?:일어나자마자|산책하다가)(?=\s|[,.!?。]|$)/u.source;
const previousQualifiedObservationPart = '(?:' + previousActivityAnchor + '|' + currentObservationPart + ')';
const wakeUp = /자고\s*일어나서(?=도|는|[^가-힣]|$)/u.source;
const qualifiedObservationPart = '(?:' + wakeUp + '|' + justNow + '|' + previousQualifiedObservationPart + ')';
const observationDateTail = '|' + minutesAgo + '|' + elapsedObservation + episodeTail + '|' + relativeFollowup + '|' + intervalObservation;
const previousActivityDate = dateExpression(observationDayParticle + '?', observationDateTail,
  qualifiedObservationDay, previousQualifiedObservationPart);
const withObservationClock = date => date.source.replaceAll(clock,observationClock);
const observationDate = new RegExp(withObservationClock(dateExpression(observationDayParticle + '?',
  observationDateTail, qualifiedObservationDay, qualifiedObservationPart)), 'u');
const mentionedDates = new RegExp(observationDate.source,'gu');
const startsWithClock = new RegExp('^' + bareClock, 'u');
const endsWithClock = new RegExp('\\s*' + observationClock + '$', 'u');
const startsWithObservationPart = new RegExp('^' + currentObservationPart, 'u');
const mealRelativeTimePattern = new RegExp(mealRelativeTime, 'u');
const isTimeOfDay = time => startsWithObservationPart.test(time) || startsWithClock.test(time);
const dayTopic = new RegExp(`^(${weekWithWeekday}|${observationDay.source.slice(1)})${observationDayParticle}\\s*(?=${qualifiedObservationPart})`, 'u');
const joinedTimes = /^\s*(?:에\s*)?(?:와|과|이랑|랑|하고|및|그리고|[,，]\s*(?:그리고)?)\s*$/u;
const middleDotTimeJoin = /^\s*[·ㆍ・]\s*$/u;
const additiveTime = /^(?:에)?도(?:\s+그리고)?$/u;

function joinCommaSeparatedTimes(clauses, datePattern) {
  const joined = [];
  for (let index = clauses.length - 1; index >= 0; index--) {
    const raw = clauses[index];
    const clause = raw.trimStart();
    const date = clause.match(datePattern);
    const next = joined.at(-1)?.trimStart().replace(/^그리고\s+/u,'');
    if (date?.index === 0 && /^(?:에)?\s*[,，]$/u.test(clause.slice(date[0].length)) &&
      next?.match(datePattern)?.index === 0) {
      joined[joined.length - 1] = raw + joined.at(-1);
    } else {
      joined.push(raw);
    }
  }
  return joined.reverse();
}
const datedCountJoin = /\s*(?:이랑|랑|와|과|하고|및|그리고)$/u;
const countAtEachTime = new RegExp(
  '각각\\s*(?<value>' + countWord + ')\\s*' + countUnit + '(?:\\s*씩)?(?![가-힣])|' +
  '(?<perTime>' + countWord + ')\\s*' + countUnit + '\\s*씩', 'u'
);
const observationNoun = '(?:구토|설사|기침|경련|발작|떨림)';
const observationJoin = '(?:와|과|이랑|랑|도|\\s+및|\\s+그리고)\\s*';
const nominalObservation = new RegExp(
  '^(?:은|는|도|에(?:도|는)?|엔)?\\s*(?:(?:' + countAtEachTime.source + ')\\s*)?' +
  observationNoun + '(?:이|가|은|는|도)?\\s*있었[가-힣]*[.!。]?$', 'u'
);
const firstObservation = new RegExp(
  observationNoun + '(?:이|가|은|는)?\\s*처음(?:이었|였)(?:고|어요|습니다|다)?[.!。]?$', 'u'
);
const datedCountLead = new RegExp('^(?:은|는|에(?:도|는)?|엔|도)?\\s*' + countAmount, 'u');
const countTopic = new RegExp('^\\s*' + observationNoun + '(?:은|는|이|가)\\s+$', 'u');
const observationLink = /(?<=[가-힣](?:지만|한\s(?:뒤|후|다음)(?:에)?))\s+/u;
const sharedObservation = new RegExp(
  '^(?:은|는|도|에(?:도|는)?|엔)?\\s*' + observationNoun + '(?:(?:와|과|이랑|랑|\\s+및|\\s+그리고)\\s*' +
  observationNoun + ')+(?:\\s+모두)?(?:(?:이|가|도|은|는)?\\s*있었|(?:을|를|도)?\\s*했)[가-힣]*[.!。]?$', 'u'
);
const coordinatedObservation = new RegExp(
  '^(?:은|는|도|에(?:도|는)?|엔)?\\s*' + observationNoun +
  '(?:' + observationJoin + observationNoun + ')+' +
  '(?:을|를|도|이|가)?\\s*(?:(?<each>각각)\\s*)?(?:(?<amount>' + countWord + ')\\s*' +
  countUnit + '(?:씩)?\\s*)?(?:했|있었)[가-힣]*[.!。]?$', 'u'
);
const datedEachCount = new RegExp(
  '^(?:은|는|도|에(?:도|는)?|엔)?\\s*각각\\s*(?<amount>' + countWord + ')\\s*' +
  countUnit + '(?:씩)?\\s*(?:했(?:고|어요|습니다|다)|있었(?:고|어요|습니다|다))[.!。]?$', 'u'
);
const ordinalObservation = new RegExp(
  '^(?:은|는|에(?:는)?|엔)?\\s*(?<ordinal>첫(?:\\s*번째)?|(?:두|세|네|[1-9][0-9]*)\\s*번째)\\s*' +
  observationNoun + '(?:는|은|이|가)\\s*', 'u'
);
const observationTimeEnding = /^(?:이었어요|였어요|이에요|예요|이었습니다|였습니다|입니다)?[,.，!。]?$/u;

const leadingCount = new RegExp(
  '^(?:은|는|도|에(?:도|는)?|엔)?\\s*' + countAmount + '\\s*' + observationNoun, 'u'
);
const parallelCountSeparator = new RegExp(
  '(?:\\s+(?:및|그리고)|과|와|이랑|랑)\\s+(?=(?:' + countAmount + '\\s*)?' + observationNoun + ')', 'u'
);
const namedCountPrefix = new RegExp(
  '^(?:은|는|도|에(?:도|는)?|엔)?\\s*' + observationNoun + '(?:를|을|은|는|도|이|가)?\\s*' + countAmount, 'u'
);
const adjacentNamedCounts = new RegExp(parallelCountSeparator.source +
  '|(?<=' + countAmount + ')\\s+(?=' + namedCountPrefix.source.slice(1) + ')', 'u');

// Date lists may use the noun conjunction "하고", which also ends verb clauses.
function keepTimeJoins(separator, date) {
  const timeJoin = '(?<!' + date.source.replace('?<value>','?:') + '하고)';
  return new RegExp(separator.source.replace('(?<!그리고)', '(?<!그리고)' + timeJoin), separator.flags);
}

const datedSequence = (date, allowContinuation) => new RegExp(
  '(?:(?<=한\\s(?:뒤|후|다음)(?:에)?)|(?<=[가-힣](?:고|며|면서|는데|지만|다가)))(?<!그리고)\\s+(?=' +
  (allowContinuation ? '(?:그\\s*(?:뒤|후|다음)(?:에)?\\s+)?' : '') + date.source.replace('?<value>','?:') + ')', 'u'
);
const datedCountHeading = new RegExp(
  '(?<=횟수(?:는|가|:))\\s+(?=' + onsetDate.source.replace('?<value>','?:') + ')', 'u'
);
const datedSymptomConjunction = new RegExp(
  '(?<=번|회)(?:과|와)\\s+(?=' + onsetDate.source.replace('?<value>','?:') + '(?:은|는|에|부터)?\\s+(?:' +
    symptomTypes.map(([, , ,pattern]) => pattern.source).join('|') + '))', 'u'
);
const datedTotal = new RegExp('^(?:은|는|에(?:도|는)?|엔|도)?\\s*총\\s*' + countAmount, 'u');
const countCopulaJoin = new RegExp('(?<='+countUnit+')\\s*이고$','u');
const countCopula = '(?:이요|요|이에요|예요|입니다|(?:이었|였)(?:어요|습니다|다))';
const explicitVomitCount = new RegExp(
  '(?<![가-힣])(?:구토(?:한)?|토한)\\s*횟수(?:는|가|은|이)?\\s*' +
  '(?<value>' + countWord + ')\\s*' + countUnit + '(?:\\s*' + countCopula + ')?$', 'gu'
);
const datedVomitTotalTopic = /^(?:은|는|에(?:도|는)?|엔|도)?\s*(?:구토(?:한)?|토한)\s*(?:건|(?:것|거|횟수)(?:은|는|이|가)?|게)\s*(?:총\s*)?/u;
const datedVomitTotal = new RegExp(datedVomitTotalTopic.source +
  '(?<value>' + countWord + ')\\s*' + countUnit + '(?:\\s*(?:' + countCopula +
  '|이고|이었고|였고))?[.!。]?$', 'u');
const datedVomitTopic = /^토(?:를|는|도|가)\s*$/u;
const datedVomitAction = new RegExp('^(?:은|는|도|에(?:도|는)?|엔)?\\s*' +
  '(?:(?:또|다시)\\s*)?(?:(?<value>' + countWord + ')\\s*' + countUnit + '\\s*)?' +
  '했(?:(?:어요|습니다|다|고|는데|고요)|는지\\s*(?:잘\\s*)?(?:모르|몰라)[가-힣]*)?[.!。]?$', 'u');
const continuedCountCopula = /(?<=번|회|차례)\s*(?:이고|이었고|였고)$/u;
const continuedCountVerb = /(?<=번|회|차례)\s+하고$/u;
const datedCount = new RegExp('^(?:은|는|에(?:도|는)?|엔|도)?\\s*(?<value>' + countWord + ')\\s*' + countUnit + '(?:\\s*만)?\\s*(?:' + countCopula + '|(?<additional>더\\s*)?했[가-힣]*)?[.!。]?$', 'u');
const additionalDatedCount = new RegExp('^(?:은|는|에(?:도|는)?|엔|도)?\\s*(?<value>' +
  countWord + ')\\s*' + countUnit + '\\s*(?<additional>더)(?:요)?[.!。]?$', 'u');
const distributedCountLead = new RegExp('^(?:은|는|에(?:도|는)?|엔|도)?\\s*' + countAmount + '\\s*씩\\s+', 'u');
const recurringNamedObservation = new RegExp(
  '^(?:은|는|도|에(?:도|는)?|엔)?\\s*' + observationNoun +
  '(?:' + observationJoin + observationNoun + ')*(?:이|가|은|는)?\\s*' +
  '반복(?:됐|되었)[가-힣]*[.!。]?$', 'u'
);
const datedConjunctiveRepeat = /^도\s*(?:했고|그랬고)$/u;
const continuedObservation = /^(?:은|는|에(?:는)?|엔)?\s*(?:도\s*)?(?:또(?:\s*다시)?|다시)\s*(?:했고|그랬고)$/u;
const repeatCountPrefix = /^(?:은|는|에(?:도|는)?|엔|도)?\s*또(?:\s*다시)?\s+/u;
const unknownObservationDate = /(?<=는데)\s+(?:정확한\s+)?(?:날짜|시점|시간)(?:는|은|이|가|을|를)?\s+[^.!?。]*(?:모르|몰라|모름|미확인|기억.{0,8}(?:안|않))[^.!?。]*[.!。]?$/u;
const repeatedObservation = /^(?:은|는|에(?:는)?|엔)?\s*(?:(?:도|또|다시)\s*요[.!。]?$|(?:도(?:\s*또(?:다시)?)?|또(?:다시)?|다시)\s*(?:했|그랬)(?:(?:어요|습니다|다)[.!。]?$|는데(?=\s|[,，]|$)))/u;
const shortCountReply = new RegExp(
  '^' + datePrefix(observationDate) + '(?:총\\s*)?' + countAmount +
  '(?:\\s*(?:' + countCopula + '|(?:더\\s*)?했(?:어요|습니다|다)))?[.!。]?$', 'u'
);
const unknownDatedCount = /^(?:은|는|에(?:도|는)?|엔|도)?\s*(?:정확히\s*)?(?:몇\s*(?:번|회|차례)|횟수)(?:\s*(?:인지는?|는|가|를))?\s*(?:잘\s*)?(?:모르|몰라|모름|미확인|기억.{0,8}(?:안|않))/u;
const uncertainDatedCount = new RegExp(
  '^(?:은|는|에(?:도|는)?|엔|도)?\\s*(?:' + observationNoun +
  '(?:' + observationJoin + observationNoun + ')*(?:은|는|이|가|을|를|도)?\\s+)?' +
  '(?:각각\\s+)?(?:정확히\\s+)?(?:(?:' + countAmount + '인지\\s*(?:또는\\s+)?)+' +
  '|(?:몇\\s*' + countUnit + '|횟수)(?:\\s*(?:인지는?|는|가|를))?)' +
  '\\s*(?:잘\\s*)?(?:모르|몰라|모름|미확인|기억.{0,8}(?:안|않))', 'u'
);
const uncountedDatedEpisode = /^(?:은|는|에(?:도|는)?|엔|도)?\s*(?:아직\s*)?횟수(?:를|는|가)?\s*(?:아직\s*)?(?:못\s*(?:셌|세었|세고)|세지\s*(?:못|않))/u;
const datedCountTopic = /^(?:은|는|에(?:도|는)?|엔|도)?\s*(?:정확히\s*|아마\s*|약\s*)?(?:횟수|[0-9]+\s*(?:번|회|차례)|[가-힣]{1,4}\s*(?:번|회|차례))(?=$|[^가-힣]|만(?:\s|$)|이요|이에요|예요)/u;
function bareDatedCount(afterDate) {
  return datedCount.test(afterDate) || unknownDatedCount.test(afterDate) ||
    datedCountTopic.test(afterDate) && (ambiguousSymptomCount(afterDate) || uncertain.test(afterDate));
}
const courseChange = /(?:좋아졌|나아졌|심해졌|악화됐|악화되었|멈췄)[가-힣]*|(?:이후|지금은|점점)\s*(?:(?:더|조금|좀|많이)\s+)?(?:좋아|나아|심해|줄어|늘어|그대로|멈췄)[가-힣]*/u;
const explicitOnsetBeforeCourse = /(?:처음(?:으로)?\s+[^.!?,，]{0,30}(?:했|있었|보였|생겼)|시작(?:했|됐|되었))/u;
const symptomFrequencyChange = /(?<=(?:구토|설사|기침|경련|발작|떨림)(?:\s*횟수)?(?:가|이|는|은)?\s*(?:(?:조금|좀|많이)\s*)?)(?:줄었|늘었)[가-힣]*/u;
const datedFrequencyChange = new RegExp(
  '(?<=' + observationNoun + '(?:\\s*횟수)?(?:가|이|는|은)?\\s*' +
  observationDate.source.replace('?<value>','?:') +
  '(?:에(?:는)?|엔|은|는)?\\s*(?:(?:조금|좀|많이)\\s*)?)(?:줄었|늘었)[가-힣]*', 'u'
);
const comparisonFrequency = /^보다\s*(?:더\s*자주|덜\s*자주)\s*/u;
const occurrenceBeforeCourse = {
  vomit: new RegExp(`(?:구토(?:를|는|도)?\\s*|토(?:(?:를|는|도)\\s*)?)(?:${countAmount}\\s*)?(?:했|하고|해(?:서|요)|함|한\\s+(?:뒤|후|다음))`, 'u'),
  diarrhea: new RegExp(`설사(?:를|는|도)?\\s*(?:${countAmount}\\s*)?(?:했|하고|해(?:서|요)|함)`, 'u'),
  cough: new RegExp(`기침(?:을|은|도)?\\s*(?:${countAmount}\\s*)?(?:했|하고|해(?:서|요)|함)`, 'u'),
  neuro: /(?:경련|발작|떨림)(?:이|은|도)?\s*(?:있었|했고|했는데|했어요)/u,
};
const dateKey = date => Array.from(date.replace(/\s/gu,''), char => char.codePointAt(0).toString(36)).join('_');
const candidateOf = (value,evidence) => ({value,evidence});

function matchesCountPeriod(date,period) {
  const key = dateKey(date);
  if (key === dateKey(period)) return true;
  const day = period.match(currentObservationCalendar)?.[0] ?? '';
  const time = period.slice(day.length).trim();
  if (key === dateKey(day) || key === dateKey(time)) return true;
  const clock = time.match(endsWithClock)?.[0];
  return !!clock && key === dateKey(clock);
}

// Recompute proposals from the source. Only guardian answers resolve a slot.
export function questionState(input, {legacyDates = false, legacySharedDates = false, legacyWeekdays = false,
  legacyCompound = legacyDates || legacySharedDates || legacyWeekdays, legacyNamedTimes = legacyCompound,
  legacyRecentObservation = legacyNamedTimes, legacyEpisodeContext = legacyRecentObservation,
  legacyMealRelativeTime = legacyEpisodeContext, legacyTimeLists = legacyMealRelativeTime,
  legacyElapsedObservation = legacyTimeLists, legacyCountAndOnset = legacyElapsedObservation,
  legacyUncertainCount = legacyCountAndOnset, legacyNumericClock = legacyUncertainCount,
  legacyEllipticCounts = legacyNumericClock, legacyDatedEpisodes = legacyEllipticCounts,
  legacyRecurrences = legacyDatedEpisodes, legacyVomitTopic = legacyRecurrences,
  legacyQualifiedObservation = legacyVomitTopic, legacySplitTimeJoins = legacyQualifiedObservation,
  legacyWeekQualifier = legacySplitTimeJoins, legacyOrdinalAndEach = legacyWeekQualifier,
  legacyRelativeFollowup = legacyOrdinalAndEach, legacyFirstObservationCount = legacyRelativeFollowup,
  legacyNamedVomitTotal = legacyFirstObservationCount,
  legacyCarryObservation = legacyNamedVomitTotal, legacyObservationBoundaries = legacyCarryObservation,
  legacyIntervalObservations = legacyObservationBoundaries,
  legacyBackwardObservations = legacyIntervalObservations,
  legacyActivityTimes = legacyBackwardObservations,
  legacySymptomScoping = legacyActivityTimes} = {}) {
  const { complaint = '', category, categories = [category], visitType, answers = {} } = input;
  const slots = new Map();
  const observed = new Map();
  function add(id,label,required,candidate = null,period = '') {
    const slot = slots.get(id);
    if (!slot) slots.set(id,{id,label,required,candidate,...(period ? {period} : {})});
    else if (candidate && !slot.conflict) {
      if (!slot.candidate) slot.candidate = candidate;
      // Observation IDs already encode the period with whitespace removed.
      else if (!id.includes('-seen-') && slot.candidate.value !== candidate.value) {
        slot.candidate = null;
        slot.conflict = true;
      }
    }
  }
  const selected = symptomTypes.filter(([id]) => input.symptomSelections?.includes(id));
  const qualifiedDay = legacyWeekQualifier
    ? explicitWeekWithWeekday + '|' + currentObservationDay
    : legacyRelativeFollowup ? previousQualifiedDay : qualifiedObservationDay;
  const calendar = legacyDates || legacyWeekdays ? calendarDay :
    legacyEpisodeContext ? observationDay : legacyQualifiedObservation
      ? previousObservationCalendar : legacyRelativeFollowup
        ? new RegExp('^(?:'+qualifiedDay+')','u') : currentObservationCalendar;
  const observationPattern = legacyDates ? onsetDate : legacyWeekdays ? previousObservationDate :
    legacyCompound ? previousCompoundObservationDate : legacyNamedTimes ? previousNamedTimeDate :
      legacyRecentObservation ? previousObservationDateWithNamedTimes :
        legacyEpisodeContext ? previousMealAnchorDate :
          legacyMealRelativeTime ? previousEpisodeDate : legacyTimeLists ? previousMealRelativeDate :
            legacyElapsedObservation ? previousTimeListDate :
              legacyDatedEpisodes ? previousElapsedDate : legacyQualifiedObservation ? previousQualifiedObservationDate :
              legacyActivityTimes ? previousActivityDate : observationDate;
  let dateSource = observationPattern.source;
  if (legacyNumericClock) dateSource = dateSource.replaceAll(clock,numericClock);
  if (legacyRelativeFollowup) dateSource = dateSource.replace(qualifiedObservationDay,qualifiedDay).replace('|' + relativeFollowup,'');
  if (legacyIntervalObservations) dateSource = dateSource.replace('|' + intervalObservation,'');
  const datePattern = new RegExp(dateSource,'u');
  const observationDates = new RegExp(datePattern.source,'gu');
  const sourceSeparator = /(?<=[.!?。！？,，;\n])(?![0-9])|(?<=[가-힣]고)(?<!그리고)(?!(?<=구토하고|설사하고|기침하고|경련하고|발작하고|떨림하고)\s+(?:구토|설사|기침|경련|발작|떨림)(?:은|는|이|가)?\s*(?:둘\s*다|두\s*증상))\s+(?=(?:방금|오늘|어제|그저께|그제|엊그제|\d{4}-\d{2}-\d{2}|(?:\d{4}년\s*)?\d{1,2}월\s*\d{1,2}일|설사|구토|기침|호흡|숨쉬|숨이|소변|절뚝|밥|사료|물|활력|기운|이후|지금은|점점))|(?<=[가-힣](?:는데|지만|으며))\s+(?=(?:(?:방금|오늘|어제|그저께|그제|엊그제)\S*\s+)?(?:토했|토해|구토|설사|기침|호흡|숨쉬|숨이|소변|절뚝|경련))|(?<=번|회)(?:과|와)\s+(?=(?:구토|설사|기침)(?!\s*(?:\d+|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*(?:번|회|차례)))/u;
  const splitWithTimeJoins = separator => legacySplitTimeJoins ? separator : keepTimeJoins(separator,datePattern);
  const sourceClauses = complaint.split(splitWithTimeJoins(sourceSeparator));
  const sequenceDate = legacyWeekdays ? onsetDate :
    dateExpression('', legacyCompound ? '' : (legacyObservationBoundaries ? '' : '|' + bareClock) +
      '|' + preVisitTime + (legacyRecentObservation ? '' : '|' + recentObservation) +
      (legacyEpisodeContext ? '' : '|' + onWayToVisit + '|' + laterObservation) +
      (legacyElapsedObservation ? '' : '|' + elapsedObservation) + (legacyDatedEpisodes ? '' : '|' + minutesAgo) +
      (legacyRelativeFollowup ? '' : '|' + relativeFollowup) +
      (legacyIntervalObservations ? '' : '|' + intervalObservation),
      legacyEpisodeContext ? observationDay.source.slice(1) :
        legacyQualifiedObservation ? currentObservationDay : qualifiedDay,
      legacyNamedTimes ? partPattern : legacyRecentObservation ? observationPart :
        legacyMealRelativeTime ? observationPartWithMealAnchor :
          legacyTimeLists ? observationPartWithMealRelativeTime :
            legacyQualifiedObservation ? currentObservationPart :
              legacyActivityTimes ? previousQualifiedObservationPart : qualifiedObservationPart);
  const sequence = splitWithTimeJoins(datedSequence(legacyActivityTimes ? sequenceDate :
    new RegExp(withObservationClock(sequenceDate), 'u'), !legacyCountAndOnset));
  const observationClauses = legacyCompound ? sourceClauses : joinCommaSeparatedTimes(sourceClauses,datePattern);
  const sequentialClauses = legacyDates ? observationClauses : observationClauses.flatMap(raw => raw.split(sequence).flatMap(clause => clause.split(datedCountHeading)));
  const clauses = sequentialClauses.flatMap(raw => raw.split(datedSymptomConjunction)).flatMap(raw => raw.split(currentVomitContrast)).flatMap(raw => {
    const named = symptomTypes.filter(symptom => mentionsSymptom(symptom,raw,legacyEpisodeContext));
    if (!named.length || named.some(([id]) => !counted.has(id) || currentNegative[id]?.test(raw)) ||
      /총/u.test(raw)) return [{raw}];
    const dates = [...raw.matchAll(observationDates)];
    // Each date/count pair belongs to the symptom that introduces the list.
    if (!legacyCompound && named.length === 1 && dates.length &&
      countTopic.test(raw.slice(0,dates[0].index))) {
      const pairs = dates.map((date,index) => ({
        raw:raw.slice(date.index,dates[index+1]?.index).trimEnd(),
        dateLength:date[0].length,
      }));
      if (pairs.every(pair => bareDatedCount(pair.raw.slice(pair.dateLength).replace(/[,，]$/u,'')))) {
        return pairs.map(pair => ({raw:pair.raw,symptom:named[0],countTopic:true}));
      }
    }
    if (dates.length < 2 || dates[0].index !== raw.search(/\S/u)) return [{raw}];
    const fragments = dates.slice(0,-1).map((date,index) => ({
      raw: raw.slice(date.index,dates[index+1].index).trimEnd(), symptom: named[0], dateLength:date[0].length,
    }));
    const last = dates.at(-1);
    const tail = raw.slice(last.index + last[0].length);
    const jointObservation = named.length > 1 && !legacySharedDates && sharedObservation.test(tail);
    const singleObservation = named.length === 1 &&
      (occurrenceBeforeCourse[named[0][0]]?.test(tail) || !legacyCompound && nominalObservation.test(tail));
    if (fragments.every(({raw,dateLength}) => {
      const connector = raw.slice(dateLength);
      return joinedTimes.test(connector) || !legacyCompound && additiveTime.test(connector) ||
        !legacyTimeLists && middleDotTimeJoin.test(connector);
    }) &&
      (jointObservation || singleObservation) && !/아니라|또는/u.test(raw)) {
      let day;
      const periods = dates.map(match => {
        const time = match[0].replace(dayTopic,'$1 ');
        const explicitDay = time.match(calendar)?.[0];
        if (explicitDay) day = explicitDay;
        return day && isTimeOfDay(time) ? day + ' ' + time : time;
      });
      const each = !ambiguousSymptomCount(tail) && tail.match(countAtEachTime)?.groups;
      return [{raw, periods, each: each?.value ?? each?.perTime}];
    }
    if (named.length !== 1) return [{raw}];
    const counts = fragments.map(fragment => {
      const raw = fragment.raw.replace(datedCountJoin,'');
      const afterDate = raw.slice(fragment.dateLength);
      const parsed = bareDatedCount(afterDate) || named[0][3].test(raw) && raw.search(countMentions) !== -1;
      return {...fragment,raw,parsed,unresolved:!parsed && !legacyCompound && singleObservation &&
        datedCountLead.test(afterDate) && uncertain.test(afterDate)};
    });
    // A date followed by a count of uncertain value still identifies a separate observation.
    if (counts.some(({parsed,unresolved}) => !parsed && !unresolved)) return [{raw}];
    return [...counts,{raw:raw.slice(last.index),symptom:named[0]}];
  });
  // A date/count fragment joined by a comma or count copula can borrow the
  // symptom from the next dated clause when that clause names it explicitly.
  let nextDatedSymptom;
  for (let index = clauses.length - 1; index >= 0; index--) {
    const fragment = clauses[index];
    const clause = fragment.raw.trim();
    const date = clause.match(datePattern);
    const named = symptomTypes.filter(([, , ,pattern]) => pattern.test(clause));
    const afterDate = date?.index === 0 ? clause.slice(date[0].length) : '';
    const countFragment = clause.replace(/[,，]$/u,'').replace(countCopulaJoin,'');
    if (nextDatedSymptom && !fragment.symptom && !named.length && countFragment !== clause &&
      afterDate && bareDatedCount(countFragment.slice(date[0].length))) {
      if (countCopulaJoin.test(clause)) fragment.raw = countFragment;
      fragment.symptom = nextDatedSymptom;
      continue;
    }
    const explicitOccurrence = named.length === 1 && occurrenceBeforeCourse[named[0][0]]?.test(afterDate);
    nextDatedSymptom = fragment.symptom ?? (afterDate && named.length === 1 &&
      counted.has(named[0][0]) && !currentNegative[named[0][0]]?.test(clause) && !/총|부터/u.test(afterDate) &&
      (afterDate.search(countMentions) !== -1 || unknownDatedCount.test(afterDate) ||
        explicitOccurrence && (!legacyEllipticCounts && distributedCountLead.test(afterDate) ||
          !legacyMealRelativeTime && mealRelativeTimePattern.test(date[0]) ||
          (!legacyBackwardObservations || !legacyCarryObservation && isTimeOfDay(date[0])))) ? named[0] : undefined);
  }
  const clear = clauses.map(({raw:clause,unresolved},index) => !unresolved && !uncertain.test(clause) &&
    !(/[,，]$/u.test(clause) && uncertaintyAfterComma.test(clauses[index+1]?.raw.trimStart() ?? '')));
  let prior = [];
  let priorObservation;
  let linkedObservation;
  for (const [index,{raw,symptom:inherited,periods,each,unresolved,countTopic:explicitCountTopic}] of clauses.entries()) {
    const clause = raw.trim();
    const shorthand = !legacyCompound && (coordinatedVomit.test(clause) || countedVomitNoun.test(clause));
    const dateMatch = clause.match(datePattern);
    const leadingDay = dateMatch?.index === 0 && dateMatch[0].match(calendar)?.[0] === dateMatch[0]
      ? dateMatch[0] : '';
    const ordinalText = clause.slice(leadingDay.length);
    const ordinal = !legacyOrdinalAndEach && ordinalText.match(ordinalObservation);
    const ordinalTail = ordinal ? ordinalText.slice(ordinal[0].length) : '';
    const ordinalTime = ordinalTail.match(datePattern);
    const ordinalEpisode = ordinalTime?.index === 0 && isTimeOfDay(ordinalTime[0]) &&
      endsWithClock.test(ordinalTime[0]) && observationTimeEnding.test(ordinalTail.slice(ordinalTime[0].length));
    const date = ordinalEpisode ? [leadingDay,ordinalTime[0]].filter(Boolean).join(' ')
      : dateMatch?.[0].replace(dayTopic,'$1 ');
    const afterDate = dateMatch ? clause.slice(dateMatch.index + dateMatch[0].length) : '';
    const namedTotal = !legacyNamedVomitTotal && dateMatch?.index === 0 && afterDate.match(datedVomitTotal)?.groups;
    const uncertainNamedTotal = !legacyNamedVomitTotal && dateMatch?.index === 0 &&
      datedVomitTotalTopic.test(afterDate) && uncertain.test(afterDate);
    const datedTopic = !legacyVomitTopic && dateMatch && datedVomitTopic.test(clause.slice(0,dateMatch.index)) &&
      (afterDate.match(datedVomitAction)?.groups ??
        (!legacySymptomScoping ? afterDate.replace(/[,，]$/u,'').match(datedCount)?.groups : undefined));
    const named = symptomTypes.filter(symptom =>
      mentionsSymptom(symptom,clause,legacyEpisodeContext) || symptom[0] === 'vomit' && (shorthand || datedTopic) ||
      legacyBackwardObservations && symptom[0] === 'skin' && /가려고/u.test(clause));
    const sharedStart = !legacyCompound && named.length > 1 && /^\s*부터/u.test(afterDate) &&
      /모두\s*$/u.test(clause.slice(0,dateMatch?.index));
    const shared = sharedStart || /둘\s*다|두\s*증상/u.test(clause);
    const dateTail = afterDate.replace(/[,，]$/u,'');
    const comparisonTail = dateMatch?.index === 0 && named.length === 1
      ? dateTail.replace(/^(?:은|는|에(?:는)?|엔)?\s*/u,'') : '';
    const referenceDate = comparisonTail.match(datePattern);
    const referenceTail = referenceDate?.index === 0 ? comparisonTail.slice(referenceDate[0].length) : '';
    const frequencyComparison = referenceTail.match(comparisonFrequency);
    const jointTail = shorthand ? dateTail.replace(coordinatedVomit,'구토').replace(countedVomitNoun,'구토') : dateTail;
    const coordinated = !legacyEpisodeContext && named.length > 1 && jointTail.match(coordinatedObservation)?.groups;
    const recurrence = !legacyRecurrences && recurringNamedObservation.test(jointTail);
    const sharedOccurrence = coordinated || sharedObservation.test(jointTail) || recurrence;
    const linkedParts = !legacyCompound && named.length > 1 && dateMatch?.index === 0 &&
      !datePattern.test(dateTail) && !/^(?:부터|까지)|총/u.test(dateTail.trim())
      ? dateTail.split(observationLink) : [];
    const concurrent = /(?:하며|하면서|했으며|하고)\s+(?=\S)/u.test(dateTail) &&
      !/^(?:부터|까지)/u.test(dateTail.trim()) && !datePattern.test(dateTail);
    const parallelCounts = named.length > 1 && (!dateMatch || dateMatch.index === 0 && !datePattern.test(dateTail))
      ? (dateMatch ? dateTail : clause).split(legacySymptomScoping ? parallelCountSeparator : adjacentNamedCounts) : [];
    const separatelyCounted = parallelCounts.length > 1 && parallelCounts.every(part => namedCountPrefix.test(part) || leadingCount.test(part));
    const unambiguousDate = !legacyCompound && named.length > 1 && dateMatch?.index === 0 &&
      !datePattern.test(dateTail) && !/^(?:부터|까지)|총|또는|아니면/u.test(dateTail.trim());
    const groupPeriod = !legacySharedDates && dateMatch?.index === 0 &&
      (sharedOccurrence || concurrent || separatelyCounted || linkedParts.length > 1 || unambiguousDate)
      ? date : '';
    const adjacentObservation = prior.length === 1 && priorObservation?.id === prior[0][0];
    // "또 한 번" can refer back to an adjacent observation of a single symptom.
    const continuedCountTail = !legacyCountAndOnset && adjacentObservation
      ? dateTail.replace(continuedCountCopula,'') : dateTail;
    const repeatedCountTail = adjacentObservation ? continuedCountTail.replace(repeatCountPrefix,'') : continuedCountTail;
    const countTail = !legacyObservationBoundaries && adjacentObservation && !named.length
      ? repeatedCountTail.replace(continuedCountVerb,'') : repeatedCountTail;
    // “각각” explicitly distributes the count among the immediately preceding symptoms.
    const eachCount = !legacyOrdinalAndEach && !named.length && prior.length > 1 &&
      prior.every(([id]) => counted.has(id)) && dateMatch?.index === 0 && dateTail.match(datedEachCount)?.groups;
    const dateCount = dateMatch?.index === 0 && (countTail.match(datedCount) ??
      (!legacyEllipticCounts && adjacentObservation && !named.length ? countTail.match(additionalDatedCount) : null));
    // Count alternatives can leave the date clear while the quantity remains unknown.
    const countUncertain = !legacyUncertainCount && dateMatch?.index === 0 &&
      (uncertainDatedCount.test(named.length ? jointTail : countTail) ||
        !named.length && adjacentObservation && datedCountTopic.test(countTail) && uncertain.test(countTail) ||
        !legacyDatedEpisodes && uncountedDatedEpisode.test(countTail));
    const bareCount = dateMatch?.index === 0 && (dateCount || bareDatedCount(countTail) || adjacentObservation && countUncertain) &&
      (!dateCount?.groups.additional || adjacentObservation);
    const repeated = dateMatch?.index === 0 && (repeatedObservation.test(dateTail) ||
      !legacyRecurrences && continuedObservation.test(dateTail) ||
      !legacyCarryObservation && datedConjunctiveRepeat.test(dateTail)) &&
      adjacentObservation;
    const course = clause.match(courseChange) ??
      (named.length === 1 && counted.has(named[0][0])
        ? clause.match(symptomFrequencyChange) ??
          (!legacySymptomScoping ? clause.match(datedFrequencyChange) : null)
        : null);
    const comparisonDate = !legacyEpisodeContext && course && dateMatch?.index === 0 &&
      /^\s*보다/u.test(afterDate);
    let scoped = named;
    if (shared) {
      const group = named.length >= 2 ? named :
        [...new Set([...observed.values()].map(entry => entry.symptom).concat(named,selected))];
      scoped = sharedStart || group.length === 2 ? group : [];
    } else if (eachCount) {
      scoped = prior;
    } else if (!named.length && (inherited || repeated || (bareCount && counted.has(prior[0]?.[0])) || (course && (dateMatch?.index === 0 || /이후|지금은|점점|부터/u.test(clause))))) {
      scoped = inherited ? [inherited] : prior.length === 1 ? prior : [];
    }
    const previousObservation = priorObservation;
    const previousLinked = linkedObservation;
    priorObservation = undefined;
    linkedObservation = undefined;
    if (named.length) prior = named.filter(([id]) => !currentNegative[id]?.test(clause));
    else if (!legacyCountAndOnset && explicitCountTopic) prior = scoped;
    else if (!shared && !scoped.length && clause) prior = [];
    if (/지난달|작년|예전에|과거에/u.test(clause) && !/부터/u.test(clause)) {
      prior = [];
      continue;
    }
    // The clause splitter can separate a dated denial from the observation after “지만”.
    // Carry only the date across that contrast, never the denied symptom or its count.
    if (!legacyCompound && dateMatch?.index === 0 && !datePattern.test(dateTail) &&
      !/^(?:부터|까지)|총/u.test(dateTail) && /지만$/u.test(clause) &&
      named.length === 1 && currentNegative[named[0][0]]?.test(clause)) {
      linkedObservation = {id:named[0][0],period:date};
    }
    for (const symptom of scoped) {
      const [id,name,,pattern] = symptom;
      if (currentNegative[id]?.test(clause)) continue;
      const entry = observed.get(id) ?? {symptom,dated:false};
      observed.set(id,entry);
      const unknownDate = !legacyFirstObservationCount && !date && counted.has(id) &&
        named.length === 1 && /^(?:또|다시)\s+/u.test(clause) && clause.match(unknownObservationDate);
      if (unknownDate) {
        // Only the observation date is uncertain. Evaluate the count from the episode itself.
        const episode = clause.slice(0,unknownDate.index);
        if (occurrenceBeforeCourse[id]?.test(episode)) {
          const frequency = uncertain.test(episode) ? null :
            extractFields(episode,symptomCountPatterns(id,pattern)).vomitCount.value;
          entry.additionalObservations = (entry.additionalObservations ?? 0)+1;
          const key = 'additional-'+(index+1);
          const label = '추가 '+name+' 관찰 '+entry.additionalObservations;
          add(id+'-seen-'+key,label+' 시점',false,candidateOf('모르겠어요',clause));
          add(id+'-count-'+key,countLabel(id,name,label),true,
            frequency === null ? null : candidateOf(frequency+'회',clause));
          entry.dated = true;
          continue;
        }
      }
      if (scoped.length > 1 && !shared) {
        const observationPeriods = periods ?? (eachCount ? [date] : groupPeriod ? [groupPeriod] : []);
        if (!counted.has(id) || !observationPeriods.length && !separatelyCounted) continue;
        const linked = linkedParts.length > 1 ? linkedParts.filter(part =>
          pattern.test(part) && occurrenceBeforeCourse[id]?.test(part)) : [];
        if (linkedParts.length > 1 && !linked.length) continue;
        if (!periods && !eachCount && !sharedOccurrence && !concurrent && !separatelyCounted && !countUncertain &&
          linkedParts.length < 2 && !occurrenceBeforeCourse[id]?.test(dateTail)) continue;
        if (observationPeriods.length) entry.dated = true;
        const ownCounts = separatelyCounted ? parallelCounts.filter(part => pattern.test(part)) : [];
        const countSource = linkedParts.length > 1 ? (linked.length === 1 ? linked[0] : '') :
          separatelyCounted ? (ownCounts.length === 1 ? ownCounts[0] : '') : concurrent ? clause : '';
        let frequency = null;
        if (!periods && clear[index]) {
          const distributedAmount = eachCount?.amount ?? (coordinated?.each ? coordinated.amount : undefined);
          if (distributedAmount && !ambiguousSymptomCount(clause)) {
            const amount = countNumber(distributedAmount);
            if (Number.isSafeInteger(amount)) frequency = amount;
          } else if (countSource) {
            frequency = extractFields(countSource,symptomCountPatterns(id,pattern)).vomitCount.value;
          }
        }
        for (const period of observationPeriods.length ? observationPeriods : ['']) {
          if (period && (clear[index] || countUncertain)) add(id+'-seen-'+dateKey(period), name+' 관찰 시점 · '+period,
            false,candidateOf(period,clause));
          add(countId(id,period),countLabel(id,name,period),true,
            frequency === null ? null : candidateOf(frequency+'회',clause),period);
        }
        continue;
      }
      if (periods) {
        entry.dated = true;
        const amount = each && extractFields(each + ' 번 토했어요.').vomitCount.value;
        for (const period of periods) {
          if (clear[index]) add(id+'-seen-'+dateKey(period), name+' 관찰 시점 · '+period,false,candidateOf(period,clause));
          add(countId(id,period),countLabel(id,name,period),true,
            clear[index] && amount != null ? candidateOf(amount+'회',clause) : null,period);
        }
      }

      const fields = extractFields(clause,symptomCountPatterns(id,pattern));
      // The second date is the comparison baseline in “오늘은 어제보다 더 자주 토했어요”.
      const occurrence = occurrenceBeforeCourse[id];
      const comparedEpisode = frequencyComparison && occurrence &&
        referenceTail.slice(frequencyComparison[0].length).match(occurrence)?.index === 0;
      const validDate = ordinalEpisode || date && !comparisonDate && !onsetAlternativePrefix.test(clause.slice(0,dateMatch.index)) &&
        (comparedEpisode || !datePattern.test(afterDate));
      const explicitStart = !legacyNamedTimes && (
        (named.length === 1 || shared && scoped.length > 1) && symptomStartTail.test(afterDate) ||
        named.length === 1 && !legacyCountAndOnset && namedSymptomStartTail.test(afterDate)
      );
      const firstOrdinal = ordinalEpisode && ordinal.groups.ordinal.startsWith('첫');
      const onset = validDate && !course && (firstOrdinal || fields.onset.value === date || explicitStart ||
        /^\s*부터/u.test(afterDate) || /처음/u.test(clause));
      // Carry the day only between adjacent observations of the same symptom.
      const day = !legacyDates && previousObservation?.id === id
        ? previousObservation.period.match(calendar)?.[0] : '';
      const firstDatedCount = !legacyDates && onset && counted.has(id) &&
        !/^\s*부터/u.test(afterDate) && /처음/u.test(afterDate) &&
        (clause.search(countMentions) !== -1 || occurrenceBeforeCourse[id]?.test(afterDate) ||
          !legacyCompound && firstObservation.test(afterDate));
      // A timed report of the symptom starting identifies the first observation too.
      const timedStart = !legacyObservationBoundaries && onset && counted.has(id) && named.length === 1 &&
        (isTimeOfDay(date.replace(calendar,'').trim()) || endsWithClock.test(date)) &&
        (namedSymptomStartTail.test(afterDate) || timedSymptomStartTail.test(afterDate));
      // After an explicit observation, a joined symptom can share its date.
      const linkedPeriod = !legacySharedDates && !date && !shared && scoped.length === 1 &&
        counted.has(id) && previousLinked && previousLinked.id !== id &&
        clause.search(pattern) === 0 && !/총/u.test(clause) &&
        (previousLinked.countCopula ? namedCountPrefix.test(clause) : occurrenceBeforeCourse[id]?.test(clause))
        ? previousLinked.period : '';
      const periodTotal = !legacySharedDates && dateMatch?.index === 0 && (datedTotal.test(afterDate) || namedTotal || uncertainNamedTotal);
      // An onset day alone does not place later meal-relative episodes on that day.
      const inheritDay = day && isTimeOfDay(date) && (!mealRelativeTimePattern.test(date) ||
        slots.has(id+'-seen-'+dateKey(previousObservation.period)));
      const period = validDate && (!onset || firstDatedCount || ordinalEpisode || timedStart) && (!/총/u.test(clause) || periodTotal)
        ? inheritDay ? day + ' ' + date : date
        : linkedPeriod;
      if (onset && clear[index]) add(id+'-onset',onsetLabel(id,name),true,candidateOf(firstOrdinal ? period : date,clause));
      // A date can identify a required slot even when the reported value is uncertain.
      // A change alone dates the course. An explicit episode also dates the observation.
      const episode = course && occurrenceBeforeCourse[id]?.test(clause.slice(0,course.index));
      const observedPeriod = !course || episode || comparedEpisode ? period : '';
      const countCopula = !legacyCompound && countCopulaJoin.test(clause) && namedCountPrefix.test(dateTail);
      if (observedPeriod && counted.has(id) &&
        (countCopula || occurrenceBeforeCourse[id]?.test(clause) && /(?:하고|했고|했으며)$/u.test(clause) ||
          !legacyCompound && /[,，]$/u.test(clause) && namedCountPrefix.test(jointTail))) {
        linkedObservation = {id,period:observedPeriod,countCopula};
      }
      const datedEvidence = clear[index] || unresolved || inherited && bareCount || countUncertain || uncertainNamedTotal;
      if (datedEvidence && (observedPeriod || onset)) {
        priorObservation = {id,period:observedPeriod || date,first:!!(observedPeriod && (firstDatedCount || timedStart))};
      }
      if (observedPeriod && datedEvidence) add(id+'-seen-'+dateKey(observedPeriod),
        name+' 관찰 시점 · '+observedPeriod,false,candidateOf(observedPeriod,clause));
      if (counted.has(id)) {
        const topicAmount = countNumber(datedTopic?.value ?? namedTotal?.value);
        const frequency = id === 'vomit' && Number.isSafeInteger(topicAmount) ? topicAmount
          : !named.length && dateCount && !shared
            ? extractFields(dateCount.groups.value+' 번 토했어요.').vomitCount.value : fields.vomitCount.value;
        const correction = !legacyCompound && clear[index] && named.length === 1
          ? clause.match(countCorrection)?.groups : null;
        const replacement = correction ? countNumber(correction.replacement) : null;
        const rejected = correction ? countNumber(correction.rejected) : null;
        const corrected = Number.isSafeInteger(replacement) && Number.isSafeInteger(rejected);
        const priorPeriod = !date && previousObservation?.id === id ? previousObservation.period : '';
        const priorCount = priorPeriod ? slots.get(countId(id,priorPeriod)) : null;
        const correctionPeriod = corrected && priorCount?.candidate &&
          [rejected+'회',replacement+'회'].includes(priorCount.candidate.value) ? priorPeriod : '';
        // An adjacent count can complete the first observation when it only supplied a date.
        const firstObservationPeriod = !legacyFirstObservationCount && previousObservation?.first &&
          priorCount && !priorCount.candidate && !priorCount.conflict && named.length === 1 &&
          !/또|다시|더|총|모두/u.test(clause) ? priorPeriod : '';
        const value = corrected ? replacement : frequency;
        const countPeriod = value !== null ? period || correctionPeriod || firstObservationPeriod : observedPeriod;
        if (countPeriod) entry.dated = true;
        if (countPeriod || clear[index] && value !== null && (!date || validDate)) {
          const key = countId(id,countPeriod);
          const slot = slots.get(key);
          const candidate = clear[index] && value !== null ? candidateOf(value+'회',clause) : null;
          if (corrected && candidate && slot?.candidate?.value === rejected+'회') slot.candidate = candidate;
          else add(key,countLabel(id,name,countPeriod),true,candidate,countPeriod);
        }
      }
      if (course && clear[index]) {
        const priorSeen = previousObservation?.id === id &&
          slots.has(id+'-seen-'+dateKey(previousObservation.period));
        const coursePeriod = comparisonDate && priorSeen ? previousObservation.period : period;
        const courseAnswer = comparisonDate ? clause.slice(0,course.index+course[0].length) : course[0];
        add(id+'-course'+(coursePeriod ? '-'+dateKey(coursePeriod) : ''),
          (coursePeriod ? coursePeriod+' ' : '')+name+' 경과는 어떻게 달라졌나요?',
          visitType==='return',candidateOf(courseAnswer,clause));
      }
    }
  }

  for (const symptom of selected) {
    const [id] = symptom;
    if (!observed.has(id)) observed.set(id,{symptom,dated:false});
  }
  for (const categoryId of categories) {
    if ([...observed.values()].some(({symptom}) => symptom[2] === categoryId)) continue;
    const defaultId = {urinary:'urine',mobility:'limb'}[categoryId] ??
      (categoryId === 'digestive' && !/메스꺼/u.test(complaint) && !negatedVomit.test(complaint) ? 'vomit' : categoryId);
    const symptom = symptomTypes.find(([id]) => id === defaultId) ??
      [categoryId,CATEGORIES.find(item => item.id === categoryId)?.label,categoryId];
    observed.set(symptom[0],{symptom,dated:false});
  }
  const sourceCandidate = pattern => {
    const matches = clauses.flatMap(({raw:clause},index) => {
      const match = clear[index] && pattern && clause.match(pattern);
      return match ? [candidateOf(match[0],clause.trim())] : [];
    });
    return matches.length === 1 ? matches[0] : null;
  };
  for (const {symptom:[id,name],dated} of observed.values()) {
    add(id+'-onset',onsetLabel(id,name),true);
    if (counted.has(id) && !dated) add(countId(id),countLabel(id,name),true);
    if (![...slots.keys()].some(key => key.startsWith(id+'-course'))) {
      add(id+'-course',name+' 경과는 어떻게 달라졌나요?',visitType==='return');
    }
    if (id === 'vomit' || id === 'diarrhea') {
      add(id+'-appearance',name+'의 내용물은 어땠나요?',false);
      add(id+'-blood',name+'에 피가 보였나요?',false);
    }
    for (const [field,label,pattern] of detailSlots[id] ?? []) add(id+'-'+field,label,true,sourceCandidate(pattern));
  }
  const meal = extractCandidates(complaint).mealChange;
  for (const [id,label,pattern] of commonSlots) {
    if (id === 'followup' && visitType !== 'return') continue;
    if (id === 'exposure' && ![...observed.values()].some(({symptom}) => symptom[2] === 'digestive')) continue;
    const required = id === 'meal' || visitType === 'return' && ['meds','history','followup'].includes(id);
    add(id,label,required,id === 'meal' ? meal.value === null ? null : meal : sourceCandidate(pattern));
  }
  const periodsByObservation = new Map();
  const duplicates = new Set();
  const usedPeriods = new Set();
  for (const slot of slots.values()) {
    if (legacyDates || legacySharedDates || legacyWeekdays || !slot.id.includes('-seen-')) continue;
    const original = unknownAnswer.test(slot.candidate.value) ? '' : slot.candidate.value;
    const answer = answers[slot.id]?.trim() || '';
    const period = answer && unknownAnswer.test(answer) ? '' : observationAnswerDate(answer) || original;
    periodsByObservation.set(slot.id,{original,period});
    if (!period) continue;
    const key = slot.id.split('-seen-')[0]+'-'+dateKey(period);
    if (usedPeriods.has(key)) duplicates.add(key);
    usedPeriods.add(key);
  }
  return Array.from(slots.values(),slot => {
    const answer = answers[slot.id]?.trim() || '';
    const status = !answer ? 'pending' : unknownAnswer.test(answer) ? 'unknown'
      : (input.corrections?.includes(slot.id) || slot.candidate && slot.candidate.value !== answer) ? 'corrected' : 'confirmed';
    const observation = periodsByObservation.get(slot.id.replace(/-(?:count|course)-/u,'-seen-'));
    if (!observation || observation.period === observation.original) {
      return {...slot,answer,status};
    }
    const {original,period} = observation;
    const label = original ? slot.label.replace(original,period || '관찰일 미확인') : slot.label+' · '+period;
    const symptom = slot.id.split('-')[0];
    const dateConflict = period && duplicates.has(symptom+'-'+dateKey(period));
    return {...slot,label,answer,status,
      ...(slot.period || !original && slot.id.includes('-count-') ? {period:period || undefined} : {}),
      ...(dateConflict ? {dateConflict:true} : {})};
  });
}
function symptomCountPatterns(id, pattern) {
  const span = pattern.source;
  return id === 'vomit' ? [...vomitCount,explicitVomitCount] : [
    new RegExp('(?<![가-힣0-9.,+-])' + count + '\\s*(?:더\\s*)?(?:' + span + ')','gu'),
    new RegExp('(?:' + span + ')(?:을|를|는|가|도)?\\s*(?:(?:총|모두)\\s*)?(?:' + onsetDate.source.replace('?<value>','?:') + '(?:은|는|에)?\\s*)?' + count,'gu'),
  ];
}

function onsetLabel(id,name) {
  return id === 'vomit' ? '처음 토한 때가 언제였나요?' : name+'의 첫 증상은 언제였나요?';
}
function countId(id,period = '') {
  return id+'-count'+(period ? '-'+dateKey(period) : '');
}
function countLabel(id,name,period = '') {
  return (period || '이번에')+(id === 'vomit' ? ' 몇 번 토했나요?' : ' '+name+(id === 'diarrhea' ? '가' : '이')+' 몇 번 있었나요?');
}

export function clarification(slot) {
  if (slot.id.includes('-count')) return (slot.period ? slot.label + ' ' : '') +
    '관찰한 횟수를 적어 주세요. 정확히 모르면 “모르겠어요”로 답해 주세요.';
  if (slot.id === 'limb-location') return '어느 쪽 앞다리나 뒷다리인지, 또는 다른 부위인지 적어 주세요.';
  if (slot.id === 'limb-walking') return '지금 스스로 걸을 수 있나요? 절뚝거리며 걷거나 전혀 못 걷는다면 그대로 적어 주세요.';
  if (slot.id === 'water') return '평소만큼 마셨나요? 더 마셨거나 덜 마셨다면 얼마나 마셨는지 알려 주세요.';
  if (slot.id === 'meal') return '평소만큼 먹었나요? 더 먹거나 덜 먹었다면 얼마나 먹었는지 알려 주세요.';
  if (slot.id === 'activity') return '평소만큼 움직였나요? 더 움직였거나 덜 움직였다면 어떻게 달랐는지 알려 주세요.';
  if (slot.id === 'exposure') return '최근 사료를 바꿨나요? 바꿨다면 어떤 사료로 바꿨는지 알려 주세요.';
  if (slot.id === 'stool') return '변이 평소와 같았나요? 묽거나 딱딱해졌는지 알려 주세요.';
  if (slot.id === 'urine-frequency') return '평소와 같았나요, 더 자주 봤나요, 덜 자주 봤나요? 횟수를 알고 있다면 적어 주세요.';
  if (slot.id === 'history') return '이전에 진단받은 질환의 이름을 적어 주세요. 진단받은 질환이 없으면 “없어요”, 모르면 “모르겠어요”로 답해 주세요.';
  if (slot.id === 'meds') return '현재 먹는 약이나 영양제의 이름을 적어 주세요. 없으면 “없어요”, 모르면 “모르겠어요”로 답해 주세요.';
  if (slot.id === 'followup' || /-course(?:-|$)/u.test(slot.id)) {
    return slot.label + ' 전보다 좋아졌나요, 심해졌나요, 아니면 그대로인가요?';
  }
  if (slot.id.endsWith('-onset')) return '처음 관찰한 날짜나 시간대를 적어 주세요.';
  return '어떤 변화가 있었는지 아는 만큼 구체적으로 적어 주세요.';
}
const comparisonSlots = new Set(['meal','water','activity','stool','urine-amount']);
const stoolEvidence = /묽|무르|물변|설사|딱딱|단단|굳|변비|(?:변|배변|대변)(?:을|은|이|는)?\s*(?:못\s*봤|안\s*봤|없|정상)|(?:못|안)\s*쌌/u;
const usualStool = /^(?:(?:변|배변|대변)(?:은|이|는)?\s*)?(?:정상|평소(?:대로|처럼|(?:와|랑|하고)\s*(?:같|비슷))|그대로)/u;
const foodChangeEvidence = /^(?:있어요|그대로예요)[.!。]?$|^(?:(?:네|아니요)[,，]?\s*)?(?:안\s*)?(?:바꿨|바꾸지\s*않|바꾼\s*(?:적|것)\s*없)|사료.{0,30}(?:바꿨|바꾸지\s*않|바뀌었|바뀌지\s*않|변경|그대로)|(?:같은|기존)\s*사료/u;
const urineFrequencyTopic = /^(?:(?:(?:소변|배뇨)\s*(?:보는\s*)?)?(?:횟수|빈도)|소변|배뇨)(?:은|는|이|가|도)?\s*/u;
const urineAmountTopic = /(?:(?:소변|오줌|배뇨)(?:의|을|를)?\s*(?:양|량)|^양)(?:이|가|은|는|을|를|도|\s|$)/u;
const urineFrequencyEvidence = new RegExp('횟수|빈도|자주|드물|뜸|잦|'+countAmount,'u');
const amountSlots = new Set(['meal','water','urine-amount']);
const vagueMedicalReply = /^(?:별로(?:예요|에요|입니다|요)?|괜찮(?:아요|습니다|았어요)?|문제\s*없(?:어요|습니다)|별일\s*없(?:어요|습니다)|특별한\s*건\s*없(?:어요|습니다)|아무거나(?:요)?|보통(?:이에요|입니다|이요|요)?|(?:글쎄(?:요)?[,，]?\s*)?(?:(?:좀|조금|약간)\s*)?그래(?:요|서요)?)[.! ]*$/u;
const specifiedAmount = /절반|반(?:만|\s*정도|\s*그릇|\s*컵|(?=(?:을|를)?\s*먹)|$)|평소(?:처럼|대로|만큼)|그대로|유지|(?:평소|전과|전이랑).{0,8}(?:같|비슷|차이\s*없)|정상|^(?:없(?:어요|습니다|음)?)[.!。]?$|(?:식욕|음수량|소변량|양)(?:이|가|은|는)?\s*없|덜|(?:더|적게|많이|조금|약간|충분히)\s*(?:먹|마시|마셨|마셔|보|봤|나|먹었)|줄|늘|감소|증가|적어|적었|많아|많았|못\s*(?:먹|마시|마셨|보|봤)|안\s*(?:먹|마시|마셨|보|봤|나)|거르|걸렀|\d+(?:[.,]\d+)?\s*(?:%|ml|mL|cc|g|kg|그램|밀리리터|컵|그릇|숟갈|숟가락|큰술|작은술|알|개)|(?:한|두|세|네|몇)\s*(?:컵|그릇|숟갈|숟가락|큰술|작은술)/u;

const vagueComparison = /^(?:(?:식사량|먹는\s*양|밥|양|물|음수량|활력|기운|경과|상태|증상|배변(?:\s*상태)?|소변\s*양)(?:은|는|이|가|을|를)?\s*)?(?:평소(?:랑|와|하고|보다)?\s*)?(?:(?:조금|좀|약간|많이)\s*)?(?:달라|달랐|달라졌|다릅|다른(?:데|\s*편)|다르|변했|바뀌었|변화가?\s*있)[가-힣]*(?:\s+보[가-힣]+)?[.! ]*$/u;
const opposingComparison = /같기도[^.!?]*?(?:다르|달라졌)기도|(?:다르|달라졌)기도[^.!?]*?같기도/u;
const vagueHistoryCondition = /^(?:상태|증상)(?:는|가|은|이)?\s*(?:(?:좀|조금|약간)\s*)?그래(?:요|서요)?[.!。]?$/u;
const vagueCondition = /^(?:(?:활력|기운|움직임|경과|상태)(?:은|는|이|가)?\s*)?(?:그럭저럭(?:이에요|이요|이었어요|요)?|그냥\s*그래(?:요|서요)?|그저\s*그래요)[.! ]*$/u;
const onsetAnswerTime = /(?:그저께|엊저녁|(?:지난|이번)\s*주말|[월화수목금토일]요일|\d{1,2}\s*월|\d{1,2}\s*일|\d{1,2}\s*시|\d{1,2}[/-]\d{1,2}|\d{1,2}:\d{2}|자정|정오|방금|진료\s*직후)/u;
const deniedOnsetTime = new RegExp(
  `(?:${observationDate.source}|${onsetAnswerTime.source})\\s*(?:부터|에)?(?:은|는|이|가)?\\s*(?:(?:시작한\\s*(?:건|게|것은)\\s*)?(?:아니|아닙|아닌)|시작하지\\s*않)`, 'u'
);
const comparisonTopics = [
  ['meal', /배고파|배고프|식사량|먹는\s*양|식욕|(?:^|\s)(?:밥|사료|식사)(?=[을를은는이가도\s]|$)/u],
  ['water', /음수|(?:^|\s)물(?=[을를은는이가도\s]|$)|마시|마셨|마셔/u],
  ['activity', /활력|기운|움직임/u],
  ['stool', /배변|대변|설사|(?:^|\s)변(?=[을를은는이가도\s]|$)/u],
  ['urine-amount', /배뇨|소변|오줌/u],
];
const asksMeaning = /^(?:무슨\s*(?:말|뜻)|무엇을\s*(?:물|묻)|뭘\s*(?:물|묻|말하)|어떤\s*(?:말|뜻)|다시\s*(?:말씀|설명))/u;
const historyTopic = /진단|병력|질환|수술|알레르기|앓/u;
const medicationTopic = /영양제|보조제|처방약|투약|복용|(?:^|\s)약(?=[을를은는이가도\s.!。]|$)/u;
const limbLocation = /다리|발|무릎|관절|골반|엉덩이|허리|등쪽|목|어깨|척추|전신|온몸|(?:왼|오른|양|앞|뒤)쪽/u;
const walkingEvidence = /절뚝|(?:잘|혼자|스스로|겨우|조금은|못|안)\s*(?:걷|걸어|걸었)|걸을\s*수\s*(?:있|없)|걷(?:지\s*못|지\s*않|기\s*(?:힘들|어렵)|어요|습니다)|걸어(?:요|다녀)|보행(?:은|이|에는)?\s*(?:가능|불가능|어렵|문제\s*없)|(?:못|안)\s*움직|움직이지\s*못/u;
const noAnswer = /^(?:없(?:어요|습니다|음)?)[.!。]?$/u;
const noFoodIntake = /먹지\s*(?:않았|않아|못했|못해)/u;

function hasSpecifiedAmount(value, topics, slotId) {
  const matchesAmount = text => specifiedAmount.test(text) || slotId === 'meal' && noFoodIntake.test(text);
  if (topics.length < 2) return matchesAmount(value);
  const mentions = topics.flatMap(([id,pattern]) =>
    [...value.matchAll(new RegExp(pattern.source,'gu'))].map(match => ({id,index:match.index})));
  mentions.sort((left,right) => left.index - right.index);
  const boundaries = mentions.filter(({id},position) => id !== mentions[position-1]?.id);
  return boundaries.some(({id,index},position) => id === slotId &&
    matchesAmount(value.slice(index,boundaries[position+1]?.index)));
}

const observationAnswerPattern = new RegExp(
  '^'+observationDate.source+'\\s*(?:에|이요|요|입니다|이에요|예요|였어요)?[.!。]?$', 'u'
);

function observationAnswerDate(value) {
  return value.match(observationAnswerPattern)?.groups.value.replace(dayTopic,'$1 ');
}

export function resolveQuestionAnswer(value, clarified = false, unknown = false, slot) {
  const history = slot?.id === 'history';
  const medication = slot?.id === 'meds';
  const tracksOnset = slot?.id.endsWith('-onset');
  const symptomCourse = /-course(?:-|$)/u.test(slot?.id ?? '');
  const topics = comparisonSlots.has(slot?.id) || history || medication || tracksOnset || symptomCourse
    ? comparisonTopics.filter(([,pattern]) => pattern.test(value)) : [];
  const symptom = slot?.id.match(/^([^-]+)-(?:count|onset|course|seen|appearance|blood|location|walking|amount|frequency)(?:-|$)/u)?.[1];
  const otherSymptom = symptom && symptomTypes.some(([id,,,pattern]) => id !== symptom && pattern.test(value));
  const dates = [...value.matchAll(mentionedDates)].map(([date]) => date);
  const otherPeriod = slot?.period && dates.some(date => !matchesCountPeriod(date,slot.period));
  const ambiguousObservation = slot?.id.includes('-seen-') && !observationAnswerDate(value.trim());
  const deniedOnsetSymptom = currentNegative[symptom]?.test(value) && !/시작|부터|처음/u.test(value);
  const mentionsTarget = tracksOnset && symptomTypes.some(type => type[0] === symptom && mentionsSymptom(type,value));
  const unrelatedOnset = tracksOnset && !mentionsTarget && !observationAnswerDate(value.trim()) &&
    (topics.length > 0 || medicationTopic.test(value) || historyTopic.test(value));
  const onsetCourse = tracksOnset && (value.match(courseChange) ?? value.match(symptomFrequencyChange));
  const beforeCourse = onsetCourse ? value.slice(0,onsetCourse.index) : '';
  const courseOnlyOnset = onsetCourse && !explicitOnsetBeforeCourse.test(beforeCourse);
  const ambiguousOnset = tracksOnset &&
    (courseOnlyOnset || deniedOnsetTime.test(value) || deniedOnsetSymptom || new Set(dates.map(dateKey)).size > 1 ||
      !dates.length && !onsetAnswerTime.test(value));
  const otherTopic = !tracksOnset && topics.length > 0 && (history ? !historyTopic.test(value) :
    medication ? !medicationTopic.test(value) : symptomCourse
      ? !symptomTypes.some(type => type[0] === symptom && mentionsSymptom(type,value))
      : topics.every(([id]) => id !== slot.id));
  const urineAmountOnly = slot?.id === 'urine-frequency' &&
    urineAmountTopic.test(value.trim()) && !urineFrequencyEvidence.test(value);
  const unrelatedMedicalReply = (history || medication) &&
    !(history ? historyTopic : medicationTopic).test(value) &&
    (Object.values(occurrenceBeforeCourse).some(pattern => pattern.test(value)) ||
      (history ? medicationTopic.test(value) : historyTopic.test(value)));
  const offTopic = otherSymptom || otherPeriod || otherTopic || urineAmountOnly || unrelatedOnset || unrelatedMedicalReply;
  const asksForExplanation = asksMeaning.test(value.trim());
  if (unknown || (!offTopic && !asksForExplanation && unknownAnswer.test(value))) return {answer:'모르겠어요',clarify:false};
  const countSymptom = slot?.id.includes('-count') && symptomTypes.find(([id]) => id === symptom);
  const validCount = countSymptom && (standaloneCountAnswer.test(value.trim()) ||
    [...value.matchAll(countMentions)].length === 1 && (
      shortCountReply.test(value.trim()) ||
      extractFields(value,symptomCountPatterns(symptom,countSymptom[3])).vomitCount.value !== null
    ));
  const detailReply = value.trim();
  const unrelatedVisitAnswer = (slot?.id === 'stool' && !stoolEvidence.test(detailReply) && !usualStool.test(detailReply) && !noAnswer.test(detailReply)) ||
    (slot?.id === 'exposure' && !foodChangeEvidence.test(detailReply) && !noAnswer.test(detailReply));
  const ambiguousLimbDetail = (slot?.id === 'limb-location' &&
    !limbLocation.test(detailReply) && !noAnswer.test(detailReply)) ||
    (slot?.id === 'limb-walking' && !walkingEvidence.test(detailReply));
  const tracksCourse = slot?.id === 'followup' || symptomCourse;
  const unrelatedActivity = (tracksCourse || history || medication) &&
    /^(?:(?:산책|놀이|운동)(?:을|를)?\s*했|(?:(?:오늘|어제|방금)(?:은|는|도)?\s*)?(?:동물\s*)?병원에\s*(?:왔|갔|다녀왔))(?:어요|습니다|다)[.!。]?$/u.test(detailReply);
  if (offTopic || asksForExplanation || /아마|어쩌면|추정|추측|것\s*같|거\s*같|확실하지|[?？]/u.test(value) || compactCountRange.test(value) || alternativeCount.test(value) ||
    (countSymptom && (uncertain.test(value) || ambiguousSymptomCount(value) || !validCount)) ||
    ((comparisonSlots.has(slot?.id) || tracksCourse) &&
      (vagueComparison.test(detailReply) || opposingComparison.test(detailReply))) ||
    (slot?.id === 'urine-frequency' && vagueComparison.test(value.trim().replace(urineFrequencyTopic,''))) ||
    ((slot?.id === 'activity' || tracksCourse) && vagueCondition.test(value.trim())) ||
    (amountSlots.has(slot?.id) && !hasSpecifiedAmount(value.trim(),topics,slot.id)) ||
    ((slot?.id === 'history' || slot?.id === 'meds') && vagueMedicalReply.test(value.trim())) ||
    (history && (vagueCondition.test(detailReply) || vagueHistoryCondition.test(detailReply))) ||
    ambiguousOnset || ambiguousObservation || ambiguousLimbDetail || unrelatedVisitAnswer || unrelatedActivity ||
    /^(?:그냥|글쎄요?|네|아니요|좀|조금)[.! ]*$/u.test(value.trim())) {
    return clarified ? {answer:'모르겠어요',clarify:false} : {answer:'',clarify:true};
  }
  return {answer:value.trim(),clarify:false};
}

export function intakeQuestions(input) {
  if (input.questionVersion === QUESTION_VERSION) {
    const slots = questionState(input);
    // Saved records can contain answer keys from before dates were qualified.
    const matchesAnswers = slots => Object.keys(input.answers).every(id => slots.some(slot => slot.id === id));
    if (input.draft && (!matchesAnswers(slots) || slots.some(slot => slot.required && !slot.answer))) {
      const previousScoping = questionState(input, {legacySymptomScoping:true});
      if (matchesAnswers(previousScoping) && previousScoping.every(slot => !slot.required || slot.answer)) {
        return previousScoping;
      }
      const previousActivityTimes = questionState(input, {legacyActivityTimes:true});
      if (matchesAnswers(previousActivityTimes) && previousActivityTimes.every(slot => !slot.required || slot.answer)) {
        return previousActivityTimes;
      }
    }
    if (input.draft && slots.some(slot => slot.required && !slot.answer &&
      intervalPeriod.test(slot.period ?? ''))) {
      const previousIntervals = questionState(input, {legacyIntervalObservations:true});
      if (matchesAnswers(previousIntervals) && previousIntervals.every(slot => !slot.required || slot.answer)) {
        return previousIntervals;
      }
    }
    if (input.draft && !matchesAnswers(slots)) {
      const previousObservationBoundaries = questionState(input, {legacyObservationBoundaries:true});
      if (matchesAnswers(previousObservationBoundaries)) return previousObservationBoundaries;
      const previousCarriedObservation = questionState(input, {legacyCarryObservation:true});
      if (matchesAnswers(previousCarriedObservation)) return previousCarriedObservation;
      const previousVomitTotal = questionState(input, {legacyNamedVomitTotal:true});
      if (matchesAnswers(previousVomitTotal)) return previousVomitTotal;
      const previousFirstObservationCount = questionState(input, {legacyFirstObservationCount:true});
      if (matchesAnswers(previousFirstObservationCount)) return previousFirstObservationCount;
      const previousRelativeFollowup = questionState(input, {legacyRelativeFollowup:true});
      if (matchesAnswers(previousRelativeFollowup)) return previousRelativeFollowup;
      const previousOrdinalAndEach = questionState(input, {legacyOrdinalAndEach:true});
      if (matchesAnswers(previousOrdinalAndEach)) return previousOrdinalAndEach;
      const previousWeekQualifier = questionState(input, {legacyWeekQualifier:true});
      if (matchesAnswers(previousWeekQualifier)) return previousWeekQualifier;
      const previousTimeJoins = questionState(input, {legacySplitTimeJoins:true});
      if (matchesAnswers(previousTimeJoins)) return previousTimeJoins;
      const previousQualifiedObservation = questionState(input, {legacyQualifiedObservation:true});
      if (matchesAnswers(previousQualifiedObservation)) return previousQualifiedObservation;
      const previousVomitTopic = questionState(input, {legacyVomitTopic:true});
      if (matchesAnswers(previousVomitTopic)) return previousVomitTopic;
      const previousRecurrences = questionState(input, {legacyRecurrences:true});
      if (matchesAnswers(previousRecurrences)) return previousRecurrences;
      const previousDatedEpisodes = questionState(input, {legacyDatedEpisodes:true});
      if (matchesAnswers(previousDatedEpisodes)) return previousDatedEpisodes;
      const previousElliptic = questionState(input, {legacyEllipticCounts:true});
      if (matchesAnswers(previousElliptic)) return previousElliptic;
      const previousClock = questionState(input, {legacyNumericClock:true});
      if (matchesAnswers(previousClock)) return previousClock;
      const previousUncertainCount = questionState(input, {legacyUncertainCount:true});
      if (matchesAnswers(previousUncertainCount)) return previousUncertainCount;
      const previousCountAndOnset = questionState(input, {legacyCountAndOnset:true});
      if (matchesAnswers(previousCountAndOnset)) return previousCountAndOnset;
      const previousElapsed = questionState(input, {legacyElapsedObservation:true});
      if (matchesAnswers(previousElapsed)) return previousElapsed;
      const previousTimeLists = questionState(input, {legacyTimeLists:true});
      if (matchesAnswers(previousTimeLists)) return previousTimeLists;
      const previousMealTimes = questionState(input, {legacyMealRelativeTime:true});
      if (matchesAnswers(previousMealTimes)) return previousMealTimes;
      const previousEpisodeContext = questionState(input, {legacyEpisodeContext:true});
      if (matchesAnswers(previousEpisodeContext)) return previousEpisodeContext;
      const previousRecentObservation = questionState(input, {legacyRecentObservation:true});
      if (matchesAnswers(previousRecentObservation)) return previousRecentObservation;
      const previousNamedTimes = questionState(input, {legacyNamedTimes:true});
      if (matchesAnswers(previousNamedTimes)) return previousNamedTimes;
      const previousCompound = questionState(input, {legacyCompound:true});
      if (matchesAnswers(previousCompound)) return previousCompound;
      const previous = questionState(input, {legacyWeekdays:true});
      if (matchesAnswers(previous)) return previous;
      const legacyShared = questionState(input, {legacySharedDates:true});
      if (matchesAnswers(legacyShared)) return legacyShared;
      const legacy = questionState(input, {legacyDates:true});
      if (matchesAnswers(legacy)) return legacy;
      return questionState(input, {legacyDates:true,legacySharedDates:true});
    }
    return slots;
  }
  return questions(input.category,input.complaint,input.visitType,input.answers)
    .map(slot => ({...slot,answer:input.answers[slot.id]?.trim() || '',status:''}));
}
export function displayAnswer(slot) {
  if (!slot.answer || slot.status === 'unknown') return '미확인'+(slot.answer ? ' ('+slot.answer+')' : '');
  return slot.answer+(slot.status === 'corrected' ? ' (보호자 정정)' : '');
}

export function assess(complaint='', answers={}, risks={}) {
  const text=[complaint,...Object.values(answers)].join('\n');
  // Conservative lexical flags are candidates, never automated triage or a negative clearance.
  return RISKS.flatMap(r => risks[r.id]==='yes' ? [{id:r.id,label:r.label,source:'보호자 직접 선택',level:'contact'}] : risks[r.id]==='unsure' ? [{id:r.id,label:r.label,source:'보호자 확인 필요',level:'uncertain'}] : r.pattern.test(text) ? [{id:r.id,label:r.label,source:'원문 키워드 후보 · 부정·과거 표현 포함 가능',level:'candidate'}] : []);
}
export function draft(input) {
  const pet=PETS.find(p=>p.id===input.petId);
  const qs=intakeQuestions(input);
  const answer=id=>input.answers[id]?.trim() || '미확인';
  const flags=assess(input.complaint,input.answers,input.risks);
  const missing=qs.filter(x=>!x.answer || x.status==='unknown' || (!x.status && /^(모름|모르겠|미확인|잘 모르)/.test(x.answer))).map(x=>x.label);
  const lines=qs.map(x=>`${x.label} ${displayAnswer(x)}`);
  const timeline = input.questionVersion === QUESTION_VERSION
    ? qs.filter(slot=>/-(?:onset|course|count|seen)(?:-|$)/.test(slot.id)).map(slot=>({label:slot.label,text:displayAnswer(slot)}))
    : [{label:'시작',text:answer('onset')},{label:'경과',text:answer('course')}];
  const hpi=`[보호자 보고 · 수의사 검토 전 초안]\n${pet.name} / ${pet.species} / ${input.visitType==='return'?'재진':'초진'}\n주호소: ${input.complaint}\n${lines.join('\n')}\n위험 징후: ${flags.length?flags.map(x=>`${x.label} (${x.source})`).join('; '):'체크리스트상 모두 아니요. 응급 상태 배제를 의미하지 않음.'}\n누락·불확실: ${missing.join('; ') || '추가 문진으로 재확인 필요'}`;
  return {engine:ENGINE_VERSION,hpi,soapS:`S (Subjective, 보호자 진술만)\n${hpi}\nO/A/P: 본 도구에서 생성하지 않음.`,problems:[input.complaint],timeline,meds:answer('meds'),history:answer('history'),missing,flags};
}
export function validateIntake(v) {
  if(!v || typeof v!=='object' || Array.isArray(v)) return '잘못된 요청입니다.';
  if(v.finalConfirm!==true) return '입력 내용 최종 확인이 필요합니다.';
  if(v.synthetic!==true) return '가상 데이터 사용 확인이 필요합니다.';
  if(!PETS.some(p=>p.id===v.petId) || !CATEGORIES.some(c=>c.id===v.category) || !['first','return'].includes(v.visitType)) return '환자·증상·방문 유형을 확인해 주세요.';
  if(typeof v.complaint!=='string' || !v.complaint.trim() || v.complaint.length>3000) return '주호소를 1~3,000자로 입력해 주세요.';
  if(!v.consents || v.consents.privacy!==true || v.consents.version!==CONSENT_VERSION || typeof v.consents.voice!=='boolean' || typeof v.consents.retainAudio!=='boolean') return '필수 개인정보 동의와 동의 버전을 확인해 주세요.';
  if(v.consents.retainAudio && !v.consents.voice) return '음성 원본 보관에는 음성 처리 동의가 먼저 필요합니다.';
  if(!v.answers || Array.isArray(v.answers) || typeof v.answers!=='object') return '후속 질문에 답해 주세요.';
  const values=[v.complaint,...Object.values(v.answers)];
  if(values.some(x=>typeof x==='string' && /(?:01[016789][ -]?\d{3,4}[ -]?\d{4}|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|\b\d{6}-[1-4]\d{6}\b)/i.test(x))) return '전화번호·이메일·주민등록번호 등 개인정보를 지우고 가상 내용만 입력해 주세요.';
  if(v.questionVersion !== undefined && v.questionVersion !== QUESTION_VERSION) return '질문 버전을 확인해 주세요.';
  if(v.questionVersion === QUESTION_VERSION && (!Array.isArray(v.categories) ||
    !v.categories.includes(v.category) || v.categories.length > CATEGORIES.length ||
    new Set(v.categories).size !== v.categories.length || v.categories.some(id=>!CATEGORIES.some(c=>c.id===id))))
    return '선택한 증상을 확인해 주세요.';
  if(v.questionVersion === QUESTION_VERSION && v.symptomSelections !== undefined &&
    (!Array.isArray(v.symptomSelections) || v.symptomSelections.length > SELECTABLE_SYMPTOMS.length ||
      new Set(v.symptomSelections).size !== v.symptomSelections.length ||
      v.symptomSelections.some(id=>!SELECTABLE_SYMPTOMS.some(item=>item.id===id && v.categories.includes(item.category)))))
    return '선택한 하위 증상을 확인해 주세요.';
  if(Object.values(v.answers).some(a=>typeof a!=='string'||a.length>1200)) return '답변 형식이나 길이를 확인해 주세요.';
  if(v.questionVersion === QUESTION_VERSION && v.corrections !== undefined &&
    (!Array.isArray(v.corrections) || v.corrections.some(id=>typeof id!=='string')))
    return '정정한 답변을 확인해 주세요.';
  const qs=v.questionVersion === QUESTION_VERSION ? questionState(v) : intakeQuestions(v);
  const allowed=new Set(qs.map(q=>q.id));
  if(v.questionVersion === QUESTION_VERSION && v.corrections &&
    (new Set(v.corrections).size !== v.corrections.length || v.corrections.some(id=>!allowed.has(id))))
    return '정정한 답변을 확인해 주세요.';
  if(Object.keys(v.answers).some(k=>!allowed.has(k))) return '답변 형식이나 길이를 확인해 주세요.';
  if(qs.some(q=>q.dateConflict)) return '같은 증상의 관찰일이 겹칩니다. 관찰 시점을 다시 확인해 주세요.';
  if(qs.some(q=>(v.questionVersion === undefined || q.required) && !q.answer)) return '모든 후속 질문에 답해 주세요. 모르면 “모름”으로 입력할 수 있습니다.';
  if(v.questionVersion === QUESTION_VERSION && qs.some(q => q.answer && q.id.includes('-count') &&
    resolveQuestionAnswer(q.answer,false,false,q).clarify)) return '횟수 후속 질문에는 정확한 횟수나 모름으로 답해 주세요.';
  if(v.questionVersion === QUESTION_VERSION && qs.some(q => q.answer && q.id.endsWith('-onset') &&
    resolveQuestionAnswer(q.answer,false,false,q).clarify)) return '시작 시점 후속 질문에는 날짜나 시간대 또는 모름으로 답해 주세요.';
  if(v.questionVersion === QUESTION_VERSION && qs.some(q => amountSlots.has(q.id) && q.answer &&
    resolveQuestionAnswer(q.answer,false,false,q).clarify)) return '양을 묻는 후속 질문에는 관찰한 양·평소와의 비교 또는 모름으로 답해 주세요.';
  if(v.questionVersion === QUESTION_VERSION && qs.some(q => q.id === 'history' && q.answer &&
    resolveQuestionAnswer(q.answer,false,false,q).clarify)) return '병력 후속 질문에는 진단받은 질환의 이름·없음 또는 모름으로 답해 주세요.';
  if(v.questionVersion === QUESTION_VERSION && qs.some(q => q.answer &&
    resolveQuestionAnswer(q.answer,false,false,q).clarify)) return '후속 질문에 해당하는 답변이나 모름으로 답해 주세요.';
  if(!v.risks || RISKS.some(r=>!['yes','no','unsure'].includes(v.risks[r.id]))) return '위험 징후 항목을 모두 확인해 주세요.';
  if(v.audio && (!v.consents.voice || !v.consents.retainAudio)) return '별도 동의 없는 음성 저장은 허용되지 않습니다.';
  if(v.audio && (!['audio/webm','audio/ogg','audio/mp4'].includes(v.audio.type) || typeof v.audio.base64!=='string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(v.audio.base64) || v.audio.base64.length>1400000)) return '음성 형식 또는 크기를 확인해 주세요. 최대 약 1MB입니다.';
  if(v.audio){
    let bytes;
    try { bytes = atob(v.audio.base64); } catch { return '음성 파일을 읽을 수 없습니다.'; }
    const valid = v.audio.type === 'audio/webm' ? bytes.startsWith('\x1a\x45\xdf\xa3')
      : v.audio.type === 'audio/ogg' ? bytes.startsWith('OggS') : bytes.slice(4,8) === 'ftyp';
    if(!valid || bytes.length>1000000) return '음성 파일 형식 또는 크기가 올바르지 않습니다.';
  }
  return null;
}
