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
    { category: 'Insert mode', title: 'Append after the cursor', description: 'Turn “cat” into “cart”, then return to Normal mode.', text: 'cat', cursor: 1, target: 'cart', hint: 'Press a, type r, then press Esc.' }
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
    { category: 'Zed · language server', title: 'Go to definition', answer: ['gd'], hint: 'Two keys: g followed by d.' },
    { category: 'Zed · language server', title: 'Go to declaration', answer: ['gD'], hint: 'Use g followed by uppercase D.' },
    { category: 'Zed · language server', title: 'Go to type definition', answer: ['gy'], hint: 'Use g followed by y.' },
    { category: 'Zed · language server', title: 'Go to implementation', answer: ['gI'], hint: 'Use g followed by uppercase I.' },
    { category: 'Zed · language server', title: 'Find a symbol in the current file', answer: ['gs'], hint: 'Use g followed by lowercase s.' },
    { category: 'Zed · language server', title: 'Find a symbol in the entire project', answer: ['gS'], hint: 'Use g followed by uppercase S.' },
    { category: 'Zed · language server', title: 'Go to the next diagnostic', answer: ['g]', ']d'], hint: 'Use g then ], or ] then d.' },
    { category: 'Zed · language server', title: 'Show inline error or hover', answer: ['gh'], hint: 'Use g followed by h.' }
  ];
  let style = 'editing', list = [], index = 0, completed = new Set(), finished = false;
  let text = '', cursor = 0, mode = 'normal', pending = '', undo = [];
  const shuffle = values => values.map(value => ({ value, sort: Math.random() })).sort((a, b) => a.sort - b.sort).map(item => item.value);
  const current = () => list[index];
  function feedback(message = '', kind = '') { $('feedback').textContent = message; $('feedback').className = 'feedback ' + kind; }
  function drawEditor() {
    const editor = $('editor'); editor.textContent = '';
    const before = document.createTextNode(text.slice(0, cursor));
    const caret = document.createElement('span'); caret.className = 'cursor'; caret.textContent = text[cursor] || ' ';
    const after = document.createTextNode(text.slice(cursor + 1));
    editor.append(before, caret, after); $('editorMode').textContent = mode.toUpperCase();
  }
  function updateProgress() { $('progress').textContent = `Task ${index + 1} of ${list.length}`; $('score').textContent = `${completed.size} completed`; }
  function loadTask() {
    const task = current(); finished = false; pending = ''; undo = []; mode = 'normal';
    $('category').textContent = task.category; $('taskTitle').textContent = task.title;
    $('taskDescription').textContent = task.description || 'Type the default command for this action.';
    $('editingArea').hidden = style !== 'editing'; $('recallArea').hidden = style !== 'recall';
    $('editingTab').setAttribute('aria-pressed', style === 'editing'); $('recallTab').setAttribute('aria-pressed', style === 'recall');
    $('next').textContent = index === list.length - 1 ? 'Finish run →' : 'Next task →';
    $('hint').textContent = 'Show hint'; feedback(); updateProgress();
    if (style === 'editing') {
      text = task.text; cursor = task.cursor; $('target').textContent = task.target === undefined ? 'Move the highlighted cursor to the requested position.' : `Goal: ${task.target || '(empty line)'}`;
      drawEditor(); $('editor').focus();
    } else { $('answer').value = ''; $('answer').focus(); }
  }
  function start(nextStyle = style) { style = nextStyle; list = shuffle(style === 'editing' ? editing : recall); index = 0; completed = new Set(); loadTask(); }
  function complete() { if (finished) return; finished = true; completed.add(index); updateProgress(); feedback('Correct! Use Next task to continue.', 'ok'); }
  function checkEditing() {
    const task = current();
    const reached = task.target !== undefined ? text === task.target && mode === 'normal' : cursor === task.targetCursor;
    if (reached) complete();
  }
  function saveUndo() { undo.push({ text, cursor }); }
  function nextWord(pos) { const match = text.slice(pos).match(/^\w+\W*|^\W+/); return Math.min(text.length, pos + (match ? match[0].length : 0)); }
  function previousWord(pos) { const left = text.slice(0, pos); const match = left.match(/\w+\W*$|\W+$/); return Math.max(0, pos - (match ? match[0].length : 0)); }
  function clampCursor() { cursor = Math.max(0, Math.min(cursor, mode === 'normal' ? Math.max(0, text.length - 1) : text.length)); }
  function editorKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || finished) return;
    const key = e.key;
    if (key === 'Tab') return;
    if (mode === 'insert') {
      if (key === 'Escape') { e.preventDefault(); mode = 'normal'; if (cursor > 0) cursor--; }
      else if (key === 'Backspace') { e.preventDefault(); if (cursor > 0) { text = text.slice(0, cursor - 1) + text.slice(cursor); cursor--; } }
      else if (key.length === 1) { e.preventDefault(); text = text.slice(0, cursor) + key + text.slice(cursor); cursor++; }
      else return;
      clampCursor(); drawEditor(); checkEditing(); return;
    }
    if (key === 'Escape') { e.preventDefault(); pending = ''; return; }
    if (key.length !== 1) return;
    e.preventDefault();
    if (pending === 'd') {
      pending = '';
      if (key === 'd') { saveUndo(); text = ''; cursor = 0; }
      else if (key === 'w') { saveUndo(); const end = nextWord(cursor); text = text.slice(0, cursor) + text.slice(end); }
      else feedback('That command is not supported in this exercise.', 'bad');
    } else {
      const handlers = {
        h: () => { cursor--; }, l: () => { cursor++; }, '0': () => { cursor = 0; }, '$': () => { cursor = text.length - 1; },
        w: () => { cursor = nextWord(cursor); }, b: () => { cursor = previousWord(cursor); },
        x: () => { if (text.length) { saveUndo(); text = text.slice(0, cursor) + text.slice(cursor + 1); } },
        d: () => { pending = 'd'; },
        u: () => { const previous = undo.pop(); if (previous) { text = previous.text; cursor = previous.cursor; } },
        i: () => { saveUndo(); mode = 'insert'; }, a: () => { saveUndo(); mode = 'insert'; if (text.length) cursor++; },
        I: () => { saveUndo(); mode = 'insert'; cursor = text.search(/\S|$/); }, A: () => { saveUndo(); mode = 'insert'; cursor = text.length; }
      };
      if (handlers[key]) { feedback(); handlers[key](); }
      else feedback('That command is not supported in this exercise.', 'bad');
    }
    clampCursor(); drawEditor(); checkEditing();
  }
  $('editor').addEventListener('keydown', editorKey);
  $('recallArea').addEventListener('submit', e => {
    e.preventDefault(); if (finished) return;
    const answer = $('answer').value.trim().replace(/\s+/g, '');
    if (current().answer.includes(answer)) { complete(); return; }
    feedback('Not quite. Try again or show a hint.', 'bad');
  });
  $('hint').addEventListener('click', () => { feedback(current().hint); if (style === 'editing') $('editor').focus(); else $('answer').focus(); });
  $('reset').addEventListener('click', loadTask);
  $('next').addEventListener('click', () => {
    if (index + 1 < list.length) { index++; loadTask(); return; }
    feedback(`Run complete: ${completed.size} of ${list.length} tasks completed. Press Ctrl + Enter for a new run.`, 'ok');
  });
  $('editingTab').addEventListener('click', () => start('editing'));
  $('recallTab').addEventListener('click', () => start('recall'));
  $('restart').addEventListener('click', () => start());
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey) { e.preventDefault(); if (!e.repeat) start(); } }, true);
  start();
})();
