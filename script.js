/* ============================================
   CACA-ENERGIA · script.js
   ============================================ */

const API_BASE = 'https://carover0.xyz/api/tron/caca';

/* ---------- Estado ---------- */
let selectedEnergy = 65000;
let selectedPrice = 3.0;
let formToken = null;

/* ---------- Stock / disponibilidad ---------- */
async function fetchStock() {
    const panel = document.getElementById('avail-panel');
    const valEl = document.getElementById('avail-value');

    try {
        const res = await fetch(`${API_BASE}/stock.php`);
        const data = await res.json();

        const row15m = data.durations.find(d => d.duration_key === '15min');

        if (row15m && row15m.available > 0) {
            panel.className = 'availability-panel online';
            const num = row15m.available;
            const formatted = num >= 1e6
                ? (num / 1e6).toFixed(2) + 'M'
                : (num / 1e3).toFixed(0) + 'K';
            valEl.textContent = '⚡ ' + formatted + ' ENERGY';
        } else {
            panel.className = 'availability-panel offline';
            valEl.textContent = 'SIN STOCK (15min)';
        }
    } catch (e) {
        panel.className = 'availability-panel offline';
        valEl.textContent = 'OFFLINE';
    }
}

fetchStock();
setInterval(fetchStock, 30000);

/* ---------- Selección de paquete ---------- */
function selectEnergy(energy, price, btnElement) {
    selectedEnergy = energy;
    selectedPrice = price;
    document.querySelectorAll('.energy-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    document.getElementById('display-price').textContent = price + ' TRX';
}

/* ---------- Copiar dirección ---------- */
function copyAddress() {
    const address = 'TW5qSKi495QJRQWz8UBNWdgLkUQgiHd3KD';
    navigator.clipboard.writeText(address).then(() => {
        showToast('✓ Dirección copiada');
    }).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = address;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('✓ Dirección copiada');
    });
}

/* ---------- Toast ---------- */
function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2500);
}

/* ---------- Modales ---------- */
function openModal(type) {
    document.getElementById('modal-' + type).classList.add('active');
    document.body.style.overflow = 'hidden';

    if (type === 'notify') {
        formToken = null;
        fetch(`${API_BASE}/token.php`, {
            method: 'POST',
            credentials: 'include'
        })
            .then(r => r.json())
            .then(d => { if (d.ok) formToken = d.token; })
            .catch(() => {});
    }
}

function closeModal(type) {
    document.getElementById('modal-' + type).classList.remove('active');
    document.body.style.overflow = '';
}

document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function (e) {
        if (e.target === this) {
            const id = this.id.replace('modal-', '');
            closeModal(id);
        }
    });
});

/* ---------- Formulario de pedido ---------- */
document.getElementById('energy-order-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('btn-send-order');
    const feedback = document.getElementById('order-feedback');

    if (!formToken) {
        feedback.className = 'feedback-msg error';
        feedback.innerHTML = '❌ Token no disponible. Cerrá y reabrí el modal.';
        return;
    }

    const wallet = document.getElementById('order-wallet').value.trim();
    const txid = document.getElementById('order-txid').value.trim();
    const contact = document.getElementById('order-contact').value.trim();

    if (!/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(wallet)) {
        feedback.className = 'feedback-msg error';
        feedback.innerHTML = '❌ Dirección TRON inválida.';
        return;
    }
    if (!/^[a-fA-F0-9]{64}$/.test(txid)) {
        feedback.className = 'feedback-msg error';
        feedback.innerHTML = '❌ TXID inválido (debe tener 64 caracteres).';
        return;
    }
    if (contact.length < 3) {
        feedback.className = 'feedback-msg error';
        feedback.innerHTML = '❌ Indicá un contacto válido.';
        return;
    }

    btn.disabled = true;
    btn.textContent = 'ENVIANDO...';
    feedback.className = 'feedback-msg';
    feedback.innerHTML = '';

    const payload = {
        wallet: wallet,
        tier: selectedEnergy,
        txid: txid,
        contact: contact,
        token: formToken
    };

    try {
        const res = await fetch(`${API_BASE}/venta.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(payload)
        });
        const data = await res.json();

        if (data.ok) {
            feedback.className = 'feedback-msg success';
            feedback.innerHTML = '✅ Pedido recibido. La energía se delegará en breve.';
            document.getElementById('energy-order-form').reset();
            formToken = null;
        } else {
            feedback.className = 'feedback-msg error';
            feedback.innerHTML = `❌ ${data.error || 'Error desconocido'}`;
        }
    } catch (err) {
        feedback.className = 'feedback-msg error';
        feedback.innerHTML = '❌ Error de conexión. Guardá el TXID y avisame.';
    } finally {
        btn.disabled = false;
        btn.textContent = 'VALIDAR Y COMPRAR';
    }
});