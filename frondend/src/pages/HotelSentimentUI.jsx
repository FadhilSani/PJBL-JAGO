import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../index.css";
// Penting: Pastikan Anda telah mengimpor Bootstrap (CDN atau paket) untuk menggunakan kelas 'container', 'row', dll.
// Dan pastikan Anda telah mengimpor Bootstrap Icons (misalnya, import 'bootstrap-icons/font/bootstrap-icons.css';)

export default function HotelSentimentUI() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reviewInput, setReviewInput] = useState("");
  const [sentiment, setSentiment] = useState(null);
  const [loading, setLoading] = useState(false);

  // Lexicon Words
  const baik_words = [
    "sangat ramah", "ramah sekali", "ramah banget", "keramahan", "keramahan staff", "staff ramah",
    "pegawai ramah", "karyawan ramah", "petugas ramah", "resepsionis ramah", "front office ramah",
    "security ramah", "housekeeping ramah", "baik", "sangat baik", "baik sekali", "baik banget",
    "sopanan", "sangat sopan", "santun", "sangat santun", "tulus", "bersahabat", "hangat", "penuh senyum",
    "ramah tamu", "ramah keluarga", "ramah anak", "hospitality bagus", "hospitality terbaik",
    "senyum ramah", "senyum", "senyum staff", "staff senyum", "welcome", "very welcome",
    "friendly service", "friendly staff", "humble", "staff humble", "baik hati",
    "karyawan baik hati", "pegawai baik", "petugas baik", "beretika", "beretika tinggi", "bijaksana",
    "ikhlas", "menyenangkan", "melayani dengan baik", "melayani dengan ramah",
    "pelayanan baik", "pelayanan sangat baik", "pelayanan ramah", "pelayanan sopan",
    "pelayanan memuaskan", "pelayanan bagus", "pelayanan terbaik",
    "service baik", "service bagus", "service mantap", "service memuaskan", "top service",
    "excellent service", "good hospitality", "good service", "best service", "service prima",
    "service istimewa", "terlayani dengan baik", "dilayani ramah", "dilayani sopan",
    "penyambutan ramah", "sambutan baik", "disambut dengan baik", "sambutan hangat",
    "pelayanan profesional", "staff profesional", "etika bagus", "etika baik", "adil",
    "melampaui harapan", "outstanding", "superb", "fantastis", "sempurna", "flawless",
    "remarkable", "highly recommended", "sangat direkomendasikan", "profesionalisme tinggi",
    "pelayanan cepat", "service cepat", "tanggap", "responsif", "respons cepat", "sigap", "sangat sigap",
    "cepat tanggap", "helpful", "supportive", "sangat membantu", "membantu sekali",
    "sangat supportive", "cekatan", "sangat cekatan", "profesional", "penanganan cepat",
    "ditangani dengan baik", "ditangani cepat", "dilayani dengan baik", "fast response",
    "call cepat respon", "ditangani langsung", "bantu cepat", "solutif", "solusi cepat",
    "solusi diberikan", "efisien", "sangat efisien", "luar biasa cepat", "proses mulus",
    "seamless", "tanpa hambatan", "inisiatif", "proaktif", "check in cepat",
    "check out cepat", "proses cepat", "tanpa ribet", "pelayanan tidak bertele-tele",
    "karyawan komunikatif", "komunikatif", "informasi jelas", "dijelaskan dengan jelas",
    "penjelasan sopan", "staff perhatian", "perhatian", "peduli tamu", "care",
    "caring staff", "caring service", "kooperatif", "sangat kooperatif", "pengertian",
    "staff pengertian", "karyawan pengertian", "petugas bertanggung jawab",
    "responsible staff", "helpdesk membantu", "customer service bagus", "cs ramah",
    "resepsionis profesional", "resepsionis informatif", "satpam membantu",
    "security membantu", "ada perhatian kecil", "gesture baik", "service detail",
    "detail oriented", "well served", "komunikasi lancar", "instruksi jelas",
    "penjelasan mendalam", "mengatasi masalah", "solusi jitu", "sangat nyaman",
    "nyaman", "nyaman sekali", "nyaman banget", "bersih", "sangat bersih",
    "rapih", "rapi", "modern", "mewah", "aman", "terawat", "homey", "relax",
    "tenang", "harga pas", "worth it", "harga terjangkau", "value for money",
    "murah", "akses mudah", "lokasi bagus", "strategis", "lengkap",
    "fasilitas lengkap", "kualitas tinggi", "high quality", "luxurious",
    "bersih cemerlang", "immaculate", "spotless", "rasa bintang lima",
    "makanan enak sekali", "makanan lezat", "kamar wangi", "kolam bagus",
    "view bagus", "pool bagus", "lokasi strategis", "check in 24 jam",
    "parkir luas", "room oke", "treatment spesial", "overall rekomended",
    "rekomended bgt", "worthes", "lumayan enak", "cocok untuk solo traveler",
    "cocok untuk wisatawan", "hotel favorit", "staff oke", "view indah",
    "pemandangan bagus", "fasilitas oke", "makan enak", "breakfast enak",
    "sarapan lengkap", "check in mudah", "check out mudah", "hotel nyaman",
    "kamar nyaman", "hotel bersih", "kamar bersih", "staff sigap",
    "staff helpful", "hotel menyenangkan", "friendly receptionist", "staf sigap",
    "makan enak bgt", "fasilitas memadai", "lokasi strategis nyaman",
    "hotel recommended", "recommended hotel", "lokasi dekat pusat kota",
    "staff fast response", "luas"
]

const cukup_words = [
    "cukup", "cukup baik", "cukup ramah", "cukup membantu", "cukup cepat", "cukup responsif",
    "cukup profesional", "cukup komunikatif", "cukup informatif", "lumayan", "lumayan cepat",
    "lumayan ramah", "lumayan membantu", "lumayan responsif", "terbilang cukup", "ya cukup",
    "memadai", "cukup memadai", "sedang-sedang saja", "agak baik", "agak lambat",
    "tidak terlalu cepat", "tidak terlalu buruk", "tidak terlalu istimewa",
    "pelayanan standar", "service standar", "biasa saja", "biasa", "biasa lah", "standar",
    "standar saja", "ok", "oke", "okelah", "ya oke", "ya lumayan", "cukup layak",
    "cukup sopan", "cukup komunikatif", "tidak buruk", "pelayanan cukup", "cukup tanggap",
    "lumayan tapi bisa ditingkatkan", "lumayan tapi kurang", "biasa tapi oke",
    "lumayan profesional", "lumayan sopan", "lumayan informatif", "pelayanan lumayan",
    "cukup perhatian", "cukup care", "lumayan respons", "lumayan bantuan",
    "biasa tapi layak", "cukup ramah tamu", "cukup komunikasi", "cukup jelas",
    "cukup bagus", "lumayan bagus", "cukup oke", "standar hotel", "acceptable",
    "tolerable", "sekadar memenuhi", "tidak mengecewakan", "bisa diterima",
    "memenuhi kriteria", "just fine", "passable", "sesuai ekspektasi",
    "cukup nyaman", "cukup bersih", "cukup enak", "cukup aman", "kualitas standar",
    "cukup lengkap", "lumayan nyaman", "lumayan oke", "memadai", "ok lah",
    "cukup menyenangkan", "tidak buruk tapi biasa"
]

const buruk_words = [
    "tidak ramah", "kurang ramah", "sangat tidak ramah", "ramah tapi cuek",
    "pelayanan buruk", "service buruk", "buruk", "sangat buruk", "buruk sekali",
    "kecewa", "sangat mengecewakan", "mengecewakan", "tidak memuaskan",
    "staff cuek", "pegawai cuek", "karyawan cuek", "acuh", "tidak peduli",
    "tidak sopan", "kurang sopan", "kasar", "pelayanan kasar", "sombong",
    "pelayanan sombong", "pegawai jutek", "staff jutek", "jutek", "tidak welcome",
    "tidak disambut", "disambut dingin", "sinis", "judes", "ketus", "tidak niat",
    "ignorant", "arogan", "unfriendly", "tidak beretika", "bermuka masam",
    "mencibir", "menyepelekan", "mengecewakan total", "tidak membantu",
    "tidak responsif", "tidak tanggap", "lambat", "pelayanan lambat",
    "sangat lambat", "proses lama", "pelayanan lama", "respon lama",
    "tidak ada respon", "no response", "slow response", "bad response",
    "dibiarkan menunggu", "menunggu lama", "delay pelayanan", "check in lama",
    "check out lama", "ditelantarkan", "abaikan tamu", "diabaikan", "ditolak",
    "ditolak mentah", "dilayani setengah hati", "tidak profesional",
    "unprofessional", "service jelek", "service sangat jelek",
    "staff tidak tanggap", "pegawai tidak tanggap", "penanganan buruk",
    "penanganan lama", "pelayanan di bawah standar", "jauh dari memuaskan",
    "sangat lambat sekali", "proses bertele-tele", "ribet", "gagal",
    "fail", "terrible service", "worst experience", "disaster",
    "slow processing", "tidak terlayani", "poor quality", "low quality",
    "informasi tidak jelas", "penjelasan tidak jelas", "membingungkan",
    "tidak informatif", "salah informasi", "miscommunication",
    "komunikasi buruk", "koordinasi buruk", "pelayanan tidak sesuai",
    "janji palsu", "komplain tidak ditangani", "komplain lama",
    "komplain diabaikan", "komplain tidak direspon", "solusi tidak ada",
    "tidak beri solusi", "tanpa solusi", "kurang perhatian",
    "kurang peduli", "pengabaian", "service error", "tidak jelas",
    "staff tidak ada", "staff hilang", "sulit dipanggil",
    "call tidak dijawab", "telepon tidak diangkat", "cs tidak membantu",
    "customer service buruk", "reception buruk", "housekeeping lama",
    "housekeeping tidak rapi", "housekeeping cuek", "security tidak ramah",
    "komunikasi buntu", "informasi salah", "misleading", "sulit dihubungi",
    "lepas tangan", "no accountability", "parah", "kotor", "bau",
    "bau tidak sedap", "berisik", "ribut", "bising", "tidak nyaman",
    "jelek", "sempit", "kasur keras", "lembab", "serangga", "kecoa",
    "nyamuk", "wifi lambat", "wifi jelek", "ac rusak", "air mati",
    "susah parkir", "lokasi buruk", "mahal", "overpriced", "ganggu",
    "overbook", "salah kamar", "salah data", "fasilitas rusak",
    "tidak berfungsi", "out of order", "sangat kotor", "jorok",
    "banyak debu", "banyak kuman", "unhygienic", "seedy", "run down",
    "berantakan", "bau apek", "stinky", "makanan tidak enak", "basi",
    "expired", "air panas mati", "kamar pengap", "tidak bersih",
    "tidak worth it", "kurang bersih", "kurang nyaman", "kecil", "resah",
    "air keruh", "handuk bau", "kolam kecil", "masalah check in",
    "masalah check out", "tidak sesuai harga", "tidak recom",
    "tidak direkomendasikan", "resepsionis tidak ramah",
    "tidak ada solusi", "toilet bau", "toilet kotor",
    "air tidak keluar", "ac tidak dingin","ac mati", "wifi lemot","wifi ngelag","wifi ngeleg","wifi eror", "lift rusak",
    "harga tidak sesuai", "gangguan suara", "kamar tidak nyaman",
    "tidak ada hot water", "fasilitas kurang"
]


  // Data Hotel
  const hotels = [
    {
      name: "POP! Hotel Timoho Yogyakarta",
      location: "Jl. Ipda Tut Harsono No.11, Muja Muju, Kec. Umbulharjo, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55165",
      img: "/images/HotelPOP.jpeg",
      link: "/HotelA"
    },
    {
      name: "All Nite & Day Hotel Yogyakarta",
      location: " Jl. Affandi No.17C, Klitren, Kec. Gondokusuman, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55222",
      img: "/images/HotelAll_Nite.webp",
      link: "/HotelB"
    },
    {
      name: "Front One Resort Jogja",
      location: "Jl. Ring Road Utara No.186, Ngringin, Mancasan Kidul, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55282",
      img: "/images/HotelFront.jpg",
      link: "/HotelC"
    },
    {
      name: "Sagan Heritage Hotel Yogyakarta",
      location: "Jl. Kartini No.4, Terban, Kec. Gondokusuman, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55223",
      img: "/images/HotelSagan.webp",
      link: "/HotelD"
    },
    {
      name: "Grand Orchid Hotel Jogja",
      location: "Jl. Laksda Adisucipto No.Km. 8, Nayan, Maguwoharjo, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55281",
      img: "/images/HotelGrand.jpg",
      link: "/HotelE"
    }
  ];

  const maxSlideIndex = hotels.length - 2;

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 400);
      }
    }
  }, []);

  const handlePredict = async () => {
  if (!reviewInput.trim()) return;
  setLoading(true);
  setSentiment(null);

  try {
    
    const response = await fetch("http://localhost:5000/api/review/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sentence: reviewInput })
    });

    const data = await response.json();
    let mlPrediction = data.prediction; 

    const text = reviewInput.toLowerCase();
    let score = { Baik: 0, Cukup: 0, Buruk: 0 };
    baik_words.forEach(word => { if (text.includes(word)) score.Baik += 1; });
    cukup_words.forEach(word => { if (text.includes(word)) score.Cukup += 1; });
    buruk_words.forEach(word => { if (text.includes(word)) score.Buruk += 1; });

   
    const maxLexScore = Math.max(score.Baik, score.Cukup, score.Buruk);
    let hybridPrediction = mlPrediction;
    if (maxLexScore > 0) {
      const winners = Object.keys(score).filter(k => score[k] === maxLexScore);
      if (winners.includes(mlPrediction)) hybridPrediction = mlPrediction;
      else hybridPrediction = winners[0];
    }

    setSentiment(hybridPrediction);

   
    await fetch("http://localhost:5000/api/review/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sentence: reviewInput,
        sentiment: hybridPrediction
      })
    });

    setTimeout(() => {
      document.querySelector("#sentiment-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);


  } catch (err) {
    console.error(err);
    alert("Terjadi kesalahan saat analisis.");
  } finally {
    setLoading(false);
  }
};


  const handleScroll = (id) => {
    const element = document.querySelector(id);
    if (element) {
      const yOffset = -75; 
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <div
        id="section-beranda"
        className="hero-beranda"
        style={{ backgroundImage: "url('/images/BGSS.jpg')" }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            Klasifikasi Ulasan Hotel Untuk Mendeteksi Kualitas Pelayanan Pelanggan Di Yogyakarta<br />Hotel
          </h1>
          <p className="hero-subtitle">
            Selamat datang di Aplikasi JAGO(Jogja Assesment based on Guest Opinions)! Temukan bagaimana ulasan hotel Anda dapat
            diklasifikasikan secara otomatis menjadi sentimen baik, cukup, atau buruk menggunakan model
            Machine Learning.
          </p>
          <div className="hero-buttons">
            <button
              className="btn-primary-custom hero-btn"
              onClick={() => handleScroll('#section-fitur')}
            >
              Mulai Analisis
            </button>
            <button
              className="btn-secondary-custom hero-btn"
              onClick={() => handleScroll('#section-tentang')}
            >
              Pelajari lebih lanjut
            </button>
          </div>
        </div>
      </div>

      {/* TENTANG SECTION */}
      <section id="section-tentang" className="section-tentang-wrapper py-5">
        <div className="container my-5">
          <div className="text-center mb-5">
            <h1 className="fw-bold section-title mt-2">JAGO (Jogja Assesment of Guest Opinions)</h1>
              <p
                className="text-secondary-color lead-text-tentang"
                style={{ fontSize: "1.25rem", fontWeight: "600" }} // opsional: ikut tebal h5
              >
                Aplikasi ini didukung oleh teknologi Machine Learning  yang dirancang khusus  untuk ulasan hotel dalam bahasa Indonesia .
              </p>
          </div>

          <div className="row justify-content-center g-4">
            <div className="col-lg-3 col-md-6">
              <div className="pillar-card pillar-card-1 h-100 p-4 shadow-sm">
                <i className="bi bi-cpu-fill pillar-icon"></i>
                <h5 className="fw-bold mt-3">Data</h5>
                <p className="text-secondary-color mb-0" style={{ fontSize: '0.9rem' }}>
                  Data yang digunakan pada aplikasi ini adalah 5 hotel, yaitu : All Nite & Day Hotel Yogyakarta, Front One Resort Jogja, Grand Orchid Hotel Yogyakarta, POP! Hotel Timoho Yogyakarta, Sagan Heritage Hotel Yogyakarta dan dilakukan dengan scraping data pada Google Maps.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="pillar-card pillar-card-2 h-100 p-4 shadow-sm">
                <i className="bi bi-tags-fill pillar-icon"></i>
                <h5 className="fw-bold mt-3"> Pre-processing </h5>
                <p className="text-secondary-color mb-0" style={{ fontSize: '0.9rem' }}>
                   Berikut beberapa tahapan yang dilakukan : Lowercase, Hapus URL, Normalisasi karakter berulang, Normalisasi slang, Hapus emoji, Hapus simbol & angka, Normalisasi whitespace, Tokenisasi, Hapus stopwords, Selective stemming, Filter token pendek, Satukan & rapikan spasi.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="pillar-card pillar-card-3 h-100 p-4 shadow-sm">
                <i className="bi bi-braces pillar-icon"></i>
                <h5 className="fw-bold mt-3">Tiga Kelas Sentimen</h5>
                <p className="text-secondary-color mb-0" style={{ fontSize: '0.9rem' }}>
                  Aplikasi ini menghasilkan klasifikasi sentimen dalam tiga kategori utama, yaitu Baik, Cukup, dan Buruk. Klasifikasi tersebut membantu memberikan gambaran yang lebih komprehensif mengenai kualitas pelayanan hotel berdasarkan opini pengguna.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="pillar-card pillar-card-4 h-100 p-4 shadow-sm">
                <i className="bi bi-house-door-fill pillar-icon"></i>
                <h5 className="fw-bold mt-3">Model</h5>
                <p className="text-secondary-color mb-0" style={{ fontSize: '0.9rem' }}>
                  Model Random Forest digunakan dalam sistem ini dan mencapai akurasi 96%, yang menunjukkan bahwa model mampu memberikan hasil prediksi yang sangat baik.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORD CLOUD SECTION */}
      <section id="section-wordcloud" className="section-wordcloud-wrapper pt-3 pb-5">
        <div className="container mt-2">

          <div className="text-center mb-3">
            <h2 className="fw-bold">Word Cloud</h2>
            <p className="text-secondary" style={{ fontSize: "1.05rem" }}>
              Visualisasi kata-kata yang paling sering muncul dalam ulasan hotel.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-10 col-md-11 text-center">
              <img
                src="/images/wordcloud.png"
                alt="Word Cloud Sentimen"
                className="img-fluid rounded shadow"
                style={{
                  maxHeight: "800px",
                  width: "100%",
                  objectFit: "contain"
                }}
              />
            </div>
          </div>

        </div>
      </section>


     {/* HOTEL SECTION */}
      <div id="section-hotel" className="container my-5 py-5">
        <h1 className="fw-bold mb-5 text-center section-title">Daftar Hotel</h1>
        <div className="hotel-slider-wrapper">
          <button
            className="slider-btn slider-btn-left"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
          >
            &lt;
          </button>
          <div className="hotel-slider">
            <div
              className="hotel-slider-track"
              style={{ transform: `translateX(-${currentIndex * 50}%)` }}
            >
              {hotels.map((hotel, index) => (
                <div key={index} className="hotel-slide-card">
                  <div className="hotel-card shadow-lg">
                    <img src={hotel.img} alt={hotel.name} />
                    <div className="hotel-card-overlay">
                      <div className="hotel-card-title">{hotel.name}</div>
                      <div className="hotel-card-location">{hotel.location}</div>
                    </div>
                    <Link to={hotel.link}>
                      <button className="shadow-lg">Lihat Detail</button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button
            className="slider-btn slider-btn-right"
            disabled={currentIndex >= maxSlideIndex}
            onClick={() => setCurrentIndex((prev) => Math.min(prev + 1, maxSlideIndex))}
          >
            &gt;
          </button>
        </div>
      </div>

      <div id="section-fitur" className="container my-5 py-5">
        <h1 className="fw-bold text-center mb-3 section-title">Fitur Analisis Kualitas Pelayanan Hotel</h1>
        <p className="text-center mb-5 text-secondary-color">
          Masukkan ulasan hotel Anda di bawah ini untuk melihat hasil klasifikasi sentimen otomatis.
        </p>

        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="card p-4 p-md-5 shadow-lg card-fitur-main">
              <textarea
                className="form-control review-textarea"
                placeholder="Contoh: Kamar bersih dan AC dingin, tapi sarapan pagi kurang variatif dan antrian panjang."
                rows="5"
                value={reviewInput}
                onChange={(e) => setReviewInput(e.target.value)}
              />
              
              <div className="text-center mt-4">
                <button
                  className="btn-analyze btn-primary-custom w-100 w-md-75"
                  onClick={handlePredict}
                  disabled={loading || !reviewInput.trim()}
                >
                  {loading ? (
                      <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Menganalisis...
                      </>
                  ) : "Analisis Sekarang"}
                </button>
              </div>
            </div>
          </div>
        </div>
 
        {/* HASIL */}
        {sentiment && (
          <div
            style={{
              marginTop: "40px",
              display: "flex",
              justifyContent: "center",
              animation: "fadeIn 0.5s ease",
            }}
          >
            <div
              style={{
                width: "90%",
                maxWidth: "700px",
                background: "white",
                padding: "30px",
                borderRadius: "20px",
                boxShadow:
                  "0 8px 20px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.05)",
                borderLeft: `12px solid ${
                  sentiment.toLowerCase() === "baik"
                    ? "#20e57a"
                    : sentiment.toLowerCase() === "cukup"
                    ? "#ffda36"
                    : "#ff5a5a"
                }`,
                textAlign: "center",
                transform: "scale(1)",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              {/* JUDUL DI DALAM BOX */}
              <h3
                style={{
                  marginBottom: "20px",
                  fontWeight: "700",
                  fontSize: "24px",
                  color: "#333",
                }}
              >
                Kualitas Pelayanan Pelanggan :
              </h3>

              {/* EMOJI */}
              <div
                style={{
                  fontSize: "60px",
                  marginBottom: "15px",
                  filter: "drop-shadow(0px 3px 6px rgba(0,0,0,0.15))",
                }}
              >
                {sentiment === "Baik" && (
                  <i className="bi bi-emoji-sunglasses-fill" style={{ color: "#28c76f" }}></i>
                )}
                {sentiment === "Cukup" && (
                  <i className="bi bi-emoji-neutral-fill" style={{ color: "#ffcc00" }}></i>
                )}
                {sentiment === "Buruk" && (
                  <i className="bi bi-emoji-frown-fill" style={{ color: "#ff4d4f" }}></i>
                )}
              </div>

              {/* LABEL SENTIMEN */}
              <span
                className="fw-bold"
                style={{
                  fontSize: "26px",
                  padding: "10px 25px",
                  borderRadius: "12px",
                  color: "white",
                  background:
                    sentiment.toLowerCase() === "baik"
                      ? "linear-gradient(135deg, #2fe87a, #13c463)"
                      : sentiment.toLowerCase() === "cukup"
                      ? "linear-gradient(135deg, #ffdd44, #ffb300)"
                      : "linear-gradient(135deg, #ff6b6b, #ff3030)",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                }}
              >
                {sentiment}
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
