import { NextRequest, NextResponse } from 'next/server'

// Simple email sending function using Web API
async function sendEmail(data: { name: string; email: string; message: string }) {
  // Using a service like EmailJS, Resend, or SendGrid
  // For now, we'll use a simple fetch to a service or log it
  
  // Option 1: Use EmailJS (free tier available)
  // You'll need to set up EmailJS and get your service ID, template ID, and public key
  const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID || ''
  const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID || ''
  const EMAILJS_PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY || ''
  
  if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: data.name,
            from_email: data.email,
            message: data.message,
            to_email: 'ssreenat@purdue.edu', // Your email
          },
        }),
      })
      
      if (response.ok) {
        return { success: true }
      }
    } catch (error) {
      console.error('EmailJS error:', error)
    }
  }
  
  // Option 2: Use Resend (recommended for production)
  const RESEND_API_KEY = process.env.RESEND_API_KEY || ''
  if (RESEND_API_KEY) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <contact@yourdomain.com>',
          to: ['ssreenat@purdue.edu'],
          subject: `New Contact Form Submission from ${data.name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Message:</strong></p>
            <p>${data.message.replace(/\n/g, '<br>')}</p>
          `,
        }),
      })
      
      if (response.ok) {
        return { success: true }
      }
    } catch (error) {
      console.error('Resend error:', error)
    }
  }
  
  // Fallback: Log to console (for development)
  console.log('Contact form submission:', {
    name: data.name,
    email: data.email,
    message: data.message,
    timestamp: new Date().toISOString(),
  })
  
  return { success: true }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message, honeypot } = body

    // Honeypot check
    if (honeypot) {
      return NextResponse.json(
        { error: 'Bot detected' },
        { status: 400 }
      )
    }

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Send email
    const result = await sendEmail({ name, email, message })

    if (result.success) {
      return NextResponse.json(
        { message: 'Message sent successfully! I\'ll get back to you soon.' },
        { status: 200 }
      )
    } else {
      return NextResponse.json(
        { error: 'Failed to send message. Please try again later.' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
