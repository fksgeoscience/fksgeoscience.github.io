// 画像ファイルへのリンクが押されたことをGoogleアナリティクスに記録する
// （PDFや動画はアナリティクスの「ファイルのダウンロード」で自動的に記録される）
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || typeof gtag !== 'function') return;
  var u = new URL(a.href, location.href);
  if (u.origin !== location.origin || !/\.(jpe?g|png|gif|svg)$/i.test(u.pathname)) return;
  gtag('event', 'file_open', { file_name: u.pathname, link_text: a.textContent.trim() });
});
