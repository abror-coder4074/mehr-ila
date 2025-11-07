import React, { useState } from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import Logo from "../public/aaa.png"
import Tel from "../public/tella-removebg-preview.png"

const translations = {
  UZ: {
    title: "Mehr Ila",
    description: "Ijtimoiy marketplace, insoniylik va qo‘llab‑quvvatlash platformasi.",
    slogan: "“Har bir xaridingiz bilan sen kimningdir hayotini yaxshilashga yordam berasan!”",
    download: "Xoziroq Yuklab oling",
  },
  RU: {
    title: "Мехр Ила",
    description: "Социальный маркетплейс, платформа человечности и поддержки.",
    slogan: "«Каждая ваша покупка помогает улучшить чью-то жизнь!»",
    download: "Скачать сейчас",
  },
  EN: {
    title: "Mehr Ila",
    description: "Social marketplace, a platform for humanity and support.",
    slogan: "“With every purchase, you help improve someone's life!”",
    download: "Download Now",
  },
};

const App = () => {
  const [language, setLanguage] = useState("UZ");

  const t = translations[language]; 

  return (
    <section className="bg-green-500 min-h-screen flex flex-col px-6">
      <div className="flex justify-between items-center py-4 max-w-6xl mx-auto w-full">
        <img src={Logo}
         alt=""
         className="w-35 rounded-[500px] " />
        <div className="text-white text-2xl font-bold ">
        </div>

        <div className="flex gap-3">
          {["UZ", "RU", "EN"].map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-3 py-1 rounded transition ${language === lang
                  ? "bg-white text-green-600 font-bold"
                  : "bg-white/20 text-white hover:bg-white/40"
                }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-10 mx-auto mt-10">
        <div className="flex-1 text-white">
          <h1 className="text-4xl md:text-7xl font-bold mb-4">{t.title}</h1>
          <p className="text-white/80 text-xl mb-6">{t.description}</p>
          <p className="text-xl mb-6">{t.slogan}</p>
          <h3 className="text-xl mb-4">{t.download}</h3>
          <div className="flex flex-wrap gap-4">
            <a href="https://play.google.com/store/apps/details?id=uz.unpt.mehr_ila" className="bg-white/20 text-white px-4 py-2 rounded flex items-center gap-2">
              <FaGooglePlay /> Google Play
            </a>
            <a href="#" className="bg-white/20 text-white px-4 py-2 rounded flex items-center gap-2">
              <FaApple /> App Store
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <img
            src={Tel}
            alt="App Mockup"
            className="w-full max-w-sm "
          />
        </div>
      </div>
    </section>
  );
};

export default App;
