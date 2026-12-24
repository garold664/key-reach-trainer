const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function setup(extraTasks = []) {
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) elements.set(id, { id, textContent: '', className: '', value: '', hidden: false, listeners: {}, setAttribute() {}, append() {}, focus() {}, addEventListener(type, fn) { this.listeners[type] = fn; } });
    return elements.get(id);
  }
  const document = { getElementById: element, createTextNode: text => ({ text }), createElement: () => element(Symbol()), addEventListener() {} };
  const math = Object.create(Math);
  math.random = () => 0.5;
  let source = fs.readFileSync(path.join(__dirname, '..', 'vim.js'), 'utf8');
  source = source.replace("  let style = 'editing'", `  editing.unshift(...${JSON.stringify(extraTasks)});\n  let style = 'editing'`);
  vm.runInNewContext(source, { document, Math: math, Set });
  const press = key => element('editor').listeners.keydown({ key, preventDefault() {} });
  const click = id => element(id).listeners.click();
  click('editingTab');
  return { element, press, click };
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

test('one continuous code run accepts all edits without skipping or losing changes', () => {
  const { element, press, click } = setup();
  click('blockTab');
  const commands = [
    '2Gwwwci"Updates!', '3Gwwciw50!', '4Gwwciw5!', '5Gwwwci"dark!',
    '6Gwwciwfalse!', '7Gwwldi[', '11Gwwwciw2!', '12Gdd',
    '12Gwwwwwci"/messages!', '15Gwwwci"desc!', '16Gwwciwtrue!',
    '20GA // public!', '1Gciwlet!', '10Gwwci(client = api!'
  ];
  for (const [i, command] of commands.entries()) {
    for (const key of command) press(key === '!' ? 'Escape' : key);
    assert.equal(element('score').textContent, (i + 1) + ' completed', element('taskTitle').textContent);
  }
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
