import Contact from '../models/Contact.js';
import { sendContactEmail } from '../services/emailService.js';

export async function submitContact(req, res, next) {
  try {
    if (req.body?.website && String(req.body.website).trim().length > 0) {
      return res.status(200).json({
        success: true,
        message: 'Thanks! Your message has been sent.',
      });
    }

    const { name, email, subject, message } = req.body;
    const ipAddress = req.ip || req.socket?.remoteAddress || '';

    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
      emailSent: false,
      ipAddress,
    });

    try {
      await sendContactEmail(contact);
      contact.emailSent = true;
      await contact.save();
    } catch (emailError) {
      console.error('Failed to send contact email notification:', emailError.message);
    }

    return res.status(200).json({
      success: true,
      message: 'Thanks! Your message has been sent.',
    });
  } catch (error) {
    return next(error);
  }
}
