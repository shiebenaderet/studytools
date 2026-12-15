#!/usr/bin/env node
var core = require('./question-export-core.js');

var failures = [];
function eq(name, got, want) {
  if (got !== want) {
    failures.push(name + '\n  got:  ' + JSON.stringify(got) + '\n  want: ' + JSON.stringify(want));
  }
}
function deepEq(name, got, want) {
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    failures.push(name + '\n  got:  ' + JSON.stringify(got) + '\n  want: ' + JSON.stringify(want));
  }
}

// === TASK 1: csvField + toCsv ===
eq('csvField hello', core.csvField('hello'), '"hello"');
eq('csvField a,b', core.csvField('a,b'), '"a,b"');
eq('csvField internal quotes', core.csvField('say "hi"'), '"say ""hi"""');
eq('csvField number', core.csvField(2), '"2"');
eq('csvField null', core.csvField(null), '""');
eq('toCsv basic', core.toCsv([['A','B'],['1','x,y']]), '"A","B"\r\n"1","x,y"\r\n');

// === TASK 2: normalizeQuestions ===
var t2config = {
  practiceQuestions: [
    { question: 'Good?', options: ['a','b','c','d'], correct: 2, topic: 'T1' },
    { question: 'No options', correct: 0 },
    { question: 'Out of range', options: ['a','b'], correct: 5, topic: 'T1' }
  ]
};
var t2 = core.normalizeQuestions(t2config);
eq('normalize length', t2.length, 1);
eq('normalize id', t2[0].id, 0);
eq('normalize correctIndex', t2[0].correctIndex, 2);
eq('normalize topic', t2[0].topic, 'T1');
deepEq('normalize options', t2[0].options, ['a','b','c','d']);

// === TASK 3: formatBlooket ===
var t3 = core.formatBlooket([{ id:0, question:'What, then?', options:['o0','o1','o2','o3'], correctIndex:1, topic:'T' }]);
var t3lines = t3.replace(/\r\n$/, '').split('\r\n');
eq('blooket header', t3lines[0], '"Question #","Question Text","Answer 1","Answer 2","Answer 3","Answer 4","Time Limit (sec)","Correct Answer(s)"');
eq('blooket data', t3lines[1], '"1","What, then?","o0","o1","o2","o3","20","2"');

// === TASK 4: formatGimkit ===
var t4 = core.formatGimkit([{ id:0, question:'What, then?', options:['o0','o1','o2','o3'], correctIndex:1, topic:'T' }]);
var t4lines = t4.replace(/\r\n$/, '').split('\r\n');
eq('gimkit header', t4lines[0], '"Question","Correct Answer","Incorrect Answer 1","Incorrect Answer 2","Incorrect Answer 3"');
eq('gimkit data', t4lines[1], '"What, then?","o1","o0","o2","o3"');

// === TASK 5: round-trip integration against real Civil War data ===
var fs = require('fs');
var path = require('path');

function parseCsv(text) {
  var rows = [], row = [], field = '', i = 0, inQ = false, QUOTE = '"';
  while (i < text.length) {
    var ch = text[i];
    if (inQ) {
      if (ch === QUOTE) { if (text[i+1] === QUOTE) { field += QUOTE; i += 2; continue; } inQ = false; i++; continue; }
      field += ch; i++; continue;
    }
    if (ch === QUOTE) { inQ = true; i++; continue; }
    if (ch === ',') { row.push(field); field = ''; i++; continue; }
    if (ch === '\r') { i++; continue; }
    if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; i++; continue; }
    field += ch; i++;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter(function (r) { return r.length > 1 || r[0] !== ''; });
}

var cwPath = path.join(__dirname, '..', '..', 'units', 'civil-war', 'config.json');
var cwConfig = JSON.parse(fs.readFileSync(cwPath, 'utf8'));
var cwQuestions = core.normalizeQuestions(cwConfig);
eq('civil-war normalized length', cwQuestions.length, 63);

var blooketRows = parseCsv(core.formatBlooket(cwQuestions));
eq('blooket row count', blooketRows.length, 64);
cwQuestions.forEach(function (q, i) {
  var row = blooketRows[i + 1];
  var correctNum = parseInt(row[7], 10); // Correct Answer(s) column
  // answer columns are indices 2..5 (Answer 1..4)
  var picked = row[2 + (correctNum - 1)];
  eq('blooket roundtrip q' + i, picked, q.options[q.correctIndex]);
});

var gimkitRows = parseCsv(core.formatGimkit(cwQuestions));
eq('gimkit row count', gimkitRows.length, 64);
cwQuestions.forEach(function (q, i) {
  var row = gimkitRows[i + 1];
  eq('gimkit roundtrip q' + i, row[1], q.options[q.correctIndex]); // Correct Answer column
});

// === TASK 1 (new): pickDistractors + defaultShuffle ===
var identityShuffle = function (a) { return a.slice(); };
var pdItems = [
  {value:'a',category:'C1'},{value:'b',category:'C1'},{value:'c',category:'C1'},{value:'d',category:'C1'},
  {value:'x',category:'C2'},{value:'y',category:'C2'}
];
var pd1 = core.pickDistractors(pdItems, 'a', 'C1', 3, identityShuffle);
eq('pickDistractors C1 length', pd1.length, 3);
deepEq('pickDistractors C1 values', pd1, ['b','c','d']);
eq('pickDistractors C1 excludes correct', pd1.indexOf('a'), -1);
var pd2 = core.pickDistractors(pdItems, 'x', 'C2', 3, identityShuffle);
eq('pickDistractors C2 length', pd2.length, 3);
eq('pickDistractors C2 excludes correct', pd2.indexOf('x'), -1);
eq('pickDistractors C2 unique', new Set(pd2).size, 3);

// === TASK 2 (new): normalizeFib ===
var fibCfg = {
  fillInBlankSentences: [
    { sentence: '_____ is one.', answer: 'alpha', category: 'G1' },
    { sentence: '_____ is two.', answer: 'beta', category: 'G1' },
    { sentence: '_____ is three.', answer: 'gamma', category: 'G1' },
    { sentence: '_____ is four.', answer: 'delta', category: 'G1' }
  ]
};
var fib = core.normalizeFib(fibCfg, identityShuffle);
eq('normalizeFib length', fib.length, 4);
eq('normalizeFib question', fib[0].question, '_____ is one.');
eq('normalizeFib topic', fib[0].topic, 'G1');
eq('normalizeFib correct value', fib[0].options[fib[0].correctIndex], 'alpha');
eq('normalizeFib options length', fib[0].options.length, 4);
eq('normalizeFib options unique', new Set(fib[0].options).size, 4);

// === TASK 3 (new): normalizeVocab ===
var vocabCfg = {
  vocabulary: [
    { term: 'aterm', definition: 'adef', category: 'V1' },
    { term: 'bterm', definition: 'bdef', category: 'V1' },
    { term: 'cterm', definition: 'cdef', category: 'V1' },
    { term: 'dterm', definition: 'ddef', category: 'V1' },
    { term: 'eterm', definition: 'edef', category: 'V1', tier: 'encounter' }
  ]
};
var vocabDT = core.normalizeVocab(vocabCfg, { direction: 'definition-term', includeEncounter: false }, identityShuffle);
eq('normalizeVocab DT length', vocabDT.length, 4);
eq('normalizeVocab DT question', vocabDT[0].question, 'adef');
eq('normalizeVocab DT correct', vocabDT[0].options[vocabDT[0].correctIndex], 'aterm');
eq('normalizeVocab DT topic', vocabDT[0].topic, 'V1');
var vocabTD = core.normalizeVocab(vocabCfg, { direction: 'term-definition', includeEncounter: false }, identityShuffle);
eq('normalizeVocab TD question', vocabTD[0].question, 'aterm');
eq('normalizeVocab TD correct', vocabTD[0].options[vocabTD[0].correctIndex], 'adef');
var vocabEnc = core.normalizeVocab(vocabCfg, { direction: 'definition-term', includeEncounter: true }, identityShuffle);
eq('normalizeVocab includeEncounter length', vocabEnc.length, 5);

// === TASK 4 (new): formatGimkitTyped ===
var typedQ = [{ id:0, question:'_____ is one.', options:['alpha','b','c','d'], correctIndex:0, topic:'G1' }];
var typedCsv = core.formatGimkitTyped(typedQ);
var typedLines = typedCsv.replace(/\r\n$/, '').split('\r\n');
eq('formatGimkitTyped header', typedLines[0], '"Question","Answer"');
eq('formatGimkitTyped data', typedLines[1], '"_____ is one.","alpha"');
eq('formatGimkitTyped col count', typedLines[1].split('","').length, 2);

// === TASK 5 (new): integration over real Civil War data ===
var cfgReal = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'units', 'civil-war', 'config.json'), 'utf8'));
var fibReal = core.normalizeFib(cfgReal);
eq('real fib count', fibReal.length, 15);
var fibBad = 0; fibReal.forEach(function (q) { if (q.options[q.correctIndex] == null || q.options.indexOf(q.options[q.correctIndex]) === -1) fibBad++; });
eq('real fib correct present', fibBad, 0);
eq('real typed cols', core.formatGimkitTyped(fibReal).trim().split('\r\n')[1].split('","').length, 2);
var vocabReal = core.normalizeVocab(cfgReal, { direction: 'definition-term', includeEncounter: false });
eq('real vocab mustknow only', vocabReal.length, 47);
var vocabAll = core.normalizeVocab(cfgReal, { direction: 'definition-term', includeEncounter: true });
eq('real vocab all', vocabAll.length, 70);

// xmlEscape
eq('xml &', core.xmlEscape('a & b'), 'a &amp; b');
eq('xml <', core.xmlEscape('1 < 2'), '1 &lt; 2');
eq('xml >', core.xmlEscape('b > a'), 'b &gt; a');
eq('xml "', core.xmlEscape('say "hi"'), 'say &quot;hi&quot;');
eq("xml '", core.xmlEscape("it's"), 'it&apos;s');
eq('xml null', core.xmlEscape(null), '');
eq('xml number', core.xmlEscape(42), '42');

// slugify
eq('slug basic', core.slugify('Civil War'), 'civil-war');
eq('slug strip', core.slugify('  Civil  War!! '), 'civil-war');
eq('slug unicode', core.slugify('Café & Crémes'), 'cafe-cremes');
eq('slug already', core.slugify('civil-war-vocab'), 'civil-war-vocab');
eq('slug empty', core.slugify(''), 'untitled');

// renderMCItem
var mcQ = { id: 0, question: 'Which is true?', options: ['A & a', 'B', 'C', 'D'], correctIndex: 1, topic: 'T' };
var mcXml = core.renderMCItem(mcQ, 1);
eq('mc has item ident', /<item ident="q1"/.test(mcXml), true);
eq('mc has question_type', /<fieldlabel>question_type<\/fieldlabel>\s*<fieldentry>multiple_choice_question<\/fieldentry>/.test(mcXml), true);
eq('mc has points_possible 100', /<fieldlabel>points_possible<\/fieldlabel>\s*<fieldentry>100<\/fieldentry>/.test(mcXml), true);
eq('mc has 4 named labels', (mcXml.match(/<response_label ident="q1_a[0-3]"/g) || []).length, 4);
eq('mc no numeric ident', /<response_label ident="[0-9]+"/.test(mcXml), false);
eq('mc varequal points at q1_a1', /<varequal[^>]*>q1_a1<\/varequal>/.test(mcXml), true);
eq('mc maxvalue 100', /maxvalue="100"/.test(mcXml), true);
eq('mc setvar 100', /<setvar[^>]*>100<\/setvar>/.test(mcXml), true);
eq('mc escapes &', mcXml.indexOf('A &amp; a') >= 0, true);
eq('mc question text escaped', mcXml.indexOf('Which is true?') >= 0, true);

// renderShortAnswerItem
var saQ = { id: 0, question: '_____ is one.', _accepted: ['alpha', 'Alpha'], options: ['alpha','','',''], correctIndex: 0, topic: 'T' };
var saXml = core.renderShortAnswerItem(saQ, 2);
eq('sa item ident', /<item ident="q2"/.test(saXml), true);
eq('sa qtype short_answer', /<fieldentry>short_answer_question<\/fieldentry>/.test(saXml), true);
eq('sa points 100', /<fieldlabel>points_possible<\/fieldlabel>\s*<fieldentry>100<\/fieldentry>/.test(saXml), true);
eq('sa response_str + render_fib', /<response_str[\s\S]*<render_fib/.test(saXml), true);
eq('sa case insensitive flag', (saXml.match(/case="No"/g) || []).length, 2);
eq('sa has alpha answer', saXml.indexOf('>alpha</') >= 0, true);
eq('sa has Alpha answer', saXml.indexOf('>Alpha</') >= 0, true);

// renderEssayItem
var esQ = { id: 0, question: 'How did geography shape the North & South?', _essay: { keyTerms: ['sectionalism', 'Cotton Kingdom'], sentenceStarters: ['Geography pushed...', 'In the North...'] }, options: [], correctIndex: -1, topic: 'T' };
var esXml = core.renderEssayItem(esQ, 3);
eq('essay item ident', /<item ident="q3"/.test(esXml), true);
eq('essay qtype', /<fieldentry>essay_question<\/fieldentry>/.test(esXml), true);
eq('essay points 100', /<fieldlabel>points_possible<\/fieldlabel>\s*<fieldentry>100<\/fieldentry>/.test(esXml), true);
eq('essay response_str + render_fib', /<response_str[\s\S]*<render_fib/.test(esXml), true);
eq('essay no respcondition', /<respcondition/.test(esXml), false);
// The stem is HTML so Canvas keeps the parts apart: a bold, larger question,
// a labeled line of key terms, and the starters as a list.
function unXml(v) { return v.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&'); }
var esHtml = unXml((esXml.match(/<mattext texttype="text\/html">([^<]*)<\/mattext>/) || [])[1] || '');
eq('essay stem is html, not plain text', /<mattext texttype="text\/plain">/.test(esXml), false);
eq('essay stem html is escaped inside the xml', /<mattext texttype="text\/html">&lt;p&gt;/.test(esXml), true);
eq('essay question is bold and one size up', esHtml.indexOf('<p><span style="font-size: 14pt;"><strong>How did geography shape the North &amp; South?</strong></span></p>') === 0, true);
eq('essay length target sits under the question', esHtml.indexOf('</strong></span></p><p>&#9989; Aim for three to four sentences.</p><hr/>') > 0, true);
eq('essay key terms are Words to Use, as on the handouts', esHtml.indexOf('<hr/><p><strong>Words to Use:</strong> sectionalism, Cotton Kingdom</p>') >= 0, true);
eq('essay starters get a bold label', esHtml.indexOf('<p><strong>Sentence Starters:</strong></p>') >= 0, true);
eq('essay starters are a list', esHtml.indexOf('<ul><li>Geography pushed...</li><li>In the North...</li></ul>') >= 0, true);
eq('essay drops the old labels', /Key terms to consider|Suggested sentence starters/.test(esHtml), false);
var esLabeled = unXml((core.renderEssayItem({ id: 0, question: 'Q?', _essay: { keyTerms: [], sentenceStarters: ['It failed because ___.', 'One weakness was __, so ___.'], starterLabels: ['Answer', 'Evidence'] }, options: [], correctIndex: -1 }, 1).match(/<mattext texttype="text\/html">([^<]*)<\/mattext>/) || [])[1]);
eq('essay starters show their job when the unit names it', esLabeled.indexOf('<li><strong>Answer:</strong> It failed because ______.</li><li><strong>Evidence:</strong> One weakness was ______, so ______.</li>') >= 0, true);
var esMislabeled = unXml((core.renderEssayItem({ id: 0, question: 'Q?', _essay: { keyTerms: [], sentenceStarters: ['A ___.', 'B ___.'], starterLabels: ['Answer'] }, options: [], correctIndex: -1 }, 1).match(/<mattext texttype="text\/html">([^<]*)<\/mattext>/) || [])[1]);
eq('essay labels are left off when they do not line up with the starters', esMislabeled.indexOf('<li>A ______.</li><li>B ______.</li>') >= 0, true);
eq('essay with no key terms or starters is just the question', unXml((core.renderEssayItem({ id: 0, question: 'Q?', _essay: { keyTerms: [], sentenceStarters: [] }, options: [], correctIndex: -1 }, 1).match(/<mattext texttype="text\/html">([^<]*)<\/mattext>/) || [])[1]), '<p><span style="font-size: 14pt;"><strong>Q?</strong></span></p><p>&#9989; Aim for three to four sentences.</p>');
eq('essay no rubric word', esXml.toLowerCase().indexOf('rubric') === -1, true);
eq('essay no exemplar', esXml.indexOf('exemplar') === -1, true);

// buildCanvasPackage MC
var bcMcQ = { id: 0, question: 'Which is true?', options: ['A','B','C','D'], correctIndex: 1, topic: 'T' };
var pkgMc = core.buildCanvasPackage([bcMcQ], { title: 'Test Quiz', maxAttempts: 1, unitId: 'civil-war', source: 'practice' });
eq('pkg has assessmentId', pkgMc.assessmentId, 'civil-war-practice');
eq('pkg fileMap has manifest', !!pkgMc.fileMap['imsmanifest.xml'], true);
eq('pkg fileMap has assessment xml', !!pkgMc.fileMap['civil-war-practice/civil-war-practice.xml'], true);
eq('manifest schemaversion 1.1.3', pkgMc.fileMap['imsmanifest.xml'].indexOf('<schemaversion>1.1.3</schemaversion>') >= 0, true);
eq('manifest hybrid type', pkgMc.fileMap['imsmanifest.xml'].indexOf('imsqti_xmlv1p2/imscc_xmlv1p1/assessment') >= 0, true);
eq('manifest namespace imsccv1p1', pkgMc.fileMap['imsmanifest.xml'].indexOf('imsccv1p1') >= 0, true);
eq('manifest has organizations', /<organizations\s*\/>|<organizations>\s*<\/organizations>/.test(pkgMc.fileMap['imsmanifest.xml']), true);
eq('manifest file href matches', pkgMc.fileMap['imsmanifest.xml'].indexOf('civil-war-practice/civil-war-practice.xml') >= 0, true);
eq('assessment ident matches', pkgMc.fileMap['civil-war-practice/civil-war-practice.xml'].indexOf('<assessment ident="civil-war-practice"') >= 0, true);
eq('assessment title is escaped', pkgMc.fileMap['civil-war-practice/civil-war-practice.xml'].indexOf('title="Test Quiz"') >= 0, true);
eq('assessment cc_maxattempts', pkgMc.fileMap['civil-war-practice/civil-war-practice.xml'].indexOf('<fieldentry>1</fieldentry>') >= 0, true);

// FIB short_answer wiring: buildCanvasPackage sets _accepted from correct option
var bcFibQ = { id: 0, question: 'X is _____', options: ['alpha','b','c','d'], correctIndex: 0, topic: 'T' };
var pkgFib = core.buildCanvasPackage([bcFibQ], { title: 'F', maxAttempts: 1, unitId: 'civil-war', source: 'fib' });
eq('fib uses short_answer', pkgFib.fileMap['civil-war-fib/civil-war-fib.xml'].indexOf('short_answer_question') >= 0, true);
eq('fib accepted = correct option', pkgFib.fileMap['civil-war-fib/civil-war-fib.xml'].indexOf('>alpha</varequal>') >= 0, true);

// Essay wiring
var bcEsQ = { id: 0, question: 'Q?', _essay: { keyTerms: [], sentenceStarters: [] }, options: [], correctIndex: -1, topic: 'T' };
var pkgEss = core.buildCanvasPackage([bcEsQ], { title: 'E', maxAttempts: 2, unitId: 'civil-war', source: 'shortAnswer' });
eq('essay assessment id', pkgEss.assessmentId, 'civil-war-shortanswer');
eq('essay cc_maxattempts 2', pkgEss.fileMap['civil-war-shortanswer/civil-war-shortanswer.xml'].indexOf('<fieldentry>2</fieldentry>') >= 0, true);
eq('essay uses essay_question', pkgEss.fileMap['civil-war-shortanswer/civil-war-shortanswer.xml'].indexOf('essay_question') >= 0, true);

// validateForCanvas
function vqMC(opts) { return Object.assign({ id:0, question:'Q', options:['a','b','c','d'], correctIndex:0, topic:'T' }, opts || {}); }
var vOk = core.validateForCanvas([vqMC()], { title: 'Hello', source: 'practice', unitId: 'u' });
eq('validate ok', vOk.ok, true);
eq('validate no errors', vOk.errors.length, 0);
var vNoTitle = core.validateForCanvas([vqMC()], { title: '   ', source: 'practice', unitId: 'u' });
eq('validate no title fails', vNoTitle.ok, false);
eq('validate no title rule', vNoTitle.errors.some(function (e) { return e.ruleId === 'title-present'; }), true);
var vNoQ = core.validateForCanvas([], { title: 'X', source: 'practice', unitId: 'u' });
eq('validate empty fails', vNoQ.ok, false);
eq('validate empty rule', vNoQ.errors.some(function (e) { return e.ruleId === 'at-least-one-selected'; }), true);
var vBadMc = core.validateForCanvas([vqMC({ correctIndex: -1 })], { title: 'X', source: 'practice', unitId: 'u' });
eq('validate mc no correct', vBadMc.errors.some(function (e) { return e.ruleId === 'mc-has-correct'; }), true);
var vBadSA = core.validateForCanvas([{ id:0, question:'Q', options:['','b','c','d'], correctIndex:0, topic:'T' }], { title:'X', source:'fib', unitId:'u' });
eq('validate short_answer needs answer', vBadSA.errors.some(function (e) { return e.ruleId === 'short-answer-has-accepted'; }), true);

// selfCheckPackage on real civil-war data, every source
var cfgRealCw = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'units', 'civil-war', 'config.json'), 'utf8'));
var practiceQs = core.normalizeQuestions(cfgRealCw);
var pkgPractice = core.buildCanvasPackage(practiceQs, { title: 'Civil War Practice', maxAttempts: 1, unitId: 'civil-war', source: 'practice' });
eq('selfCheck practice ok', core.selfCheckPackage(pkgPractice).length, 0);

var fibQs = core.normalizeFib(cfgRealCw);
var pkgFib2 = core.buildCanvasPackage(fibQs, { title: 'Civil War FIB', maxAttempts: 1, unitId: 'civil-war', source: 'fib' });
eq('selfCheck fib ok', core.selfCheckPackage(pkgFib2).length, 0);

var saQs = (cfgRealCw.shortAnswerQuestions || []).map(function (sa, i) {
  return { id: i, question: sa.question || '', options: [], correctIndex: -1, topic: sa.topic || 'T', _essay: { keyTerms: sa.keyTerms || [], sentenceStarters: sa.sentenceStarters || [] } };
});
var pkgEssayReal = core.buildCanvasPackage(saQs, { title: 'Civil War SA', maxAttempts: 1, unitId: 'civil-war', source: 'shortAnswer' });
eq('selfCheck essay ok', core.selfCheckPackage(pkgEssayReal).length, 0);

// === Timeline source ===
var noShuffle = function (a) { return a.slice(); };
eq('timelineYear month', core.timelineYear('Feb 1763'), 1763);
eq('timelineYear range', core.timelineYear('1828-1833'), 1828);
eq('timelineYear none', core.timelineYear('long ago'), null);
var tlCfg = { timelineEvents: [
  { title: 'A', year: 'Feb 1763' }, { title: 'B', year: 'Oct 1763' }, { title: 'C', year: '1765' },
  { title: 'D', year: '1767' }, { title: 'E', year: '1770' }, { title: 'F', year: 'someday' }
] };
var tl = core.normalizeTimeline(tlCfg, noShuffle);
eq('timeline skips unparseable year', tl.length, 5);
eq('timeline prompt', tl[0].question, 'When did this happen? A');
eq('timeline correct is year only', tl[0].options[tl[0].correctIndex], '1763');
eq('timeline never offers same year twice', tl[1].options.filter(function (o) { return o === '1763'; }).length, 1);
eq('timeline 4 distinct options', new Set(tl[0].options).size, 4);
eq('timeline topic is decade', tl[2].topic, '1760s');
var tlFew = core.normalizeTimeline({ timelineEvents: [{ title: 'Only', year: '1800' }] }, noShuffle);
eq('timeline pads when unit has few years', new Set(tlFew[0].options).size, 4);
['civil-war', 'revolution', 'westward-expansion', 'early-republic'].forEach(function (u) {
  var c = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '../../units/' + u + '/config.json'), 'utf8'));
  var qs = core.normalizeTimeline(c);
  eq(u + ' timeline every event exported', qs.length, c.timelineEvents.length);
  qs.forEach(function (q) {
    eq(u + ' timeline distinct options ' + q.id, new Set(q.options).size, 4);
  });
  var pkg = core.buildCanvasPackage(qs, { title: u + ' Timeline', maxAttempts: 1, unitId: u, source: 'timeline' });
  eq(u + ' timeline selfCheck', core.selfCheckPackage(pkg).length, 0);
  eq(u + ' timeline validate', core.validateForCanvas(qs, { title: 'T', source: 'timeline' }).ok, true);
});

// === Map regions source ===
var regions = [
  { id: 'texas', name: 'Texas', group: 'Confederate' }, { id: 'ohio', name: 'Ohio', group: 'Union' },
  { id: 'maine', name: 'Maine', group: 'Union' }, { id: 'kansas', name: 'Kansas', group: 'Union' },
  { id: 'new mexico', name: 'New Mexico Territory', group: 'Territories' }
];
var mq = core.normalizeMapRegions(regions, 'map1861', noShuffle);
eq('map one question per region', mq.length, 5);
eq('map prompt color-neutral', mq[0].question, 'Which region is highlighted on the map below?');
eq('map correct name', mq[1].options[mq[1].correctIndex], 'Ohio');
eq('map image file safe', mq[4]._image.file, 'new-mexico.png');
eq('map distractors from same map', mq[0].options.every(function (o) { return regions.some(function (r) { return r.name === o; }); }), true);
var fakePng = new Uint8Array([137, 80, 78, 71]);
var imgs = {}; mq.forEach(function (q) { imgs[q._image.file] = fakePng; });
var mopts = { title: 'Civil War Maps', maxAttempts: 1, unitId: 'civil-war', source: 'mapRegions', mapKey: 'map1861', images: imgs };
var mpkg = core.buildCanvasPackage(mq, mopts);
eq('map assessment id has map', mpkg.assessmentId, 'civil-war-mapregions-map1861');
eq('map selfCheck ok', core.selfCheckPackage(mpkg).length, 0);
var mxml = mpkg.fileMap[mpkg.assessmentId + '/' + mpkg.assessmentId + '.xml'];
eq('map img escaped with filebase', mxml.indexOf('&lt;img src=&quot;%24IMS-CC-FILEBASE%24/civil-war-mapregions-map1861/images/texas.png&quot;') > 0, true);
eq('map manifest lists image', mpkg.fileMap['imsmanifest.xml'].indexOf('<file href="civil-war-mapregions-map1861/images/texas.png"/>') > 0, true);
eq('map image in fileMap', mpkg.fileMap['civil-war-mapregions-map1861/images/texas.png'] === fakePng, true);
var missing = Object.assign({}, mopts, { images: {} });
eq('map selfCheck catches missing image', core.selfCheckPackage(core.buildCanvasPackage(mq, missing)).length > 0, true);
var redQ = mq.map(function (q, i) { return i ? q : Object.assign({}, q, { question: 'Which state is shaded red?' }); });
eq('map color word rule', core.validateForCanvas(redQ, mopts).errors.some(function (e) { return e.ruleId === 'map-prompt-color-neutral'; }), true);
eq('map validate ok', core.validateForCanvas(mq, mopts).ok, true);

// Chapter titles in the exporter (teacher request, Nov 16)
var chCfg = { vocabulary: [
  { term: 'a', category: 'Why the Articles Failed' }, { term: 'b', category: 'Why the Articles Failed' },
  { term: 'c', category: 'Compromises in Philadelphia' }, { term: 'd', category: 'Inside the Constitution' },
  { term: 'e', category: 'Treaties and Sovereignty' }, { term: 'f', category: 'Ratification and Rights' }] };
var chIdx = core.chapterIndex(chCfg);
deepEq('chapter index follows vocabulary order', chIdx, { 'Why the Articles Failed': 1, 'Compromises in Philadelphia': 2, 'Inside the Constitution': 3, 'Treaties and Sovereignty': 4, 'Ratification and Rights': 5 });
deepEq('one chapter', core.chapterSummary(['Compromises in Philadelphia'], chIdx), { numbers: [2], label: 'Chapter 2: Compromises in Philadelphia', tag: 'ch2' });
deepEq('a run of chapters', core.chapterSummary(['Inside the Constitution', 'Why the Articles Failed', 'Compromises in Philadelphia'], chIdx), { numbers: [1, 2, 3], label: 'Chapters 1\u20133', tag: 'ch1-2-3' });
deepEq('separate chapters', core.chapterSummary(['Ratification and Rights', 'Why the Articles Failed', 'Inside the Constitution'], chIdx), { numbers: [1, 3, 5], label: 'Chapters 1, 3 and 5', tag: 'ch1-3-5' });
eq('every chapter: no label', core.chapterSummary(Object.keys(chIdx), chIdx), null);
eq('topics that are not chapters: no label', core.chapterSummary(['Regions', 'Rivers'], chIdx), null);
eq('a "__proto__" topic is ignored', core.chapterSummary(['__proto__'], chIdx), null);
eq('id without chapters is unchanged', core.canvasAssessmentId({ unitId: 'building-a-government', source: 'vocab' }), 'building-a-government-vocab');
eq('id with chapters', core.canvasAssessmentId({ unitId: 'building-a-government', source: 'vocab', chapterTag: 'ch1-2' }), 'building-a-government-vocab-ch1-2');

// === Power Sort: rows, quiz set, and the Categorization question ===
var psConfig = { powerSorts: [{
  id: 'branches', title: 'Which Branch?', prompt: 'Which branch of the national government has this power?',
  bins: [{ id: 'leg', label: 'Legislative' }, { id: 'exe', label: 'Executive' }, { id: 'jud', label: 'Judicial' }],
  items: [
    { text: 'Writes laws', bin: 'leg' }, { text: 'Declares war', bin: 'leg' }, { text: 'Spends money', bin: 'leg' },
    { text: 'Taxes & tariffs', bin: 'leg' }, { text: 'Overrides a veto', bin: 'leg', check: true }, { text: 'Impeaches', bin: 'leg', check: true },
    { text: 'Enforces laws', bin: 'exe' }, { text: 'Commands the army', bin: 'exe' }, { text: 'Makes treaties', bin: 'exe' },
    { text: 'Vetoes bills', bin: 'exe', check: true }, { text: 'Pardons', bin: 'exe', check: true },
    { text: 'Explains laws', bin: 'jud' }, { text: 'Settles disputes', bin: 'jud' },
    { text: 'Judicial review', bin: 'jud', check: true }, { text: 'Rules on the president', bin: 'jud', check: true },
    { text: 'No such bin', bin: 'nowhere' }
  ]
}] };
var psRows = core.normalizePowerSort(psConfig, 'branches');
eq('power sort: an item with an unknown bin is left out', psRows.length, 15);
eq('power sort: the row asks the prompt about the power', psRows[1].question, 'Which branch of the national government has this power? Declares war');
deepEq('power sort: the choices are the bins, in bin order', psRows[9].options, ['Legislative', 'Executive', 'Judicial']);
eq('power sort: the right choice is the power\'s bin', psRows[9].correctIndex, 1);
eq('power sort: an unknown sort id falls back to the first sort', core.normalizePowerSort(psConfig, 'nope').length, 15);
eq('power sort: a unit with no sorts gives no rows', core.normalizePowerSort({}, 'x').length, 0);

var keepOrder = function (a) { return a.slice(); };
var psIds = core.pickPowerSortSet(psRows, [4, 3, 3], keepOrder);
var psSet = psRows.filter(function (q) { return psIds.indexOf(q.id) >= 0; });
function psCount(k) { return psSet.filter(function (q) { return q.correctIndex === k; }).length; }
deepEq('quiz set: 4, 3 and 3, the biggest share to the category with the most powers', [psCount(0), psCount(1), psCount(2)], [4, 3, 3]);
[0, 1, 2].forEach(function (k) {
  eq('quiz set: exactly one check in category ' + k, psSet.filter(function (q) { return q.correctIndex === k && q._sort.check; }).length, 1);
});
var noChecks = psRows.map(function (q) { return Object.assign({}, q, { _sort: Object.assign({}, q._sort, { check: false }) }); });
eq('quiz set: a sort with no checks marked still gets 10 powers', core.pickPowerSortSet(noChecks, [4, 3, 3], keepOrder).length, 10);

eq('count sentence: 4, 3 and 3', core.sortCountSentence([4, 3, 3]), 'Two categories get 3 powers each, and one category gets 4.');
eq('count sentence: all the same', core.sortCountSentence([3, 3, 3]), 'Each category gets 3 powers.');
eq('count sentence: all different', core.sortCountSentence([5, 3, 2]), 'One category gets 2 powers, one category gets 3, and one category gets 5.');
eq('stem: says how many powers and how they split', core.categorizationStem(psSet),
  'Which branch of the national government has each power? Drag all 10 powers into the right category. Two categories get 3 powers each, and one category gets 4.');

var catPkg = core.buildCanvasPackage(psSet, { source: 'powerSort', unitId: 'unit', sortId: 'branches', title: 'Sort' });
eq('categorization: quiz id names the sort', catPkg.assessmentId, 'unit-powersort-branches');
eq('multiple-choice sort gets its own quiz id', core.canvasAssessmentId({ unitId: 'unit', source: 'powerSort', sortId: 'branches', sortStyle: 'mc' }), 'unit-powersort-branches-mc');
var catXml = catPkg.fileMap['unit-powersort-branches/unit-powersort-branches.xml'];
eq('categorization: one question for the whole set', (catXml.match(/<item /g) || []).length, 1);
eq('categorization: question type', /<fieldentry>categorization_question<\/fieldentry>/.test(catXml), true);
eq('categorization: one response_lid per category', (catXml.match(/<response_lid /g) || []).length, 3);
eq('categorization: every category lists every answer', (catXml.match(/<response_label /g) || []).length, 30);
eq('categorization: one key line per power', (catXml.match(/<varequal /g) || []).length, 10);
eq('categorization: a third of the score per category', (catXml.match(/<setvar action="Add" varname="SCORE">33\.33<\/setvar>/g) || []).length, 3);
eq('categorization: answers are the powers, without the prompt', />Declares war</.test(catXml) && !/>Which branch[^<]*Declares war</.test(catXml), true);
eq('categorization: an ampersand is escaped', /Taxes &amp; tariffs/.test(catXml) || psSet.every(function (q) { return q._sort.text !== 'Taxes & tariffs'; }), true);
deepEq('categorization: package passes its own check', core.selfCheckPackage(catPkg), []);
eq('categorization: same set, same file', core.buildCanvasPackage(psSet, { source: 'powerSort', unitId: 'unit', sortId: 'branches', title: 'Sort' }).fileMap['unit-powersort-branches/unit-powersort-branches.xml'], catXml);
// The key puts each power under its own category
var catLids = catXml.match(/<response_lid [\s\S]*?<\/response_lid>/g);
psSet.forEach(function (q) {
  var ansId = (catXml.match(new RegExp('<response_label ident="([^"]+)">\\s*<material><mattext texttype="text/plain">' + core.xmlEscape(q._sort.text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '<')) || [])[1];
  var catId = (catXml.match(new RegExp('<varequal respident="([^"]+)">' + ansId + '<')) || [])[1];
  var lid = catLids.filter(function (l) { return l.indexOf('<response_lid ident="' + catId + '"') === 0; })[0] || '';
  eq('categorization key: ' + q._sort.text, (lid.match(/<mattext texttype="text\/plain">([^<]+)</) || [])[1], q.options[q.correctIndex]);
});

// The shape matches a Categorization question Canvas itself exported (2026-12-15).
var fsx = require('fs'), pathx = require('path');
var canvasCat = fsx.readFileSync(pathx.join(__dirname, '_canvas-fixtures', 'categorization-export.xml'), 'utf8');
function metaLabels(xml) { return (xml.match(/<fieldlabel>[^<]+<\/fieldlabel>/g) || []).filter(function (l) { return l.indexOf('cc_maxattempts') < 0; }).join(','); }
function tagOrder(xml) {
  var item = (xml.match(/<item [\s\S]*?<\/item>/) || [''])[0];
  return (item.match(/<\/?(presentation|response_lid|render_choice|resprocessing|outcomes|respcondition|conditionvar|setvar)\b/g) || [])
    .join('').replace(/(<response_lid<render_choice<\/render_choice<\/response_lid)+/g, 'LIDS').replace(/(<respcondition<conditionvar<\/conditionvar<setvar<\/setvar<\/respcondition)+/g, 'CONDS');
}
function attrs(xml, re) { return (xml.match(re) || []).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(','); }
deepEq('matches Canvas: Canvas\'s own export passes the check', core.checkCategorizationItem((canvasCat.match(/<item [\s\S]*?<\/item>/) || [''])[0]), []);
eq('matches Canvas: same metadata fields in the same order', metaLabels(catXml), metaLabels(canvasCat));
eq('matches Canvas: same element order', tagOrder(catXml), tagOrder(canvasCat));
eq('matches Canvas: categories take many answers', attrs(catXml, /rcardinality="[^"]+"/g), attrs(canvasCat, /rcardinality="[^"]+"/g));
eq('matches Canvas: score adds up by category', attrs(catXml, /<setvar action="[^"]+" varname="[^"]+"/g), attrs(canvasCat, /<setvar action="[^"]+" varname="[^"]+"/g));
eq('matches Canvas: idents are UUID-shaped', (catXml.match(/<response_lid ident="([^"]+)"/) || [])[1].replace(/[0-9a-f]/g, 'x'), (canvasCat.match(/<response_lid ident="([^"]+)"/) || [])[1].replace(/[0-9a-f]/g, 'x'));

// Checks that catch a broken Categorization question
var brokenCat = catXml.replace(/<varequal respident="([^"]+)">([^<]+)<\/varequal>/, '<varequal respident="$1">$2</varequal>\n<varequal respident="$1">$2</varequal>');
eq('self-check: an answer keyed twice is caught', core.selfCheckPackage({ assessmentId: catPkg.assessmentId, fileMap: Object.assign({}, catPkg.fileMap, { 'unit-powersort-branches/unit-powersort-branches.xml': brokenCat }) }).some(function (e) { return /keyed to two categories/.test(e); }), true);
eq('rule: one category is not a sort', core.validateForCanvas(psSet.filter(function (q) { return q.correctIndex === 0; }), { title: 'T', source: 'powerSort' }).errors.some(function (e) { return e.ruleId === 'sort-two-categories'; }), true);
eq('rule: three categories pass', core.validateForCanvas(psSet, { title: 'T', source: 'powerSort' }).ok, true);

// Multiple choice from the same rows (Blooket, GiMKit, or Canvas when asked)
var mcSortPkg = core.buildCanvasPackage(psSet, { source: 'powerSort', sortStyle: 'mc', unitId: 'unit', sortId: 'branches', title: 'Sort' });
var mcSortXml = mcSortPkg.fileMap['unit-powersort-branches-mc/unit-powersort-branches-mc.xml'];
eq('sort as multiple choice: one question per power', (mcSortXml.match(/<fieldentry>multiple_choice_question<\/fieldentry>/g) || []).length, 10);
eq('sort as multiple choice: three choices, no empty fourth', (mcSortXml.match(/<response_label /g) || []).length, 30);
deepEq('sort as multiple choice: package passes its own check', core.selfCheckPackage(mcSortPkg), []);
eq('sort to Blooket: the right answer is the bin\'s number', core.formatBlooket([psRows[9]]).split('\r\n')[1], '"1","Which branch of the national government has this power? Vetoes bills","Legislative","Executive","Judicial","","20","2"');

if (failures.length) {
  console.log('FAIL ('  + failures.length + ')');
  failures.forEach(function (f) { console.log('- ' + f); });
  process.exit(1);
}
console.log('OK');
