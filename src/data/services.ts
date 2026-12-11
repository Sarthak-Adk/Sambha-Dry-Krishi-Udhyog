import type { LucideIcon } from "lucide-react";
import { Boxes, Leaf, ShieldCheck, Sun } from "lucide-react";

export const services: {
  title: string;
  description: string;
  icon: LucideIcon;
  number: string;
}[] = [
  {
    title: "Vegetable dehydration",
    description:
      "Thoughtful drying of vegetables to help preserve seasonal produce beyond the harvest.",
    icon: Sun,
    number: "01",
  },
  {
    title: "Agricultural processing",
    description:
      "Careful preparation and value addition, from produce selection through to finished goods.",
    icon: Leaf,
    number: "02",
  },
  {
    title: "Food preservation",
    description:
      "Practical preservation methods that make agricultural ingredients easier to store and use.",
    icon: ShieldCheck,
    number: "03",
  },
  {
    title: "Packaging & quality care",
    description:
      "Considered handling, inspection and packaging for products ready for their next destination.",
    icon: Boxes,
    number: "04",
  },
];