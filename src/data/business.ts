import {
  ArrowUpRight,
  Cable,
  CircuitBoard,
  ClipboardCheck,
  Cpu,
  Gauge,
  Lightbulb,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const business = {
  name: "Francis Electrical & Electronics",
  phoneNumbers: ["+260966083482", "+260774107135"],
  email: "mwalefrancis094@gmail.com",
  whatsappNumber: "260966083482",
};

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Electrical Installation",
    description:
      "Domestic, commercial and industrial electrical installations, planned around the needs of your space.",
    icon: Cable,
  },
  {
    title: "Electrical Maintenance",
    description:
      "Fault finding, repairs and preventive maintenance to help keep electrical systems operating reliably.",
    icon: ClipboardCheck,
  },
  {
    title: "Motor Control",
    description:
      "Motor starters, control panels and electrical wiring for motor control applications.",
    icon: Gauge,
  },
  {
    title: "Electrical Repairs",
    description:
      "Troubleshooting and electrical fault rectification to identify issues and restore operation.",
    icon: Wrench,
  },
  {
    title: "Electrical Upgrades",
    description:
      "Distribution board, circuit breaker and wiring upgrades for changing electrical requirements.",
    icon: CircuitBoard,
  },
  {
    title: "Electrical Consultancy",
    description:
      "Electrical solutions and technical support to help you work through your project requirements.",
    icon: Cpu,
  },
];

export const serviceValues = [
  {
    title: "Comprehensive solutions",
    description:
      "Installation, maintenance, repairs, upgrades and consultancy in one service offering.",
    icon: Lightbulb,
  },
  {
    title: "Across every setting",
    description:
      "Services for domestic, commercial and industrial electrical applications.",
    icon: Cable,
  },
  {
    title: "Maintenance & diagnosis",
    description:
      "Fault finding, repairs and preventive maintenance for electrical systems.",
    icon: ClipboardCheck,
  },
  {
    title: "Motor control",
    description:
      "Support for motor starters, control panels and associated electrical wiring.",
    icon: Gauge,
  },
  {
    title: "Upgrades & technical support",
    description:
      "Distribution board and wiring upgrades, alongside practical electrical consultancy.",
    icon: ArrowUpRight,
  },
];
