import identityWidgetUrl from 'netlify-identity-widget/build/netlify-identity-widget.js?url';

function loadIdentityWidget() {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = identityWidgetUrl;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Netlify Identity widget could not load'));
    document.head.append(script);
  });
}

async function startAdmin() {
  const local = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  if (!local) await loadIdentityWidget();

  const { default: CMS } = await import('decap-cms-app');
  CMS.init();
}

const status = document.getElementById('admin-status');
startAdmin().then(() => status?.remove()).catch(error => {
  if (status) status.textContent = 'Редактор каталога не загрузился. Обновите страницу.';
  console.error(error);
});
