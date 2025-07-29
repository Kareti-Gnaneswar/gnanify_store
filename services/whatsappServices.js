// const fetch = require('node-fetch');

async function sentOtpViaWhatsapp(number, otp) {
    console.log("Sending WhatsApp OTP:", number, otp)
    if (!number || !otp) {
        throw new Error("Number and OTP are required to send WhatsApp OTP");
    }
    // const otpNum = number.slice(1 , number.length);
    // console.log(otpNum)
    try {
        const url = `https://wsend.cilwo.com/api/send-message?session_id=882ee9f5dd57c427&template_id=688228cf8ee8959aec1b434e&to=91${number}&otp=${otp}`;

        const response = await fetch(url);
        const data = await response.text(); // or .json() if it's JSON

        if (response.ok) {
            console.log("OTP sent via WhatsApp");
        } else {
            console.error("Failed to send WhatsApp OTP:");
            console.error("Status:", response.status);
            console.error("Body:", data);
            throw new Error("Failed to send WhatsApp OTP");
        }
    } catch (error) {
        console.error("WhatsApp OTP Error:", error.message);
        throw new Error("Error sending WhatsApp OTP");
    }
}

module.exports = sentOtpViaWhatsapp;
