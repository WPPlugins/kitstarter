/**
 * Kitstarter's settings page (app/class-settings-page.php).
 *
 * Sections switch in place (the address keeps ?section=, so a reload or a
 * shared link opens the same one); the search shows every row that matches,
 * whatever its section. Settings save as they change, with a short "Saved";
 * the licence form posts and comes back.
 */
(function () {
    'use strict';

    var config = window.kitstarterSettings || {};
    var root = document.querySelector('.kss');
    if (!root) return;

    var toast = root.querySelector('.kss-toast');
    var toastTimer = 0;
    function say(text, bad) {
        if (!toast) return;
        toast.textContent = text;
        toast.classList.toggle('is-bad', Boolean(bad));
        toast.classList.add('is-on');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function () { toast.classList.remove('is-on'); }, bad ? 4000 : 1400);
    }

    function post(action, fields) {
        var body = new FormData();
        body.append('action', action);
        Object.keys(fields).forEach(function (key) { body.append(key, fields[key]); });
        return fetch(config.ajaxUrl, { method: 'POST', body: body, credentials: 'same-origin' })
            .then(function (response) { return response.json().catch(function () { return null; }); })
            .then(function (json) {
                if (!json || !json.success) {
                    var data = json && json.data;
                    throw new Error((data && (data.message || (typeof data === 'string' && data))) || 'The request failed. Reload the page and try again.');
                }
                return json.data;
            });
    }

    function copy(text) {
        if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
        // An http:// site has no clipboard API: the old way.
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        var done = document.execCommand('copy');
        area.remove();
        return done ? Promise.resolve() : Promise.reject(new Error('Couldn’t copy. Select the text and copy it yourself.'));
    }

    /* ---------------------------------------------------------- sections */

    var navItems = Array.prototype.slice.call(root.querySelectorAll('.kss-nav__item'));
    var sections = Array.prototype.slice.call(root.querySelectorAll('.kss-section'));
    var find = root.querySelector('#kss-find');
    var empty = root.querySelector('.kss-empty');

    function show(id) {
        sections.forEach(function (section) { section.hidden = section.dataset.section !== id; });
        navItems.forEach(function (item) {
            if (item.dataset.section === id) item.setAttribute('aria-current', 'page');
            else item.removeAttribute('aria-current');
        });
        root.dataset.section = id;
        var url = new URL(window.location.href);
        url.searchParams.set('section', id);
        url.searchParams.delete('licence');
        window.history.replaceState(null, '', url);
    }

    navItems.forEach(function (item) {
        item.addEventListener('click', function (event) {
            event.preventDefault();
            if (find) find.value = '';
            filter('');
            show(item.dataset.section);
        });
    });

    /** Every row (and the licence card) that matches, in every section. */
    function filter(query) {
        var q = query.trim().toLowerCase();
        var blocks = root.querySelectorAll('.kss-row, .kss-licence');
        if (!q) {
            Array.prototype.forEach.call(blocks, function (block) { block.hidden = false; });
            Array.prototype.forEach.call(root.querySelectorAll('.kss-group'), function (group) { group.hidden = false; });
            empty.hidden = true;
            show(root.dataset.section || 'general');
            return;
        }
        var found = 0;
        Array.prototype.forEach.call(blocks, function (block) {
            var text = (block.dataset.search || block.textContent).toLowerCase();
            block.hidden = text.indexOf(q) === -1;
            if (!block.hidden) found++;
        });
        Array.prototype.forEach.call(root.querySelectorAll('.kss-group'), function (group) {
            if (group.classList.contains('kss-licence')) return;
            group.hidden = !group.querySelector('.kss-row:not([hidden])');
        });
        sections.forEach(function (section) {
            section.hidden = !section.querySelector('.kss-row:not([hidden]), .kss-licence:not([hidden])');
        });
        navItems.forEach(function (item) { item.removeAttribute('aria-current'); });
        empty.hidden = found > 0;
        empty.textContent = found ? '' : 'No settings match “' + query.trim() + '”.';
    }

    if (find) {
        find.addEventListener('input', function () { filter(find.value); });
        find.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                find.value = '';
                filter('');
            }
        });
    }

    /* ---------------------------------------------------------- general */

    // Elementor version: saved on the site.
    Array.prototype.forEach.call(root.querySelectorAll('.kss-seg[data-setting="editor_version"]'), function (group) {
        group.addEventListener('click', function (event) {
            var choice = event.target.closest('button[data-value]');
            if (!choice || choice.disabled || choice.getAttribute('aria-checked') === 'true') return;
            var before = group.querySelector('[aria-checked="true"]');
            Array.prototype.forEach.call(group.querySelectorAll('button'), function (b) { b.setAttribute('aria-checked', b === choice ? 'true' : 'false'); });
            post('kitstarter_save_settings', { nonce: config.settingsNonce, editor_version: choice.dataset.value })
                .then(function () { say('Saved'); })
                .catch(function (error) {
                    if (before) Array.prototype.forEach.call(group.querySelectorAll('button'), function (b) { b.setAttribute('aria-checked', b === before ? 'true' : 'false'); });
                    say(error.message, true);
                });
        });
    });

    // ⌘K for the palette: this browser's choice, as the panel reads it (utils/paletteShortcut.ts).
    var CHORD_KEY = 'kitstarter-palette-chord';
    var palette = root.querySelector('[data-local="palette"]');
    if (palette) {
        try {
            palette.setAttribute('aria-checked', localStorage.getItem(CHORD_KEY) === 'alt' ? 'false' : 'true');
        } catch (e) { /* no storage: the default, ⌘K */ }
        palette.addEventListener('click', function () {
            var on = palette.getAttribute('aria-checked') !== 'true';
            palette.setAttribute('aria-checked', on ? 'true' : 'false');
            try {
                localStorage.setItem(CHORD_KEY, on ? 'cmd' : 'alt');
                say('Saved');
            } catch (e) {
                say('This browser keeps no settings, so ⌘K stays on.', true);
            }
        });
    }

    root.addEventListener('click', function (event) {
        var plain = event.target.closest('[data-copy]');
        if (plain) {
            copy(plain.dataset.copy).then(function () { say('Copied'); }).catch(function (error) { say(error.message, true); });
            return;
        }
        var goto = event.target.closest('[data-goto]');
        if (goto) {
            event.preventDefault();
            show(goto.dataset.goto);
            window.scrollTo(0, 0);
            return;
        }
    });

    /* --------------------------------------------------------- DESIGN.md */

    function md(op) {
        return post('kitstarter_design_md', { _nonce: config.nonce, op: op });
    }
    var linkToggle = root.querySelector('[data-md="link"]');
    var linkMore = root.querySelector('[data-md-url]');
    function showLink(url) {
        if (!linkMore) return;
        linkMore.hidden = !url;
        var code = linkMore.querySelector('.kss-url');
        if (code) code.textContent = url || '';
        if (linkToggle) linkToggle.setAttribute('aria-checked', url ? 'true' : 'false');
    }
    root.addEventListener('click', function (event) {
        var button = event.target.closest('[data-md]');
        if (!button) return;
        var op = button.dataset.md;
        if (op === 'copy') {
            button.disabled = true;
            md('get')
                .then(function (data) { return copy(data.markdown || ''); })
                .then(function () { say('DESIGN.md copied'); })
                .catch(function (error) { say(error.message, true); })
                .then(function () { button.disabled = false; });
        } else if (op === 'link') {
            var on = button.getAttribute('aria-checked') !== 'true';
            button.disabled = true;
            md(on ? 'on' : 'off')
                .then(function (data) { showLink(data.url || ''); say(on ? 'Link on' : 'Link off'); })
                .catch(function (error) { say(error.message, true); })
                .then(function () { button.disabled = false; });
        } else if (op === 'new') {
            md('new')
                .then(function (data) { showLink(data.url || ''); say('New link made. The old one no longer works.'); })
                .catch(function (error) { say(error.message, true); });
        } else if (op === 'copy-link') {
            var code = linkMore && linkMore.querySelector('.kss-url');
            copy(code ? code.textContent : '')
                .then(function () { say('Link copied'); })
                .catch(function (error) { say(error.message, true); });
        }
    });
})();
