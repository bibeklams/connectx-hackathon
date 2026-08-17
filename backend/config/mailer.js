import nodemailer from "nodemailer";

// console.log("MAILER USER:", process.env.EMAIL_USER);
// console.log("MAILER PASS EXISTS:", !!process.env.EMAIL_PASS);
// console.log("MAILER PASS LENGTH:", process.env.EMAIL_PASS?.length);

const transport = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export default transport;
