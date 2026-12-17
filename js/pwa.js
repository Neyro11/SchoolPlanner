// this file makes our app a PWA (progressive web app)
// that means you can install it like a real app and it works offline

// 1. start the service worker (sw.js)
// the browser only allows this on localhost or https, so we check first
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js')
    .then(function () {
      console.log('service worker is running, the app works offline now');
    })
    .catch(function (error) {
      console.log('service worker did not work:', error);
    });
}

// 2. show a little badge in the navbar when there is no internet
const offlineBadge = document.getElementById('offlineBadge');

function updateOnlineStatus() {
  if (navigator.onLine) {
    offlineBadge.classList.add('d-none');
  } else {
    offlineBadge.classList.remove('d-none');
  }
}

// the browser tells us when the internet goes away or comes back
window.addEventListener('online', function () {
  updateOnlineStatus();
  showToast('Wieder online.');
});
window.addEventListener('offline', function () {
  updateOnlineStatus();
  showToast('Offline – deine Daten bleiben auf dem Gerät gespeichert.');
});
updateOnlineStatus();

// 3. install button
// chrome and edge send this event when the app can be installed
let installEvent = null;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', function (event) {
  // stop the browser from showing its own popup, we use our button
  event.preventDefault();
  installEvent = event;
  installBtn.classList.remove('d-none');
});

installBtn.addEventListener('click', function () {
  if (installEvent === null) {
    return;
  }
  installEvent.prompt();
  // after the question we dont need the button anymore
  installEvent.userChoice.then(function () {
    installEvent = null;
    installBtn.classList.add('d-none');
  });
});

// when the app is installed, hide the button (also if installed over the browser menu)
window.addEventListener('appinstalled', function () {
  installBtn.classList.add('d-none');
  showToast('App installiert. Du findest sie jetzt bei deinen Programmen.');
});
