// src/context/WordContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { auth } from "../firebase/firebaseConfig";
import {
  addWord as fbAddWord,
  getWords as fbGetWords,
  deleteWord as fbDeleteWord,
} from "../firebase/firestoreService";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  QuerySnapshot,
  DocumentData,
  getFirestore,
} from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

export type Word = {
  id: string;
  word: string;
  meaning: string;
  createdAt?: any;
};

type WordContextType = {
  words: Word[];
  favorites: Word[];
  loading: boolean;
  addWord: (payload: { word: string; meaning: string }) => Promise<void>;
  removeWordById: (id: string) => Promise<void>;
  toggleFavorite: (w: Word) => void;
  refreshWords: () => Promise<void>;
};

export const WordContext = createContext<WordContextType | null>(null);

export const useWords = () => {
  const ctx = useContext(WordContext);
  if (!ctx) throw new Error("useWords must be used within WordProvider");
  return ctx;
};

export const WordProvider = ({ children }: { children: ReactNode }) => {
  const [words, setWords] = useState<Word[]>([]);
  const [favorites, setFavorites] = useState<Word[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [unsubscribe, setUnsubscribe] = useState<(() => void) | null>(null);

  // Subscribe to user's words collection using realtime onSnapshot
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      // if not signed in, ensure cleared state
      setWords([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const wordsCol = collection(db, "users", user.uid, "words");
    const q = query(wordsCol, orderBy("createdAt", "desc"));

    const unsub = onSnapshot(
      q,
      (snapshot: QuerySnapshot<DocumentData>) => {
        const items: Word[] = snapshot.docs.map((d) => {
          const data = d.data() as any;
          return {
            id: d.id,
            word: data.word,
            meaning: data.meaning,
            createdAt: data.createdAt,
          };
        });
        setWords(items);
        setLoading(false);
      },
      (err) => {
        console.warn("words subscription error:", err);
        setLoading(false);
      }
    );

    setUnsubscribe(() => unsub);

    return () => {
      if (unsub) unsub();
      setUnsubscribe(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth.currentUser?.uid]);

  // If auth state changes (user signs in/out) — ensure listener re-attaches.
  useEffect(() => {
    const unsubAuth = auth.onAuthStateChanged((u) => {
      // Cleanup previous listener — on effect re-run it will recreate
      if (!u) {
        if (unsubscribe) {
          unsubscribe();
          setUnsubscribe(null);
        }
        setWords([]);
        setLoading(false);
      }
      // If logged in, the effect above will attach a listener because auth.currentUser changed.
    });
    return () => unsubAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addWord = async ({ word, meaning }: { word: string; meaning: string }) => {
    const user = auth.currentUser;
    if (!user) throw new Error("User not authenticated");
    // Use user's firestore service (which uses addDoc)
    await fbAddWord(word, meaning, user.uid);
    // OnSnapshot will update the list automatically.
  };

  const removeWordById = async (id: string) => {
    const user = auth.currentUser;
    if (!user) throw new Error("User not authenticated");
    await fbDeleteWord(user.uid, id);
    // OnSnapshot will update automatically.
  };

  const toggleFavorite = (w: Word) => {
    const exists = favorites.find((f) => f.id === w.id);
    if (exists) setFavorites((prev) => prev.filter((f) => f.id !== w.id));
    else setFavorites((prev) => [...prev, w]);
  };

  const refreshWords = async () => {
    setLoading(true);
    const user = auth.currentUser;
    if (!user) {
      setWords([]);
      setLoading(false);
      return;
    }
    try {
      const list = await fbGetWords(user.uid);
      const normalized: Word[] = list.map((item: any) => ({
        id: item.id,
        word: item.word,
        meaning: item.meaning,
        createdAt: item.createdAt,
      }));
      setWords(normalized);
    } catch (err) {
      console.warn("refreshWords error", err);
    } finally {
      setLoading(false);
    }
  };

  const value: WordContextType = {
    words,
    favorites,
    loading,
    addWord,
    removeWordById,
    toggleFavorite,
    refreshWords,
  };

  return <WordContext.Provider value={value}>{children}</WordContext.Provider>;
};
