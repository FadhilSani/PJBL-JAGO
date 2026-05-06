import React from "react";

export default function Fitur() {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        paddingTop: "120px",
        backgroundColor: "white",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "90%",
          borderRadius: "15px",
          backgroundColor: "#eef2ff",
          padding: "50px 80px", // ⬅️ lebih besar
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        {/* JUDUL */}
        <h2
          style={{
            fontWeight: "bold",
            marginBottom: "15px",
            fontSize: "26px", // ⬅️ diperbesar
          }}
        >
          Analisis Teks Ulasan Hotel
        </h2>

        {/* DESKRIPSI */}
        <p
          style={{
            marginBottom: "30px",
            fontSize: "17px", // ⬅️ diperbesar
            color: "#555",
            lineHeight: "1.6",
          }}
        >
          Masukkan ulasan hotel Anda ke dalam kolom di bawah ini, lalu klik
          tombol Analisis Teks untuk mengetahui sentimen.
        </p>

        {/* LABEL */}
        <label
          style={{
            fontWeight: "700",
            fontSize: "18px", // ⬅️ diperbesar
            marginBottom: "8px",
            display: "block",
          }}
        >
          Masukkan teks ulasan
        </label>

        {/* TEXTAREA */}
        <textarea
          placeholder="Contoh : Pelayanan sangat bagus ...."
          style={{
            width: "100%",
            height: "80px", // ⬅️ diperbesar
            padding: "18px", // ⬅️ padding lebih besar
            marginTop: "6px",
            borderRadius: "10px",
            border: "1px solid #bbb",
            fontSize: "16px", // ⬅️ diperbesar
            resize: "none",
          }}
        />

        {/* BUTTON */}
        <button
          style={{
            marginTop: "25px",
            backgroundColor: "#4C44C2",
            border: "none",
            padding: "14px 40px", // ⬅️ diperbesar
            color: "white",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "700",
            fontSize: "16px", // ⬅️ diperbesar
          }}
        >
          Analisis
        </button>

        {/* HASIL */}
        <div
          style={{
            marginTop: "30px",
            backgroundColor: "white",
            padding: "18px", // ⬅️ diperbesar
            borderRadius: "10px",
            border: "1px solid #ddd",
            color: "#555",
            fontSize: "16px", // ⬅️ diperbesar
            width: "100%",
          }}
        >
          Hasil Analisis...
        </div>
      </div>
    </div>
  );
}
