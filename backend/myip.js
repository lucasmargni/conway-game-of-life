import os from 'os';

function getLocalIP() {
    const interfaces = os.networkInterfaces();

    for (const name of Object.keys(interfaces)) {
        for (const net of interfaces[name] || []) {
            // IPv4, no interna (no 127.0.0.1)
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }

    return '127.0.0.1';
}

const ip = getLocalIP();

const API_URL = `http://${ip}:3017`;

export default API_URL;