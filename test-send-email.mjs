import dotenv from 'dotenv';
import { sendEmail } from './config/nodemailer.js';

dotenv.config();

(async () => {
  try {
    const mailOptions = {
      from: process.env.EMAIL,
      to: process.env.EMAIL,
      subject: 'Test Email from Local Dev',
      text: 'This is a test email to verify transporter configuration.'
    };

    const info = await sendEmail(mailOptions);
    console.log('Send result:', info.messageId || info);
  } catch (err) {
    console.error('Error sending test email:', err.message || err);
  }
})();