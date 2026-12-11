// local-file-open-menu-v1
(() => {
    if (!process.isMainFrame || !globalThis.document) return;
    const { ipcRenderer } = require('electron');
    function candidate(raw) {
        const value = (raw || '').trim().replace(/^"([^"]+)"$/, '$1');
        if (/^file:\/\/\/[a-z]:\//i.test(value)) return value;
        if (/^[a-z]:[\\/][^\r\n<>|"*?]+$/i.test(value)) return value;
        return null;
    }
    window.addEventListener('contextmenu', event => {
        if (!event.isTrusted || !event.cancelable) return;
        const target = event.target;
        if (!(target instanceof Element) || target.closest('input, textarea, [contenteditable="true"]')) return;
        const selector = 'a, button, [role="link"], [role="button"], [data-file-path], [data-path], code, [title]';
        let file;
        for (let item = target.closest(selector); item && !file; item = item.parentElement?.closest(selector)) {
            file = [
                item.getAttribute('href'), item.getAttribute('data-file-path'), item.getAttribute('data-path'),
                item.getAttribute('title'), item.getAttribute('aria-label'), item.textContent
            ].map(candidate).find(Boolean);
        }
        if (!file) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        ipcRenderer.invoke('local-file-open-menu:show', file).catch(error =>
            console.warn('Local file menu could not open', error));
    }, true);
})();
