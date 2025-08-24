import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertBookingSchema, insertNewsletterSchema } from "@shared/schema";
import nodemailer from "nodemailer";

// Email transporter setup
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || process.env.EMAIL_USER,
    pass: process.env.SMTP_PASS || process.env.EMAIL_PASS,
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);

      // Send email notification
      try {
        await transporter.sendMail({
          from: process.env.SMTP_USER || process.env.EMAIL_USER,
          to: "contact@strathoreca.be",
          subject: `Nouvelle demande de contact - ${validatedData.firstName} ${validatedData.lastName}`,
          html: `
            <h2>Nouvelle demande de contact</h2>
            <p><strong>Nom:</strong> ${validatedData.firstName} ${validatedData.lastName}</p>
            <p><strong>Email:</strong> ${validatedData.email}</p>
            <p><strong>Téléphone:</strong> ${validatedData.phone || 'Non renseigné'}</p>
            <p><strong>Entreprise:</strong> ${validatedData.company || 'Non renseigné'}</p>
            <p><strong>Formule d'intérêt:</strong> ${validatedData.formula || 'Non renseigné'}</p>
            <p><strong>Message:</strong></p>
            <p>${validatedData.message || 'Aucun message'}</p>
          `,
        });
      } catch (emailError) {
        console.error("Failed to send contact email:", emailError);
      }

      res.json(contact);
    } catch (error) {
      console.error("Contact creation error:", error);
      res.status(400).json({ message: "Invalid contact data" });
    }
  });

  // Booking form submission
  app.post("/api/booking", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);

      // Send booking confirmation email
      try {
        await transporter.sendMail({
          from: process.env.SMTP_USER || process.env.EMAIL_USER,
          to: "contact@strathoreca.be",
          subject: `Nouvelle réservation de consultation - ${validatedData.firstName} ${validatedData.lastName}`,
          html: `
            <h2>Nouvelle réservation de consultation</h2>
            <p><strong>Nom:</strong> ${validatedData.firstName} ${validatedData.lastName}</p>
            <p><strong>Email:</strong> ${validatedData.email}</p>
            <p><strong>Téléphone:</strong> ${validatedData.phone}</p>
            <p><strong>Entreprise:</strong> ${validatedData.company}</p>
            <p><strong>Formule:</strong> ${validatedData.formula}</p>
            <p><strong>Date de début souhaitée:</strong> ${validatedData.startDate || 'Non renseigné'}</p>
            <p><strong>Objectifs:</strong></p>
            <p>${validatedData.objectives || 'Non renseigné'}</p>
          `,
        });

        // Send confirmation to client
        await transporter.sendMail({
          from: process.env.SMTP_USER || process.env.EMAIL_USER,
          to: validatedData.email,
          subject: "Confirmation de votre demande de consultation - Strathoreca",
          html: `
            <h2>Merci pour votre demande de consultation</h2>
            <p>Bonjour ${validatedData.firstName},</p>
            <p>Nous avons bien reçu votre demande de consultation pour la ${validatedData.formula}.</p>
            <p>Notre équipe vous contactera sous 24h pour confirmer votre consultation et planifier les détails.</p>
            <p>Cordialement,<br>L'équipe Strathoreca</p>
          `,
        });
      } catch (emailError) {
        console.error("Failed to send booking email:", emailError);
      }

      res.json(booking);
    } catch (error) {
      console.error("Booking creation error:", error);
      res.status(400).json({ message: "Invalid booking data" });
    }
  });

  // Newsletter subscription
  app.post("/api/newsletter", async (req, res) => {
    try {
      const validatedData = insertNewsletterSchema.parse(req.body);
      const newsletter = await storage.createNewsletter(validatedData);

      // Send welcome email
      try {
        await transporter.sendMail({
          from: process.env.SMTP_USER || process.env.EMAIL_USER,
          to: validatedData.email,
          subject: "Bienvenue dans la newsletter Strathoreca",
          html: `
            <h2>Bienvenue dans notre newsletter professionnelle</h2>
            <p>Merci de vous être inscrit à notre newsletter.</p>
            <p>Vous recevrez désormais nos conseils exclusifs et les dernières tendances du secteur de l'hôtellerie-restauration.</p>
            <p>Cordialement,<br>L'équipe Strathoreca</p>
          `,
        });
      } catch (emailError) {
        console.error("Failed to send newsletter welcome email:", emailError);
      }

      res.json(newsletter);
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      res.status(400).json({ message: "Invalid newsletter data" });
    }
  });

  // Get contacts (admin only)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ message: "Failed to fetch contacts" });
    }
  });

  // Get bookings (admin only)
  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      res.json(bookings);
    } catch (error) {
      console.error("Get bookings error:", error);
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
