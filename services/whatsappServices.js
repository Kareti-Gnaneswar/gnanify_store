async function sentOtpViaWhatsapp(number , otp) {
    console.log("this is from whatsapp service" , number , otp)
    try {
        // const options = {
        //     method: "POST",
        //     body: JSON.stringify({
        //         session_id: "aa1762a65fb00067",
        //         to: `${number}`,
        //         template_id: "685e29df8ee8959aec1b4333",
        //         otp
        //     })
        // }
        const response = await fetch(`https://wsend.cilwo.com/api/send-message?session_id=aa1762a65fb00067&template_id=685e29df8ee8959aec1b4333&to=${number}&otp=${otp}`)
        if(response.ok){
            return;
        }else{
            throw new Error("Unable to send otp...")
        }
    } catch (error) {
        throw new Error("Error in Sending whatsapp...")
    }
}


module.exports = sentOtpViaWhatsapp;