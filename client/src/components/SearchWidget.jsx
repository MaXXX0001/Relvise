import { useState, useRef } from 'react';

function highlightText(query) {
  clearHighlights();
  if (!query.trim()) return;

  const walker = document.createTreeWalker(
    document.querySelector('main') || document.body,
    NodeFilter.SHOW_TEXT,
    null
  );

  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const nodesToReplace = [];

  let node;
  while ((node = walker.nextNode())) {
    if (regex.test(node.nodeValue) && node.parentElement.tagName !== 'MARK') {
      nodesToReplace.push(node);
    }
  }

  nodesToReplace.forEach(textNode => {
    const fragment = document.createDocumentFragment();
    const parts = textNode.nodeValue.split(regex);
    parts.forEach(part => {
      if (regex.test(part)) {
        const mark = document.createElement('mark');
        mark.className = 'search-highlight';
        mark.textContent = part;
        fragment.appendChild(mark);
      } else {
        fragment.appendChild(document.createTextNode(part));
      }
      regex.lastIndex = 0;
    });
    textNode.parentNode.replaceChild(fragment, textNode);
  });
}

function clearHighlights() {
  document.querySelectorAll('mark.search-highlight').forEach(mark => {
    const parent = mark.parentNode;
    parent.replaceChild(document.createTextNode(mark.textContent), mark);
    parent.normalize();
  });
}

export default function SearchWidget() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const handleSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    highlightText(val);
  };

  const handleClear = () => {
    setQuery('');
    clearHighlights();
    inputRef.current?.focus();
  };

  return (
    <div className="search-widget">
      <input
        ref={inputRef}
        className="search-widget__input"
        type="text"
        placeholder="Search on page..."
        value={query}
        onChange={handleSearch}
        aria-label="Search text on page"
      />
      {query && (
        <button className="search-widget__clear" onClick={handleClear} aria-label="Clear search">
          ✕
        </button>
      )}
    </div>
  );
}
