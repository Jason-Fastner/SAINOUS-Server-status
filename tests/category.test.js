const fs = require('fs');
const path = require('path');

// Extract the function from the HTML template
const jsHtmlPath = path.resolve(__dirname, '../themes/cstate/layouts/partials/js.html');
const jsHtmlContent = fs.readFileSync(jsHtmlPath, 'utf8');
const toggleCategoryHeadMatch = jsHtmlContent.match(/(function toggleCategoryHead\s*\([^)]*\)\s*\{[\s\S]*?\n  \})/);

if (!toggleCategoryHeadMatch) {
  throw new Error("Could not find toggleCategoryHead function in js.html");
}

// Evaluate the function in the current scope
eval(toggleCategoryHeadMatch[1]);

describe('toggleCategoryHead', () => {
  let el, parentNode;

  beforeEach(() => {
    // Set up DOM
    document.body.innerHTML = `
      <div id="parent">
        <div id="el"></div>
      </div>
    `;
    parentNode = document.getElementById('parent');
    el = document.getElementById('el');
  });

  it('should toggle from open to closed', () => {
    parentNode.className = 'category category--open category--titled';
    toggleCategoryHead(el);
    expect(parentNode.className).toBe('category category--closed category--titled');
  });

  it('should toggle from closed to open', () => {
    parentNode.className = 'category category--closed category--titled';
    toggleCategoryHead(el);
    expect(parentNode.className).toBe('category category--open category--titled');
  });

  it('should handle arbitrary other classes by setting them to open', () => {
    parentNode.className = 'some-other-class';
    toggleCategoryHead(el);
    expect(parentNode.className).toBe('category category--open category--titled');
  });

  it('should toggle back and forth', () => {
    parentNode.className = 'category category--closed category--titled';

    toggleCategoryHead(el);
    expect(parentNode.className).toBe('category category--open category--titled');

    toggleCategoryHead(el);
    expect(parentNode.className).toBe('category category--closed category--titled');
  });
});