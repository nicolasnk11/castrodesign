export const whatsappNumber = "5585984036900";
export const instagramUrl = "https://www.instagram.com/castro.dsng/";
export function quotationUrl(input: { name: string; contact: string; category: string; details: string }) {
  const text = `Olá, CASTRO DESIGN! Gostaria de solicitar um orçamento.\n\nNome: ${input.name}\nContato: ${input.contact}\nTipo de projeto: ${input.category}\n\nDetalhes: ${input.details}`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}