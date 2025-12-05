import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function Product2Admin() {
  const [data, setData] = useState({
    title: "Our Premium Product",
    description: "High-quality ingredients for better taste and energy.",
    imageUrl: "/product2.jpg",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const ref = doc(db, "landingPage", "product2");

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
    alert("Product2 section updated!");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-white shadow rounded space-y-6">
      <h2 className="text-2xl font-bold">Edit Product 2 Section</h2>

      <div className="flex flex-col gap-4 max-w-lg">
        <label>Title</label>
        <input name="title" value={data.title} onChange={handleChange} className="border p-2 rounded" />

        <label>Description</label>
        <textarea name="description" value={data.description} onChange={handleChange} className="border p-2 rounded" />

        <label>Image URL</label>
        <input name="imageUrl" value={data.imageUrl} onChange={handleChange} className="border p-2 rounded" />

        <button onClick={handleSave} disabled={saving} className="bg-green-600 text-white px-4 py-2 rounded">
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="mt-6 border-t pt-6">
        <h3 className="font-bold mb-2">Preview</h3>
        <h1 className="text-3xl mb-2">{data.title}</h1>
        <p className="mb-4">{data.description}</p>
        <img src={data.imageUrl} alt="Product 2" className="w-full rounded shadow" />
      </div>
    </div>
  );
}
