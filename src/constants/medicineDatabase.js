// Medicine Information Database
// Provides comprehensive details about common medications for patient education

export const medicineDatabase = {
  // Pain Relief & Fever
  'Paracetamol': {
    name: 'Paracetamol',
    category: 'Pain Relief / Fever Reducer',
    dosage: '500mg - 1000mg',
    description: 'Paracetamol (also known as acetaminophen) is a medication used to treat pain and fever. It is commonly used for headaches, muscle aches, arthritis, backaches, toothaches, colds, and fevers.',
    instructions: 'Take with or without food. Swallow whole with a glass of water. Do not crush or chew extended-release tablets. Adults should not take more than 4000mg (4 grams) in 24 hours.',
    sideEffects: [
      'Nausea',
      'Rash',
      'Liver damage (with overdose)',
      'Allergic reactions (rare)'
    ],
    warnings: [
      'Avoid alcohol while taking this medication',
      'Do not exceed recommended dosage',
      'Consult doctor if you have liver disease',
      'Not recommended for those with severe liver impairment'
    ],
    storage: 'Store at room temperature (20-25°C) in a cool, dry place. Keep out of reach of children.',
    missedDose: 'If you miss a dose, take it as soon as you remember. If it is almost time for your next dose, skip the missed dose and continue with your regular schedule. Do not double the dose.',
    interactions: [
      'Alcohol increases liver toxicity risk',
      'Warfarin may increase anticoagulant effect',
      'Some seizure medications may reduce effectiveness'
    ],
    additionalInfo: 'Paracetamol is one of the most commonly used medications worldwide. It is considered safe when used as directed but can cause serious liver damage if taken in overdose.'
  },
  'Ibuprofen': {
    name: 'Ibuprofen',
    category: 'NSAID / Pain Relief',
    dosage: '200mg - 400mg',
    description: 'Ibuprofen is a nonsteroidal anti-inflammatory drug (NSAID) used to relieve pain, fever, and inflammation. It is effective for headaches, toothaches, menstrual cramps, muscle aches, and arthritis.',
    instructions: 'Take with food or milk to prevent stomach upset. Swallow whole with water. Do not lie down for 10-30 minutes after taking. Adults should not exceed 1200mg daily without doctor approval.',
    sideEffects: [
      'Stomach upset or pain',
      'Nausea and vomiting',
      'Heartburn',
      'Dizziness',
      'Headache'
    ],
    warnings: [
      'Do not use if you have stomach ulcers or bleeding disorders',
      'Avoid if you have heart disease or kidney problems',
      'Not recommended in third trimester of pregnancy',
      'May increase risk of heart attack or stroke with long-term use'
    ],
    storage: 'Store at room temperature away from moisture and heat. Keep bottle tightly closed.',
    missedDose: 'Take as soon as remembered if not close to next dose. If close, skip missed dose. Never double dose.',
    interactions: [
      'Blood thinners (warfarin)',
      'Other NSAIDs',
      'ACE inhibitors',
      'Lithium',
      'Methotrexate'
    ],
    additionalInfo: 'Ibuprofen works by blocking the production of prostaglandins, substances in the body that cause pain, fever, and inflammation. It starts working within 30-60 minutes.'
  },
  'Aspirin': {
    name: 'Aspirin',
    category: 'NSAID / Blood Thinner',
    dosage: '75mg - 325mg',
    description: 'Aspirin is used to reduce pain, fever, and inflammation. Low-dose aspirin is also used to prevent heart attacks and strokes by preventing blood clots.',
    instructions: 'Take with food to reduce stomach irritation. Do not crush enteric-coated tablets. For heart protection, take as prescribed by your doctor.',
    sideEffects: [
      'Stomach irritation',
      'Heartburn',
      'Nausea',
      'Increased bleeding time',
      'Ringing in ears (with high doses)'
    ],
    warnings: [
      'Not for children with viral infections (Reye syndrome risk)',
      'Avoid with bleeding disorders',
      'Stop 5-7 days before surgery',
      'May cause stomach bleeding'
    ],
    storage: 'Store at room temperature in a dry place. Keep away from heat and moisture.',
    missedDose: 'Take when remembered if within a few hours of scheduled time. Otherwise, skip and continue regular schedule.',
    interactions: [
      'Blood thinners (warfarin, heparin)',
      'Other NSAIDs',
      'Corticosteroids',
      'Alcohol'
    ],
    additionalInfo: 'Aspirin is one of the oldest medications, first derived from willow bark in the 19th century. It is unique among NSAIDs for its antiplatelet (blood-thinning) effect.'
  },

  // Antibiotics
  'Amoxicillin': {
    name: 'Amoxicillin',
    category: 'Antibiotic',
    dosage: '250mg - 500mg',
    description: 'Amoxicillin is a penicillin-type antibiotic used to treat various bacterial infections including ear infections, throat infections, lung infections, urinary tract infections, and skin infections.',
    instructions: 'Take exactly as prescribed, usually every 8 or 12 hours. Complete the full course even if you feel better. Can be taken with or without food.',
    sideEffects: [
      'Diarrhea',
      'Nausea',
      'Vomiting',
      'Rash',
      'Stomach pain'
    ],
    warnings: [
      'Allergic reactions can be serious - seek immediate help if rash, swelling, or difficulty breathing occurs',
      'May reduce effectiveness of birth control pills',
      'Report severe diarrhea (could indicate C. diff infection)',
      'Use caution with liver or kidney disease'
    ],
    storage: 'Store at room temperature away from moisture. Oral suspension should be refrigerated and discarded after 14 days.',
    missedDose: 'Take as soon as remembered if not close to next dose. Do not double dose to make up for missed one.',
    interactions: [
      'Allopurinol (increased rash risk)',
      'Blood thinners',
      'Probenecid',
      'Methotrexate'
    ],
    additionalInfo: 'Amoxicillin is one of the most commonly prescribed antibiotics worldwide. It works by interfering with bacterial cell wall formation, causing the bacteria to die.'
  },
  'Azithromycin': {
    name: 'Azithromycin',
    category: 'Antibiotic',
    dosage: '250mg - 500mg',
    description: 'Azithromycin is a macrolide antibiotic used to treat various bacterial infections including respiratory infections, skin infections, ear infections, and sexually transmitted infections.',
    instructions: 'Take as prescribed, usually once daily. Can be taken with or without food. Do not take antacids containing aluminum or magnesium within 2 hours.',
    sideEffects: [
      'Diarrhea',
      'Nausea',
      'Vomiting',
      'Abdominal pain',
      'Headache'
    ],
    warnings: [
      'May cause irregular heart rhythm (QT prolongation)',
      'Allergic reactions possible',
      'Report severe diarrhea',
      'Avoid if you have liver problems'
    ],
    storage: 'Store at room temperature away from moisture and light.',
    missedDose: 'Take when remembered if not close to next dose. If on once-daily dosing and missed by 12+ hours, skip and take next dose normally.',
    interactions: [
      'Warfarin',
      'Digoxin',
      'Cyclosporine',
      'Antacids with aluminum/magnesium'
    ],
    additionalInfo: 'Azithromycin is often prescribed as a 5-day course (500mg day 1, then 250mg days 2-5). It has a long half-life, allowing for once-daily dosing.'
  },
  'Ciprofloxacin': {
    name: 'Ciprofloxacin',
    category: 'Antibiotic (Fluoroquinolone)',
    dosage: '250mg - 750mg',
    description: 'Ciprofloxacin is a fluoroquinolone antibiotic used to treat various bacterial infections including urinary tract infections, respiratory infections, skin infections, and gastrointestinal infections.',
    instructions: 'Take with or without food. Drink plenty of fluids. Avoid dairy products and calcium-fortified juices within 2 hours of dose. Do not take with antacids.',
    sideEffects: [
      'Nausea',
      'Diarrhea',
      'Headache',
      'Dizziness',
      'Tendon pain or swelling'
    ],
    warnings: [
      'May cause tendon damage (stop if tendon pain occurs)',
      'Avoid in children and adolescents (except specific cases)',
      'Can cause nerve damage (peripheral neuropathy)',
      'May worsen muscle weakness in myasthenia gravis'
    ],
    storage: 'Store at room temperature away from moisture and light.',
    missedDose: 'Take as soon as remembered if not close to next dose. Do not double dose.',
    interactions: [
      'Antacids, calcium, iron supplements',
      'Theophylline',
      'Blood thinners',
      'Certain antidepressants'
    ],
    additionalInfo: 'Ciprofloxacin is a broad-spectrum antibiotic effective against many types of bacteria. It works by inhibiting bacterial DNA gyrase, preventing DNA replication.'
  },

  // Blood Pressure Medications
  'Lisinopril': {
    name: 'Lisinopril',
    category: 'ACE Inhibitor / Blood Pressure',
    dosage: '5mg - 40mg',
    description: 'Lisinopril is an ACE (angiotensin-converting enzyme) inhibitor used to treat high blood pressure (hypertension) and heart failure. It helps blood vessels relax and lowers blood pressure.',
    instructions: 'Take once daily at the same time each day. Can be taken with or without food. Monitor blood pressure regularly.',
    sideEffects: [
      'Dry cough',
      'Headache',
      'Dizziness',
      'Fatigue',
      'Nausea'
    ],
    warnings: [
      'May cause angioedema (swelling of face, lips, tongue - seek emergency help)',
      'Do not use during pregnancy (can harm unborn baby)',
      'Monitor potassium levels',
      'Avoid potassium supplements or salt substitutes'
    ],
    storage: 'Store at room temperature away from moisture and heat.',
    missedDose: 'Take when remembered if not close to next dose. Skip if close to next dose. Never double dose.',
    interactions: [
      'Potassium supplements',
      'NSAIDs (may reduce effectiveness)',
      'Lithium',
      'Sacubitril'
    ],
    additionalInfo: 'Lisinopril is one of the most commonly prescribed blood pressure medications. It may take 2-4 weeks to see full blood pressure lowering effects.'
  },
  'Amlodipine': {
    name: 'Amlodipine',
    category: 'Calcium Channel Blocker',
    dosage: '2.5mg - 10mg',
    description: 'Amlodipine is a calcium channel blocker used to treat high blood pressure and chest pain (angina). It relaxes blood vessels and improves blood flow.',
    instructions: 'Take once daily at the same time each day. Can be taken with or without food. Do not stop suddenly without consulting doctor.',
    sideEffects: [
      'Swelling in ankles or feet',
      'Dizziness',
      'Flushing',
      'Headache',
      'Fatigue'
    ],
    warnings: [
      'May cause low blood pressure',
      'Can worsen heart failure in some patients',
      'Avoid grapefruit juice',
      'Report chest pain that worsens'
    ],
    storage: 'Store at room temperature away from light and moisture.',
    missedDose: 'Take when remembered if not close to next dose. Skip if close. Never double dose.',
    interactions: [
      'Grapefruit juice',
      'Certain antifungals',
      'Some antibiotics',
      'Simvastatin'
    ],
    additionalInfo: 'Amlodipine has a long half-life allowing once-daily dosing. It is one of the most prescribed calcium channel blockers worldwide.'
  },
  'Metoprolol': {
    name: 'Metoprolol',
    category: 'Beta Blocker',
    dosage: '25mg - 200mg',
    description: 'Metoprolol is a beta-blocker used to treat high blood pressure, chest pain (angina), heart failure, and to prevent heart attacks. It slows heart rate and reduces heart workload.',
    instructions: 'Take as directed, usually once or twice daily. Take with food. Do not stop suddenly - taper gradually under doctor supervision.',
    sideEffects: [
      'Fatigue',
      'Dizziness',
      'Slow heartbeat',
      'Cold hands and feet',
      'Depression'
    ],
    warnings: [
      'Do not stop abruptly (may worsen angina)',
      'May mask hypoglycemia symptoms in diabetics',
      'Avoid in severe bradycardia',
      'Use caution with asthma (may trigger attacks)'
    ],
    storage: 'Store at room temperature away from moisture and heat.',
    missedDose: 'Take when remembered with food. If close to next dose, skip and continue. Never double dose.',
    interactions: [
      'Other beta-blockers',
      'Calcium channel blockers',
      'Digoxin',
      'Clonidine'
    ],
    additionalInfo: 'There are two forms: metoprolol tartrate (short-acting) and metoprolol succinate (extended-release). Only the succinate form is used for heart failure.'
  },

  // Cholesterol Medications
  'Atorvastatin': {
    name: 'Atorvastatin',
    category: 'Statin / Cholesterol Lowering',
    dosage: '10mg - 80mg',
    description: 'Atorvastatin is a statin medication used to lower cholesterol and reduce risk of heart disease and stroke. It works by blocking cholesterol production in the liver.',
    instructions: 'Take once daily at the same time. Can be taken any time of day with or without food. Maintain a cholesterol-lowering diet.',
    sideEffects: [
      'Muscle pain or weakness',
      'Joint pain',
      'Diarrhea',
      'Nausea',
      'Headache'
    ],
    warnings: [
      'Report unexplained muscle pain, tenderness, or weakness immediately',
      'Avoid in liver disease',
      'Avoid excessive alcohol',
      'May increase blood sugar levels'
    ],
    storage: 'Store at room temperature away from moisture and heat.',
    missedDose: 'Take when remembered if same day. If next day, skip and continue regular schedule. Never double dose.',
    interactions: [
      'Grapefruit juice',
      'Certain antibiotics and antifungals',
      'HIV medications',
      'Warfarin'
    ],
    additionalInfo: 'Atorvastatin is one of the most effective statins for lowering LDL (bad) cholesterol. It may take 2-4 weeks to see full effects.'
  },

  // Diabetes Medications
  'Metformin': {
    name: 'Metformin',
    category: 'Antidiabetic',
    dosage: '500mg - 2000mg',
    description: 'Metformin is the first-line medication for type 2 diabetes. It helps control blood sugar levels by improving insulin sensitivity and reducing glucose production in the liver.',
    instructions: 'Take with meals to reduce stomach upset. Extended-release tablets should be swallowed whole. Monitor blood sugar regularly.',
    sideEffects: [
      'Nausea',
      'Diarrhea',
      'Stomach upset',
      'Metallic taste',
      'Loss of appetite'
    ],
    warnings: [
      'Rare but serious: lactic acidosis (seek help for rapid breathing, muscle pain, weakness)',
      'Avoid with kidney disease',
      'Hold before surgery or contrast dye procedures',
      'Do not use during severe illness'
    ],
    storage: 'Store at room temperature away from moisture. Do not store in bathroom.',
    missedDose: 'Take with next meal if remembered shortly after missed dose. If close to next dose, skip and continue.',
    interactions: [
      'Alcohol increases lactic acidosis risk',
      'Iodinated contrast dyes',
      'Certain medications affecting kidney function',
      'Corticosteroids'
    ],
    additionalInfo: 'Metformin has been used for over 60 years and is considered very safe. It may help with weight loss or weight maintenance, unlike some other diabetes medications.'
  },
  'Glimepiride': {
    name: 'Glimepiride',
    category: 'Sulfonylurea / Antidiabetic',
    dosage: '1mg - 4mg',
    description: 'Glimepiride is a sulfonylurea medication that helps control blood sugar levels in type 2 diabetes. It stimulates the pancreas to release more insulin.',
    instructions: 'Take once daily with breakfast or first main meal. Monitor blood sugar regularly. Do not skip meals after taking.',
    sideEffects: [
      'Low blood sugar (hypoglycemia)',
      'Weight gain',
      'Nausea',
      'Headache',
      'Dizziness'
    ],
    warnings: [
      'Risk of hypoglycemia - recognize symptoms (shakiness, sweating, confusion)',
      'Avoid if you have type 1 diabetes or diabetic ketoacidosis',
      'May not work as well with kidney or liver disease',
      'Sun sensitivity may occur'
    ],
    storage: 'Store at room temperature in original container, protected from moisture.',
    missedDose: 'Take with next meal if remembered. If skipped meal, skip dose. Never double dose.',
    interactions: [
      'Other diabetes medications',
      'Beta-blockers (may mask hypoglycemia symptoms)',
      'Warfarin',
      'NSAIDs'
    ],
    additionalInfo: 'Glimepiride is a once-daily sulfonylurea. It is more potent than some older sulfonylureas and may have lower risk of hypoglycemia.'
  },

  // Gastrointestinal Medications
  'Omeprazole': {
    name: 'Omeprazole',
    category: 'Proton Pump Inhibitor (PPI)',
    dosage: '10mg - 20mg',
    description: 'Omeprazole is a proton pump inhibitor (PPI) used to treat acid reflux (GERD), stomach ulcers, and heartburn. It reduces stomach acid production.',
    instructions: 'Take 30-60 minutes before meals, usually in the morning. Swallow whole - do not crush or chew. Use for prescribed duration only.',
    sideEffects: [
      'Headache',
      'Nausea',
      'Diarrhea',
      'Stomach pain',
      'Gas'
    ],
    warnings: [
      'Long-term use may increase fracture risk',
      'May cause vitamin B12 deficiency with extended use',
      'May increase infection risk (C. diff, pneumonia)',
      'Do not use with certain HIV medications'
    ],
    storage: 'Store at room temperature away from moisture and heat.',
    missedDose: 'Take when remembered before meal. If after meal, skip and continue. Never double dose.',
    interactions: [
      'Clopidogrel (reduced effectiveness)',
      'Warfarin',
      'Methotrexate',
      'Certain antifungals'
    ],
    additionalInfo: 'Omeprazole is one of the most prescribed medications worldwide. It is very effective for acid-related conditions but should not be used long-term without medical supervision.'
  },
  'Domperidone': {
    name: 'Domperidone',
    category: 'Prokinetic / Antiemetic',
    dosage: '10mg',
    description: 'Domperidone is used to treat nausea, vomiting, and digestive problems. It helps food move through the stomach more quickly by blocking dopamine receptors.',
    instructions: 'Take 15-30 minutes before meals and at bedtime. Do not take with antacids. Duration should be as short as possible.',
    sideEffects: [
      'Dry mouth',
      'Headache',
      'Abdominal cramps',
      'Diarrhea',
      'Milk secretion (rare)'
    ],
    warnings: [
      'May cause serious heart rhythm problems (QT prolongation)',
      'Contraindicated in certain heart conditions',
      'Not for use in children without doctor approval',
      'Maximum treatment duration: 2 weeks'
    ],
    storage: 'Store at room temperature away from light and moisture.',
    missedDose: 'Take before next meal if remembered. Skip if close to next dose. Never double dose.',
    interactions: [
      'Ketoconazole',
      'Erythromycin',
      'HIV protease inhibitors',
      'Certain antidepressants'
    ],
    additionalInfo: 'Domperidone does not cross the blood-brain barrier significantly, reducing side effects like drowsiness compared to some similar medications.'
  },

  // Mental Health Medications
  'Sertraline': {
    name: 'Sertraline',
    category: 'SSRI Antidepressant',
    dosage: '25mg - 200mg',
    description: 'Sertraline is a selective serotonin reuptake inhibitor (SSRI) used to treat depression, anxiety, PTSD, and obsessive-compulsive disorder. It helps balance serotonin levels in the brain.',
    instructions: 'Take once daily, usually in the morning or evening. Can be taken with or without food. May take 4-6 weeks to feel full effects.',
    sideEffects: [
      'Nausea',
      'Headache',
      'Insomnia or drowsiness',
      'Dry mouth',
      'Dizziness'
    ],
    warnings: [
      'May increase suicidal thoughts in young adults (monitor closely)',
      'Do not stop abruptly (may cause withdrawal symptoms)',
      'Avoid alcohol',
      'Report worsening depression or unusual behavior'
    ],
    storage: 'Store at room temperature away from moisture and light.',
    missedDose: 'Take when remembered if not close to next dose. If next dose soon, skip. Never double dose.',
    interactions: [
      'MAOIs (dangerous interaction - allow 14 days gap)',
      'Blood thinners',
      'NSAIDs (increased bleeding risk)',
      'Tramadol'
    ],
    additionalInfo: 'Sertraline is one of the most prescribed antidepressants. It has fewer drug interactions than some other SSRIs and is approved for multiple conditions.'
  },
  'Diazepam': {
    name: 'Diazepam',
    category: 'Benzodiazepine / Anxiolytic',
    dosage: '2mg - 10mg',
    description: 'Diazepam is a benzodiazepine used to treat anxiety, muscle spasms, seizures, and as a sedative before medical procedures. It enhances GABA effects in the brain.',
    instructions: 'Take as prescribed. May cause drowsiness - avoid driving. Do not stop suddenly after long-term use (taper gradually).',
    sideEffects: [
      'Drowsiness',
      'Fatigue',
      'Muscle weakness',
      'Ataxia (loss of coordination)',
      'Memory impairment'
    ],
    warnings: [
      'High addiction and dependence risk',
      'Do not combine with alcohol or opioids (dangerous sedation)',
      'May worsen depression',
      'Avoid in pregnancy (can harm baby)'
    ],
    storage: 'Store securely at room temperature. Keep away from children and those who might misuse.',
    missedDose: 'Take when remembered if needed for that day. If sedating and close to bedtime, may skip.',
    interactions: [
      'Alcohol (dangerous)',
      'Opioids (respiratory depression risk)',
      'Other sedatives',
      'Cimetidine'
    ],
    additionalInfo: 'Diazepam has a long half-life (20-100 hours), which helps with anxiety but also increases sedation duration. It is one of the oldest benzodiazepines still in use.'
  },

  // Respiratory Medications
  'Salbutamol': {
    name: 'Salbutamol',
    category: 'Bronchodilator / Asthma',
    dosage: '100mcg (inhaler)',
    description: 'Salbutamol (albuterol) is a short-acting bronchodilator used to treat asthma and COPD. It quickly relaxes airway muscles, making breathing easier.',
    instructions: 'Shake inhaler well before use. Breathe out fully, then inhale deeply while pressing canister. Hold breath for 10 seconds. Rinse mouth after use.',
    sideEffects: [
      'Tremor',
      'Rapid heartbeat (tachycardia)',
      'Headache',
      'Nervousness',
      'Throat irritation'
    ],
    warnings: [
      'If inhaler is not providing relief, seek medical help immediately',
      'May paradoxically worsen breathing in some cases',
      'Use caution with heart disease',
      'Do not exceed prescribed doses'
    ],
    storage: 'Store inhaler at room temperature. Do not puncture or incinerate. Keep away from heat and direct sunlight.',
    missedDose: 'Used as needed for symptoms. If using regularly and miss a dose, take when remembered. Skip if next dose soon.',
    interactions: [
      'Other beta-agonists',
      'Beta-blockers (may reduce effectiveness)',
      'MAOIs',
      'Diuretics (may affect potassium levels)'
    ],
    additionalInfo: 'Salbutamol works within minutes and effects last 4-6 hours. It is considered a rescue inhaler for sudden asthma symptoms.'
  },
  'Montelukast': {
    name: 'Montelukast',
    category: 'Leukotriene Inhibitor',
    dosage: '4mg - 10mg',
    description: 'Montelukast is used for asthma prevention and allergy treatment. It works by blocking leukotrienes, substances that cause asthma and allergic reactions.',
    instructions: 'Take once daily in the evening for asthma. For allergies, take in morning or evening. Do not use for sudden asthma attacks.',
    sideEffects: [
      'Headache',
      'Stomach pain',
      'Diarrhea',
      'Dream abnormalities',
      'Mood changes'
    ],
    warnings: [
      'May cause neuropsychiatric effects (mood changes, depression, suicidal thoughts)',
      'Report any behavioral changes to doctor',
      'Not for acute asthma attacks',
      'Use caution in phenylketonuria (chewable tablets contain phenylalanine)'
    ],
    storage: 'Store at room temperature away from moisture. Protect from light.',
    missedDose: 'Take when remembered. If next day, skip and continue. Never double dose.',
    interactions: [
      'Phenobarbital (may reduce effectiveness)',
      'Rifampin',
      'Warfarin'
    ],
    additionalInfo: 'Montelukast is taken orally unlike inhalers. It is particularly useful for exercise-induced asthma and allergic rhinitis.'
  },

  // Allergy Medications
  'Cetirizine': {
    name: 'Cetirizine',
    category: 'Antihistamine',
    dosage: '5mg - 10mg',
    description: 'Cetirizine is a second-generation antihistamine used to treat allergy symptoms (hay fever, hives, itchy eyes, runny nose). It causes less drowsiness than older antihistamines.',
    instructions: 'Take once daily. Can be taken with or without food. If using for hives, continue as prescribed even if symptoms improve.',
    sideEffects: [
      'Drowsiness (less than older antihistamines)',
      'Dry mouth',
      'Headache',
      'Fatigue',
      'Sore throat'
    ],
    warnings: [
      'May cause drowsiness in some people - avoid driving until you know how it affects you',
      'Avoid alcohol',
      'Use caution with CNS depressants',
      'Not recommended for children under 2 years'
    ],
    storage: 'Store at room temperature away from moisture and heat.',
    missedDose: 'Take when remembered. If close to next dose, skip and continue. Never double dose.',
    interactions: [
      'Alcohol',
      'Other sedatives',
      'Theophylline (may increase cetirizine levels)'
    ],
    additionalInfo: 'Cetirizine provides 24-hour allergy relief. It is one of the most popular over-the-counter antihistamines due to its long duration and relatively non-sedating profile.'
  },

  // Sleep Medications
  'Zolpidem': {
    name: 'Zolpidem',
    category: 'Sedative-Hypnotic',
    dosage: '5mg - 10mg',
    description: 'Zolpidem is used to treat insomnia (difficulty falling or staying asleep). It works by affecting certain chemicals in the brain to promote sleep.',
    instructions: 'Take only when able to get 7-8 hours of sleep. Take on empty stomach for faster onset. Do not take with or immediately after a meal.',
    sideEffects: [
      'Drowsiness next day',
      'Dizziness',
      'Headache',
      'Nausea',
      'Sleepwalking or complex behaviors'
    ],
    warnings: [
      'Risk of dependence and addiction',
      'May cause unusual sleep behaviors (eating, driving while asleep)',
      'Do not combine with alcohol',
      'Do not drive after taking (impaired coordination)'
    ],
    storage: 'Store securely at room temperature. Keep away from children and those who might misuse.',
    missedDose: 'Take only if able to get full sleep (7-8 hours). Otherwise, skip and continue next night.',
    interactions: [
      'Alcohol (dangerous)',
      'Other CNS depressants',
      'Ketoconazole',
      'Rifampin'
    ],
    additionalInfo: 'Zolpidem has a rapid onset (15-30 minutes). Extended-release (Ambien CR) is available for both falling and staying asleep.'
  },

  // Thyroid Medications
  'Levothyroxine': {
    name: 'Levothyroxine',
    category: 'Thyroid Hormone',
    dosage: '25mcg - 200mcg',
    description: 'Levothyroxine is a synthetic thyroid hormone used to treat hypothyroidism (underactive thyroid). It replaces or provides more thyroid hormone when your body does not produce enough.',
    instructions: 'Take on empty stomach 30-60 minutes before breakfast. Avoid taking with calcium, iron, or antacids within 4 hours. Take at same time each day.',
    sideEffects: [
      'Weight changes',
      'Hair loss (temporary)',
      'Palpitations',
      'Heat sensitivity',
      'Nervousness'
    ],
    warnings: [
      'Do not stop taking without doctor approval',
      'May worsen heart conditions - start with low dose if older',
      'Pregnancy may require dose adjustment',
      'Regular blood tests required to monitor levels'
    ],
    storage: 'Store at room temperature away from moisture and light. Keep in original container.',
    missedDose: 'Take when remembered on same day. If next day, skip and continue regular schedule. Never double dose.',
    interactions: [
      'Calcium and iron supplements',
      'Antacids',
      'Cholestyramine',
      'Certain medications (orlistat, sucralfate)'
    ],
    additionalInfo: 'Levothyroxine is the standard treatment for hypothyroidism. It may take 6-8 weeks to feel full effects. Annual dose adjustments may be needed.'
  },

  // Vitamins and Supplements
  'Vitamin D': {
    name: 'Vitamin D',
    category: 'Vitamin Supplement',
    dosage: '400 IU - 2000 IU',
    description: 'Vitamin D is essential for bone health and immune function. It helps the body absorb calcium and supports muscle function. Deficiency is common, especially in less sunny climates.',
    instructions: 'Take with a meal containing fat for better absorption. Can be taken at any time of day. Do not exceed recommended dose without doctor approval.',
    sideEffects: [
      'Rare at normal doses',
      'High doses may cause nausea',
      'Weakness',
      'Headache',
      'Metallic taste'
    ],
    warnings: [
      'Very high doses can cause toxicity',
      'May interact with certain medications',
      'People with hyperparathyroidism or sarcoidosis need medical supervision',
      'Regular blood tests recommended for high-dose use'
    ],
    storage: 'Store at room temperature away from heat and direct sunlight.',
    missedDose: 'Take when remembered. If close to next dose, skip. Never double dose.',
    interactions: [
      'Cholestyramine',
      'Phenobarbital',
      'Orlistat',
      'Corticosteroids'
    ],
    additionalInfo: 'Vitamin D is produced by the body when skin is exposed to sunlight. Many people need supplements, especially in winter months or if limited sun exposure.'
  },
  'Calcium': {
    name: 'Calcium',
    category: 'Mineral Supplement',
    dosage: '500mg - 1200mg',
    description: 'Calcium is essential for strong bones and teeth, muscle function, nerve signaling, and heart health. It is especially important for preventing osteoporosis.',
    instructions: 'Take with meals for better absorption. Do not take more than 500mg at a time (body cannot absorb more). Divide doses if taking more than 500mg daily.',
    sideEffects: [
      'Constipation',
      'Gas',
      'Bloating',
      'Kidney stones (rare with normal doses)'
    ],
    warnings: [
      'Do not exceed 2500mg daily (increased health risks)',
      'Take separately from certain medications',
      'May affect heart rhythm in very high doses',
      'Kidney disease patients need doctor supervision'
    ],
    storage: 'Store at room temperature away from moisture.',
    missedDose: 'Take with next meal. If close to next dose, skip. Never double dose.',
    interactions: [
      'Antibiotics (tetracyclines, fluoroquinolones)',
      'Bisphosphonates',
      'Iron supplements',
      'Thyroid medications'
    ],
    additionalInfo: 'Calcium citrate is better absorbed on empty stomach while calcium carbonate needs food. Splitting doses improves absorption.'
  }
}

// Helper function to get medicine info by name (case-insensitive)
export const getMedicineInfo = (name) => {
  if (!name) return null;
  
  const normalizedName = Object.keys(medicineDatabase).find(
    key => key.toLowerCase() === name.toLowerCase()
  );
  
  return normalizedName ? medicineDatabase[normalizedName] : null;
}

// Get list of all medicine names
export const getAllMedicineNames = () => {
  return Object.keys(medicineDatabase);
}

