"use server"

import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export async function sendEmail(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const subject = String(formData.get("subject") ?? "").replace(/[\r\n]+/g, " ").trim()
  const message = String(formData.get("message") ?? "").trim()

  if (!name || !email || !subject || !message) {
    return { error: "All fields are required" }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address" }
  }

  if (name.length > 100 || email.length > 200 || subject.length > 150 || message.length > 5000) {
    return { error: "One of the fields is too long" }
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error("Email environment variables are not set")
    return { error: "Server configuration error: Missing email credentials" }
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER, // Send to yourself
    subject: `Portfolio contact: ${subject}`,
    text: `
      Name: ${name}
      Email: ${email}
      Subject: ${subject}
      Message: ${message}
    `,
    replyTo: email,
  }

  try {
    await transporter.sendMail(mailOptions)
    return { success: true, message: "Email sent successfully!" }
  } catch (error) {
    console.error("Error sending email:", error)
    return { error: "Failed to send your message. Please try again later or email me directly." }
  }
}
