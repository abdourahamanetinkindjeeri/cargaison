import * as nodemailer from "nodemailer";
import * as dotenv from "dotenv";

dotenv.config();

console.log(process.env.GMAIL_USER,)
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
    },
});

const mailOptions = {
    from: `"Nom" <${process.env.GMAIL_USER}>`,
    to: "jeeridev@gmail.com",
    subject: "Test depuis Node.js",
    text: "Bonjour, ceci est un e-mail envoyé avec Node.js et nodemailer.",
    html: "<b>Bonjour, ceci est un e-mail envoyé avec <i>Node.js</i> !</b>",
};

transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        return console.error("Erreur lors de l'envoi :", error);
    }
    console.log("Email envoyé avec succès :", info.response);
});
