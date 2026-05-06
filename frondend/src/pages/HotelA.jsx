import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function HotelA() {
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState({ baik: 0, cukup: 0, buruk: 0 });

  const hotelName = "POP! Hotel Timoho Yogyakarta";
  const manualRating = 4.2; // masukkan bintang secara manual

  useEffect(() => {
    fetch(`http://localhost:5000/api/hotels/${hotelName}`)
      .then((res) => res.json())
      .then((data) => {
        setReviews(data);

        // ===========================
        // HITUNG SUMMARY SENTIMEN
        // ===========================
        const count = { baik: 0, cukup: 0, buruk: 0 };
        data.forEach((r) => {
          count[r.sentiment]++;
        });

        const total = data.length || 1;
        setSummary({
          baik: Math.round((count.baik / total) * 100),
          cukup: Math.round((count.cukup / total) * 100),
          buruk: Math.round((count.buruk / total) * 100),
        });
      });
  }, []);

  const sentimentColor = {
    baik: "#28c76f",
    cukup: "#ffcc00",
    buruk: "#ff4d4f",
  };

  return (
    <div style={{ paddingTop: "120px", maxWidth: "900px", margin: "0 auto" }}>
      {/* =======================
          NAMA HOTEL + BINTANG MANUAL
      ========================== */}
      <h1 className="fw-bold">{hotelName}</h1>

      <div style={{ fontSize: "20px", marginTop: "10px" }}>
        ⭐ {manualRating} / 5.0
      </div>

      <p style={{ color: "gray", marginTop: "5px" }}>
        Jl. Ipda Tut Harsono No.11, Muja Muju, Kec. Umbulharjo, Kota Yogyakarta,
        Daerah Istimewa Yogyakarta 55165
      </p>

      {/* =======================
          SUMMARY SENTIMEN
      ========================== */}
      <div style={{ marginTop: "35px" }}>
        <h3 className="fw-bold">Ringkasan Ulasan</h3>

        <div style={{ display: "flex", gap: "25px", marginTop: "20px" }}>
          {["baik", "cukup", "buruk"].map((key) => (
            <div
              key={key}
              style={{
                flex: 1,
                background: sentimentColor[key],
                padding: "20px",
                borderRadius: "15px",
                color: "white",
                textAlign: "center",
              }}
            >
              <h4>{key.charAt(0).toUpperCase() + key.slice(1)}</h4>
              <div style={{ fontSize: "28px", fontWeight: "bold" }}>
                {summary[key]}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =======================
          DAFTAR ULASAN (MAX 10)
      ========================== */}
      <div style={{ marginTop: "50px" }}>
        <h3 className="fw-bold">Kualitas Pelayanan Hotel</h3>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {reviews.slice(0, 10).map((r, index) => (
            <div
              key={index}
              style={{
                padding: "20px",
                borderRadius: "15px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                borderLeft: `8px solid ${sentimentColor[r.sentiment]}`,
                background: "white",
              }}
            >
              <p style={{ margin: 0, fontSize: "16px" }}>{r.text}</p>

              <div
                style={{
                  marginTop: "10px",
                  color: sentimentColor[r.sentiment],
                  fontWeight: "bold",
                  textTransform: "capitalize",
                }}
              >
                Sentimen: {r.sentiment}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =======================
          BUTTON KEMBALI
      ========================== */}
      <div style={{ marginTop: "50px", textAlign: "center" }}>
        <Link to="/">
          <button
            style={{
              background: "#007bff",
              border: "none",
              padding: "12px 25px",
              borderRadius: "10px",
              color: "white",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
            }}
          >
            ⬅ Kembali ke Beranda
          </button>
        </Link>
      </div>

      <div style={{ height: "80px" }}></div>
    </div>
  );
}
