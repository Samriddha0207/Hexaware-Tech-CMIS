/**
 * HEXAWARE - CMIS Production Script
 */

const API_BASE_URL = "http://localhost:8080/api";
let JWT_TOKEN = localStorage.getItem("auth_token") || "";

// --- UI NAVIGATION LOGIC ---

/** Switches between Login and Register forms */
function toggleAuth(isReg) {
    const loginSec = document.getElementById('login-section');
    const regSec = document.getElementById('register-section');
    
    if (isReg) {
        loginSec.classList.add('hidden');
        regSec.classList.remove('hidden');
    } else {
        regSec.classList.add('hidden');
        loginSec.classList.remove('hidden');
    }
}

/** Switches between Dashboard Sidebar Tabs */
function switchTab(tabId) {
    // Hide all tab content
    document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
    // Remove active style from all buttons
    document.querySelectorAll('.vertical-tabs button').forEach(b => b.classList.remove('active'));
    
    // Show current selection
    document.getElementById(`${tabId}-tab`).classList.remove('hidden');
    document.getElementById(`btn-${tabId}`).classList.add('active');

    // Fetch dynamic data from database
    if (tabId === 'courses') loadCourses();
    if (tabId === 'fees') loadFees();
}

// --- DATABASE & API LOGIC ---

/** Registration with Existing User Check */
async function handleRegister() {
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-pass').value;
    const confirm = document.getElementById('reg-confirm').value;

    if (password !== confirm) return showToast("Passwords do not match", "error");

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.status === 409) {
            // Mandatory error message requirement
            showToast("User is already registered. Please login to the application.", "error");
        } else if (response.ok) {
            showToast("Registration successful!", "success");
            toggleAuth(false);
        }
    } catch (e) {
        showToast("Server Connection Failed.", "error");
    }
}

/** Login and JWT storage */
async function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
            const data = await response.json();
            JWT_TOKEN = data.token;
            localStorage.setItem("auth_token", JWT_TOKEN);
            
            document.getElementById('auth-container').classList.add('hidden');
            document.getElementById('main-dashboard').classList.remove('hidden');
            switchTab('marks');
        } else {
            showToast("Invalid credentials.", "error");
        }
    } catch (e) {
        showToast("Backend Server Offline.", "error");
    }
}

/** Search Marks from DB */
async function searchMarks() {
    const id = document.getElementById('student-search').value;
    const display = document.getElementById('marks-data');
    if (!id) return showToast("Enter Student ID", "error");

    try {
        const response = await fetch(`${API_BASE_URL}/students/${id}/marks`, {
            headers: { 'Authorization': `Bearer ${JWT_TOKEN}` }
        });
        const student = await response.json();

        display.innerHTML = `
            <div class="result-card">
                <h4>${student.name}</h4>
                <p>Internal Marks: ${student.internalMarks}</p>
                <p>Exam Marks: ${student.examMarks}</p>
            </div>`;
    } catch (e) {
        showToast("Student not found in database.", "error");
    }
}

/** Fetch Courses from DB */
async function loadCourses() {
    const list = document.getElementById('course-list');
    try {
        const response = await fetch(`${API_BASE_URL}/courses`);
        const data = await response.json();
        list.innerHTML = `<ul class="data-list">` + 
            data.map(c => `<li><b>${c.courseName}:</b> ${c.particulars}</li>`).join('') + 
            `</ul>`;
    } catch (e) {
        list.innerHTML = "<p>Error loading courses.</p>";
    }
}

/** Fetch Fees from DB */
async function loadFees() {
    const info = document.getElementById('fee-info');
    try {
        const response = await fetch(`${API_BASE_URL}/finance/status`, {
            headers: { 'Authorization': `Bearer ${JWT_TOKEN}` }
        });
        const data = await response.json();
        const balance = data.totalFee - data.feePaid;

        info.innerHTML = `
            <div class="result-card">
                <p>Total Fee: $${data.totalFee}</p>
                <p>Paid: $${data.feePaid}</p>
                <p style="color:red"><b>Balance: $${balance}</b></p>
            </div>`;
    } catch (e) {
        info.innerHTML = "<p>Error loading fee data.</p>";
    }
}

// --- UTILITIES ---

function logout() {
    localStorage.removeItem("auth_token");
    location.reload();
}

function showToast(msg, type) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 4000);
}