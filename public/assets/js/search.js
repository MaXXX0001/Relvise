(function () {
  function createWidget() {
    const container = document.createElement('div');
    container.id = 'search-widget';
    container.className = 'search-widget';
    container.innerHTML = [
      '<div class="search-widget__inner">',
      '  <input type="text" aria-label="Search" class="search-widget__input" placeholder="Пошук на сторінці" />',
      '  <button type="button" class="search-widget__btn search-widget__btn_find">Find</button>',
      '  <button type="button" class="search-widget__btn search-widget__btn_clear">Clear</button>',
      '</div>'
    ].join('');
    document.body.appendChild(container);
    return container;
  }

  function clearHighlights(root) {
    const marks = root.querySelectorAll('mark.search-highlight');
    marks.forEach(mark => {
      const parent = mark.parentNode;
      if (!parent) return;
      // Replace mark with its text content
      parent.replaceChild(document.createTextNode(mark.textContent || ''), mark);
      parent.normalize();
    });
  }

  function highlightTerm(root, term) {
    if (!term) return 0;
    const regex = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    let count = 0;
    let firstMatchEl = null;

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          // Skip inside scripts/styles and the widget itself
          const p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          if (p.closest('#search-widget') || p.closest('script') || p.closest('style') || p.closest('noscript')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const nodesToProcess = [];
    while (walker.nextNode()) nodesToProcess.push(walker.currentNode);

    nodesToProcess.forEach(textNode => {
      const text = textNode.nodeValue;
      if (!regex.test(text)) return;
      // reset lastIndex for reuse
      regex.lastIndex = 0;

      const frag = document.createDocumentFragment();
      let lastIndex = 0;
      let match;
      while ((match = regex.exec(text)) !== null) {
        const start = match.index;
        const end = start + match[0].length;
        if (start > lastIndex) {
          frag.appendChild(document.createTextNode(text.slice(lastIndex, start)));
        }
        const mark = document.createElement('mark');
        mark.className = 'search-highlight';
        mark.textContent = text.slice(start, end);
        frag.appendChild(mark);
        if (!firstMatchEl) firstMatchEl = mark;
        count++;
        lastIndex = end;
      }
      if (lastIndex < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIndex)));
      }
      const parent = textNode.parentNode;
      if (parent) parent.replaceChild(frag, textNode);
    });

    if (firstMatchEl) {
      try {
        firstMatchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch (e) {
        firstMatchEl.scrollIntoView(true);
      }
    }

    return count;
  }

  function attachHandlers(widget) {
    const input = widget.querySelector('.search-widget__input');
    const btnFind = widget.querySelector('.search-widget__btn_find');
    const btnClear = widget.querySelector('.search-widget__btn_clear');

    function doSearch() {
      const term = (input.value || '').trim();
      clearHighlights(document.body);
      if (!term) return;
      highlightTerm(document.body, term);
    }

    btnFind.addEventListener('click', doSearch);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        doSearch();
      }
    });
    btnClear.addEventListener('click', function () {
      input.value = '';
      clearHighlights(document.body);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      const w = createWidget();
      attachHandlers(w);
    });
  } else {
    const w = createWidget();
    attachHandlers(w);
  }
})();

