(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const editing = [
    { category: 'Motion', title: 'Move to the next word', description: 'Move the cursor onto the first letter of “beta”.', text: 'alpha beta gamma', cursor: 0, targetCursor: 6, hint: 'Use w to move forward to the next word.' },
    { category: 'Motion', title: 'Return to the previous word', description: 'Move the cursor onto the first letter of “beta”.', text: 'alpha beta gamma', cursor: 11, targetCursor: 6, hint: 'Use b to move back one word.' },
    { category: 'Motion', title: 'Go to the end of the line', description: 'Move the cursor onto the last character.', text: 'const value = 42;', cursor: 0, targetCursor: 16, hint: 'Use $ to move to the last character.' },
    { category: 'Motion', title: 'Go to the start of the line', description: 'Move the cursor onto the first character.', text: 'const value = 42;', cursor: 8, targetCursor: 0, hint: 'Use 0 to move to the start of the line.' },
    { category: 'Editing', title: 'Delete a character', description: 'Remove the extra exclamation mark.', text: 'hello!', cursor: 5, target: 'hello', hint: 'Use x to delete the character under the cursor.' },
    { category: 'Editing', title: 'Delete a word', description: 'Remove “slow ” so the line reads “fast code”.', text: 'fast slow code', cursor: 5, target: 'fast code', hint: 'Use dw to delete from the cursor to the next word.' },
    { category: 'Editing', title: 'Clear the line', description: 'Delete the entire line.', text: 'remove this line', cursor: 0, target: '', hint: 'Press d twice: dd.' },
    { category: 'Insert mode', title: 'Insert at the cursor', description: 'Add “new ” before “file”, then return to Normal mode.', text: 'file', cursor: 0, target: 'new file', hint: 'Press i, type new and a space, then press Esc.' },
    { category: 'Insert mode', title: 'Append at the end', description: 'Add “!” at the end, then return to Normal mode.', text: 'hello', cursor: 0, target: 'hello!', hint: 'Press A, type !, then press Esc.' },
    { category: 'Insert mode', title: 'Append after the cursor', description: 'Turn “cat” into “cart”, then return to Normal mode.', text: 'cat', cursor: 1, target: 'cart', hint: 'Press a, type r, then press Esc.' },
    { category: 'Multiline motion', title: 'Move down one line', description: 'Move from the first line to the first character of “beta”.', text: 'alpha\nbeta\ngamma', cursor: 0, targetCursor: 6, hint: 'Press j to move down one line.' },
    { category: 'Multiline motion', title: 'Move up one line', description: 'Move to the first character of “beta”.', text: 'alpha\nbeta\ngamma', cursor: 11, targetCursor: 6, hint: 'Press k to move up one line.' },
    { category: 'Multiline motion', title: 'Go to the first line', description: 'Move to the start of the first line.', text: 'alpha\nbeta\ngamma', cursor: 11, targetCursor: 0, hint: 'Press gg.' },
    { category: 'Multiline motion', title: 'Go to the last line', description: 'Move to the start of the last line.', text: 'alpha\nbeta\ngamma', cursor: 0, targetCursor: 11, hint: 'Press uppercase G.' },
    { category: 'Multiline motion', title: 'Find the first nonblank character', description: 'Move to the first letter on the second line.', text: 'one\n  two\nthree', cursor: 4, targetCursor: 6, hint: 'Press ^ to skip indentation.' },
    { category: 'Multiline editing', title: 'Delete the middle line', description: 'Remove the line “beta”.', text: 'alpha\nbeta\ngamma', cursor: 6, target: 'alpha\ngamma', hint: 'Press dd on the line.' },
    { category: 'Text objects', title: 'Change a word', description: 'Change “slow” to “fast”, then return to Normal mode.', text: 'write slow code', cursor: 7, target: 'write fast code', hint: 'Use ciw, type fast, then press Esc.' },
    { category: 'Text objects', title: 'Delete a word and its space', description: 'Remove “slow ” including its space.', text: 'write slow code', cursor: 7, target: 'write code', hint: 'Use daw to delete a word and adjacent whitespace.' },
    { category: 'Text objects', title: 'Change inside quotes', description: 'Replace the text inside double quotes with “Zed”.', text: 'say "hello";', cursor: 6, target: 'say "Zed";', hint: 'Use ci", type Zed, then press Esc.' },
    { category: 'Text objects', title: 'Delete inside parentheses', description: 'Remove the argument but keep the parentheses.', text: 'print(value);', cursor: 7, target: 'print();', hint: 'Use di( or dib.' },
    { category: 'Text objects', title: 'Delete around parentheses', description: 'Remove “(value)” including its parentheses.', text: 'call(value);', cursor: 6, target: 'call;', hint: 'Use da( or dab.' },
    { category: 'Text objects', title: 'Change inside braces', description: 'Replace the contents of the braces with “ok”.', text: 'if (x) {old}', cursor: 9, target: 'if (x) {ok}', hint: 'Use ci{, type ok, then press Esc.' }
  ];
  const recall = [
    { category: 'Motion', title: 'Move to the next word', answer: ['w'], hint: 'One lowercase letter.' },
    { category: 'Motion', title: 'Move to the previous word', answer: ['b'], hint: 'Think “back”.' },
    { category: 'Motion', title: 'Move to the end of the line', answer: ['$'], hint: 'A shifted number-row symbol.' },
    { category: 'Motion', title: 'Move to the beginning of the line', answer: ['0'], hint: 'The digit zero.' },
    { category: 'Editing', title: 'Delete the character under the cursor', answer: ['x'], hint: 'One lowercase letter.' },
    { category: 'Editing', title: 'Delete the current line', answer: ['dd'], hint: 'Repeat the delete operator.' },
    { category: 'Editing', title: 'Delete to the next word', answer: ['dw'], hint: 'Combine delete with the next-word motion.' },
    { category: 'Editing', title: 'Undo the last change', answer: ['u'], hint: 'One lowercase letter.' },
    { category: 'Insert mode', title: 'Insert before the cursor', answer: ['i'], hint: 'Think “insert”.' },
    { category: 'Insert mode', title: 'Append at the end of the line', answer: ['A'], hint: 'Uppercase append.' },
    { category: 'Multiline motion', title: 'Move down one line', answer: ['j'], hint: 'The left index finger on the home row.' },
    { category: 'Multiline motion', title: 'Move up one line', answer: ['k'], hint: 'The right middle finger on the home row.' },
    { category: 'Multiline motion', title: 'Go to the first line', answer: ['gg'], hint: 'Press g twice.' },
    { category: 'Multiline motion', title: 'Go to the last line', answer: ['G'], hint: 'Uppercase g.' },
    { category: 'Motion', title: 'Move to the first nonblank character of the line', answer: ['^'], hint: 'A shifted number-row symbol.' },
    { category: 'Text objects', title: 'Change the current word without its surrounding whitespace', answer: ['ciw'], hint: 'Change inner word.' },
    { category: 'Text objects', title: 'Delete the current word including adjacent whitespace', answer: ['daw'], hint: 'Delete a word.' },
    { category: 'Text objects', title: 'Change the text inside double quotes', answer: ['ci"'], hint: 'Change inside double quotes.' },
    { category: 'Text objects', title: 'Delete the text inside parentheses', answer: ['di(', 'di)', 'dib'], hint: 'Delete inside parentheses, or use the b alias.' },
    { category: 'Text objects', title: 'Delete parentheses and their contents', answer: ['da(', 'da)', 'dab'], hint: 'Delete around parentheses, or use the b alias.' },
    { category: 'Text objects', title: 'Change the text inside braces', answer: ['ci{', 'ci}', 'ciB'], hint: 'Change inside braces, or use the B alias.' },
    { category: 'Zed · language server', title: 'Go to definition', answer: ['gd'], hint: 'Two keys: g followed by d.' },
    { category: 'Zed · language server', title: 'Go to declaration', answer: ['gD'], hint: 'Use g followed by uppercase D.' },
    { category: 'Zed · language server', title: 'Go to type definition', answer: ['gy'], hint: 'Use g followed by y.' },
    { category: 'Zed · language server', title: 'Go to implementation', answer: ['gI'], hint: 'Use g followed by uppercase I.' },
    { category: 'Zed · language server', title: 'Find a symbol in the current file', answer: ['gs'], hint: 'Use g followed by lowercase s.' },
    { category: 'Zed · language server', title: 'Find a symbol in the entire project', answer: ['gS'], hint: 'Use g followed by uppercase S.' },
    { category: 'Zed · language server', title: 'Go to the next diagnostic', answer: ['g]', ']d'], hint: 'Use g then ], or ] then d.' },
    { category: 'Zed · language server', title: 'Show inline error or hover', answer: ['gh'], hint: 'Use g followed by h.' }
  ];
  const sourceCode = "const options = {\n  title: \"Inbox\",\n  limit: 20,\n  retries: 3,\n  theme: \"light\",\n  debug: true,\n  tags: [\"draft\"],\n};\n\nfunction loadMessages(client) {\n  const page = 1;\n  console.log(page);\n  return client.fetch(\"/mail\", {\n    page,\n    limit: options.limit,\n    order: \"asc\",\n    cache: false,\n  });\n}\n\nexport default loadMessages;";
  const changes = [
    ["Rename the inbox","\"Inbox\"","\"Updates\"","ci\"Updates"],
    ["Increase the limit","20","50","ciw50"],
    ["Allow five retries","3","5","ciw5"],
    ["Switch themes","\"light\"","\"dark\"","ci\"dark"],
    ["Disable debugging","true","false","ciwfalse"],
    ["Clear the tags","[\"draft\"]","[]","di["],
    ["Start on page two","page = 1","page = 2","ciw2"],
    ["Remove the debug line","  console.log(page);\n","","dd"],
    ["Change the endpoint","\"/mail\"","\"/messages\"","ci\"/messages"],
    ["Reverse the ordering","\"asc\"","\"desc\"","ci\"desc"],
    ["Enable caching","cache: false","cache: true","ciwtrue"],
    ["Add an export comment","export default loadMessages;","export default loadMessages; // public","A // public"],
    ["Make the options mutable","const options","let options","ciwlet"],
    ["Pass a default client","(client)","(client = api)","ci(client = api"]
  ];

  function codeRun() {
    let buffer = sourceCode;
    return shuffle(changes).map(([title, before, after, command]) => {
      const text = buffer;
      const offset = text.indexOf(before);
      const line = text.slice(0, offset).split('\n').length;
      const target = text.replace(before, after);
      const goal = target.split('\n')[line - 1];
      const category = 'Code challenge · Line ' + line;
      const description = after ? 'Make line ' + line + ' match the goal. Keep every other line intact.' : 'Delete line ' + line + ' including its line break.';
      const hint = 'Jump with ' + line + 'G, move to the relevant text, then use ' + command + (command === 'dd' || command === 'di[' ? '.' : ' and Esc.');
      buffer = target;
      return { title, text, target, category, description, hint, goal, line };
    });
  }

  let count = '';
  let style = 'editing', list = [], index = 0, completed = new Set(), finished = false;
  let text = '', cursor = 0, mode = 'normal', pending = '', undo = [];
  const shuffle = values => values.map(value => ({ value, sort: Math.random() })).sort((a, b) => a.sort - b.sort).map(item => item.value);
  const current = () => list[index];
  function feedback(message = '', kind = '') { $('feedback').textContent = message; $('feedback').className = 'feedback ' + kind; }
  function drawEditor() {
    const editor = $('editor'); editor.textContent = '';
    $('lines').textContent = text.split('\n').map((_, i) => i + 1).join('\n');
    const before = document.createTextNode(text.slice(0, cursor));
    const caret = document.createElement('span'); caret.className = 'cursor'; caret.textContent = !text[cursor] || text[cursor] === '\n' ? ' ' : text[cursor];
    const after = document.createTextNode(text.slice(cursor + (text[cursor] === '\n' ? 0 : 1)));
    editor.append(before, caret, after); $('editorMode').textContent = mode.toUpperCase() + ' ' + count + pending;
    $('position').textContent = 'Ln ' + text.slice(0, cursor).split('\n').length + ' · Col ' + (cursor - lineStart() + 1);
  }
  function updateProgress() { $('progress').textContent = `Task ${index + 1} of ${list.length}`; $('score').textContent = `${completed.size} completed`; }
  function loadTask() {
    const task = current(); finished = false; count = ''; pending = ''; undo = []; mode = 'normal';
    $('blockTab').setAttribute('aria-pressed', style === 'block');
    $('next').hidden = style === 'block';
    $('filename').textContent = style === 'block' ? 'messages.js' : 'practice.txt';
    $('category').textContent = task.category; $('taskTitle').textContent = task.title;
    $('taskDescription').textContent = task.description || 'Type the default command for this action.';
    $('editingArea').hidden = style === 'recall'; $('recallArea').hidden = style !== 'recall';
    $('editingTab').setAttribute('aria-pressed', style === 'editing'); $('recallTab').setAttribute('aria-pressed', style === 'recall');
    $('next').textContent = index === list.length - 1 ? 'Finish run →' : 'Next task →';
    $('hint').textContent = 'Show hint'; feedback(); updateProgress();
    if (style !== 'recall') {
      text = task.text; cursor = task.cursor ?? 0; $('target').textContent = task.target === undefined ? 'Move the highlighted cursor to the requested position.' : `Goal: ${task.target || '(empty line)'}`;
      if (style === 'block') $('target').textContent = 'Goal · line ' + task.line + '\n' + task.goal;
      drawEditor(); $('editor').focus();
    } else { $('answer').value = ''; $('answer').focus(); }
  }
  function start(nextStyle = style) { style = nextStyle; list = style === 'block' ? codeRun() : shuffle(style === 'editing' ? editing : recall); index = 0; completed = new Set(); loadTask(); }
  function complete() { if (finished) return; finished = true; completed.add(index); updateProgress(); feedback('Correct! Use Next task to continue.', 'ok'); }
  function checkEditing() {
    const task = current();
    const reached = task.target !== undefined ? text === task.target && mode === 'normal' : text === task.text && mode === 'normal' && cursor === task.targetCursor;
    if (!reached) return;
    complete();
    if (style !== 'block') return;
    if (index + 1 === list.length) {
      feedback('All edits complete! Press Ctrl + Enter for a fresh run.', 'ok');
      return;
    }
    index++;
    current().cursor = cursor;
    loadTask();
    feedback('Edit saved. Continue in the same file.', 'ok');
  }
  function saveUndo() { undo.push({ text, cursor }); }
  function lineStart(pos = cursor) { return pos === 0 ? 0 : text.lastIndexOf('\n', pos - 1) + 1; }
  function lineEnd(pos = cursor) { const end = text.indexOf('\n', pos); return end === -1 ? text.length : end; }
  function lineLast(pos = cursor) { const start = lineStart(pos), end = lineEnd(pos); return Math.max(start, end - 1); }
  function charClass(ch) { if (!ch) return 'end'; if (/\s/.test(ch)) return 'space'; return /[\w]/.test(ch) ? 'word' : 'punct'; }
  function nextWord(pos) {
    let i = pos; const kind = charClass(text[i]);
    if (kind !== 'space') while (i < text.length && charClass(text[i]) === kind) i++;
    while (i < text.length && charClass(text[i]) === 'space') i++;
    return i;
  }
  function previousWord(pos) {
    let i = Math.max(0, pos - 1);
    while (i > 0 && charClass(text[i]) === 'space') i--;
    const kind = charClass(text[i]);
    while (i > 0 && charClass(text[i - 1]) === kind) i--;
    return i;
  }
  function clampCursor() {
    cursor = Math.max(0, Math.min(cursor, text.length));
    if (mode === 'normal') cursor = Math.min(cursor, lineLast(cursor));
  }
  function moveLine(direction) {
    const start = lineStart(), end = lineEnd(), column = cursor - start;
    if (direction > 0 && end < text.length) {
      const next = end + 1; cursor = Math.min(next + column, lineLast(next));
    } else if (direction < 0 && start > 0) {
      const previous = lineStart(start - 1); cursor = Math.min(previous + column, lineLast(previous));
    }
  }
  function wordObject(around) {
    if (!text.length || charClass(text[cursor]) === 'space' || charClass(text[cursor]) === 'end') return null;
    const kind = charClass(text[cursor]); let start = cursor, end = cursor + 1;
    while (start > lineStart() && charClass(text[start - 1]) === kind) start--;
    while (end < lineEnd() && charClass(text[end]) === kind) end++;
    if (around) {
      const originalEnd = end;
      while (end < lineEnd() && /[ \t]/.test(text[end])) end++;
      if (end === originalEnd) while (start > lineStart() && /[ \t]/.test(text[start - 1])) start--;
    }
    return [start, end];
  }
  function quoteObject(quote, around) {
    const start = lineStart(), end = lineEnd(), pairs = []; let open = -1;
    for (let i = start; i < end; i++) {
      if (text[i] !== quote || (i > start && text[i - 1] === '\\')) continue;
      if (open < 0) open = i; else { pairs.push([open, i]); open = -1; }
    }
    const pair = pairs.find(([left, right]) => left <= cursor && cursor <= right);
    if (!pair) return null;
    const [left, right] = pair; return around ? [left, right + 1] : [left + 1, right];
  }
  function bracketObject(open, close, around) {
    const stack = [], pairs = [];
    for (let i = 0; i < text.length; i++) {
      if (text[i] === open) stack.push(i);
      if (text[i] === close && stack.length) pairs.push([stack.pop(), i]);
    }
    const pair = pairs.filter(([left, right]) => left <= cursor && cursor <= right).sort((a, b) => (a[1] - a[0]) - (b[1] - b[0]))[0];
    if (!pair) return null;
    const [left, right] = pair; return around ? [left, right + 1] : [left + 1, right];
  }
  function textObject(key, around) {
    if (key === 'w') return wordObject(around);
    if (key === '"' || key === "'" || key === '`') return quoteObject(key, around);
    const pairs = { '(': ['(', ')'], ')': ['(', ')'], b: ['(', ')'], '[': ['[', ']'], ']': ['[', ']'], '{': ['{', '}'], '}': ['{', '}'], B: ['{', '}'] };
    const pair = pairs[key]; return pair ? bracketObject(pair[0], pair[1], around) : null;
  }
  function applyObject(operator, scope, key) {
    const range = textObject(key, scope === 'a');
    if (!range) { feedback('No matching text object under the cursor.', 'bad'); return; }
    const [start, end] = range;
    saveUndo(); text = text.slice(0, start) + text.slice(end); cursor = start;
    if (operator === 'c') mode = 'insert';
  }
  function deleteLine() {
    const start = lineStart(), end = lineEnd(); saveUndo();
    if (end < text.length) { text = text.slice(0, start) + text.slice(end + 1); cursor = start; }
    else if (start > 0) { text = text.slice(0, start - 1); cursor = start - 1; }
    else { text = ''; cursor = 0; }
  }
  function editorKey(e) {
    if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      feedback('Use h, j, k or l to move in Normal mode.', 'bad');
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || finished) return;
    const key = e.key;
    if (key === 'Tab') return;
    if (mode === 'insert') {
      if (key === 'Escape') { e.preventDefault(); mode = 'normal'; if (cursor > lineStart()) cursor--; }
      else if (key === 'Backspace') { e.preventDefault(); if (cursor > 0) { text = text.slice(0, cursor - 1) + text.slice(cursor); cursor--; } }
      else if (key === 'Enter' || key.length === 1) { e.preventDefault(); const value = key === 'Enter' ? '\n' : key; text = text.slice(0, cursor) + value + text.slice(cursor); cursor += value.length; }
      else return;
      clampCursor(); drawEditor(); checkEditing(); return;
    }
    if (key === 'Escape') { e.preventDefault(); pending = ''; count = ''; feedback(); drawEditor(); return; }
    if (key.length !== 1) return;
    e.preventDefault();
    if (!pending && (/^[1-9]$/.test(key) || (count && key === '0'))) {
      count = (count + key).slice(0, 5);
      drawEditor();
      return;
    }
    if (count) {
      const n = Number(count);
      count = '';
      if (key !== 'G') { feedback('Use a line number followed by G.', 'bad'); drawEditor(); return; }
      const lines = text.split('\n');
      const row = Math.min(n, lines.length) - 1;
      cursor = lines.slice(0, row).reduce((sum, line) => sum + line.length + 1, 0) + lines[row].search(/\S|$/);
    } else if (pending.length === 2) {
      const operator = pending[0], scope = pending[1]; pending = ''; applyObject(operator, scope, key);
    } else if (pending === 'd' || pending === 'c') {
      const operator = pending; pending = '';
      if (key === 'i' || key === 'a') pending = operator + key;
      else if (operator === 'd' && key === 'd') deleteLine();
      else if (key === 'w') { saveUndo(); const end = nextWord(cursor); text = text.slice(0, cursor) + text.slice(end); if (operator === 'c') mode = 'insert'; }
      else feedback('That command is not supported in this exercise.', 'bad');
    } else if (pending === 'g') {
      pending = ''; if (key === 'g') cursor = 0; else feedback('That command is not supported in this exercise.', 'bad');
    } else {
      const handlers = {
        h: () => { cursor = Math.max(lineStart(), cursor - 1); }, l: () => { cursor = Math.min(lineLast(), cursor + 1); },
        j: () => moveLine(1), k: () => moveLine(-1), '0': () => { cursor = lineStart(); }, '$': () => { cursor = lineLast(); },
        '^': () => { const start = lineStart(), line = text.slice(start, lineEnd()); cursor = start + line.search(/\S|$/); },
        g: () => { pending = 'g'; }, G: () => { cursor = lineStart(text.length); },
        w: () => { cursor = nextWord(cursor); }, b: () => { cursor = previousWord(cursor); },
        x: () => { if (cursor < lineEnd()) { saveUndo(); text = text.slice(0, cursor) + text.slice(cursor + 1); } },
        d: () => { pending = 'd'; }, c: () => { pending = 'c'; },
        u: () => { const previous = undo.pop(); if (previous) { text = previous.text; cursor = previous.cursor; } },
        i: () => { saveUndo(); mode = 'insert'; }, a: () => { saveUndo(); mode = 'insert'; if (cursor < lineEnd()) cursor++; },
        I: () => { saveUndo(); const start = lineStart(), line = text.slice(start, lineEnd()); mode = 'insert'; cursor = start + line.search(/\S|$/); },
        A: () => { saveUndo(); const end = lineEnd(); mode = 'insert'; cursor = end; }
      };
      if (handlers[key]) { feedback(); handlers[key](); }
      else feedback('That command is not supported in this exercise.', 'bad');
    }
    clampCursor(); drawEditor(); checkEditing();
  }

  $('blockTab').addEventListener('click', () => start('block'));
  for (const event of ['beforeinput', 'paste', 'drop', 'cut']) {
    $('editor').addEventListener(event, e => e.preventDefault());
  }
  $('editor').addEventListener('mousedown', e => { e.preventDefault(); $('editor').focus(); });
  // Vimium C can consume Escape and blur the editing host before keydown reaches us.
  const editorHost = $('editor');
  editorHost.addEventListener('blur', event => {
    if (event.relatedTarget || !document.hasFocus() || style === 'recall') return;
    queueMicrotask(() => {
      if (!document.hasFocus() || document.activeElement !== document.body || style === 'recall') return;
      if (mode === 'insert' || pending || count) {
        editorKey({ key: 'Escape', preventDefault() {} });
      }
      editorHost.focus({ preventScroll: true });
    });
  });
  editorHost.addEventListener('keydown', editorKey);
  $('recallArea').addEventListener('submit', e => {
    e.preventDefault(); if (finished) return;
    const answer = $('answer').value.trim().replace(/\s+/g, '');
    if (current().answer.includes(answer)) { complete(); return; }
    feedback('Not quite. Try again or show a hint.', 'bad');
  });
  $('hint').addEventListener('click', () => { feedback(current().hint); if (style !== 'recall') $('editor').focus(); else $('answer').focus(); });
  $('reset').addEventListener('click', loadTask);
  $('next').addEventListener('click', () => {
    if (index + 1 < list.length) { index++; loadTask(); return; }
    feedback(`Run complete: ${completed.size} of ${list.length} tasks completed. Press Ctrl + Enter for a new run.`, 'ok');
  });
  $('editingTab').addEventListener('click', () => start('editing'));
  $('recallTab').addEventListener('click', () => start('recall'));
  $('restart').addEventListener('click', () => start());
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey) { e.preventDefault(); if (!e.repeat) start(); } }, true);
  start("block");
})();
