const { initializeApp } = require('firebase/app');
const { getDatabase } = require('firebase/database');

const firebaseConfig = {
  apiKey: 'AIzaSyA3uAHrQyJCSyIQzP8X3Uq7ukJ2lWy0tg8',
  authDomain: 'bot-ia-20e75.firebaseapp.com',
  databaseURL: 'https://bot-ia-20e75-default-rtdb.firebaseio.com',
  projectId: 'bot-ia-20e75',
  storageBucket: 'bot-ia-20e75.appspot.com',
  messagingSenderId: '601684351023',
  appId: '1:601684351023:web:3123481e2ca6fc6eb80eda',
  measurementId: 'G-BP7JPG4ZM0'
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

module.exports = { app, db };
