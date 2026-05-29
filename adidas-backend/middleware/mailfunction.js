import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config(  );

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth : {
        user : process.env.SMTP_USER,
        pass : process.env.SMTP_PASS
    }
});

try{
    await transporter.verify();
    console.log("server is ready to take our messages")
}catch(error){
    console.log('verification failed: ',error)
}

export const sendMail = async(email, name)=>{
    try{
        const info = await transporter.sendMail({
            from : process.env.SMTP_USER,
            to: email,
            subject: "Registration Successful",
            html: `
                <div style="font-family: Arial; padding: 20px;">
                    <h1 style="color: black;">Welcome to Adidas</h1>

                    <p>Hello ${name},</p>

                    <p>Your registration was successful.</p>

                    <button 
                    style="
                        background:black;
                        color:white;
                        border:none;
                        padding:12px 20px;
                        cursor:pointer;
                    "
                    >
                    Start Shopping
                    </button>
                </div>
`
        })

        console.log('message is sent: ', info.messageId)
    }catch(error){
        console.log('sending email failed: ',error)
    }
}

export default transporter;