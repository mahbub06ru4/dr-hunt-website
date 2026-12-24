/* Dr. Steven R. Hunt. Facts taken on 2026-12-24 from the official WashU Medicine profile:
 * https://surgery.wustl.edu/people/steven-hunt-md/
 * Dr. Hunt must confirm every line before this is published. Do not add anything that is not confirmed. */
window.DOCTOR_DATA = {
  profile: {
    name: "Dr. Steven R. Hunt",
    shortName: "Dr. Hunt",
    title: "Colon and Rectal Surgeon",
    official: "https://surgery.wustl.edu/people/steven-hunt-md/",
    phone: "314-454-7177",
    intro:
      "Professor of Surgery in the Division of Colon and Rectal Surgery at WashU Medicine in St. Louis, specializing in colon cancer.",
    biography: [
      "Dr. Steven R. Hunt is a colon and rectal surgeon specializing in colon cancer, with expertise in anorectal diseases, intestinal stomas and fecal incontinence.",
      "Dr. Hunt earned a medical degree from Stanford University, then completed general surgery residency and a colon and rectal surgery fellowship at WashU Medicine."
    ]
  },

  facts: [
    { value: "1997", label: "Medical degree, Stanford" },
    { value: "2", label: "American board certifications" },
    { value: "3", label: "Clinic locations" }
  ],

  affiliations: ["Barnes-Jewish Hospital", "Siteman Cancer Center", "Center for Advanced Medicine"],

  timeline: [
    { period: "1997", kind: "Medical degree", title: "Doctor of Medicine (MD)", place: "Stanford University School of Medicine, Stanford, CA" },
    { period: "2004", kind: "Residency", title: "General Surgery Residency", place: "WashU Medicine, St. Louis, MO" },
    { period: "2005", kind: "Fellowship", title: "Colon and Rectal Surgery Fellowship", place: "WashU Medicine, St. Louis, MO" },
    { period: "Today", kind: "Current role", title: "Professor of Surgery", place: "Division of Colon and Rectal Surgery, WashU Medicine" }
  ],

  credentials: [
    { icon: "shield", title: "Board certifications", items: ["American Board of Surgery", "American Board of Colon and Rectal Surgery"] },
    { icon: "book", title: "Research interests", items: ["Local treatment of rectal cancer", "Inflammatory bowel disease", "Patient outcomes and enhanced recovery after surgery", "Reducing the cost of colon cancer care"] },
    { icon: "award", title: "Recognition", items: ["Moley Mentorship Award", "Top Doctors 2021"] }
  ],

  specialties: [
    { icon: "target", name: "Colon and rectal cancer", items: ["Colon cancer", "Rectal cancer", "Anal cancer", "Colon polyps", "Hereditary colorectal cancer syndromes"] },
    { icon: "stethoscope", name: "Inflammatory and bowel conditions", items: ["Ulcerative colitis", "Crohn’s disease", "Diverticulitis", "Constipation"] },
    { icon: "clipboard", name: "Anorectal conditions", items: ["Hemorrhoids and hemorrhoidectomy", "Fissures and fistulas", "Abscesses", "Condyloma", "Pilonidal cysts"] },
    { icon: "shield", name: "Function and support", items: ["Fecal incontinence", "Rectal prolapse", "Intestinal stomas"] },
    { icon: "scope", name: "Screening", items: ["Colonoscopy"] }
  ],

  locations: [
    { code: "1", name: "Siteman Cancer Center", address: "4500 Forest Park Avenue, 5th Floor", city: "St. Louis, MO 63108" },
    { code: "2", name: "Center for Advanced Medicine – South County", address: "5201 Midamerica Plaza, Suite 2300", city: "St. Louis, MO 63129" },
    { code: "3", name: "Siteman Cancer Center – South County", address: "5225 Midamerica Plaza", city: "St. Louis, MO 63129" }
  ],

  /* General advice only. Add office policies only when Dr. Hunt's office supplies them. */
  patientInfo: [
    { icon: "phone", title: "Making an appointment", items: ["Call 314-454-7177.", "Ask whether your insurance plan is accepted.", "Ask which location and time suit your visit."] },
    { icon: "bag", title: "What to bring", items: ["Photo ID and insurance card.", "A list of your medicines, with doses.", "Recent test results, scans and referral letters."] },
    { icon: "user", title: "Preparing for your visit", items: ["Write down your questions.", "Note when your symptoms started.", "Bring a family member or friend if it helps."] },
    { icon: "repeat", title: "After your visit", items: ["Follow the instructions you were given.", "Call the office if you have concerns."] }
  ],

  faqs: [
    { q: "How do I book an appointment?", a: "Call 314-454-7177. This website does not take bookings." },
    { q: "Do I need a referral?", a: "It depends on your insurance plan. Check with your insurer and the office before your visit." },
    { q: "Can I send medical details through this website?", a: "No. Please discuss them with the office or at your visit." },
    { q: "What should I do in an emergency?", a: "Call 911 or go to the nearest emergency department." }
  ]
};
