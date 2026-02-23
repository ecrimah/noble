/**
 * Contact Form API Endpoint
 * 
 * SECURITY: Server-side validation and rate limiting required
 * This endpoint handles contact form submissions using Resend
 * 
 * Environment Variables Required:
 * - RESEND_API_KEY: Resend API key
 * - RESEND_FROM: Email address to send from (must be verified in Resend)
 * - CONTACT_EMAIL: Email address to receive contact form submissions
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

// Security: Input validation limits
const INPUT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { min: 5, max: 254 },
  phone: { min: 7, max: 20 },
  subject: { min: 3, max: 200 },
  message: { min: 10, max: 5000 },
} as const;

// Security: Allowed form fields to prevent mass assignment
const ALLOWED_FIELDS = ['name', 'email', 'phone', 'subject', 'message'] as const;

/**
 * Validates email format
 */
function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string' || email.length > 254) {
    return false;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.toLowerCase().trim());
}

/**
 * Validates phone number format
 */
function isValidPhone(phone: string): boolean {
  if (!phone || typeof phone !== 'string') {
    return false;
  }
  const cleaned = phone.replace(/[^\d+\-() ]/g, '');
  return cleaned.length >= 7 && cleaned.length <= 20;
}

/**
 * Validates text input with length limits
 */
function isValidText(text: string, min: number, max: number): boolean {
  if (typeof text !== 'string') {
    return false;
  }
  const trimmed = text.trim();
  return trimmed.length >= min && trimmed.length <= max;
}

/**
 * Sanitizes string to prevent XSS
 */
function sanitizeString(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
  };
  return input.replace(/[&<>"'/]/g, (char) => map[char] || char);
}

/**
 * Validates form data structure
 */
function validateFormData(data: any): { valid: boolean; errors: Record<string, string>; sanitized?: any } {
  const errors: Record<string, string> = {};

  // Security: Check that data is an object
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, errors: { _general: 'Invalid form data format' } };
  }

  // Security: Only allow expected fields
  const sanitized: any = {};
  for (const field of ALLOWED_FIELDS) {
    if (field in data) {
      sanitized[field] = data[field];
    }
  }

  // Validate name
  if (!sanitized.name || !isValidText(sanitized.name, INPUT_LIMITS.name.min, INPUT_LIMITS.name.max)) {
    errors.name = `Name must be between ${INPUT_LIMITS.name.min} and ${INPUT_LIMITS.name.max} characters.`;
  } else {
    sanitized.name = sanitizeString(sanitized.name.trim());
  }

  // Validate email
  if (!sanitized.email || !isValidEmail(sanitized.email)) {
    errors.email = 'Please provide a valid email address.';
  } else {
    sanitized.email = sanitized.email.toLowerCase().trim();
  }

  // Validate phone (required)
  if (!sanitized.phone || !sanitized.phone.trim()) {
    errors.phone = 'Please provide a phone number.';
  } else if (!isValidPhone(sanitized.phone)) {
    errors.phone = 'Please provide a valid phone number.';
  } else {
    sanitized.phone = sanitized.phone.trim();
  }

  // Validate subject
  if (!sanitized.subject || !isValidText(sanitized.subject, INPUT_LIMITS.subject.min, INPUT_LIMITS.subject.max)) {
    errors.subject = `Subject must be between ${INPUT_LIMITS.subject.min} and ${INPUT_LIMITS.subject.max} characters.`;
  } else {
    sanitized.subject = sanitizeString(sanitized.subject.trim());
  }

  // Validate message
  if (!sanitized.message || !isValidText(sanitized.message, INPUT_LIMITS.message.min, INPUT_LIMITS.message.max)) {
    errors.message = `Message must be between ${INPUT_LIMITS.message.min} and ${INPUT_LIMITS.message.max} characters.`;
  } else {
    sanitized.message = sanitizeString(sanitized.message.trim());
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: Object.keys(errors).length === 0 ? sanitized : undefined,
  };
}

/**
 * Creates Resend client instance
 */
function createResendClient() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error('RESEND_API_KEY environment variable is not set.');
  }

  return new Resend(apiKey);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Security: Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      success: false, 
      error: 'Method not allowed. Only POST requests are accepted.' 
    });
  }

  // Security: Rate limiting should be implemented at the platform level (Vercel Edge Middleware)
  // For now, we rely on Vercel's built-in rate limiting

  try {
    // Security: Validate and sanitize input
    const validation = validateFormData(req.body);

    if (!validation.valid || !validation.sanitized) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        errors: validation.errors,
      });
    }

    const { name, email, phone, subject, message } = validation.sanitized;

    // Security: Check environment variables
    const contactEmail = process.env.CONTACT_EMAIL;
    const fromEmail = process.env.RESEND_FROM;
    
    if (!contactEmail) {
      console.error('CONTACT_EMAIL environment variable is not set');
      return res.status(500).json({
        success: false,
        error: 'Server configuration error. Please try again later.',
      });
    }

    if (!fromEmail) {
      console.error('RESEND_FROM environment variable is not set');
      return res.status(500).json({
        success: false,
        error: 'Server configuration error. Please try again later.',
      });
    }

    // Create Resend client
    const resend = createResendClient();

    // Prepare email content
    const emailSubject = `Contact Form: ${subject}`;
    const emailBody = `
New contact form submission from Noble Services website:

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}

Subject: ${subject}

Message:
${message}

---
This email was sent from the contact form on the Noble Services website.
Reply directly to this email to respond to ${name} at ${email}.
    `.trim();

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: contactEmail,
      replyTo: email, // Allow direct replies to the sender
      subject: emailSubject,
      text: emailBody,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #182845;">New Contact Form Submission</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Name:</strong> ${sanitizeString(name)}</p>
            <p><strong>Email:</strong> <a href="mailto:${sanitizeString(email)}">${sanitizeString(email)}</a></p>
            <p><strong>Phone:</strong> ${phone ? sanitizeString(phone) : 'Not provided'}</p>
            <p><strong>Subject:</strong> ${sanitizeString(subject)}</p>
          </div>
          <div style="background-color: #ffffff; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
            <h3 style="color: #758695;">Message:</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${sanitizeString(message)}</p>
          </div>
          <p style="color: #999; font-size: 12px; margin-top: 20px;">
            This email was sent from the contact form on the Noble Services website.<br>
            Reply directly to this email to respond to ${sanitizeString(name)}.
          </p>
        </div>
      `,
    });

    if (error) {
      throw new Error(`Resend API error: ${error.message}`);
    }

    // Security: Don't expose sensitive information in response
    return res.status(200).json({
      success: true,
      message: 'Your message has been sent successfully. We will get back to you soon.',
      messageId: data?.id, // Can be useful for tracking, but not sensitive
    });

  } catch (error: any) {
    // Security: Log error server-side but don't expose details to client
    console.error('Contact form error:', {
      message: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
    });

    // Security: Generic error message to prevent information leakage
    return res.status(500).json({
      success: false,
      error: 'An error occurred while sending your message. Please try again later or contact us directly.',
    });
  }
}

