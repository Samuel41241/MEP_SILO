import facilitySolu_1 from "../assets/facilitySolu_1.jpg";
import facilitySolu_2 from "../assets/facilitySolu_2.png";
import facilitySolu_3 from "../assets/facilitySolu_3.jpg";
// later, replace with your real images:
// import facilitySolu_2 from "../assets/facilitySolu_2.jpg";
// import facilitySolu_3 from "../assets/facilitySolu_3.jpg";

export const facilityIntro = {
  heading: "Facility solutions",
  title: "One connected platform, shaped around each facility.",
  label:
    "Markets, estates and plazas share a need for clear records, but each has its own structure and day-to-day responsibilities. MEP Silo brings spaces, people and operations together while keeping each facility type in view.",
};

export const FacilitySols = [
  {
    id: 1,
    name: "Markets management",
    title: "Bring market spaces, traders and operations together.",
    description:
      "Set up a market around its shops and commercial spaces, then connect inventory with allocations and trader records. Keep applicable rent and levy information, payment history, income and expenditure organized alongside maintenance and administrative records.",
    image: facilitySolu_1,
    capabilities: [
      "Market structure and shop inventory",
      "Shop allocations and occupancy records",
      "Trader and business information",
      "Rent, levies, billing and payment history",
      "Income, expenditure and maintenance records",
      "Administration, reporting and public-facing facility information",
    ],
    value:
      "A shared view of spaces, occupants and financial activity helps market administrators keep records connected and understand what needs attention.",
    buttonLabel: "Register a market",
  },
  {
    id: 2,
    name: "Estates management",
    title: "Organize the properties and responsibilities of a community.",
    description:
      "Configure an estate around its streets, blocks, plots and properties. Keep property and allocation information connected with ownership, resident and occupancy records, service charges, financial activity and maintenance administration.",
    image: facilitySolu_2, // replace with facilitySolu_2
    capabilities: [
      "Estate setup and street or block organization",
      "Plot and property inventory",
      "Property allocations and occupancy records",
      "Owner, resident and occupant information",
      "Leasing, service charges and billing records",
      "Income, expenditure, maintenance and administration",
      "Reporting and public facing facility information",
    ],
    value:
      "Bringing property, people and service records into one facility structure makes it easier for administrators to follow estate operations as the community grows.",
    buttonLabel: "Register an estate",
  },
  {
    id: 3,
    name: "Plazas management",
    title: "Keep commercial units, tenants and shared operations in view.",
    description:
      "Configure a plaza around its suites, stores and other commercial units. Maintain inventory and allocation records alongside tenant and business information, occupancy, leasing, commercial billing, payment history and shared maintenance.",
    image: facilitySolu_3, // replace with facilitySolu_3
    capabilities: [
      "Commercial facility setup and unit inventory",
      "Suite, store and commercial unit allocations",
      "Leasing, tenancy and occupancy records",
      "Tenant and business information",
      "Commercial rent, billing and payment history",
      "Revenue, shared maintenance and administration",
      "Reporting and public facing facility information",
    ],
    value:
      "A connected record of units, tenants and charges gives plaza operators a clearer foundation for day-to-day administration and financial follow-up.",
    buttonLabel: "Register a plaza",
  },
];
