const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');

let serviceAccount;
const localPath = path.join(__dirname, 'firebase-config.json');
if (fs.existsSync(localPath)) {
  serviceAccount = require(localPath);
} else if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  try {
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  } catch (err) {
    console.error('FIREBASE_SERVICE_ACCOUNT no es JSON válido');
  }
} else {
  console.warn('No se encontró firebase-config.json ni FIREBASE_SERVICE_ACCOUNT');
}

if (!admin.apps.length) {
  if (!serviceAccount) {
    throw new Error('Credenciales de Firebase no proporcionadas. Añade `config/firebase-config.json` o la variable de entorno `FIREBASE_SERVICE_ACCOUNT`.');
  }
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DATABASE_URL || 'https://registro-asistenciaqr-default-rtdb.firebaseio.com'
  });
}

const db = admin.database();

module.exports = { admin, db };