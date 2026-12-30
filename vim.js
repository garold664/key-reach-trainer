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
  let lastTopic, command = '', search = '', motion = '', filename;
  const pick = items => items[Math.floor(Math.random() * items.length)];
  function codeRun() {
    const topics = ['orders','tickets','reviews','invoices','reports','uploads','events','alerts'];
    const topic = pick(topics.filter(name => name !== lastTopic));
    lastTopic = topic;
    filename = topic + '.js';
    const blocks = [];
    const tasks = [];
    const number = () => 10 + Math.floor(Math.random() * 80);
    for (const action of shuffle(['load','sync','audit','exportData','preview','archive','verify','publish']).slice(0, 5)) {
      const name = action + topic[0].toUpperCase() + topic.slice(1);
      const id = action + 'V1';
      const size = number();
      const tag = pick(['beta','alpha','draft','local']);
      const route = '/' + topic + '/' + action;
      const lines = [
        'export function ' + name + '(client) {',
        '  const ' + id + ' = client.open("' + route + '");',
        '  const limit = ' + size + ';',
        '  const tags = ["' + tag + '"];',
        '  const label = `' + action + ': ${limit}`;',
        '  ' + id + '.configure({ limit, tags });',
        '  ' + id + '.setLabel(label);',
        '  ' + id + '.start();',
        '  const rows = ' + id + '.read();',
        '  ' + id + '.close();',
        '  return ' + id + '.format(rows);',
        '}'
      ];
      const steps = shuffle(['validate(tags)', 'cache(limit)', 'log(label)', 'trace(tags)', 'retry(3)']);
      lines.splice(7, 1, ...steps.slice(0, 1 + Math.floor(Math.random() * 3)).map((step, i) =>
        i === 0 ? '  ' + id + '.' + step : '    .' + step));
      lines[lines.length - 5] += '.start();';
      if (Math.random() < 0.5) lines.splice(-3, 0, '  if (!rows.length) {', '    return [];', '  }');
      blocks.push(lines.join('\n'));
      const renamed = blocks.length % 2 ? topic + action + 'Batch' : action + pick(['V2', 'V10', 'R3']);
      const word = pick([name, 'limit', 'tags', 'label']);
      const spaced = Math.random() < 0.5;
      tasks.push(
        { title: 'Find ' + name, find: name, via: '/', hint: '/' + name + ' then Enter' },
        { title: 'Jump to the matching closing brace of ' + name, find: lines[0], via: '%', hint: 'On the function header use $ then %.' },
        { title: 'Land on the first letter of ' + word, find: word, via: 'word', hint: word === name ? 'On the header use 0ww.' : 'On the goal line use ^w.' },
        { title: 'Rename all 7 uses of ' + id, before: id, after: renamed, all: true, hint: ':%s/' + id + '/' + renamed + '/g then Enter' },
        { title: 'Adjust the limit in ' + name, before: lines[2], after: lines[2].replace(String(size), String(size + number())), hint: 'Move to the number, use ciw, type the new value and press Esc.' },
        { title: 'Wrap the expression inside the template braces', before: lines[4], after: lines[4].replace('{limit}', spaced ? '{( limit )}' : '{(limit)}'), hint: 'Place the cursor on limit inside the braces and type ysi{' + (spaced ? '(' : ')') },
        pick([
          { title: 'Empty the tags in ' + name, before: lines[3], after: '  const tags = [];', hint: 'Move inside the brackets and type di[.' },
          { title: 'Update the endpoint for ' + name, before: lines[1], after: lines[1].replace(route, route + '/latest'), hint: 'Move inside the string and type ci" followed by the new path and Esc.' },
          { title: 'Wrap the return value in ' + name, before: lines.at(-2), after: lines.at(-2).replace('rows', '(rows)'), hint: 'On rows type ysiw)' }
        ])
      );
    }
    let buffer = blocks.join('\n\n');
    const order = shuffle(tasks);
    // Resolve each line against the current file, including earlier renames.
    const renames = new Map();
    return order.map(task => {
      const text = buffer;
      const block = Math.floor(tasks.indexOf(task) / 7);
      const from = text.indexOf(blocks[block].split('\n')[0]);
      let needle = task.find || task.before;
      let after = task.after;
      for (const [oldName, newName] of renames) {
        needle = needle.replaceAll(oldName, newName);
        after = after?.replaceAll(oldName, newName);
      }
      const at = text.indexOf(needle, from);
      if (at < 0) throw Error('Missing challenge target');
      const targetCursor = task.via === '%' ? text.indexOf('\n}', at) + 1 : at;
      const line = text.slice(0, targetCursor).split('\n').length;
      const category = 'Code challenge · Line ' + line;
      if (task.via) {
        const description = 'Finish with ' + ({word:'w or b', '/':'a / search or n or N', '%':'% from the opening brace'})[task.via] + '. Keep the code unchanged.';
        const goal = text.split('\n')[line - 1];
        return { ...task, text, targetCursor, line, category, description, goal };
      }
      if (task.all) renames.set(needle, after);
      const target = task.all ? text.replaceAll(needle, after) : text.slice(0, at) + after + text.slice(at + needle.length);
      buffer = target;
      const goal = task.all ? needle + ' → ' + after : after;
      const description = task.all ? 'Change every occurrence in the file. Keep everything else intact.' : 'Match the goal line and leave the rest of the file intact.';
      return { ...task, text, target, goal, line, category, description };
    });
  }
  let storySelected = true, lastStory;
  function storyRun() {
    lastStory = generateStory(pick, shuffle, lastStory);
    const revisions = [];
    baseline = lastStory.draft.split('\n').map((draft, row) => {
      if (!draft) return '';
      const [, prefix, original = '', replacement, suffix] = draft.match(/^(.*?)\[(?:([^|]+)\|)?([^\]]+)\](.*)$/);
      const line = row + 1;
      const goal = prefix + replacement + suffix;
      revisions.push({ line, prefix, original, replacement, suffix, goal });
      return prefix + original + suffix;
    });

    // Turn optional details into either removable clauses or alternate drafts.
    const candidates = shuffle(revisions.filter(edit => !edit.original && edit.replacement.endsWith(' ')
      && phraseDrafts[edit.replacement.trim()]));
    const phrases = candidates.slice(0, 12);
    phrases.forEach((edit, i) => {
      const phrase = edit.replacement.trim();
      const remove = i < 6;
      edit.original = remove ? edit.replacement : phraseDrafts[phrase];
      edit.replacement = remove ? '' : phrase;
      if (!remove) edit.suffix = ' ' + edit.suffix;
      edit.goal = edit.prefix + edit.replacement + edit.suffix;
      baseline[edit.line - 1] = edit.prefix + edit.original + edit.suffix;
    });

    // Keep searches unambiguous even if other lines have already been edited.
    const variants = [...baseline, ...revisions.map(edit => edit.goal)];
    function makeTask({ line, prefix, original, replacement, suffix, goal }) {
      const visual = Boolean(original);
      const category = 'Story · Line ' + line;
      const before = suffix.match(/^\w+(?: \w+)?/)?.[0] || suffix[0];
      const after = prefix.trim().split(' ').slice(-2).join(' ');
      const addition = suffix ? 'Insert “' + replacement.trim() + '” before “' + before + '”'
        : 'Append “' + replacement.trim() + '” after “' + after + '”';
      const range = original.includes(' ');
      const remove = !replacement;
      const changeTitle = remove ? 'Delete “' + original.trim() + '”' : 'Replace “' + original + '” with “' + replacement + '”';
      const title = visual ? changeTitle : addition;
      const position = suffix ? 'Move to the first character of “' + before + '” and press i.' : 'Press A at any position on this line.';
      const spacing = replacement.startsWith(' ') ? 'Start with one space' : 'Include one space at the end';
      const rangeHelp = remove ? 'Press v and select the underlined phrase including its trailing space. Press d to delete it.'
        : 'Press v and select the underlined phrase without the following space. Press c, type the replacement and press Esc.';
      const description = range ? rangeHelp : visual ? 'Move onto the word and use ciw to change it directly, or viwc to select it first. Type the replacement and press Esc.'
        : position + ' ' + spacing + ' (␣), then press Esc.';
      const words = prefix.match(/\w+|[^\w\s]+/g)?.length || 0;
      const steps = words > 1 ? words + 'w' : words ? 'w' : '';
      let move = line + 'G' + steps;
      const contents = original + suffix;
      const term = contents.match(/^\w+/)?.[0];
      if (words >= 4 && term && variants.filter(value => value.includes(term)).length === 1) {
        move = '/' + term + '↵';
      }
      let keys = move + (visual ? 'ciw' : 'i');
      if (range) {
        const size = original.trim().split(' ').length;
        keys = move + 'v' + size + 'w' + (remove ? 'hd' : 'hhc');
      }
      if (!contents) keys = line + 'GA';
      else if (!visual && suffix.length === 1) keys = line + 'G$i';
      const hint = (keys + replacement).replaceAll(' ', '␣') + (remove ? '' : '⎋');
      return { line, goal, title, category, description, hint, visual, prefix, original, replacement, suffix };
    }

    const additions = shuffle(revisions.filter(edit => !edit.original));
    const words = shuffle(revisions.filter(edit => edit.original && !edit.original.includes(' ')));
    const typing = shuffle([...additions, ...words.splice(0, 30 - additions.length)]);
    const changes = shuffle([...phrases, ...words.slice(0, 30 - phrases.length)]);
    return typing.flatMap((edit, i) => [makeTask(edit), makeTask(changes[i])]);
  }

  let lastProject;
  function flowRun() {
    const projects = [
      ['atlas', 'map tiles', 'north'], ['harbor', 'ferry routes', 'coast'],
      ['grove', 'tree surveys', 'park'], ['orbit', 'satellite images', 'sky'],
      ['pulse', 'heart rate samples', 'clinic'], ['studio', 'audio tracks', 'stage'],
      ['shelf', 'library loans', 'branch'], ['prism', 'color palettes', 'gallery']
    ];
    const first = pick(projects.filter(([name]) => name !== lastProject));
    lastProject = first[0];
    const others = shuffle(projects.filter(project => project !== first));
    const tasks = [], lines = [], revisions = [], notes = [];
    const number = () => 10 + Math.floor(Math.random() * 80);

    function write(row, goal, title, keys) {
      lines[row] = goal;
      const line = row + 1;
      const category = 'No arrows · Line ' + line;
      const visual = row < notesStart;
      const description = visual ? 'Jump to the target, press v to select, then c to replace. Type the change and press Esc.' : 'Continue the note in Insert mode. Press Esc to return to the file.';
      const hint = keys.replaceAll(' ', '␣') + '⎋';
      tasks.push({ line, goal, title, category, description, hint, visual });
    }

    for (const [name, subject, zone] of [first, ...others.slice(0, 5)]) {
      const start = lines.length;
      const owner = pick(['Mira', 'Theo', 'Nora', 'Jules', 'Sam']);
      const day = pick(['Monday', 'Tuesday', 'Thursday', 'Friday']);
      const method = pick(['load', 'fetch', 'collect', 'read']);
      const limit = number();
      const quote = pick(['draft', 'pending', 'private']);
      const label = name + 'Status';
      const action = pick(['Review', 'Check', 'Update', 'Verify']);
      const rows = [
        '// ' + action + ' the ' + subject + ' before ' + day + '.',
        'const ' + name + ' = await ' + method + '("' + zone + '", ' + limit + ');',
        '// ' + owner + ' will ' + pick(['test the new filter', 'inspect the results', 'review the latest batch']) + '.',
        'const ' + label + ' = "' + quote + '";',
        pick(['send', 'publish', 'save']) + '(' + name + ', ' + label + ');'
      ];
      lines.push(...rows, '');
      notes.push([
        '// ' + name + ' handoff:',
        ' ' + pick(['compare the', 'check the', 'validate the']),
        ' ' + subject,
        ' ' + pick(['against the baseline', 'with the team', 'before release']),
        ' and ' + pick(['flag any gaps.', 'record the results.', 'share a summary.'])
      ]);

      const edits = [
        () => {
          const next = pick(['Saturday', 'Sunday', 'Wednesday']);
          write(start, rows[0].replace(day, next), 'Move the deadline to ' + next,
            (start + 1) + 'G$bvec' + next);
        },
        () => {
          const row = start + 1;
          if (Math.random() < 0.5) {
            const size = String(limit + number());
            write(row, rows[1].replace(String(limit), size), 'Increase the batch size to ' + size,
              (row + 1) + 'G$hhviwc' + size);
            return;
          }
          const next = zone + pick(['-east', '-west', '-central']);
          write(row, rows[1].replace(zone, next), 'Change the source to ' + next,
            '/' + zone + '↵vi"c' + next);
        },
        () => {
          const row = start + 2;
          if (Math.random() < 0.5) {
            const next = pick(['Alex', 'Kai', 'Leah']);
            write(row, rows[2].replace(owner, next), 'Assign the review to ' + next,
              (row + 1) + 'Gwvec' + next);
            return;
          }
          const suffix = pick([' before lunch', ' after the demo', ' at noon', ' tomorrow']);
          const goal = rows[2].slice(0, -1) + suffix + '.';
          const replacement = goal.slice(goal.lastIndexOf(' ', goal.indexOf(suffix) - 1) + 1);
          write(row, goal, 'Expand the end of the review note', (row + 1) + 'G$bv$c' + replacement);
        },
        () => {
          const row = start + 3;
          const next = pick(['ready', 'approved', 'public']);
          write(row, rows[3].replace(quote, next), 'Set the status to ' + next,
            (row + 1) + 'G$hvi"c' + next);
        },
        () => {
          const row = start + 4;
          if (Math.random() < 0.5) {
            const args = label + ', ' + name;
            const goal = rows[4].replace(name + ', ' + label, args);
            write(row, goal, 'Reverse the two arguments', (row + 1) + 'G$hvi(c' + args);
            return;
          }
          const prefix = pick(['await ', 'void ']);
          const call = rows[4].split('(')[0];
          write(row, prefix + rows[4], 'Prefix the final call with ' + prefix.trim(), (row + 1) + 'Gviwc' + prefix + call);
        }
      ];
      revisions.push(...edits);
    }

    lines.push('// Handoff notes');
    const notesStart = lines.length;
    baseline = lines.slice();
    const queue = shuffle(revisions);
    for (const note of notes) {
      const row = lines.length;
      for (const [part, chunk] of note.entries()) {
        const goal = (lines[row] || '') + chunk;
        const title = part ? 'Return and append “' + chunk.trim() + '”' : 'Start the ' + note[0].slice(3, -1) + ' note';
        const keys = (part ? 'GA' : 'Go') + chunk;
        write(row, goal, title, keys);
        const revise = queue.pop();
        revise();
      }
    }
    return tasks;
  }
  let baseline, checkpoint, checklist, visualRow;
  function showFlowGoal() {
    const task = current();
    $('category').textContent = task.category;
    $('taskTitle').textContent = task.title;
    $('taskDescription').textContent = task.description;
    const target = $('target');
    target.textContent = '';
    if (!storySelected) {
      target.textContent = task.goal;
      return;
    }
    const change = document.createElement('mark');
    change.textContent = task.replacement.replace(/^ | $/g, '␣');
    target.append(task.prefix, change, task.suffix);
  }

  function buildChecklist() {
    const panel = $('goals');
    $('checklistHelp').textContent = storySelected
      ? 'The blue pin marks where to type. Select underlined phrases with v, then use c to change or d to delete. Deletions are checked immediately.'
      : 'Pick any Visual edit. Write the notes in order. Esc checks the file.';
    panel.textContent = '';
    checklist = list.map((task, i) => {
      const row = document.createElement('button');
      row.type = 'button';
      const number = document.createElement('span');
      number.textContent = String(i + 1);
      const detail = document.createElement('span');
      const line = document.createElement('small');
      const storyLabel = !task.replacement ? ' · Delete phrase' : task.original?.includes(' ') ? ' · Change phrase' : ' · Change word';
      const changeLabel = storySelected ? storyLabel : ' · Visual change';
      line.textContent = 'Line ' + task.line + (task.visual ? changeLabel : ' · Type');
      const goal = document.createElement('code');
      goal.textContent = storySelected ? task.title : task.goal;
      detail.append(line, goal);
      row.append(number, detail);
      row.addEventListener('click', () => {
        if (finished || completed.has(i)) return;
        index = storySelected || task.visual ? i : list.findIndex((entry, n) => !entry.visual && !completed.has(n));
        showFlowGoal();
        drawStoryMarker();
        updateChecklist(index !== i);
        feedback(index === i ? '' : 'Finish the highlighted note first. You can make any Visual edit now.');
        $('editor').focus({ preventScroll: true });
      });
      panel.append(row);
      return { row, number };
    });
    updateChecklist(true);
  }

  function updateChecklist(scroll) {
    $('progress').textContent = $('filename').textContent + ' · ' + list.length + ' tasks in this file';
    $('score').textContent = completed.size + ' completed';
    checklist.forEach(({ row, number }, i) => {
      const done = completed.has(i);
      row.disabled = done;
      row.setAttribute('aria-current', i === index && !done ? 'step' : 'false');
      number.textContent = done ? '✓' : String(i + 1);
    });
    if (!scroll || finished) return;
    const panel = $('goals'), row = checklist[index].row;
    if (row.offsetTop < panel.scrollTop || row.offsetTop + row.offsetHeight > panel.scrollTop + panel.clientHeight) {
      panel.scrollTop = Math.max(0, row.offsetTop - 60);
    }
    if (row.offsetLeft < panel.scrollLeft || row.offsetLeft + row.offsetWidth > panel.scrollLeft + panel.clientWidth) panel.scrollLeft = row.offsetLeft;
  }

  // Check all lines against the same live document, regardless of the highlighted goal.
  function checkFlow() {
    if (mode !== 'normal' || finished || text === checkpoint.text) return;
    const lines = text.split('\n');
    const accepted = baseline.slice();
    const done = new Set();
    let missedVisual = false;
    list.forEach((task, i) => {
      const row = task.line - 1;
      const value = lines[row];
      if (task.visual) {
        if (value !== task.goal) return;
        if (!storySelected && !completed.has(i) && visualRow !== row) {
          missedVisual = true;
          return;
        }
      } else if (storySelected ? value !== task.goal : !value?.startsWith(task.goal)) return;
      accepted[row] = task.goal;
      done.add(i);
    });
    const clean = accepted.join('\n');
    const incomplete = clean !== text;
    if (incomplete && (done.size <= completed.size || done.size === list.length || ![...completed].every(i => done.has(i)))) {
      const task = current();
      const misplaced = storySelected && !task.visual && lines[task.line - 1]?.includes(task.replacement.trim());
      const guidance = misplaced ? 'Check placement and spaces. ' + task.title + '. Press u to undo.'
        : 'An edit is unfinished. Continue typing or reset to the last saved edit.';
      feedback(missedVisual ? 'Use u, then v to select and c to replace.' : guidance, 'bad');
      return;
    }
    const previous = completed.size;
    completed = done;
    checkpoint = { text: clean, cursor };
    visualRow = undefined;
    finished = done.size === list.length;
    if (finished) {
      $('taskTitle').textContent = 'All ' + list.length + ' tasks complete';
      $('taskDescription').textContent = 'Your finished file is below.';
      $('target').textContent = '';
      feedback('All edits complete! Press Ctrl + Enter for a fresh run.', 'ok');
    } else {
      index = list.findIndex((_, i) => !done.has(i));
      showFlowGoal();
      feedback(previous < done.size ? 'Saved. Follow the highlight or choose another edit.' : 'Checklist updated.', 'ok');
    }
    if (incomplete) feedback('Edit checked off. Finish your other changes or reset unsaved edits.', 'ok');
    drawStoryMarker();
    updateChecklist(true);
  }
  let count = '';
  let style = 'editing', list = [], index = 0, completed = new Set(), finished = false;
  let text = '', cursor = 0, mode = 'normal', pending = '', undo = [];
  const shuffle = values => values.map(value => ({ value, sort: Math.random() })).sort((a, b) => a.sort - b.sort).map(item => item.value);
  const current = () => list[index];
  function feedback(message = '', kind = '') { $('feedback').textContent = message; $('feedback').className = 'feedback ' + kind; }
  // Keep the marker outside the text so it never consumes a Vim column.
  const marker = document.createElement('span');
  marker.id = 'editMarker';
  marker.setAttribute('aria-hidden', 'true');
  function drawStoryMarker() {
    marker.hidden = true;
    if (style !== 'flow' || !storySelected || finished) return;
    const { line, prefix, original, visual } = current();
    const value = text.split('\n')[line - 1];
    if (!value?.startsWith(prefix + original)) return;
    marker.className = visual ? 'word-marker' : 'insert-marker';
    marker.setAttribute('style', '--row:' + (line - 1) + ';--column:' + prefix.length + ';--length:' + original.length);
    marker.hidden = false;
  }
  function drawEditor() {
    const editor = $('editor'); editor.textContent = '';
    $('lines').textContent = text.split('\n').map((_, i) => i + 1).join('\n');
    const before = document.createTextNode(text.slice(0, cursor));
    const caret = document.createElement('span'); caret.className = 'cursor'; caret.textContent = !text[cursor] || text[cursor] === '\n' ? ' ' : text[cursor];
    const after = document.createTextNode(text.slice(cursor + (text[cursor] === '\n' ? 0 : 1)));
    if (mode === 'visual') {
      const left = Math.min(anchor, cursor), right = Math.max(anchor, cursor);
      const selection = document.createElement('span');
      selection.className = 'selection';
      const head = document.createTextNode(text.slice(0, left));
      const tail = document.createTextNode(text.slice(right + 1));
      caret.textContent = text[cursor] === '\n' ? ' ' : text[cursor] || ' ';
      selection.textContent = cursor === left ? text.slice(left + 1, right + 1) : text.slice(left, right);
      if (cursor === left) editor.append(head, caret, selection, tail);
      else editor.append(head, selection, caret, tail);
    } else editor.append(before, caret, after);
    editor.append(marker);
    drawStoryMarker();
    const active = command ? (command.startsWith('/') ? 'search' : 'command') : mode;
    const label = { visual: 'VISUAL · Select', normal: 'NORMAL · Move', insert: 'INSERT · Type', search: 'SEARCH', command: 'COMMAND' };
    $('editorMode').textContent = label[active] + ' ' + (command || count + pending);
    $('editorMode').setAttribute('data-mode', active);
    editor.setAttribute('data-mode', active);
    const pane = editor.parentElement;
    if (pane) {
      const y = caret.offsetTop, x = caret.offsetLeft + editor.offsetLeft;
      if (y < pane.scrollTop || y + 24 > pane.scrollTop + pane.clientHeight) pane.scrollTop = y - pane.clientHeight / 2;
      if (x < pane.scrollLeft || x + 16 > pane.scrollLeft + pane.clientWidth) pane.scrollLeft = x - pane.clientWidth / 2;
    }
    $('position').textContent = 'Ln ' + text.slice(0, cursor).split('\n').length + ' · Col ' + (cursor - lineStart() + 1);
  }
  function updateProgress() { $('progress').textContent = `Task ${index + 1} of ${list.length}`; $('score').textContent = `${completed.size} completed`; }
  function loadTask() {
    const task = current(); finished = false; command = ''; count = ''; pending = ''; undo = []; mode = 'normal';
    const flow = style === 'flow';
    const story = flow && storySelected;
    $('workspace').setAttribute('data-flow', String(flow));
    $('workspace').setAttribute('data-story', String(story));
    $('flowOptions').hidden = !flow;
    $('storyTab').setAttribute('aria-pressed', storySelected);
    $('codeTab').setAttribute('aria-pressed', !storySelected);
    $('checklist').hidden = !flow;
    $('reset').textContent = flow ? 'Reset unsaved edits' : 'Reset task';
    $('flowTab').setAttribute('aria-pressed', style === 'flow');
    $('blockTab').setAttribute('aria-pressed', style === 'block');
    $('next').hidden = style === 'block' || style === 'flow';
    const flowName = story ? lastStory.title : 'projects.js';
    $('filename').textContent = style === 'block' ? filename : flow ? flowName : 'practice.txt';
    $('category').textContent = task.category; $('taskTitle').textContent = task.title;
    $('taskDescription').textContent = task.description || 'Type the default command for this action.';
    $('editingArea').hidden = style === 'recall'; $('recallArea').hidden = style !== 'recall';
    $('editingTab').setAttribute('aria-pressed', style === 'editing'); $('recallTab').setAttribute('aria-pressed', style === 'recall');
    $('next').textContent = index === list.length - 1 ? 'Finish run →' : 'Next task →';
    $('hint').textContent = 'Show hint'; feedback(); updateProgress();
    if (style !== 'recall') {
      text = flow ? baseline.join('\n') : task.text;
      cursor = task.cursor ?? 0;
      $('target').textContent = task.target === undefined ? 'Move the highlighted cursor to the requested position.' : `Goal: ${task.target || '(empty line)'}`;
      if (style === 'block') $('target').textContent = (task.all ? 'Goal · entire file' : 'Goal · line ' + task.line) + '\n' + task.goal;
      if (flow) {
        visualRow = undefined;
        checkpoint = { text, cursor };
        showFlowGoal();
        buildChecklist();
      }
      drawEditor(); $('editor').focus();
    } else { $('answer').value = ''; $('answer').focus(); }
  }
  function start(nextStyle = style) {
    search = '';
    style = nextStyle;
    if (style === 'flow') list = storySelected ? storyRun() : flowRun();
    else if (style === 'block') list = codeRun();
    else list = shuffle(style === 'editing' ? editing : recall);
    index = 0;
    completed = new Set();
    loadTask();
  }
  function complete() { if (finished) return; finished = true; completed.add(index); updateProgress(); feedback('Correct! Use Next task to continue.', 'ok'); }
  function checkEditing() {
    if (style === 'flow') return checkFlow();
    const task = current();
    const reached = task.target !== undefined ? text === task.target && mode === 'normal' : text === task.text && mode === 'normal' && cursor === task.targetCursor;
    if (!reached || (task.via && motion !== task.via)) return;
    complete();
    if (style !== 'block') return;
    if (index + 1 === list.length) {
      feedback('All edits complete! Press Ctrl + Enter for a fresh run.', 'ok');
      return;
    }
    index++;
    current().cursor = cursor;
    loadTask();
    feedback('Task complete. Continue in the same file.', 'ok');
  }
  function saveUndo() { undo.push({ text, cursor, visualRow }); }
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
    if (mode !== 'insert') cursor = Math.min(cursor, lineLast(cursor));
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
  function findMatch(back = false) {
    if (!search) return feedback('Enter a search term first.', 'bad');
    let at = back ? (cursor ? text.lastIndexOf(search, cursor - 1) : -1) : text.indexOf(search, cursor + 1);
    if (at < 0) at = back ? text.lastIndexOf(search) : text.indexOf(search);
    if (at < 0) return feedback('No match for ' + search, 'bad');
    cursor = at;
    motion = '/';
  }
  function execute(input) {
    feedback();
    if (input.startsWith('/')) {
      search = input.slice(1) || search;
      return findMatch();
    }
    const match = input.match(/^:(%?)s([^a-zA-Z0-9\s])(.+)$/);
    if (!match) return feedback('Try :%s/old/new/g', 'bad');
    const [, file, separator, body] = match;
    const [old, replacement, flag = '', ...extra] = body.split(separator);
    if (!old || replacement === undefined || extra.length || !['', 'g'].includes(flag)) {
      return feedback('Use :%s/old/new/g or :s/old/new/', 'bad');
    }
    search = old;
    const start = file ? 0 : lineStart(), end = file ? text.length : lineEnd();
    const region = text.slice(start, end);
    if (!region.includes(old)) return feedback('No match for ' + old, 'bad');
    const changed = region.split('\n').map(line => flag ? line.replaceAll(old, () => replacement) : line.replace(old, () => replacement)).join('\n');
    saveUndo();
    text = text.slice(0, start) + changed + text.slice(end);
    cursor = start + changed.slice(0, region.indexOf(old)).lastIndexOf('\n') + 1;
  }
  function jumpPair() {
    const start = cursor;
    while (cursor < lineEnd() && !'(){}[]'.includes(text[cursor])) cursor++;
    const pair = textObject(text[cursor], true);
    if (!pair) { cursor = start; return feedback('No matching bracket.', 'bad'); }
    cursor = cursor === pair[0] ? pair[1] - 1 : pair[0];
    motion = '%';
  }
  function surround(key) {
    const range = textObject(pending[3], pending[2] === 'a');
    pending = '';
    const pairs = { '(': ['( ', ' )'], ')': ['(', ')'], '[': ['[ ', ' ]'], ']': ['[', ']'], '{': ['{ ', ' }'], '}': ['{', '}'] };
    const wrap = pairs[key] || (['"', "'", '\x60'].includes(key) && [key, key]);
    if (!range || !wrap) return feedback('Check the text object and delimiter.', 'bad');
    const [start, end] = range;
    saveUndo();
    text = text.slice(0, start) + wrap[0] + text.slice(start, end) + wrap[1] + text.slice(end);
    cursor = start;
  }
  let anchor = 0;
  function visualKey(key) {
    if (pending === 'g' && key !== 'g') pending = '';
    if (pending === 'vi' || pending === 'va') {
      const range = textObject(key, pending === 'va');
      pending = '';
      if (!range || range[0] === range[1]) feedback('No matching selection here.', 'bad');
      else { anchor = range[0]; cursor = range[1] - 1; }
    } else if (key === 'i' || key === 'a') {
      pending = 'v' + key;
    } else if (key === 'v') {
      leaveMode();
      return;
    } else if (key === 'o') {
      [anchor, cursor] = [cursor, anchor];
    } else if (key === 'c' || key === 'd' || key === 's') {
      const start = Math.min(anchor, cursor);
      const end = Math.max(anchor, cursor) + 1;
      saveUndo();
      text = text.slice(0, start) + text.slice(end);
      cursor = start;
      mode = key === 'd' ? 'normal' : 'insert';
      visualRow = mode === 'insert' ? text.slice(0, start).split('\n').length - 1 : undefined;
      pending = count = '';
    } else if (key === 'e') {
      let pos = cursor + 1;
      while (pos < text.length && /\s/.test(text[pos])) pos++;
      while (pos + 1 < text.length && charClass(text[pos + 1]) === charClass(text[pos])) pos++;
      cursor = Math.min(pos, Math.max(0, text.length - 1));
    } else if ('hjklwb0^$Gg/%nN123456789'.includes(key)) {
      return false;
    } else feedback('Use a motion, then c to replace the selection.', 'bad');
    clampCursor(); drawEditor(); checkEditing();
    return true;
  }
  function editorKey(e) {
    if (isEscape(e)) {
      e.preventDefault();
      if (!finished && !e.repeat) leaveMode();
      return;
    }
    if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      feedback('Use h, j, k or l to move in Normal mode.', 'bad');
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || finished) return;
    const key = e.key;
    motion = '';
    if (key === 'Tab') return;
    if (command) {
      if (key.length !== 1 && !['Backspace', 'Enter'].includes(key)) return;
      e.preventDefault();
      if (key === 'Enter') { execute(command); command = ''; }
      else if (key === 'Backspace') command = command.slice(0, -1);
      else command += key;
      clampCursor(); drawEditor(); checkEditing(); return;
    }
    if (mode === 'insert') {
      if (key === 'Backspace') { e.preventDefault(); if (cursor > 0) { text = text.slice(0, cursor - 1) + text.slice(cursor); cursor--; } }
      else if (key === 'Enter' || key.length === 1) { e.preventDefault(); const value = key === 'Enter' ? '\n' : key; text = text.slice(0, cursor) + value + text.slice(cursor); cursor += value.length; }
      else return;
      clampCursor(); drawEditor(); checkEditing(); return;
    }
    if (key.length !== 1) return;
    e.preventDefault();
    if (mode === 'visual' && visualKey(key) !== false) return;
    if (!pending && (/^[1-9]$/.test(key) || (count && key === '0'))) {
      count = (count + key).slice(0, 5);
      drawEditor();
      return;
    }
    if (count) {
      const n = Number(count);
      count = '';
      if (key === 'w' || key === 'b') {
        const step = key === 'w' ? nextWord : previousWord;
        for (let i = 0; i < n; i++) {
          const next = step(cursor);
          if (next === cursor) break;
          cursor = next;
        }
        motion = 'word';
        clampCursor(); drawEditor(); checkEditing(); return;
      }
      if (key !== 'G') { feedback('Use a count with w, b or G.', 'bad'); drawEditor(); return; }
      const lines = text.split('\n');
      const row = Math.min(n, lines.length) - 1;
      cursor = lines.slice(0, row).reduce((sum, line) => sum + line.length + 1, 0) + lines[row].search(/\S|$/);
    } else if (pending.startsWith('y')) {
      if (pending.length === 4) surround(key);
      else if (pending === 'y' ? key === 's' : pending === 'ys' ? 'ia'.includes(key) : true) pending += key;
      else { pending = ''; feedback('Try ysiw) or ysi{(', 'bad'); }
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
        v: () => { anchor = cursor; mode = 'visual'; },
        h: () => { cursor = Math.max(lineStart(), cursor - 1); }, l: () => { cursor = Math.min(lineLast(), cursor + 1); },
        j: () => moveLine(1), k: () => moveLine(-1), '0': () => { cursor = lineStart(); }, '$': () => { cursor = lineLast(); },
        '^': () => { const start = lineStart(), line = text.slice(start, lineEnd()); cursor = start + line.search(/\S|$/); },
        g: () => { pending = 'g'; }, G: () => { cursor = lineStart(text.length); },
        '/': () => { command = '/'; }, ':': () => { command = ':'; },
        n: () => findMatch(), N: () => findMatch(true), '%': jumpPair,
        y: () => { pending = 'y'; },
        w: () => { motion = 'word'; cursor = nextWord(cursor); }, b: () => { motion = 'word'; cursor = previousWord(cursor); },
        x: () => { if (cursor < lineEnd()) { saveUndo(); text = text.slice(0, cursor) + text.slice(cursor + 1); } },
        d: () => { pending = 'd'; }, c: () => { pending = 'c'; },
        u: () => { const previous = undo.pop(); if (previous) { text = previous.text; cursor = previous.cursor; visualRow = previous.visualRow; } },
        o: () => {
          saveUndo();
          const end = lineEnd();
          text = text.slice(0, end) + '\n' + text.slice(end);
          cursor = end + 1;
          mode = 'insert';
        },
        i: () => { saveUndo(); mode = 'insert'; }, a: () => { saveUndo(); mode = 'insert'; if (cursor < lineEnd()) cursor++; },
        I: () => { saveUndo(); const start = lineStart(), line = text.slice(start, lineEnd()); mode = 'insert'; cursor = start + line.search(/\S|$/); },
        A: () => { saveUndo(); const end = lineEnd(); mode = 'insert'; cursor = end; }
      };
      if (handlers[key]) { feedback(); handlers[key](); }
      else feedback('That command is not supported in this exercise.', 'bad');
    }
    clampCursor(); drawEditor(); checkEditing();
  }

  $('flowTab').addEventListener('click', () => { if (style !== 'flow' || finished) start('flow'); });
  for (const id of ['storyTab', 'codeTab']) {
    $(id).addEventListener('click', () => {
      if (storySelected === (id === 'storyTab')) return;
      storySelected = id === 'storyTab';
      start('flow');
    });
  }
  $('blockTab').addEventListener('click', () => start('block'));
  for (const event of ['beforeinput', 'paste', 'drop', 'cut']) {
    $('editor').addEventListener(event, e => e.preventDefault());
  }
  $('editor').addEventListener('mousedown', e => { e.preventDefault(); $('editor').focus(); });
  function isEscape(event) {
    return ['Escape', 'CapsLock'].includes(event.key) || ['Escape', 'CapsLock'].includes(event.code)
      || (event.ctrlKey && event.key === '[');
  }
  function leaveMode() {
    if (mode === 'insert' && cursor > lineStart()) cursor--;
    mode = 'normal';
    command = pending = count = motion = '';
    feedback();
    clampCursor();
    drawEditor();
    checkEditing();
  }
  // Vimium C can consume Escape and blur the editing host before keydown reaches us.
  const editorHost = $('editor');
  editorHost.addEventListener('blur', event => {
    if (event.relatedTarget || !document.hasFocus() || style === 'recall') return;
    queueMicrotask(() => {
      if (!document.hasFocus() || document.activeElement !== document.body || style === 'recall') return;
      if (mode !== 'normal' || pending || command || count) {
        leaveMode();
      }
      editorHost.focus({ preventScroll: true });
    });
  });
  editorHost.addEventListener('keydown', editorKey);
  document.defaultView?.addEventListener('keydown', event => {
    if (event.target !== editorHost || !isEscape(event)) return;
    event.stopPropagation();
    editorKey(event);
  }, true);
  // Recover a release delivered without its keydown. A completed exit is a no-op.
  editorHost.addEventListener('keyup', event => {
    if (!finished && isEscape(event) && (mode !== 'normal' || pending || command || count)) leaveMode();
  });
  $('recallArea').addEventListener('submit', e => {
    e.preventDefault(); if (finished) return;
    const answer = $('answer').value.trim().replace(/\s+/g, '');
    if (current().answer.includes(answer)) { complete(); return; }
    feedback('Not quite. Try again or show a hint.', 'bad');
  });
  $('hint').addEventListener('click', () => { feedback(current().hint + (style === 'flow' ? '   (␣ space · ↵ Enter · ⎋ Esc)' : '')); if (style !== 'recall') $('editor').focus(); else $('answer').focus(); });
  $('reset').addEventListener('click', () => {
    if (style !== 'flow') return loadTask();
    text = checkpoint.text;
    cursor = checkpoint.cursor;
    mode = 'normal';
    clampCursor();
    visualRow = undefined;
    command = pending = count = '';
    undo = [];
    drawEditor();
    feedback();
    $('editor').focus();
  });
  $('next').addEventListener('click', () => {
    if (index + 1 < list.length) { index++; loadTask(); return; }
    feedback(`Run complete: ${completed.size} of ${list.length} tasks completed. Press Ctrl + Enter for a new run.`, 'ok');
  });
  $('editingTab').addEventListener('click', () => start('editing'));
  $('recallTab').addEventListener('click', () => start('recall'));
  $('restart').addEventListener('click', () => start());
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey) { e.preventDefault(); if (!e.repeat) start(); } }, true);
  if (typeof location !== 'undefined' && location.hash === '#no-arrows') start('flow');
  else start("block");
})();
