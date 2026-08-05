// icons
import { Heart, Mail, Star, Luggage, Plane, Bed, Utensils, Ship } from "lucide-react";

export const tabs = [
  { id: "trip-tab", label: "Voyages", count: "248 392 avis", icon: Luggage },
  { id: "flight-tab", label: "Vols", count: "184 567 avis", icon: Plane },
  { id: "hotel-tab", label: "Hôtels", count: "312 450 avis", icon: Bed },
  { id: "restaurant-tab", label: "Restaurants", count: "567 890 avis", icon: Utensils },
  { id: "cruise-tab", label: "Croisières", count: "45 678 avis", icon: Ship },
];

export const links = [
  { id: "favorite", label: "Favoris", icon: Heart },
  { id: "newsletter", label: "Newsletter", icon: Mail },
  { id: "review", label: "Avis", icon: Star }
];