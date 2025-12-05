import React, { useState, useEffect } from "react";
import { db } from "../../firebase"; // Firestore
import { doc, getDoc, setDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function BenefitsAdmin() {
  const [benefitsData, setBenefitsData] = useState({
    title: "Why Choose Us",
    features: [
      { title: "More Taste", desc: "Finest matcha, creamy and smooth.", icon: "more.jpg" },
      { title: "More Caffeine", desc: "85mg of caffeine per serving.", icon: "more2.jpg" },
      { title: "More Weight Loss", desc: "With glucomannan for fullness.", icon: "more1.jpg" },
      { title: "No Added Sugar", desc: "95% less sugar than other lattes.", icon: "more3.jpg" },
      { title: "Boost Energy", desc: "Start your day right with energy.", icon: "more4.jpg" },
      { title: "Rich Antioxidants", desc: "Protects cells from damage.", icon: "more5.jpg" },
    ],
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const benefitsRef = doc(db, "landingPage", "benefits");
  const storage = getStorage();

  // Fetch data from Firestore
  useEffect(() => {
    const fetchData = async () => {
      const docSnap = await getDoc(benefitsRef);
      if (docSnap.exists()) setBenefitsData(docSnap.data());
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleTitleChange = (e) => {
    setBenefitsData({ ...benefitsData, title: e.target.value });
  };

  const handleFeatureChange = (index, field, value) => {
    const updatedFeatures = [...benefitsData.features];
    updatedFeatures[index][field] = value;
    setBenefitsData({ ...benefitsData, features: updatedFeatures });
  };

  // Upload icon image to Firebase Storage
  const handleFileUpload = async (index, file) => {
    if (!file) return;
    try {
      const storageRef = ref(storage, `benefits/${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      handleFeatureChange(index, "icon", url);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Failed to upload image.");
    }
  };

  // ✅ Add a new feature item
  const handleAddFeature = () => {
    const newFeature = { title: "New Feature", desc: "Description here...", icon: "" };
    setBenefitsData({
      ...benefitsData,
      features: [...benefitsData.features, newFeature],
    });
  };

  // ✅ Delete a feature item
  const handleDeleteFeature = (index) => {
    const updated = benefitsData.features.filter((_, i) => i !== index);
    setBenefitsData({ ...benefitsData, features: updated });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await setDoc(benefitsRef, benefitsData);
      alert("Benefits section updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to save data.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-white shadow rounded space-y-6">
      <h2 className="text-2xl font-bold">Edit Benefits Section</h2>

      <div className="flex flex-col gap-4 max-w-xl">
        {/* Section Title */}
        <label className="font-semibold">Title</label>
        <input
          type="text"
          value={benefitsData.title}
          onChange={handleTitleChange}
          className="border p-2 rounded w-full"
        />

        {/* Features */}
        <h3 className="font-semibold mt-4">Features</h3>
        {benefitsData.features.map((f, i) => (
          <div key={i} className="border p-4 rounded space-y-2 relative">
            <button
              onClick={() => handleDeleteFeature(i)}
              className="absolute top-2 right-2 text-red-500 font-bold"
              title="Delete feature"
            >
              ✕
            </button>

            <label className="font-semibold">Feature Title</label>
            <input
              type="text"
              value={f.title}
              onChange={(e) => handleFeatureChange(i, "title", e.target.value)}
              className="border p-2 rounded w-full"
            />

            <label className="font-semibold">Description</label>
            <textarea
              value={f.desc}
              onChange={(e) => handleFeatureChange(i, "desc", e.target.value)}
              className="border p-2 rounded w-full"
            />

            <label className="font-semibold">Icon URL / Upload</label>
            <input
              type="text"
              value={f.icon}
              onChange={(e) => handleFeatureChange(i, "icon", e.target.value)}
              className="border p-2 rounded w-full mb-2"
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileUpload(i, e.target.files[0])}
              className="border p-1 rounded w-full"
            />

            {f.icon && (
              <div className="mt-2 w-20 h-20 rounded-full overflow-hidden shadow-md">
                <img src={f.icon} alt={f.title} className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        ))}

        {/* ✅ Add New Feature Button */}
        <button
          onClick={handleAddFeature}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Add New Feature
        </button>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition mt-2"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* Preview */}
      <div className="mt-6 border-t pt-6">
        <h3 className="font-bold mb-4">Preview</h3>
        <h2 className="text-3xl font-serif mb-6">{benefitsData.title}</h2>
        <div className="flex flex-wrap gap-6">
          {benefitsData.features.map((f, i) => (
            <div key={i} className="w-64 bg-white p-6 rounded-3xl shadow-xl">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden shadow-md">
                <img src={f.icon} alt={f.title} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-center">{f.title}</h3>
              <p className="text-gray-700 text-center">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
