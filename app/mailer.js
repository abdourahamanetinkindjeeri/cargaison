"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var nodemailer = require("nodemailer");
var dotenv = require("dotenv");
dotenv.config();
var transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
    },
});
var mailOptions = {
    from: "\"Nom\" <".concat(process.env.GMAIL_USER, ">"),
    to: "jeeridev@gmail.com",
    subject: "Test depuis Node.js",
    text: "Bonjour, ceci est un e-mail envoyé avec Node.js et nodemailer.",
    html: "<b>Bonjour, ceci est un e-mail envoyé avec <i>Node.js</i> !</b>",
};
transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
        return console.error("Erreur lors de l'envoi :", error);
    }
    console.log("Email envoyé avec succès :", info.response);
});
