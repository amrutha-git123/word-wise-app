"use client";

import { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const isSameDay = (date1: Date, date2: Date) => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

const isYesterday = (date1: Date, date2: Date) => {
  const yesterday = new Date(date2);
  yesterday.setDate(yesterday.getDate() - 1);
  return isSameDay(date1, yesterday);
};

export function StreakTracker() {
  const [streak, setStreak] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    try {
      const storedData = localStorage.getItem("linguaBoostStreak");
      const today = new Date();
      
      if (storedData) {
        const { date: lastVisitStr, count } = JSON.parse(storedData);
        const lastVisit = new Date(lastVisitStr);

        if (isYesterday(lastVisit, today)) {
          const newStreak = count + 1;
          setStreak(newStreak);
          localStorage.setItem(
            "linguaBoostStreak",
            JSON.stringify({ date: today.toISOString(), count: newStreak })
          );
        } else if (!isSameDay(lastVisit, today)) {
          setStreak(1);
          localStorage.setItem(
            "linguaBoostStreak",
            JSON.stringify({ date: today.toISOString(), count: 1 })
          );
        } else {
          setStreak(count);
        }
      } else {
        setStreak(1);
        localStorage.setItem(
          "linguaBoostStreak",
          JSON.stringify({ date: today.toISOString(), count: 1 })
        );
      }
    } catch (error) {
      console.error("Could not access localStorage:", error);
      setStreak(0);
    }
  }, []);

  return (
    <Card className="lg:col-span-1">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium font-body">Daily Streak</CardTitle>
        <Flame className="h-5 w-5 text-orange-500" />
      </CardHeader>
      <CardContent>
        {isClient ? (
          <div className="text-4xl font-bold font-headline">{streak}</div>
        ) : (
          <div className="text-4xl font-bold font-headline">...</div>
        )}
        <p className="text-xs text-muted-foreground mt-1">
          {streak > 1 ? `days in a row! Keep it up!` : `day streak. Let's build it!`}
        </p>
      </CardContent>
    </Card>
  );
}
