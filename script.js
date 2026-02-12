// Booking Configuration
const BOOKING_LINK = "https://repmatch.youcanbook.me";
let roiChart;

// PRELOAD LOGIC: This starts loading the iframe in the background 
// immediately so it's ready before the user clicks.
function preloadBooking() {
    const f = document.getElementById('booking-iframe');
    if (f && !f.src) {
        f.src = BOOKING_LINK;
    }
}

// Open booking modal
function openBooking() {
    const m = document.getElementById('booking-modal');
    const f = document.getElementById('booking-iframe');
    
    // Safety check in case preload hasn't triggered
    if (!f.src) f.src = BOOKING_LINK;
    
    m.classList.remove('hidden');
    m.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

// Close booking modal
function closeBooking() {
    const m = document.getElementById('booking-modal');
    m.classList.add('hidden');
    m.classList.remove('flex');
    document.body.style.overflow = 'auto';
}

// Toggle FAQ accordion
function toggleFaq(btn) {
    const item = btn.parentElement;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    if (!isActive) item.classList.add('active');
}

// Initialize ROI Chart
function initROIChart() {
    const ctx = document.getElementById('roiChart').getContext('2d');
    roiChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Current', 'With Repmatch'],
            datasets: [{
                data: [0, 0],
                backgroundColor: ['#E5E7EB', '#D97706'],
                borderRadius: 6
            }]
        },
        options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            plugins: { legend: { display: false } },
            scales: { 
                y: { 
                    beginAtZero: true, 
                    ticks: { 
                        callback: (v) => '$' + v.toLocaleString() 
                    } 
                } 
            }
        }
    });
    updateROI();
}

// Update ROI calculations
function updateROI() {
    const leads = parseInt(document.getElementById('input-leads').value);
    const acv = parseInt(document.getElementById('input-acv').value);
    const rate = parseInt(document.getElementById('input-rate').value);

    document.getElementById('val-leads').innerText = leads;
    document.getElementById('val-acv').innerText = '$' + acv.toLocaleString();
    document.getElementById('val-rate').innerText = rate + '%';

    const currRevenue = leads * (rate / 100) * acv;
    const optimizedRate = Math.min(Math.max(rate + 10, rate * 1.6, 22), 50); 
    const projectedRevenue = leads * (optimizedRate / 100) * acv;

    document.getElementById('projected-revenue').innerText = '$' + Math.round(projectedRevenue).toLocaleString();
    document.getElementById('revenue-lift').innerText = Math.round(projectedRevenue - currRevenue).toLocaleString();
    
    if (roiChart) {
        roiChart.data.datasets[0].data = [currRevenue, projectedRevenue];
        roiChart.update();
    }
}

// Initialize page on load
window.onload = function() {
    // Trigger preloading immediately on page load
    preloadBooking();
    
    // Initialize ROI calculator
    initROIChart();
    ['input-leads', 'input-acv', 'input-rate'].forEach(id => {
        document.getElementById(id).addEventListener('input', updateROI);
    });

    // Testimonials data
    const testimonials = [
        { 
            name: "Deepak S.", 
            role: "Founder, Pearl Lemon Group", 
            text: "We were struggling to grow sales without adding staff. RepMatch provided top-tier, commission-only reps who hit the ground running. Our sales pipeline has never been stronger!" 
        },
        { 
            name: "Alex N.", 
            role: "Sales Director, Omnyra.ai", 
            text: "The results speak for themselves: RepMatch reps delivered measurable growth in weeks, not months. No salaries, no risk, just fast, reliable sales. This is how you scale smart." 
        },
        { 
            name: "David K.", 
            role: "Head of Sales Development, Lighthouse Marketing", 
            text: "The infrastructure they built was the game-changer for our pipeline. We experienced an 85% reduction in average sales hiring time compared to our previous manual processes." 
        }
    ];
    
    // Populate testimonials
    const grid = document.getElementById('testimonial-grid');
    testimonials.forEach(t => {
        grid.innerHTML += `
            <div class="p-8 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-full">
                <div>
                    <p class="text-gray-600 italic mb-6 leading-relaxed">"${t.text}"</p>
                </div>
                <div>
                    <p class="font-bold text-gray-900">${t.name}</p>
                    <p class="text-sm text-amber-600 font-semibold">${t.role}</p>
                </div>
            </div>
        `;
    });
};