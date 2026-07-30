/* ============================
   GLOBAL VARIABLES
============================ */

let currentSlide = {};       // track current slide per chapter
let currentChapter = 1;      // default chapter
let windowCurrentAnswers = {};  // store current quiz answers per chapter (windowCurrentAnswers[chapter] = [...])
let windowCurrentQuestions = {};  // NEW: store selected questions per chapter to match quiz and answers

/* ============================
   QUESTION BANK
   (Add questions here later)
============================ */

let questionBank = {

  chapter1: {
    title: "Chemical Reactions and Equations",
    easy: [
       
  { q: "Rusting of iron is an example of?", options: ["Oxidation","Reduction","Neutralisation","Displacement"], answer: 0 },
  { q: "Mg + O₂ → MgO is an example of?", options: ["Combination","Decomposition","Displacement","Double displacement"], answer: 0 },
  { q: "Reaction in which heat is released is called?", options: ["Exothermic","Endothermic","Neutral","Photochemical"], answer: 0 },
  { q: "A reaction where a compound breaks into simpler substances?", options: ["Decomposition","Combination","Displacement","Redox"], answer: 0 },
  { q: "CaCO₃ → CaO + CO₂ is called?", options: ["Thermal Decomposition","Combination","Displacement","Neutralisation"], answer: 0 },
  { q: "Zn + CuSO₄ → ZnSO₄ + Cu is an example of?", options: ["Displacement Reaction","Combination Reaction","Decomposition Reaction","Neutralisation"], answer: 0 },
  { q: "Milk turning into curd is a?", options: ["Chemical Change","Physical Change","No Change","Mechanical Change"], answer: 0 },
  { q: "Oxidation means?", options: ["Gain of Oxygen","Loss of Oxygen","Gain of Hydrogen","Loss of Electrons only"], answer: 0 },
  { q: "Reduction means?", options: ["Loss of Oxygen","Gain of Oxygen","Loss of Hydrogen","Gain of Electrons only"], answer: 0 },
  { q: "Rancidity occurs due to?", options: ["Oxidation of Fats","Reduction","Neutralisation","Displacement"], answer: 0 },
  { q: "Rancidity can be prevented by?", options: ["Adding Antioxidants","Adding Water","Heating Strongly","Adding Salt Only"], answer: 0 },
  { q: "Corrosion is an example of?", options: ["Oxidation","Reduction","Neutralisation","Decomposition"], answer: 0 },
  { q: "Precipitation reaction produces?", options: ["Insoluble solid","Gas","Liquid","Plasma"], answer: 0 },
  { q: "2H₂ + O₂ → 2H₂O is an example of?", options: ["Combination Reaction","Decomposition Reaction","Displacement","Double Displacement"], answer: 0 },
  { q: "2AgCl → 2Ag + Cl₂ is?", options: ["Decomposition","Combination","Displacement","Redox"], answer: 0 },
  { q: "Oxidising agent causes?", options: ["Oxidation","Reduction","Neutralisation","No Effect"], answer: 0 },
  { q: "Reducing agent causes?", options: ["Reduction","Oxidation","Neutralisation","No Effect"], answer: 0 },
  { q: "Photosynthesis is an?", options: ["Endothermic Reaction","Exothermic Reaction","Neutral Reaction","Redox Reaction"], answer: 0 },
  { q: "Respiration is an?", options: ["Exothermic Reaction","Endothermic Reaction","Neutral Reaction","Displacement Reaction"], answer: 0 },
  { q: "A chemical equation represents?", options: ["Chemical Reaction","Motion","Electricity","Sound"], answer: 0 }


    ],
    medium: [

    
  { q: "Which reaction occurs when iron nail is kept in copper sulphate solution?", options: ["Combination","Displacement","Neutralisation","Decomposition"], answer: 1 },
  { q: "Mg + 2HCl → MgCl₂ + H₂ is an example of?", options: ["Displacement","Combination","Decomposition","Neutralisation"], answer: 0 },
  { q: "Which reaction involves both oxidation and reduction?", options: ["Redox","Combination","Neutralisation","Precipitation"], answer: 0 },
  { q: "Zn + 2HCl → ZnCl₂ + H₂ is a?", options: ["Displacement Reaction","Combination","Decomposition","Double Displacement"], answer: 0 },
  { q: "H₂ + Cl₂ → 2HCl is a?", options: ["Combination","Decomposition","Displacement","Neutralisation"], answer: 0 },
  { q: "Which is a double displacement reaction?", options: ["AgNO₃ + NaCl → AgCl + NaNO₃","2H₂ + O₂ → 2H₂O","Zn + HCl → ZnCl₂ + H₂","CaCO₃ → CaO + CO₂"], answer: 0 },
  { q: "2Na + Cl₂ → 2NaCl is an example of?", options: ["Combination","Displacement","Decomposition","Neutralisation"], answer: 0 },
  { q: "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag is a?", options: ["Displacement","Combination","Decomposition","Double Displacement"], answer: 0 },
  { q: "Reaction of acids with metals produces?", options: ["Salt and Hydrogen","Salt and Oxygen","Salt and Carbon dioxide","Salt and Water"], answer: 0 },
  { q: "Which reaction absorbs heat from surroundings?", options: ["Endothermic","Exothermic","Combination","Displacement"], answer: 0 },
  { q: "Which reaction releases heat to surroundings?", options: ["Exothermic","Endothermic","Neutralisation","Precipitation"], answer: 0 },
  { q: "2KClO₃ → 2KCl + 3O₂ is a?", options: ["Decomposition","Combination","Displacement","Redox"], answer: 0 },
  { q: "Na₂CO₃ → Na₂O + CO₂ is a?", options: ["Thermal Decomposition","Combination","Displacement","Neutralisation"], answer: 0 },
  { q: "Photosynthesis reaction is?", options: ["Endothermic","Exothermic","Neutral","Redox"], answer: 0 },
  { q: "Respiration releases energy, it is?", options: ["Exothermic","Endothermic","Neutral","Combination"], answer: 0 },
  { q: "When solutions of two salts react to form an insoluble product, it is?", options: ["Precipitation Reaction","Displacement","Combination","Redox"], answer: 0 },
  { q: "Baking soda decomposes on heating to give?", options: ["Na₂CO₃ + CO₂ + H₂O","NaOH + CO₂","NaCl + CO₂","NaHCO₃"], answer: 0 },
  { q: "Reaction of metal with steam produces?", options: ["Metal oxide + Hydrogen","Salt + Water","Metal hydroxide","Metal chloride"], answer: 0 },
  { q: "Which reaction occurs in batteries?", options: ["Redox","Combination","Neutralisation","Precipitation"], answer: 0 },
  { q: "Displacement reaction involves?", options: ["One element replaces another","Two elements combine","Compound decomposes","Gas forms"], answer: 0 }


    ],
    hard: [
       
  { q: "Identify the reducing agent in Zn + CuSO₄ → ZnSO₄ + Cu.", options: ["Zn","CuSO₄","Cu","ZnSO₄"], answer: 0 },
  { q: "Identify the oxidising agent in 2Fe + 3Cl₂ → 2FeCl₃.", options: ["Cl₂","Fe","FeCl₃","None"], answer: 0 },
  { q: "In redox reactions, oxidation and reduction occur:", options: ["Simultaneously","Separately","Randomly","Never"], answer: 0 },
  { q: "Balance: ___ H₂ + ___ O₂ → 2 H₂O", options: ["2,1","1,2","2,2","1,1"], answer: 0 },
  { q: "Which reaction is displacement?", options: ["Fe + CuSO₄ → FeSO₄ + Cu","2H₂ + O₂ → 2H₂O","2KClO₃ → 2KCl + 3O₂","CaCO₃ → CaO + CO₂"], answer: 0 },
  { q: "Reaction type: C + O₂ → CO₂", options: ["Combination","Decomposition","Displacement","Redox"], answer: 0 },
  { q: "Reaction type: 2HgO → 2Hg + O₂", options: ["Decomposition","Combination","Displacement","Redox"], answer: 0 },
  { q: "Reaction type: NaOH + HCl → NaCl + H₂O", options: ["Neutralisation","Displacement","Redox","Combination"], answer: 0 },
  { q: "Reaction type: Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃", options: ["Double displacement","Combination","Decomposition","Displacement"], answer: 0 },
  { q: "Reaction type: Zn + 2HCl → ZnCl₂ + H₂", options: ["Displacement","Combination","Decomposition","Neutralisation"], answer: 0 },
  { q: "Which reaction produces gas on heating?", options: ["Thermal Decomposition","Combination","Displacement","Redox"], answer: 0 },
  { q: "Reaction where one element replaces another in a compound?", options: ["Displacement","Combination","Decomposition","Neutralisation"], answer: 0 },
  { q: "Reaction: AgNO₃ + NaCl → AgCl + NaNO₃ is an example of?", options: ["Double displacement","Combination","Decomposition","Redox"], answer: 0 },
  { q: "Which is an exothermic reaction?", options: ["Respiration","Photosynthesis","Electrolysis","Dissolving salt in water"], answer: 0 },
  { q: "Which is an endothermic reaction?", options: ["Photosynthesis","Respiration","Combustion of fuel","Neutralisation"], answer: 0 },
  { q: "Identify oxidation in Zn + CuSO₄ → ZnSO₄ + Cu", options: ["Zn","CuSO₄","Cu","ZnSO₄"], answer: 0 },
  { q: "Identify reduction in Zn + CuSO₄ → ZnSO₄ + Cu", options: ["Cu²⁺","Zn","SO₄²⁻","None"], answer: 0 },
  { q: "Which reaction forms a precipitate?", options: ["BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl","2H₂ + O₂ → 2H₂O","Zn + HCl → ZnCl₂ + H₂","Mg + O₂ → MgO"], answer: 0 },
  { q: "Reaction: KClO₃ → KCl + O₂ is?", options: ["Decomposition","Combination","Displacement","Redox"], answer: 0 },
  { q: "Reaction: CaO + H₂O → Ca(OH)₂ is?", options: ["Combination","Decomposition","Displacement","Redox"], answer: 0 }


    ]
  },

  chapter2: {
    title: "Acids, Bases and Salts",
    easy: [
     
  { q: "Which is an acid?", options: ["HCl","NaOH","NaCl","CaO"], answer: 0 },
  { q: " Which is a base?", options: ["NaOH","HCl","NaCl","CO₂"], answer: 0 },
  { q: " Lemon juice tastes?", options: ["Sour","Bitter","Sweet","Salty"], answer: 0 },
  { q: " Soap is made from?", options: ["Base","Acid","Salt","Metal"], answer: 0 },
  { q: " Vinegar is?", options: ["Acidic","Basic","Neutral","Salt"], answer: 0 },
  { q: " Milk of magnesia is?", options: ["Basic","Acidic","Neutral","Salt"], answer: 0 },
  { q: " Antacid tablets neutralise?", options: ["Acid","Base","Salt","Metal"], answer: 0 },
  { q: " HCl + NaOH → ?", options: ["NaCl + H₂O","NaClO + H₂","NaOH + Cl₂","H₂ + O₂"], answer: 0 },
  { q: " Blue litmus in acid turns?", options: ["Red","Blue","Green","No change"], answer: 0 },
  { q: " Red litmus in base turns?", options: ["Blue","Red","Green","No change"], answer: 0 },
  { q: " Common salt is?", options: ["NaCl","HCl","NaOH","KOH"], answer: 0 },
  { q: " NaHCO₃ + HCl → ?", options: ["NaCl + CO₂ + H₂O","NaCl + H₂O","NaOH + HCl","Na₂CO₃ + H₂O"], answer: 0 },
  { q: " Lime water is?", options: ["Ca(OH)₂ solution","NaOH solution","HCl solution","NaCl solution"], answer: 0 },
  { q: " Ammonium hydroxide is?", options: ["Base","Acid","Salt","Neutral"], answer: 0 },
  { q: " Acidic solution has pH?", options: ["<7",">7","7","Neutral"], answer: 0 },
  { q: " Basic solution has pH?", options: [">7","<7","7","Neutral"], answer: 0 },
  { q: " Neutral solution has pH?", options: ["7","<7",">7","0"], answer: 0 },
  { q: " HCl in water produces?", options: ["H⁺ ions","OH⁻ ions","Na⁺ ions","Cl⁻ ions only"], answer: 0 },
  { q: " NaOH in water produces?", options: ["OH⁻ ions","H⁺ ions","Na⁺ only","Cl⁻ ions"], answer: 0 },
  { q: " Neutralisation reaction produces?", options: ["Salt + Water","Gas","Only Salt","Only Water"], answer: 0 }


    ],
    medium: [
     
  { q: " Reaction: HCl + NaHCO₃ → ?", options: ["NaCl + CO₂ + H₂O","NaCl + H₂O","NaOH + HCl","Na₂CO₃ + H₂O"], answer: 0 },
  { q: " Reaction of acid with metal produces?", options: ["Salt + H₂","Salt + CO₂","Salt + O₂","Salt + H₂O"], answer: 0 },
  { q: " Which gas is released when acid reacts with carbonate?", options: ["CO₂","H₂","O₂","N₂"], answer: 0 },
  { q: " Base + Acid → ?", options: ["Salt + Water","Gas","Only Salt","Only Water"], answer: 0 },
  { q: " Indicator shows colour change due to?", options: ["H⁺/OH⁻ ions","Salt","Water","Metal"], answer: 0 },
  { q: " Phenolphthalein in base turns?", options: ["Pink","Colourless","Red","Blue"], answer: 0 },
  { q: " Phenolphthalein in acid is?", options: ["Colourless","Pink","Red","Blue"], answer: 0 },
  { q: " Methyl orange in acid turns?", options: ["Red","Yellow","Pink","Blue"], answer: 0 },
  { q: " Methyl orange in base turns?", options: ["Yellow","Red","Pink","Blue"], answer: 0 },
  { q: " H₂SO₄ reacts with NaOH to form?", options: ["Na₂SO₄ + H₂O","NaCl + H₂O","NaOH + H₂SO₄","Salt only"], answer: 0 },
  { q: " Reaction: NH₄Cl + NaOH → ?", options: ["NH₃ + NaCl + H₂O","NH₄ + OH","NaCl + H₂O","NH₃ only"], answer: 0 },
  { q: " Which is a strong acid?", options: ["HCl","CH₃COOH","H₂CO₃","H₂O"], answer: 0 },
  { q: " Which is a weak acid?", options: ["CH₃COOH","HCl","HNO₃","H₂SO₄"], answer: 0 },
  { q: " Which is a strong base?", options: ["NaOH","NH₄OH","Al(OH)₃","H₂O"], answer: 0 },
  { q: " Which is a weak base?", options: ["NH₄OH","NaOH","KOH","Ca(OH)₂"], answer: 0 },
  { q: " Base + CO₂ → ?", options: ["Salt + Water","Gas","Only Salt","Only Water"], answer: 0 },
  { q: " HCl reacts with metal carbonate to release?", options: ["CO₂","H₂","O₂","N₂"], answer: 0 },
  { q: " Indicators are used to detect?", options: ["Acid/Base","Salt","Metal","Water"], answer: 0 },
  { q: " Neutralisation is used in?", options: ["Antacid tablets","Fertilizers","Metallurgy","Electrolysis"], answer: 0 },
  { q: " Reaction: H₂SO₄ + Na₂CO₃ → ?", options: ["Na₂SO₄ + CO₂ + H₂O","NaCl + H₂O","Salt only","Na₂CO₃ + H₂O"], answer: 0 }


    ],
    hard: [
      
  { q: " Write the products of Na₂CO₃ + 2HCl → ?", options: ["2NaCl + CO₂ + H₂O","NaCl + H₂O","CO₂ only","NaHCO₃"], answer: 0 },
  { q: " Reaction of metal oxides with acids produces?", options: ["Salt + H₂O","Salt + H₂","Salt only","Gas"], answer: 0 },
  { q: " NH₄Cl + NaOH → ?", options: ["NH₃ + NaCl + H₂O","NH₄ + OH","NaCl + H₂O","NH₃ only"], answer: 0 },
  { q: " Explain why CaCO₃ reacts with acids?", options: ["To release CO₂ gas","To release H₂","To release O₂","To release H₂O"], answer: 0 },
  { q: " Which gas is evolved when metals react with acids?", options: ["H₂","O₂","N₂","CO₂"], answer: 0 },
  { q: " Reaction: NaHCO₃ + CH₃COOH → ?", options: ["CH₃COONa + CO₂ + H₂O","NaCl + H₂O","CO₂ only","CH₃COOH only"], answer: 0 },
  { q: " Why do indicators change colour?", options: ["Due to H⁺ / OH⁻ ions","Due to salt","Due to water","Due to metal"], answer: 0 },
  { q: " Base neutralises?", options: ["Acid","Metal","Salt","Gas"], answer: 0 },
  { q: " Strong acid has?", options: ["High ionisation","Low ionisation","No ionisation","Partial ionisation"], answer: 0 },
  { q: " Weak acid has?", options: ["Low ionisation","High ionisation","No ionisation","Partial ionisation"], answer: 0 },
  { q: " Strong base has?", options: ["High OH⁻ ion concentration","Low OH⁻","No OH⁻","Partial OH⁻"], answer: 0 },
  { q: " Weak base has?", options: ["Low OH⁻","High OH⁻","No OH⁻","Partial OH⁻"], answer: 0 },
  { q: " Reaction: CO₂ + Ca(OH)₂ → ?", options: ["CaCO₃ + H₂O","CaO + H₂O","Na₂CO₃","NaHCO₃"], answer: 0 },
  { q: " NH₄OH + HCl → ?", options: ["NH₄Cl + H₂O","NH₃ + H₂O","NH₄ + OH","NH₄Cl only"], answer: 0 },
  { q: " Phenolphthalein is colourless in?", options: ["Acid","Base","Neutral","Salt"], answer: 0 },
  { q: " Phenolphthalein turns pink in?", options: ["Base","Acid","Neutral","Salt"], answer: 0 },
  { q: " Methyl orange turns red in?", options: ["Acid","Base","Neutral","Salt"], answer: 0 },
  { q: " Methyl orange turns yellow in?", options: ["Base","Acid","Neutral","Salt"], answer: 0 },
  { q: " Which reaction produces salt and water?", options: ["Neutralisation","Displacement","Combination","Precipitation"], answer: 0 },
  { q: " H₂SO₄ + NaOH → ?", options: ["Na₂SO₄ + H₂O","NaCl + H₂O","Salt only","NaOH only"], answer: 0 }


    ]
  },

  chapter3: {
    title: "Life Processes",
    easy: [
      
  { q: " Which organ is responsible for pumping blood?", options: ["Heart","Lungs","Kidney","Brain"], answer: 0 },
  { q: " Plants prepare food by?", options: ["Photosynthesis","Respiration","Transpiration","Excretion"], answer: 0 },
  { q: " Human excretory organ is?", options: ["Kidney","Liver","Heart","Lungs"], answer: 0 },
  { q: " Respiration releases?", options: ["Energy","Water","Sugar","Salt"], answer: 0 },
  { q: " Xylem transports?", options: ["Water","Food","Gases","Hormones"], answer: 0 },
  { q: " Phloem transports?", options: ["Food","Water","Oxygen","Carbon dioxide"], answer: 0 },
  { q: " Breathing organ in humans?", options: ["Lungs","Heart","Kidney","Liver"], answer: 0 },
  { q: " Plants lose water by?", options: ["Transpiration","Photosynthesis","Respiration","Diffusion"], answer: 0 },
  { q: " Where digestion starts?", options: ["Mouth","Stomach","Small intestine","Esophagus"], answer: 0 },
  { q: " Main site of absorption in humans?", options: ["Small intestine","Stomach","Large intestine","Liver"], answer: 0 },
  { q: " Blood carries?", options: ["Oxygen","Food","Waste","All"], answer: 3 },
  { q: " Nervous system controls?", options: ["Body functions","Digestion only","Respiration only","Excretion only"], answer: 0 },
  { q: " Roots absorb?", options: ["Water","Food","CO₂","O₂"], answer: 0 },
  { q: " Leaves produce?", options: ["Food","Water","Salt","Oxygen"], answer: 0 },
  { q: " Plants respire through?", options: ["Stomata","Xylem","Phloem","Roots"], answer: 0 },
  { q: " Which tissue transports water?", options: ["Xylem","Phloem","Epidermis","Cortex"], answer: 0 },
  { q: " Which tissue transports food?", options: ["Phloem","Xylem","Epidermis","Cortex"], answer: 0 },
  { q: " Plant excretion occurs via?", options: ["Stomata","Roots","Phloem","Xylem"], answer: 0 },
  { q: " Animals excrete?", options: ["Urea","CO₂","Water","All"], answer: 3 },
  { q: " Heart has how many chambers?", options: ["4","2","3","6"], answer: 0 }


    ],
    medium: [
      
  { q: " Human blood contains?", options: ["RBC, WBC, Plasma, Platelets","Only RBC","Only WBC","Only Plasma"], answer: 0 },
  { q: " Pacemaker controls?", options: ["Heart rate","Breathing","Digestion","Excretion"], answer: 0 },
  { q: " Liver produces?", options: ["Bile","Blood","Hormones","Urea"], answer: 0 },
  { q: " Kidneys remove?", options: ["Urea","Water","CO₂","All"], answer: 0 },
  { q: " Lungs are surrounded by?", options: ["Pleura","Skin","Rib","Cartilage"], answer: 0 },
  { q: " Photosynthesis requires?", options: ["Sunlight, CO₂, Water","O₂, Water, Sunlight","Sugar, Water, CO₂","Sunlight, O₂, Sugar"], answer: 0 },
  { q: " Site of gas exchange in humans?", options: ["Alveoli","Trachea","Bronchi","Lungs"], answer: 0 },
  { q: " Site of gas exchange in plants?", options: ["Stomata","Xylem","Phloem","Roots"], answer: 0 },
  { q: " Blood group A has antigen?", options: ["A","B","AB","O"], answer: 0 },
  { q: " Blood group B has antigen?", options: ["B","A","AB","O"], answer: 0 },
  { q: " Blood group AB is called?", options: ["Universal Recipient","Universal Donor","Neutral","O Type"], answer: 0 },
  { q: " Blood group O is called?", options: ["Universal Donor","Universal Recipient","Neutral","AB Type"], answer: 0 },
  { q: " Digestive juice in mouth?", options: ["Saliva","Bile","Pancreatic juice","Gastric juice"], answer: 0 },
  { q: " Digestive juice in stomach?", options: ["Gastric juice","Saliva","Bile","Pancreatic juice"], answer: 0 },
  { q: " Bile is stored in?", options: ["Gall bladder","Liver","Pancreas","Stomach"], answer: 0 },
  { q: " Chemical digestion occurs in?", options: ["Stomach & Small intestine","Mouth only","Large intestine only","Esophagus only"], answer: 0 },
  { q: " Mechanical digestion occurs in?", options: ["Mouth & Stomach","Stomach only","Small intestine only","Esophagus only"], answer: 0 },
  { q: " Blood transports?", options: ["Nutrients, Gases, Waste, Hormones","Only Oxygen","Only Food","Only Waste"], answer: 0 },
  { q: " How many chambers in human heart?", options: ["4","2","3","6"], answer: 0 },
  { q: " Which tissue connects muscle to bone?", options: ["Tendon","Ligament","Cartilage","Nerve"], answer: 0 }


    ],
    hard: [
    
  { q: " Sequence of blood flow: Right Atrium → ?", options: ["Right Ventricle","Left Atrium","Left Ventricle","Pulmonary Artery"], answer: 0 },
  { q: " Pulmonary artery carries?", options: ["Deoxygenated blood","Oxygenated blood","Both","None"], answer: 0 },
  { q: " Pulmonary vein carries?", options: ["Oxygenated blood","Deoxygenated blood","Both","None"], answer: 0 },
  { q: " Sino-atrial node controls?", options: ["Heartbeat","Respiration","Digestion","Excretion"], answer: 0 },
  { q: " Plasma contains?", options: ["Water, Proteins, Salts","Only Water","Only Salts","Only Proteins"], answer: 0 },
  { q: " WBC function?", options: ["Defence","Transport","Excretion","Support"], answer: 0 },
  { q: " RBC function?", options: ["Oxygen transport","Defence","Excretion","Support"], answer: 0 },
  { q: " Platelets function?", options: ["Clotting","Transport","Defense","Absorption"], answer: 0 },
  { q: " Small intestine secretes?", options: ["Digestive enzymes","Bile","Saliva","Gastric juice"], answer: 0 },
  { q: " Photosynthesis equation is?", options: ["6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂","C₆H₁₂O₆ → 6CO₂ + 6H₂O","CO₂ + H₂O → C₆H₁₂O₆ only","6O₂ + 6H₂O → C₆H₁₂O₆"], answer: 0 },
  { q: " Which hormone controls blood sugar?", options: ["Insulin","Glucagon","Adrenaline","Thyroxine"], answer: 0 },
  { q: " Glucagon increases?", options: ["Blood glucose","Fat","Protein","Water"], answer: 0 },
  { q: " Plant hormone for growth?", options: ["Auxin","Gibberellin","Ethylene","ABA"], answer: 0 },
  { q: " Insulin decreases?", options: ["Blood glucose","Fat","Protein","Water"], answer: 0 },
  { q: " Guard cells function?", options: ["Control stomata","Transport food","Support","Photosynthesis"], answer: 0 },
  { q: "Stomata open due to?", options: ["Turgor pressure","Gravity","Sunlight","Wind"], answer: 0 },
  { q: "Excretion in humans occurs through?", options: ["Kidney","Lungs","Skin","All"], answer: 3 },
  { q: "Exchange of gases in plants occurs at?", options: ["Stomata","Roots","Xylem","Phloem"], answer: 0 },
  { q: "Part of brain controlling balance?", options: ["Cerebellum","Cerebrum","Medulla","Pons"], answer: 0 },
  { q:"Largest part of human brain?", options: ["Cerebrum","Cerebellum","Medulla","Hypothalamus"], answer: 0 }


    ]
  },

  chapter4: {
    title: "Control and Coordination",
    easy: [
      
  { q: " Nervous system is made of?", options: ["Brain, Spinal cord, Nerves","Heart, Blood, Lungs","Stomach, Liver, Kidney","Xylem, Phloem"], answer: 0 },
  { q: " Brain controls?", options: ["Body functions","Digestion","Respiration","Excretion"], answer: 0 },
  { q: " Reflex action is?", options: ["Automatic","Voluntary","Controlled","None"], answer: 0 },
  { q: " Spinal cord connects?", options: ["Brain and body","Heart and lungs","Stomach and liver","Xylem and Phloem"], answer: 0 },
  { q: " Hormones are secreted by?", options: ["Endocrine glands","Exocrine glands","Muscles","Bones"], answer: 0 },
  { q: " Insulin is secreted by?", options: ["Pancreas","Thyroid","Adrenal","Pituitary"], answer: 0 },
  { q: " Adrenaline increases?", options: ["Heart rate","Blood sugar","Digestion","Excretion"], answer: 0 },
  { q: " Thyroxine regulates?", options: ["Metabolism","Respiration","Photosynthesis","Excretion"], answer: 0 },
  { q: " Stimulus is detected by?", options: ["Receptors","Effectors","Muscles","Bones"], answer: 0 },
  { q: " Effectors are?", options: ["Muscles and glands","Brain and Spinal cord","Nerves","Xylem and Phloem"], answer: 0 },
  { q: " Voluntary actions are controlled by?", options: ["Brain","Spinal cord","Muscles","Glands"], answer: 0 },
  { q: " Involuntary actions are controlled by?", options: ["Spinal cord and Brain","Muscles","Heart","Liver"], answer: 0 },
  { q: " Reflex arc includes?", options: ["Receptor, Sensory neuron, Motor neuron, Effector","Brain only","Spinal cord only","Receptor and Effector only"], answer: 0 },
  { q: " Coordination in plants is by?", options: ["Hormones","Nerves","Spinal cord","Brain"], answer: 0 },
  { q: " Plant hormone controlling growth?", options: ["Auxin","Adrenaline","Insulin","Thyroxine"], answer: 0 },
  { q: " Tropic movement is in response to?", options: ["Stimulus","Hormones","Water","Minerals"], answer: 0 },
  { q: " Phototropism is movement towards?", options: ["Light","Gravity","Water","Chemical"], answer: 0 },
  { q: " Gravitropism is movement in response to?", options: ["Gravity","Light","Water","Heat"], answer: 0 },
  { q: " Plant hormones are called?", options: ["Phytohormones","Endocrine hormones","Adrenal hormones","Insulin"], answer: 0 },
  { q: " Effectors carry out?", options: ["Response to stimulus","Signal detection","Hormone secretion","Absorption"], answer: 0 }


    ],
    medium: [
  
  { q: "Coordination in humans is by?", options: ["Nervous system and Endocrine system","Heart and Lungs","Stomach and Liver","Xylem and Phloem"], answer: 0 },
  { q: "Sensory neurons carry impulses to?", options: ["Brain/Spinal cord","Muscles","Glands","Xylem"], answer: 0 },
  { q: "Motor neurons carry impulses to?", options: ["Muscles/Glands","Brain","Spinal cord","Xylem"], answer: 0 },
  { q: "Synapse is?", options: ["Junction between neurons","Brain region","Spinal cord part","Muscle"], answer: 0 },
  { q: "Reflex action helps to?", options: ["Protect body","Digest food","Pump blood","Transport water"], answer: 0 },
  { q: "Pituitary gland is called?", options: ["Master gland","Adrenal gland","Thyroid","Pancreas"], answer: 0 },
  { q: "Adrenal gland is above?", options: ["Kidney","Heart","Liver","Brain"], answer: 0 },
  { q: "Target organs respond to?", options: ["Hormones","Neurons","Spinal cord","Muscles"], answer: 0 },
  { q: "Plant growth hormone found at?", options: ["Tip of shoot","Roots","Leaves","Flowers"], answer: 0 },
  { q: " Movement away from stimulus is?", options: ["Negative tropism","Positive tropism","Positive phototropism","None"], answer: 0 },
  { q: " Human coordination involves?", options: ["Nervous + Endocrine system","Heart only","Muscles only","Lungs only"], answer: 0 },
  { q: " Spinal cord lies in?", options: ["Vertebral column","Brain","Heart","Chest"], answer: 0 },
  { q: " Stimulus in eye is detected by?", options: ["Retina","Lens","Cornea","Iris"], answer: 0 },
  { q: " Plant hormone responsible for fruit ripening?", options: ["Ethylene","Auxin","ABA","Gibberellin"], answer: 0 },
  { q: " Plant hormone controlling dormancy?", options: ["ABA","Auxin","Ethylene","Gibberellin"], answer: 0 },
  { q: " Reflex arc does NOT involve?", options: ["Brain in simple reflex","Sensory neuron","Motor neuron","Effector"], answer: 0 },
  { q: " Hormone secreted by thyroid?", options: ["Thyroxine","Adrenaline","Insulin","Glucagon"], answer: 0 },
  { q: " Which hormone controls metabolism?", options: ["Thyroxine","Adrenaline","Insulin","Glucagon"], answer: 0 },
  { q: " Which plant movement is independent of stimulus direction?", options: ["Nastic movement","Tropism","Phototropism","Gravitropism"], answer: 0 },
  { q: " Example of nastic movement?", options: ["Closing of Mimosa leaves","Bending of stem","Root downward growth","Leaf towards light"], answer: 0 }



    ],
    hard: [
  { q: " Reflex action pathway is called?", options: ["Reflex arc","Neural loop","Motor loop","Sensory arc"], answer: 0 },
  { q: " Axon carries impulse from?", options: ["Cell body to synapse","Synapse to dendrite","Dendrite to cell body","Receptor to cell body"], answer: 0 },
  { q: " Dendrite carries impulse from?", options: ["Receptor to cell body","Cell body to synapse","Synapse to axon","Effector to neuron"], answer: 0 },
  { q: " Synapse contains?", options: ["Neurotransmitter","Hormone","Protein","Enzyme"], answer: 0 },
  { q: " Human endocrine glands include?", options: ["Pituitary, Thyroid, Adrenal, Pancreas","Liver, Kidney","Heart, Lungs","Stomach, Intestine"], answer: 0 },
  { q: " Hormones act on?", options: ["Target organs","All body cells","Muscles only","Neurons only"], answer: 0 },
  { q: " Chemical messengers in plants?", options: ["Phytohormones","Neurotransmitters","Enzymes","Proteins"], answer: 0 },
  { q: " Plant hormone stimulating elongation?", options: ["Auxin","ABA","Ethylene","Cytokinin"], answer: 0 },
  { q: " Tropism depends on?", options: ["Stimulus direction","Plant age","Soil type","Water only"], answer: 0 },
  { q: " Phototropism occurs in?", options: ["Stem tip","Roots","Leaves","Flowers"], answer: 0 },
  { q: " Gravitropism occurs in?", options: ["Roots","Stem tip","Leaves","Flowers"], answer: 0 },
  { q: " Nastic movement differs from tropism by?", options: ["Direction independent","Direction dependent","No movement","Growth only"], answer: 0 },
  { q: " Pituitary secretes?", options: ["Growth hormone","Thyroxine","Adrenaline","Insulin"], answer: 0 },
  { q: " Adrenal secretes?", options: ["Adrenaline","Thyroxine","Growth hormone","Insulin"], answer: 0 },
  { q: " Thyroxine deficiency causes?", options: ["Goitre","Diabetes","Hypertension","Hypoglycemia"], answer: 0 },
  { q: " Diabetes is due to?", options: ["Insulin deficiency","Excess thyroxine","Excess adrenaline","None"], answer: 0 },
  { q: " Reflex action protects?", options: ["Body from injury","Food digestion","Blood circulation","Water transport"], answer: 0 },
  { q: " Sensory neurons end at?", options: ["Spinal cord/Brain","Muscles","Glands","Skin"], answer: 0 },
  { q: " Effectors respond by?", options: ["Muscles contraction or gland secretion","Nothing","Sleep","Growth"], answer: 0 },
  { q: " Coordination ensures?", options: ["Smooth body functions","Random actions","Disorder","No effect"], answer: 0 }

]
  },

  chapter5: {
    title: "Electricity",
    easy: [
      
  { q: " Unit of current?", options: ["Ampere","Volt","Ohm","Watt"], answer: 0 },
  { q: " Unit of voltage?", options: ["Volt","Ampere","Ohm","Watt"], answer: 0 },
  { q: " Unit of resistance?", options: ["Ohm","Volt","Ampere","Watt"], answer: 0 },
  { q: " Which device measures current?", options: ["Ammeter","Voltmeter","Galvanometer","Ohmmeter"], answer: 0 },
  { q: " Which device measures voltage?", options: ["Voltmeter","Ammeter","Galvanometer","Ohmmeter"], answer: 0 },
  { q: " Ohm’s law formula?", options: ["V=IR","I=V+R","R=VI","V=I+R"], answer: 0 },
  { q: " Current in series is?", options: ["Same","Different","Zero","Half"], answer: 0 },
  { q: " Voltage in series is?", options: ["Divided","Same","Zero","Double"], answer: 0 },
  { q: " Current in parallel is?", options: ["Divided","Same","Zero","Double"], answer: 0 },
  { q: " Voltage in parallel is?", options: ["Same","Divided","Zero","Double"], answer: 0 },
  { q: " Short circuit causes?", options: ["High current","Low current","No current","Voltage drop"], answer: 0 },
  { q: " Fuse protects?", options: ["Appliance from overcurrent","Voltage","Resistance","Current only"], answer: 0 },
  { q: " Electric cell converts?", options: ["Chemical energy to electrical","Electrical to chemical","Mechanical to electrical","Heat to electrical"], answer: 0 },
  { q: " Direction of current?", options: ["From positive to negative","Negative to positive","Either","Depends"], answer: 0 },
  { q: " Conductors allow?", options: ["Current flow","Block current","Reduce current","Store current"], answer: 0 },
  { q: " Insulators prevent?", options: ["Current flow","Voltage","Resistance","Power"], answer: 0 },
  { q: " Resistance depends on?", options: ["Length, Area, Material","Voltage only","Current only","Temperature only"], answer: 0 },
  { q: " Electric power formula?", options: ["P=VI","P=IR","P=V+I","P=I+R"], answer: 0 },
  { q: " Series connection total resistance?", options: ["Sum of resistances","Reciprocal sum","Average","None"], answer: 0 },
  { q: " Parallel connection total resistance?", options: ["Reciprocal sum","Sum of resistances","Average","None"], answer: 0 }


    ],
    medium: [
      
  { q: " If current doubles and resistance halves, voltage?", options: ["Same","Doubles","Halves","Quadruples"], answer: 0 },
  { q: " Which device converts chemical energy to electrical energy?", options: ["Battery","Bulb","Wire","Motor"], answer: 0 },
  { q: " Current in metallic wire is due to?", options: ["Flow of electrons","Flow of protons","Ions","Neutrons"], answer: 0 },
  { q: " Conductivity depends on?", options: ["Material","Length only","Area only","Voltage only"], answer: 0 },
  { q: " Electric energy is measured in?", options: ["Joule","Watt","Ampere","Volt"], answer: 0 },
  { q: " Potential difference formula?", options: ["V=W/Q","V=IR","V=I+R","V=P/I"], answer: 0 },
  { q: " Energy consumed formula?", options: ["E=Pt","E=VI","E=IR","E=V+I"], answer: 0 },
  { q: " Unit of energy?", options: ["Joule","Volt","Ampere","Ohm"], answer: 0 },
  { q: " Kirchoff’s first law?", options: ["Current entering junction equals leaving","Voltage sum zero","Resistance sum","None"], answer: 0 },
  { q: " Kirchoff’s second law?", options: ["Sum of voltage in closed loop = 0","Current equals zero","Resistance sum zero","None"], answer: 0 },
  { q: " Resistance of conductor increases with?", options: ["Temperature","Voltage","Current","Area"], answer: 0 },
  { q: " Electric fuse rating depends on?", options: ["Appliance current","Voltage","Resistance","Power"], answer: 0 },
  { q: " Electric current formula?", options: ["I=Q/t","V=IR","P=VI","R=V/I"], answer: 0 },
  { q: " High current in a wire causes?", options: ["Heating","Cooling","No effect","Magnetism only"], answer: 0 },
  { q: " Electrical safety device?", options: ["Fuse","Battery","Bulb","Switch"], answer: 0 },
  { q: " Series connection advantage?", options: ["Simple","Current division","Voltage division only","None"], answer: 0 },
  { q: " Parallel connection advantage?", options: ["Appliance can work independently","All stop if one fails","Voltage drop","Current stop"], answer: 0 },
  { q: " Ohm’s law is valid for?", options: ["Metallic conductor at constant temperature","All materials","Insulator","Battery"], answer: 0 },
  { q: " Current in resistor depends on?", options: ["Voltage and resistance","Voltage only","Resistance only","Power only"], answer: 0 },
  { q: " Electric shock is dangerous due to?", options: ["High current","Voltage","Resistance","Energy"], answer: 0 }


    ],
    hard: [
      
  { q: " Power consumed in resistor formula?", options: ["P=I²R","P=VI","P=V²/R","All"], answer: 3 },
  { q: " If voltage doubled and resistance constant, current?", options: ["Doubles","Halves","Same","Quadruples"], answer: 0 },
  { q: " Total resistance in series formula?", options: ["R₁+R₂+…","1/R₁ + 1/R₂","√(R₁R₂)","None"], answer: 0 },
  { q: " Total resistance in parallel formula?", options: ["1/R = 1/R₁ + 1/R₂","R₁+R₂","√(R₁R₂)","None"], answer: 0 },
  { q: " Voltage across each resistor in series?", options: ["Divides according to resistance","Same","Zero","Depends on current"], answer: 0 },
  { q: " Current in series?", options: ["Same","Divides","Zero","Varies"], answer: 0 },
  { q: " Current in parallel?", options: ["Divides","Same","Zero","Varies"], answer: 0 },
  { q: " Voltage in parallel?", options: ["Same","Divides","Zero","Varies"], answer: 0 },
  { q: " Electric shock kills by?", options: ["Current through body","Voltage only","Resistance only","Energy only"], answer: 0 },
  { q: " Resistance depends on?", options: ["Material, Length, Area, Temperature","Voltage","Current","Power"], answer: 0 },
  { q: " Series connection total voltage?", options: ["Sum of all voltages","Same as one","Zero","Depends"], answer: 0 },
  { q: " Parallel connection total current?", options: ["Sum of branch currents","Same as one","Zero","Depends"], answer: 0 },
  { q: " High resistance wire material?", options: ["Nichrome","Copper","Aluminium","Iron"], answer: 0 },
  { q: " Low resistance wire material?", options: ["Copper","Nichrome","Iron","Aluminium"], answer: 0 },
  { q: " Fuse blows when?", options: ["Current exceeds rating","Voltage high","Resistance high","Power high"], answer: 0 },
  { q: " Rheostat is used for?", options: ["Varying current","Measuring voltage","Measuring resistance","Switching"], answer: 0 },
  { q: " Ammeter is connected in?", options: ["Series","Parallel","Both","None"], answer: 0 },
  { q: " Voltmeter is connected in?", options: ["Parallel","Series","Both","None"], answer: 0 },
  { q: " Resistance unit named after?", options: ["Ohm","Volta","Ampere","Tesla"], answer: 0 },
  { q: " Electric power unit?", options: ["Watt","Volt","Ampere","Ohm"], answer: 0 }


    ]
  },

  chapter6: {
    title: "Magnetic Effects of Electric Current",
    easy: [
      
  { q: " A current-carrying wire produces?", options: ["Magnetic field","Light","Heat","Sound"], answer: 0 },
  { q: " Right-hand thumb rule relates?", options: ["Direction of current & field","Voltage & current","Resistance & current","Power & current"], answer: 0 },
  { q: " Solenoid produces?", options: ["Magnetic field","Electric field","Heat","Light"], answer: 0 },
  { q: " Magnetic field around wire depends on?", options: ["Current","Voltage","Resistance","Length only"], answer: 0 },
  { q: " Compass shows?", options: ["Direction of magnetic field","Voltage","Current","Resistance"], answer: 0 },
  { q: " Fleming’s left-hand rule is for?", options: ["Motor","Generator","Current only","Field only"], answer: 0 },
  { q: " Fleming’s right-hand rule is for?", options: ["Generator","Motor","Current only","Field only"], answer: 0 },
  { q: " Magnetic field lines around bar magnet are?", options: ["North to South","South to North","Random","Circular"], answer: 0 },
  { q: " Unit of magnetic field?", options: ["Tesla","Ampere","Volt","Ohm"], answer: 0 },
  { q: " Solenoid behaves like?", options: ["Bar magnet","Wire","Battery","Switch"], answer: 0 },
  { q: " Oersted discovered?", options: ["Magnetic effect of current","Electric effect of magnet","Resistance","Voltage"], answer: 0 },
  { q: " Torque on current-carrying coil formula?", options: ["τ = nIBA sinθ","V=IR","P=VI","F=ma"], answer: 0 },
  { q: " Magnetic force on moving charge?", options: ["F = qvB","F = ma","F = mg","F = IR"], answer: 0 },
  { q: " Electromagnet strength depends on?", options: ["Current & Turns","Voltage","Resistance","Power"], answer: 0 },
  { q: " Solenoid with iron core?", options: ["Stronger magnet","Weaker magnet","No effect","Same"], answer: 0 },
  { q: " Current direction reversed →?", options: ["Magnetic field reversed","Field same","Voltage reversed","None"], answer: 0 },
  { q: " Magnetic field lines inside solenoid?", options: ["Parallel & uniform","Random","Circular","Zig-zag"], answer: 0 },
  { q: " Magnetic field at center of circular loop?", options: ["Maximum","Zero","Minimum","Depends"], answer: 0 },
  { q: " Magnetic field outside solenoid?", options: ["Similar to bar magnet","Zero","Random","Depends"], answer: 0 },
  { q: " Force on conductor in magnetic field formula?", options: ["F=BIL","V=IR","P=VI","F=ma"], answer: 0 }


    ],
    medium: [
      
  { q: " Fleming’s left-hand rule helps to find?", options: ["Force direction","Current","Voltage","Resistance"], answer: 0 },
  { q: " Right-hand rule helps to find?", options: ["Magnetic field direction","Current","Force","Resistance"], answer: 0 },
  { q: " Magnetic effect of current discovered by?", options: ["Oersted","Faraday","Maxwell","Ampere"], answer: 0 },
  { q: " Electromagnet used in?", options: ["Electric bell","Battery","Bulb","Wire"], answer: 0 },
  { q: " Magnetic field strongest at?", options: ["Center of solenoid","Edge","Outside","None"], answer: 0 },
  { q: " Coil carrying current is called?", options: ["Solenoid","Battery","Wire","Switch"], answer: 0 },
  { q: " Torque on rectangular coil formula?", options: ["τ=nIBA sinθ","V=IR","P=VI","F=ma"], answer: 0 },
  { q: " Electromagnet field depends on?", options: ["Turns & current","Voltage","Resistance","Power"], answer: 0 },
  { q: " Magnetic field direction reversed if?", options: ["Current reversed","Voltage reversed","Resistance reversed","Power reversed"], answer: 0 },
  { q: " Magnetic effect of current is used in?", options: ["Motors & Relays","Bulbs","Battery","Switch"], answer: 0 },
  { q: " Force on moving charge formula?", options: ["F = q(v × B)","F=ma","F=mg","IR"], answer: 0 },
  { q: " Solenoid core material?", options: ["Iron","Copper","Aluminium","Plastic"], answer: 0 },
  { q: " Field lines inside solenoid?", options: ["Parallel & uniform","Random","Circular","Zig-zag"], answer: 0 },
  { q: " Magnetic poles of solenoid?", options: ["North and South","East and West","Random","None"], answer: 0 },
  { q: " Electromagnet strength increased by?", options: ["More current","Less current","Voltage","Resistance"], answer: 0 },
  { q: " Coil turns doubled → field?", options: ["Doubles","Halves","Same","Zero"], answer: 0 },
  { q: " Current through solenoid produces?", options: ["Magnetic field","Electricity only","Light","None"], answer: 0 },
  { q: " Right-hand grip rule used for?", options: ["Solenoid","Straight wire","Battery","Switch"], answer: 0 },
  { q: " Galvanometer works on?", options: ["Magnetic effect of current","Chemical effect","Thermal effect","Mechanical effect"], answer: 0 },
  { q: " Conversion of galvanometer to ammeter?", options: ["By low resistance in parallel","High resistance","Wire only","Switch"], answer: 0 }


    ],
    hard: [
      
  { q: " Torque on rectangular coil maximum when?", options: ["Plane of coil perpendicular to B","Plane parallel","Current zero","None"], answer: 0 },
  { q: " Force on current-carrying conductor formula?", options: ["F = BIL sinθ","V = IR","P = VI","F = ma"], answer: 0 },
  { q: " Magnetic field inside solenoid formula?", options: ["B = μ₀ n I","V = IR","P = VI","F = ma"], answer: 0 },
  { q: " Moving coil galvanometer measures?", options: ["Small current","Voltage","Resistance","Power"], answer: 0 },
  { q: " Conversion of galvanometer to voltmeter requires?", options: ["High resistance in series","Low resistance","Wire only","Switch"], answer: 0 },
  { q: " Direction of induced current depends on?", options: ["Motion & Magnetic field","Voltage","Resistance","Current"], answer: 0 },
  { q: " Fleming’s right-hand rule shows?", options: ["Direction of induced current","Force","Voltage","Resistance"], answer: 0 },
  { q: " Electric motor works on?", options: ["Magnetic effect of current","Chemical effect","Thermal effect","Mechanical effect"], answer: 0 },
  { q: " Magnetic field inside solenoid is uniform?", options: ["Yes","No","Sometimes","Never"], answer: 0 },
  { q: " Torque depends on?", options: ["Current, B, Area, Turns, sinθ","Voltage","Resistance","Power"], answer: 0 },
  { q: " Electromagnet poles determined by?", options: ["Right-hand rule","Left-hand rule","Voltage","Resistance"], answer: 0 },
  { q: " Motor converts?", options: ["Electrical energy → Mechanical energy","Mechanical → Electrical","Chemical → Electrical","Electrical → Chemical"], answer: 0 },
  { q: " Generator converts?", options: ["Mechanical → Electrical","Electrical → Mechanical","Chemical → Electrical","Electrical → Chemical"], answer: 0 },
  { q: " Galvanometer can detect?", options: ["Direction & magnitude of current","Voltage only","Resistance only","Power only"], answer: 0 },
  { q: " Electromagnet used in?", options: ["Relays, Bells, Cranes","Batteries","Bulbs","Switches"], answer: 0 },
  { q: " Field inside solenoid depends on?", options: ["Number of turns, Current, Length","Voltage","Resistance","Power"], answer: 0 },
  { q: " Magnetic effect of current is used in?", options: ["Motors, Generators, Relays","Battery","Bulbs","Switches"], answer: 0 },
  { q: " Fleming’s left-hand rule helps to find?", options: ["Direction of force on current-carrying conductor","Magnetic field","Voltage","Resistance"], answer: 0 },
  { q: " Right-hand grip rule helps to find?", options: ["Direction of magnetic field around wire","Current only","Voltage only","Resistance only"], answer: 0 },
  { q: " Solenoid behaves like?", options: ["Bar magnet","Wire","Battery","Switch"], answer: 0 }



    ]
  }

};

/* ============================
   HOME SCREEN
============================ */

function showHome() {
  // Hide all chapter sections and top-level screens, then show the start screen
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

  let start = document.getElementById('startScreen');
  if (start) start.classList.add('active');

  // Reset header title and hide chapter badge
  let titleEl = document.getElementById('chapterTitle');
  if (titleEl) titleEl.textContent = 'Select Chapter and Difficulty to Start';

  let badge = document.getElementById('chapterBadge');
  if (badge) { badge.style.display = 'none'; badge.textContent = ''; badge.setAttribute('aria-hidden', 'true'); }

  updateProgress(0);
}

/* ============================
   SHOW CHAPTER
============================ */

function showChapter(chapterNum) {
  currentChapter = chapterNum;

  // Hide top screens (start/result) and show the requested chapter section
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

  let el = document.getElementById('chapter' + chapterNum);
  if (el) el.classList.add('active');

  // Start first slide
  showSlide(chapterNum, 0);

  // Load quiz content for this chapter
  loadQuiz(chapterNum);

  // Update header title (English)
  let titleEl = document.getElementById('chapterTitle');
  let ck = 'chapter' + chapterNum;
  if (titleEl && questionBank[ck]) titleEl.textContent = `Chapter ${chapterNum}: ${questionBank[ck].title}`;

  // Show chapter badge (black rectangle)
  let badge = document.getElementById('chapterBadge');
  if (badge && questionBank[ck]) {
    badge.style.display = 'inline-block';
    badge.textContent = `Chapter ${chapterNum}: ${questionBank[ck].title}`;
    badge.setAttribute('aria-hidden', 'false');
  }

  // Update progress (simple fraction based on 6 chapters)
  let pct = Math.round((chapterNum / 6) * 100);
  updateProgress(pct);
}

function goHome() {
  // Show home section
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  let start = document.getElementById('home'); if (start) start.classList.add('active');
  let titleEl = document.getElementById("chapterTitle");
  if (titleEl) titleEl.textContent = "Select Chapter and Difficulty to Start";

  // Hide chapter badge
  let badge = document.getElementById('chapterBadge');
  if (badge) { badge.style.display = 'none'; badge.textContent = ''; badge.setAttribute('aria-hidden', 'true'); }

  updateProgress(0);
}

/* ============================
   SLIDE CONTROL
============================ */

function showSlide(chapter, index) {
  let slides = document.querySelectorAll("#chapter" + chapter + " .slide");
  slides.forEach(sl => sl.classList.remove("active"));
  slides[index].classList.add("active");

  currentSlide[chapter] = index;

  // If result slide (usually last), calculate score
  if (index === slides.length - 1) {
    calculateScore(chapter);
  }
}

function nextSlide(chapter) {
  let slides = document.querySelectorAll("#chapter" + chapter + " .slide");
  if (currentSlide[chapter] < slides.length - 1) {
    showSlide(chapter, currentSlide[chapter] + 1);
  }
}

function prevSlide(chapter) {
  if (currentSlide[chapter] > 0) {
    showSlide(chapter, currentSlide[chapter] - 1);
  }
}

/* ============================
   LOAD QUIZ QUESTIONS
============================ */
function loadQuiz(chapter) {
  let levelSelectId = "levelSelect" + chapter; // Use chapter-specific selector
  let level = document.getElementById(levelSelectId) ? document.getElementById(levelSelectId).value : "easy";

  let chapterKey = "chapter" + chapter;
  let questions = [...questionBank[chapterKey][level]];

  let container = document.getElementById("quizArea" + chapter) || document.getElementById("quizArea");

  if (!questions || questions.length === 0) {
    if (container) container.innerHTML = "<p>⚠️ Questions not added yet. Add them in script.js!</p>";
    return;
  }

  questions.sort(() => Math.random() - 0.5);
  let selected = questions.slice(0, 10);

  windowCurrentQuestions[chapter] = selected;  // Store selected questions

  windowCurrentAnswers[chapter] = selected.map(q => q.answer);

  let html = "";
  selected.forEach((item, i) => {
    html += `
      <div class="question-card">
        <p class="question"><strong>${i + 1}. ${item.q}</strong></p>
        <div class="options">
    `;

    item.options.forEach((opt, j) => {
      let name = `q${chapter}_${i}`;
      html += `
        <label class="option">
          <input type="radio" name="${name}" value="${j}">
          <span class="opt-text">${opt}</span>
        </label>
      `;
    });

    html += `
        </div>
      </div>
    `;
  });

  html += `
    <div style="text-align:right; margin-top:12px;">
      <button class="btn" onclick="submitQuiz(${chapter})">Submit Quiz</button>
    </div>
  `;

  if (container) container.innerHTML = html;
}

/* ============================
   CALCULATE SCORE
============================ */

function calculateScore(chapter) {
    let score = 0;
    let answers = windowCurrentAnswers[chapter] || [];
    let total = answers.length;

    answers.forEach((ans, i) => {
        let selected = document.querySelector(`input[name="q${chapter}_${i}"]:checked`);
        if (selected && parseInt(selected.value) === ans) score++;
    });

    let resultDiv = document.getElementById("result" + chapter);
    if (resultDiv) {
        resultDiv.innerHTML = `Your Score: <strong>${score} / ${total}</strong>`;
    }

    let feedbackDiv = document.getElementById("feedback" + chapter);
    let message = "";
    if (score =10) message = "Excellent! 🏆 You're a pro!";
    else if (score >=8) message = "Good job! 👍 Keep practicing!";
    else if (score >= 6) message = " nice try! 👍 Lets start again!";
    else if (score = 5) message = "Not bad! 👍 Keep practicing!";
    else if (score >= 2) message = "hurry up  your  good in this ☺️.. one more try ";
    else message = "! 💪 Review and try again!";
    if (feedbackDiv) feedbackDiv.textContent = message;

    let progressPath = document.getElementById("progressPath" + chapter);
    let scoreText = document.getElementById("scoreText" + chapter);
    if (progressPath && scoreText) {
        let circumference = 2 * Math.PI * 50;
        let offset = circumference - (score / total) * circumference;
        progressPath.style.strokeDashoffset = offset;
        scoreText.textContent = `${score}/${total}`;
    }

    // Use the stored selected questions
    let selectedQuestions = windowCurrentQuestions[chapter] || [];

    let answersDiv = document.getElementById("answers" + chapter);
    if (answersDiv) {
        let html = "";
        selectedQuestions.forEach((item, i) => {
            let userAnswer = document.querySelector(`input[name="q${chapter}_${i}"]:checked`);
            let userAnswerIndex = userAnswer ? parseInt(userAnswer.value) : -1;

            html += `
                <div class="question-card">
                    <p class="question">${i + 1}. ${item.q}</p>
                    <div class="options">
            `;

            item.options.forEach((opt, j) => {
                let className = "";
                if (j === item.answer) className = "correct";
                else if (j === userAnswerIndex) className = "wrong";
                html += `<p class="option ${className}">${opt}</p>`;
            });

            html += `
                    </div>
                </div>
            `;
        });

        answersDiv.innerHTML = html;
    }

    return score;
}

/* ============================
   RESET QUIZ
============================ */

function resetQuiz(chapter) {
  loadQuiz(chapter);
  // Show quiz slide (assumed index 1)
  let slides = document.querySelectorAll(`#chapter${chapter} .slide`);
  if (slides[1]) showSlide(chapter, 1);
}

/* ============================
   SIMPLE UI HOOKS (for index.html)
   - startQuiz, submitQuiz, restartQuiz, goHome
============================ */

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  let el = document.getElementById(id);
  if (el) el.classList.add("active");
}

function startQuiz(chapter) {
  // Use the chapter view for a consistent experience
  showChapter(chapter);
}

function submitQuiz(chapter) {
  let ch = chapter || currentChapter;
  calculateScore(ch);

  // Move to result slide (assumes last slide is result)
  let slides = document.querySelectorAll(`#chapter${ch} .slide`);
  showSlide(ch, slides.length - 1);
}

function restartQuiz(chapter) {
  let ch = chapter || currentChapter;
  loadQuiz(ch);
  // Show quiz slide (assumed index 1)
  let slides = document.querySelectorAll(`#chapter${ch} .slide`);
  if (slides[1]) showSlide(ch, 1);
}

function goHome() {
  // Alias to showHome for consistent behavior
  showHome();
}

function updateProgress(val) {
  let el = document.getElementById('progressFill');
  if (el) el.style.width = val + '%';
}
/*--------------- showanswerpage-----------
----------------------------------------*/

function showAnswersPage(chapterNum) {

  // Hide all chapter sections + screens
  document.querySelectorAll(".section").forEach(sec =>
    sec.classList.remove("active")
  );

  document.querySelectorAll(".screen").forEach(scr =>
    scr.classList.remove("active")
  );

  // Show Answers Page
  document.getElementById("answersPage").classList.add("active");

  let questions = windowCurrentQuestions[chapterNum] || [];

  if (questions.length === 0) {
    document.getElementById("answersContent").innerHTML =
      "<p>⚠️ No quiz attempted yet!</p>";
    return;
  }

  let html = `
    <h2 class="answers-title">
      📖 Chapter ${chapterNum} Answer Review
    </h2>
    <p class="answers-subtitle">
      See what you chose vs the correct answers 👇
    </p>
  `;

  questions.forEach((item, i) => {

    // User selected answer
    let userAnswer = document.querySelector(
      `input[name="q${chapterNum}_${i}"]:checked`
    );
    let userIndex = userAnswer ? parseInt(userAnswer.value) : -1;

    html += `
      <div class="answer-card">
        <h3>Q${i + 1}. ${item.q}</h3>
        <div class="answer-options">
    `;

    item.options.forEach((opt, j) => {

      let className = "";

      if (j === item.answer) className = "correct-option";
      else if (j === userIndex && userIndex !== item.answer)
        className = "wrong-option";

      html += `
        <p class="answer-option ${className}">
          ${opt}
          ${
            j === item.answer
              ? " ✅"
              : j === userIndex && userIndex !== item.answer
              ? " ❌"
              : ""
          }
        </p>
      `;
    });

    html += `
        </div>
      </div>
    `;
  });

  document.getElementById("answersContent").innerHTML = html;
}
function backToResult() {
  document.getElementById("answersPage").classList.remove("active");

  // Show current chapter again
  document.getElementById("chapter" + currentChapter).classList.add("active");

  // Go back to result slide
  let slides = document.querySelectorAll(`#chapter${currentChapter} .slide`);
  showSlide(currentChapter, slides.length - 1);
}
