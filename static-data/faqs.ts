export interface FaqItem {
  question: string;
  answer: string;
}

export const contactFaqs: FaqItem[] = [
  {
    question: "What is the typical response time for inquiries?",
    answer: "We aim to respond to all inquiries within 24 business hours. For urgent project consultations, please call our head office directly.",
  },
  {
    question: "Can I request a consultation for multiple divisions?",
    answer: "Yes. Use the inquiry form and select the most relevant division, or mention your multi-service interest in the message body and our team will coordinate across divisions.",
  },
  {
    question: "Does Omar & Partners work across different cities in Bangladesh?",
    answer: "Yes. While headquartered in Chattogram, Omar & Partners works across different cities throughout Bangladesh, delivering architectural, interior, and construction projects nationwide with localized expertise.",
  },
  {
    question: "How do I request a quotation for materials?",
    answer: "INEX quotations are handled through the contact form by selecting INEX as your inquiry destination. Please include project specifications, quantities, and timeline for an accurate estimate.",
  },
];

export const faqs = contactFaqs;
