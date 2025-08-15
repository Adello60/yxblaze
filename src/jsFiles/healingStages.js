import freshTattoo from "../images/freshTattoo.jpeg";
import scabbingPhase from "../images/scabbingPhrase.jpeg";
import peelingStage from "../images/peelingStage.webp";
import deepHealing from "../images/deepHealing.jpeg";
import fullyHealed from "../images/fullyHealed.jpeg";

export const healingStages = [
  {
    id: 0,
    day: "Day 1-3",
    title: "Fresh Tattoo",
    status: "Initial Healing",
    description:
      "Your tattoo is fresh and needs immediate care. The skin is wounded and beginning the healing process.",
    image: freshTattoo,
    symptoms: ["Bleeding", "Swelling", "Tenderness", "Redness"],
    care: [
      "Keep bandage on for 2-4 hours",
      "Gently wash with antibacterial soap",
      "Pat dry with clean paper towel",
      "Apply thin layer of healing ointment",
    ],
    warnings: [
      "Don't soak in water",
      "Avoid direct sunlight",
      "Don't pick or scratch",
    ],
    color: "text-red-400 bg-red-400/10",
  },
  {
    id: 1,
    day: "Day 4-7",
    title: "Scabbing Phase",
    status: "Protective Layer",
    description:
      "Scabs form to protect the healing skin underneath. This is a crucial phase requiring gentle care.",
    image: scabbingPhase,
    symptoms: [
      "Scab formation",
      "Itching begins",
      "Slight flaking",
      "Reduced redness",
    ],
    care: [
      "Continue gentle washing routine",
      "Switch to fragrance-free lotion",
      "Moisturize 2-3 times daily",
      "Wear loose, breathable clothing",
    ],
    warnings: [
      "Never pick scabs",
      "Avoid swimming pools",
      "No gym/heavy sweating",
    ],
    color: "text-orange-400 bg-orange-400/10",
  },
  {
    id: 2,
    day: "Day 8-14",
    title: "Peeling Stage",
    status: "Skin Renewal",
    description:
      "Dead skin cells shed naturally, revealing new skin underneath. Colors may appear dull temporarily.",
    image: peelingStage,
    symptoms: [
      "Skin peeling",
      "Intense itching",
      "Dull appearance",
      "Dry skin",
    ],
    care: [
      "Increase moisturizing frequency",
      "Use unscented, gentle products",
      "Take cool showers",
      "Gently pat skin dry",
    ],
    warnings: ["Don't pull peeling skin", "Avoid hot water", "No scratching"],
    color: "text-yellow-400 bg-yellow-400/10",
  },
  {
    id: 3,
    day: "Day 15-30",
    title: "Deep Healing",
    status: "Internal Recovery",
    description:
      "Surface appears healed but deeper layers continue healing. Colors start returning to normal vibrancy.",
    image: deepHealing,
    symptoms: [
      "Reduced itching",
      "Color returning",
      "Skin normalizing",
      "Occasional dryness",
    ],
    care: [
      "Continue daily moisturizing",
      "Gradual return to normal activities",
      "Use SPF 30+ sunscreen",
      "Stay hydrated",
    ],
    warnings: [
      "Still avoid prolonged sun exposure",
      "No harsh scrubbing",
      "Monitor for infection",
    ],
    color: "text-blue-400 bg-blue-400/10",
  },
  {
    id: 4,
    day: "Day 30+",
    title: "Fully Healed",
    status: "Complete Recovery",
    description:
      "Your tattoo is fully healed! Colors are vibrant and skin texture has returned to normal.",
    image: fullyHealed,
    symptoms: [
      "Normal skin texture",
      "Full color vibrancy",
      "No sensitivity",
      "Healthy appearance",
    ],
    care: [
      "Regular moisturizing routine",
      "Always use sunscreen",
      "Annual touch-up assessment",
      "Maintain healthy lifestyle",
    ],
    warnings: ["Protect from UV damage", "Watch for changes over time"],
    color: "text-green-400 bg-green-400/10",
  },
];
