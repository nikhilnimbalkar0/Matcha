import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function BounceAdmin() {
  const [data, setData] = useState({
    heading: "Ready to Bounce with Matcha?",
    subtext: "Fuel your energy and focus naturally.",
    buttonText: "Get Started",
    backgroundUrl: "/bounce-bg.jpg",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const ref = doc(db, "landingPage", "bounce");

  useEffect(() => {
    const fetchData = async () => {
      const snap = await getDoc(ref);
      if (snap.exists()) setData(snap.data());
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const handleSave = async () => {
    setSaving(true);
    await setDoc(ref, data);
    setSaving(false);
    alert("Bounce section updated!");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-white shadow rounded space-y-6">
      <h2 className="text-2xl font-bold">Edit Bounce Section</h2>

      <div className="flex flex-col gap-4 max-w-lg">
        <label>Heading</label>
        <input name="heading" value={data.heading} onChange={handleChange} className="border p-2 rounded" />

        <label>Subtext</label>
        <textarea name="subtext" value={data.subtext} onChange={handleChange} className="border p-2 rounded" />

        <label>Button Text</label>
        <input name="buttonText" value={data.buttonText} onChange={handleChange} className="border p-2 rounded" />

        <label>Background URL</label>
        <input name="backgroundUrl" value={data.backgroundUrl} onChange={handleChange} className="border p-2 rounded" />

        <button onClick={handleSave} disabled={saving} className="bg-green-600 text-white px-4 py-2 rounded">
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="mt-6 border-t pt-6">
        <h3 className="font-bold mb-2">Preview</h3>
        <div
          className="p-10 rounded shadow text-center text-white"
          style={{
            backgroundImage: `url(${data.backgroundUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h1 className="text-3xl font-bold mb-2">{data.heading}</h1>
          <p className="mb-4">{data.subtext}</p>
          <button className="px-6 py-2 bg-white text-green-700 font-semibold rounded shadow">
            {data.buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
