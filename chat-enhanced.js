// Enhanced Chat Editor 
class ChatEnhancer {
    constructor() { this.init(); }
    init() { 
        setTimeout(() => {
            const input = document.getElementById('chatInput');
            if (input) input.addEventListener('keydown', e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.send();
                }
            });
            const upload = document.getElementById('imageUpload');
            if (upload) upload.addEventListener('change', () => this.preview());
        }, 100);
    }
    preview() {
        const orig = document.getElementById('originalImage');
        if (orig && orig.src) {
            const chatOrig = document.getElementById('chatOriginalImage');
            if (chatOrig) {
                chatOrig.src = orig.src;
                chatOrig.classList.remove('hidden');
                const ph = document.getElementById('chatOriginalPlaceholder');
                if (ph) ph.classList.add('hidden');
            }
        }
    }
    async send() {
        const input = document.getElementById('chatInput');
        const msg = input.value.trim();
        if (!msg) return;
        this.addMsg('You', msg);
        input.value = '';
        const file = document.getElementById('imageUpload').files[0];
        if (!file) { this.addMsg('AI', 'Upload image first'); return; }
        this.showLoader(true);
        try {
            const fd = new FormData();
            fd.append('image', file);
            fd.append('description', msg);
            const res = await fetch('/api/chat-edit', {method: 'POST', body: fd});
            const data = await res.json();
            if (data.success) {
                const fname = data.processedPath.split('/').pop();
                const r = await fetch('/api/download/' + fname);
                const blob = await r.blob();
                const img = document.getElementById('chatProcessedImage');
                if (img) {
                    img.src = URL.createObjectURL(blob);
                    img.classList.remove('hidden');
                    const ph = document.getElementById('chatProcessedPlaceholder');
                    if (ph) ph.classList.add('hidden');
                }
                this.addMsg('AI', 'Done!');
                const btn = document.getElementById('chatDownloadBtn');
                if (btn) btn.disabled = false;
            }
        } catch(e) { this.addMsg('AI', 'Error'); }
        finally { this.showLoader(false); }
    }
    addMsg(s, t) {
        const d = document.getElementById('chatMessages');
        if (d.children[0]?.textContent.includes('Hi')) d.innerHTML = '';
        const el = document.createElement('div');
        el.className = 'p-2 text-sm rounded text-white ' + (s === 'You' ? 'bg-purple-700' : 'bg-gray-600');
        el.textContent = s + ': ' + t;
        d.appendChild(el);
        d.scrollTop = d.scrollHeight;
    }
    showLoader(show) {
        const el = document.getElementById('chatProcessingIndicator');
        if (el) el.classList.toggle('hidden', !show);
    }
}
window.chatEnhancer = new ChatEnhancer();
function downloadChatResult() {
    const img = document.getElementById('chatProcessedImage');
    if (img && !img.classList.contains('hidden')) {
        const a = document.createElement('a');
        a.href = img.src;
        a.download = 'bodyalchemy-' + Date.now() + '.jpg';
        a.click();
    }
}
