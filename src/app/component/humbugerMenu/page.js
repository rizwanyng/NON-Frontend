"use client";
import React, { useEffect } from "react";
import Link from "next/link";

export default function HumbugerMenu() {
  useEffect(() => {
    const buttons = document.querySelectorAll(".submenu-toggle");

    const handleClick = (event) => {
      const button = event.currentTarget;
      const targetSelector = button.getAttribute("data-target");
      const target = document.querySelector(targetSelector);

      if (!target) return; // Avoid errors if target is not found

      // Close all other open submenus
      document.querySelectorAll(".submenu").forEach((sub) => {
        if (sub !== target) {
          sub.classList.remove("show");
        }
      });

      // Toggle the clicked submenu
      target.classList.toggle("show");
    };

    buttons.forEach((button) => {
      button.addEventListener("click", handleClick);
    });

    // Cleanup on unmount
    return () => {
      buttons.forEach((button) => {
        button.removeEventListener("click", handleClick);
      });
    };
  }, []);

  return (
    <div
      class="offcanvas offcanvas-start"
      tabindex="-1"
      id="mainmenuoff"
      aria-labelledby="mainmenuoffLabel"
    >
      <div class="offcanvas-header bg-brown border-bottom">
        <button
          type="button"
          class="btn-close text-white"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>

      <div class="offcanvas-body px-3 pt-3">
        <ul class="navbar-nav">
          <li class="nav-item mb-2">
            <button
              class="btn w-100 text-start d-flex justify-content-between align-items-center submenu-toggle"
              data-target="#submenuFarm"
            >
              Soil to Fork <i class="fas fa-chevron-down"></i>
            </button>
            <ul
              class="list-unstyled bgLighter-submenu ps-3 ms-2 mt-2 collapse submenu"
              id="submenuFarm"
            >
              <li>
                <Link class="nav-link py-1" href="/form-to-fork">
                  Full Basket
                </Link>
              </li>
              <li>
                <Link class="nav-link py-1" href="/form-to-fork">
                  Veggies Basket
                </Link>
              </li>
            </ul>
          </li>

          <li class="nav-item mb-2">
            <button
              class="btn w-100 text-start d-flex justify-content-between align-items-center submenu-toggle"
              data-target="#submenuKitchen"
            >
              Kitchen Gardens <i class="fas fa-chevron-down"></i>
            </button>
            <ul
              class="list-unstyled bgLighter-submenu ps-3 ms-2 mt-2 collapse submenu"
              id="submenuKitchen"
            >
              <li>
                <Link class="nav-link py-1" href="/kitchen-garden">
                  3-Month Package
                </Link>
              </li>
              <li>
                <Link class="nav-link py-1" href="/kitchen-garden">
                  6-Month Package
                </Link>
              </li>
              <li>
                <Link class="nav-link py-1" href="/kitchen-garden">
                  12-Month Package
                </Link>
              </li>
            </ul>
          </li>

          <li class="nav-item mb-2">
            <button
              class="btn w-100 text-start d-flex justify-content-between align-items-center submenu-toggle"
              data-target="#submenuShop"
            >
              Shop <i class="fas fa-chevron-down"></i>
            </button>
            <ul
              class="list-unstyled bgLighter-submenu ps-3 ms-2 mt-2 collapse submenu"
              id="submenuShop"
            >
              {/* <li>
                <Link class="nav-link py-1" href="#">
                  Vegetables
                </Link>
              </li> */}
              <li>
                <Link class="nav-link py-1" href="https://its-natural-or-nothing.myshopify.com/collections/grains" target="_blank">
                  Grains
                </Link>
              </li>
              <li>
                <Link class="nav-link py-1" href="https://its-natural-or-nothing.myshopify.com/collections/superfoods" target="_blank">
                  Superfoods
                </Link>
              </li>
              <li>
                <Link class="nav-link py-1" href="https://its-natural-or-nothing.myshopify.com/collections/agri-inputs" target="_blank">
                  Agri-Inputs
                </Link>
              </li>
            </ul>
          </li>

          <li class="nav-item mb-2">
            <button
              class="btn w-100 text-start d-flex justify-content-between align-items-center submenu-toggle"
              data-target="#submenuAbout"
            >
             Our Story  <i class="fas fa-chevron-down"></i>
            </button>
            <ul
              class="list-unstyled bgLighter-submenu ps-3 ms-2 mt-2 collapse submenu"
              id="submenuAbout"
            >
              <li>
                <Link class="nav-link py-1" href="/about-us">
                  About us
                </Link>
              </li>
              <li>
                <Link class="nav-link py-1" href="/parivartan">
                  Parivartan
                </Link>
              </li>
              <li>
                <Link class="nav-link py-1" href="/offline-presence">
                  Offline Presence
                </Link>
              </li>
              <li>
                <Link class="nav-link py-1" href="/enquire-customer">
                  Enquire
                </Link>
              </li>
            </ul>
          </li>
          
        </ul>
      </div>
    </div>
  );
}
