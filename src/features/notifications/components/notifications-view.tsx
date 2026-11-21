"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  BellOffIcon,
  MailCheckIcon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/shared/ui/button";
import { GlassCard } from "@/shared/ui/glass-card";
import { useNotifications } from "@/features/notifications/context/notifications-context";
import { NotificationCard } from "@/features/notifications/components/notification-card";
import {
  NotificationTabs,
  type NotificationTab,
} from "@/features/notifications/components/notification-tabs";

export function NotificationsView() {
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  } = useNotifications();
  const [tab, setTab] = useState<NotificationTab>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const counts: Record<NotificationTab, number> = {
    all: notifications.length,
    unread: unreadCount,
    read: notifications.length - unreadCount,
  };

  const visibleNotifications = notifications.filter((item) => {
    if (tab === "all") return true;
    if (tab === "unread") return !item.read || item.id === pinnedId;
    return item.read;
  });

  const handleTabChange = (value: NotificationTab) => {
    setTab(value);
    setPinnedId(null);
    setExpandedId(null);
  };

  const handleOpen = (id: string) => {
    if (tab === "unread") setPinnedId(id);
    markAsRead(id);
    setExpandedId((current) => (current === id ? null : id));
  };

  const handleMarkAll = () => {
    markAllAsRead();
    setPinnedId(null);
    setExpandedId(null);
  };

  const emptyText: Record<NotificationTab, { title: string; body: string }> = {
    all: {
      title: "هیچ اعلانی وجود ندارد",
      body: "اعلانهای یادآوری و مراقبت در اینجا نمایش داده میشوند.",
    },
    unread: {
      title: "همه اعلانها خوانده شدند",
      body: "اعلان تازهای برای نمایش وجود ندارد.",
    },
    read: {
      title: "هنوز اعلان خواندهای نیست",
      body: "با باز کردن یکی از اعلانها، در اینجا نمایش داده میشود.",
    },
  };

  return (
    <main className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5">
      <div className="flex items-center px-1">
        <Button
          asChild
          variant="secondary"
          size="icon-lg"
          className="xs:size-11 text-primary-700 size-10 border-white/70 bg-white/60 shadow-sm backdrop-blur-xl active:scale-95"
        >
          <Link href="/dashboard" aria-label="بازگشت به خانه">
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              className="size-5.5"
              strokeWidth={2}
            />
          </Link>
        </Button>
      </div>

      <div className="text-center">
        <h1 className="text-foreground-strong text-2xl font-bold">اعلانها</h1>
        <p className="text-subtle-foreground mt-1 text-xs">
          آخرین یادآوریها و پیامهای مراقبتی
        </p>
      </div>

      <NotificationTabs
        active={tab}
        counts={counts}
        onChange={handleTabChange}
      />

      {unreadCount > 0 ? (
        <div className="flex justify-end px-1">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleMarkAll}
            className="text-primary-700 h-8 gap-1.5 text-xs"
          >
            <HugeiconsIcon
              icon={MailCheckIcon}
              className="size-4"
              strokeWidth={1.8}
            />
            علامت همه به عنوان خوانده
          </Button>
        </div>
      ) : null}

      {visibleNotifications.length > 0 ? (
        <div className="flex flex-col gap-3">
          {visibleNotifications.map((item) => (
            <NotificationCard
              key={item.id}
              item={item}
              expanded={expandedId === item.id}
              onToggle={() => handleOpen(item.id)}
            />
          ))}
        </div>
      ) : (
        <GlassCard
          glass="soft"
          className="flex flex-col items-center gap-2 px-4 py-10 text-center"
        >
          <span className="bg-primary-100/70 text-primary-600 flex size-12 items-center justify-center rounded-full">
            <HugeiconsIcon
              icon={BellOffIcon}
              className="size-6"
              strokeWidth={1.7}
            />
          </span>
          <h2 className="text-foreground-strong text-sm font-bold">
            {emptyText[tab].title}
          </h2>
          <p className="text-subtle-foreground text-xs leading-relaxed">
            {emptyText[tab].body}
          </p>
        </GlassCard>
      )}
    </main>
  );
}
