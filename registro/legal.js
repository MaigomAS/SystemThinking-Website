if (new URLSearchParams(location.search).get('lang') === 'en') {
  document.documentElement.lang = 'en';
  document.querySelector('main:not([lang])').hidden = true;
  const english = document.querySelector('main[lang="en"]');
  english.hidden = false;
  document.title = english.querySelector('h1').textContent + ' · ANNiA';
}
