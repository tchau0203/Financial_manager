/**
 * CashManager — Offline Queue & Auto-Sync (IndexedDB thuần, không thư viện ngoài)
 * DB: 'cashmanager_offline' | ObjectStore: 'pending_transactions'
 */
(function (global) {
    'use strict';

    const DB_NAME = 'cashmanager_offline';
    const DB_VERSION = 1;
    const STORE_NAME = 'pending_transactions';
    const BANNER_ID = 'cm-offline-banner';
    const TOAST_ID = 'cm-offline-toast';

    let isSyncing = false;

    function getAddEndpoint() {
        const p = (global.location && global.location.pathname) || '';
        return p.includes('/pages/') ? '../api/transaction/add.php' : './api/transaction/add.php';
    }

    function showQueueToast(message, type = 'info') {
        try {
            // Tạo toast gọn độc lập để luôn hiển thị đúng thông điệp yêu cầu
            let el = document.getElementById(TOAST_ID);
            if (!el) {
                el = document.createElement('div');
                el.id = TOAST_ID;
                el.style.cssText = [
                    'position:fixed', 'right:20px', 'bottom:24px', 'z-index:100000',
                    'padding:11px 18px', 'border-radius:12px', 'font-size:14px', 'font-weight:700',
                    'color:#ffffff', 'box-shadow:0 10px 28px rgba(15,23,42,0.28)',
                    'transition:opacity 0.25s ease, transform 0.25s ease',
                    'opacity:0', 'transform:translateY(12px)', 'pointer-events:none'
                ].join(';');
                document.body.appendChild(el);
            }
            const colors = {
                success: '#10b981',
                warning: '#f59e0b',
                error: '#ef4444',
                info: '#2563eb'
            };
            el.style.background = colors[type] || colors.info;
            el.style.color = type === 'warning' ? '#0f172a' : '#ffffff';
            el.textContent = message;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';

            clearTimeout(el._timer);
            el._timer = setTimeout(() => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(12px)';
            }, 3000);
        } catch (_) {}
    }

    /**
     * 1. Mở / tạo IndexedDB 'cashmanager_offline' và objectStore 'pending_transactions'
     */
    function openDB() {
        return new Promise((resolve, reject) => {
            try {
                if (!global.indexedDB) {
                    return reject(new Error('Trình duyệt không hỗ trợ IndexedDB'));
                }
                const req = global.indexedDB.open(DB_NAME, DB_VERSION);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains(STORE_NAME)) {
                        const store = db.createObjectStore(STORE_NAME, {
                            keyPath: 'tempId',
                            autoIncrement: true
                        });
                        store.createIndex('status', 'status', { unique: false });
                        store.createIndex('savedAt', 'savedAt', { unique: false });
                    }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error || new Error('Không thể mở IndexedDB'));
            } catch (err) {
                reject(err);
            }
        });
    }

    /**
     * 2. Thêm giao dịch vào hàng chờ IndexedDB
     * Tự thêm: tempId (autoIncrement), savedAt (timestamp), status: 'pending'
     */
    async function addToQueue(data) {
        try {
            const db = await openDB();
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readwrite');
                const store = tx.objectStore(STORE_NAME);
                const record = Object.assign({}, data, {
                    savedAt: Date.now(),
                    status: 'pending'
                });
                delete record.tempId; // để autoIncrement tự sinh
                const req = store.add(record);
                req.onsuccess = () => {
                    const tempId = req.result;
                    resolve(Object.assign({}, record, { tempId }));
                };
                req.onerror = () => reject(req.error);
            });
        } catch (err) {
            console.warn('[OfflineQueue] addToQueue fallback:', err);
            return null;
        }
    }

    /**
     * 3. Lấy toàn bộ bản ghi có status === 'pending'
     */
    async function getPendingQueue() {
        try {
            const db = await openDB();
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readonly');
                const store = tx.objectStore(STORE_NAME);
                const req = store.getAll();
                req.onsuccess = () => {
                    const rows = (req.result || []).filter(r => r && r.status === 'pending');
                    resolve(rows);
                };
                req.onerror = () => reject(req.error);
            });
        } catch (err) {
            console.warn('[OfflineQueue] getPendingQueue error:', err);
            return [];
        }
    }

    /**
     * 4. Xóa bản ghi khỏi IndexedDB sau khi sync thành công
     */
    async function removeFromQueue(tempId) {
        try {
            const db = await openDB();
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readwrite');
                const store = tx.objectStore(STORE_NAME);
                const req = store.delete(tempId);
                req.onsuccess = () => resolve(true);
                req.onerror = () => reject(req.error);
            });
        } catch (err) {
            console.warn('[OfflineQueue] removeFromQueue error:', err);
            return false;
        }
    }

    /**
     * 5. Hiện banner cảnh báo mất mạng fixed top (#f59e0b)
     */
    function showOfflineBanner() {
        if (document.getElementById(BANNER_ID)) return;
        const banner = document.createElement('div');
        banner.id = BANNER_ID;
        banner.setAttribute('role', 'status');
        banner.style.cssText = [
            'position:fixed', 'top:0', 'left:0', 'right:0', 'z-index:99999',
            'background:#f59e0b', 'color:#0f172a', 'text-align:center',
            'padding:10px 16px', 'font-size:13.5px', 'font-weight:700',
            'box-shadow:0 4px 14px rgba(245,158,11,0.35)',
            'display:flex', 'align-items:center', 'justify-content:center', 'gap:8px'
        ].join(';');
        banner.textContent = '⚠️ Mất kết nối — Dữ liệu đã lưu tạm, sẽ tự đồng bộ khi có mạng lại';
        document.body.appendChild(banner);
    }

    /**
     * 6. Ẩn / xóa banner cảnh báo mất mạng
     */
    function hideOfflineBanner() {
        const banner = document.getElementById(BANNER_ID);
        if (banner) banner.remove();
    }

    /**
     * 7. Cập nhật badge đỏ số lượng giao dịch chờ đồng bộ trên header
     */
    async function showPendingCount() {
        try {
            const pending = await getPendingQueue();
            const count = pending.length;
            const badges = document.querySelectorAll('#pendingSyncBadge, [data-pending-badge]');
            badges.forEach(badge => {
                if (count > 0) {
                    badge.textContent = String(count);
                    badge.style.display = 'inline-flex';
                } else {
                    badge.textContent = '0';
                    badge.style.display = 'none';
                }
            });
            return count;
        } catch (_) {
            return 0;
        }
    }

    /**
     * 8. Duyệt toàn bộ hàng chờ và gửi từng bản ghi lên api/transaction/add.php
     */
    async function syncQueue(options = {}) {
        const { silentWhenEmpty = true } = options;
        if (isSyncing) return { synced: 0, failed: 0, results: [] };

        const pending = await getPendingQueue();
        if (!pending.length) {
            await showPendingCount();
            if (!silentWhenEmpty) {
                showQueueToast('Đã đồng bộ ✓', 'success');
            }
            return { synced: 0, failed: 0, results: [] };
        }

        if (!navigator.onLine) {
            showOfflineBanner();
            await showPendingCount();
            if (!silentWhenEmpty) {
                showQueueToast('Lỗi đồng bộ ✗', 'error');
            }
            return { synced: 0, failed: pending.length, results: [] };
        }

        isSyncing = true;
        let syncedCount = 0;
        let failedCount = 0;
        const results = [];
        const endpoint = getAddEndpoint();

        try {
            for (const item of pending) {
                const payload = Object.assign({}, item);
                const tempId = item.tempId;
                delete payload.tempId;
                delete payload.savedAt;
                delete payload.status;
                payload.offline_temp_id = String(tempId);

                try {
                    const res = await fetch(endpoint, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include',
                        body: JSON.stringify(payload)
                    });

                    if (res.status === 401) {
                        failedCount++;
                        continue;
                    }

                    const json = await res.json();
                    if (res.ok && json && json.success) {
                        await removeFromQueue(tempId);
                        syncedCount++;
                        const syncedInfo = {
                            tempId,
                            offline_temp_id: json.offline_temp_id || String(tempId),
                            id: json.id || (json.data && json.data.id) || null,
                            item
                        };
                        results.push(syncedInfo);

                        // Phát sự kiện để UI đổi badge "⏳ Đang đồng bộ" -> "✓"
                        global.dispatchEvent(new CustomEvent('offline-tx-synced', { detail: syncedInfo }));
                    } else {
                        failedCount++;
                    }
                } catch (netErr) {
                    failedCount++;
                    if (!navigator.onLine) showOfflineBanner();
                }
            }
        } finally {
            isSyncing = false;
            await showPendingCount();
        }

        if (syncedCount > 0 && failedCount === 0) {
            showQueueToast('Đã đồng bộ ✓', 'success');
        } else if (syncedCount > 0 && failedCount > 0) {
            showQueueToast(`Đã đồng bộ ✓ (${syncedCount}), còn ${failedCount} lỗi`, 'warning');
        } else if (failedCount > 0) {
            showQueueToast('Lỗi đồng bộ ✗', 'error');
        }

        return { synced: syncedCount, failed: failedCount, results };
    }

    /**
     * 9. Lưu giao dịch an toàn (luôn lưu IndexedDB TRƯỚC, sau đó sync nếu online)
     * Fallback về fetch() thông thường nếu trình duyệt không hỗ trợ IndexedDB
     */
    async function saveTransaction(data) {
        // Thử lưu vào IndexedDB trước
        const queued = await addToQueue(data);

        // Fallback về fetch() thông thường nếu trình duyệt không hỗ trợ IndexedDB
        if (!queued) {
            const endpoint = getAddEndpoint();
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(data)
            });
            const json = await res.json();
            if (!res.ok || !json || !json.success) {
                showQueueToast('Lỗi đồng bộ ✗', 'error');
                throw new Error((json && (json.message || json.error)) || 'Không thể lưu giao dịch');
            }
            showQueueToast('Đã đồng bộ ✓', 'success');
            return {
                success: true,
                synced: true,
                tempId: null,
                id: json.id || (json.data && json.data.id) || null,
                data: Object.assign({}, data, { id: json.id || (json.data && json.data.id) || null })
            };
        }

        await showPendingCount();

        if (navigator.onLine) {
            const syncRes = await syncQueue({ silentWhenEmpty: true });
            const matched = syncRes.results.find(r => String(r.tempId) === String(queued.tempId));
            if (matched) {
                return {
                    success: true,
                    synced: true,
                    tempId: queued.tempId,
                    id: matched.id,
                    data: Object.assign({}, queued, { id: matched.id })
                };
            }
            // Có mạng báo online nhưng request rớt mạng ngay lúc gửi -> giữ trong hàng chờ
            showOfflineBanner();
            showQueueToast('Đã lưu tạm ⏳', 'warning');
            return {
                success: true,
                synced: false,
                tempId: queued.tempId,
                id: null,
                data: queued
            };
        } else {
            showOfflineBanner();
            showQueueToast('Đã lưu tạm ⏳', 'warning');
            return {
                success: true,
                synced: false,
                tempId: queued.tempId,
                id: null,
                data: queued
            };
        }
    }

    // Lắng nghe sự kiện online / offline toàn cục
    global.addEventListener('online', () => {
        hideOfflineBanner();
        syncQueue({ silentWhenEmpty: true });
    });

    global.addEventListener('offline', () => {
        showOfflineBanner();
    });

    // Khi trang load (kể cả sau khi đóng tab mở lại): kiểm tra hàng chờ và sync tiếp
    document.addEventListener('DOMContentLoaded', async () => {
        if (!navigator.onLine) {
            showOfflineBanner();
        }
        const count = await showPendingCount();
        if (count > 0 && navigator.onLine) {
            syncQueue({ silentWhenEmpty: true });
        }
    });

    // Export toàn cục đúng tên hàm yêu cầu
    global.openDB = openDB;
    global.addToQueue = addToQueue;
    global.getPendingQueue = getPendingQueue;
    global.removeFromQueue = removeFromQueue;
    global.syncQueue = syncQueue;
    global.saveTransaction = saveTransaction;
    global.showOfflineBanner = showOfflineBanner;
    global.hideOfflineBanner = hideOfflineBanner;
    global.showPendingCount = showPendingCount;

    global.OfflineQueue = {
        openDB,
        addToQueue,
        getPendingQueue,
        removeFromQueue,
        syncQueue,
        saveTransaction,
        showOfflineBanner,
        hideOfflineBanner,
        showPendingCount
    };
})(window);
