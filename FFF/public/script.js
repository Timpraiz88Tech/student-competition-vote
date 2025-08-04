// Initialize Socket.IO connection
const socket = io();

// Global variables
let contestants = [];
let votesChart = null;
let selectedContestant = null;

// Color palette for chart bars
const chartColors = [
    '#FF69B4', '#87CEEB', '#FFB6C1', '#4682B4', '#FF1493', '#00BFFF'
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    initializeChart();
    
    // Listen for initial data from server
    socket.on('initialData', function(data) {
        contestants = data.contestants;
        renderContestants();
        updateChart();
    });
    
    // Listen for real-time vote updates
    socket.on('voteUpdate', function(data) {
        contestants = data.contestants;
        renderContestants();
        updateChart();
        
        if (data.transaction) {
            showNotification(`Vote processed for ${data.transaction.contestantName}!`, 'success');
        }
    });
    
    // Load initial data
    loadContestants();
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
    const contestantsGrid = document.getElementById('contestantsGrid');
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
    const votingForm = document.getElementById('votingForm');
    const voteCountInput = document.getElementById('voteCount');
    const amountInput = document.getElementById('amount');
    const votingModal = document.getElementById('votingModal');
    
    votingForm.addEventListener('submit', handleVoteSubmission);
    voteCountInput.addEventListener('input', updateTotalAmount);
    amountInput.addEventListener('input', updateTotalAmount);
    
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
    
    const modalContestantInfo = document.getElementById('modalContestantInfo');
    const paymentReference = document.getElementById('paymentReference');
    
    modalContestantInfo.innerHTML = `
        <img src="${selectedContestant.image}" alt="${selectedContestant.name}">
        <h3>${selectedContestant.name}</h3>
    `;
    
    paymentReference.textContent = selectedContestant.name;
    
    const votingForm = document.getElementById('votingForm');
    const voteCountInput = document.getElementById('voteCount');
    const amountInput = document.getElementById('amount');
    
    votingForm.reset();
    voteCountInput.value = '1';
    amountInput.value = '1.00';
    updateTotalAmount();
    
    const votingModal = document.getElementById('votingModal');
    votingModal.style.display = 'block';
    votingModal.classList.add('slide-up');
}

// Close voting modal
function closeModal() {
    const votingModal = document.getElementById('votingModal');
    votingModal.style.display = 'none';
    votingModal.classList.remove('slide-up');
    selectedContestant = null;
}

// Update total amount
function updateTotalAmount() {
    const voteCount = parseInt(document.getElementById('voteCount').value) || 0;
    const amountPerVote = parseFloat(document.getElementById('amount').value) || 0;
    const total = voteCount * amountPerVote;
    
    document.getElementById('totalAmount').textContent = `GHS ${total.toFixed(2)}`;
}

// Handle vote submission
async function handleVoteSubmission(event) {
    event.preventDefault();
    
    if (!selectedContestant) {
        showNotification('No contestant selected', 'error');
        return;
    }
    
    const formData = new FormData(event.target);
    const voteData = {
        contestantId: selectedContestant.id,
        voterName: formData.get('voterName'),
        voterPhone: formData.get('voterPhone'),
        voteCount: parseInt(formData.get('voteCount')),
        amount: parseFloat(formData.get('amount'))
    };
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Processing...';
    submitBtn.disabled = true;
    
    try {
        const response = await fetch('/api/vote', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(voteData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showNotification('Vote submitted successfully! Processing payment...', 'success');
            showPaymentInstructions(voteData.voteCount, voteData.amount);
            closeModal();
        } else {
            showNotification(result.error || 'Error submitting vote', 'error');
        }
    } catch (error) {
        console.error('Error submitting vote:', error);
        showNotification('Error submitting vote. Please try again.', 'error');
    } finally {
        // Restore button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Show payment instructions
function showPaymentInstructions(voteCount, amount) {
    const totalAmount = (voteCount * amount).toFixed(2);
    
    const instructions = `
        <div style="background: linear-gradient(135deg, #ff69b4, #87ceeb); padding: 20px; border-radius: 15px; color: white; margin: 20px 0;">
            <h3 style="margin-bottom: 15px;">📱 MTN Mobile Money Payment</h3>
            <p><strong>Account Number:</strong> 0555256730</p>
            <p><strong>Amount:</strong> GHS ${totalAmount}</p>
            <p><strong>Reference:</strong> ${selectedContestant.name}</p>
            <p><strong>Votes:</strong> ${voteCount}</p>
            <hr style="margin: 15px 0; border-color: rgba(255,255,255,0.3);">
            <p style="font-size: 14px;">Please complete the payment to confirm your votes. Your votes will be counted once payment is confirmed.</p>
        </div>
    `;
    
    showNotification('Payment instructions displayed! Check the notification.', 'info');
}

// Download app function
async function downloadApp() {
    try {
        const response = await fetch('/download');
        const data = await response.json();
        
        if (data.downloadUrl) {
            window.open(data.downloadUrl, '_blank');
            showNotification('Download started!', 'success');
        } else {
            showNotification('Download link will be available soon!', 'info');
        }
    } catch (error) {
        showNotification('Download link will be available soon!', 'info');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        info: '#2196F3',
        warning: '#ff9800'
    };
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.background = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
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

// Socket connection status
socket.on('connect', () => {
    console.log('Connected to server');
});

socket.on('disconnect', () => {
    console.log('Disconnected from server');
    showNotification('Connection lost. Trying to reconnect...', 'warning');
});

socket.on('connect_error', (error) => {
    console.error('Connection error:', error);
    showNotification('Connection error. Please refresh the page.', 'error');
});

console.log('🎉 FACE OF NEW LIFE STUDY CAMP 2025 Voting Application Loaded!');
console.log('📱 MTN Mobile Money: 0555256730');
console.log('👑 Ready to cast votes for your favorite contestants!'); 