import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
//todo steps
//creating the transporter
//here i will follow two steps a> i will create a transporter from which i will transport the email b> i wil compose the message.
//i will use Brevo email service for this 

// const transporter = nodemailer.createTransport({
//     pool: true, // Enable connection pooling
//   host: "smtp-relay.brevo.com",
//   port: 587,
//   secure: false,
//   maxConnections: 5, // Maximum number of simultaneous connections (default: 5)
//   maxMessages: 100, // Messages per connection before reconnecting (default: 100)
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS,
//   },
// });

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "rs1256046@gmail.com",
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});

let sendEmail = async(email)=>{
    try{
             const mailOptions = {
              from: process.env.SENDER_EMAIL,
              to: email,
              subject: 'Welcome in My website',
              text: `Welcome in my world. Your accound created successfully using email id ${email} `
             }
            await transporter.sendMail(mailOptions);
            console.log("email sent successfully");
            
           }
           catch(err){
            console.log("Nodemailer err ", err);
           }
}

export {sendEmail, transporter};