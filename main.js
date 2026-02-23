/**
 * AI Expense Tracker - Logic
 */

// --- State Management ---
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// GAS Endpoint (Placeholder - will be replaced after GAS setup)
const GAS_WEB_APP_URL = ""; 

// --- Core Functions ---

/**
 * Save data to localStorage and optionally sync with GAS
 */
function saveState() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
    renderAll();
    
    // Sync to GAS if URL is provided
    if (GAS_WEB_APP_URL) {
        syncToCloud();
    }
}

/**
 * Add a new expense
 */
function addExpense(date, category, amount, memo) {
    const newExpense = {
        id: Date.now(),
        date: date,
        category: category,
        amount: parseInt(amount),
        memo: memo || ""
    };
    
    expenses.unshift(newExpense); // Add to beginning
    saveState();
}

/**
 * Delete an expense
 */
function deleteExpense(id) {
    if (confirm("この記録を削除してもよろしいですか？")) {
        expenses = expenses.filter(item => item.id !== id);
        saveState();
    }
}

// --- UI Rendering ---

/**
 * Format currency to JPY
 */
function formatJPY(amount) {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(amount);
}

/**
 * Render the transaction list
 */
function renderList() {
    const container = document.getElementById('expense-items-container');
    container.innerHTML = '';

    if (expenses.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 2rem;">記録がありません</p>';
        return;
    }

    expenses.forEach(item => {
        const div = document.createElement('div');
        div.className = 'list-item';
        div.innerHTML = `
            <div class="item-date">${item.date}</div>
            <div><span class="item-category">${item.category}</span></div>
            <div class="item-memo">${item.memo}</div>
            <div class="item-amount">${formatJPY(item.amount)}</div>
            <div>
                <button class="btn-delete" onclick="deleteExpense(${item.id})">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
        container.appendChild(div);
    });
    
    // Refresh Lucide icons for new elements
    if (window.lucide) lucide.createIcons();
}

/**
 * Render totals and category breakdown
 */
function renderSummary() {
    const grandTotalEl = document.getElementById('grand-total');
    const summaryListEl = document.getElementById('category-summary-list');
    
    let total = 0;
    const categoryTotals = {};

    expenses.forEach(item => {
        total += item.amount;
        categoryTotals[item.category] = (categoryTotals[item.category] || 0) + item.amount;
    });

    grandTotalEl.textContent = formatJPY(total);

    // Render category items
    if (Object.keys(categoryTotals).length === 0) {
        summaryListEl.innerHTML = '<p style="text-align: center; color: var(--text-muted);">データがありません</p>';
    } else {
        summaryListEl.innerHTML = Object.entries(categoryTotals)
            .sort((a, b) => b[1] - a[1]) // Sort by amount descending
            .map(([cat, val]) => `
                <div class="category-item">
                    <span class="cat-label">${cat}</span>
                    <span class="cat-val">${formatJPY(val)}</span>
                </div>
            `).join('');
    }
}

function renderAll() {
    renderList();
    renderSummary();
}

// --- Cloud Sync Placeholder ---
async function syncToCloud() {
    const dot = document.getElementById('sync-dot');
    const text = document.getElementById('sync-text');
    
    dot.className = 'dot syncing';
    text.textContent = '同期中...';

    try {
        // Send all data to GAS
        const response = await fetch(GAS_WEB_APP_URL, {
            method: 'POST',
            body: JSON.stringify(expenses),
            mode: 'no-cors' // Common for GAS
        });
        
        dot.className = 'dot online';
        text.textContent = 'クラウド同期完了';
    } catch (err) {
        console.error("Sync failed:", err);
        dot.className = 'dot';
        text.textContent = '同期エラー (ローカル保存)';
    }
}

// --- Initialization ---

document.addEventListener('DOMContentLoaded', () => {
    // Set default date to today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;

    // Form submission
    const form = document.getElementById('expense-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const date = document.getElementById('date').value;
        const category = document.getElementById('category').value;
        const amount = document.getElementById('amount').value;
        const memo = document.getElementById('memo').value;

        addExpense(date, category, amount, memo);
        
        // Reset form (except date)
        form.reset();
        document.getElementById('date').value = today;
    });

    // Initial render
    renderAll();
    
    // Update sync status indicator
    const dot = document.getElementById('sync-dot');
    const text = document.getElementById('sync-text');
    if (GAS_WEB_APP_URL) {
        dot.className = 'dot online';
        text.textContent = 'クラウド同期有効';
    } else {
        dot.className = 'dot';
        text.textContent = 'ローカル保存のみ';
    }
});
