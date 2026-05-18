import Image from "next/image";
import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { FaBed, FaBath, FaCar, FaRulerCombined, FaMapMarker, FaCalendar } from "react-icons/fa";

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

const PropertyCard = ({ property }: { property: Property }) => {
  const [liked, setLiked] = useState(false);
  const [daysSinceListed, setDaysSinceListed] = useState(0);
  const router = useRouter();

  useEffect(() => {
    setDaysSinceListed(Math.floor((new Date().getTime() - new Date(property.createdAt).getTime()) / (1000 * 60 * 60 * 24)));
  }, [property.createdAt]);

  const handleCardClick = () => {
    router.push(`/properties/${property.id}`);
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click when heart is clicked
    setLiked(!liked);
  };

  // Calculate estimated values based on property type and bedrooms (deterministic based on ID)
  const propertyDetails = useMemo(() => {
    const bathrooms = property.bedrooms <= 1 ? 1 : property.bedrooms <= 3 ? 2 : 3;

    // Use property ID for deterministic "random" values
    const seed = property.id * 7 % 100;
    const area = property.type === 'Studio' ? 45 + (seed % 20) :
               property.type === 'Apartment' ? 60 + property.bedrooms * 15 + (seed % 30) :
               property.type === 'House' ? 120 + property.bedrooms * 25 + (seed % 50) :
               200 + property.bedrooms * 40 + (seed % 100);

    const hasParking = seed > 30; // ~70% chance based on ID

    return { bathrooms, area, hasParking };
  }, [property.id, property.type, property.bedrooms]);

  return (
    <div
      className="bg-white border border-sky-200 rounded-2xl shadow-lg p-2 hover:shadow-[0_0_20px_rgba(135,206,235,0.4)] transition-all duration-300 relative overflow-hidden cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Status Badge */}
      <div className="absolute top-2 left-2 z-10">
        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
          Available
        </span>
      </div>

      <div className="relative w-full h-48 mb-3">
        <Image
          src={property.image}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover rounded-xl"
        />
        <button
          onClick={handleHeartClick}
          className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-200"
        >
          {liked ? (
            <AiFillHeart className="text-red-500 w-4 h-4" />
          ) : (
            <AiOutlineHeart className="text-gray-600 w-4 h-4" />
          )}
        </button>
      </div>

      {/* Property Type Badge */}
      <div className="flex justify-between items-start mb-1">
        <span className="text-xs bg-sky-100 text-sky-700 px-2 py-1 rounded-full font-medium">
          {property.type}
        </span>
        <div className="flex items-center text-xs text-gray-500">
          <FaCalendar className="mr-1" />
          {daysSinceListed} days ago
        </div>
      </div>

      {/* Title and Location */}
      <h2 className="font-bold text-gray-800 text-base mb-1 line-clamp-2">{property.title}</h2>
      <div className="flex items-center text-gray-600 mb-1">
        <FaMapMarker className="text-sky-500 mr-1 shrink-0" />
        <span className="text-xs">{property.location}</span>
      </div>

      {/* Price */}
      <div className="mb-2">
        <p className="text-xl font-bold text-sky-600">
          {property.price.toLocaleString()} XAF
        </p>
        <p className="text-xs text-gray-500">per month</p>
      </div>

      {/* Property Features */}
      <div className="grid grid-cols-2 gap-2 mb-2">
        <div className="flex items-center text-xs text-gray-700">
          <FaBed className="text-amber-500 mr-1" />
          <span>{property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</span>
        </div>
        <div className="flex items-center text-xs text-gray-700">
          <FaBath className="text-blue-500 mr-1" />
          <span>{propertyDetails.bathrooms} bath{propertyDetails.bathrooms !== 1 ? 's' : ''}</span>
        </div>
        <div className="flex items-center text-xs text-gray-700">
          <FaRulerCombined className="text-green-500 mr-1" />
          <span>{propertyDetails.area} m²</span>
        </div>
        <div className="flex items-center text-xs text-gray-700">
          <FaCar className="text-purple-500 mr-1" />
          <span>{propertyDetails.hasParking ? 'Parking' : 'No Parking'}</span>
        </div>
      </div>

      {/* Agent Info */}
      <div className="border-t border-gray-100 pt-2 mt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-6 h-6 bg-sky-500 rounded-full flex items-center justify-center text-white text-xs font-bold mr-2">
              A
            </div>
            <div>
              <p className="text-xs font-medium text-gray-800">Agent Name</p>
              <p className="text-xs text-gray-500">Real Estate Pro</p>
            </div>
          </div>
          <button className="bg-sky-500 hover:bg-sky-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors duration-200">
            Contact
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;