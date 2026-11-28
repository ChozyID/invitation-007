// ─────────────────────────────────────────────────────────────
//  WEDDING DATA — satu-satunya file yang perlu diubah untuk klien.
//  Semua section membaca data dari sini.
// ─────────────────────────────────────────────────────────────

export const wedding = {
  meta: {
    title: "The Wedding of Pria & Wanita",
    description:
      "Undangan pernikahan Pria & Wanita — Sabtu, 12 Juni 2027 di Semarang.",
  },

  couple: {
    groom: {
      nickname: "Pria",
      fullName: "Pengantin Pria",
      childOrder: "Putra pertama",
      father: "Bapak Pengantin Pria",
      mother: "Ibu Pengantin Pria",
      instagram: "@pria",
      photo: "/images/couple/groom.webp",
    },
    bride: {
      nickname: "Wanita",
      fullName: "Pengantin Wanita",
      childOrder: "Putri pertama",
      father: "Bapak Pengantin Wanita",
      mother: "Ibu Pengantin Wanita",
      instagram: "@wanita",
      photo: "/images/couple/bride.webp",
    },
  },

  date: {
    iso: "2027-06-12T08:00:00+07:00",
    display: "Sabtu, 12 Juni 2027",
  },

  location: "Semarang, Jawa Tengah",

  events: [
    {
      id: "akad",
      title: "Akad Nikah",
      date: "Sabtu, 12 Juni 2027",
      time: "08.00 – 10.00 WIB",
      start: "2027-06-12T08:00:00+07:00",
      end: "2027-06-12T10:00:00+07:00",
      venue: "Masjid Agung Jawa Tengah",
      address:
        "Jl. Gajah Raya, Sambirejo, Gayamsari, Kota Semarang, Jawa Tengah 50166",
      mapsUrl: "https://maps.app.goo.gl/jYDhMFVUyZEU53wH8",
    },
    {
      id: "resepsi",
      title: "Resepsi",
      date: "Sabtu, 12 Juni 2027",
      time: "11.00 – 14.00 WIB",
      start: "2027-06-12T11:00:00+07:00",
      end: "2027-06-12T14:00:00+07:00",
      venue: "Masjid Agung Jawa Tengah",
      address:
        "Jl. Gajah Raya, Sambirejo, Gayamsari, Kota Semarang, Jawa Tengah 50166",
      mapsUrl: "https://maps.app.goo.gl/jYDhMFVUyZEU53wH8",
    },
  ],

  verse: {
    text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    source: "QS. Ar-Rum: 21",
  },

  gallery: [
    { src: "/images/gallery/gallery-1.webp", alt: "Foto pengantin 1" },
    { src: "/images/gallery/gallery-2.webp", alt: "Foto pengantin 2" },
    { src: "/images/gallery/gallery-3.webp", alt: "Foto pengantin 3" },
    { src: "/images/gallery/gallery-4.webp", alt: "Foto pengantin 4" },
    { src: "/images/gallery/gallery-5.webp", alt: "Foto pengantin 5" },
  ],

  gift: {
    banks: [
      {
        bank: "BANK",
        accountNumber: "1234567890",
        accountName: "Pengantin Pria",
      },
      {
        bank: "BANK",
        accountNumber: "0987654321",
        accountName: "Pengantin Wanita",
      },
    ],
  },

  guest: {
    fallbackName: "Bapak/Ibu/Saudara/i",
  },

  media: {
    cover: "/images/couple/couple.webp",
  },
};

export default wedding;
