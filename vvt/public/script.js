// Initialize Socket.IO connection
const socket = io();

// Global variables
let contestants = [];
let votesChart = null;
let selectedContestant = null;

// DOM elements
const contestantsGrid = document.getElementById('contestantsGrid');
const votingModal = document.getElementById('votingModal');
const modalContestantInfo = document.getElementById('modalContestantInfo');
const votingForm = document.getElementById('votingForm');
const paymentReference = document.getElementById('paymentReference');
const totalAmount = document.getElementById('totalAmount');
const voteCountInput = document.getElementById('voteCount');
const amountInput = document.getElementById('amount');

// Color palette for chart bars
const chartColors = [
    '#FF69B4', // Pink
    '#87CEEB', // Sky Blue
    '#FFB6C1', // Light Pink
    '#4682B4', // Steel Blue
    '#FF1493', // Deep Pink
    '#00BFFF', // Deep Sky Blue
    '#FFC0CB', // Pink
    '#1E90FF', // Dodger Blue
    '#FF69B4', // Hot Pink
    '#87CEFA'  // Light Sky Blue
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadContestants();
    initializeChart();
    setupEventListeners();
    
    // Add fade-in animation to cards
    setTimeout(() => {
        document.querySelectorAll('.contestant-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('fade-in');
        });
    }, 100);
});

// Load contestants from server
async function loadContestants() {
    try {
        const response = await fetch('/api/contestants');
        contestants = await response.json();
        renderContestants();
        updateChart();
    } catch (error) {
        console.error('Error loading contestants:', error);
        showNotification('Error loading contestants', 'error');
    }
}

// Render contestants in the grid
function renderContestants() {
    contestantsGrid.innerHTML = '';
    
    contestants.forEach(contestant => {
        const card = document.createElement('div');
        card.className = 'contestant-card';
        card.innerHTML = `
            <img src="${contestant.image}" alt="${contestant.name}" class="contestant-image">
            <h3 class="contestant-name">${contestant.name}</h3>
            <p class="contestant-description">${contestant.description}</p>
            <div class="vote-count">${contestant.votes} votes</div>
            <button class="vote-btn" onclick="openVotingModal(${contestant.id})">
                <i class="fas fa-vote-yea"></i>
                Vote Now
            </button>
        `;
        contestantsGrid.appendChild(card);
    });
}

// Initialize Chart.js
function initializeChart() {
    const ctx = document.getElementById('votesChart').getContext('2d');
    
    votesChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Votes',
                data: [],
                backgroundColor: chartColors,
                borderColor: chartColors.map(color => color + '80'),
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Live Voting Results',
                    font: {
                        size: 18,
                        weight: 'bold'
                    },
                    color: '#333'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        color: '#666',
                        font: {
                            weight: '600'
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#666',
                        font: {
                            weight: '600'
                        }
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Update chart with current data
function updateChart() {
    if (!votesChart) return;
    
    // Sort contestants by votes (highest to lowest)
    const sortedContestants = [...contestants].sort((a, b) => b.votes - a.votes);
    
    votesChart.data.labels = sortedContestants.map(c => c.name);
    votesChart.data.datasets[0].data = sortedContestants.map(c => c.votes);
    votesChart.data.datasets[0].backgroundColor = sortedContestants.map((_, index) => 
        chartColors[index % chartColors.length]
    );
    votesChart.data.datasets[0].borderColor = sortedContestants.map((_, index) => 
        chartColors[index % chartColors.length] + '80'
    );
    
    votesChart.update('active');
}

// Setup event listeners
function setupEventListeners() {
    // Socket.IO event listeners
    socket.on('initialData', (data) => {
        contestants = data.contestants;
        renderContestants();
        updateChart();
    });
    
    socket.on('voteUpdate', (data) => {
        contestants = data.contestants;
        renderContestants();
        updateChart();
        
        if (data.transaction) {
            showNotification(`Vote cast successfully for ${data.transaction.contestantName}!`, 'success');
        }
    });
    
    // Form event listeners
    votingForm.addEventListener('submit', handleVoteSubmission);
    
    // Input event listeners for real-time calculation
    voteCountInput.addEventListener('input', updateTotalAmount);
    amountInput.addEventListener('input', updateTotalAmount);
    
    // Modal close event
    window.addEventListener('click', (event) => {
        if (event.target === votingModal) {
            closeModal();
        }
    });
}

// Open voting modal
function openVotingModal(contestantId) {
    selectedContestant = contestants.find(c => c.id === contestantId);
    if (!selectedContestant) return;
    
    // Update modal content
    modalContestantInfo.innerHTML = `
        <img src="${selectedContestant.image}" alt="${selectedContestant.name}">
        <h3>${selectedContestant.name}</h3>
    `;
    
    // Set payment reference
    paymentReference.textContent = selectedContestant.name;
    
    // Reset form
    votingForm.reset();
    voteCountInput.value = '1';
    amountInput.value = '1.00';
    updateTotalAmount();
    
    // Show modal
    votingModal.style.display = 'block';
    votingModal.classList.add('slide-up');
}

// Close voting modal
function closeModal() {
    votingModal.style.display = 'none';
    votingModal.classList.remove('slide-up');
    selectedContestant = null;
}

// Update total amount based on vote count and amount per vote
function updateTotalAmount() {
    const voteCount = parseInt(voteCountInput.value) || 0;
    const amountPerVote = parseFloat(amountInput.value) || 0;
    const total = voteCount * amountPerVote;
    
    totalAmount.textContent = `GHS ${total.toFixed(2)}`;
}

// Handle vote submission
async function handleVoteSubmission(event) {
    event.preventDefault();
    
    if (!selectedContestant) {
        showNotification('No contestant selected', 'error');
        return;
    }
    
    const formData = new FormData(votingForm);
    const voteData = {
        contestantId: selectedContestant.id,
        voterName: formData.get('voterName'),
        voterPhone: formData.get('voterPhone'),
        voteCount: parseInt(formData.get('voteCount')),
        amount: parseFloat(formData.get('amount'))
    };
    
    // Validate form data
    if (!voteData.voterName || !voteData.voterPhone || voteData.voteCount < 1 || voteData.amount < 1) {
        showNotification('Please fill all fields correctly', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = votingForm.querySelector('.vote-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Processing...';
    submitBtn.disabled = true;
    
    try {
        const response = await fetch('/api/vote', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(voteData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showNotification(result.message, 'success');
            closeModal();
            
            // Show payment instructions
            showPaymentInstructions(voteData);
        } else {
            showNotification(result.error || 'Vote submission failed', 'error');
        }
    } catch (error) {
        console.error('Error submitting vote:', error);
        showNotification('Network error. Please try again.', 'error');
    } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Show payment instructions
function showPaymentInstructions(voteData) {
    const totalAmount = (voteData.voteCount * voteData.amount).toFixed(2);
    
    const instructions = `
        <div style="background: linear-gradient(135deg, #ff69b4, #87ceeb); padding: 20px; border-radius: 15px; color: white; margin: 20px 0;">
            <h3 style="margin-bottom: 15px;">📱 MTN Mobile Money Payment</h3>
            <p><strong>Account Number:</strong> 0555256730</p>
            <p><strong>Amount:</strong> GHS ${totalAmount}</p>
            <p><strong>Reference:</strong> ${selectedContestant.name}</p>
            <p><strong>Votes:</strong> ${voteData.voteCount}</p>
            <hr style="margin: 15px 0; border-color: rgba(255,255,255,0.3);">
            <p style="font-size: 14px;">Please complete the payment to confirm your votes. Your votes will be counted once payment is confirmed.</p>
        </div>
    `;
    
    // Create a temporary notification with payment instructions
    const notification = document.createElement('div');
    notification.className = 'payment-notification';
    notification.innerHTML = instructions;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        max-width: 400px;
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 10 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 10000);
}

// Download app function
function downloadApp() {
    fetch('/download')
        .then(response => response.json())
        .then(data => {
            // Simulate app download
            showNotification('Starting download...', 'success');
            
            // Create a temporary link for download
            const link = document.createElement('a');
            link.href = data.downloadUrl;
            link.download = 'face-of-new-life-voting-app.apk';
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        })
        .catch(error => {
            console.error('Download error:', error);
            showNotification('Download link will be available soon!', 'info');
        });
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        info: '#2196F3',
        warning: '#ff9800'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Auto-refresh chart every 30 seconds
setInterval(() => {
    if (votesChart) {
        updateChart();
    }
}, 30000);

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect to header
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.header');
    if (header) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

console.log('🎉 FACE OF NEW LIFE STUDY CAMP 2025 Voting Application Loaded!');
console.log('📱 MTN Mobile Money: 0555256730');
console.log('👑 Ready to cast votes for your favorite contestants!'); 