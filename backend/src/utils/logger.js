const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    dim: '\x1b[2m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m',
    white: '\x1b[37m'
};

class Logger {
    constructor() {
        this.startTime = Date.now();
    }

    _formatTime() {
        return new Date().toISOString();
    }

    _getElapsedTime() {
        return `${Date.now() - this.startTime}ms`;
    }

    _colorize(color, text) {
        return `${color}${text}${colors.reset}`;
    }

    info(message, data = null) {
        const timestamp = this._formatTime();
        const elapsed = this._getElapsedTime();
        console.log(
            `${colors.cyan}[INFO]${colors.reset} ${colors.dim}${timestamp}${colors.reset} ${colors.green}${message}${colors.reset}`
        );
        if (data) {
            console.log(`${colors.dim}       Data:${colors.reset}`, JSON.stringify(data, null, 2));
        }
        console.log(`${colors.dim}       Uptime: ${elapsed}${colors.reset}\n`);
    }

    warn(message, data = null) {
        const timestamp = this._formatTime();
        const elapsed = this._getElapsedTime();
        console.log(
            `${colors.yellow}[WARN]${colors.reset} ${colors.dim}${timestamp}${colors.reset} ${colors.yellow}${message}${colors.reset}`
        );
        if (data) {
            console.log(`${colors.dim}       Data:${colors.reset}`, JSON.stringify(data, null, 2));
        }
        console.log(`${colors.dim}       Uptime: ${elapsed}${colors.reset}\n`);
    }

    error(message, error = null, data = null) {
        const timestamp = this._formatTime();
        const elapsed = this._getElapsedTime();
        console.log(
            `${colors.red}[ERROR]${colors.reset} ${colors.dim}${timestamp}${colors.reset} ${colors.red}${message}${colors.reset}`
        );
        if (error) {
            console.log(`${colors.dim}        Error:${colors.reset}`, error.message || error);
            if (error.stack) {
                console.log(`${colors.dim}        Stack:${colors.reset}`, error.stack);
            }
        }
        if (data) {
            console.log(`${colors.dim}        Data:${colors.reset}`, JSON.stringify(data, null, 2));
        }
        console.log(`${colors.dim}        Uptime: ${elapsed}${colors.reset}\n`);
    }

    success(message, data = null) {
        const timestamp = this._formatTime();
        const elapsed = this._getElapsedTime();
        console.log(
            `${colors.green}[SUCCESS]${colors.reset} ${colors.dim}${timestamp}${colors.reset} ${colors.bright}${colors.green}${message}${colors.reset}`
        );
        if (data) {
            console.log(`${colors.dim}          Data:${colors.reset}`, JSON.stringify(data, null, 2));
        }
        console.log(`${colors.dim}          Uptime: ${elapsed}${colors.reset}\n`);
    }

    api(method, endpoint, status, data = null) {
        const timestamp = this._formatTime();
        const elapsed = this._getElapsedTime();
        const statusColor = status >= 400 ? colors.red : status >= 300 ? colors.yellow : colors.green;
        console.log(
            `${colors.blue}[API]${colors.reset} ${colors.dim}${timestamp}${colors.reset} ${colors.cyan}${method}${colors.reset} ${endpoint} ${statusColor}${status}${colors.reset}`
        );
        if (data) {
            console.log(`${colors.dim}      Data:${colors.reset}`, JSON.stringify(data, null, 2));
        }
        console.log(`${colors.dim}      Uptime: ${elapsed}${colors.reset}\n`);
    }

    hedera(action, data = null) {
        const timestamp = this._formatTime();
        const elapsed = this._getElapsedTime();
        console.log(
            `${colors.magenta}[HEDERA]${colors.reset} ${colors.dim}${timestamp}${colors.reset} ${colors.magenta}${action}${colors.reset}`
        );
        if (data) {
            console.log(`${colors.dim}         Data:${colors.reset}`, JSON.stringify(data, null, 2));
        }
        console.log(`${colors.dim}         Uptime: ${elapsed}${colors.reset}\n`);
    }

    ipfs(action, data = null) {
        const timestamp = this._formatTime();
        const elapsed = this._getElapsedTime();
        console.log(
            `${colors.cyan}[IPFS]${colors.reset} ${colors.dim}${timestamp}${colors.reset} ${colors.cyan}${action}${colors.reset}`
        );
        if (data) {
            console.log(`${colors.dim}       Data:${colors.reset}`, JSON.stringify(data, null, 2));
        }
        console.log(`${colors.dim}       Uptime: ${elapsed}${colors.reset}\n`);
    }

    startup(message) {
        console.log(`\n${colors.bright}${colors.green}🚀 ${message}${colors.reset}\n`);
        console.log(`${colors.dim}Started at: ${this._formatTime()}${colors.reset}\n`);
    }
}

module.exports = new Logger();