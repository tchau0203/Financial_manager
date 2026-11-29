/**
 * CashManager - Floating AI Assistant Widget
 * Modern floating chatbot widget matching reference design.
 * Immune to InfinityFree ModSecurity 403 by using auto POST -> GET fallback.
 */

(function () {
    // Avoid double initialization
    if (window.__cashManagerAiWidgetLoaded) return;
    window.__cashManagerAiWidgetLoaded = true;

    const DEFAULT_PROMPT_CHIPS = [
        '💡 Tiết kiệm 2 triệu?',
        '📱 Có nên mua điện thoại?',
        '🍲 Giảm 30% tiền ăn?'
    ];

    function initAiWidget() {
        let fab = document.getElementById('aiFab') || document.getElementById('aiFabTrigger');
        let widget = document.getElementById('aiChatWidget');

        // 1. Ensure Floating Pill Button (Bottom Right)
        if (!fab) {
            fab = document.createElement('button');
            fab.type = 'button';
            fab.id = 'aiFab';
            fab.className = 'ai-fab';
            fab.setAttribute('aria-label', 'Mở trợ lý tài chính AI');
            fab.innerHTML = `
                <span class="ai-fab-icon"><i class="fa-solid fa-robot"></i></span>
                <span class="ai-fab-text">Hỏi AI</span>
            `;
            document.body.appendChild(fab);
        }

        // 2. Ensure Chat Popup Widget Window
        if (!widget) {
            widget = document.createElement('div');
            widget.id = 'aiChatWidget';
            widget.className = 'ai-chat-widget collapsed';
            widget.setAttribute('role', 'dialog');
            widget.setAttribute('aria-labelledby', 'aiWidgetTitle');
            widget.hidden = true;
            widget.innerHTML = `
                <div class="ai-widget-header">
                    <div class="ai-widget-title" id="aiWidgetTitle">
                        <span class="ai-widget-badge"><i class="fa-solid fa-robot"></i></span>
                        <div>
                            <div class="ai-title-text">Trợ lý tài chính AI</div>
                            <small class="ai-status-online" style="color: #64748b; font-size: 0.75rem; display: flex; align-items: center; gap: 4px;">
                                <span style="display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #10b981;"></span> Trực tuyến
                            </small>
                        </div>
                    </div>
                    <div class="ai-widget-actions">
                        <button type="button" id="aiWidgetMinimize" class="ai-widget-btn" title="Thu nhỏ">
                            <i class="fa-solid fa-minus"></i>
                        </button>
                        <button type="button" id="aiWidgetClose" class="ai-widget-btn" title="Đóng">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>

                <div class="ai-widget-body">
                    <div class="aic-list" id="aicList" aria-live="polite">
                        <div class="aic-msg aic-bot">
                            <div class="aic-avatar"><i class="fa-solid fa-robot"></i></div>
                            <div class="aic-bubble">
                                Xin chào! Mình là trợ lý tài chính AI. Bạn cứ hỏi về chi tiêu, tiết kiệm hay kế hoạch mua sắm, mình sẽ trả lời dựa trên số liệu thu chi của bạn nhé.
                            </div>
                        </div>
                    </div>

                    <!-- Quick suggestion chips -->
                    <div class="aic-chips" id="aicChips">
                        ${DEFAULT_PROMPT_CHIPS.map(chip => `
                            <button type="button" class="aic-chip" data-q="${chip.replace(/^[^\s]+\s*/, '')}">${chip}</button>
                        `).join('')}
                    </div>
                </div>

                <div class="ai-widget-footer">
                    <form class="aic-form" id="aicForm" onsubmit="return false;">
                        <input type="text" id="aicInput" class="form-control" placeholder="Hỏi về chi tiêu, tiết kiệm..." autocomplete="off">
                        <button type="button" id="aicSend" class="aic-send" aria-label="Gửi câu hỏi" title="Gửi">
                            <i class="fa-solid fa-paper-plane"></i>
                        </button>
                    </form>
                </div>
            `;
            document.body.appendChild(widget);
        }

        // 3. Bind Events
        bindAiEvents(fab, widget);
    }

    function bindAiEvents(fab, widget) {
        const btnMin = document.getElementById('aiWidgetMinimize');
        const btnClose = document.getElementById('aiWidgetClose');
        const form = document.getElementById('aicForm');
        const input = document.getElementById('aicInput');
        const sendBtn = document.getElementById('aicSend');
        const list = document.getElementById('aicList');
        const chipsContainer = document.getElementById('aicChips') || widget.querySelector('.aic-chips');

        function openWidget() {
            if (typeof window.openAiChatWidget === 'function') {
                window.openAiChatWidget();
            } else {
                widget.classList.remove('collapsed');
                widget.classList.add('open');
                widget.removeAttribute('hidden');
                widget.hidden = false;
                widget.style.setProperty('display', 'flex', 'important');
                widget.style.setProperty('visibility', 'visible', 'important');
                widget.style.setProperty('opacity', '1', 'important');
                widget.style.setProperty('z-index', '999999', 'important');
                if (fab) fab.style.setProperty('display', 'none', 'important');
                if (input) setTimeout(() => input.focus(), 150);
            }
            scrollBottom();
        }

        function closeWidget() {
            if (typeof window.closeAiChatWidget === 'function') {
                window.closeAiChatWidget();
            } else {
                widget.classList.add('collapsed');
                widget.classList.remove('open');
                widget.style.setProperty('display', 'none', 'important');
                if (fab) fab.style.setProperty('display', 'inline-flex', 'important');
            }
        }

        // Global Event Delegation so clicking triggers always works
        document.addEventListener('click', function(e) {
            const trigger = e.target.closest('#aiFab, #btnOpenAiChat, #btnOpenAiModal, #btnHeaderAi, .btn-ai-header, #btnQuickAiChat, [data-open-ai]');
            if (trigger) {
                e.preventDefault();
                openWidget();
                return;
            }
            if (e.target.closest('#aiWidgetClose, #aiWidgetMinimize')) {
                e.preventDefault();
                closeWidget();
                return;
            }
        });

        if (fab) {
            fab.addEventListener('click', openWidget);
            fab.addEventListener('touchend', (e) => {
                e.preventDefault();
                openWidget();
            }, { passive: false });
        }

        if (btnMin) btnMin.addEventListener('click', closeWidget);
        if (btnClose) btnClose.addEventListener('click', closeWidget);

        // Also bind any buttons on page
        document.querySelectorAll('#btnOpenAiModal, #btnOpenAiChat, #btnHeaderAi, .btn-ai-header, #btnQuickAiChat, [data-open-ai]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                openWidget();
            });
        });

        // Chip click handler
        if (chipsContainer) {
            chipsContainer.addEventListener('click', (e) => {
                const target = e.target.closest('.aic-chip');
                if (!target) return;
                const q = target.getAttribute('data-q') || target.textContent.trim();
                sendMessage(q);
            });
        }

        // Send button and input handlers
        if (sendBtn && input) {
            sendBtn.addEventListener('click', () => {
                const q = input.value.trim();
                if (!q) return;
                input.value = '';
                sendMessage(q);
            });
        }

        if (input) {
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.isComposing) {
                    e.preventDefault();
                    const q = input.value.trim();
                    if (!q) return;
                    input.value = '';
                    sendMessage(q);
                }
            });
        }

        if (form && input) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const q = input.value.trim();
                if (!q) return;
                input.value = '';
                sendMessage(q);
            });
        }

        function scrollBottom() {
            if (list) list.scrollTop = list.scrollHeight;
        }

        async function sendMessage(questionText) {
            if (typeof window.sendAiMessage === 'function') {
                return window.sendAiMessage(questionText);
            }
            if (!questionText || !list) return;

            // 1. Append User Message Bubble
            const userMsg = document.createElement('div');
            userMsg.className = 'aic-msg aic-user';
            userMsg.innerHTML = `
                <div class="aic-bubble">${escapeHtml(questionText)}</div>
            `;
            list.appendChild(userMsg);
            scrollBottom();

            // 2. Append Loading Placeholder
            const botLoading = document.createElement('div');
            botLoading.className = 'aic-msg aic-bot';
            botLoading.innerHTML = `
                <div class="aic-avatar"><i class="fa-solid fa-robot"></i></div>
                <div class="aic-bubble aic-thinking">
                    <i class="fa-solid fa-spinner fa-spin"></i> Trợ lý AI đang suy nghĩ...
                </div>
            `;
            list.appendChild(botLoading);
            scrollBottom();

            // 3. Request (GET-first for 100% InfinityFree compatibility)
            try {
                const ctl = new AbortController();
                const timeoutId = setTimeout(() => ctl.abort(), 15000);

                const res = await fetch('../api/ai/advice.php?q=' + encodeURIComponent(questionText), {
                    method: 'GET',
                    credentials: 'include',
                    signal: ctl.signal
                });

                clearTimeout(timeoutId);

                if (res.status === 401) {
                    botLoading.querySelector('.aic-bubble').innerHTML = 'Phiên đăng nhập đã hết hạn. Vui lòng <a href="login.html" style="color:#2563eb; font-weight:700;">đăng nhập lại</a>.';
                    return;
                }

                const text = await res.text();
                let json = null;
                try {
                    json = JSON.parse(text);
                } catch (pe) {
                    botLoading.querySelector('.aic-bubble').innerHTML = '<span style="color:#ef4444;"><i class="fa-solid fa-triangle-exclamation"></i> Chưa tìm thấy API xử lý. Bạn hãy tải file <strong>chat.php</strong> vào thư mục <code>htdocs/api/ai/</code> trên File Manager nhé!</span>';
                    scrollBottom();
                    return;
                }
                let answer = '';
                if (json.success && json.data && json.data.answer) {
                    answer = json.data.answer;
                } else if (json.reply) {
                    answer = json.reply;
                } else if (json.data && json.data.reply) {
                    answer = json.data.reply;
                } else if (json.message) {
                    answer = json.message;
                } else if (json.error) {
                    answer = json.error;
                } else {
                    answer = 'Xin lỗi, hiện tại mình chưa thể xử lý câu hỏi này. Bạn hãy thử lại nhé!';
                }

                // Render answer with formatting
                botLoading.querySelector('.aic-bubble').innerHTML = formatAiAnswer(answer);

            } catch (err) {
                botLoading.querySelector('.aic-bubble').innerHTML = `<span style="color:#ef4444;">Không thể kết nối máy chủ: ${escapeHtml(err.message || 'Lỗi mạng')}</span>`;
            }

            scrollBottom();
        }

        // Expose Global Helper
        window.CashManagerAI = {
            open: openWidget,
            close: closeWidget
        };
    }

    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function formatAiAnswer(text) {
        if (!text) return '';
        let s = escapeHtml(text);
        // Replace bold **text**
        s = s.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Replace list bullets
        s = s.replace(/(?:^|\n)[-*•]\s+(.+)/g, '<br>• $1');
        // Replace newlines
        s = s.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');
        return s;
    }

    // Auto-init when DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAiWidget);
    } else {
        initAiWidget();
    }
})();
