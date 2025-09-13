import { GoogleGenAI } from "@google/genai";
import { formatMinutesToHHMM } from './dateService';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

interface MonthReportData {
    monthName: string;
    selectedYear: number;
    employeeName: string;
    monthWorked: number;
    monthOvertime: number;
    monthLeave: number;
    monthPermission: number;
    monthSick: number;
    monthRecuperoFest: number;
    monthRecuperoOre: number;
    monthGuardia: number;
}

export const generateMonthlyReportStream = async (data: MonthReportData, onChunk: (chunk: string) => void): Promise<void> => {
  if (!process.env.API_KEY) {
    throw new Error("La API key di Gemini non è configurata. Impossibile generare il report.");
  }

  const {
      monthName, selectedYear, employeeName, monthWorked, monthOvertime, monthLeave,
      monthPermission, monthSick, monthRecuperoFest, monthRecuperoOre, monthGuardia
  } = data;

  const prompt = `Sei un assistente per la compilazione di report di servizio militari. Basandoti sui seguenti dati riepilogativi per il mese di ${monthName} ${selectedYear} per ${employeeName || 'il dipendente'}, genera un report di attività mensile formale e conciso. Il report deve essere scritto in un tono professionale e adatto a un contesto militare.

Dati del mese:
- Ore Ordinarie Lavorate: ${formatMinutesToHHMM(monthWorked)}
- Saldo Ore Straordinario Mensile: ${formatMinutesToHHMM(monthOvertime)}
- Giorni di Licenza Ordinaria Fruiti: ${monthLeave}
- Giorni di Permesso (937/77) Fruiti: ${monthPermission}
- Giorni di Recupero Festività Fruiti: ${monthRecuperoFest}
- Giorni di Recupero Ore Fruiti: ${monthRecuperoOre}
- Giorni di Malattia: ${monthSick}
- Giorni di Guardia Effettuati: ${monthGuardia}

Inizia il report con un'intestazione chiara (es. "RAPPORTO ATTIVITÀ MENSILE") e riassumi efficacemente le attività del mese. Concludi con una formula di cortesia.`;

  try {
    const stream = await ai.models.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    for await (const chunk of stream) {
        onChunk(chunk.text);
    }

  } catch (error) {
    console.error("Errore chiamata Gemini API:", error);
    throw new Error("Impossibile generare il report. Si è verificato un errore con l'API.");
  }
};
