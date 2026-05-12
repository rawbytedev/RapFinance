// Global state
let token = null;

const API_BASE = ""; // same origin

async function apiCall(endpoint, method, body = null, auth = true) {
    const headers = { "Content-Type": "application/json" };
    if (auth && token) headers["Authorization"] = `Bearer ${token}`;
    const res = await fetch(`${API_BASE}${endpoint}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Request failed");
    }
    return res.json();
}

// Auth UI
if (window.location.pathname === "/" || window.location.pathname === "/static/login.html") {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const showRegister = document.getElementById("show-register");
    const showLogin = document.getElementById("show-login");

    if (showRegister) {
        showRegister.onclick = (e) => {
            e.preventDefault();
            loginForm.style.display = "none";
            registerForm.style.display = "block";
        };
    }
    if (showLogin) {
        showLogin.onclick = (e) => {
            e.preventDefault();
            registerForm.style.display = "none";
            loginForm.style.display = "block";
        };
    }

    document.getElementById("login-btn")?.addEventListener("click", async () => {
        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;
        try {
            const data = await apiCall("/auth/login", "POST", { email, password }, false);
            token = data.access_token;
            localStorage.setItem("token", token);
            window.location.href = "/static/index.html";
        } catch (err) {
            document.getElementById("login-error").innerText = err.message;
        }
    });

    document.getElementById("register-btn")?.addEventListener("click", async () => {
        const email = document.getElementById("reg-email").value;
        const password = document.getElementById("reg-password").value;
        const business_name = document.getElementById("reg-business").value;
        try {
            const data = await apiCall("/auth/register", "POST", { email, password, business_name }, false);
            token = data.access_token;
            localStorage.setItem("token", token);
            window.location.href = "/static/index.html";
        } catch (err) {
            document.getElementById("reg-error").innerText = err.message;
        }
    });
}

// Dashboard page
const loadDashboard = async () => {
    token = localStorage.getItem("token");
    if (!token && window.location.pathname.includes("index.html")) {
        window.location.href = "/";
        return;
    }
    try {
        const data = await apiCall("/dashboard/", "GET");
        document.getElementById("current-balance").innerText = `$${data.current_balance.toFixed(2)}`;
        document.getElementById("projected-balance").innerText = `$${data.projected_balance_30d.toFixed(2)}`;
        document.getElementById("inflow").innerText = `$${data.total_inflow_last_30d.toFixed(2)}`;
        document.getElementById("outflow").innerText = `$${data.total_outflow_last_30d.toFixed(2)}`;
        const tbody = document.querySelector("#transactions-table tbody");
        tbody.innerHTML = "";
        for (let tx of data.recent_transactions) {
            const row = `<tr>
                <td>${new Date(tx.date).toLocaleDateString()}</td>
                <td>${tx.description}</td>
                <td style="color: ${tx.amount >= 0 ? '#16a34a' : '#dc2626'}">${tx.amount >= 0 ? '+' : ''}$${tx.amount.toFixed(2)}</td>
            </tr>`;
            tbody.insertAdjacentHTML("beforeend", row);
        }
    } catch (err) {
        console.error(err);
        if (err.message.includes("Invalid token")) {
            localStorage.removeItem("token");
            window.location.href = "/";
        }
    }
};

const runScenario = async () => {
    const type = document.getElementById("scenario-type").value;
    let value = parseFloat(document.getElementById("scenario-value").value);
    const month = parseInt(document.getElementById("scenario-month").value);
    if (isNaN(value)) return alert("Enter a valid number");
    const name = "Test - " + type;
    try {
        const result = await apiCall("/scenario/simulate", "POST", {
            name, adjustment_type: type, value, start_month_offset: month - 1
        });
        const resultDiv = document.getElementById("scenario-result");
        resultDiv.style.display = "block";
        resultDiv.innerHTML = `<strong>Impact:</strong> ${result.impact_description}<br>
        <strong>Cash balance after 1 month:</strong> $${result.adjusted_balance_3m[0]}<br>
        <strong>After 2 months:</strong> $${result.adjusted_balance_3m[1]}<br>
        <strong>After 3 months:</strong> $${result.adjusted_balance_3m[2]}`;
    } catch (err) {
        alert("Error: " + err.message);
    }
};

document.getElementById("logout-btn")?.addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "/";
});
document.getElementById("run-scenario")?.addEventListener("click", runScenario);

if (window.location.pathname.includes("index.html")) {
    loadDashboard();
}
