import { db } from "./firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";

// Add a word for a specific user
export const addWord = async (word: string, meaning: string, userId: string) => {
  try {
    await addDoc(collection(db, "users", userId, "words"), {
      word,
      meaning,
      createdAt: new Date(), // FIXED: Firestore requires Timestamp, not number
    });
  } catch (error) {
    console.error("Error adding word:", error);
    throw error;
  }
};

// Get all words for a specific user
export const getWords = async (userId: string) => {
  try {
    const q = query(
      collection(db, "users", userId, "words"),
      orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(q);
    const list: any[] = [];

    snapshot.forEach((docItem) => {
      list.push({ id: docItem.id, ...docItem.data() });
    });

    return list;
  } catch (error) {
    console.error("Error fetching words:", error);
    throw error;
  }
};

// Delete a word by ID for a specific user
export const deleteWord = async (userId: string, id: string) => {
  try {
    await deleteDoc(doc(db, "users", userId, "words", id));
  } catch (error) {
    console.error("Error deleting word:", error);
    throw error;
  }
};
