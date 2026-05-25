import { format, isToday, isPast, parseISO, startOfWeek, addDays, isSameDay } from "date-fns";

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  return format(parseISO(dateStr), "MMM d, yyyy");
}

export function formatRelative(dateStr) {
  if (!dateStr) return "";
  const d = parseISO(dateStr);
  if (isToday(d)) return "Today";
  return format(d, "EEE, MMM d");
}

export function isOverdue(dateStr) {
  if (!dateStr) return false;
  const d = parseISO(dateStr);
  return isPast(d) && !isToday(d);
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function getWeekDays(referenceDate = new Date()) {
  const start = startOfWeek(referenceDate, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

export function isDateCompleted(completedDates, date) {
  const key = format(date, "yyyy-MM-dd");
  return completedDates.includes(key);
}

export { isSameDay, format };
