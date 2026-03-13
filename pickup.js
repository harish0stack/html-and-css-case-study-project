// ── Data from URL ──
const p = new URLSearchParams(location.search);
const D = {
    name: p.get('name') || 'The Green Kitchen',
    price: +p.get('price') || 149,
    original: +p.get('original') || 450,
    rating: p.get('rating') || '4.8',
    stars: p.get('stars') || '★★★★★',
    time: +p.get('time') || 24,
    address: p.get('address') || '42 Linking Road, Bandra West, Mumbai 400050',
    distance: p.get('distance') || '0.8 km',
    category: p.get('category') || 'veg'
};

const save = D.original - D.price;
const pct = Math.round((save / D.original) * 100);
const rid = '#WX-' + Math.floor(1000 + Math.random() * 9000);

const now = new Date();
const ws = new Date(now.getTime() + D.time * 60000);
const we = new Date(ws.getTime() + 1800000);
const tf = d => d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
const wt = `${tf(ws)} – ${tf(we)}`;

const $ = id => document.getElementById(id);
const imgs = {
    'The Green Kitchen': 'card1',
    'Napoli Pizza Co.': 'card2',
    'Sakura Sushi Bar': 'card3',
    'Falafel Republic': 'card4',
    'Burger Barn': 'card5',
    'Dosa Delight': 'card6',
    'Le Petit Boulangerie': 'card7'
};
const isV = D.category === 'veg' || D.category === 'vegan';

// ── Wait for DOM Load ──
document.addEventListener('DOMContentLoaded', () => {

    // ── Populate DOM Elements ──
    const cardImg = document.querySelector('.pr-card-image');
    if(cardImg) cardImg.src = `Cardlist/${imgs[D.name] || 'card1'}.png`;

    const prCardTitle = document.querySelector('.pr-card-title');
    if(prCardTitle) prCardTitle.innerHTML = `${D.name}<br>Magic Bag`;

    const starsEl = document.querySelector('.stars');
    if(starsEl) starsEl.textContent = D.stars;

    const originalEl = document.querySelector('.product-card__original del');
    if(originalEl) originalEl.textContent = `₹${D.original}`;

    const priceEl = document.querySelector('.product-card__price');
    if(priceEl) priceEl.textContent = `₹${D.price}`;

    if($('t-name')) $('t-name').textContent = D.name;
    if($('t-rid')) $('t-rid').textContent = rid;
    if($('t-original')) $('t-original').textContent = `₹${D.original}`;
    if($('t-price')) $('t-price').textContent = `₹${D.price}`;
    if($('t-savings')) $('t-savings').textContent = `₹${save} (${pct}%)`;
    if($('t-rating')) $('t-rating').textContent = `⭐ ${D.rating}`;
    if($('t-distance')) $('t-distance').textContent = `📍 ${D.distance}`;
    if($('t-window')) $('t-window').textContent = wt;
    if($('map-address')) $('map-address').textContent = D.address;
    if($('t-total')) $('t-total').textContent = `₹${D.price}`;
    if($('qr-title')) $('qr-title').textContent = rid;

    // ── Countdown Timer ──
    const T = D.time * 60000;
    const end = Date.now() + T;
    const td = $('countdown');
    
    if (td) {
        (function tick() {
            const rem = end - Date.now();
            if (rem <= 0) {
                td.textContent = '0m 0s';
                return;
            }
            td.textContent = `${Math.floor(rem / 60000)}m ${Math.floor(rem % 60000 / 1000).toString().padStart(2, '0')}s`;
            requestAnimationFrame(tick);
        })();
    }

    // ── Map Initialization (Simple Iframe Embed) ──
    try {
        const mapContainer = $('pickup-map');
        if (mapContainer) {
            const query = encodeURIComponent(D.name + ', ' + D.address);
            mapContainer.innerHTML = `<iframe width="100%" height="100%" style="border:0;" loading="lazy" allowfullscreen src="https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed"></iframe>`;
        }
    } catch (e) {
        console.error('Map error:', e);
    }

    // ── QR Code Generation ──
    try {
        const qrContainer = $('qr-canvas');
        if (qrContainer) {
            const newQrDiv = document.createElement('div');
            newQrDiv.id = 'qr-rendered';
            // Match the styling exactly as in pickbagup.html
            newQrDiv.style.background = '#ededee';
            newQrDiv.style.padding = '16px';
            newQrDiv.style.borderRadius = '12px';
            newQrDiv.style.display = 'inline-block';
            
            qrContainer.parentNode.replaceChild(newQrDiv, qrContainer);

            new QRCode(newQrDiv, {
                text: `${rid} | ${D.name} | ₹${D.price}`,
                width: 180,
                height: 180,
                colorDark: "#000000",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });
            
            setTimeout(() => {
                const img = newQrDiv.querySelector('img');
                const canvas = newQrDiv.querySelector('canvas');
                if (img) img.style.borderRadius = '12px';
                if (canvas) canvas.style.borderRadius = '12px';
            }, 50);
        }
    } catch (e) {
        console.error('QR error:', e);
    }

    // ── Payment Flow Modal ──
    // Inject the Modal HTML dynamically into the body
    const modalHTML = `
    <!-- Payment / QR Modal -->
    <div class="modal-overlay" id="payment-modal">
        <div class="modal-card">
            
            <!-- Step 1: Loading -->
            <div class="modal-loader active" id="modal-spinner">
                <div class="spinner"></div>
                <div class="loading-text">Processing Payment...</div>
            </div>

            <!-- Step 2: Success -->
            <div class="modal-success" id="modal-qr">
                <div class="success-icon">✅</div>
                <div class="success-title">Payment Successful!</div>
                <button class="hero-btn chg1 no-bdr" onclick="document.getElementById('payment-modal').classList.remove('active');" style="margin-top:0; width:100%; border-radius:12px;">Close & View QR</button>
            </div>

        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const btnPay = $('btn-pay-now');
    const modal = $('payment-modal');
    const mLoader = $('modal-spinner');
    const mSuccess = $('modal-qr');

    if (btnPay && modal) {
        btnPay.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Visual feedback on button
            btnPay.innerHTML = `<div class="progress"></div>Processing...`;
            btnPay.style.opacity = '0.7';
            btnPay.style.pointerEvents = 'none';

            // Show Modal Loader
            modal.classList.add('active');
            mLoader.classList.add('active');
            mSuccess.classList.remove('active');

            setTimeout(() => {
                // Show Success Message
                mLoader.classList.remove('active');
                mSuccess.classList.add('active');

                // Update Button State
                btnPay.innerHTML = `<div class="progress"></div>Paid Successfully<span class="arrow2"><img src="trusted-icons/bkarrow.png" width="20px"></span>`;
                btnPay.style.background = "#fff";
                btnPay.style.border = "2px solid #b6f36b";

                // Close modal when clicking outside
                modal.addEventListener('click', function closeOnBlur(ev) {
                    if (ev.target === modal) {
                        modal.classList.remove('active');
                        modal.removeEventListener('click', closeOnBlur);
                    }
                });
            }, 2000);
        });
    }
});

// ── Global Directions Function ──
window.getDirections = function() {
    const lat = 19.0596, lng = 72.8295;
    const fb = () => window.open(`https://www.google.com/maps/search/${encodeURIComponent(D.name)}`, '_blank');
    if (!navigator.geolocation) return fb();
    navigator.geolocation.getCurrentPosition(
        p => window.open(`https://www.google.com/maps/dir/${p.coords.latitude},${p.coords.longitude}/${lat},${lng}`, '_blank'),
        fb
    );
};
