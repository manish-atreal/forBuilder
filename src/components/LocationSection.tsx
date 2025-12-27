import React, { useEffect, useRef } from "react";
import { renderToString } from "react-dom/server"; // Needed to convert Icons to HTML strings
import { MapPin, Navigation, Clock, Building, School, Hospital, ShoppingBag, Train, LucideIcon } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* ========== TypeScript Interfaces ========== */
interface NearbyPlace {
  name: string;
  distance: string;
  time: string;
  lat: number;
  lng: number;
  icon: LucideIcon;
}

interface LocationConfig {
  sectionTitle: string;
  sectionSubtitle: string;
  description: string;
  projectLocation: {
    lat: number;
    lng: number;
    name: string;
    address: string;
    image: string;
  };
  nearbyPlaces: NearbyPlace[];
}

const locationConfig: LocationConfig = {
  sectionTitle: "Prime Location",
  sectionSubtitle: "PERFECTLY CONNECTED",
  description: "Strategically located with excellent connectivity to major landmarks, business hubs, and essential amenities.",
  projectLocation: {
    lat: 28.4595,
    lng: 77.0266,
    name: "Skyline Heights",
    address: "Sector 45, Gurgaon, Haryana",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=150&h=150&auto=format&fit=crop",
  },
  nearbyPlaces: [
    { name: "Metro Station", distance: "500m", time: "5 min", lat: 28.4620, lng: 77.0290, icon: Train },
    { name: "International School", distance: "1.2 km", time: "8 min", lat: 28.4550, lng: 77.0300, icon: School },
    { name: "City Hospital", distance: "2 km", time: "10 min", lat: 28.4650, lng: 77.0200, icon: Hospital },
    { name: "Shopping Mall", distance: "1.5 km", time: "7 min", lat: 28.4580, lng: 77.0350, icon: ShoppingBag },
    { name: "IT Hub", distance: "3 km", time: "15 min", lat: 28.4700, lng: 77.0150, icon: Building },
    { name: "Airport", distance: "25 km", time: "35 min", lat: 28.5500, lng: 77.1000, icon: Navigation },
  ],
};

const LocationSection: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [locationConfig.projectLocation.lat, locationConfig.projectLocation.lng],
      zoom: 15,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    L.control.zoom({ position: 'topright' }).addTo(map);

    // --- MAIN PROJECT MARKER (Image) ---
    const mainIcon = L.divIcon({
      className: "custom-marker-main",
      html: `
        <div style="position: relative; width: 60px; height: 60px;">
          <div class="pulse-ring"></div>
          <div style="width: 60px; height: 60px; background: white; border-radius: 50%; border: 3px solid white; box-shadow: 0 8px 24px rgba(0,0,0,0.2); overflow: hidden; position: relative; z-index: 2;">
            <img src="${locationConfig.projectLocation.image}" style="width: 100%; height: 100%; object-fit: cover;" />
          </div>
          <div style="position: absolute; bottom: -8px; left: 50%; transform: translateX(-50%); width: 0; height: 0; border-left: 8px solid transparent; border-right: 8px solid transparent; border-top: 10px solid white; z-index: 1;"></div>
        </div>`,
      iconSize: [60, 60],
      iconAnchor: [30, 60],
    });

    L.marker([locationConfig.projectLocation.lat, locationConfig.projectLocation.lng], { icon: mainIcon }).addTo(map);

    // --- DYNAMIC POI MARKERS (Category Icons) ---
    locationConfig.nearbyPlaces.forEach((place) => {
      // Convert Lucide Icon to SVG String
      const iconHtml = renderToString(<place.icon size={18} strokeWidth={2.5} color="white" />);

      const categoryIcon = L.divIcon({
        className: "custom-category-icon",
        html: `
          <div style="
            width: 36px;
            height: 36px;
            background: hsl(220, 70%, 45%);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            border: 2px solid white;
            transition: all 0.3s ease;
          ">
            ${iconHtml}
          </div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      L.marker([place.lat, place.lng], { icon: categoryIcon })
        .addTo(map)
        .bindPopup(`
          <div style="padding: 2px;">
            <strong style="display: block; color: #111;">${place.name}</strong>
            <span style="font-size: 12px; color: #666;">${place.distance} • ${place.time}</span>
          </div>
        `);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <section id="location" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header content remains the same... */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest block mb-4">{locationConfig.sectionTitle}</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{locationConfig.sectionSubtitle}</h2>
          <p className="text-lg text-muted-foreground">{locationConfig.description}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Landmark List */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-2xl font-bold text-foreground mb-6">Nearby Landmarks</h3>
            {locationConfig.nearbyPlaces.map((place, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:border-primary/30 transition-all">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <place.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{place.name}</h4>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {place.distance}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {place.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Map Area */}
          <div className="lg:col-span-2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-border h-[400px] lg:h-[500px] z-0">
              <div ref={mapContainerRef} className="w-full h-full" />
            </div>
            {/* Address Footer Bar */}
            <div className="mt-4 p-4 bg-card rounded-xl border border-border flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                <Navigation className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">{locationConfig.projectLocation.name}</h4>
                <p className="text-sm text-muted-foreground">{locationConfig.projectLocation.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .pulse-ring {
          position: absolute;
          inset: 0;
          background: hsl(220, 70%, 45%);
          border-radius: 50%;
          opacity: 0.4;
          animation: pulse 2s infinite;
          z-index: 0;
        }
        @keyframes pulse {
          0% { transform: scale(0.95); opacity: 0.7; }
          70% { transform: scale(1.4); opacity: 0; }
          100% { transform: scale(0.95); opacity: 0; }
        }
        .leaflet-div-icon {
          background: transparent !important;
          border: none !important;
        }
        .leaflet-popup-content-wrapper {
          border-radius: 8px !important;
          padding: 4px;
        }
      `}</style>
    </section>
  );
};

export default LocationSection;