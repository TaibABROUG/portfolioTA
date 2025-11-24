import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    const contactEmail = process.env.CONTACT_EMAIL || 'taibabro@gmail.com'

    // Send email notification to you
    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: contactEmail,
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
          <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <h2 style="color: #333; margin-top: 0;">New Contact Form Submission</h2>
            <div style="margin-top: 20px;">
              <p style="color: #666; margin: 10px 0;"><strong style="color: #333;">Name:</strong> ${name}</p>
              <p style="color: #666; margin: 10px 0;"><strong style="color: #333;">Email:</strong> <a href="mailto:${email}" style="color: #4F46E5;">${email}</a></p>
              <div style="margin-top: 20px;">
                <p style="color: #333; margin-bottom: 10px;"><strong>Message:</strong></p>
                <div style="background-color: #f9f9f9; padding: 15px; border-radius: 4px; border-left: 3px solid #4F46E5; color: #555; white-space: pre-wrap;">${message.replace(/\n/g, '<br>')}</div>
              </div>
            </div>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #999; font-size: 12px;">
              <p>This message was sent from your portfolio contact form.</p>
              <p>Timestamp: ${new Date().toLocaleString()}</p>
            </div>
          </div>
        </div>
      `,
    })

    // Send auto-reply to the user
    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: email,
      subject: 'Thank you for contacting me - Taib ABROUG',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
          <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <h2 style="color: #333; margin-top: 0;">Thank you for reaching out!</h2>
            <p style="color: #666; line-height: 1.6;">Hi ${name},</p>
            <p style="color: #666; line-height: 1.6;">Thank you for contacting me through my portfolio. I've received your message and will get back to you as soon as possible.</p>
            <p style="color: #666; line-height: 1.6;">I appreciate you taking the time to reach out, and I look forward to connecting with you.</p>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
              <p style="color: #333; margin: 0;"><strong>Best regards,</strong></p>
              <p style="color: #4F46E5; margin: 5px 0 0 0; font-weight: 600;">Taib ABROUG</p>
              <p style="color: #999; margin: 20px 0 0 0; font-size: 14px;">
                Front End Engineer & Fullstack Developer<br>
                <a href="mailto:taibabro@gmail.com" style="color: #4F46E5; text-decoration: none;">taibabro@gmail.com</a> | 
                <a href="https://www.linkedin.com/in/taib-abroug" style="color: #4F46E5; text-decoration: none;">LinkedIn</a>
              </p>
            </div>
          </div>
        </div>
      `,
    })

    return NextResponse.json(
      { message: 'Message sent successfully!' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    )
  }
}

