import { format, formatDistanceToNow } from 'date-fns';

export const formatDate = (date: Date | string) => {
  return format(new Date(date), 'MMM dd, yyyy');
};

export const formatDuration = (hours: number) => {
  if (hours < 1) return `${Math.round(hours * 60)} mins`;
  return `${hours} hours`;
};

export const formatPercentage = (value: number) => {
  return `${Math.round(value)}%`;
};

export const truncate = (str: string, length: number) => {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
};
