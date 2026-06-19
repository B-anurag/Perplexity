import  'dotenv/config'
import nodemailer from  'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    // type: 'OAuth2',
    user: process.env.GOOGLE_USER,
    // clientId: process.env.GOOGLE_CLIENT_ID,
    // clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    // refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    pass: process.env.GOOGLE_APP_PASSWORD   // when we use this token never expires 
  },
});

transporter.verify()
    .then(() => { console.log('Email service is ready to send messages') })
    .catch((err) =>{ console.error('Email transporter verification failed :', err)})



    export async function sendEmail({to, subject, html, text}) {
          const mailOptions = {
            from: process.env.GOOGLE_USER,
            to,
            subject,
            html,
            text,
          };

          const details = await transporter.sendMail(mailOptions);
          console.log("Email send:", details);
    }