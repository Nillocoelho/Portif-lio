export const contact = {
  phone: "+55 83 99830-6184",
  whatsapp: "https://wa.me/5583998306184",
  email: "nillocoelho@gmail.com",
  github: "https://github.com/Nillocoelho",
  linkedin: "https://www.linkedin.com/in/nillocoelho/",
  repository: "https://github.com/Nillocoelho/Portif-lio",
};

export function whatsappLink(message: string) {
  return `${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const quoteMessage = "Olá, Danillo! Gostaria de solicitar um orçamento para um projeto web.";
