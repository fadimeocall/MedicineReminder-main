export interface Reminder {
  id: string;
  medicineName: string;
  date: string;
  time: string;
  createdAt: string;
}

export interface ReminderContextType {
  reminders: Reminder[];
  addReminder: (reminder: Omit<Reminder, 'id' | 'createdAt'>) => Promise<void>;
  updateReminder: (id: string, reminder: Omit<Reminder, 'id' | 'createdAt'>) => Promise<void>;
  deleteReminder: (id: string) => Promise<void>;
  getReminder: (id: string) => Reminder | undefined;
}

