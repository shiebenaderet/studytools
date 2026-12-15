(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.QExport = api;
})(this, function () {
  function defaultShuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pickDistractors(items, correctValue, category, n, shuffleFn) {
    shuffleFn = shuffleFn || defaultShuffle;
    var seen = {}; seen[correctValue] = true;
    function collect(pool) {
      var out = [];
      shuffleFn(pool).forEach(function (it) {
        if (out.length >= n) return;
        if (seen[it.value]) return;
        seen[it.value] = true; out.push(it.value);
      });
      return out;
    }
    var sameCat = items.filter(function (it) { return it.category === category; });
    var result = collect(sameCat);
    if (result.length < n) {
      var others = items.filter(function (it) { return it.category !== category; });
      result = result.concat(collect(others).slice(0, n - result.length));
    }
    return result.slice(0, n);
  }
  function csvField(v) {
    v = String(v == null ? '' : v);
    return '"' + v.replace(/"/g, '""') + '"';
  }
  function toCsv(rows) {
    return rows.map(function (r) { return r.map(csvField).join(','); }).join('\r\n') + '\r\n';
  }
  function normalizeQuestions(config) {
    var qs = (config && config.practiceQuestions) || [];
    var out = [];
    qs.forEach(function (q, i) {
      if (!q || !Array.isArray(q.options) || typeof q.correct !== 'number') return;
      if (q.correct < 0 || q.correct >= q.options.length) return;
      if (q.options.length < 2) return;
      var opts = q.options.slice(0, 4);
      while (opts.length < 4) opts.push('');
      out.push({ id: i, question: q.question || '', options: opts, correctIndex: q.correct, topic: q.topic || 'Uncategorized' });
    });
    return out;
  }
  function normalizeFib(config, shuffleFn) {
    var items = (config && config.fillInBlankSentences) || [];
    var pool = items.map(function (it) { return { value: it.answer, category: it.category || 'Uncategorized' }; });
    var out = [];
    items.forEach(function (it, i) {
      if (!it || !it.sentence || !it.answer) return;
      var cat = it.category || 'Uncategorized';
      var distractors = pickDistractors(pool, it.answer, cat, 3, shuffleFn);
      var options = [it.answer].concat(distractors);
      while (options.length < 4) options.push('');
      var order = (shuffleFn || defaultShuffle)([0, 1, 2, 3]);
      var shuffled = order.map(function (idx) { return options[idx]; });
      out.push({ id: i, question: it.sentence, options: shuffled, correctIndex: order.indexOf(0), topic: cat });
    });
    return out;
  }
  function normalizeVocab(config, opts, shuffleFn) {
    opts = opts || {};
    var direction = opts.direction || 'definition-term';
    var includeEncounter = !!opts.includeEncounter;
    var vocab = (config && config.vocabulary) || [];
    var filtered = vocab.filter(function (v) {
      if (!v || !v.term || !v.definition) return false;
      if (v.tier === 'encounter' && !includeEncounter) return false;
      return true;
    });
    var pool = filtered.map(function (v) {
      return { value: direction === 'term-definition' ? v.definition : v.term, category: v.category || 'Uncategorized' };
    });
    var out = [];
    filtered.forEach(function (v, i) {
      var cat = v.category || 'Uncategorized';
      var promptVal = direction === 'term-definition' ? v.term : v.definition;
      var correctVal = direction === 'term-definition' ? v.definition : v.term;
      var distractors = pickDistractors(pool, correctVal, cat, 3, shuffleFn);
      var options = [correctVal].concat(distractors);
      while (options.length < 4) options.push('');
      var order = (shuffleFn || defaultShuffle)([0, 1, 2, 3]);
      var shuffled = order.map(function (idx) { return options[idx]; });
      out.push({ id: i, question: promptVal, options: shuffled, correctIndex: order.indexOf(0), topic: cat });
    });
    return out;
  }
  // Timeline: "When did this happen?" with 4 year choices. The choices show
  // the starting year only ("Feb 1763" and "1828-1833" become 1763 and 1828),
  // so a month or a range can't give the answer away. Wrong answers are the
  // years of the nearest other events, never the same year as the answer.
  function timelineYear(v) {
    var m = String(v == null ? '' : v).match(/\d{3,4}/);
    return m ? parseInt(m[0], 10) : null;
  }
  function normalizeTimeline(config, shuffleFn) {
    shuffleFn = shuffleFn || defaultShuffle;
    // Cards made only for a story thread have loose dates ("1780s"), so they
    // never become "When did this happen?" questions
    var events = ((config && config.timelineEvents) || []).filter(function (e) { return e && !e.threadOnly; });
    var years = [];
    events.forEach(function (e) {
      var y = e && timelineYear(e.year);
      if (y != null && years.indexOf(y) < 0) years.push(y);
    });
    var out = [];
    events.forEach(function (e, i) {
      if (!e || !e.title) return;
      var y = timelineYear(e.year);
      if (y == null) return;
      var near = years.filter(function (x) { return x !== y; })
        .sort(function (a, b) { return Math.abs(a - y) - Math.abs(b - y) || a - b; })
        .slice(0, 6);
      var distractors = shuffleFn(near).slice(0, 3);
      // Fewer than 3 other years in the unit: fill with nearby years.
      for (var step = 1; distractors.length < 3; step++) {
        [y - step, y + step].forEach(function (c) {
          if (distractors.length < 3 && distractors.indexOf(c) < 0) distractors.push(c);
        });
      }
      var options = [String(y)].concat(distractors.map(String));
      var order = shuffleFn([0, 1, 2, 3]);
      out.push({
        id: i,
        question: 'When did this happen? ' + e.title,
        options: order.map(function (idx) { return options[idx]; }),
        correctIndex: order.indexOf(0),
        topic: (Math.floor(y / 10) * 10) + 's'
      });
    });
    return out;
  }

  // Map regions: "Which region is highlighted on the map below?" with the
  // region's picture and 4 names from the same map. regions is the list from
  // MapRender.getRegions(mapKey): [{ id, name, group }].
  var MAP_PROMPT = 'Which region is highlighted on the map below?';
  function mapImageFile(regionId) {
    return String(regionId).replace(/[^A-Za-z0-9_-]+/g, '-') + '.png';
  }
  function normalizeMapRegions(regions, mapKey, shuffleFn) {
    shuffleFn = shuffleFn || defaultShuffle;
    regions = regions || [];
    var pool = regions.map(function (r) { return { value: r.name, category: r.group || 'Regions' }; });
    return regions.map(function (r, i) {
      var distractors = pickDistractors(pool, r.name, r.group || 'Regions', 3, shuffleFn);
      var options = [r.name].concat(distractors);
      while (options.length < 4) options.push('');
      var order = shuffleFn([0, 1, 2, 3]);
      return {
        id: i,
        question: MAP_PROMPT,
        options: order.map(function (idx) { return options[idx]; }),
        correctIndex: order.indexOf(0),
        topic: r.group || 'Regions',
        _image: { mapKey: mapKey, regionId: r.id, file: mapImageFile(r.id), alt: 'Map with highlighted region' }
      };
    });
  }

  // Power Sort: each power is one row, and the choices are the sort's bins, in
  // the same order on every row (so there are three choices, not four). Canvas
  // can take the rows as multiple choice, or gathered into one Categorization
  // question for New Quizzes (renderCategorizationItem below).
  function powerSortList(config) {
    return ((config && config.powerSorts) || []).filter(function (s) {
      return s && s.id && Array.isArray(s.bins) && s.bins.length >= 2 && Array.isArray(s.items);
    });
  }
  function normalizePowerSort(config, sortId) {
    var sorts = powerSortList(config);
    var sort = sorts.filter(function (s) { return s.id === sortId; })[0] || sorts[0];
    if (!sort) return [];
    var labels = sort.bins.map(function (b) { return b.label; });
    var out = [];
    sort.items.forEach(function (it, i) {
      if (!it || !it.text) return;
      var bi = -1;
      sort.bins.forEach(function (b, k) { if (b.id === it.bin) bi = k; });
      if (bi < 0) return;
      out.push({
        id: i,
        question: sort.prompt + ' ' + it.text,
        options: labels.slice(),
        correctIndex: bi,
        topic: labels[bi],
        _sort: { sortId: sort.id, title: sort.title, prompt: sort.prompt, text: it.text, check: !!it.check }
      });
    });
    return out;
  }
  // A quiz-sized set from one sort: `sizes` powers per category, biggest share
  // to the categories with the most powers (default 4, 3 and 3). When the sort
  // marks checks on another branch ("check": true), each category gets exactly
  // one of them. Returns the ids of the rows to select.
  function pickPowerSortSet(rows, sizes, shuffleFn) {
    shuffleFn = shuffleFn || defaultShuffle;
    sizes = (sizes || [4, 3, 3]).slice().sort(function (a, b) { return b - a; });
    var byCat = {}, order = [];
    rows.forEach(function (q) {
      if (!q._sort) return;
      if (!byCat[q.correctIndex]) { byCat[q.correctIndex] = []; order.push(q.correctIndex); }
      byCat[q.correctIndex].push(q);
    });
    var hasChecks = rows.some(function (q) { return q._sort && q._sort.check; });
    // The category with the most powers takes the biggest share; ties keep bin order.
    order.sort(function (a, b) { return byCat[b].length - byCat[a].length || a - b; });
    var ids = [];
    order.forEach(function (k, n) {
      var want = Math.min(sizes[Math.min(n, sizes.length - 1)], byCat[k].length);
      var checks = shuffleFn(byCat[k].filter(function (q) { return q._sort.check; }));
      var plain = shuffleFn(byCat[k].filter(function (q) { return !q._sort.check; }));
      var picked = hasChecks && checks.length ? [checks.shift()] : [];
      while (picked.length < want && plain.length) picked.push(plain.shift());
      while (picked.length < want && checks.length) picked.push(checks.shift());
      picked.forEach(function (q) { ids.push(q.id); });
    });
    return ids;
  }
  // "Two categories get 3 powers each, and one category gets 4." Built from the
  // real counts, so the instruction can never disagree with the answer key.
  var COUNT_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
  function sortCountSentence(counts) {
    var groups = {}, sizes = [];
    counts.forEach(function (c) { if (!groups[c]) { groups[c] = 0; sizes.push(c); } groups[c]++; });
    sizes.sort(function (a, b) { return groups[b] - groups[a] || a - b; });
    function powers(n) { return n + (n === 1 ? ' power' : ' powers'); }
    if (sizes.length === 1) return 'Each category gets ' + powers(sizes[0]) + '.';
    var parts = sizes.map(function (size, i) {
      var n = groups[size];
      var who = (COUNT_WORDS[n] || String(n)) + (n === 1 ? ' category gets ' : ' categories get ');
      if (i > 0) who = who.charAt(0).toLowerCase() + who.slice(1);
      return who + (i === 0 ? powers(size) : size) + (n > 1 ? ' each' : '');
    });
    return parts.slice(0, -1).join(', ') + ', and ' + parts[parts.length - 1] + '.';
  }

  var BLOOKET_TIME = 20;
  function formatBlooket(questions) {
    var rows = [['Question #','Question Text','Answer 1','Answer 2','Answer 3','Answer 4','Time Limit (sec)','Correct Answer(s)']];
    questions.forEach(function (q, i) {
      rows.push([i + 1, q.question, q.options[0], q.options[1], q.options[2], q.options[3], BLOOKET_TIME, q.correctIndex + 1]);
    });
    return toCsv(rows);
  }
  function formatGimkitTyped(questions) {
    var rows = [['Question', 'Answer']];
    questions.forEach(function (q) { rows.push([q.question, q.options[q.correctIndex]]); });
    return toCsv(rows);
  }
  function formatGimkit(questions) {
    var rows = [['Question','Correct Answer','Incorrect Answer 1','Incorrect Answer 2','Incorrect Answer 3']];
    questions.forEach(function (q) {
      var wrong = q.options.filter(function (_, idx) { return idx !== q.correctIndex; });
      rows.push([q.question, q.options[q.correctIndex], wrong[0] || '', wrong[1] || '', wrong[2] || '']);
    });
    return toCsv(rows);
  }
  function xmlEscape(v) {
    if (v == null) return '';
    return String(v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }
  function slugify(v) {
    var s = String(v == null ? '' : v).normalize('NFKD').replace(/[̀-ͯ]/g, '');
    s = s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return s || 'untitled';
  }
  function renderMCItem(q, idx) {
    var itemId = 'q' + idx;
    var labels = q.options.map(function (opt, i) {
      var lid = itemId + '_a' + i;
      return '            <response_label ident="' + lid + '">\n' +
             '              <material><mattext texttype="text/plain">' + xmlEscape(opt) + '</mattext></material>\n' +
             '            </response_label>';
    }).join('\n');
    var correctLid = itemId + '_a' + q.correctIndex;
    return [
      '    <item ident="' + itemId + '" title="Question ' + idx + '">',
      '      <itemmetadata><qtimetadata>',
      '        <qtimetadatafield><fieldlabel>question_type</fieldlabel><fieldentry>multiple_choice_question</fieldentry></qtimetadatafield>',
      '        <qtimetadatafield><fieldlabel>points_possible</fieldlabel><fieldentry>100</fieldentry></qtimetadatafield>',
      '      </qtimetadata></itemmetadata>',
      '      <presentation>',
      '        <material><mattext texttype="text/html">' + xmlEscape(q.question) + '</mattext></material>',
      '        <response_lid ident="response1" rcardinality="Single">',
      '          <render_choice>',
                  labels,
      '          </render_choice>',
      '        </response_lid>',
      '      </presentation>',
      '      <resprocessing>',
      '        <outcomes><decvar maxvalue="100" minvalue="0" varname="SCORE" vartype="Decimal"/></outcomes>',
      '        <respcondition continue="No">',
      '          <conditionvar><varequal respident="response1">' + correctLid + '</varequal></conditionvar>',
      '          <setvar action="Set" varname="SCORE">100</setvar>',
      '        </respcondition>',
      '      </resprocessing>',
      '    </item>'
    ].join('\n');
  }
  // Image questions follow the verified Canvas pattern: escaped <img> inside a
  // text/html mattext, src on %24IMS-CC-FILEBASE%24/<id>/images/.
  function renderImageMCItem(q, idx, assessmentId) {
    var html = '<p>' + xmlEscape(q.question) + '</p>' +
      '<p><img src="%24IMS-CC-FILEBASE%24/' + assessmentId + '/images/' + q._image.file + '" alt="' +
      xmlEscape(q._image.alt || 'Map with highlighted region') + '"/></p>';
    var item = renderMCItem(Object.assign({}, q, { question: '' }), idx);
    return item.replace('<mattext texttype="text/html"></mattext>', '<mattext texttype="text/html">' + xmlEscape(html) + '</mattext>');
  }
  function renderShortAnswerItem(q, idx) {
    var itemId = 'q' + idx;
    var accepted = (q._accepted && q._accepted.length)
      ? q._accepted
      : [q.options && q.options[q.correctIndex]].filter(function (x) { return x; });
    var conds = accepted.map(function (ans) {
      return '        <respcondition continue="No" case="No">\n' +
             '          <conditionvar><varequal respident="response1">' + xmlEscape(ans) + '</varequal></conditionvar>\n' +
             '          <setvar action="Set" varname="SCORE">100</setvar>\n' +
             '        </respcondition>';
    }).join('\n');
    return [
      '    <item ident="' + itemId + '" title="Question ' + idx + '">',
      '      <itemmetadata><qtimetadata>',
      '        <qtimetadatafield><fieldlabel>question_type</fieldlabel><fieldentry>short_answer_question</fieldentry></qtimetadatafield>',
      '        <qtimetadatafield><fieldlabel>points_possible</fieldlabel><fieldentry>100</fieldentry></qtimetadatafield>',
      '      </qtimetadata></itemmetadata>',
      '      <presentation>',
      '        <material><mattext texttype="text/html">' + xmlEscape(q.question) + '</mattext></material>',
      '        <response_str ident="response1" rcardinality="Single">',
      '          <render_fib><response_label ident="answer1" rshuffle="No"/></render_fib>',
      '        </response_str>',
      '      </presentation>',
      '      <resprocessing>',
      '        <outcomes><decvar maxvalue="100" minvalue="0" varname="SCORE" vartype="Decimal"/></outcomes>',
                conds,
      '      </resprocessing>',
      '    </item>'
    ].join('\n');
  }
  // The check mark is a numeric entity so it survives any encoding on the way into Canvas.
  var ESSAY_TARGET = '&#9989; Aim for three to four sentences.';
  function renderEssayItem(q, idx) {
    var itemId = 'q' + idx;
    var ess = q._essay || {};
    // HTML, not plain text: Canvas runs plain-text lines together into one
    // paragraph, which made the key terms and starters unreadable (Dec 15 2026).
    // The question is bold and one size up (14pt is a size Canvas's own editor
    // offers), with a length target under it and a line below; the help follows
    // under the names the class handouts use, Words to Use and Sentence Starters.
    // A starter's job (Answer, Evidence, Explain) is shown when the unit names it
    // in `starterLabels`, and blanks are long enough to read as blanks.
    var blocks = ['<p><span style="font-size: 14pt;"><strong>' + xmlEscape(String(q.question || '').trim()) + '</strong></span></p>',
                  '<p>' + ESSAY_TARGET + '</p>'];
    var hasTerms = ess.keyTerms && ess.keyTerms.length;
    var hasStarters = ess.sentenceStarters && ess.sentenceStarters.length;
    if (hasTerms || hasStarters) blocks.push('<hr/>');
    if (hasTerms) {
      blocks.push('<p><strong>Words to Use:</strong> ' + xmlEscape(ess.keyTerms.join(', ')) + '</p>');
    }
    if (hasStarters) {
      var labels = ess.starterLabels && ess.starterLabels.length === ess.sentenceStarters.length ? ess.starterLabels : null;
      blocks.push('<p><strong>Sentence Starters:</strong></p>');
      blocks.push('<ul>' + ess.sentenceStarters.map(function (s, i) {
        var label = labels && labels[i] ? '<strong>' + xmlEscape(labels[i]) + ':</strong> ' : '';
        return '<li>' + label + xmlEscape(String(s).replace(/_{2,}/g, '______')) + '</li>';
      }).join('') + '</ul>');
    }
    var combined = blocks.join('');
    return [
      '    <item ident="' + itemId + '" title="Question ' + idx + '">',
      '      <itemmetadata><qtimetadata>',
      '        <qtimetadatafield><fieldlabel>question_type</fieldlabel><fieldentry>essay_question</fieldentry></qtimetadatafield>',
      '        <qtimetadatafield><fieldlabel>points_possible</fieldlabel><fieldentry>100</fieldentry></qtimetadatafield>',
      '      </qtimetadata></itemmetadata>',
      '      <presentation>',
      '        <material><mattext texttype="text/html">' + xmlEscape(combined) + '</mattext></material>',
      '        <response_str ident="response1" rcardinality="Single">',
      '          <render_fib><response_label ident="answer1" rshuffle="No"/></render_fib>',
      '        </response_str>',
      '      </presentation>',
      '    </item>'
    ].join('\n');
  }
  // Categorization (New Quizzes only). The shape is copied from a quiz Canvas
  // itself exported on 2026-12-15 (_canvas-fixtures/categorization-export.xml):
  // one response_lid per category, each listing every answer; one respcondition
  // per category naming its right answers; partial credit by category. Idents
  // are UUID-shaped like Canvas's own, and made from the quiz id and the power,
  // so the same export always produces the same file.
  function hex32(seed) {
    var out = '', h = 2166136261;
    for (var r = 0; r < 4; r++) {
      for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
      h ^= r + 0x9e37; h = Math.imul(h, 16777619);
      out += ('00000000' + (h >>> 0).toString(16)).slice(-8);
    }
    return out;
  }
  function uuidLike(seed) {
    var h = hex32(seed);
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-4' + h.slice(13, 16) + '-a' + h.slice(17, 20) + '-' + h.slice(20, 32);
  }
  function sortAnswerText(q) {
    var prompt = (q._sort && q._sort.prompt) || '';
    var text = String(q.question || '');
    return prompt && text.indexOf(prompt + ' ') === 0 ? text.slice(prompt.length + 1) : text;
  }
  function categorizationStem(rows) {
    var s = rows[0]._sort;
    var counts = [];
    rows[0].options.forEach(function (label, k) {
      var n = rows.filter(function (q) { return q.correctIndex === k; }).length;
      if (label && n) counts.push(n);
    });
    var lead = String(s.prompt || '').replace(/\bthis (power|job)\b/, 'each $1');
    return [lead, 'Drag all ' + rows.length + ' powers into the right category.', sortCountSentence(counts)]
      .filter(function (x) { return x; }).join(' ');
  }
  function renderCategorizationItem(rows, idx, assessmentId) {
    var itemId = 'q' + idx;
    var s = rows[0]._sort;
    var cats = [];
    rows[0].options.forEach(function (label, k) {
      var mine = rows.filter(function (q) { return q.correctIndex === k; });
      if (label && mine.length) cats.push({ id: uuidLike(assessmentId + '|' + itemId + '|cat|' + k), label: label, rows: mine });
    });
    var answers = rows.map(function (q) {
      return { id: uuidLike(assessmentId + '|' + itemId + '|ans|' + q.id), text: sortAnswerText(q), q: q };
    });
    // Canvas lists answers by ident; that also keeps them from arriving grouped by category.
    var listed = answers.slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; });
    var labels = listed.map(function (a) {
      return '            <response_label ident="' + a.id + '">\n' +
             '              <material><mattext texttype="text/plain">' + xmlEscape(a.text) + '</mattext></material>\n' +
             '            </response_label>';
    }).join('\n');
    var share = (Math.floor(10000 / cats.length) / 100).toFixed(2);
    var lids = cats.map(function (c) {
      return ['        <response_lid ident="' + c.id + '" rcardinality="Multiple">',
              '          <material><mattext texttype="text/plain">' + xmlEscape(c.label) + '</mattext></material>',
              '          <render_choice>',
              labels,
              '          </render_choice>',
              '        </response_lid>'].join('\n');
    }).join('\n');
    var conds = cats.map(function (c) {
      var eqs = c.rows.map(function (q) {
        var a = answers.filter(function (x) { return x.q === q; })[0];
        return '            <varequal respident="' + c.id + '">' + a.id + '</varequal>';
      }).join('\n');
      return ['        <respcondition>',
              '          <conditionvar>',
              eqs,
              '          </conditionvar>',
              '          <setvar action="Add" varname="SCORE">' + share + '</setvar>',
              '        </respcondition>'].join('\n');
    }).join('\n');
    var stem = '<p>' + xmlEscape(categorizationStem(rows)) + '</p>';
    return [
      '    <item ident="' + itemId + '" title="' + xmlEscape(s.title || 'Power Sort') + '">',
      '      <itemmetadata><qtimetadata>',
      '        <qtimetadatafield><fieldlabel>question_type</fieldlabel><fieldentry>categorization_question</fieldentry></qtimetadatafield>',
      '        <qtimetadatafield><fieldlabel>points_possible</fieldlabel><fieldentry>' + cats.length + '.0</fieldentry></qtimetadatafield>',
      '        <qtimetadatafield><fieldlabel>original_answer_ids</fieldlabel><fieldentry></fieldentry></qtimetadatafield>',
      '        <qtimetadatafield><fieldlabel>assessment_question_identifierref</fieldlabel><fieldentry>' + hex32(assessmentId + '|' + itemId + '|ref') + '</fieldentry></qtimetadatafield>',
      '        <qtimetadatafield><fieldlabel>calculator_type</fieldlabel><fieldentry>none</fieldentry></qtimetadatafield>',
      '        <qtimetadatafield><fieldlabel>score_method</fieldlabel><fieldentry>partial_credit</fieldentry></qtimetadatafield>',
      '      </qtimetadata></itemmetadata>',
      '      <presentation>',
      '        <material><mattext texttype="text/html">' + xmlEscape(stem) + '</mattext></material>',
      lids,
      '      </presentation>',
      '      <resprocessing>',
      '        <outcomes><decvar maxvalue="100" minvalue="0" varname="SCORE" vartype="Decimal"/></outcomes>',
      conds,
      '      </resprocessing>',
      '    </item>'
    ].join('\n');
  }
  function pickRenderer(source) {
    if (source === 'shortAnswer') return renderEssayItem;
    if (source === 'fib') return renderShortAnswerItem;
    return renderMCItem;
  }

  function buildAssessmentXml(items, opts) {
    var assessmentId = opts.assessmentId;
    var title = xmlEscape(opts.title || assessmentId);
    var attempts = parseInt(opts.maxAttempts, 10) || 1;
    return [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<questestinterop xmlns="http://www.imsglobal.org/xsd/ims_qtiasiv1p2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">',
      '  <assessment ident="' + assessmentId + '" title="' + title + '">',
      '    <qtimetadata>',
      '      <qtimetadatafield><fieldlabel>cc_maxattempts</fieldlabel><fieldentry>' + attempts + '</fieldentry></qtimetadatafield>',
      '    </qtimetadata>',
      '    <section ident="root_section">',
            items.join('\n'),
      '    </section>',
      '  </assessment>',
      '</questestinterop>',
      ''
    ].join('\n');
  }

  function buildManifestXml(assessmentId, imageFiles) {
    var resId = 'res_' + assessmentId;
    var manId = 'manifest_' + assessmentId;
    return [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<manifest identifier="' + manId + '"',
      '  xmlns="http://www.imsglobal.org/xsd/imsccv1p1/imscp_v1p1"',
      '  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"',
      '  xsi:schemaLocation="http://www.imsglobal.org/xsd/imsccv1p1/imscp_v1p1 http://www.imsglobal.org/xsd/imscp_v1p1.xsd">',
      '  <metadata>',
      '    <schema>IMS Content</schema>',
      '    <schemaversion>1.1.3</schemaversion>',
      '  </metadata>',
      '  <organizations/>',
      '  <resources>',
      '    <resource identifier="' + resId + '" type="imsqti_xmlv1p2/imscc_xmlv1p1/assessment">',
      '      <file href="' + assessmentId + '/' + assessmentId + '.xml"/>',
    ].concat((imageFiles || []).map(function (f) {
      return '      <file href="' + assessmentId + '/images/' + f + '"/>';
    })).concat([
      '    </resource>',
      '  </resources>',
      '</manifest>',
      ''
    ]).join('\n');
  }

  // Map quizzes get the map in the id, so two maps from one unit don't collide.
  // A quiz from some chapters gets their numbers (chapterTag "ch1-2") for the
  // same reason: a Chapter 1 quiz and a Chapter 2 quiz stay separate in Canvas.
  function canvasAssessmentId(opts) {
    opts = opts || {};
    var parts = [opts.unitId || 'quiz', opts.source || 'set'];
    if (opts.mapKey) parts.push(opts.mapKey);
    if (opts.sortId) parts.push(opts.sortId);
    if (opts.sortId && opts.sortStyle === 'mc') parts.push('mc');
    if (opts.chapterTag) parts.push(opts.chapterTag);
    return slugify(parts.join('-'));
  }

  // Chapter numbers, in the order the unit's vocabulary names its categories,
  // which is the textbook's chapter order: { "Why the Articles Failed": 1, ... }
  function chapterIndex(config) {
    var index = {}, n = 0;
    ((config && config.vocabulary) || []).forEach(function (v) {
      if (v && v.category && !Object.prototype.hasOwnProperty.call(index, v.category)) index[v.category] = ++n;
    });
    return index;
  }

  // What a set of selected topics covers, for titles and file names.
  // Returns null when the topics are not chapters, or when every chapter is in.
  // Otherwise { numbers, label, tag }: "Chapter 2: Compromises in Philadelphia"
  // and "ch2" for one chapter; "Chapters 1-3" or "Chapters 1, 3 and 5" and
  // "ch1-2-3" or "ch1-3-5" for several.
  function chapterSummary(topics, index) {
    index = index || {};
    var names = Object.keys(index);
    var nums = [], byNum = {};
    (topics || []).forEach(function (t) {
      if (!Object.prototype.hasOwnProperty.call(index, t)) return;
      var n = index[t];
      if (nums.indexOf(n) === -1) { nums.push(n); byNum[n] = t; }
    });
    if (!nums.length || nums.length === names.length) return null;
    nums.sort(function (a, b) { return a - b; });
    var label;
    if (nums.length === 1) {
      label = 'Chapter ' + nums[0] + ': ' + byNum[nums[0]];
    } else {
      var contiguous = nums[nums.length - 1] - nums[0] === nums.length - 1;
      label = 'Chapters ' + (contiguous
        ? nums[0] + '\u2013' + nums[nums.length - 1]
        : nums.slice(0, -1).join(', ') + ' and ' + nums[nums.length - 1]);
    }
    return { numbers: nums, label: label, tag: 'ch' + nums.join('-') };
  }
  function buildCanvasPackage(questions, opts) {
    opts = opts || {};
    var assessmentId = canvasAssessmentId(opts);
    var renderer = pickRenderer(opts.source);
    var prepped = questions.map(function (q) {
      if (opts.source === 'fib') {
        return Object.assign({}, q, { _accepted: [q.options[q.correctIndex]] });
      }
      return q;
    });
    // A Power Sort becomes one Categorization question unless multiple choice was asked for.
    var categorize = opts.source === 'powerSort' && opts.sortStyle !== 'mc' && prepped.length && prepped[0]._sort;
    var items = categorize ? [renderCategorizationItem(prepped, 1, assessmentId)] : prepped.map(function (q, i) {
      return q._image ? renderImageMCItem(q, i + 1, assessmentId) : renderer(q, i + 1);
    });
    // opts.images: { 'file.png': Blob or bytes } drawn by the page before building.
    var images = opts.images || {};
    var imageFiles = [];
    prepped.forEach(function (q) {
      if (q._image && imageFiles.indexOf(q._image.file) < 0) imageFiles.push(q._image.file);
    });
    var assessmentXml = buildAssessmentXml(items, { assessmentId: assessmentId, title: opts.title, maxAttempts: opts.maxAttempts });
    var manifestXml = buildManifestXml(assessmentId, imageFiles);
    var fileMap = {};
    fileMap['imsmanifest.xml'] = manifestXml;
    fileMap[assessmentId + '/' + assessmentId + '.xml'] = assessmentXml;
    imageFiles.forEach(function (f) {
      if (images[f]) fileMap[assessmentId + '/images/' + f] = images[f];
    });
    return { assessmentId: assessmentId, fileMap: fileMap };
  }
  var COLOR_WORDS = /\b(red|blue|green|yellow|orange|purple|pink|gray|grey|shaded|colored|coloured)\b/i;
  var CANVAS_RULES = [
    { id: 'title-present', message: 'Quiz title is required.',
      check: function (qs, opts) { return (!opts.title || !String(opts.title).trim()) ? [-1] : []; } },
    { id: 'at-least-one-selected', message: 'Select at least one question.',
      check: function (qs) { return qs.length ? [] : [-1]; } },
    { id: 'mc-has-correct', message: 'Multiple-choice questions need at least one correct option.',
      check: function (qs, opts) {
        if (['practice', 'vocab', 'timeline', 'mapRegions', 'powerSort'].indexOf(opts.source) < 0) return [];
        return qs.filter(function (q) { return q.correctIndex < 0 || !q.options || !q.options[q.correctIndex]; }).map(function (q) { return q.id; });
      } },
    { id: 'short-answer-has-accepted', message: 'Short-answer (FIB) needs an accepted answer.',
      check: function (qs, opts) {
        if (opts.source !== 'fib') return [];
        return qs.filter(function (q) { return !q.options || !q.options[q.correctIndex] || !String(q.options[q.correctIndex]).trim(); }).map(function (q) { return q.id; });
      } },
    { id: 'map-prompt-color-neutral', message: 'Map questions must not name a color (highlight colors shift in Canvas). Say "highlighted".',
      check: function (qs, opts) {
        if (opts.source !== 'mapRegions') return [];
        return qs.filter(function (q) { return COLOR_WORDS.test(q.question || ''); }).map(function (q) { return q.id; });
      } },
    { id: 'sort-two-categories', message: 'A drag-and-sort question needs powers from at least two categories.',
      check: function (qs, opts) {
        if (opts.source !== 'powerSort' || opts.sortStyle === 'mc' || !qs.length) return [];
        var seen = {};
        qs.forEach(function (q) { seen[q.correctIndex] = true; });
        return Object.keys(seen).length < 2 ? [-1] : [];
      } },
    { id: 'essay-no-scoring', message: 'Essay questions must not carry scoring data.',
      check: function (qs, opts) {
        if (opts.source !== 'shortAnswer') return [];
        return qs.filter(function (q) { return q._scoring || (q.options && q.options.length); }).map(function (q) { return q.id; });
      } }
  ];

  function validateForCanvas(questions, opts) {
    opts = opts || {};
    var errors = [];
    CANVAS_RULES.forEach(function (r) {
      var ids = r.check(questions, opts);
      if (ids && ids.length) errors.push({ ruleId: r.id, message: r.message, questionIds: ids.filter(function (x) { return x !== -1; }) });
    });
    return { ok: errors.length === 0, errors: errors };
  }
  function checkCategorizationItem(item) {
    var errors = [];
    var lids = item.match(/<response_lid [\s\S]*?<\/response_lid>/g) || [];
    if (lids.length < 2) errors.push('Categorization question needs at least two categories');
    var catIds = [], first = null;
    lids.forEach(function (lid) {
      catIds.push((lid.match(/<response_lid ident="([^"]+)"/) || [])[1]);
      var ids = (lid.match(/<response_label ident="([^"]+)"/g) || []).join('|');
      if (first == null) first = ids;
      else if (ids !== first) errors.push('Categorization categories do not list the same answers');
    });
    var answerIds = (first || '').split('|').map(function (m) { return m.replace(/<response_label ident="/, '').replace(/"$/, ''); });
    var used = {};
    (item.match(/<varequal respident="[^"]+">[^<]+<\/varequal>/g) || []).forEach(function (v) {
      var m = v.match(/respident="([^"]+)">([^<]+)</);
      if (catIds.indexOf(m[1]) < 0) errors.push('Categorization answer key names an unknown category: ' + m[1]);
      if (answerIds.indexOf(m[2]) < 0) errors.push('Categorization answer key names an unknown answer: ' + m[2]);
      if (used[m[2]]) errors.push('Categorization answer is keyed to two categories: ' + m[2]);
      used[m[2]] = true;
    });
    answerIds.concat(catIds).forEach(function (v) {
      if (/^\d+$/.test(v || '')) errors.push('Numeric ident not allowed: ' + v);
    });
    return errors;
  }
  function selfCheckPackage(pkg) {
    var errors = [];
    var manifest = pkg.fileMap['imsmanifest.xml'];
    if (!manifest) errors.push('Missing imsmanifest.xml');
    var innerPath = pkg.assessmentId + '/' + pkg.assessmentId + '.xml';
    if (!pkg.fileMap[innerPath]) errors.push('Missing assessment xml at ' + innerPath);
    if (manifest && manifest.indexOf('<file href="' + innerPath + '"') < 0) {
      errors.push('Manifest does not reference ' + innerPath);
    }
    var inner = pkg.fileMap[innerPath] || '';
    if (inner.indexOf('<assessment ident="' + pkg.assessmentId + '"') < 0) {
      errors.push('Assessment ident does not match folder/file: ' + pkg.assessmentId);
    }
    // Every image in the zip is listed in the manifest, and every <img> points at one.
    Object.keys(pkg.fileMap).forEach(function (path) {
      if (path.indexOf(pkg.assessmentId + '/images/') !== 0) return;
      if (!manifest || manifest.indexOf('<file href="' + path + '"/>') < 0) errors.push('Image not listed in manifest: ' + path);
    });
    var srcs = inner.match(/%24IMS-CC-FILEBASE%24\/[^&"]+/g) || [];
    srcs.forEach(function (src) {
      var path = src.replace('%24IMS-CC-FILEBASE%24/', '');
      if (!pkg.fileMap[path]) errors.push('Question image missing from package: ' + path);
    });
    // A Categorization question repeats its answers under every category, so it
    // is checked on its own terms and left out of the no-duplicates check below.
    var plain = inner;
    (inner.match(/<item [\s\S]*?<\/item>/g) || []).forEach(function (item) {
      if (item.indexOf('<fieldentry>categorization_question</fieldentry>') < 0) return;
      plain = plain.replace(item, '');
      checkCategorizationItem(item).forEach(function (e) { errors.push(e); });
    });
    var identMatches = (plain.match(/<response_label ident="([^"]+)"/g) || []);
    var values = identMatches.map(function (m) { return m.replace(/<response_label ident="/, '').replace(/"$/, ''); });
    var seen = {};
    values.forEach(function (v) {
      // render_fib placeholder "answer1" is scoped per-item and may repeat across items
      if (v === 'answer1') return;
      if (seen[v]) errors.push('Duplicate response_label ident in package: ' + v);
      seen[v] = true;
    });
    values.forEach(function (v) {
      if (/^\d+$/.test(v)) errors.push('Numeric ident not allowed: ' + v);
    });
    return errors;
  }
  return { csvField: csvField, toCsv: toCsv, normalizeQuestions: normalizeQuestions, formatBlooket: formatBlooket, formatGimkit: formatGimkit, formatGimkitTyped: formatGimkitTyped, pickDistractors: pickDistractors, normalizeFib: normalizeFib, normalizeVocab: normalizeVocab, normalizeTimeline: normalizeTimeline, timelineYear: timelineYear, normalizeMapRegions: normalizeMapRegions, powerSortList: powerSortList, normalizePowerSort: normalizePowerSort, pickPowerSortSet: pickPowerSortSet, sortCountSentence: sortCountSentence, categorizationStem: categorizationStem, renderCategorizationItem: renderCategorizationItem, checkCategorizationItem: checkCategorizationItem, mapImageFile: mapImageFile, MAP_PROMPT: MAP_PROMPT, renderImageMCItem: renderImageMCItem, canvasAssessmentId: canvasAssessmentId, chapterIndex: chapterIndex, chapterSummary: chapterSummary, xmlEscape: xmlEscape, slugify: slugify, renderMCItem: renderMCItem, renderShortAnswerItem: renderShortAnswerItem, renderEssayItem: renderEssayItem, buildAssessmentXml: buildAssessmentXml, buildManifestXml: buildManifestXml, buildCanvasPackage: buildCanvasPackage, validateForCanvas: validateForCanvas, CANVAS_RULES: CANVAS_RULES, selfCheckPackage: selfCheckPackage };
});
