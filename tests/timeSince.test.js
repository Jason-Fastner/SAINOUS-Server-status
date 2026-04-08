const assert = require('assert');
const timeSince = require('../static/js/timeSince.js');

const mockTranslations = {
  yearsAgo: 'years ago',
  monthsAgo: 'months ago',
  daysAgo: 'days ago',
  hoursAgo: 'hours ago',
  minsAgo: 'mins ago',
  secondsAgo: 'seconds ago'
};

const now = new Date();
const nowTime = now.getTime();

console.log('Running tests for timeSince function...\n');

// 1. Test Years
const yearsAgo = new Date(nowTime - (2 * 31536000 * 1000));
assert.strictEqual(timeSince(yearsAgo, mockTranslations, false), '2 years ago', 'Years calculation failed');

// 2. Test Months
const monthsAgo = new Date(nowTime - (2 * 2592000 * 1000));
assert.strictEqual(timeSince(monthsAgo, mockTranslations, false), '2 months ago', 'Months calculation failed');

// 3. Test Days
const daysAgo = new Date(nowTime - (2 * 86400 * 1000));
assert.strictEqual(timeSince(daysAgo, mockTranslations, false), '2 days ago', 'Days calculation failed');

// 4. Test Hours
const hoursAgo = new Date(nowTime - (2 * 3600 * 1000));
assert.strictEqual(timeSince(hoursAgo, mockTranslations, false), '2 hours ago', 'Hours calculation failed');

// 5. Test Minutes
const minsAgo = new Date(nowTime - (2 * 60 * 1000));
assert.strictEqual(timeSince(minsAgo, mockTranslations, false), '2 mins ago', 'Minutes calculation failed');

// 6. Test Seconds
const secondsAgo = new Date(nowTime - (15 * 1000));
assert.strictEqual(timeSince(secondsAgo, mockTranslations, false), '15 seconds ago', 'Seconds calculation failed');

// 7. Test skipSeconds = true
assert.strictEqual(timeSince(secondsAgo, mockTranslations, true), '<1 mins ago', 'skipSeconds calculation failed');

// 8. Test Negative seconds (future date)
const futureDate = new Date(nowTime + (10 * 1000));
assert.strictEqual(timeSince(futureDate, mockTranslations, false), -10, 'Negative seconds calculation failed');

console.log('All tests passed successfully! ✅');
