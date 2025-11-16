import dotenv from "dotenv"
import os from "node:os";
dotenv.config()


const _config = {
    PORT: process.env.PORT || 5000,
    MONGO_URI: process.env.MONGO_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    NODE_ENV: process.env.NODE_ENV,

}


export const config = {
    get(key) {
        const value = _config[key]
        if (!value) {
            console.log(`${key} not found in config file`)
        }
        return value
    }

}



export const styleConsole = (message, ...data) => {
    const now = new Date().toLocaleTimeString();

    const formattedData = typeof data === 'object'
        ? JSON.stringify(data, null, 4)
        : data;

    console.log(
        `\x1b[33m--- ${message} \x1b[31m\n--- ${now} ---\x1b[0m\n` +
        `\x1b[1m\x1b[31m<---------------------------------------------------\x1b[0m\n${formattedData}\n\x1b[1m\x1b[31m--------------------------------------------------->\x1b[0m`
    );
};


export const currentIPAddress = () => {
    // Get network interfaces
    const networkInterfaces = os.networkInterfaces();

    // Filter for IPv4 addresses
    const addresses = [];
    Object.values(networkInterfaces).forEach((interfaces) => {
        interfaces.forEach((iface) => {
            if (iface.family === 'IPv4' && !iface.internal) {
                addresses.push(iface.address);
            }
        });
    });

    // Extract the last number from each IPv4 address
    // const lastNumbers = addresses.map((address) => {
    //     const parts = address.split('.');
    //     return parts[parts.length - 1];
    // });

    return addresses[0]
};

export const currentTime = new Date().toLocaleTimeString()