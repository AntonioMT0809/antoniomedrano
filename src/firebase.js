import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, deleteDoc, doc } from "firebase/firestore";

// Configuración de Firebase obtenida de las variables de entorno
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// Referencia a la colección 'alumnos' (según tu captura de consola)
const alumnosCollection = collection(db, "alumnos");

// Función para agregar un alumno/materia
export const addMateria = async (materiaData) => {
  try {
    await addDoc(alumnosCollection, {
      ...materiaData,
      fechaCreacion: new Date()
    });
  } catch (error) {
    console.error("Error al agregar registro:", error);
    throw error;
  }
};

// Función para eliminar un registro
export const deleteMateria = async (id) => {
  try {
    const docRef = doc(db, "alumnos", id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error("Error al eliminar registro:", error);
    throw error;
  }
};

// Función para obtener registros en tiempo real
export const subscribeToMaterias = (callback) => {
  const q = query(alumnosCollection, orderBy("fechaCreacion", "desc"));
  return onSnapshot(q, (snapshot) => {
    const docs = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(docs);
  });
};

export { db };
