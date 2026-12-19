const API_BASE = 'https://carover0.xyz/api/tron/caca';

let selectedEnergy = 65000;
let selectedPrice = 3.0;

// --- Ranking SR ---
async function fetchSrRanking() {
    try {
        const res = await fetch(
            'https://apilist.tronscanapi.com/api/pagewitness?witnesstype=0&limit=500&sort=1&sortField=votes',
            { headers: { 'Accept': 'application/json' } }
        );
        if (!res.ok) throw new Error('HTTP ' + res.status);

        const json = await res.json();
        const sr = (json.data || []).find(
            w => w.address === 'TWVVi4x2QNhRJyhqa7qrwM4aSXnXoUDDwY'
        );

        return sr && sr.ranking != null ? sr.ranking : null;
    } catch (e) {
        console.warn('No se pudo obtener el ranking del SR:', e);
        return null;
    }
}

// --- Modal ---
function openModal(type) {
    const el = document.getElementById('modal-' + type);
    if (!el) return;
    el.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (type === 'sr') {
        const wrapper = document.getElementById('sr-ranking');
        const valueEl = document.getElementById('sr-ranking-value');
        wrapper.hidden = false;
        valueEl.textContent = '…';

        fetchSrRanking().then(rank => {
            if (rank !== null) {
                valueEl.textContent = '#' + rank;
            } else {
                wrapper.hidden = true;
            }
        });
    }
}

function closeModal(type) {
    const el = document.getElementById('modal-' + type);
    if (!el) return;
    el.classList.remove('active');
    document.body.style.overflow = '';
}

// --- Stock ---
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
            const formatted = num >= 1e6 ? (num / 1e6).toFixed(2) + 'M' : (num / 1e3).toFixed(0) + 'K';
            valEl.textContent = t('avail.energy_prefix') + formatted + t('avail.energy_suffix');
        } else {
            panel.className = 'availability-panel offline';
            valEl.textContent = t('avail.out_of_stock');
        }
    } catch (e) {
        panel.className = 'availability-panel offline';
        valEl.textContent = t('avail.offline');
    }
}

fetchStock();
setInterval(fetchStock, 30000);

function selectEnergy(energy, price, btnElement) {
    selectedEnergy = energy;
    selectedPrice = price;
    document.querySelectorAll('.energy-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');

    const step2 = document.querySelector('[data-i18n-html="step2.label"]');
    if (step2) {
        step2.innerHTML = t('step2.label', {
            price: '<span id="display-price" style="color:var(--toxic-green); font-size:14px;">' + price + ' TRX</span>'
        });
    }
}

function copyAddress() {
    const address = 'TW5qSKi495QJRQWz8UBNWdgLkUQgiHd3KD';
    const onOk = () => showToast(t('step2.copied'));
    navigator.clipboard.writeText(address).then(onOk).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = address;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        onOk();
    });
}

function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2500);
}
