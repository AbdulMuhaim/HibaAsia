import React, { useState } from "react";
import tabbyImage from "../assets/pandora_payment_tabby.png";
import diabetes from "../assets/hand-holding-blood-glucose-meter-measuring-blood-sugar-background-is-stethoscope-chart-file-2-972x625.jpg";
import digestive from "../assets/Week-1-Digestive-Issues-Among-Children.jpeg";
import liver from "../assets/intro-1666128692.jpg";
import thyroid from "../assets/thyroid-conditions-hero-image.jpg";
import gynec from "../assets/uLtoIrow0J4lRpCrGJ6AO2Qh4eKmNTZz65BKI1Cf.jpg";
import hairfall from "../assets/womans-hand-grabs-missing-hair-brush-isolated-white-background-hair-that-has-fall.webp";
import roaccutane from "../assets/DAILY_BLOG_BANNER_-_IMAGE_vaishnavi_5.webp";
import teethCleaning from "../assets/ascent-dental-care-blog-header-46.jpg";
import xray from "../assets/ccwellu-image-069.avif";
import orthodontics from "../assets/Orthodontic2.jpg";
import rootCanal from "../assets/5ea9be9e1dc3904f703bf1e4_rootcanal.jpg";
import rootCanal2 from "../assets/shutterstock_1530279239-1-1024x682.webp";
import porcelain from "../assets/dental-crowns-after2.jpg";
import porcelain2 from "../assets/root-canal-com.jpg";
import porcelain3 from "../assets/643e25fa0c6754817ec50aba_Root Canals.webp";
import zincron from "../assets/tooth-bridge.jpg";
import zincronRootCanal from "../assets/Dental-Crowns.jpg";
import smile from "../assets/Gummy-smile-before-and-after-2.jpg";
import aroundEye from "../assets/6410154796dd6d82f67127d6_Smooth skin with botox - blue eyes.jpg";
import sweatness from "../assets/botox-units-hyperhidrosis-featured.webp";
import coldPeeling from "../assets/Amelan-Peel-Cost-in-Riyadh-scaled.webp";
import lipAndeyebrow from "../assets/lighten-eyebrows-at-home-1.jpg";
import faceAndeyebrow from "../assets/Woman with finished brow lamination .jpg";
import faceAndeyebrowAndcleansing from "../assets/deep-1024x514.jpg";
import faceAndeyebrowAndcleansingAndcarbonlaser from "../assets/Asset-2-100-2-1024x577.jpg";
import scarcuttingwithplasmaanddermapen from "../assets/dermapen-nedir.jpg";
import fractionalSession from "../assets/big-85050.webp";
import fractionalSessionAndPlasma from "../assets/Laser-Rusurfacing-1000x500-1.webp";
import plasmaHairSession from "../assets/hair-plasma-session-img005.jpg";
import faceAndarmpitAndbikini from "../assets/shutterstock_2198034647-jpg.webp";
import fullBody from "../assets/understanding-laser-hair-removal-on-the-penis-featured.webp";
import fullBodyAndCleansing from "../assets/woman-spending-time-spa-with-face-mask-treatment_23-2149871949.jpg";
import injection from "../assets/microneedling-vs-prp-featured.webp";
import dAndB12 from "../assets/vitamin-b12-d3.jpg";
import d from "../assets/GettyImages-1353696938-87c756ec5a4446f7940e1253c9bfa8b6.webp";
import b12 from "../assets/vitamin-b-12.webp";
import anemia from "../assets/1683522154Photo by  - 2023-05-08T103222.webp";
import growthDelay from "../assets/66a2346b7c8c43a4ba24a240_child-short-stature-checkup (1).jpg";
import obesity from "../assets/Childhood Obesity Causes, Consequences, and Prevention.jpg";
import diabeticChild from "../assets/shutterstock_2018568812_ecm8yrC.jpeg";
import child from "../assets/child-health-check-up-package_image.jpg";
import underWeight from "../assets/childs-feet-on-a-scale-1024x683.jpg";
import { useTranslation } from "react-i18next";

const HealthCheckupPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const { t } = useTranslation();

  // Data array for dynamic rendering
  const packagesData = [
    {
      title: "HEALTH PACKAGES",
      category: "HEALTH PACKAGES",
      items: [
        {
          name: "Diabetes Package",
          descriptionKey: "diabetes_desc",
          price: "SAR 145 + VAT",
          image: diabetes,
        },
        {
          name: "Digestive System Package",
          descriptionKey: "digestive_desc",
          price: "SAR 245 + VAT",
          image: digestive,
        },
        {
          name: "Comprehensive Liver Package",
          descriptionKey: "liver_desc",
          price: "SAR 145 + VAT",
          image: liver,
        },
        {
          name: "Thyroid Package",
          descriptionKey: "thyroid_desc",
          price: "SAR 155 + VAT",
          image: thyroid,
        },
      ],
    },
    {
      title: "CHILD HEALTH PACKAGES",
      category: "CHILD HEALTH PACKAGES",
      items: [
        {
          name: "Anemic Children",
          descriptionKey: "anemic_desc",
          price: "SAR 199 + VAT",
          image: anemia,
        },
        {
          name: "Child Health",
          descriptionKey: "child_desc",
          price: "SAR 199 + VAT",
          image: child,
        },
        {
          name: "Children Obesity",
          descriptionKey: "obesity_desc",
          price: "SAR 90 + VAT",
          image: obesity,
        },
        {
          name: "Diabetic Family Child",
          descriptionKey: "diabetic_child_desc",
          price: "SAR 145 + VAT",
          image: diabeticChild,
        },
        {
          name: "Growth Delay",
          descriptionKey: "growth_desc",
          price: "SAR 394 + VAT",
          image: growthDelay,
        },
        {
          name: "Underweight Children",
          descriptionKey: "underweight_desc",
          price: "SAR 320 + VAT",
          image: underWeight,
        },
      ],
    },
    {
      title: "WOMENS PACKAGES",
      category: "WOMENS PACKAGES",
      items: [
        {
          name: "Gyne Follow-Up Package",
          descriptionKey: "gyne_desc",
          price: "SAR 145 + VAT",
          image: gynec,
        },
        {
          name: "Hair Fall Package",
          descriptionKey: "hairfall_desc",
          price: "SAR 375 + VAT",
          image: hairfall,
        },
        {
          name: "Roaccutane Package",
          descriptionKey: "roaccutane_desc",
          price: "SAR 225 + VAT",
          image: roaccutane,
        },
      ],
    },
    // {
    //   title: "DENTAL OFFERS",
    //   category: "DENTAL OFFERS",
    //   items: [
    //     {
    //       name: "Cleaning & Polishing",
    //       descriptionKey: "cleaning_desc",
    //       price: "SAR 89 + VAT",
    //       image: teethCleaning,
    //     },
    //     {
    //       name: "Treatment Plan + Panorama Xray, + Cephalometric Xray",
    //       descriptionKey: "xray_desc",
    //       price: "SAR 150 + VAT",
    //       image: xray,
    //     },
    //     {
    //       name: "Orthodontics",
    //       descriptionKey: "orthodontics_desc",
    //       price: "SAR 3499 + VAT",
    //       image: orthodontics,
    //     },
    //     {
    //       name: "Root Canal Treatment Anterior",
    //       descriptionKey: "rootcanal_desc",
    //       price: "SAR 299 + VAT",
    //       image: rootCanal,
    //     },
    //     {
    //       name: "Root Canal Treatment Posterior",
    //       descriptionKey: "rootcanal2_desc",
    //       price: "SAR 499 + VAT",
    //       image: rootCanal2,
    //     },
    //     {
    //       name: "1 unit Porcelain",
    //       descriptionKey: "porcelain_desc",
    //       price: "SAR 299 + VAT",
    //       image: porcelain,
    //     },
    //     {
    //       name: "Root Canal Treatment with Porcelain Anterior",
    //       descriptionKey: "porcelain2_desc",
    //       price: "SAR 549 + VAT",
    //       image: porcelain2,
    //     },
    //     {
    //       name: "Root Canal Treatment with Porcelain Posterior",
    //       descriptionKey: "porcelain3_desc",
    //       price: "SAR 649 + VAT",
    //       image: porcelain3,
    //     },
    //     {
    //       name: "1 unit Zircon",
    //       descriptionKey: "zircon_desc",
    //       price: "SAR 499 + VAT",
    //       image: zincron,
    //     },
    //     {
    //       name: "Root Canal Treatment with Zircon Anterior",
    //       descriptionKey: "zircon_root_desc",
    //       price: "SAR 799 + VAT",
    //       image: zincronRootCanal,
    //     },
    //   ],
    // },
    {
      title: "DERMATOLOGY & COSMATOLOGY OFFERS",
      category: "DERMATOLOGY & COSMATOLOGY OFFERS",
      items: [
        {
          name: "Botox for gummy smile or nose",
          descriptionKey: "botox_smile_desc",
          price: "SAR 245 + VAT",
          image: smile,
        },
        {
          name: "Botox for face or around the eyes + eyebrow bleaching",
          descriptionKey: "botox_eyes_desc",
          price: "SAR 645 + VAT",
          image: aroundEye,
        },
        {
          name: "Botox for sweating",
          descriptionKey: "botox_sweat_desc",
          price: "SAR 1097 + VAT",
          image: sweatness,
        },
        {
          name: "Cold Peeling",
          descriptionKey: "peeling_desc",
          price: "SAR 395 + VAT",
          image: coldPeeling,
        },
        {
          name: "Lip Lightening or Eyebrow Bleaching",
          descriptionKey: "lip_desc",
          price: "SAR 72 + VAT",
          image: lipAndeyebrow,
        },
        {
          name: "Face & Eyebrow Bleaching",
          descriptionKey: "face_eyebrow_desc",
          price: "SAR 122 + VAT",
          image: faceAndeyebrow,
        },
        {
          name: "Face & Eyebrow Bleaching + Deep Skin Cleansing",
          descriptionKey: "face_cleansing_desc",
          price: "SAR 196 + VAT",
          image: faceAndeyebrowAndcleansing,
        },
        {
          name: "Face & Eyebrow Bleaching + Deep Skin Cleansing + Carbon Laser",
          descriptionKey: "carbon_laser_desc",
          price: "SAR 255 + VAT",
          image: faceAndeyebrowAndcleansingAndcarbonlaser,
        },
        {
          name: "Scar cutting session with classic plasma With dermapen",
          descriptionKey: "scar_desc",
          price: "SAR 297 + VAT",
          image: scarcuttingwithplasmaanddermapen,
        },
        {
          name: "Fractional session for face",
          descriptionKey: "fractional_desc",
          price: "SAR 199 + VAT",
          image: fractionalSession,
        },
        {
          name: "Fractional session for face + plasma",
          descriptionKey: "fractional_plasma_desc",
          price: "SAR 297 + VAT",
          image: fractionalSessionAndPlasma,
        },
        {
          name: "Plasma session for hair + 3 mesotherapy for hair",
          descriptionKey: "plasma_hair_desc",
          price: "SAR 497 + VAT",
          image: plasmaHairSession,
        },
        {
          name: "Face, Armpit or bikini laser session with touch-ups",
          descriptionKey: "laser_session_desc",
          price: "SAR 99 + VAT",
          image: faceAndarmpitAndbikini,
        },
        {
          name: "Full body laser session with touch-ups and free deep skin cleansing",
          descriptionKey: "full_body_desc",
          price: "SAR 199 + VAT",
          image: fullBody,
        },
        {
          name: "5 full body laser session with touch-ups + face & eyebrow bleaching + deep skin cleansing",
          descriptionKey: "five_session_desc",
          price: "SAR 999 + VAT",
          image: fullBodyAndCleansing,
        },
        {
          name: "Classic plasma injection session for face or hair with Dermapen",
          descriptionKey: "plasma_injection_desc",
          price: "SAR 150 + VAT",
          image: injection,
        },
      ],
    },
    {
      title: "VITAMIN PACKAGES",
      category: "VITAMIN PACKAGES",
      items: [
        {
          name: "Vitamin D + Vitamin B12",
          descriptionKey: "vitamin_db12_desc",
          price: "SAR 150 + VAT",
          image: dAndB12,
        },
        {
          name: "Vitamin D",
          descriptionKey: "vitamin_d_desc",
          price: "SAR 90 + VAT",
          image: d,
        },
        {
          name: "Vitamin B12",
          descriptionKey: "vitamin_b12_desc",
          price: "SAR 90 + VAT",
          image: b12,
        },
      ],
    },
  ];

  // Filter data based on selected category
  const filteredData =
    selectedCategory === ""
      ? packagesData
      : packagesData.filter((section) => section.category === selectedCategory);



  return (
    <div className="flex justify-center mt-6">
      <div className="flex flex-wrap p-3 sm:py-10 sm:px-16 max-w-[1315px] w-full">
        {/* Sidebar */}
        <div className="w-full md:w-1/4 px-4 mb-8 md:mb-0">
          <div className="mb-4">
            <label
              htmlFor="category"
              className="block text-sm font-semibold text-gray-700 mb-1"
            >
              {t(`Categories`)}
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full border border-gray-300 p-2 text-slate-500 rounded text-sm"
            >
              <option value="">{t(`All Category`)}</option>
              <option value="DENTAL OFFERS">{t("DENTAL OFFERS")}</option>
              <option value="DERMATOLOGY & COSMATOLOGY OFFERS">
                {t("DERMATOLOGY & COSMATOLOGY OFFERS")}
              </option>
              <option value="CHILD HEALTH PACKAGES">
                {t("CHILD HEALTH PACKAGES")}
              </option>
              <option value="HEALTH PACKAGES">{t("HEALTH PACKAGES")}</option>
              <option value="WOMENS PACKAGES">{t("WOMENS PACKAGES")}</option>
              <option value="VITAMIN PACKAGES">{t("VITAMIN PACKAGES")}</option>
            </select>
          </div>
          <div className="mb-4">
            <label
              htmlFor="branches"
              className="block text-sm font-semibold text-gray-700 mb-1"
            >
              {t(`Branches`)}
            </label>
            <select
              id="branches"
              className="w-full border border-gray-300 text-slate-500 p-2 rounded text-sm"
            >
              <option value="">{t(`All Branches`)}</option>
              <option value="">{t(`Al-Wazeeriyah`)}</option>
              <option value="">{t(`Al-Sanabel`)}</option>
              <option value="">{t(`Al-Zahra`)}</option>
            </select>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full md:w-3/4 px-4">
          {filteredData.map((section, index) => (
            <div key={index} className="mb-12">
              <h1 className="text-2xl font-bold text-center md:text-left mb-4 font-Tahoma opacity-90">
                {t(section.title)}
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {section.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white shadow-lg rounded-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
                  >
                    <img
                      src={item.image}
                      alt={t(item.name)}
                      className="w-full h-36 object-cover"
                    />
                    <div className="p-4 flex flex-col h-[calc(100%-9rem)]">
                      <div>
                        <h2 className="text-lg font-bold text-[#1c648f] mb-2">
                          {t(item.name)}
                        </h2>
                        <p className="text-xs text-gray-600 mb-3">
                          {t(item.descriptionKey)}
                        </p>
                        <p className="text-red-600 font-bold text-right mb-3 text-sm">
                          {item.price}
                        </p>
                      </div>
                      {/* Bottom Section */}
                      <div className="mt-auto">
                        <hr className="border-t border-gray-200 mb-3" />
                        <div className="flex items-center justify-end">
                          {/* <img
                            src={tabbyImage}
                            alt="Payment Options"
                            className="w-12 h-auto"
                          /> */}

                          <a
                            href="tel:+966545961777"
                            className="bg-gradient-to-r from-[#1c648f] to-[#02999c] hover:bg-gradient-to-r hover:from-[#02999c] hover:to-[#1c648f] text-white font-medium py-1.5 px-4 rounded-lg text-xs inline-block"
                          >
                            {t("Book Now")}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthCheckupPage;
