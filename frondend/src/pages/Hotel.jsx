import React from "react";
import { Link } from "react-router-dom";

export default function Hotel() {
  const hotelList = [
    { name: "Hotel A", address: "Alamat", page: "/HotelA", img: "/images/HotelA.jpeg" },
    { name: "Hotel B", address: "Alamat", page: "/HotelB", img: "/images/HotelB.jpeg" },
    { name: "Hotel C", address: "Alamat", page: "/HotelC", img: "/images/HotelC.jpg" },
    { name: "Hotel D", address: "Alamat", page: "/HotelD", img: "/images/HotelD.jpeg" },
  ];

  return (
    <div
      style={{
        paddingTop: "140px",
        paddingBottom: "40px",
        minHeight: "100vh",
        paddingLeft: "40px",
        paddingRight: "40px",

        background: `
          linear-gradient(135deg,
            rgba(60, 80, 255, 0.90),
            rgba(100, 120, 255, 0.85),
            rgba(180, 190, 255, 0.80)
          ),
          url('https://images.unsplash.com/photo-1501117716987-c8e1ecb21053?auto=format&fit=crop&w=1400&q=80')
        `,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="row g-4">

        {hotelList.map((hotel, index) => (
          <div key={index} className="col-12 col-md-6 col-lg-6">

            {/* 🔥 CARD DENGAN FULL BACKGROUND IMAGE */}
            <div
              className="hotel-card"
              style={{
                width: "100%",
                height: "360px", // ✔ ukuran card tetap
                borderRadius: "22px",
                overflow: "hidden",
                position: "relative",

                backgroundImage: `url(${hotel.img})`, // ✔ gambar sebagai background
                backgroundSize: "cover",
                backgroundPosition: "center",

                boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                transition: "0.3s ease",
              }}
            >

              {/* 🌑 GRADIENT AGAR TEKS TERLIHAT */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.70), rgba(0,0,0,0.20))",
                }}
              ></div>

              {/* 📌 KONTEN DI ATAS GAMBAR */}
              <div
                style={{
                  position: "absolute",
                  bottom: "25px",
                  width: "100%",
                  color: "white",
                  textAlign: "center",
                  padding: "0 20px",
                }}
              >
                <h4 className="fw-bold" style={{ fontSize: "24px" }}>
                  {hotel.name}
                </h4>

                <p style={{ fontSize: "16px", opacity: 0.9, marginBottom: "15px" }}>
                  {hotel.address}
                </p>

                <Link to={hotel.page}>
                  <button
                    style={{
                      width: "160px",
                      padding: "12px 0",
                      borderRadius: "12px",
                      background: "rgba(255,255,255,0.25)",
                      color: "white",
                      border: "1px solid rgba(255,255,255,0.6)",
                      backdropFilter: "blur(4px)",
                      cursor: "pointer",
                      fontWeight: 600,
                      transition: "0.25s ease-in-out",
                    }}
                    onMouseOver={(e) => (e.target.style.transform = "scale(1.07)")}
                    onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                  >
                    Cek
                  </button>
                </Link>
              </div>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}
