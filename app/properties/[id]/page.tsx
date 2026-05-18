"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { AiOutlineHeart, AiFillHeart, AiOutlineArrowLeft } from "react-icons/ai";
import { FaBed, FaBath, FaCar, FaRulerCombined, FaMapMarker, FaCalendar, FaPhone, FaEnvelope } from "react-icons/fa";
import properties from "../../data/properties.json";
import ParticlesBackground from "../../components/ParticlesBackground";

interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  type: string;
  bedrooms: number;
  image: string;
  createdAt: string;
}

const galleryPresets: Record<string, string[]> = {
  Apartment: [
    "https://images.unsplash.com/photo-1560448070-5f3397f6a4d4?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1543832920-8f8b6e0c8d36?auto=format&fit=crop&w=1200&q=80",
  ],
  House: [
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1564525412980-5ec8e58da8a0?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  ],
  Villa: [
    "https://images.unsplash.com/photo-1542652438-70f6f7a58532?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1549187774-b4e9b0445b47?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
  ],
  Studio: [
    "https://images.unsplash.com/photo-1549187774-b4e9b0445b47?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1560448070-5f3397f6a4d4?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  ],
};

export default function PropertyDetail() {
  const params = useParams();
  const router = useRouter();
  const [liked, setLiked] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [daysSinceListed, setDaysSinceListed] = useState(0);

  const property = properties.find((p) => p.id === Number(params.id)) as Property;

  const galleryImages = useMemo(() => {
    if (!property) return [];
    const base = [property.image];
    const preset = galleryPresets[property.type] || galleryPresets.Apartment;
    return [...base, ...preset.slice(0, 4)];
  }, [property]);

  useEffect(() => {
    if (property) {
      setDaysSinceListed(Math.floor((new Date().getTime() - new Date(property.createdAt).getTime()) / (1000 * 60 * 60 * 24)));
    }
  }, [property]);

  // Calculate estimated values based on property type and bedrooms (deterministic based on ID)
  const propertyDetails = useMemo(() => {
    if (!property) return null;

    const bathrooms = property.bedrooms <= 1 ? 1 : property.bedrooms <= 3 ? 2 : 3;

    // Use property ID for deterministic "random" values
    const seed = property.id * 7 % 100;
    const area = property.type === 'Studio' ? 45 + (seed % 20) :
               property.type === 'Apartment' ? 60 + property.bedrooms * 15 + (seed % 30) :
               property.type === 'House' ? 120 + property.bedrooms * 25 + (seed % 50) :
               200 + property.bedrooms * 40 + (seed % 100);

    const hasParking = seed > 30; // ~70% chance based on ID

    return { bathrooms, area, hasParking };
  }, [property]);

  if (!property || !propertyDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Property Not Found</h1>
          <button
            onClick={() => router.back()}
            className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen p-6 text-slate-100">
      <ParticlesBackground />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all duration-200"
        >
          <AiOutlineArrowLeft />
          Back to Properties
        </button>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Hero Image */}
          <div className="relative h-80 w-full">
            <Image
              src={galleryImages[selectedImageIndex]}
              alt={`${property.title} gallery image ${selectedImageIndex + 1}`}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute top-4 left-4">
              <span className="bg-green-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                Available
              </span>
            </div>
            <button
              onClick={() => setLiked(!liked)}
              className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-200"
            >
              {liked ? (
                <AiFillHeart className="text-red-500 w-6 h-6" />
              ) : (
                <AiOutlineHeart className="text-gray-600 w-6 h-6" />
              )}
            </button>
          </div>

          <div className="p-8">
            {/* Gallery Thumbnails */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Photo Gallery</h2>
              <div className="grid grid-cols-4 gap-3">
                {galleryImages.map((src, index) => (
                  <button
                    key={src + index}
                    type="button"
                    onClick={() => setSelectedImageIndex(index)}
                    className={`rounded-3xl overflow-hidden border transition-all duration-200 ${
                      index === selectedImageIndex
                        ? "border-sky-500 shadow-lg"
                        : "border-transparent hover:border-sky-300"
                    }`}
                  >
                    <div className="relative h-24 w-full">
                      <Image
                        src={src}
                        alt={`${property.title} thumbnail ${index + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-6">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{property.title}</h1>
                <div className="flex items-center text-gray-600 mb-2">
                  <FaMapMarker className="text-sky-500 mr-2" />
                  <span className="text-lg">{property.location}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <FaCalendar className="mr-1" />
                  Listed {daysSinceListed} days ago
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-sky-600 mb-1">
                  {property.price.toLocaleString()} XAF
                </div>
                <div className="text-sm text-gray-500">per month</div>
              </div>
            </div>

            {/* Property Type Badge */}
            <div className="mb-6">
              <span className="inline-block bg-sky-100 text-sky-700 px-4 py-2 rounded-full font-medium">
                {property.type}
              </span>
            </div>

            {/* Property Details Grid */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <FaBed className="text-amber-500 w-8 h-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-800">{property.bedrooms}</div>
                <div className="text-sm text-gray-600">Bedrooms</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <FaBath className="text-blue-500 w-8 h-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-800">{propertyDetails.bathrooms}</div>
                <div className="text-sm text-gray-600">Bathrooms</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <FaRulerCombined className="text-green-500 w-8 h-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-800">{propertyDetails.area}</div>
                <div className="text-sm text-gray-600">Sq Meters</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <FaCar className="text-purple-500 w-8 h-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-800">
                  {propertyDetails.hasParking ? "Yes" : "No"}
                </div>
                <div className="text-sm text-gray-600">Parking</div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
              <p className="text-gray-600 leading-relaxed">
                This beautiful {property.type.toLowerCase()} is located in the heart of {property.location}.
                Featuring {property.bedrooms} spacious bedrooms and {propertyDetails.bathrooms} modern bathrooms,
                this property offers {propertyDetails.area} square meters of comfortable living space.
                {propertyDetails.hasParking ? " Includes parking space for your convenience." : ""}
                Perfect for families or professionals looking for a comfortable home in {property.location}.
              </p>
            </div>

            {/* Agent Contact */}
            <div className="bg-sky-50 p-6 rounded-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Agent</h2>
              <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    A
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Agent Name</div>
                    <div className="text-sm text-gray-600">Real Estate Professional</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-lg transition-colors duration-200">
                    <FaPhone />
                    Call
                  </button>
                  <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-colors duration-200">
                    <FaEnvelope />
                    Email
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
