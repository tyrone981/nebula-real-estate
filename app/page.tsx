"use client";

import { useState, useEffect } from "react";
import properties from "./data/properties.json";
import PropertyCard from "./components/PropertyCard";
import Filters from "./components/Filters";
import ParticlesBackground from "./components/ParticlesBackground";


export default function Page() {
  const [type, setType] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [sort, setSort] = useState("");
  const [visible, setVisible] = useState(16);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const glow = document.getElementById("cursor-glow");

    const move = (e: MouseEvent) => {
      if (!glow) return;

      glow.style.left = `${e.clientX - 100}px`;
      glow.style.top = `${e.clientY - 100}px`;
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, [isMounted]);

  let filtered = properties;

  if (type) {
    filtered = filtered.filter((item) => item.type === type);
  }

  if (bedrooms) {
    filtered = filtered.filter(
      (item) => item.bedrooms === Number(bedrooms)
    );
  }

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "new") {
    filtered.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    );
  }

  if (!isMounted) {
    return <div className="min-h-screen bg-white"></div>;
  }

  return (
    <div className="relative min-h-screen p-6 text-slate-100">
      <div id="cursor-glow" className="fixed pointer-events-none w-[200px] h-[200px] rounded-full bg-sky-400/20 blur-3xl -z-10"></div>
      <ParticlesBackground />

      <div className="relative z-10 space-y-6">
      <div className="w-full max-w-4xl mx-auto">
        <Filters
          type={type}
          bedrooms={bedrooms}
          sort={sort}
          setType={setType}
          setBedrooms={setBedrooms}
          setSort={setSort}
        />
      </div>
      

        {/* GRID */}
        <div className="grid md:grid-cols-4 gap-4">
          {filtered.slice(0, visible).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* LOAD MORE */}
        {visible < filtered.length && (
          <button
            onClick={() => setVisible((prev) => prev + 4)}
            className="mt-6 bg-sky-500 hover:bg-sky-700 text-white px-4 py-2 rounded"
          >
            Load More
          </button>
        )}
      </div>
     
    </div>
  );
}
