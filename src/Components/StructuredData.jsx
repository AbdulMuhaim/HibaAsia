import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const StructuredData = () => {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: isArabic ? "مجموعة هبة آسيا الصحية" : "Hiba Asia Healthcare Group",
    alternateName: isArabic
      ? "مجمع هبة آسيا الطبي"
      : "Hiba Asia Medical Center",
    image: "https://hibaasia.care/src/assets/RAHATKOM.png",
    "@id": "https://hibaasia.care/",
    url: "https://hibaasia.care/",
    telephone: "+9660545961777",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: isArabic
        ? "الوزيرية، حي مدائن الفهد"
        : "Al-Wazeeriyah, Mada'en Al-Fahad Dist.",
      addressLocality: "Jeddah",
      addressRegion: "Makkah",
      postalCode: "22343",
      addressCountry: "SA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 21.4638,
      longitude: 39.2421,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: [
      // Add social links if available
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default StructuredData;
