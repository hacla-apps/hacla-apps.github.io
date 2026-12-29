// HACLA公式サイトのアクセス解析：Cloudflare Web Analytics（Cookieを使わない）を読み込む。
// 公開中のサイトで開いたときだけ動く（管理画面のプレビューは数えない）。読み込めなくてもページの表示は変わらない。
(() => {
  const me = document.currentScript, token = me && me.dataset.token;
  if (location.hostname !== 'hacla-apps.github.io' || !token || !/^[A-Za-z0-9]{16,64}$/.test(token)) return;
  const s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token }));
  document.head.append(s);
})();
