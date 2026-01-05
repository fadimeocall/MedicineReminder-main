import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Reminder, ReminderContextType } from '../types/reminder';
import { db } from "@/src/shared/config/firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

const ReminderContext = createContext<ReminderContextType | undefined>(undefined);

export function ReminderProvider({ children }: { children: ReactNode }) {
  const [reminders, setReminders] = useState<Reminder[]>([]);

  useEffect(() => {
    const fetchReminders = async () => {
      const querySnapshot = await getDocs(collection(db, "reminders"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Reminder[];

      setReminders(data);
    };

    fetchReminders();
  }, []);

  const addReminder = async (
    reminderData: Omit<Reminder, "id" | "createdAt">
  ) => {
    const newReminder = {
      ...reminderData,
      createdAt: new Date().toISOString(),
    };

    const docRef = await addDoc(collection(db, "reminders"), newReminder);

    setReminders((prev) => [
      ...prev,
      { id: docRef.id, ...newReminder },
    ]);
  };

  const updateReminder = async (
    id: string,
    reminderData: Omit<Reminder, 'id' | 'createdAt'>
  ) => {
    const reminderRef = doc(db, "reminders", id);
    await updateDoc(reminderRef, reminderData);

    setReminders((prev) =>
      prev.map((reminder) =>
        reminder.id === id
          ? { ...reminder, ...reminderData }
          : reminder
      )
    );
  };

  const deleteReminder = async (id: string) => {
    await deleteDoc(doc(db, "reminders", id));
    setReminders((prev) => prev.filter((reminder) => reminder.id !== id));
  };

  const getReminder = (id: string) => {
    return reminders.find((reminder) => reminder.id === id);
  };

  return (
    <ReminderContext.Provider
      value={{
        reminders,
        addReminder,
        updateReminder,
        deleteReminder,
        getReminder,
      }}
    >
      {children}
    </ReminderContext.Provider>
  );
}

export function useReminders() {
  const context = useContext(ReminderContext);
  if (context === undefined) {
    throw new Error('useReminders must be used within a ReminderProvider');
  }
  return context;
}

