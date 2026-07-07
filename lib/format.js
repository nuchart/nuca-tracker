/**
 * Mengubah format YYYY-MM-DD menjadi DD/MM/YYYY
 * Contoh:
 * 2026-07-01 -> 01/07/2026
 */
export function formatApiDate(dateString) {
  if (!dateString) return "";

  const [year, month, day] = dateString.split("-");

  return `${day}/${month}/${year}`;
}

/**
 * Mengubah format DD/MM/YYYY menjadi YYYY-MM-DD
 * Digunakan untuk value input type="date"
 *
 * Contoh:
 * 01/07/2026 -> 2026-07-01
 */
export function formatInputDate(dateString) {
  if (!dateString) return "";

  const [day, month, year] = dateString.split("/");

  return `${year}-${month}-${day}`;
}

/**
 * Format tanggal agar enak dibaca user
 * Contoh:
 * 01/07/2026 -> 1 Juli 2026
 */
export function formatDisplayDate(dateString) {
  if (!dateString) return "";

  const [day, month, year] = dateString.split("/");

  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
}