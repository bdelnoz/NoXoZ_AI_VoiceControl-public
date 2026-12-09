/* NoXoZ AI Voice Control v11.0.0 — host-only adapter for immutable Generic UI v7.0.3. */
(function (global) {
    'use strict';
    const UI = global.NoXoZGenericUI;
    const TAB_KEY = 'noxoz.voice-control.ui.v7.tab';
    function readTab() {
        try { return {...(JSON.parse(global.sessionStorage.getItem(TAB_KEY)) || {}), available:true}; } catch (_) { return {available:false}; }
    }
    function saveTab(state, extra = {}) {
        try { global.sessionStorage.setItem(TAB_KEY, JSON.stringify({mode:UI.logicalMode(state), visible:state.visible, ...extra})); return true; } catch (_) { return false; }
    }
    function mount(widget, state, host, version) {
        const doc = widget.ownerDocument;
        const byId = id => widget.querySelector('#' + id);
        const nodes = {
            status: byId('cgas-mini-status'), shell: widget.querySelector('.cgas-button-shell'),
            tos: byId('cgas-mini-tos-toggle'), send: byId('cgas-mini-send-toggle'), trigger: byId('cgas-mini-trigger-readaloud'), autoScroll: byId('cgas-mini-auto-scroll'),
            parameters: byId('cgas-mini-tos-box'), readAloud: byId('cgas-mini-readaloud-group'),
            platform: byId('cgas-mini-platform-mode'), dev: byId('cgas-dev-box')
        };
        const fragment = html => {const t=doc.createElement('template');t.innerHTML=html;return t.content;};
        const element = html => fragment(html).firstElementChild;
        nodes.shell.classList.add('cgx-button-shell');
        nodes.status.classList.add('cgx-status');
        nodes.dev.classList.add('cgx-dev-box');
        nodes.dev.querySelector('#cgas-dev-logs').classList.add('cgx-logs');
        nodes.dev.querySelector('#cgas-dev-header').replaceWith(element(UI.developerHeader()));
        const devHeader=nodes.dev.querySelector('.cgx-dev-header');
        devHeader.id='cgas-dev-header';
        devHeader.querySelector('.cgx-dev-title').id='cgas-dev-title';
        for (const action of ['clear-log','copy-log','export-log']) devHeader.querySelector(`[data-action="${action}"]`).id='cgas-dev-'+action;
        widget.setAttribute('data-noxoz-ui','voice-control');
        let renderedMode = null;
        const scroll = new Map();
        const actions = {
            'mode-down':host.modeDown, 'mode-up':host.modeUp, 'toggle-dev':()=>host.setDev(!state.dev),
            'reload':host.reload, 'toggle-av':()=>{UI.toggleVisibilityPreference(state);host.savePreferences();refreshVisibility();},
            'clear-log':host.clearLog, 'copy-log':host.copyLog, 'export-log':host.exportLog
        };
        function refreshVisibility() {
            const mode=UI.logicalMode(state);
            for (const button of widget.querySelectorAll('[data-action="toggle-av"]')) {
                button.classList.toggle('on',!!state.alwaysVisible);button.classList.toggle('off',!state.alwaysVisible);
                button.setAttribute('aria-pressed',String(!!state.alwaysVisible));
                button.title='Always Visible: '+(state.alwaysVisible?'ON':'OFF');
                button.textContent=mode==='mini'||mode==='button'?'VIS':'Always Visible';
            }
        }
        function render() {
            const mode=UI.logicalMode(state);
            if (mode===renderedMode) {refreshVisibility();return;}
            if (renderedMode) scroll.set(renderedMode,UI.captureScroll(widget));
            // Preserve the actual product nodes and their original event listeners.
            Object.values(nodes).forEach(node=>node.remove());
            const stash=doc.createElement('div');stash.hidden=true;stash.style.display='none';
            const userNodes=[nodes.shell,nodes.tos,nodes.send,nodes.autoScroll,nodes.trigger,nodes.parameters,nodes.readAloud];
            if (mode==='button') {
                nodes.shell.insertBefore(element(UI.visibilityButton(state,'button')),nodes.shell.querySelector('#cgas-button-expand'));
                widget.replaceChildren(nodes.shell,stash);
                stash.append(nodes.status,nodes.tos,nodes.send,nodes.autoScroll,nodes.trigger,nodes.parameters,nodes.readAloud,nodes.platform,nodes.dev);
            } else {
                nodes.shell.querySelector('[data-action="toggle-av"]')?.remove();
                if (mode==='mini') {
                    const header=element(`<div class="cgx-header" data-drag="true"><div class="cgx-mini-top"><div class="cgx-mini-title cgx-title">Voice Control</div>${UI.visibilityButton(state,'mini')}</div><div class="noxoz-ui-mini-nav">${UI.navControls('mini')}</div></div>`);
                    header.id='cgas-mini-header';header.querySelector('.cgx-title').id='cgas-mini-title';
                    const pane=doc.createElement('div');pane.className='noxoz-ui-mini-scroll';pane.setAttribute('data-noxoz-scroll','mini');
                    pane.append(...userNodes,nodes.status,element(UI.miniFooter(version)),element(UI.supportButton('mini')));
                    widget.replaceChildren(header,pane,fragment(UI.resizeHandles()),stash);
                    stash.append(nodes.platform,nodes.dev);
                } else {
                    widget.innerHTML=UI.maxiLayout(UI.header(state,{name:'AI Voice Control',version}), '', '', state.dev,state.developerSplit);
                    const header=widget.querySelector('.cgx-header');header.id='cgas-mini-header';header.querySelector('.cgx-title').id='cgas-mini-title';
                    const user=widget.querySelector('.noxoz-ui-user-pane');user.append(nodes.status,...userNodes,element(UI.supportButton('maxi')));
                    if (state.dev) {
                        header.querySelector('.cgx-controls-row').insertBefore(nodes.platform,header.querySelector('.cgx-spacer'));
                        widget.querySelector('.noxoz-ui-dev-pane').append(nodes.dev);
                    } else stash.append(nodes.platform,nodes.dev);
                    widget.append(stash);
                }
                const header=widget.querySelector('.cgx-header');
                for (const [action,id] of [['mode-down','cgas-mini-minimize'],['mode-up','cgas-mini-maximize'],['reload','cgas-mini-reload-ext']]) {
                    const button=header.querySelector(`[data-action="${action}"]`);if(button)button.id=id;
                }
                for(const button of header.querySelectorAll('.cgx-head-btn'))button.classList.add('cgas-head-btn');
                header.querySelector('[data-action="reload"]')?.classList.add('cgas-reload');
            }
            // No host action is wired for Target Folder: Voice Control has no folder feature.
            renderedMode=mode;
            UI.restoreScroll(widget,scroll.get(mode)||[]);
            refreshVisibility();
        }
        widget.addEventListener('click',event=>{
            if(host.clickSuppressed()) {event.preventDefault();event.stopImmediatePropagation();}
        },true);
        widget.addEventListener('click',event=>{
            const button=event.target.closest('button[data-action]');
            if (!button||!widget.contains(button)||button.disabled) return;
            const action=actions[button.dataset.action];if(!action)return;
            event.preventDefault();event.stopPropagation();action();
        });
        UI.installGeometry(widget,host.geometry);
        return {render};
    }
    global.NoXoZVoiceUIAdapter=Object.freeze({mount,readTab,saveTab});
})(window);
