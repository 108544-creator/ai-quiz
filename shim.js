/* 取代 Gemini Notebook 的儲存與下載功能：改用瀏覽器本機儲存 */
(function () {
  var KEY = 'ai_genai_quiz_state_v1';
  window.notebookAppApi = {
    getAppState: function () {
      try {
        var raw = localStorage.getItem(KEY);
        return Promise.resolve(raw ? JSON.parse(raw) : null);
      } catch (e) { return Promise.resolve(null); }
    },
    setAppState: function (state) {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
      return Promise.resolve();
    },
    triggerFileDownload: function (opts) {
      var blob = new Blob([opts.content], { type: (opts.contentType || 'text/plain') + ';charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = opts.filename || 'download.txt';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    },
    notifyAppReady: function () {}
  };
})();
