import { initializeApp, cert, getApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { ServiceAccount } from 'firebase-admin';

// Verifica se o app já foi inicializado para evitar múltiplas inicializações em ambientes de desenvolvimento
try {
  getApp();
} catch (error) {
  let serviceAccount: ServiceAccount;

  if (process.env.FIREBASE_PRIVATE_KEY_PATH) {
    // Em ambiente de produção, carrega a chave a partir do arquivo
    const serviceAccountBuffer = require('fs').readFileSync(process.env.FIREBASE_PRIVATE_KEY_PATH);
    serviceAccount = JSON.parse(serviceAccountBuffer.toString());
  } else {
    // Em ambiente de desenvolvimento, usa as variáveis de ambiente
    serviceAccount = {
      projectId: process.env.FIREBASE_PROJECT_ID,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    };
  }

  initializeApp({
    credential: cert(serviceAccount),
  });
}

export const auth = getAuth();