import React, { useState, useEffect } from "react";
import Logo from "../assets/Ljgo.png";
import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Efek untuk mengubah state scrolled saat pengguna menggulir halaman
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup function
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* CSS LANGSUNG DITANAM (Inline CSS pada JSX untuk kemudahan implementasi) */}
      <style>{`
        /* PRIMARY COLOR: #007bff (Biru Laut) */
        /* SECONDARY COLOR: #6d28d9 (Ungu) */
        
        .custom-navbar {
          background-color: #ffffff;
          height: 75px; /* Ketinggian standar */
          display: flex;
          align-items: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          transition: all 0.4s ease-in-out;
          z-index: 999;
        }

        /* Efek saat discroll (sedikit lebih ramping) */
        .custom-navbar.scrolled {
          height: 65px;
          box-shadow: 0 2px 15px rgba(0,0,0,0.15);
        }

        /* LOGO STYLES */
        .navbar-logo {
            width: 120px; /* Ukuran logo disesuaikan */
            height: 120px;
            object-fit: contain;
            margin-top: -20px; /* Dikurangi dari -35px */
            margin-bottom: -20px; /* Dikurangi dari -35px */
            transition: all 0.4s ease;
        }

        .navbar-logo.scrolled {
            width: 100px; /* Logo lebih kecil saat discroll */
            height: 100px;
            margin-top: -15px;
            margin-bottom: -15px;
        }

        .navbar-logo:hover {
            transform: scale(1.05);
        }

        /* FONT MENU — PREMIUM */
        .nav-menu-item {
          font-family: 'Poppins', sans-serif;
          letter-spacing: 0.5px;
          font-size: 0.95rem; /* Sedikit lebih kecil agar lebih rapi */
          font-weight: 600;
          position: relative;
          padding: 8px 0px; /* Padding diatur ulang */
          color: #1f2937 !important;  
          transition: 0.3s ease;
          text-transform: uppercase;
          cursor: pointer;
        }

        /* HOVER EFEK */
        .nav-menu-item:hover {
          color: #007bff !important; /* Ganti warna hover ke Biru Primer */
          transform: none; /* Hilangkan transform Y agar lebih elegan */
        }
        
        /* UNDERLINE ANIMASI */
        .nav-menu-item::after {
          content: "";
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          bottom: 0px; /* Naikkan sedikit dari -4px */
          width: 0%;
          height: 3px;
          background: #007bff; /* Ganti warna underline ke Biru Primer */
          border-radius: 3px;
          transition: width 0.3s ease;
        }

        .nav-menu-item:hover::after {
          width: 70%; /* Dibuat sedikit lebih lebar */
        }

        /* ACTIVE LINK EFFECT (untuk memberikan visual link yang sedang aktif) */
        .nav-menu-item.active {
          color: #007bff !important;
        }
        .nav-menu-item.active::after {
          width: 70%;
          background: #007bff;
        }

        /* TOGGLER MOBILE - Gunakan warna ungu sebagai aksen */
        .navbar-toggler {
          border: none;
        }

        .navbar-toggler:focus {
          box-shadow: none;
          outline: none;
        }

        .navbar-toggler-icon {
          background-image: url("data:image/svg+xml;charset=utf8,%3Csvg viewBox='0 0 30 30'
          xmlns='http://www.w3.org/2000/svg'%3E%3Cpath stroke='rgba(0, 123, 255, 0.8)' stroke-width='2' stroke-linecap='round'
          stroke-miterlimit='10' d='M4 7h22M4 15h22M4 23h22'/ %3E%3C/svg%3E"); /* Warna ikon Biru */
        }

        /* MOBILE MENU BREAKPOINT */
        @media (max-width: 991.98px) {
            .custom-navbar {
                height: 60px;
                box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            }
            .navbar-logo, .navbar-logo.scrolled {
                width: 100px;
                height: 100px;
                margin-top: -20px;
                margin-bottom: -20px;
            }
            .navbar-collapse {
                background-color: #ffffff;
                padding: 10px 20px;
                border-radius: 0 0 10px 10px;
                box-shadow: 0 10px 10px rgba(0,0,0,0.05);
            }
            .nav-menu-item {
                font-size: 1rem;
                padding: 10px 0;
            }
            .nav-menu-item::after {
                left: 0;
                transform: none;
                bottom: 0px;
            }
            .nav-menu-item:hover::after, .nav-menu-item.active::after {
                width: 40px; /* Underline pendek di mobile */
                left: 0;
            }
        }
      `}</style>

      <nav className={`navbar navbar-expand-lg fixed-top custom-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-fluid mx-3 mx-lg-5"> {/* Menambah margin horizontal untuk tampilan lebih rapi */}

          {/* LOGO */}
          <div className="d-flex align-items-center">
            <Link to="/">
              <img
                src={Logo}
                alt="Logo"
                className={`navbar-logo ${scrolled ? 'scrolled' : ''}`}
              />
            </Link>
          </div>

          {/* TOGGLER MOBILE */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
            aria-controls="menu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* MENU */}
          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

              {/* Beranda */}
              <li className="nav-item mx-lg-3">
                <ScrollLink
                  className="nav-link nav-menu-item"
                  to="section-beranda"
                  smooth={true}
                  duration={600}
                  spy={true} // Untuk menandai link yang sedang aktif
                  activeClass="active" // Kelas yang ditambahkan saat aktif
                  offset={-75} // Sesuaikan dengan tinggi navbar saat tidak discroll
                >
                  Beranda
                </ScrollLink>
              </li>

              {/* Tentang */}
              <li className="nav-item mx-lg-3">
                <ScrollLink
                  className="nav-link nav-menu-item"
                  to="section-tentang"
                  smooth={true}
                  duration={600}
                  spy={true}
                  activeClass="active"
                  offset={-75} 
                >
                  Tentang
                </ScrollLink>
              </li>

              {/* Hotel */}
              <li className="nav-item mx-lg-3">
                <ScrollLink
                  className="nav-link nav-menu-item"
                  to="section-hotel"
                  smooth={true}
                  duration={600}
                  spy={true}
                  activeClass="active"
                  offset={-75}
                >
                  Hotel
                </ScrollLink>
              </li>

              {/* Fitur */}
              <li className="nav-item mx-lg-3">
                <ScrollLink
                  className="nav-link nav-menu-item"
                  to="section-fitur"
                  smooth={true}
                  duration={600}
                  spy={true}
                  activeClass="active"
                  offset={-75}
                >
                  Fitur
                </ScrollLink>
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </>
  );
}