import { format, parseISO, differenceInSeconds, startOfDay, endOfDay } from 'date-fns';

export const formatDuration = (seconds: number): string => {
  if (seconds < 60) {
    return `${Math.round(seconds)}s`;
  } else if (seconds < 3600) {
    const minutes = Math.round(seconds / 60);
    return `${minutes}m`;
  } else {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.round((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  }
};

export const formatTimestamp = (timestamp: string): string => {
  try {
    const date = parseISO(timestamp);
    return format(date, 'MMM dd, yyyy HH:mm:ss');
  } catch (error) {
    return timestamp;
  }
};

export const formatDate = (timestamp: string): string => {
  try {
    const date = parseISO(timestamp);
    return format(date, 'MMM dd, yyyy');
  } catch (error) {
    return timestamp;
  }
};

export const formatTime = (timestamp: string): string => {
  try {
    const date = parseISO(timestamp);
    return format(date, 'HH:mm:ss');
  } catch (error) {
    return timestamp;
  }
};

export const getTimeRange = (startDate: Date, endDate: Date) => {
  return {
    start: startOfDay(startDate),
    end: endOfDay(endDate)
  };
};

export const isWithinTimeRange = (timestamp: string, start: Date, end: Date): boolean => {
  try {
    const date = parseISO(timestamp);
    return date >= start && date <= end;
  } catch (error) {
    return false;
  }
};
