/**
 * Returns a relative date string for the given date.
 *
 * @param {Date|number|string} date - The date to compare against now.
 * @param {Object} translations - Object containing localized strings.
 * @param {boolean} skipSeconds - Configuration flag to skip seconds display.
 */
function timeSince(date, translations, skipSeconds) {
  var seconds = Math.floor((new Date() - new Date(date)) / 1000);

  var interval = Math.floor(seconds / 31536000);

  if (interval > 1) {
    return interval + ' ' + translations.yearsAgo;
  }
  interval = Math.floor(seconds / 2592000);
  if (interval > 1) {
    return interval + ' ' + translations.monthsAgo;
  }
  interval = Math.floor(seconds / 86400);
  if (interval > 1) {
    return interval + ' ' + translations.daysAgo;
  }
  interval = Math.floor(seconds / 3600);
  if (interval > 1) {
    return interval + ' ' + translations.hoursAgo;
  }
  interval = Math.floor(seconds / 60);
  if (interval > 1) {
    return interval + ' ' + translations.minsAgo;
  }

  // Negative value
  if (Math.floor(seconds) < 0) {
    return Math.floor(seconds);
  }

  // Non-negative seconds
  if (skipSeconds) {
    return '<1 ' + translations.minsAgo;
  } else {
    return Math.floor(seconds) + ' ' + translations.secondsAgo;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = timeSince;
}
