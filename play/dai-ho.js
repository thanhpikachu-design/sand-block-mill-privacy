/* Dải hụt dưới đáy của web app trên iPhone (iOS 26, 27). Chép vào trang, đặt sau CSS.
 * Biểu tượng khách đã thêm bằng kiểu thanh trạng thái cũ (black-translucent) vẫn hụt một dải ở đáy cho tới khi họ xóa và thêm lại.
 * Gặp máy như vậy thì gắn lớp "dai-ho" vào <html>, để nút ở đáy không chừa thêm lề lần nữa:
 *   :root{--sb:env(safe-area-inset-bottom)}  .dai-ho{--sb:0px}  .thanh-duoi{padding-bottom:var(--sb)} */
(() => {
  const html = document.documentElement, probe = document.createElement('div'); probe.style.cssText = 'position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top)'; html.append(probe);
  const look = () => html.classList.toggle('dai-ho', navigator.standalone === true && innerHeight > innerWidth && screen.height - innerHeight > 30 && parseFloat(getComputedStyle(probe).paddingTop) > 30);
  look(); addEventListener('resize', look);
})();
