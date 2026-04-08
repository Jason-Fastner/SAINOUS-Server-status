/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

// Extract and parse the JS functions from the HTML file
function getParsedJs() {
  const filePath = path.join(__dirname, '../themes/cstate/layouts/partials/js.html');
  let jsContent = fs.readFileSync(filePath, 'utf8');

  // Strip out non-JS HTML tags
  jsContent = jsContent.replace(/<script type="text\/javascript">/, '');
  jsContent = jsContent.replace(/<\/script>[\s\S]*/, '');

  // Replace Hugo variables with mock placeholders
  jsContent = jsContent.replace(/\{\{\s*T\s*"([^"]+)"\s*\}\}/g, 'T_$1');

  // Replace the conditional skipSeconds check
  jsContent = jsContent.replace(/\{\{\s*if\s*\.Site\.Params\.skipSeconds\s*\}\}/g, 'if (window.skipSeconds) {');
  jsContent = jsContent.replace(/\{\{\s*else\s*\}\}/g, '} else {');
  jsContent = jsContent.replace(/\{\{\s*end\s*\}\}/g, '}');

  // To prevent the script from auto-executing things before our tests
  jsContent = jsContent.replace(/updateRelativeTimes\(\);/g, '');
  jsContent = jsContent.replace(/setInterval\(updateRelativeTimes, 5000\);/g, '');

  return jsContent;
}

const parsedJsContent = getParsedJs();

// Execute the parsed JS in the current window context
// This makes the timeSince and updateRelativeTimes functions available
eval(parsedJsContent);

describe('timeSince function', () => {
  beforeEach(() => {
    window.skipSeconds = false;
  });

  it('returns years correctly', () => {
    const twoYearsAgo = new Date(Date.now() - 2 * 31536000 * 1000);
    expect(timeSince(twoYearsAgo)).toBe('2 T_yearsAgo');
  });

  it('returns months correctly', () => {
    const twoMonthsAgo = new Date(Date.now() - 2 * 2592000 * 1000);
    expect(timeSince(twoMonthsAgo)).toBe('2 T_monthsAgo');
  });

  it('returns days correctly', () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 86400 * 1000);
    expect(timeSince(twoDaysAgo)).toBe('2T_daysAgo');
  });

  it('returns hours correctly', () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 3600 * 1000);
    expect(timeSince(twoHoursAgo)).toBe('2T_hoursAgo');
  });

  it('returns minutes correctly', () => {
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    expect(timeSince(twoMinutesAgo)).toBe('2 T_minsAgo');
  });

  it('handles negative values', () => {
    const futureDate = new Date(Date.now() + 5000);
    expect(timeSince(futureDate)).toBe(-5);
  });

  it('handles non-negative seconds with skipSeconds false', () => {
    const tenSecondsAgo = new Date(Date.now() - 10 * 1000);
    expect(timeSince(tenSecondsAgo)).toBe('10T_secondsAgo');
  });

  it('handles non-negative seconds with skipSeconds true', () => {
    window.skipSeconds = true;
    const tenSecondsAgo = new Date(Date.now() - 10 * 1000);
    expect(timeSince(tenSecondsAgo)).toBe('<1 T_minsAgo');
  });
});

describe('updateRelativeTimes function', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('handles elements without a valid time', () => {
    document.body.innerHTML = `
      <div class="relative-time">Some invalid time string</div>
    `;
    const element = document.querySelector('.relative-time');
    Object.defineProperty(element, 'innerText', {
      get() { return this.textContent; }
    });

    updateRelativeTimes();
    expect(element.getAttribute('title')).toBeTruthy();
    expect(element.innerHTML).toContain('T_justNow');
  });

  it('handles past dates', () => {
    const pastDate = new Date(Date.now() - 2 * 60 * 1000).toISOString();
    document.body.innerHTML = `
      <div class="relative-time" title="${pastDate}" data-time-prefix="Prefix: " data-time-suffix=" Suffix.">
        Original Text
      </div>
    `;
    const element = document.querySelector('.relative-time');
    Object.defineProperty(element, 'innerText', {
      get() { return this.textContent; }
    });

    updateRelativeTimes();
    expect(element.innerHTML).toBe('Prefix: 2 T_minsAgo T_someTimeAgo Suffix.');
  });

  it('handles future dates', () => {
    const futureDate = new Date(Date.now() + 5000).toISOString();
    document.body.innerHTML = `
      <div class="relative-time" title="${futureDate}">Original Text</div>
    `;
    const element = document.querySelector('.relative-time');
    // Mock innerText since jsdom might not fully support it
    Object.defineProperty(element, 'innerText', {
      get() { return this.textContent; }
    });

    updateRelativeTimes();
    expect(element.innerHTML).toBe('Original Text');
  });
});
