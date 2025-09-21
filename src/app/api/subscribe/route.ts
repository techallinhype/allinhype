import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import validator from "validator";
import nodemailer from "nodemailer";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const body = await req.json();
  const { email } = body;

  if (!email || typeof email !== "string" || !validator.isEmail(email)) {
    return NextResponse.json(
      { error: "Invalid email address" },
      { status: 400 }
    );
  }

  try {
    const existing = await prisma.email.findUnique({ where: { email } });
    if (existing) return NextResponse.json({ message: "Already subscribed" });

    await prisma.email.create({ data: { email } });

    const transporter = nodemailer.createTransport({
      host: "mail.spacemail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"All In Hype" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "You're officially All In!",
      html: `
  <div style="max-width: 600px; margin: 0 auto; padding: 32px 24px; font-family: Arial, sans-serif; text-align: center; color: #000;">
    
    <img src="https://allinhype.com/og-image.png" alt="All In Hype" style="max-width: 200px; border-radius: 8px;" />

    <h2 style="font-weight: normal;">You're officially <strong>All In!</strong></h2>

    <p style="font-size: 15px; line-height: 1.6;">
      Thank you for joining the All In waitlist!
    </p>

    <p style="font-size: 15px; line-height: 1.6;">
      You’ve secured early access to the terminal built for everything Hyperliquid — fast, clean, and made for traders who move first.
    </p>

    <p style="font-size: 15px; line-height: 1.6;">
      Stay in the loop for drops, previews, and alpha:<br/>
      <a href="https://x.com/ALLINHYPE" style="color: #0056ff; text-decoration: none;">→ https://x.com/ALLINHYPE</a>
    </p>

    <p style="font-size: 15px; line-height: 1.6;">
      Know someone who trades like you?<br/>
      Share this (because early access won’t last forever):<br/>
      <strong><a href="https://allinhype.com" style="color: #0056ff;">https://allinhype.com</a></strong>
    </p>

    <p style="font-size: 15px; font-style: italic; line-height: 1.6;">
      Stay sharp. Never sidelined.
    </p>

    <p style="margin-top: 32px; font-weight: bold;">
      — Team All In
    </p>
  </div>
  `,
    });

    return NextResponse.json({ message: "Subscribed successfully" });
  } catch (err) {
    console.error("Error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
