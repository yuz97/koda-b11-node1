const fs = require("node:fs");
const path = require("node:path");
// const os = require("os");

const playlist = [
    {
        artist: "Avril Lavigne",
        songs: [
            "complicated",
            "I'm with You",
            "My Happy Ending",
            "What the Hell",
            "You Broke Me Too",
        ],
    },
    {
        artist: "Noah",
        songs: [
            "Separuh Aku",
            "Hidup Untukmu,Mati Tanpamu",
            "Tak Lagi Sama",
            "Bintang di Surga",
            "Khayalan Tingkat Tinggi",
        ],
    },
    {
        artist: "Geisha",
        songs: [
            "Karena Kamu",
            "Lumpuhkan Ingatanku",
            "Cinta dan Benci",
            "Jika Cinta Dia",
            "Takkan Pernah Ada",
        ],
    },
    {
        artist: "Afghan",
        songs: [
            "Jodoh Pasti Bertemu",
            "Ku Dengannya Kau Dengan Dia",
            "Bukan Cinta Biasa",
            "Percayalah",
            " Untukmu Aku Bertahan",
        ],
    },
    {
        artist: "The Chainsmokers",
        songs: [
            "Closer",
            "Something just like this",
            "don't let me down",
            "paris",
            "roses",
        ],
    },
    {
        artist: "Lorde's",
        songs: [
            "Royals", "Team", "Ribs", "Green Light", "Solar Power"
        ],
    },
    {
        artist: "Wali Band",
        songs: [
            "Cari jodoh",
            "Baik baik sayang",
            "Yank",
            "Aku Bukan Bang Toyib",
            "Dik",
        ],
    },
    {
        artist: "Tulus",
        songs: [
            "Teh Hijau",
            "Hati-hati di Jalan",
            "Monokrom",
            "Jatuh Suka",
            "Sepatu",
        ],
    },
    {
        artist: "Raim Laode",
        songs: [
            "Komang",
            "Lesung Pipi",
            "Bersenja Gurau",
            "Iqro",
            "Dunia yang nanti",
        ],
    },
    {
        artist: "Rizky Febian",
        songs: [
            "Hingga tua bersama",
            "Terlukis indah",
            "Alamak",
            "Bermuara",
            "Adu Pandang",
        ],
    },
    {
        artist: "Mahalini",
        songs: [
            "Sial",
            "Sisa Rasa",
            "Bawa Dia Kembali",
            "Mati-matian",
            "Bohongi Hati",
        ],
    },
    {
        artist: "Justin Beiber",
        songs: [
            "Sorry",
            "What do you mean?",
            "Love your self",
            "never say never",
            "one time",
        ],
    },
    {
        artist: "SIA",
        songs: [
            "Chandelier",
            "Unstoppable",
            "Titanium",
            "Dusk till dawn",
            "Snowman",
        ],
    },
    {
        artist: "One Direction",
        songs: [
            "One thing", "18", "Kiss You", "Story of my life", "Night Changes"
        ],
    },
    {
        artist: "Zayn Malik",
        songs: [
            "Pillowtalk",
            "eyes closed",
            "i dont wanna live forever",
            "heaven baby",
            "dusk till dawn",
        ],
    },
];

const folderPath = path.join(__dirname, "daftar-musik"); //buat folder

const filePath = path.join(__dirname, "daftar-musik.txt"); //buat file langsung

let lagu = [
];

// fs.mkdirSync(folderPath, { recursive: true }); recursive =>  berfungsi untuk menjalankan operasi file atau folder secara berulang hingga ke dalam subdirektori dan file di dalamnya
if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
}

playlist.forEach((item) => {
    const artistName = item.artist;

    item.songs.forEach((song) => {
        const filename = `${artistName} - ${song}.mp3`;
        const filePath = path.join(folderPath, filename);
        // console.log(filePath);

        lagu.push(filename);

        fs.writeFile(filePath, `${filename}`, (err) => {
            if (err) {
                console.log("gagal membuat daftar musik", filename);
            } else {
                console.log("berhasil membuat", filename);
            }
        });
    });
});

fs.writeFileSync(filePath, lagu.join("\n"));
