import headerBgImage from "../assets/jpeg-optimizer_medical-banner-with-doctor-holding-stethoscope.jpg";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import SEO from "../Components/SEO";
import Xray from "./Xray";
import Ultrasound from "./Ultrasound";
import Pharmacy from "./Pharmacy";
import Laboratory from "./Laboratory";

function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const headerImage = `url(${headerBgImage}), linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5))`;
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div>
      <SEO
        title={t("seo_services_title")}
        description={t("seo_services_description")}
        keywords={t("seo_services_keywords")}
      />

      <div
        className="flex items-center justify-center h-60"
        style={{
          backgroundImage: headerImage,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundBlendMode: "overlay",
        }}
      >
        <div className="flex flex-col">
          <h1 className="text-5xl p-5 text-white uppercase">{t("Services")}</h1>
          <div className="flex items-center space-x-4 text-white justify-center">
            <p className="cursor-pointer" onClick={() => navigate("/")}>
              {t("Home")}
            </p>
            <p className="text-xl">/</p>
            <p className="cursor-pointer">{t("Services")}</p>
          </div>
        </div>
      </div>

      <Laboratory />

      <Xray />

      <Ultrasound />

      <Pharmacy />
    </div>
  );
}

export default Services;
