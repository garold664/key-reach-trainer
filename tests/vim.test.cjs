const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function setup(extraTasks = [], random = () => 0.5) {
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) elements.set(id, { id, textContent: '', className: '', value: '', hidden: false, listeners: {}, setAttribute() {}, append() {}, focus() {}, addEventListener(type, fn) { this.listeners[type] = fn; } });
    return elements.get(id);
  }
  const document = { getElementById: element, createTextNode: text => ({ text }), createElement: () => element(Symbol()), addEventListener() {} };
  const math = Object.create(Math);
  math.random = random;
  let source = fs.readFileSync(path.join(__dirname, '..', 'vim.js'), 'utf8');
  source = source.replace("  let style = 'editing'", `  editing.unshift(...${JSON.stringify(extraTasks)});\n  let style = 'editing'`);
  const state = {};
  source = source.replace('  if (typeof location', '  Object.assign(state, { task: current, cursor: () => cursor, text: () => text });\n  if (typeof location');
  vm.runInNewContext(source, { document, Math: math, Set, state });
  const press = key => element('editor').listeners.keydown({ key, preventDefault() {} });
  const click = id => element(id).listeners.click();
  click('editingTab');
  return { element, press, click, state };
}

test('all interactive challenges can be completed using their intended commands', () => {
  const { element, press, click } = setup();
  const solutions = [
    ['w'], ['b'], ['$'], ['0'], ['x'], ['d', 'w'], ['d', 'd'],
    ['i', 'n', 'e', 'w', ' ', 'Escape'], ['A', '!', 'Escape'], ['a', 'r', 'Escape'],
    ['j'], ['k'], ['g', 'g'], ['G'], ['^'], ['d', 'd'],
    ['c', 'i', 'w', 'f', 'a', 's', 't', 'Escape'], ['d', 'a', 'w'],
    ['c', 'i', '"', 'Z', 'e', 'd', 'Escape'], ['d', 'i', '('], ['d', 'a', '('],
    ['c', 'i', '{', 'o', 'k', 'Escape']
  ];
  solutions.forEach((keys, index) => {
    keys.forEach(press);
    assert.match(element('feedback').textContent, /^Correct!/, element('taskTitle').textContent);
    if (index < solutions.length - 1) click('next');
  });
  assert.equal(element('score').textContent, '22 completed');
});

test('each recall answer matches the listed default binding', () => {
  const { element, click } = setup();
  click('recallTab');
  const answers = ['w', 'b', '$', '0', 'x', 'dd', 'dw', 'u', 'i', 'A', 'j', 'k', 'gg', 'G', '^', 'ciw', 'daw', 'ci"', 'dib', 'dab', 'ciB', 'gd', 'gD', 'gy', 'gI', 'gs', 'gS', ']d', 'gh'];
  answers.forEach((answer, index) => {
    element('answer').value = answer;
    element('recallArea').listeners.submit({ preventDefault() {} });
    assert.match(element('feedback').textContent, /^Correct!/, element('taskTitle').textContent);
    if (index < answers.length - 1) click('next');
  });
  assert.equal(element('score').textContent, '29 completed');
});

test('wrong recall answers do not count as complete', () => {
  const { element, click } = setup();
  click('recallTab'); element('answer').value = 'bad';
  element('recallArea').listeners.submit({ preventDefault() {} });
  assert.match(element('feedback').textContent, /Not quite/);
  assert.equal(element('score').textContent, '0 completed');
});

test('nested text objects select the innermost matching pair', () => {
  const task = { category: 'Test', title: 'Nested', description: '', text: 'call(outer(inner))', cursor: 12, target: 'call(outer())', hint: '' };
  const { element, press } = setup([task]);
  ['d', 'i', '('].forEach(press);
  assert.match(element('feedback').textContent, /^Correct!/);
});

test('dd removes the last line without leaving an extra newline', () => {
  const task = { category: 'Test', title: 'Last line', description: '', text: 'first\nlast', cursor: 6, target: 'first', hint: '' };
  const { element, press } = setup([task]);
  ['d', 'd'].forEach(press);
  assert.match(element('feedback').textContent, /^Correct!/);
});

test('vertical motion clamps to a shorter line', () => {
  const task = { category: 'Test', title: 'Short line', description: '', text: 'abcdef\nxy', cursor: 5, targetCursor: 8, hint: '' };
  const { element, press } = setup([task]);
  press('j');
  assert.match(element('feedback').textContent, /^Correct!/);
});

test('generated files can be solved in full across randomized task orders', () => {
  const { element, press, click, state } = setup([], Math.random);
  const type = keys => [...keys].forEach(press);
  let previous;
  for (let run = 0; run < 20; run++) {
    click('blockTab');
    assert.notEqual(element('filename').textContent, previous);
    previous = element('filename').textContent;
    for (let i = 0; i < 35; i++) {
      const task = state.task();
      const jump = line => type(line + 'G');
      if (task.via === '/') {
        type('/' + task.find);
        press('Enter');
      } else if (task.via === '%') {
        jump(task.line);
        assert.equal(element('score').textContent, i + ' completed');
        jump(task.text.slice(0, task.text.indexOf(task.find)).split('\n').length);
        type('$%');
      } else if (task.via === 'word') {
        jump(task.line);
        type(task.goal.startsWith('export') ? '2w' : 'w');
      } else if (task.all) {
        assert.equal(task.text.split(task.before).length, 8);
        type(':%s/' + task.before + '/' + task.after + '/g');
        press('Enter');
      } else {
        jump(task.line);
        if (task.title.startsWith('Adjust')) {
          type('wwwciw' + task.goal.match(/\d+/)[0]);
          press('Escape');
        } else if (task.title.startsWith('Empty')) type('$hdi[');
        else if (task.title.startsWith('Update')) {
          type('$hhci"' + task.goal.split('"')[1]);
          press('Escape');
        } else if (task.title.startsWith('Wrap the return')) type('$hhysiw)');
        else type(task.goal.includes('( limit )') ? '$hhysi{(' : '$hhysi{)');
      }
      assert.equal(element('score').textContent, (i + 1) + ' completed', task.title + ' ' + task.goal);
    }
  }
});

test('literal search wraps both ways and substitutions support undo', () => {
  const { press, state } = setup([{ text: 'a.a a.a\na.a', target: 'unused' }]);
  const enter = keys => { [...keys].forEach(press); press('Enter'); };
  enter('/a.a');
  assert.equal(state.cursor(), 4);
  press('N');
  assert.equal(state.cursor(), 0);
  press('N');
  assert.equal(state.cursor(), 8);
  press('n');
  assert.equal(state.cursor(), 0);
  enter(':s/a.a/b/g');
  assert.equal(state.text(), 'b b\na.a');
  press('u');
  assert.equal(state.text(), 'a.a a.a\na.a');
});

test('arrows are intercepted in both editor modes', () => {
  const { element, press, click } = setup();
  click('blockTab');
  for (const mode of ['normal', 'insert']) {
    if (mode === 'insert') press('i');
    for (const key of ['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft']) {
      let prevented = false;
      element('editor').listeners.keydown({ key, preventDefault() { prevented = true; } });
      assert.equal(prevented, true);
    }
  }
});

test('no-arrow runs vary and every displayed hint solves its checkpoint', () => {
  const { element, press, click, state } = setup([], Math.random);
  let previous;
  for (let run = 0; run < 20; run++) {
    click('flowTab');
    assert.notEqual(state.task().goal, previous);
    previous = state.task().goal;
    assert.equal(state.text().split('\n').length, 37);
    for (let i = 1; i <= 60; i++) {
      assert.equal(state.task().line > 37, i % 2 === 1);
      const { hint, target } = state.task();
      for (const key of hint) press(({ '↵': 'Enter', '⎋': 'Escape', '␣': ' ' })[key] || key);
      assert.equal(state.text(), target, hint);
      assert.equal(element('score').textContent, i + ' completed', hint);
    }
    assert.equal(state.text().split('\n').length, 43);
    assert.match(element('feedback').textContent, /All edits complete/);
  }
});

test('o opens below a middle line and undo restores the buffer', () => {
  const { element, press, state } = setup([{ text: 'one\ntwo', cursor: 1, target: 'unused' }]);
  press('o');
  assert.match(element('editorMode').textContent, /INSERT/);
  press('x');
  press('Escape');
  assert.equal(state.text(), 'one\nx\ntwo');
  assert.match(element('editorMode').textContent, /NORMAL/);
  press('u');
  assert.equal(state.text(), 'one\ntwo');
});

test('Escape and Caps Lock exit insert once and cancel searches', () => {
  const { element, press, click, state } = setup();
  click('flowTab');
  const release = element('editor').listeners.keyup;
  for (const key of ['Escape', 'CapsLock']) {
    press('A');
    press('x');
    press(key);
    const at = state.cursor();
    release({ key });
    assert.equal(state.cursor(), at);
    assert.match(element('editorMode').textContent, /NORMAL/);
    press('/');
    press('z');
    release({ key });
    assert.match(element('editorMode').textContent, /NORMAL/);
    press('i');
    release({ key });
    assert.match(element('editorMode').textContent, /NORMAL/);
  }
});

test('visual changes require selection and support backward motion', () => {
  const { element, press, click, state } = setup();
  click('flowTab');
  const task = state.task();
  task.visual = true;
  task.target = 'OK' + task.text.slice(2);
  for (const key of ['c','i','w','O','K','Escape']) press(key);
  assert.equal(element('score').textContent, '0 completed');
  click('reset');
  for (const key of ['l','v','h']) press(key);
  assert.match(element('editorMode').textContent, /VISUAL/);
  press('c');
  assert.match(element('editorMode').textContent, /INSERT/);
  for (const key of ['O','K','Escape']) press(key);
  assert.equal(element('score').textContent, '1 completed');
});
