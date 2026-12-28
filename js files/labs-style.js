// LABS STYLE - fixes the Labs popup look
(function () {
  const style = document.createElement("style");
  style.textContent = `
    #labs .lb-pop form {
      display:block !important;
      height:auto !important;
      min-height:0 !important;
      margin:0 !important;
      padding:20px 16px 14px !important;
    }
    #labs .lb-pop h3 {
      margin:0 0 16px !important;
      padding:0 !important;
      font-size:20px !important;
      font-weight:600 !important;
      letter-spacing:0 !important;
      text-transform:none !important;
      color:#fff !important;
    }
    #labs .lb-pop input { margin:0 0 10px !important; }
    #labs .lb-pop .lb-err { margin:0 0 8px; }
    #labs .lb-pop .lb-err:empty { display:none; }
    #labs .lb-pop .lb-no,
    #labs .lb-pop .lb-yes { padding:10px 18px; border-radius:8px; }
    #labs .lb-pop .lb-yes { background:#8aa4ff; color:#10131c; font-weight:600; }
    #labs .lb-pop .lb-yes:disabled { opacity:.5; }
  `;
  document.head.appendChild(style);
})();
// END OF LABS STYLE
