"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "../layouts/Header/page";
import Footer from "../layouts/Footer/page";
import HumburgerMenu from "../component/humbugerMenu/page";
import ChangePassword from "../component/change-password/page";
import ChangeProfile from "../component/change-profile/page";
import PurchasePlan from "../component/purchase-plan/page";
import ManageAddress from "../component/manage-address/page";
import KitchenGardenPlan from "../component/purchase-plan/kitechen-garden-plan";
import ToastMessage from "../Utils/ToastMessage";
export default function Profile() {

  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      ToastMessage.Error("You are not logged in. Please login to continue.");
      router.push("/login");
    }
  }, [router]);
  return (
    <>
      <Header />
      <main>
        <section class="profileherosection">
          <div class="container">
            <h1 class="text-center text-white">My Account</h1>
          </div>
        </section>

        <section class="profilesetting homeplans py-4">
          <div class="container">
            <div class="row">
              <div class="col-lg-4">
                <ul
                  class="nav nav-tabs justify-content-start mb-4 gap-3 flex-wrap border-0 flex-lg-column flex-md-row flex-column"
                  id="planTabs"
                  role="tablist"
                >
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link profiletabs active"
                      id="profile-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#profile"
                      type="button"
                      role="tab"
                    >
                      <div class="d-flex gap-lg-4 gap-2 align-items-center">
                        <div class="icon">
                          <img
                            class="img-fluid"
                            src="../assets/images/profile/profile-settings.svg"
                            alt="settings"
                          />
                        </div>
                        <span class="profilebtns fw-medium fs-20">Profile</span>
                      </div>
                    </button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link profiletabs"
                      id="mysubscription-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#mysubscription"
                      type="button"
                      role="tab"
                    >
                      <div class="d-flex gap-lg-4 gap-2 align-items-center">
                        <div class="icon">
                          <img
                            class="img-fluid"
                            src="../assets/images/profile/subscription-plan.svg"
                            alt="subscription"
                          />
                        </div>
                        <span class="profilebtns fw-medium fs-20">
                          My Subscription
                        </span>
                      </div>
                    </button>
                  </li>

                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link profiletabs"
                      id="kitchenGarden-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#kitchenGarden"
                      type="button"
                      role="tab"
                    >
                      <div class="d-flex gap-lg-4 gap-2 align-items-center">
                        <div class="icon">
                          <img
                            class="img-fluid"
                            src="../assets/images/profile/subscription-plan.svg"
                            alt="subscription"
                          />
                        </div>
                        <span class="profilebtns fw-medium fs-20">
                          Kitchen Garden
                        </span>
                      </div>
                    </button>
                  </li>

                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link profiletabs"
                      id="manageAddress-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#manageAddress"
                      type="button"
                      role="tab"
                    >
                      <div class="d-flex gap-lg-4 gap-2 align-items-center">
                        <div class="icon">
                          <img
                            class="img-fluid"
                            src="../assets/images/profile/profile-settings.svg"
                            alt="subscription"
                          />
                        </div>
                        <span class="profilebtns fw-medium fs-20">
                          Manage Address
                        </span>
                      </div>
                    </button>
                  </li>

                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link profiletabs"
                      id="changepass-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#changepass"
                      type="button"
                      role="tab"
                    >
                      <div class="d-flex gap-lg-4 gap-2 align-items-center">
                        <div class="icon">
                          <img
                            class="img-fluid"
                            src="../assets/images/profile/password.svg"
                            alt="password"
                          />
                        </div>
                        <span class="profilebtns fw-medium fs-20">
                          Change Password
                        </span>
                      </div>
                    </button>
                  </li>
                </ul>
              </div>
              <div class="col-lg-8">
                <div class="tab-content" id="planTabsContent">
                  <ChangeProfile />

            
                  <PurchasePlan />
                  <KitchenGardenPlan />

                  <ManageAddress />
                 
                  <ChangePassword />
                </div>
              </div>
            </div>
          </div>
        </section>

        <HumburgerMenu />
      </main>
      <Footer />
    </>
  );
}
