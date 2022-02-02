"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
require("dotenv/config");
const app_1 = require("./app");
const normalizePort = (numPort) => {
    if (typeof numPort === 'string') {
        const port = parseInt(numPort, 10);
        return port !== NaN ? port : 3000;
    }
    return numPort >= 0 ? numPort : 3000;
};
const port = normalizePort(process.env.PORT ?? '3000');
const start = (port) => {
    try {
        app_1.app.listen(port, () => {
            console.log(`Api running at: http://localhost:${port}`);
        });
    }
    catch (err) {
        console.error(err);
        process.exit();
    }
};
start(port);
