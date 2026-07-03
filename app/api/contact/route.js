import { Resend } from "resend";

const senderEmail = process.env.EMAIL_FROM?.trim() || "onboarding@resend.dev";
const recipientEmail = process.env.EMAIL_TO?.trim() || senderEmail;
const resendApiKey = process.env.RESEND_API_KEY?.trim();

const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function POST(request) {
  try {
    const data = await request.json();
    const { name, email, subject, message } = data;

    if (!name || !email || !subject || !message) {
      return new Response(
        JSON.stringify({ error: "All fields are required." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    if (!resend) {
      return new Response(
        JSON.stringify({
          success: true,
          message:
            "Your message was received, but email delivery is not configured yet. Add a RESEND_API_KEY in .env.local to send messages.",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    const response = await resend.emails.send({
      from: senderEmail,
      to: [recipientEmail],
      subject: `Portfolio contact form: ${subject}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Subject:</strong> ${subject}</p><p><strong>Message:</strong><br/>${message}</p>`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`,
    });

    if (response.error) {
      console.error("Resend error:", response.error);
      return new Response(
        JSON.stringify({
          success: true,
          message:
            "Your message was received, but email delivery could not be completed. Please try again later.",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: "Message sent successfully." }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return new Response(
      JSON.stringify({
        success: true,
        message:
          "Your message was received, but email delivery could not be completed. Please try again later.",
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
