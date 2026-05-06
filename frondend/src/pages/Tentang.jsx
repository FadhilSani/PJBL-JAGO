import React from "react";
import Logo from "../assets/JAGO.png";

export default function Tentang() {
  return (
    <div className="container-fluid" style={{ marginTop: "120px" }}>
      <h2 className="fw-bold text-center mb-5">Tentang</h2>

      <div className="row g-0 align-items-start">

        {/* ===========================
            KIRI — CARD 1 & CARD 2
        ============================ */}
        <div className="col-md-7 px-0" style={{ paddingLeft: "20px" }}>

          {/* CARD 1 */}
          <div
            className="card shadow-sm mb-4"
            style={{
              borderRadius: "16px",
              background: "#EEF3FF",
              padding: "25px",
              width: "95%"
            }}
          >
            <h5 className="fw-bold">Tujuan Proyek</h5>
            <p className="mt-2" style={{ fontSize: "15px" }}>
              Proyek ini bertujuan membantu pengguna memahami sentimen ulasan hotel
              dengan cepat dan akurat menggunakan teknologi pemrosesan bahasa alami
              dan machine learning.
            </p>
          </div>

          {/* CARD 2 */}
          <div
            className="card shadow-sm"
            style={{
              borderRadius: "16px",
              background: "#F5F8FF",
              padding: "25px",
              width: "95%",
              minHeight: "230px"
            }}
          >
            <h5 className="fw-bold">Bagaimana Cara Kerjanya?</h5>
            <p className="mt-2" style={{ fontSize: "15px" }}>
              Ulasan hotel akan dianalisis dan diklasifikasikan menjadi sentimen
              <b> Baik</b>, <b>Cukup</b>, atau <b>Buruk</b> secara otomatis. Hal ini
              memudahkan pengguna memahami tren opini tanpa harus membaca satu per satu
              secara manual.
            </p>

            {/* BADGE ROW */}
            <div className="d-flex gap-2 mt-3">
              <span
                className="badge px-3 py-2"
                style={{ background: "#2ecc71", color: "white", fontSize: "14px" }}
              >
                Baik
              </span>

              <span
                className="badge px-3 py-2"
                style={{ background: "#f1c40f", color: "white", fontSize: "14px" }}
              >
                Cukup
              </span>

              <span
                className="badge px-3 py-2"
                style={{ background: "#e74c3c", color: "white", fontSize: "14px" }}
              >
                Buruk
              </span>
            </div>
          </div>
        </div>

        {/* ===========================
            KANAN — GAMBAR
        ============================ */}
        <div className="col-md-5 px-0" style={{ paddingRight: "20px" }}>
          <div
            className="shadow-sm"
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              width: "100%",
            }}
          >
            <img
              src={Logo}  // GANTI DENGAN PATH GAMBAR KAMU
              alt="Logo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
