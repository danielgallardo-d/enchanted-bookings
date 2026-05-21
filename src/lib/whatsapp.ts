// Número de WhatsApp del salón — editable fácilmente
export const OWNER_PHONE =
  (import.meta.env.VITE_OWNER_PHONE as string | undefined) ?? "+5352797005";

export const waLink = (message: string) => {
  const clean = OWNER_PHONE.replace(/[^\d]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
};

export const reserveService = (serviceName: string) =>
  waLink(`Hola, me interesa reservar el servicio de ${serviceName} en Enchantée.`);

export const reserveGeneral = () =>
  waLink("Hola, me gustaría reservar una cita en Enchantée.");
