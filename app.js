// API Base URL
const API_URL = window.location.origin + '/api';

// State management
let currentUser = null;
let token = localStorage.getItem('token');
let requests = [];
let orders = [];
let currentView = 'requests';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    if (token) {
        checkAuth();
    } else {
        showAuth();
    }
});

// Authentication
async function checkAuth() {
    try {
        const response = await fetch(`${API_URL}/auth/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
            const data = await response.json();
            currentUser = data.data;
            showMainApp();
        } else {
            logout();
        }
    } catch (error) {
        console.error('Auth check failed:', error);
        logout();
    }
}

function showAuth() {
    document.getElementById('authSection').innerHTML = `
        <div class="card">
            <div class="card-header">Welcome to MedTrack</div>
            <div id="authAlert"></div>
            <div class="tabs" style="border-bottom: 2px solid var(--border); margin-bottom: 2rem;">
                <button class="tab active" onclick="switchAuthTab('login')">Login</button>
                <button class="tab" onclick="switchAuthTab('register')">Register</button>
            </div>
            
            <form id="loginForm">
                <div class="form-group">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" id="loginEmail" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input type="password" class="form-control" id="loginPassword" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Login</button>
            </form>

            <form id="registerForm" class="hidden">
                <div class="form-group">
                    <label class="form-label">First Name</label>
                    <input type="text" class="form-control" id="regFirstName" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Last Name</label>
                    <input type="text" class="form-control" id="regLastName" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" id="regEmail" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input type="password" class="form-control" id="regPassword" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Role</label>
                    <select class="form-control" id="regRole">
                        <option value="patient">Patient</option>
                        <option value="pharmacist">Pharmacist</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Phone Number</label>
                    <input type="tel" class="form-control" id="regPhone">
                </div>
                <div class="form-group">
                    <label class="form-label">Address</label>
                    <textarea class="form-control" id="regAddress" rows="2"></textarea>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Register</button>
            </form>
        </div>
    `;

    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabs = document.querySelectorAll('.tab');

    tabs.forEach(t => t.classList.remove('active'));

    if (tab === 'login') {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        tabs[0].classList.add('active');
    } else {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        tabs[1].classList.add('active');
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            token = data.data.token;
            currentUser = data.data.user;
            localStorage.setItem('token', token);
            showMainApp();
        } else {
            showAuthAlert(data.message || 'Login failed', 'error');
        }
    } catch (error) {
        showAuthAlert('Network error. Please try again.', 'error');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const userData = {
        firstName: document.getElementById('regFirstName').value,
        lastName: document.getElementById('regLastName').value,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value,
        role: document.getElementById('regRole').value,
        phoneNumber: document.getElementById('regPhone').value,
        address: document.getElementById('regAddress').value
    };

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (response.ok) {
            token = data.data.token;
            currentUser = data.data.user;
            localStorage.setItem('token', token);
            showMainApp();
        } else {
            showAuthAlert(data.message || 'Registration failed', 'error');
        }
    } catch (error) {
        showAuthAlert('Network error. Please try again.', 'error');
    }
}

function showAuthAlert(message, type) {
    const alertDiv = document.getElementById('authAlert');
    alertDiv.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    setTimeout(() => alertDiv.innerHTML = '', 5000);
}

function logout() {
    localStorage.removeItem('token');
    token = null;
    currentUser = null;
    document.getElementById('mainSection').classList.add('hidden');
    document.getElementById('authSection').classList.remove('hidden');
    showAuth();
}

// Main App
function showMainApp() {
    document.getElementById('authSection').classList.add('hidden');
    document.getElementById('mainSection').classList.remove('hidden');

    // Update user info
    document.getElementById('userInfo').innerHTML = `
        <div class="user-badge">${currentUser.firstName} ${currentUser.lastName} (${currentUser.role})</div>
        <button class="btn btn-secondary btn-sm" onclick="logout()">Logout</button>
    `;

    loadDashboard();
}

async function loadDashboard() {
    const mainSection = document.getElementById('mainSection');
    
    mainSection.innerHTML = `
        <div id="dashboardStats"></div>
        <div class="tabs">
            <button class="tab ${currentView === 'requests' ? 'active' : ''}" onclick="switchView('requests')">
                Medicine Requests
            </button>
            <button class="tab ${currentView === 'orders' ? 'active' : ''}" onclick="switchView('orders')">
                Orders
            </button>
        </div>
        <div id="viewContent"></div>
    `;

    await loadStats();
    
    if (currentView === 'requests') {
        await loadRequests();
    } else {
        await loadOrders();
    }
}

async function loadStats() {
    try {
        const [reqResponse, orderResponse] = await Promise.all([
            fetch(`${API_URL}/requests`, {
                headers: { 'Authorization': `Bearer ${token}` }
            }),
            fetch(`${API_URL}/orders`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
        ]);

        if (reqResponse.ok && orderResponse.ok) {
            const reqData = await reqResponse.json();
            const orderData = await orderResponse.json();

            requests = reqData.data;
            orders = orderData.data;

            const pending = requests.filter(r => r.status === 'pending').length;
            const approved = requests.filter(r => r.status === 'approved').length;
            const completed = requests.filter(r => r.status === 'completed').length;
            const activeOrders = orders.filter(o => ['pending', 'preparing', 'ready'].includes(o.status)).length;

            document.getElementById('dashboardStats').innerHTML = `
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-value">${pending}</div>
                        <div class="stat-label">Pending Requests</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${approved}</div>
                        <div class="stat-label">Approved Requests</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${completed}</div>
                        <div class="stat-label">Completed</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${activeOrders}</div>
                        <div class="stat-label">Active Orders</div>
                    </div>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

function switchView(view) {
    currentView = view;
    loadDashboard();
}

async function loadRequests() {
    const viewContent = document.getElementById('viewContent');
    viewContent.innerHTML = '<div class="loading"><div class="spinner"></div>Loading requests...</div>';

    try {
        const response = await fetch(`${API_URL}/requests`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
            const data = await response.json();
            requests = data.data;
            renderRequests();
        } else {
            viewContent.innerHTML = '<div class="alert alert-error">Failed to load requests</div>';
        }
    } catch (error) {
        viewContent.innerHTML = '<div class="alert alert-error">Network error</div>';
    }
}

function renderRequests() {
    const viewContent = document.getElementById('viewContent');
    
    let html = '';
    
    if (currentUser.role === 'patient') {
        html += `
            <div style="margin-bottom: 2rem;">
                <button class="btn btn-primary" onclick="openModal('requestModal')">
                    + New Medicine Request
                </button>
            </div>
        `;
    }

    if (requests.length === 0) {
        html += `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <h3>No requests found</h3>
                <p>Start by creating a new medicine request</p>
            </div>
        `;
    } else {
        html += '<div class="grid">';
        requests.forEach(request => {
            html += renderRequestCard(request);
        });
        html += '</div>';
    }

    viewContent.innerHTML = html;
}

function renderRequestCard(request) {
    const canUpdateStatus = ['admin', 'pharmacist'].includes(currentUser.role);
    const canDelete = currentUser.role === 'patient' && request.status === 'pending';

    return `
        <div class="request-card">
            <div class="request-header">
                <div class="request-number">${request.requestNumber}</div>
                <span class="badge badge-${request.status}">${request.status.replace('_', ' ')}</span>
            </div>
            <div class="request-details">
                <div class="detail-row">
                    <span class="detail-label">Medicine</span>
                    <span class="detail-value">${request.medicineName}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Dosage</span>
                    <span class="detail-value">${request.dosage}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Quantity</span>
                    <span class="detail-value">${request.quantity}</span>
                </div>
                ${request.doctorName ? `
                <div class="detail-row">
                    <span class="detail-label">Doctor</span>
                    <span class="detail-value">${request.doctorName}</span>
                </div>
                ` : ''}
                <div class="detail-row">
                    <span class="detail-label">Priority</span>
                    <span class="detail-value"><span class="badge badge-${request.priority}">${request.priority}</span></span>
                </div>
                ${currentUser.role !== 'patient' ? `
                <div class="detail-row">
                    <span class="detail-label">Patient</span>
                    <span class="detail-value">${request.patient ? request.patient.firstName + ' ' + request.patient.lastName : 'N/A'}</span>
                </div>
                ` : ''}
                ${request.notes ? `
                <div class="detail-row">
                    <span class="detail-label">Notes</span>
                    <span class="detail-value">${request.notes}</span>
                </div>
                ` : ''}
            </div>
            <div class="actions">
                ${canUpdateStatus ? `
                    <select class="form-control" style="flex: 1;" onchange="updateRequestStatus(${request.id}, this.value)">
                        <option value="">Update Status...</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="approved">Approved</option>
                        <option value="processing">Processing</option>
                        <option value="ready_for_pickup">Ready for Pickup</option>
                        <option value="completed">Completed</option>
                        <option value="rejected">Rejected</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                ` : ''}
                ${canUpdateStatus && request.status === 'approved' && !request.order ? `
                    <button class="btn btn-primary btn-sm" onclick="openOrderModal(${request.id})">
                        Create Order
                    </button>
                ` : ''}
                ${canDelete ? `
                    <button class="btn btn-danger btn-sm" onclick="deleteRequest(${request.id})">
                        Delete
                    </button>
                ` : ''}
            </div>
        </div>
    `;
}

async function loadOrders() {
    const viewContent = document.getElementById('viewContent');
    viewContent.innerHTML = '<div class="loading"><div class="spinner"></div>Loading orders...</div>';

    try {
        const response = await fetch(`${API_URL}/orders`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
            const data = await response.json();
            orders = data.data;
            renderOrders();
        } else {
            viewContent.innerHTML = '<div class="alert alert-error">Failed to load orders</div>';
        }
    } catch (error) {
        viewContent.innerHTML = '<div class="alert alert-error">Network error</div>';
    }
}

function renderOrders() {
    const viewContent = document.getElementById('viewContent');
    
    if (orders.length === 0) {
        viewContent.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📦</div>
                <h3>No orders found</h3>
                <p>Orders will appear here once created from approved requests</p>
            </div>
        `;
        return;
    }

    let html = '<div class="grid">';
    orders.forEach(order => {
        html += renderOrderCard(order);
    });
    html += '</div>';

    viewContent.innerHTML = html;
}

function renderOrderCard(order) {
    const canUpdateStatus = ['admin', 'pharmacist'].includes(currentUser.role);

    return `
        <div class="request-card">
            <div class="request-header">
                <div class="request-number">${order.orderNumber}</div>
                <span class="badge badge-${order.status}">${order.status.replace('_', ' ')}</span>
            </div>
            <div class="request-details">
                ${order.request ? `
                <div class="detail-row">
                    <span class="detail-label">Medicine</span>
                    <span class="detail-value">${order.request.medicineName}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Quantity</span>
                    <span class="detail-value">${order.request.quantity}</span>
                </div>
                ` : ''}
                <div class="detail-row">
                    <span class="detail-label">Total Amount</span>
                    <span class="detail-value">$${parseFloat(order.totalAmount).toFixed(2)}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Payment</span>
                    <span class="detail-value"><span class="badge badge-${order.paymentStatus}">${order.paymentStatus}</span></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Delivery</span>
                    <span class="detail-value">${order.deliveryMethod.replace('_', ' ')}</span>
                </div>
                ${currentUser.role !== 'patient' && order.patient ? `
                <div class="detail-row">
                    <span class="detail-label">Patient</span>
                    <span class="detail-value">${order.patient.firstName} ${order.patient.lastName}</span>
                </div>
                ` : ''}
                ${order.notes ? `
                <div class="detail-row">
                    <span class="detail-label">Notes</span>
                    <span class="detail-value">${order.notes}</span>
                </div>
                ` : ''}
            </div>
            ${canUpdateStatus ? `
            <div class="actions">
                <select class="form-control" style="flex: 1;" onchange="updateOrderStatus(${order.id}, this.value)">
                    <option value="">Update Status...</option>
                    <option value="preparing">Preparing</option>
                    <option value="ready">Ready</option>
                    <option value="out_for_delivery">Out for Delivery</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                </select>
                <select class="form-control" style="flex: 1;" onchange="updatePaymentStatus(${order.id}, this.value)">
                    <option value="">Update Payment...</option>
                    <option value="paid">Mark as Paid</option>
                    <option value="refunded">Refunded</option>
                </select>
            </div>
            ` : ''}
        </div>
    `;
}

// Modals
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function openOrderModal(requestId) {
    document.getElementById('orderRequestId').value = requestId;
    openModal('orderModal');
}

// Request form
document.getElementById('requestForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const requestData = {
        medicineName: document.getElementById('medicineName').value,
        dosage: document.getElementById('dosage').value,
        quantity: parseInt(document.getElementById('quantity').value),
        doctorName: document.getElementById('doctorName').value,
        priority: document.getElementById('priority').value,
        notes: document.getElementById('notes').value
    };

    try {
        const response = await fetch(`${API_URL}/requests`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(requestData)
        });

        if (response.ok) {
            closeModal('requestModal');
            document.getElementById('requestForm').reset();
            loadDashboard();
        } else {
            alert('Failed to create request');
        }
    } catch (error) {
        alert('Network error');
    }
});

// Order form
document.getElementById('orderForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const orderData = {
        requestId: parseInt(document.getElementById('orderRequestId').value),
        totalAmount: parseFloat(document.getElementById('totalAmount').value),
        deliveryMethod: document.getElementById('deliveryMethod').value,
        deliveryAddress: document.getElementById('deliveryAddress').value,
        notes: document.getElementById('orderNotes').value
    };

    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(orderData)
        });

        if (response.ok) {
            closeModal('orderModal');
            document.getElementById('orderForm').reset();
            loadDashboard();
        } else {
            alert('Failed to create order');
        }
    } catch (error) {
        alert('Network error');
    }
});

// Toggle delivery address field
document.getElementById('deliveryMethod')?.addEventListener('change', (e) => {
    const addressGroup = document.getElementById('deliveryAddressGroup');
    if (e.target.value === 'home_delivery') {
        addressGroup.style.display = 'block';
    } else {
        addressGroup.style.display = 'none';
    }
});

// Update functions
async function updateRequestStatus(requestId, status) {
    if (!status) return;

    try {
        const response = await fetch(`${API_URL}/requests/${requestId}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status })
        });

        if (response.ok) {
            loadDashboard();
        } else {
            alert('Failed to update status');
        }
    } catch (error) {
        alert('Network error');
    }
}

async function updateOrderStatus(orderId, status) {
    if (!status) return;

    try {
        const response = await fetch(`${API_URL}/orders/${orderId}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status })
        });

        if (response.ok) {
            loadDashboard();
        } else {
            alert('Failed to update status');
        }
    } catch (error) {
        alert('Network error');
    }
}

async function updatePaymentStatus(orderId, paymentStatus) {
    if (!paymentStatus) return;

    try {
        const response = await fetch(`${API_URL}/orders/${orderId}/payment`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ paymentStatus })
        });

        if (response.ok) {
            loadDashboard();
        } else {
            alert('Failed to update payment status');
        }
    } catch (error) {
        alert('Network error');
    }
}

async function deleteRequest(requestId) {
    if (!confirm('Are you sure you want to delete this request?')) return;

    try {
        const response = await fetch(`${API_URL}/requests/${requestId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            loadDashboard();
        } else {
            alert('Failed to delete request');
        }
    } catch (error) {
        alert('Network error');
    }
}

// Close modal when clicking outside
window.onclick = (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
};
