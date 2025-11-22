// Product data
const PRODUCTS = [
  {
    id: 1,
    name: "Amidon drops",
    category: "Drops",
    image: "./images/red/AmroKidz\ drops.jpg",
    shortDescription: "Immune system support capsules with proprietary micronutrient blend.",
    composition: "Each 1ml contains: Each 1ml contains domperidone 10mg",
    applications: [
      "Support for compromised immune systems",
      "Preventative care during seasonal health challenges",
      "Post-operative nutritional support"
    ],
    dosage: "Adults: 1 capsule twice daily with meals. Children over 12 years: 1 capsule daily with a meal.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep out of reach of children.",
    technicalSpecifications: [
      "Capsule size: Standard size 0 vegetable capsule",
      "Dissolution time: <30 minutes",
      "Shelf life: 36 months from date of manufacture",
      "Formulation pH: 6.8 ± 0.2"
    ],
    isFeatured: 1
  },
  {
    id: 2,
    name: "Aptered",
    category: "Drops",
    image: "./images/red/Aptered\ drop.JPG",
    shortDescription: "Improves appetite.",
    composition: "Cyproheptadine 30 ml",
    applications: [
      "Improves appetitite, promotes weight gain , stimulates inetestinal and pancreatic enzyme functions",
      ", improves liver function by lypotropic action ",
      
    ],
    dosage: "Adults: 1 capsule daily with a meal containing fat for optimal absorption.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Refrigeration recommended after opening.",
    technicalSpecifications: [
      "Proprietary extended-release matrix",
      "Capsule size: Standard size 00 gelatin capsule",
      "Dissolution profile: 20% at 2 hours, 80% at 10 hours",
      "Shelf life: 24 months from date of manufacture"
    ],
    isFeatured: 1
  },
  {
    id: 3,
    name: "APTERED",
    category: "Syrup",
    image: "./images/red/Aptered\ syrup.jpg",
    shortDescription: "Improves appetite and weight gain.",
    composition: "Cyproheptadine 2 mg + Tricholine citrate 275 mg.",
    applications: [
      "Improves appetitite, promotes weight gain , stimulates inetestinal and pancreatic enzyme functions.",
      "in Anorexia- Hepato biliary disorders, Chronic Dyspepsia-Fatty liver",
      
    ],
    dosage: "Adults: 1 capsule twice daily with meals. Best results observed when taken consistently for at least 8 weeks.",
    storage: "Store below 20°C in a dry place, protected from light and moisture. Keep in original container.",
    technicalSpecifications: [
      "Capsule size: Standard size 0 veggie capsule",
      "Liposomal delivery system for enhanced bioavailability",
      "Dissolution time: <45 minutes",
      "Shelf life: 24 months from date of manufacture"
    ],
    isFeatured: 1
  },
  {
    id: 4,
    name: "Amrokidz",
    category: "Drops",
    image: "./images/red/AmroKidz\ drops.jpg",
    shortDescription: "The Mucolytic Bronchodialater and Expectorant.",
    composition: "",
    applications: [
      "Bronchitis,Bronchospasm,Asthmatic cough,Bronchopulmonary disorders.",
      
    ],
    dosage: "Adults: 1 tablet twice daily with meals. Best taken 30 minutes before meals for optimal effectiveness.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container with desiccant.",
    technicalSpecifications: [
      "Dual-phase release technology",
      "Tablet hardness: 12-14 kp",
      "Disintegration time (immediate layer): <15 minutes",
      "Dissolution profile (extended layer): 25% at 2 hours, 90% at 8 hours",
      "Shelf life: 36 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 5,
    name: "Amrokidz",
    category: "Syrup",
    image: "./images/red/AmroKidz\ syrup.JPG",
    shortDescription: "The Mucolytic Bronchodialater and Expectorant.",
    composition: "Ambroxol Hcl 7.5mg+Levosolbutamol 0.5mg+Guaiphenesin 12.5mg. 100ml syrup",
    applications: [
      "Bronchitis,Bronchospasm,Asthmatic cough,Bronchopulmonary disorders",
      
      
    ],
    dosage: "Adults: 1 tablet twice daily with meals. For enhanced absorption, avoid taking with foods high in oxalic acid.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep out of reach of children.",
    technicalSpecifications: [
      "Film-coated tablet for improved stability",
      "Matrix formulation for optimal absorption",
      "Tablet hardness: 10-12 kp",
      "Disintegration time: <30 minutes",
      "Shelf life: 36 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 6,
    name: "Babylan",
    category: "Tablets",
    image: "./images/red/Babylan\ tab.JPG",
    shortDescription: "In Reflux Disorders",
    composition: "LANSAPRAZOL 15MG and 30MG Disintigrating Tablets ",
    applications: [
      "Provide the most potent anti reflux effect by blocking the final common pathway in gastric acid secretion.",
      "Babylan plasma elemination half-life is 1.5 hr, FOR CHILDREN between 6-11 years of age is safe and well tolerated.",
      "Used in Gerd, Duodenal and gastric ulcer, Reflex oesophagitis, Prophylaxis in reflux oesophagitis"
    ],
    dosage: "Adults: 1 tablet three times daily. May be increased to 2 tablets three times daily during periods of increased need.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container with desiccant.",
    technicalSpecifications: [
      "Quick-dissolving tablet formulation",
      "Tablet hardness: 8-10 kp",
      "Disintegration time: <15 minutes",
      "Pleasant mint flavoring",
      "Shelf life: 24 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 7,
    name: "BACTOCIN",
    category: "Ointment",
    image: "assets/images/products/tablets-4.png",
    shortDescription: "Bio protection from variety of skin infections.",
    composition: "MUPIROCIN 2% Cream",
    applications: [
      "Monotherapy with mupirocin 2% should be as a primary treatment alternative for pitted keratolysis ",
      "Excellent in vitro activity against staphylococci and most strptococci",
      "Used in Impetigo,Carbuncies,Folliculitis,Erythema."
    ],
    dosage: "Adults: 1 tablet twice daily with meals. Up to 2 tablets twice daily may be recommended by healthcare providers for intensive support.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container with desiccant.",
    technicalSpecifications: [
      "Enteric-coated tablets to bypass gastric degradation",
      "Tablet hardness: 12-14 kp",
      "Disintegration time (in intestinal fluid): <45 minutes",
      "Dissolution profile: >80% at pH 6.8",
      "Shelf life: 24 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 8,
    name: "CALWILL-K2",
    category: "Tablets",
    image: "./images/red/Calwillk2\ tab.JPG",
    shortDescription: "Used in various types of treatment.",
    composition: "Coral Calcium 225mg + Methylcobalamin 1500 mcg + vitamin B6 3mg + Vitamin K2-7 45 mcg + Folic Acid 1.5 mg + Vitamin D3 1000 IU ",
    applications: [
      "Pregnancy and Lactation.",
      "Post menopausal osteoporosis, Fractures and Senile Osteoporosis.",
      "Drug induced Osteoporosis."
    ],
    dosage: "Adults: 10mL twice daily. Children 6-12 years: 5mL twice daily. Children 2-5 years: 2.5mL twice daily. Best taken directly or mixed with small amount of water.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Refrigerate after opening and use within 30 days.",
    technicalSpecifications: [
      "Preservative system: Potassium sorbate and citric acid",
      "pH: 4.2 ± 0.2",
      "Osmolality: 1950 ± 100 mOsm/kg",
      "Viscosity: 320 ± 50 cP at 25°C",
      "Shelf life: 24 months unopened, 30 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 9,
    name: "CEFPOMAX",
    category: "Syrups",
    image: "./images/red/Ceefpomax-50\ Syrup.jpg",
    shortDescription: "THE BEST AMONG CEPHALASPORINES THAT RESTRICT LETHAL PATHOGENS.",
    composition: " Each 30ml contains CEFPODOXIME 50mg and also available in  100mg ",
    applications: [
      "Skin and soft tissue infections, UTI infections.",
      "Surgical prophylaxis and complicated wounds",
      "Promising results in typhoid fever"
    ],
    dosage: "Adults: 15mL three times daily, preferably 30 minutes before meals. Children over 12 years: 10mL three times daily.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Refrigerate after opening and use within 45 days.",
    technicalSpecifications: [
      "Preservative system: Potassium sorbate",
      "pH: 6.0 ± 0.3",
      "Osmolality: 850 ± 100 mOsm/kg",
      "Viscosity: 450 ± 50 cP at 25°C",
      "Shelf life: 24 months unopened, 45 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 10,
    name: "CORALCAL",
    category: "Tablets",
    image: "./images/red/Coralcal_tab.JPG",
    shortDescription: "High bioavailable calcium upto 90%.",
    composition: "Coral Calcium eq.to elemental Calcium 500mg + Vitamin D3 500 IU Tablets",
    applications: [
      "Increase bone mineral density in shorter period ",
      "Pregnancy and Lactation",
      "Post menopausal osteoporosis, Fractures and Senile Osteoporosis."
    ],
    dosage: "Adults: 10mL every 4-6 hours as needed, not exceeding 60mL in 24 hours. Children 6-12 years: 5mL every 6-8 hours, not exceeding 30mL in 24 hours.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original bottle tightly closed.",
    technicalSpecifications: [
      "Preservative system: Sodium benzoate",
      "pH: 5.0 ± 0.3",
      "Osmolality: 1200 ± 150 mOsm/kg",
      "Viscosity: 280 ± 40 cP at 25°C",
      "Shelf life: 24 months unopened, 30 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 11,
    name: "Genkast plus",
    category: "Tablets",
    image: "./images/red/Genkast-Plus_tab.JPG",
    shortDescription: "Enhanses asthma control when added to inhaled corticosteroids",
    composition: "Each tablet contains: MONTELUKAST 4MG + LEVOCETRIZINE Hcl 2.5mg",
    applications: [
      "Potent leukotrine receptor antagonist",
      "Releives all kinds of allergic symptoms",
      "Used in - ASTHMA , EXERCISE INDUCED BRONCHOCONSTRICTION and ALLERGIC RHINITIS"
    ],
    dosage: "1-2 drops in affected eye(s) 3-4 times daily or as directed by an eye care professional.",
    storage: "Store below 25°C. Do not freeze. Discard 28 days after opening.",
    technicalSpecifications: [
      "Preservative-free formula",
      "pH: 7.2 ± 0.2",
      "Osmolality: 290 ± 10 mOsm/kg",
      "Viscosity: 15 ± 3 cP at 25°C",
      "Sterile until opened",
      "Shelf life: 24 months unopened, 28 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 12,
    name: "GENKAST FORT",
    category: "Tablets",
    image: "./images/red/Genkast-Fort\ tab.JPG",
    shortDescription: "Enhanses asthma control when added to inhaled corticosteroids",
    composition: "Each tablet contains: MONTELUKAST 10MG + LEVOCETRIZINE Hcl 5mg",
    applications: [
      "Potent leukotrine receptor antagonist",
      "Releives all kinds of allergic symptoms",
      "Used in - ASTHMA , EXERCISE INDUCED BRONCHOCONSTRICTION and ALLERGIC RHINITI"
    ],
    dosage: "Adults and children over 12 years: 5-10 drops in affected ear twice daily for up to 4 days, or as directed by a healthcare professional.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep bottle tightly closed when not in use.",
    technicalSpecifications: [
      "Preservative system: Benzalkonium chloride",
      "pH: 5.5 ± 0.3",
      "Delivery system: Metered dropper for accurate dosing",
      "Shelf life: 24 months unopened, 90 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 13,
    name: "Genkast plus",
    category: "Syrup",
    image: "./images/red/Genkast-plus.JPG",
    shortDescription: "Enhanses asthma control when added to inhaled corticosteroids.",
    composition: "Each 5 mL contains: MONTELUKAST 4MG + LEVOCETRIZINE Hcl 2.5mg ",
    applications: [
      "Potent leukotrine receptor antagonis",
      "Releives all kinds of allergic symptoms",
      "Used in - ASTHMA , EXERCISE INDUCED BRONCHOCONSTRICTION and ALLERGIC RHINITI"
    ],
    dosage: "Adults and children over 6 years: 2-3 drops in each nostril up to 4 times daily or as needed.",
    storage: "Store below 25°C. Discard 30 days after opening.",
    technicalSpecifications: [
      "Preservative-free formula",
      "pH: 6.5 ± 0.2",
      "Osmolality: 290 ± 15 mOsm/kg",
      "Delivery system: Calibrated dropper",
      "Shelf life: 24 months unopened, 30 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 14,
    name: "VD 800",
    category: "Drops",
    image: "./images/red/VD\ 800\ Drops.jpg",
    shortDescription: "THE SUNSHINE VITAMIN.",
    composition: "CHOLECALCIFEROL 30ml drops each ml contains  CHOLECALCIFEROL 800 IU ",
    applications: [
      "FOR HEALTHY GROWTH",
      "BUILDING UP STRONG BONES",
      "IT IS A FAT SOLUBLE VITAMIN THAT HELPS IN ABSORPTION OF CALCIUM AND PHOSPHORUS"
    ],
    dosage: "Adults: 1 capsule daily, preferably in the morning on an empty stomach.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container with desiccant.",
    technicalSpecifications: [
      "Capsule size: Standard size 1 vegetable capsule",
      "Dissolution time: <30 minutes",
      "Shelf life: 24 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 15,
    name: "SPASOMAP",
    category: "Drops",
    image: "./images/red/Spasomap.jpg",
    shortDescription: "SUPERIOR MOLECULE WITH TRIPLE BENEFITS.",
    composition: "Each mL contains: DIL OIL 0.005ml + FENNEL OIL 0.0007ml + SIMETHICONE 40mg",
    applications: [
      "Relieves - colic pain",
      "Gripping pain",
      "FLATULENCE"
    ],
    dosage: "Apply 2-3 drops to affected areas of clean skin twice daily, gently massaging until absorbed.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep bottle tightly closed when not in use.",
    technicalSpecifications: [
      "Preservative system: Phenoxyethanol and ethylhexylglycerin",
      "pH: 5.5 ± 0.3",
      "Liposomal delivery system for enhanced penetration",
      "Dropper with precision tip for targeted application",
      "Shelf life: 24 months unopened, 90 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 16,
    name: "VIZZ",
    category: "Tablets",
    image: "./images/red/Vizz\ tab.JPG",
    shortDescription: "A THERAPEUTIC FORMULA FOR COMPLETE NUTRITIONAL SUPPORT.",
    composition: "Each tablet contains: MULTIVITAMIN , MINERALS , VITAMIN D2 , ZINC , GRAPE SEDD EXTRACT TABLETS",
    applications: [
      "Vit A,C,E that fights free radicals",
      "Prevents degenerative effects of diabetes",
      "Used in - Post operative cases, in poor diet and illness , alcoholics , promotes production of energy"
    ],
    dosage: "Adults: 1 tablet daily with food. Best absorbed when taken with vitamin C-rich foods or juices.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container.",
    technicalSpecifications: [
      "Enteric-coated tablet to reduce gastric irritation",
      "Tablet hardness: 10-12 kp",
      "Disintegration time (in intestinal fluid): <30 minutes",
      "Shelf life: 36 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 17,
    name: "VIZZ",
    category: "Syrup",
    image: "./images/red/VIZZ\ syrup.jpg",
    shortDescription: "A THERAPEUTIC FORMULA FOR COMPLETE NUTRITIONAL SUPPORT..",
    composition: "MULTIVITAMIN , MULTIMINERALS , AMINO ACID WITH LYCOPENE SYRUP ",
    applications: [
      "Vit A,C,E that fights free radicals",
      "Prevents degenerative effects of diabetes",
      "Used in - Post operative cases, in poor diet and illness , alcoholics , promotes production of energy"
    ],
    dosage: "Adults: 1 tablet daily with food. Best absorbed when taken with vitamin C-rich foods or juices.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container.",
    technicalSpecifications: [
      "Enteric-coated tablet to reduce gastric irritation",
      "Tablet hardness: 10-12 kp",
      "Disintegration time (in intestinal fluid): <30 minutes",
      "Shelf life: 36 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 18,
    name: "VIZZ",
    category: "Drops",
    image: "./images/red/VIZZ\ Drops.jpg",
    shortDescription: "A THERAPEUTIC FORMULA FOR COMPLETE NUTRITIONAL SUPPORT.",
    composition: "DHA with MULTIVITAMIN AND MULTIMINERALS DROPS",
    applications: [
      "Vit A,C,E that fights free radicals",
      "DHA plays a crucial  role in brain and eye devolopment",
      "Supports heart helth and reduce inflamation"
    ],
    dosage: "Adults: 1 tablet daily with food. Best absorbed when taken with vitamin C-rich foods or juices.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container.",
    technicalSpecifications: [
      "Enteric-coated tablet to reduce gastric irritation",
      "Tablet hardness: 10-12 kp",
      "Disintegration time (in intestinal fluid): <30 minutes",
      "Shelf life: 36 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 19,
    name: "RESTOMAP",
    category: "Syrup",
    image: "./images/red/Restamop.JPG",
    shortDescription: "DUAL ATTACK TO COMBACT COUGH AND COLD .",
    composition: "DEXTRAMETHORPHAN HYDROBROMIDE 10mg + CHOLRPHENIRAMINE MALEATE 2mg syrup",
    applications: [
      "Used in- nasal decongestant , anti-tussive drug, ",
      "No cardiovascular side effects",
      "Offers desired relief in cough of various origins"
    ],
    dosage: "Adults: 1 tablet daily with food. Best absorbed when taken with vitamin C-rich foods or juices.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container.",
    technicalSpecifications: [
      "Enteric-coated tablet to reduce gastric irritation",
      "Tablet hardness: 10-12 kp",
      "Disintegration time (in intestinal fluid): <30 minutes",
      "Shelf life: 36 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 20,
    name: "REST",
    category: "Syrup",
    image: "./images/red/Rest\ syrup.JPG",
    shortDescription: "SPECIFIC ACTION AGAINST COLD AND FLU",
    composition: "PHENYIEPHRINE Hcl 5mg + CHOLRPHENIRAMINE MALEATE 2mg IN 60 ML SYRUP",
    applications: [
      "COUGH AND COLD",
      "FEVER",
      "FLU"
    ],
    dosage: "Adults: 1 tablet daily with food. Best absorbed when taken with vitamin C-rich foods or juices.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container.",
    technicalSpecifications: [
      "Enteric-coated tablet to reduce gastric irritation",
      "Tablet hardness: 10-12 kp",
      "Disintegration time (in intestinal fluid): <30 minutes",
      "Shelf life: 36 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 21,
    name: "REST",
    category: "Drops",
    image: "./images/red/Rest.jpg",
    shortDescription: "SPECIFIC ACTION AGAINST COLD AND FLU.",
    composition: "PHENYIEPHRINE Hcl 5mg + CHOLRPHENIRAMINE MALEATE 2mg IN 15 ml DROPS",
    applications: [
      "COUGH AND COLD",
      "FEVER",
      "FLU"
    ],
    dosage: "Adults: 1 tablet daily with food. Best absorbed when taken with vitamin C-rich foods or juices.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container.",
    technicalSpecifications: [
      "Enteric-coated tablet to reduce gastric irritation",
      "Tablet hardness: 10-12 kp",
      "Disintegration time (in intestinal fluid): <30 minutes",
      "Shelf life: 36 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 22,
    name: "REST PLUS",
    category: "Syrup",
    image: "./images/red/Rest\ PLus.JPG",
    shortDescription: "PROTECT YOUR KID FROM COLD-E-QUENCES",
    composition: "PHENYIEPHRINE Hcl 2mg + CHOLRPHENIRAMINE MALEATE 2mg + PARACETAMOL 250 mg in 60 ml syrup",
    applications: [
      "COUGH AND COLD",
      "FEVER",
      "FLU"
    ],
    dosage: "Adults: 1 capsule twice daily with meals. Children over 12 years: 1 capsule daily with a meal.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep out of reach of children.",
    technicalSpecifications: [
      "Capsule size: Standard size 0 vegetable capsule",
      "Dissolution time: <30 minutes",
      "Shelf life: 36 months from date of manufacture",
      "Formulation pH: 6.8 ± 0.2"
    ],
    isFeatured: 0
  },
  {
    id: 23,
    name: "METACOX TH",
    category: "Tablets",
    image: "./images/red/Metacox-th\ tab.JPG",
    shortDescription: "CURE PAIN & INFKAMATION WITH POWERFUL COMBINATION.",
    composition: "ETORICOXIB 60mg + THIOCOLCHICOSIDE 4mg tablets",
    applications: [
      "Effective in management of arthritis and pain",
      "Significantly removes symptoms and disability associated with chronic lower back pain leading to improvements in physical functioning and quality of life.",
      "Used in - GOUTY ARTHRITIS , SPONDYLITIS , DENTAL PAIN , OSTEOARTHRITIS , CHRONIC LOW BACK PAIN."
    ],
    dosage: "Adults: 1 capsule daily with a meal containing fat for optimal absorption.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Refrigeration recommended after opening.",
    technicalSpecifications: [
      "Proprietary extended-release matrix",
      "Capsule size: Standard size 00 gelatin capsule",
      "Dissolution profile: 20% at 2 hours, 80% at 10 hours",
      "Shelf life: 24 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 24,
    name: "PULMONORM",
    category: "Tablets",
    image: "./images/red/Pulmonorm\ tab.JPG",
    shortDescription: "POWERFUL MUCOLYTIC WITH VERSATILE ACTIVITY",
    composition: "ACEBROPHYLINE 100mg + N-ACETYL L-CYSTEINE 600mg.",
    applications: [
      "An airway mucus regulator with anti-inflammatory action.",
      "Mucoregular and bronchodialater drug",
      "Used in - cystic fibrosis , bronchial asthma , bronchiectasis."
    ],
    dosage: "Adults: 1 capsule twice daily with meals. Best results observed when taken consistently for at least 8 weeks.",
    storage: "Store below 20°C in a dry place, protected from light and moisture. Keep in original container.",
    technicalSpecifications: [
      "Capsule size: Standard size 0 veggie capsule",
      "Liposomal delivery system for enhanced bioavailability",
      "Dissolution time: <45 minutes",
      "Shelf life: 24 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 25,
    name: "MM D3 60 K",
    category: "Tablets",
    image: "./images/red/MMD3\ tab.JPG",
    shortDescription: "MARK UP THE VITAMIN D LEVELS OF THE BODY.",
    composition: "Each tablet contains: VITAMIN D3 60,000 IU",
    applications: [
      "RESTORES VITAMIN D LEVELS",
      "ENHANCES CALCIUM ABSORPTION AND CALCIUM REUPTAKE , IMPROVES SKELETAL MUSCLE STRENGTH , INCREASES SERUM 25(OH) D LEVELS IN VIT D DEFICIENCY",
      "USED IN- HYPOVITAMINOSIS , CHRONIC KIDNEY DISEASE , OSTEOPROSIS , CORONARY HEART DISEASE , FRACTURE , DIABETES."
    ],
    dosage: "Adults: 1 tablet twice daily with meals. Best taken 30 minutes before meals for optimal effectiveness.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container with desiccant.",
    technicalSpecifications: [
      "Dual-phase release technology",
      "Tablet hardness: 12-14 kp",
      "Disintegration time (immediate layer): <15 minutes",
      "Dissolution profile (extended layer): 25% at 2 hours, 90% at 8 hours",
      "Shelf life: 36 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 26,
    name: "MYROFER-XT",
    category: "Tablets",
    image: "",
    shortDescription: "FOR FASTER AND MORE CONSISTENT RISE IN HAEMOGLOBIN.",
    composition: "Each tablet contains: FERROUS ASCORBATE 100mg + FOLIC ACID 1.5mg + ZINC 22.5mg + B12-15mg.",
    applications: [
      "Faster rise in haemoglobin due to 3 times more absorption than ferric form of iron",
      "Dose not dissociate in GI tract",
      "19% higher increase in ferritin level than carbonyl iron."
    ],
    dosage: "Adults: 1 tablet twice daily with meals. For enhanced absorption, avoid taking with foods high in oxalic acid.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep out of reach of children.",
    technicalSpecifications: [
      "Film-coated tablet for improved stability",
      "Matrix formulation for optimal absorption",
      "Tablet hardness: 10-12 kp",
      "Disintegration time: <30 minutes",
      "Shelf life: 36 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 27,
    name: "KIVICAL FORT",
    category: "Tablets",
    image: "./images/red/KIVICAL-FORT.jpg",
    shortDescription: "FOR COMPLETE CALCIUM SUPPLEMENTATION .",
    composition: "Each tablet contains: CALCIUM CITRATE MALATE 1000mg + CALCITRIOL 0.25 mcg.",
    applications: [
      "High bioavailability of calcium up to 90%",
      "Helps to devolop proper muscle contraction and nerve impulse transmission",
      "Used in - PREGNANCY & LACTATION , POST MENOPAUSAL OSTEOPOROSIS , FRACTURES AND SENILE OSTEOPOROSIS."
    ],
    dosage: "Adults: 1 tablet three times daily. May be increased to 2 tablets three times daily during periods of increased need.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container with desiccant.",
    technicalSpecifications: [
      "Quick-dissolving tablet formulation",
      "Tablet hardness: 8-10 kp",
      "Disintegration time: <15 minutes",
      "Pleasant mint flavoring",
      "Shelf life: 24 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 28,
    name: "HepatoGuard",
    category: "Tablets",
    image: "",
    shortDescription: "Liver support complex with milk thistle and advanced antioxidants.",
    composition: "Each tablet contains: Milk Thistle extract (80% silymarin) (200mg), N-Acetyl Cysteine (250mg), Alpha-lipoic acid (100mg), Artichoke extract (150mg), Turmeric extract (100mg)",
    applications: [
      "Support for liver detoxification pathways",
      "Hepatic support during medication therapies",
      "Support during recovery from hepatic stress"
    ],
    dosage: "Adults: 1 tablet twice daily with meals. Up to 2 tablets twice daily may be recommended by healthcare providers for intensive support.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container with desiccant.",
    technicalSpecifications: [
      "Enteric-coated tablets to bypass gastric degradation",
      "Tablet hardness: 12-14 kp",
      "Disintegration time (in intestinal fluid): <45 minutes",
      "Dissolution profile: >80% at pH 6.8",
      "Shelf life: 24 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 29,
    name: "ImmunoSyrup",
    category: "Syrups",
    image: "",
    shortDescription: "Comprehensive immune support in a pleasant-tasting elderberry base.",
    composition: "Each 10mL contains: Elderberry extract (3g), Vitamin C (250mg), Zinc (7.5mg), Echinacea extract (150mg), Propolis extract (100mg), Honey (2g)",
    applications: [
      "Immune system support during seasonal challenges",
      "Soothing of irritated throat tissues",
      "Support during recovery from temporary immune stress"
    ],
    dosage: "Adults: 10mL twice daily. Children 6-12 years: 5mL twice daily. Children 2-5 years: 2.5mL twice daily. Best taken directly or mixed with small amount of water.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Refrigerate after opening and use within 30 days.",
    technicalSpecifications: [
      "Preservative system: Potassium sorbate and citric acid",
      "pH: 4.2 ± 0.2",
      "Osmolality: 1950 ± 100 mOsm/kg",
      "Viscosity: 320 ± 50 cP at 25°C",
      "Shelf life: 24 months unopened, 30 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 30,
    name: "GastroCalm",
    category: "Syrups",
    image: "",
    shortDescription: "Gastrointestinal support with demulcent herbs and prebiotics.",
    composition: "Each 15mL contains: Aloe vera inner leaf juice (5mL), Slippery elm bark extract (250mg), Marshmallow root extract (200mg), FOS prebiotic fiber (3g), Ginger extract (100mg), Chamomile extract (100mg)",
    applications: [
      "Soothing of irritated GI mucosa",
      "Support during episodes of digestive discomfort",
      "Prebiotic support for gut microbiome balance"
    ],
    dosage: "Adults: 15mL three times daily, preferably 30 minutes before meals. Children over 12 years: 10mL three times daily.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Refrigerate after opening and use within 45 days.",
    technicalSpecifications: [
      "Preservative system: Potassium sorbate",
      "pH: 6.0 ± 0.3",
      "Osmolality: 850 ± 100 mOsm/kg",
      "Viscosity: 450 ± 50 cP at 25°C",
      "Shelf life: 24 months unopened, 45 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 31,
    name: "BronchoClear",
    category: "Syrups",
    image: "",
    shortDescription: "Expectorant formula with mucolytic compounds and soothing herbs.",
    composition: "Each 10mL contains: Guaifenesin (100mg), N-Acetyl Cysteine (200mg), Ivy leaf extract (100mg), Wild cherry bark extract (150mg), Eucalyptus oil (10mg), Honey (2g)",
    applications: [
      "Support for productive airway clearance",
      "Soothing of irritated throat and bronchial tissues",
      "Support during seasonal respiratory challenges"
    ],
    dosage: "Adults: 10mL every 4-6 hours as needed, not exceeding 60mL in 24 hours. Children 6-12 years: 5mL every 6-8 hours, not exceeding 30mL in 24 hours.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original bottle tightly closed.",
    technicalSpecifications: [
      "Preservative system: Sodium benzoate",
      "pH: 5.0 ± 0.3",
      "Osmolality: 1200 ± 150 mOsm/kg",
      "Viscosity: 280 ± 40 cP at 25°C",
      "Shelf life: 24 months unopened, 30 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 32,
    name: "OcuClear",
    category: "Drops",
    image: "",
    shortDescription: "Advanced lubricating eye drops with hyaluronic acid and antioxidants.",
    composition: "Each mL contains: Sodium hyaluronate (0.2%), N-Acetyl carnosine (1%), Vitamin E TPGS (0.1%), Glycerin (0.5%), Buffered in isotonic solution",
    applications: [
      "Lubrication for dry eye conditions",
      "Support for visual fatigue due to digital screen use",
      "Antioxidant support for ocular tissues"
    ],
    dosage: "1-2 drops in affected eye(s) 3-4 times daily or as directed by an eye care professional.",
    storage: "Store below 25°C. Do not freeze. Discard 28 days after opening.",
    technicalSpecifications: [
      "Preservative-free formula",
      "pH: 7.2 ± 0.2",
      "Osmolality: 290 ± 10 mOsm/kg",
      "Viscosity: 15 ± 3 cP at 25°C",
      "Sterile until opened",
      "Shelf life: 24 months unopened, 28 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 33,
    name: "AudiCare",
    category: "Drops",
    image: "",
    shortDescription: "Ear drops for cerumen management with natural solvents.",
    composition: "Each mL contains: Glycerin (5%), Almond oil (10%), Tea tree oil (0.5%), Carbamide peroxide (6.5%), Buffered aqueous solution",
    applications: [
      "Softening and removal of excessive ear wax",
      "Maintenance of ear canal hygiene",
      "Preventative care for recurrent cerumen impaction"
    ],
    dosage: "Adults and children over 12 years: 5-10 drops in affected ear twice daily for up to 4 days, or as directed by a healthcare professional.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep bottle tightly closed when not in use.",
    technicalSpecifications: [
      "Preservative system: Benzalkonium chloride",
      "pH: 5.5 ± 0.3",
      "Delivery system: Metered dropper for accurate dosing",
      "Shelf life: 24 months unopened, 90 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 34,
    name: "NasoClear",
    category: "Drops",
    image: "",
    shortDescription: "Isotonic nasal drops with xylitol and essential oils for respiratory comfort.",
    composition: "Each mL contains: Purified water, Sodium chloride (0.9%), Xylitol (1%), Peppermint oil (0.025%), Eucalyptus oil (0.025%), Chamomile extract (0.1%)",
    applications: [
      "Nasal irrigation and moisturization",
      "Support during seasonal respiratory challenges",
      "Relief of nasal congestion"
    ],
    dosage: "Adults and children over 6 years: 2-3 drops in each nostril up to 4 times daily or as needed.",
    storage: "Store below 25°C. Discard 30 days after opening.",
    technicalSpecifications: [
      "Preservative-free formula",
      "pH: 6.5 ± 0.2",
      "Osmolality: 290 ± 15 mOsm/kg",
      "Delivery system: Calibrated dropper",
      "Shelf life: 24 months unopened, 30 days after opening"
    ],
    isFeatured: 0
  },
  {
    id: 35,
    name: "ThyroBalance",
    category: "Capsules",
    image: "",
    shortDescription: "Comprehensive thyroid support formula with iodine and adaptogenic herbs.",
    composition: "Each capsule contains: Iodine (from kelp) (150µg), Selenium (100µg), Zinc (10mg), Ashwagandha extract (300mg), Tyrosine (250mg)",
    applications: [
      "Nutritional support for thyroid function",
      "Support during periods of metabolic stress",
      "Complement to clinical thyroid management protocols"
    ],
    dosage: "Adults: 1 capsule daily, preferably in the morning on an empty stomach.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep in original container with desiccant.",
    technicalSpecifications: [
      "Capsule size: Standard size 1 vegetable capsule",
      "Dissolution time: <30 minutes",
      "Shelf life: 24 months from date of manufacture"
    ],
    isFeatured: 0
  },
  {
    id: 36,
    name: "DermaVital",
    category: "Drops",
    image: "",
    shortDescription: "Topical skin support drops with ceramides and botanical extracts.",
    composition: "Each mL contains: Ceramides complex (2%), Hyaluronic acid (1%), Panthenol (5%), Niacinamide (4%), Vitamin E (0.5%), Calendula extract (1%), Aloe vera (2%)",
    applications: [
      "Support for compromised skin barrier function",
      "Localized application for areas of dermal stress",
      "Hydration for extra-dry skin conditions"
    ],
    dosage: "Apply 2-3 drops to affected areas of clean skin twice daily, gently massaging until absorbed.",
    storage: "Store below 25°C in a dry place, away from direct sunlight. Keep bottle tightly closed when not in use.",
    technicalSpecifications: [
      "Preservative system: Phenoxyethanol and ethylhexylglycerin",
      "pH: 5.5 ± 0.3",
      "Liposomal delivery system for enhanced penetration",
      "Dropper with precision tip for targeted application",
      "Shelf life: 24 months unopened, 90 days after opening"
    ],
    isFeatured: 0
  }
];
