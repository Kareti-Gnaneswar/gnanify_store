const Users = require("../models/user.models");
const jwt = require("jsonwebtoken");
const sentOtpViaWhatsapp = require("../services/whatsappServices");

async function loginWithOtpViaWhatsapp(req, res) {
    try {
        const { mobileNo } = req.body;
        if (!mobileNo) {
            return res.status(400).json({ msg: "Mobile number is required", status: false });
        }

        let findUser = await Users.findOne({ mobileNo });
        if (!findUser) {
            findUser = new Users({ mobileNo });
            await findUser.save();
            console.log("User created successfully");
        }

        const otp = Math.floor(100000 + Math.random() * 900000);
        console.log("Generated OTP:", otp);


        await sentOtpViaWhatsapp(`+91${mobileNo}`, otp); // include +91
        req.session.whatsappOtp = otp;

        return res.status(200).json({ msg: "OTP sent via WhatsApp successfully", status: true });
    } catch (error) {
        console.error("Error in loginWithOtpViaWhatsapp:", error.message);
        return res.status(500).json({ msg: "Internal server error", status: false });
    }

}

async function verifyWhatsappOtp(req, res) {
    try {
        const { mobileNo, otp } = req.body;
        console.log("Verifying WhatsApp OTP", req.session.whatsappOtp, otp);

        if (Number(req.session.whatsappOtp) === Number(otp)) {
            const findUser = await Users.findOne({ mobileNo });
            if (!findUser) {
                return res.status(404).json({ msg: "User not found", status: false });
            }

            req.session.whatsappOtp = null;
            req.session.userId = findUser._id;
            req.session.mobileNo = findUser.mobileNo;

            const isExist = !!findUser.name;
            const token = jwt.sign({ userId: findUser._id }, process.env.JWT_SECRET);

            return res.status(200).json({ message: "OTP verified successfully", token, isExist });
        } else {
            return res.status(400).json({ message: "Invalid OTP" });
        }
    } catch (error) {
        console.error("Error verifying WhatsApp OTP:", error.message);
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = { loginWithOtpViaWhatsapp, verifyWhatsappOtp };
