import Mailgen from "mailgen";
import nodemailer from "nodemailer";

// MAILGEN CONFIG
const mailGenerator = new Mailgen({
  theme: "default",
  product: {
    name: "Task Manager",
    link: "https://iamkhidash.vercel.app",
  },
});

const sendMail = async (options) => {
  // generat mailgen context
  const mailTextual = mailGenerator.generatePlaintext(options.mailgenContent);
  const mailHtml = mailGenerator.generate(options.mailgenContent);

  // mailtrap
  const transport = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
      user: process.env.MAILTRAP_SMTP_USER,
      pass: process.env.MAILTRAP_SMTP_PASS,
    },
  });

  const mail = {
    from: "mail.taskmanager@example.com",
    to: options.email,
    subject: options.subject,
    text: mailTextual, // plain text body
    html: mailHtml, // HTML body
  };

  try {
    const info = await transport.sendMail(mail);

    console.log("Message sent: %s", info.messageId);
    // Preview URL is only available when using an Ethereal test account
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (err) {
    console.error("Error while sending mail:", err);
  }
};

const emailVerificationMailgenContent = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro: "Welcome to Our App! We're very excited to have you on board.",
      action: {
        instructions: "To get started , please click here:",
        button: {
          color: "#22BC66",
          text: "Confirm your account",
          link: verificationUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

const resetPasswordMailgenContent = (username, resetPasswordUrl) => {
  return {
    body: {
      name: username,
      intro: "Weve got a request from you to reset your account password",
      action: {
        instructions: "To get started , please click here:",
        button: {
          color: "#bc6522",
          text: "Reset Password",
          link: resetPasswordUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

export {
  emailVerificationMailgenContent,
  resetPasswordMailgenContent,
  sendMail,
};
