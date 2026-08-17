import transport from "../config/mailer.js";

const sendEmail = async (to, subject, html) => {
  try {
    await transport.verify();

    console.log("SMTP connection successful");

    const info = await transport.sendMail({
      from: `ConnectX Hackathon <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });

    return info;
  } catch (error) {
    console.error("EMAIL ERROR:", error);
    throw error;
  }
};

export default sendEmail;
