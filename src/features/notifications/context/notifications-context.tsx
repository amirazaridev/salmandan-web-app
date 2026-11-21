"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  initialNotifications,
  type NotificationItem,
} from "@/features/notifications/data/notifications";

type NotificationsContextValue = {
  notifications: NotificationItem[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
};

const NotificationsContext = createContext<NotificationsContextValue | null>(
  null,
);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    () => initialNotifications,
  );

  const value = useMemo<NotificationsContextValue>(() => {
    const unreadCount = notifications.filter((item) => !item.read).length;

    return {
      notifications,
      unreadCount,
      markAsRead: (id) =>
        setNotifications((previous) =>
          previous.map((item) =>
            item.id === id ? { ...item, read: true } : item,
          ),
        ),
      markAllAsRead: () =>
        setNotifications((previous) =>
          previous.map((item) => ({ ...item, read: true })),
        ),
    };
  }, [notifications]);

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);

  if (!context) {
    throw new Error("useNotifications must be used within NotificationsProvider");
  }

  return context;
}
