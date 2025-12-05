import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function HeroAdmin() {
  const [heroData, setHeroData] = useState({
    heading: "Matcha meets Protein",
    subtext: "A refreshing iced matcha latte with protein & glucomannan.",
    buttonText: "Buy Now",
    mediaSrc: "/product3.mp4",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const heroRef = doc(db, "landingPage", "hero");

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const docSnap = await getDoc(heroRef);
        if (docSnap.exists()) {
          setHeroData(docSnap.data());
        } 
        // Always stop loading even if doc doesn't exist
        setLoading(false);
      } catch (error) {
        console.error("Error fetching hero data:", error);
        setLoading(false);
      }
    };
    fetchHero();
  }, []);

  const handleChange = (e) => {
    setHeroData({ ...heroData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await setDoc(heroRef, heroData);
      alert("Hero section updated!");
    } catch (error) {
      console.error("Error saving hero data:", error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-white shadow rounded space-y-6">
      <h2 className="text-2xl font-bold">Edit Hero Section</h2>

      <div className="flex flex-col gap-4 max-w-lg">
        <label className="font-semibold">Heading</label>
        <input
          type="text"
          name="heading"
          value={heroData.heading}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />

        <label className="font-semibold">Subtext</label>
        <textarea
          name="subtext"
          value={heroData.subtext}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />

        <label className="font-semibold">Button Text</label>
        <input
          type="text"
          name="buttonText"
          value={heroData.buttonText}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />

        <label className="font-semibold">Media URL</label>
        <input
          type="text"
          name="mediaSrc"
          value={heroData.mediaSrc}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />

        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="mt-6 border-t pt-6">
        <h3 className="font-bold mb-2">Preview</h3>
        <div className="p-4 bg-gray-50 rounded shadow">
          <h1 className="text-3xl font-serif mb-2">{heroData.heading}</h1>
          <p className="mb-2">{heroData.subtext}</p>
          <button className="px-4 py-2 bg-white text-green-700 rounded shadow">
            {heroData.buttonText}
          </button>
          {heroData.mediaSrc &&
            (heroData.mediaSrc.endsWith(".mp4") ? (
              <video
                src={heroData.mediaSrc}
                autoPlay
                loop
                muted
                className="w-full mt-4 rounded"
              />
            ) : (
              <img
                src={heroData.mediaSrc}
                alt="Hero Preview"
                className="w-full mt-4 rounded"
              />
            ))}
        </div>
      </div>
    </div>
  );
}
