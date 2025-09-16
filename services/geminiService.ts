
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSmtpGuide = async (): Promise<string> => {
    const prompt = `
    Actúa como un experto administrador de servidores de correo y arquitecto de sistemas. Un usuario quiere crear un servicio para monitorear los correos electrónicos rebotados de su servidor SMTP. Proporciona una guía completa que cubra los siguientes puntos en detalle y en español:

    1.  **Configuraciones Esenciales del Servidor SMTP:**
        *   Explica qué es una dirección de rebote (Return-Path) y cómo configurarla.
        *   Describe VERP (Variable Envelope Return Path) y explica por qué es una buena práctica para identificar al destinatario exacto que generó el rebote.
        *   Habla sobre los DSNs (Delivery Status Notifications) y cómo asegurarse de que se generen.
        *   Menciona los bucles de retroalimentación (FBLs) con los principales ISPs como Gmail, Outlook y Yahoo, y cómo configurarlos.

    2.  **Cuentas de Correo Requeridas:**
        *   Explica la necesidad de un buzón de correo dedicado para manejar los rebotes (ej. bounces@tudominio.com).
        *   Explica la necesidad de un buzón para informes de abuso (ej. abuse@tudominio.com) para los FBLs.

    3.  **Arquitectura del Servicio de Procesamiento de Rebotes:**
        *   Describe un flujo de trabajo típico: obtener correos del buzón de rebotes (usando POP3 o IMAP), analizar los mensajes de rebote (DSNs, informes ARF), categorizar el tipo de rebote (duro, suave, transitorio) y almacenar los resultados en una base de datos.
        *   Sugiere tecnologías para cada paso (ej. librerías de Python para el análisis, esquemas de base de datos para el almacenamiento).

    4.  **Mejores Prácticas para la Gestión de Rebotes:**
        *   Explica la importancia de suprimir inmediatamente los rebotes duros de las futuras listas de envío.
        *   Describe una estrategia para manejar los rebotes suaves (ej. reintentar algunas veces antes de suprimir).
        *   Enfatiza la monitorización de las tasas de rebote para proteger la reputación del remitente.

    Proporciona la respuesta en un español claro y bien estructurado, utilizando Markdown para el formato (títulos, listas, negritas, etc.).
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating content from Gemini API:", error);
        return "Hubo un error al generar la guía. Por favor, asegúrate de que tu clave de API sea válida y revisa la consola para más detalles.";
    }
};
