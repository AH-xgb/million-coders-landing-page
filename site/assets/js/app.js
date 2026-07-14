/* Million Coders — shared runtime: language, session, progress, header.
   Everything is stored in localStorage (static site, no backend yet).
   Keys: mc-lang, mc-accounts, mc-session, mc-progress-<user id>. */

var MC = (function () {
  var lang = localStorage.getItem('mc-lang') || 'en';
  var ar = lang === 'ar';

  function applyLang() {
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }
  applyLang();

  // tr({en:'...', ar:'...'}) -> string in current language
  function tr(entry) {
    if (entry == null) return '';
    if (typeof entry === 'string') return entry;
    return ar ? entry.ar : entry.en;
  }

  function toggleLang() {
    localStorage.setItem('mc-lang', ar ? 'en' : 'ar');
    location.reload(); // pages render on load; a reload is the simplest correct re-render
  }

  /* ===== common strings ===== */
  var T = {
    brand: { en: 'Million Coders', ar: 'مليون مبرمج' },
    byAtast: { en: 'An ATAST program', ar: 'برنامج من ATAST' },
    navDash: { en: 'Dashboard', ar: 'لوحتي' },
    navTraining: { en: 'Training', ar: 'التدريب' },
    navProblems: { en: 'Problems', ar: 'المسائل' },
    navCalendar: { en: 'Calendar', ar: 'الرزنامة' },
    signOut: { en: 'Sign out', ar: 'خروج' },
    footerOrg: { en: 'Organized by ATAST · Tunisia 🇹🇳', ar: 'تنظيم ATAST · تونس 🇹🇳' }
  };

  /* ===== accounts & session ===== */
  function accounts() {
    try { return JSON.parse(localStorage.getItem('mc-accounts')) || []; } catch (e) { return []; }
  }
  function saveAccounts(list) { localStorage.setItem('mc-accounts', JSON.stringify(list)); }
  function addAccount(acc) { var l = accounts(); l.push(acc); saveAccounts(l); }
  function findAccount(fn) { return accounts().find(fn) || null; }

  function session() {
    try { return JSON.parse(localStorage.getItem('mc-session')); } catch (e) { return null; }
  }
  function signIn(account) {
    localStorage.setItem('mc-session', JSON.stringify({ id: account.id }));
  }
  function signOut() { localStorage.removeItem('mc-session'); location.href = 'index.html'; }
  function currentUser() {
    var s = session();
    if (!s) return null;
    return findAccount(function (a) { return a.id === s.id; });
  }
  function requireAuth() {
    var u = currentUser();
    if (!u) { location.href = 'signin.html'; throw new Error('not signed in'); }
    return u;
  }

  function leagueOf(grade) {
    if (grade <= 2) return { id: 'explorers', icon: '🐣', name: { en: 'Explorers · Grades 1–2', ar: 'المستكشفون · السنوات 1–2' } };
    if (grade <= 4) return { id: 'builders', icon: '🧱', name: { en: 'Builders · Grades 3–4', ar: 'البنّاؤون · السنوات 3–4' } };
    if (grade <= 6) return { id: 'creators', icon: '🎨', name: { en: 'Creators · Grades 5–6', ar: 'المبدعون · السنوات 5–6' } };
    return { id: 'champions', icon: '🚀', name: { en: 'Champions · Grades 7–9', ar: 'الأبطال · السنوات 7–9' } };
  }

  /* ===== progress (per account) ===== */
  function progressKey() { var s = session(); return 'mc-progress-' + (s ? s.id : 'anon'); }
  function progress() {
    try { return JSON.parse(localStorage.getItem(progressKey())) || {}; } catch (e) { return {}; }
  }
  function saveProgress(p) { localStorage.setItem(progressKey(), JSON.stringify(p)); }
  function patchProgress(fn) { var p = progress(); fn(p); saveProgress(p); return p; }

  function xp() { return progress().xp || 0; }
  function addXp(n) { patchProgress(function (p) { p.xp = (p.xp || 0) + n; if (p.xp < 0) p.xp = 0; }); }

  function lessonsDone() { return progress().lessons || {}; }
  function isLessonDone(id) { return !!lessonsDone()[id]; }
  function markLessonDone(id, xpGain) {
    if (isLessonDone(id)) return;
    patchProgress(function (p) {
      p.lessons = p.lessons || {}; p.lessons[id] = true;
      p.xp = (p.xp || 0) + (xpGain || 10);
    });
  }

  function solved() { return progress().solved || {}; }
  function isSolved(id) { return !!solved()[id]; }
  function markSolved(id, xpGain, stars) {
    var was = solved()[id];
    patchProgress(function (p) {
      p.solved = p.solved || {};
      if (!was) p.xp = (p.xp || 0) + (xpGain || 20);
      if (!was || (stars || 0) > (was.stars || 0)) p.solved[id] = { stars: stars || 0 };
    });
  }

  // activity days -> streak
  function touchActivity() {
    var today = new Date().toISOString().slice(0, 10);
    patchProgress(function (p) {
      p.days = p.days || [];
      if (p.days.indexOf(today) === -1) p.days.push(today);
    });
  }
  function streak() {
    var days = progress().days || [];
    var set = {}; days.forEach(function (d) { set[d] = 1; });
    var n = 0, d = new Date();
    while (set[d.toISOString().slice(0, 10)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ===== headers ===== */
  function navLink(href, label, active) {
    return '<a href="' + href + '"' + (active ? ' class="active"' : '') + '>' + tr(label) + '</a>';
  }
  // App header for signed-in pages. active: 'dashboard'|'training'|'problems'|'calendar'
  function appHeader(active, wide) {
    var u = currentUser();
    return '<div class="mc-hdr-in' + (wide ? ' wide' : '') + '">' +
      '<a href="index.html" class="mc-logo">' +
        '<div class="mc-logo-tile">M</div>' +
        '<div style="display:flex;flex-direction:column">' +
          '<span class="mc-logo-name">' + tr(T.brand) + '</span>' +
          '<span class="mc-logo-tag">' + tr(T.byAtast) + '</span>' +
        '</div></a>' +
      '<nav class="mc-nav">' +
        navLink('dashboard.html', T.navDash, active === 'dashboard') +
        navLink('training.html', T.navTraining, active === 'training') +
        navLink('problems.html', T.navProblems, active === 'problems') +
        navLink('calendar.html', T.navCalendar, active === 'calendar') +
      '</nav>' +
      '<div class="mc-hdr-side">' +
        '<span class="xp-chip">⚡ ' + xp() + ' XP</span>' +
        '<button class="lang-btn" onclick="MC.toggleLang()">' + (ar ? 'ع | EN' : 'EN | ع') + '</button>' +
        '<div class="avatar-chip" title="' + (u ? u.name : '') + '">' + (u && u.avatar ? u.avatar : '🙂') + '</div>' +
        '<button class="btn-ghost" onclick="MC.signOut()" style="font-size:12px">' + tr(T.signOut) + '</button>' +
      '</div></div>';
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  return {
    lang: lang, ar: ar, T: T,
    tr: tr, toggleLang: toggleLang, applyLang: applyLang, esc: esc,
    accounts: accounts, addAccount: addAccount, findAccount: findAccount,
    session: session, signIn: signIn, signOut: signOut, currentUser: currentUser, requireAuth: requireAuth,
    leagueOf: leagueOf,
    progress: progress, xp: xp, addXp: addXp,
    isLessonDone: isLessonDone, markLessonDone: markLessonDone,
    isSolved: isSolved, markSolved: markSolved, solved: solved,
    touchActivity: touchActivity, streak: streak,
    appHeader: appHeader
  };
})();
