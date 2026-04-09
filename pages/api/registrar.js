import { google } from 'googleapis';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const {
    socio,
    fecha,
    mes,
    semana,
    productor,
    totalBandejas,
    aaa,
    aa,
    a,
    valorTotal,
  } = req.body;

  try {
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: 'Cubetas!A:L',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [
          [
            socio,
            fecha,
            mes,
            semana,
            productor,
            totalBandejas,
            aaa,
            aa,
            a,
            valorTotal,
          ],
        ],
      },
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Error al guardar en Sheets:', error);
    return res.status(500).json({ error: error.message });
  }
}
