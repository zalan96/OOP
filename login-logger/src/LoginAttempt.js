export class LoginAttempt {
    constructor(username, time, success) {
        // Validáció: üres felhasználónév
        if (!username || username.trim() === "") {
            throw new Error("A felhasználónév nem lehet üres!");
        }
        
        // Validáció: jövőbeli időpont
        if (time > new Date()) {
            throw new Error("Az idő nem lehet a jövőben!");
        }

        this.username = username;
        this.time = time;
        this.success = success;
    }

    toString() {
        const status = this.success ? "SUCCESS" : "FAILED";
        return `[${this.time.toLocaleString()}] USER: ${this.username.padEnd(10)} | STATUS: ${status}`;
    }
}