"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import ToastMessage from "../../Utils/ToastMessage";
import { useRouter } from "next/navigation";

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  let token = null;
  if (typeof window !== "undefined") {
    token = localStorage.getItem("token");
  }
  useEffect(() => {
    setMounted(true);
    if (token) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, [token]);
  if (!mounted) {
    return null; // Prevents rendering on the server side
  }
  // Function to handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    ToastMessage.Success("You have been logged out successfully.");
    router.push("/login");
  };
  return (
    <header className="headerMain">
      <div className="container">
        <nav className="navbar navbar-expand-md">
          <Link className="navbar-brand" href="/">
            <img src="../assets/images/NON-Logo-colored.png" alt="" />
            {/* <span className="logo-tagline">The way nature truly intended</span> */}
          </Link>
          {/* <button
            className="btn d-block d-md-none"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#mainmenuoff"
            aria-controls="mainmenuoff"
          >
            <div className="hamburger primary-color" id="hamburger">
              <div className="line"></div>
              <div className="line"></div>
              <div className="line"></div>
            </div>
          </button> */}
          <div
            className="collapse navbar-collapse justify-content-center"
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav gap-3">
              <li className="nav-item">
                <Link className="nav-link" href="/form-to-fork">
                   Soil to Fork
                </Link>
              </li>
               <li className="nav-item">
                <Link className="nav-link" href="/kitchen-garden">
                   Kitchen Gardens
                </Link>
              </li>
              {/* <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  id="farmDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Soil to Fork<i className="fas fa-chevron-down fs-12 ms-2"></i>
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" href="/form-to-fork">
                      Full Basket
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/form-to-fork">
                      Veggies Basket
                    </Link>
                  </li>
                </ul>
              </li> */}
              {/* <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  id="kitchenDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Kitchen Gardens
                  <i className="fas fa-chevron-down fs-12 ms-2"></i>
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" href="/kitchen-garden">
                      3-Month Package
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/kitchen-garden">
                      6-Month Package
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/kitchen-garden">
                      12-Month Package
                    </Link>
                  </li>
                </ul>
              </li> */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  id="shopDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Shop<i className="fas fa-chevron-down fs-12 ms-2"></i>
                </a>
                <ul className="dropdown-menu">
                  {/* <li>
                    <Link className="dropdown-item" href="#">
                      Vegetables
                    </Link>
                  </li> */}
                  <li>
                    <Link className="dropdown-item" href="https://its-natural-or-nothing.myshopify.com/collections/grains" target="_blank">
                      Grains
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="https://its-natural-or-nothing.myshopify.com/collections/superfoods" target="_blank">
                      Superfoods
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="https://its-natural-or-nothing.myshopify.com/collections/agri-inputs" target="_blank">
                      Agri-Inputs
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  id="storyDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Our Story <i className="fas fa-chevron-down fs-12 ms-2"></i>
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" href="/about-us">
                      About us
                    </Link>
                  </li>

                  <li>
                    <Link className="dropdown-item" href="/parivartan">
                      Parivartan
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/offline-presence">
                      Offline Presence
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/enquire-customer">
                      Enquire
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          <div className="d-flex align-items-center gap-md-3 gap-2 profilemenu">

            <Link
              className="btn contactBtn d-none d-md-flex"
              href="/enquire-customer"
            >
              Contact Us
            </Link>

            {isLoggedIn ? (
              <div>
                <li className="nav-item dropdown list-unstyled">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    id="userDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <i className="fa-solid fa-user fs-24 primary-color"></i>
                  </a>
                  <ul
                    className="dropdown-menu"
                    aria-labelledby="userDropdown"
                  >
                    <li>
                      <Link className="dropdown-item" href="/profile">
                        My Profile
                      </Link>
                    </li>
                    <li onClick={handleLogout} className="primary-color cursor-pointer">
                      <a className="dropdown-item"> Logout</a>
                    </li>
                  </ul>
                </li>
              </div>
            ) : (
              <Link href="/login">
                <i class="fa-solid fa-user fs-24 primary-color"></i>
              </Link>
            )}
            <button
              className="btn d-block d-md-none"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#mainmenuoff"
              aria-controls="mainmenuoff"
            >
              <div className="hamburger primary-color" id="hamburger">
                <div className="line"></div>
                <div className="line"></div>
                <div className="line"></div>
              </div>
            </button>
          </div>

        </nav>
      </div>
    </header>
  );
}
