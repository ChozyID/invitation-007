export const formatShortDate = (iso: string) =>
  iso.slice(0, 10).split("-").reverse().join(".");

export const formatAccountNumber = (value: string) =>
  value.replace(/(\d{4})(?=\d)/g, "$1 ");
