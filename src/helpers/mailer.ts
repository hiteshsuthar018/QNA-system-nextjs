import nodemailer from 'nodemailer';
import User from "@/models/userModal";
import bcryptjs from 'bcryptjs';

export const sendMail = async({email,emailType,userId}:any) =>{
    try {
        // generate token with userId;
        const hashedToken = await bcryptjs.hash(userId.toString(),10);

        if(emailType==="VERIFY"){
           await User.findByIdAndUpdate(userId,{
            verifyToken:hashedToken,
            verifyTokenExpiry:Date.now() + 36000000
           })
        }
        else if(emailType==="RESET_PASSWORD"){
           await User.findByIdAndUpdate(userId,{
            forgotPasswordToken:hashedToken,
            forgotPasswordTokenExpiry:Date.now() + 36000000
           })
        }

        // Looking to send emails in production? Check out our Email API/SMTP product!
const  transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: "5d2ef59a843dfd",
    pass: "9d992476d5999f"
  }
});
let mailOptions = {
    from: 'hitesh@gmail.com',
    to: email,
    subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password",
    html: ``
}
if(emailType==="VERIFY"){
    mailOptions.html = `<p>Click <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
    or copy and paste the link below in your browser. <br> ${process.env.DOMAIN}/verifyemail?token=${hashedToken}
    </p>`
}
else if(emailType === "RESET_PASSWORD"){
       mailOptions.html = `<p>Click <a href="${process.env.DOMAIN}/updatepassword?token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
    or copy and paste the link below in your browser. <br> ${process.env.DOMAIN}/updatepassword?token=${hashedToken}
    </p>`
}
        const mailResponse = await transport.sendMail(mailOptions);
        return mailResponse

    } catch (error:any) {
        throw new Error(error.message);
    }
}