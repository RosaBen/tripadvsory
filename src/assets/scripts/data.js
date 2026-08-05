// icons
import { Heart, Mail, Star, Luggage, Plane, Bed, Utensils, Ship } from "lucide-react";

// images
import ocean from "../images/ocean.jpg";
import ski from "../images/ski.jpg";
import city from "../images/city.jpg";
import nature from "../images/nature.jpg";
import road from "../images/road.jpg";
import canyon from "../images/canyon.jpg";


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


export const sliderImages = [
  {
    title: "Partir à la mer",
    id: "ocean",
    img: ocean,
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. ",
  },
  {
    title: "Partir à la montagne",
    id: "ski",
    img: ski,
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
  },
  {
    title: "Partir à l'étranger'",
    id: "city",
    img: city,
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
  },
  {
    title: "Promenade dans la nature",
    id: "nature",
    img: nature,
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
  },
  {
    title: "Road trip",
    id: "road",
    img: road,
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
  },
  {
    title: "Partir à l'aventure'",
    id: "canyon",
    img: canyon,
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
  }
];