(() => {
  const themeSwitch = document.querySelector('.theme-switch');
  const themeButtons = themeSwitch.querySelectorAll('button[data-theme]');

  function setTheme(theme) {
    document.documentElement.dataset.consoleTheme = theme;
    for (const button of themeButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.theme === theme));
    }
  }

  setTheme(document.documentElement.dataset.consoleTheme);
  for (const button of themeButtons) {
    button.addEventListener('click', () => {
      const theme = button.dataset.theme;
      setTheme(theme);
      try {
        localStorage.setItem('dhruv-console-theme', theme);
      } catch (error) {
        // The selected theme still applies for this visit.
      }
    });
  }
  themeSwitch.hidden = false;

  const results = document.querySelector('#results');
  const welcome = document.querySelector('#welcome');
  const transcript = document.querySelector('#transcript');
  const form = document.querySelector('#command-form');
  const input = document.querySelector('#command');
  const history = [];
  let historyIndex = 0;
  let draft = '';

  function looksLikeArithmetic(command) {
    const expression = command.replace(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/gi, '0');
    return /^[0\s()+*/%^×÷−=-]+$/.test(expression) && /[0+*/%^×÷−-]/.test(expression);
  }

  function findOutput(command) {
    if (command === 'describe') command = 'about';
    if (command === 'conferences' || command === 'talks') {
      command = 'research$conferences';
    }
    const research = /^research\$([a-z]+)(?:\[(\d+)\])?$/.exec(command);
    if (research) {
      const [, category, index] = research;
      const list = document.getElementById(`output-research$${category}`);
      if (!list) return 'Invalid research category. Type research to see the categories.';
      if (index === undefined) return list;
      if (Number(index) >= Number(list.dataset.count)) {
        return `Invalid index [${index}]. Type research$${category} to see the available entries.`;
      }
      return document.getElementById(`${list.id}[${Number(index)}]`);
    }
    if (command.startsWith('research$')) {
      return 'Invalid research command. Use a category such as research$working and a non-negative index such as [0].';
    }
    return document.getElementById(`output-${command}`) || 'Command not recognised. Enter help for a list of commands.';
  }

  function runCommand(value) {
    const typed = value.trim();
    if (!typed) return;

    const command = typed.toLowerCase().replace(/^xt/, '');
    if (history.at(-1) !== typed) history.push(typed);
    historyIndex = history.length;
    draft = '';
    input.value = '';

    if (command === 'clear') {
      transcript.replaceChildren();
      welcome.hidden = true;
      results.scrollTop = 0;
      return;
    }

    const entry = document.createElement('div');
    entry.className = 'transcript-entry';
    const echo = document.createElement('p');
    echo.className = 'command-echo';
    echo.textContent = `> ${typed}`;
    entry.append(echo);

    const output = looksLikeArithmetic(typed)
      ? 'It looks like you’re trying to do arithmetic on my personal website. Might I suggest giving Python or R a turn in your terminal?'
      : findOutput(command);
    if (typeof output === 'string') {
      const error = document.createElement('p');
      error.className = 'console-error';
      error.textContent = output;
      entry.append(error);
    } else {
      const content = output.content.cloneNode(true);
      const prefix = `result-${transcript.childElementCount}-`;
      for (const element of content.querySelectorAll('[id]')) element.id = prefix + element.id;
      for (const link of content.querySelectorAll('a[href^="#"]')) {
        const id = link.getAttribute('href').slice(1);
        if (content.getElementById(prefix + id)) link.setAttribute('href', `#${prefix}${id}`);
      }
      entry.append(content);
    }
    transcript.append(entry);
    results.scrollTop = entry.offsetTop - parseFloat(getComputedStyle(transcript).paddingTop);

    if (command === 'cv') window.open(form.dataset.cvUrl, '_blank', 'noopener,noreferrer');
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runCommand(input.value);
    if (matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true });
  });

  input.addEventListener('keydown', (event) => {
    if (event.isComposing || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
    event.preventDefault();
    if (historyIndex === history.length) draft = input.value;
    const offset = event.key === 'ArrowUp' ? -1 : 1;
    historyIndex = Math.max(0, Math.min(history.length, historyIndex + offset));
    input.value = historyIndex === history.length ? draft : history[historyIndex];
  });

  document.querySelector('#command-area').hidden = false;
})();
