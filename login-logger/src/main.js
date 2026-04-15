import './style.css'
import { LoginAttempt } from './LoginAttempt.js';

const attempts = [
    new LoginAttempt("admin", new Date("2024-01-01 10:00"), true),
    new LoginAttempt("user1", new Date("2025-02-03 10:15"), false),
    new LoginAttempt("guest", new Date("2025-11-10 15:10"), false),
    new LoginAttempt("admin", new Date("2026-02-04 18:15"), true),
    new LoginAttempt("hacker", new Date("2026-04-12 08:20"), false)
];
function displayLoginAttempts() {
    const container = document.getElementById('log-container');
    container.innerHTML = ''; 

    attempts.forEach(attempt => {
        const entryDiv = document.createElement('div');
        entryDiv.className = `log-entry ${attempt.success ? 'success' : 'failed'}`;
        entryDiv.textContent = attempt.toString();
        container.appendChild(entryDiv);
    });

    container.scrollTop = container.scrollHeight;
}

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault(); 

    const userIn = document.getElementById('username').value;
    const passIn = document.getElementById('password').value;


    const isSuccess = (userIn === "admin" && passIn === "admin123");

    try {
        const newAttempt = new LoginAttempt(userIn, new Date(), isSuccess);
        
        attempts.push(newAttempt);
        displayLoginAttempts();

      
        e.target.reset();
        
    } catch (error) {
        alert("Hiba: " + error.message);
    }
});
displayLoginAttempts();

