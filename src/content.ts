import {
  Globe,
  BrainCircuit,
  ChartNoAxesCombined,
  Workflow,
  Cloud,
  CodeXml,
} from "lucide-react";
export const services = [
  {
    name: "Web development",
    icon: Globe,
    price: "£500",
    summary:
      "Make it easier for customers to find you, book a service or buy online.",
    detail:
      "Start with a responsive business website and Google Business Profile setup for eligible businesses. We can also connect bookings, build an online shop or create a custom ordering system.",
  },
  {
    name: "AI integration",
    icon: BrainCircuit,
    price: "£750",
    summary:
      "Give your team an assistant that can search documents and draft replies.",
    detail:
      "We start with examples from your team, define which answers need human review and test performance on real tasks before connecting an assistant to your tools.",
  },
  {
    name: "Data science & analytics",
    icon: ChartNoAxesCombined,
    price: "£500",
    summary:
      "Bring scattered reports together and use sales history to forecast demand.",
    detail:
      "We check data quality, agree on the decisions your dashboard should support and build reports in Power BI or a custom app. For machine learning projects we compare predictions against a simple baseline.",
  },
  {
    name: "Business automation",
    icon: Workflow,
    price: "£500",
    summary:
      "Move enquiries, orders and updates between your existing tools automatically.",
    detail:
      "We map one repetitive workflow, build the connections and test the exceptions. For example, every new quote request could create a task, with a reminder if nobody follows up.",
  },
  {
    name: "IT infrastructure & cloud",
    icon: Cloud,
    price: "£500",
    summary:
      "Set up cloud hosting, databases and dependable deployment workflows.",
    detail:
      "We review existing infrastructure, access and running costs. Your agreed scope can cover a migration, automated deployments, backups and written recovery steps.",
  },
  {
    name: "Custom software",
    icon: CodeXml,
    price: "£1,500",
    summary:
      "Build a portal, internal tool or new product around the way your team works.",
    detail:
      "We scope the smallest useful release together, demonstrate working features at agreed milestones and hand over source code and operating instructions at launch.",
  },
];
export const projects = [
  {
    name: "UK Asia Grill",
    sector: "Hospitality",
    url: "https://www.ukasiagrill.co.uk/",
    image: 3,
    summary: "Online ordering and kitchen operations",
    detail:
      "Customers need a simple route from the menu to checkout. Kitchen staff need an accurate view of incoming orders. The project connects a mobile menu, Stripe checkout and a live kitchen dashboard through a shared order record.",
  },
  {
    name: "Alpha Autos",
    sector: "Automotive",
    url: "https://alphasautos.co.uk/",
    image: 5,
    summary: "Accident support and repair enquiries",
    detail:
      "A driver looking for help after an accident has different questions from someone booking a service. Separate routes explain claims, repairs and engineer reports, with direct ways to contact the Tottenham workshop.",
  },
  {
    name: "Blackhorse Barber",
    sector: "Personal care",
    url: "https://www.blackhorsebarber.co.uk/",
    image: 4,
    summary: "A digital storefront for a local barber",
    detail:
      "The design brings the atmosphere of the shop online through monochrome photography and restrained motion. Customers can find services, location details and the booking link on their phone.",
  },
];
export const insights = [
  [
    "Demand Intelligence",
    "Do personalised recommendations beat popular picks?",
    "Demand-Intelligence",
    "A recommendation model can look impressive until it meets a strong popularity baseline. Across five rolling test quarters on Steam reviews, combining three approaches with validation-tuned weights improved NDCG@10 by 7–24% against a fixed 50/50 blend. These results measure ranking quality offline. Sales impact would need a separate live experiment.",
  ],
  [
    "EdgeAuth",
    "How should a face verification system be evaluated?",
    "Facial-Recognition-Smart-Lock",
    "Average recognition performance can hide important differences between groups. The project examines false matches alongside device constraints. For a deployment decision, establish the acceptable error rates, inspect the worst-performing slices and measure latency on the target hardware.",
  ],
  [
    "Differential privacy",
    "How much accuracy does privacy cost?",
    "dp-insurance",
    "Adding noise to individual features and training with private gradients affect a model differently. The research compares predictive performance at different privacy budgets and examines how results change across geographic samples. A useful evaluation reports privacy assumptions alongside model quality.",
  ],
];
export const plans = [
  [
    "Essential",
    "£500",
    "For a local business getting online.",
    "Up to five pages",
    "Google Business Profile setup*",
    "Enquiry form and basic SEO",
    "Two revision rounds",
    "30 days of bug fixes",
  ],
  [
    "Business",
    "£1,000",
    "For bookings and growing teams.",
    "Up to ten pages",
    "Everything in Essential",
    "Booking tool integration",
    "Three revision rounds",
    "60 days of bug fixes",
  ],
  [
    "Advanced",
    "£2,000",
    "For a custom online service.",
    "Page count agreed in scope",
    "Payments and online orders",
    "Database and backend",
    "Custom workflow automation",
    "90 days of bug fixes",
  ],
];
export const faq = [
  [
    "What does the £500 website include?",
    "A responsive site of up to five pages using your content, basic search optimisation, an enquiry form, analytics setup if required and two rounds of changes. We can help eligible businesses set up a free Google Business Profile with the owner’s permission.",
  ],
  [
    "How long will the project take?",
    "We agree delivery dates after reviewing your content, integrations and feedback schedule. We split larger builds into milestones so you can review progress before launch.",
  ],
  [
    "How do payments work?",
    "For fixed-price builds, we agree the scope in writing, take 50% to start and collect the balance before handover. We quote any additional work before starting it.",
  ],
  [
    "Who owns the website and accounts?",
    "Our standard handover includes the custom source code after final payment. Your domain and business accounts stay under your control. Third-party software and assets retain their own licences.",
  ],
  [
    "Can you support an existing system?",
    "Yes. We first review the stack and access requirements. Ongoing support starts at £50 a month with hours, response times and coverage agreed in advance.",
  ],
  [
    "Do you work outside London?",
    "Yes. We work remotely with businesses across the UK, from independent shops to teams within larger organisations.",
  ],
];
