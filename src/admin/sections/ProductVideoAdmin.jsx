import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function ProductVideoAdmin() {
  const [data, setData] = useState({
    title: "Our Product Video",
    description: "Experience the smooth blend of matcha and protein.",
    videoUrl: "/product.mp4",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const ref = doc(db, "landingPage", "productVideo");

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
    alert("Product video updated!");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-white shadow rounded space-y-6">
      <h2 className="text-2xl font-bold">Edit Product Video Section</h2>

      <div className="flex flex-col gap-4 max-w-lg">
        <label>Title</label>
        <input name="title" value={data.title} onChange={handleChange} className="border p-2 rounded" />

        <label>Description</label>
        <textarea name="description" value={data.description} onChange={handleChange} className="border p-2 rounded" />

        <label>Video URL</label>
        <input name="videoUrl" value={data.videoUrl} onChange={handleChange} className="border p-2 rounded" />

        <button onClick={handleSave} disabled={saving} className="bg-green-600 text-white px-4 py-2 rounded">
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="mt-6 border-t pt-6">
        <h3 className="font-bold mb-2">Preview</h3>
        <h1 className="text-3xl mb-2">{data.title}</h1>
        <p className="mb-4">{data.description}</p>
        <video src={data.videoUrl} autoPlay loop muted className="w-full rounded shadow" />
      </div>
    </div>
  );
}
