import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "../firebase"; // ✅ make sure path is correct
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import {
  LayoutDashboard,
  Video,
  Package,
  Sparkles,
  Rocket,
  Star,
} from "lucide-react";

import HeroAdmin from "./sections/HeroAdmin";
import BenefitsAdmin from "./sections/BenefitsAdmin";
import ProductVideoAdmin from "./sections/ProductVideoAdmin";
import Product2Admin from "./sections/Product2Admin";
import BounceAdmin from "./sections/BounceAdmin";

export default function AdminDashboard({ activeSection, setActiveSection }) {
  const [summaryData, setSummaryData] = useState({
    hero: {},
    benefits: {},
    productvideo: {},
    product2: {},
    bounce: {},
  });

  const sectionMap = {
    hero: <HeroAdmin />,
    benefits: <BenefitsAdmin />,
    productvideo: <ProductVideoAdmin />,
    product2: <Product2Admin />,
    bounce: <BounceAdmin />,
  };

  const isDashboardView = !activeSection || activeSection === "dashboard";

  // 🔥 Fetch summary data from Firestore
  useEffect(() => {
    async function fetchSummaries() {
      try {
        const heroSnap = await getDoc(doc(db, "admin", "hero"));
        const benefitsSnap = await getDoc(doc(db, "admin", "benefits"));
        const videoSnap = await getDoc(doc(db, "admin", "productvideo"));
        const product2Snap = await getDoc(doc(db, "admin", "product2"));
        const bounceSnap = await getDoc(doc(db, "admin", "bounce"));

        setSummaryData({
          hero: heroSnap.exists() ? heroSnap.data() : {},
          benefits: benefitsSnap.exists() ? benefitsSnap.data() : {},
          productvideo: videoSnap.exists() ? videoSnap.data() : {},
          product2: product2Snap.exists() ? product2Snap.data() : {},
          bounce: bounceSnap.exists() ? bounceSnap.data() : {},
        });
      } catch (err) {
        console.error("Error fetching admin summaries:", err);
      }
    }

    fetchSummaries();
  }, []);

  // 🧠 Dashboard card details
  const sections = [
    {
      key: "hero",
      title: "Hero Section",
      desc: "Manage your landing hero title, subtitle, and main CTA.",
      icon: <Rocket className="w-6 h-6 text-blue-500" />,
      summary: summaryData.hero?.title || "No hero data yet",
    },
    {
      key: "benefits",
      title: "Benefits Section",
      desc: "Edit the key features and benefits displayed to users.",
      icon: <Sparkles className="w-6 h-6 text-green-500" />,
      summary: summaryData.benefits?.features
        ? `${summaryData.benefits.features.length} features`
        : "No features added yet",
    },
    {
      key: "productvideo",
      title: "Product Video",
      desc: "Manage embedded videos and promotional media.",
      icon: <Video className="w-6 h-6 text-purple-500" />,
      summary: summaryData.productvideo?.title || "No video added",
    },
    {
      key: "product2",
      title: "Product Highlights",
      desc: "Update secondary product visuals or descriptions.",
      icon: <Package className="w-6 h-6 text-orange-500" />,
      summary: summaryData.product2?.title || "No product info yet",
    },
    {
      key: "bounce",
      title: "Bounce Section",
      desc: "Customize bounce animation or interaction settings.",
      icon: <Star className="w-6 h-6 text-pink-500" />,
      summary: summaryData.bounce?.animation || "No animation data",
    },
  ];

  return (
    <div className="flex-1 p-6 bg-gray-50 overflow-y-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection || "dashboard"}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl shadow-xl p-6 md:p-10 min-h-[80vh] border border-gray-100"
        >
          {/* Section Header */}
          <div className="mb-6 border-b pb-4 flex justify-between items-center">
            <h2 className="text-3xl font-bold capitalize text-gray-800">
              {activeSection || "Dashboard Overview"}
            </h2>
            <span className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
              Admin Panel
            </span>
          </div>

          {/* Section Content */}
          <div className="fadeIn">
            {isDashboardView ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sections.map((sec) => (
                  <motion.div
                    key={sec.key}
                    whileHover={{ scale: 1.03 }}
                    className="cursor-pointer border rounded-2xl shadow-sm p-5 bg-gray-50 hover:shadow-lg transition-all"
                    onClick={() => setActiveSection(sec.key)}
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className="p-3 bg-white rounded-full shadow-inner">
                        {sec.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {sec.title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{sec.desc}</p>
                    <p className="text-sm text-blue-600 font-medium">
                      {sec.summary}
                    </p>
                    <button className="mt-3 text-sm font-medium text-blue-600 hover:underline">
                      Manage Section →
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : (
              sectionMap[activeSection] || (
                <div className="text-gray-600">Section not found.</div>
              )
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
