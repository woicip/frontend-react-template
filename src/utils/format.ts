import dayjs from "dayjs";

export const formatDate = (date: string, format: string = 'DD MMM YYYY HH:mm:ss') => {
  return dayjs(date).format(format)
}

export const getDate = (date: string) => {
  return dayjs(date).format('YYYY-MM-DD')
}

export const getTime = (date: string) => {
  return dayjs(date).format('HH:mm:ss')
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
  }).format(amount);
}

export function formatRupiah(amount?: number): string {
  if (!amount) return "Rp 0"
  if (typeof amount === "string") return `Rp ${Number(amount)?.toLocaleString()}`

  return amount ? `Rp ${Number(amount)?.toLocaleString()}` : "Rp 0"
}

export function formatNumber(amount: number | undefined): string {
  return typeof amount === "number" ? Number(amount)?.toLocaleString() : "0";
}

export function formatFileSize(bytes: number) {
  if (bytes === 0) return "0 Bytes";

  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));

  return `${parseFloat((bytes / Math.pow(1024, i)).toFixed(2))} ${sizes[i]}`;
}

export const minutesToMs = (minutes: number) => minutes * 60 * 1000;

export function formatCapitalized(str: string) {
  return str.toLocaleLowerCase().charAt(0).toUpperCase() + str.toLowerCase().slice(1);
}