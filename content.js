/* ═══════════════════════════════════════════════
   SITE CONTENT — edit all page text here.
   Values may contain basic HTML (links, <strong>, etc.).
   Keys are referenced from index.html via data-content="key".
═══════════════════════════════════════════════ */
const INSTAGRAM_URL = 'https://www.instagram.com/dc_episcopal_fellowship/';
const PARTIFUL_URL  = 'https://partiful.com/u/TdAJl2k33LHLrWpyeNeC';
const SHARE_FORM_URL = 'https://forms.gle/epcKDnZ1tQeatfwU9';
const CONTACT_EMAIL = 'dcepiscopalfellowship@gmail.com';

const SITE_CONTENT = {
  pageTitle: 'DC Episcopal Fellowship — Spring 2026',

  // Navigation
  navEvents:    'Events',
  navCalendar:  'Calendar',
  navDiocese:   'Diocese',
  navPast:      'Past Events',
  navSubscribe: 'Subscribe',

  // Hero / welcome
  heroEyebrow:      'DC Episcopal Fellowship',
  heroEventsButton: 'See Upcoming Events',
  heroNextLabel:    'Next up',
  welcomeHeading: 'Welcome, Winter 2026',
  welcomeText:    'As we enter the seasons of Advent and winter, we celebrate the joy of the season as our world embraces the colder months. Please join us for our winter events, filled with faith, fellowship, and lots of fun!',
  welcomeButton:  'Get the Newsletter',

  // Upcoming events
  upcomingEyebrow: 'Join us',
  upcomingHeading: 'Upcoming Events',
  nextUpLabel:     'Next up',
  upcomingIntro:   `This winter, we have a full calendar of fun events! From holiday gatherings to community meals, we hope you will join us as we come together in this season of patience and community. Find all event info on our <a href="${INSTAGRAM_URL}" target="_blank">Instagram</a> or <a href="${PARTIFUL_URL}" target="_blank">Partiful</a>!`,
  upcomingEmpty:   'No upcoming events — check back soon!',
  rsvpButton:      'RSVP Here',
  addToCalendar:   'Add to calendar',
  readMore:        'Read more',
  readLess:        'Show less',

  // Calendar
  calendarEyebrow:   'At a glance',
  calendarHeading:   'Event Calendar',
  calendarShowMonth: 'Show whole month',
  calendarEmpty:   'No events this month.',
  keyDcef:         'DCEF Event',
  keyDiocese:      'Diocese Event',

  // Diocese
  dioceseEyebrow: 'Around the diocese',
  dioceseHeading: 'Events Around the Diocese',
  dioceseIntro:   `We are also partnering with other organizations to spread word of events young adults in the diocese might enjoy. If you have ideas or are hosting something, please <a href="${SHARE_FORM_URL}" target="_blank">share them with us</a>!`,
  dioceseEmpty:   'No diocese events currently listed.',
  learnMore:      'Learn more',

  // Past events
  pastEyebrow:  'Memories',
  pastHeading:  'Looking Back',
  pastShowMore: 'Show more',
  pastIntro:   '',
  pastEmpty:   'No past events to show yet.',

  // Subscribe
  subscribeEyebrow:     'Newsletter',
  subscribeHeading:     'Stay Connected',
  subscribeText:        'Get our newsletter delivered directly to your inbox — events, recaps, and community news from DC Episcopal Fellowship.',
  subscribeNamePlaceholder:  'Your name',
  subscribeEmailPlaceholder: 'Your email address',
  subscribeButton:      'Subscribe',
  subscribeSending:     'Sending…',
  subscribeRequestSent: 'Request Sent!',
  subscribeThanksNamed: 'Thanks, {name}! You\'re on the list.',
  subscribeThanks:      'Thanks! You\'re on the list.',

  // Footer
  footerTagline: 'Faith · Fellowship · Fun',
  footerText: `Forwarded this page? Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> to join the list.`,

  // Errors
  loadError: `Could not load events. Make sure your Google Calendar is set to <strong>public</strong>
      (Calendar Settings → Access permissions), or open this page via a local server
      (e.g. <code>npx serve .</code>) to load <code>events.ics</code>.`,
};

// Fill elements marked with data-content / data-content-placeholder
function applySiteContent() {
  document.title = SITE_CONTENT.pageTitle;
  document.querySelectorAll('[data-content]').forEach(el => {
    el.innerHTML = SITE_CONTENT[el.dataset.content] ?? '';
  });
  document.querySelectorAll('[data-content-placeholder]').forEach(el => {
    el.placeholder = SITE_CONTENT[el.dataset.contentPlaceholder] ?? '';
  });
}
