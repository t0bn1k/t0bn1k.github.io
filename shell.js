// Interaktive Shell für t0bn1k.xyz – ohne Abhängigkeiten.
(function () {
  'use strict';

  // E-Mail-Adresse optional eintragen (wird zerlegt, damit Bots sie nicht direkt finden),
  // z. B. EMAIL_USER = 'hallo', EMAIL_DOMAIN = 't0bn1k.xyz'. Leer = kein Mail-Eintrag.
  var EMAIL_USER = 'hello';
  var EMAIL_DOMAIN = 't0bn1k.xyz';

  var history = document.getElementById('history');
  var form = document.getElementById('prompt');
  var input = document.getElementById('cmd');
  var chipsBox = document.getElementById('chips');
  if (!history || !form || !input) return;

  function text(t, cls) { return { t: t, cls: cls || '' }; }
  function link(t, href) { return { t: t, href: href }; }

  var LINKS = [link('github → github.com/t0bn1k', 'https://github.com/t0bn1k')];
  if (EMAIL_USER && EMAIL_DOMAIN) {
    var mail = EMAIL_USER + '@' + EMAIL_DOMAIN;
    LINKS.push(link('mail   → ' + mail, 'mailto:' + mail));
  }

  var COMMANDS = {
    help: function () {
      return [
        text('Verfügbare Befehle:', 'out--dim'),
        text('  whoami   wer ich bin'),
        text('  skills   womit ich arbeite'),
        text('  links    wo du mich findest'),
        text('  clear    Bildschirm leeren')
      ];
    },
    whoami: function () { return [text('Tobias', 'out--bright'), text('@t0bn1k', 'out--accent')]; },
    skills: function () {
      return [text('SharePoint Online · Microsoft 365'), text('Intune · KI-Agenten'), text('Fotografie · Grafikdesign')];
    },
    links: function () { return LINKS; },
    sudo: function () { return [text('Netter Versuch. Dieser Vorfall wird gemeldet.', 'out--warn')]; },
    date: function () { return [text(new Date().toLocaleString('de-DE'))]; },
    echo: function (args) { return [text(args.join(' '))]; }
  };
  COMMANDS.ls = COMMANDS.links;
  COMMANDS['?'] = COMMANDS.help;

  var CHIPS = ['help', 'whoami', 'skills', 'links', 'clear'];
  var past = [];
  var pastIndex = 0;

  function el(tag, cls, content) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (content != null) n.textContent = content;
    return n;
  }

  function promptLine(cmd) {
    var p = el('p', 'cmd');
    p.appendChild(el('span', 'arrow', '➜'));
    p.appendChild(document.createTextNode(' '));
    p.appendChild(el('span', 'tilde', '~'));
    p.appendChild(document.createTextNode(' ' + cmd));
    return p;
  }

  function render(cmd, lines) {
    var entry = el('div', 'entry entry--new');
    entry.appendChild(promptLine(cmd));
    lines.forEach(function (line) {
      if (line.href) {
        var p = el('p', 'out');
        var a = el('a', 'out-link', line.t);
        a.href = line.href;
        if (/^https?:/.test(line.href)) a.rel = 'noopener';
        p.appendChild(a);
        entry.appendChild(p);
      } else {
        entry.appendChild(el('p', 'out ' + line.cls, line.t));
      }
    });
    history.appendChild(entry);
    history.scrollTop = history.scrollHeight;
  }

  function run(raw) {
    var line = String(raw || '').trim();
    if (!line) return;
    past.push(line);
    pastIndex = past.length;
    var parts = line.split(/\s+/);
    var name = parts[0].toLowerCase();
    if (name === 'clear' || name === 'cls') { history.innerHTML = ''; return; }
    var fn = COMMANDS[name];
    var out = fn ? fn(parts.slice(1)) : [text('Befehl nicht gefunden: ' + name + ' (tippe help)', 'out--warn')];
    render(line, out);
  }

  CHIPS.forEach(function (c) {
    var b = el('button', '', c);
    b.type = 'button';
    b.addEventListener('click', function () { run(c); });
    chipsBox.appendChild(b);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    run(input.value);
    input.value = '';
  });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowUp' && pastIndex > 0) {
      pastIndex--; input.value = past[pastIndex]; e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      if (pastIndex < past.length - 1) { pastIndex++; input.value = past[pastIndex]; }
      else { pastIndex = past.length; input.value = ''; }
      e.preventDefault();
    } else if (e.key === 'Tab') {
      var v = input.value.trim().toLowerCase();
      var hit = Object.keys(COMMANDS).concat(['clear']).filter(function (k) { return v && k.indexOf(v) === 0; });
      if (hit.length === 1) { input.value = hit[0]; e.preventDefault(); }
    }
  });
})();
