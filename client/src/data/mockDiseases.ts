import { CropDisease } from '../types';

export const mockDiseases: CropDisease[] = [
  // =========================================================================
  // RICE / PADDY DISEASES
  // =========================================================================
  {
    id: 'rice_blast',
    cropId: 'rice',
    cropNameEn: 'Rice / Paddy',
    cropNameTe: 'వరి',
    diseaseNameEn: 'Blast Disease (Magnaporthe oryzae)',
    diseaseNameTe: 'అగ్గి తెగులు (Paddy Blast)',
    image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&q=80&w=600',
    symptomsEn: [
      'Spindle-shaped elliptical diamond spots with gray or white centers on leaf blades.',
      'Brownish lesions on node junctions causing stem breakage.',
      'Neck rot causing partial or total failure of grain filling (chaffy panicles).'
    ],
    symptomsTe: [
      'ఆకులపై కంటి ఆకారపు లేదా విత్తనం వంటి గోధుమ రంగు మచ్చలు.',
      'కనుపుల వద్ద నల్లటి మచ్చలు ఏర్పడి కనుపు విరిగిపోవడం.',
      'తెగులు ఉధృతమై వెన్ను నల్లబడి గింజలు గొల్లగా మారడం.'
    ],
    causesEn: 'Fungal spores spread via wind in cool humid nights (>90% humidity) with excess nitrogen fertilizer usage.',
    causesTe: 'వాతావరణంలో అధిక తేమ, మంచు మరియు అదనపు నత్రజని ఎరువుల అధిక వాడకం వల్ల గాలుల ద్వారా వ్యాపిస్తుంది.',
    preventionEn: [
      'Avoid excessive application of nitrogenous fertilizers; split dosage into 3-4 applications.',
      'Maintain appropriate seed rate and field spacing to improve ventilation.',
      'Perform seed treatment with Carbendazim or Tricyclazole before nursery sowing.'
    ],
    preventionTe: [
      'యూరియా ఎరువును ఒకేసారి వేయకుండా విడతల వారీగా చల్లాలి.',
      'నాట్లలో తగినంత దూరం పాటించి గాలి, వెలుతురు ప్రసరించేలా చూడాలి.',
      'విత్తే ముందు విత్తన శుద్ధి తప్పనిసరిగా చేయాలి.'
    ],
    severity: 'high',
    safeHarvestIntervalDays: 21,
    fertilizerNutrientAdviceEn: 'CRITICAL RULE: STOP all Nitrogen/Urea top-dressing immediately! Excess nitrogen creates soft, succulent leaf tissue that multiplies fungal blast. Instead, apply Muriate of Potash (MOP) @ 15-20 kg/acre to thicken cell walls and build silica disease resistance.',
    fertilizerNutrientAdviceTe: 'అత్యంత ముఖ్యమైన నియమం: తెగులు కనిపించగానే యూరియా / నత్రజని ఎరువుల వాడకాన్ని తక్షణమే ఆపివేయండి! యూరియా మొక్కను మెత్తగా చేసి తెగులును మరింత ఉధృతం చేస్తుంది. బదులుగా ఎకరాకు 15-20 కేజీల పొటాష్ (MOP) వేస్తే మొక్క కణజాలం గట్టిపడి తెగులును తట్టుకుంటుంది.',
    scientificTreatments: [
      {
        type: 'fungicide',
        titleEn: 'Primary Curative Fungicide: Tricyclazole 75% WP',
        titleTe: 'ప్రధాన నివారణ మందు: ట్రైసైక్లాజోల్ 75% WP',
        genericSaltEn: 'Tricyclazole 75% WP (Brand: Beam / Sivic)',
        genericSaltTe: 'ట్రైసైక్లాజోల్ 75% WP',
        dosageEn: '120 grams per acre dissolved in 200 liters of water.',
        dosageTe: 'ఎకరాకు 120 గ్రాములు, 200 లీటర్ల నీటిలో కలిపి పిచికారీ చేయాలి.',
        modeOfActionEn: 'Systemic specialist that blocks melanin biosynthesis in fungal appressoria, preventing the fungus from penetrating plant cell walls.',
        modeOfActionTe: 'ఇది దైహిక శిలీంధ్ర నాశిని. శిలీంధ్రం ఆకు కణాల్లోకి చొరబడకుండా అడ్డుకుని 24 గంటల్లో వ్యాప్తిని అరికడుతుంది.',
        applicationTimingEn: 'Spray immediately upon spotting first spindle lesions or at early booting/panicle emergence.',
        applicationTimingTe: 'మొదటి మచ్చ కనిపించిన వెంటనే లేదా చిరుపొట్ట దశలో వెంటనే పిచికారీ చేయాలి.',
        urgency: 'immediate_curative'
      },
      {
        type: 'organic_botanical',
        titleEn: 'Botanical Barrier: Neem Seed Kernel Extract (NSKE 5%)',
        titleTe: 'సేంద్రీయ రక్షణ: వేప గింజల కషాయం / వేప నూనె 10,000 PPM',
        genericSaltEn: 'Azadirachtin 1% (10,000 PPM Neem Oil)',
        genericSaltTe: 'అజాడిరక్టిన్ 1% (10,000 PPM వేప నూనె)',
        dosageEn: '500 ml per acre in 200 liters of water.',
        dosageTe: 'ఎకరాకు 500 మి.లీ., 200 లీటర్ల నీటిలో కలపాలి.',
        modeOfActionEn: 'Natural antifungal coating that inhibits fungal spore germination on wet canopy leaves.',
        modeOfActionTe: 'ఆకులపై సహజ రక్షణ పొరను ఏర్పరచి తెగులు బీజాలు మొలకెత్తకుండా నిరోధిస్తుంది.',
        applicationTimingEn: 'Preventive spray during cloudy, humid weather before blast explosion.',
        applicationTimingTe: 'వాతావరణంలో మంచు ఎక్కువగా ఉన్నప్పుడు ముందస్తు నివారణగా వాడాలి.',
        urgency: 'preventive_early'
      },
      {
        type: 'nutrient_booster',
        titleEn: 'Recovery Nutrient: Potassium & Soluble Silicon',
        titleTe: 'రికవరీ ఎరువు: పొటాషియం & సిలికాన్ స్ప్రే',
        genericSaltEn: 'Potassium Schoenite or 00-00-50 Sulphate of Potash',
        genericSaltTe: 'సల్ఫేట్ ఆఫ్ పొటాష్ (00-00-50)',
        dosageEn: '1 kg per acre foliar spray with 200 L water.',
        dosageTe: 'ఎకరాకు 1 కేజీ నీటిలో కలిపి ఆకులపై చల్లాలి.',
        modeOfActionEn: 'Reinforces epidermal silica layer, strengthening leaf rigidity against fungal puncture.',
        modeOfActionTe: 'ఆకు పైపొరను పటిష్టపరిచి రోగనిరోధక శక్తిని పెంచుతుంది.',
        applicationTimingEn: '5 days after fungicide spray to aid green canopy recovery.',
        applicationTimingTe: 'మందు కొట్టిన 5 రోజుల తర్వాత ఆకుల శక్తి కోసం చల్లాలి.',
        urgency: 'recovery_foliar'
      }
    ]
  },
  {
    id: 'rice_sheath_blight',
    cropId: 'rice',
    cropNameEn: 'Rice / Paddy',
    cropNameTe: 'వరి',
    diseaseNameEn: 'Sheath Blight (Rhizoctonia solani)',
    diseaseNameTe: 'ఆకు తొడుగు తెగులు / మడత తెగులు (Sheath Blight)',
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=600',
    symptomsEn: [
      'Oval or elliptical greenish-gray lesions on leaf sheaths near water level.',
      'Lesions enlarge and merge with dark brown borders causing plant lodging.',
      'Sclerotia (mustard seed-like bodies) visible on affected leaf sheaths.'
    ],
    symptomsTe: [
      'నీటి మట్టానికి పైన కాండం లేదా తొడుగుపై ఒవెల్ ఆకారపు బూడిద మచ్చలు.',
      'మచ్చలు పెద్దవై ఆకులు మరియు కాండం ఎండిపోవడం.',
      'ఆకులపై ఆవ గింజల వంటి నల్లటి నమూనాలు కనిపించడం.'
    ],
    causesEn: 'Soil-borne fungal sclerotia floating on irrigation water during dense tillering and high humidity.',
    causesTe: 'నీటి ద్వారా మరియు విపరీతమైన పైరు సాంద్రత వల్ల కాండానికి వ్యాపిస్తుంది.',
    preventionEn: [
      'Drain irrigation water periodically from infected fields.',
      'Keep field bunds clean and remove weed hosts.',
      'Apply bio-fungicides like Pseudomonas fluorescens in early stages.'
    ],
    preventionTe: [
      'పొలంలో నీటిని కొన్ని రోజులు తీసివేసి ఆరబెట్టాలి.',
      'గట్లపై ఉన్న కలుపు మొక్కలను తొలగించి పొలాన్ని పరిశుభ్రంగా ఉంచాలి.'
    ],
    severity: 'high',
    safeHarvestIntervalDays: 20,
    fertilizerNutrientAdviceEn: 'Drain standing field water for 3 to 4 days so soil surface dries and fungal sclerotia cannot float between plants. Strictly withhold chemical nitrogen; apply Potash to firm up lower tiller sheaths.',
    fertilizerNutrientAdviceTe: 'పొలంలో నిల్వ ఉన్న నీటిని 3-4 రోజులు తీసివేసి నేల ఆరేలా చేయాలి. నత్రజని ఎరువులు వేయరాదు; కింద మొదళ్ళు గట్టిపడటానికి పొటాష్ ఎరువు వేయాలి.',
    scientificTreatments: [
      {
        type: 'fungicide',
        titleEn: 'Target Systemic Cure: Hexaconazole 5% EC or Validamycin 3% L',
        titleTe: 'ప్రధాన నివారణ మందు: హెక్సాకొనాజోల్ 5% EC / వాలిడామైసిన్ 3% L',
        genericSaltEn: 'Hexaconazole 5% EC (Brand: Contaf Plus) or Validamycin 3% L (Brand: Sheathmar)',
        genericSaltTe: 'హెక్సాకొనాజోల్ 5% EC లేదా వాలిడామైసిన్ 3% L',
        dosageEn: '400 ml per acre in 200 L water directed at plant base.',
        dosageTe: 'ఎకరాకు 400 మి.లీ., నీటి మట్టం వద్ద కాండం మొదళ్ళు తడిసేలా పిచికారీ చేయాలి.',
        modeOfActionEn: 'Inhibits fungal ergosterol synthesis, eradicating Rhizoctonia mycelial growth on stems.',
        modeOfActionTe: 'కాండంపై తెగులు విస్తరించకుండా మొదలు వద్ద శిలీంధ్రాన్ని నిర్మూలిస్తుంది.',
        applicationTimingEn: 'Spray towards bottom stem sheaths when lesions are first detected near water line.',
        applicationTimingTe: 'నీటి మట్టం దగ్గర మచ్చలు కనిపించగానే మొదళ్ళు తడిచేలా పిచికారీ చేయాలి.',
        urgency: 'immediate_curative'
      }
    ]
  },
  {
    id: 'rice_blb',
    cropId: 'rice',
    cropNameEn: 'Rice / Paddy',
    cropNameTe: 'వరి',
    diseaseNameEn: 'Bacterial Leaf Blight (BLB)',
    diseaseNameTe: 'బాక్టీరియా ఆకు ఎండు తెగులు (BLB)',
    image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=600',
    symptomsEn: [
      'Water-soaked lesions on leaf margins turning yellow to straw-colored.',
      'Wavy or serrated margins along infected leaves.',
      'Bacterial ooze droplets visible on young leaves during early morning.'
    ],
    symptomsTe: [
      'ఆకు చివర్ల నుండి అంచుల వెంబడి పసుపు పచ్చగా ఎండిపోవడం.',
      'ఉదయాన్నే ఆకులపై చిన్న బాక్టీరియా చుక్కలు (Ooze) కనిపించడం.'
    ],
    causesEn: 'Xanthomonas bacteria spreading via rain splash, irrigation water, and wind clipping.',
    causesTe: 'వర్షపు బిందువులు మరియు కాండం గాయాల ద్వారా బాక్టీరియా వేగంగా వ్యాపిస్తుంది.',
    preventionEn: [
      'Avoid top dressing of nitrogen fertilizer during disease outbreak.',
      'Maintain 5cm field water depth without stagnant flooding.'
    ],
    preventionTe: [
      'తెగులు ఉన్నప్పుడు నత్రజని ఎరువుల వాడకాన్ని వెంటనే ఆపాలి.',
      'పొలంలో నీరు నిల్వ ఉండకుండా మార్చుకోవాలి.'
    ],
    severity: 'medium',
    safeHarvestIntervalDays: 14,
    fertilizerNutrientAdviceEn: 'Because BLB is bacterial, standard fungal chemicals will NOT work. Immediately stop Urea application. Top-dress Potash (MOP) @ 15 kg/acre + Zinc Sulphate to restore leaf vitality.',
    fertilizerNutrientAdviceTe: 'ఇది బాక్టీరియా వల్ల వచ్చే తెగులు కాబట్టి మామూలు ఫంగిసైడ్లు పనిచేయవు. యూరియా వాడకాన్ని వెంటనే ఆపి ఎకరాకు 15 కేజీల పొటాష్ మరియు జింక్ సల్ఫేట్ అందించాలి.',
    scientificTreatments: [
      {
        type: 'pesticide',
        titleEn: 'Antibacterial & Contact Bactericide Combination',
        titleTe: 'బాక్టీరియా నిరోధక కాంబినేషన్: కాపర్ ఆక్సిక్లోరైడ్ + స్ట్రెప్టోసైక్లిన్',
        genericSaltEn: 'Copper Oxychloride 50% WP (500g) + Streptomycin Sulphate 90% + Tetracycline 10% (30g)',
        genericSaltTe: 'కాపర్ ఆక్సిక్లోరైడ్ 50% WP (500 గ్రా.) + స్ట్రెప్టోమైసిన్ సల్ఫేట్ (30 గ్రా.)',
        dosageEn: '500g Copper Oxychloride + 30g Streptocycline mixed in 200 L water per acre.',
        dosageTe: 'ఎకరాకు 500 గ్రాముల కాపర్ ఆక్సిక్లోరైడ్ + 30 గ్రాముల స్ట్రెప్టోసైక్లిన్ కలిపి చల్లాలి.',
        modeOfActionEn: 'Streptomycin halts bacterial protein synthesis inside vascular bundles while Copper forms a protective toxic barrier on the leaf surface.',
        modeOfActionTe: 'స్ట్రెప్టోసైక్లిన్ బాక్టీరియా వ్యాప్తిని అరికడుతుంది; కాపర్ ఆకుపై రక్షణ కవచంలా పనిచేస్తుంది.',
        applicationTimingEn: 'Spray immediately upon spotting yellow wavy margins on upper leaves.',
        applicationTimingTe: 'ఆకుల అంచులు పసుపుపచ్చగా ఎండిపోవడం గమనించిన వెంటనే పిచికారీ చేయాలి.',
        urgency: 'immediate_curative'
      }
    ]
  },

  // =========================================================================
  // RED CHILLI DISEASES
  // =========================================================================
  {
    id: 'chilli_leaf_curl',
    cropId: 'chilli',
    cropNameEn: 'Red Chilli',
    cropNameTe: 'మిర్చి',
    diseaseNameEn: 'Chilli Leaf Curl Virus & Black Thrips',
    diseaseNameTe: 'ఆకు ముడుత తెగులు & నల్ల తామర పురుగు (Thrips & Leaf Curl)',
    image: '/images/chilli_plant_growth.jpg',
    symptomsEn: [
      'Upward or downward curling and puckering of young leaves.',
      'Stunted plant growth with shortened internodes and flower drop.',
      'Silvery or silvery-brown scars under leaf surface caused by thrips feeding.'
    ],
    symptomsTe: [
      'లేత ఆకులు దోనె ఆకారంలో పైకి లేదా క్రిందికి ముడుచుకుపోవడం.',
      'మొక్కల ఎదుగుదల ఆగిపోయి పూత రాలిపోవడం.',
      'ఆకుల అడుగుభాగంలో తామర పురుగుల వల్ల తెల్లటి లేదా గోధుమ గీతలు.'
    ],
    causesEn: 'Whiteflies and invasive Black Thrips acting as viral vectors feeding on sap.',
    causesTe: 'తెల్ల ఈగ మరియు నల్ల తామర పురుగులు రసం పీల్చి వైరస్‌ను వ్యాప్తి చేస్తాయి.',
    preventionEn: [
      'Install yellow and blue sticky traps (15-20 traps/acre) to monitor sap suckers.',
      'Spray neem oil 10,000 ppm every 10 days as a bio-barrier.',
      'Border cropping with maize or sorghum rows around chilli plots.'
    ],
    preventionTe: [
      'ఎకరాకు 15-20 పసుపు, నీలం జిగురు అట్టలను ఏర్పాటు చేయాలి.',
      'ప్రతి 10 రోజులకు ఒకసారి వేప నూనెను పిచికారీ చేయాలి.',
      'పొలం చుట్టూ జొన్న లేదా మొక్కజొన్నను రక్షణ పంటగా విత్తుకోవాలి.'
    ],
    severity: 'high',
    safeHarvestIntervalDays: 15,
    fertilizerNutrientAdviceEn: 'Avoid heavy chemical nitrogen which causes tender succulent shoots that attract swarms of thrips. Apply Chelated Micronutrients (Zinc, Boron, Magnesium) foliar spray @ 2g/L to overcome stunted internodes and stimulate new bud growth.',
    fertilizerNutrientAdviceTe: 'అధిక నత్రజని వేస్తే లేత చిగుళ్ళు వచ్చి తామర పురుగులు విపరీతంగా దాడి చేస్తాయి. చిగుళ్ళు మళ్ళీ రావడానికి జింక్, బోరాన్, మెగ్నీషియం కలిగిన మైక్రోన్యూట్రియెంట్లను ఆకులపై పిచికారీ చేయండి.',
    scientificTreatments: [
      {
        type: 'pesticide',
        titleEn: 'Target Insecticide: Diafenthiuron 50% WP or Fipronil',
        titleTe: 'ప్రత్యేక పురుగు మందు: డయాఫెంథియురాన్ 50% WP (పెగాసస్)',
        genericSaltEn: 'Diafenthiuron 50% WP (Brand: Pegasus) or Fipronil 5% SC',
        genericSaltTe: 'డయాఫెంథియురాన్ 50% WP లేదా ఫిప్రోనిల్ 5% SC',
        dosageEn: '250 grams per acre in 200 liters of water.',
        dosageTe: 'ఎకరాకు 250 గ్రాములు 200 లీటర్ల నీటిలో కలిపి పిచికారీ చేయాలి.',
        modeOfActionEn: 'Inhibits insect oxidative phosphorylation, eliminating both adult and nymphal thrips and mites within 48 hours.',
        modeOfActionTe: 'తామర పురుగులు మరియు నల్లుల శ్వాసక్రియను ఆపి 48 గంటల్లో పూర్తిగా నిర్మూలిస్తుంది.',
        applicationTimingEn: 'Spray late in the evening when thrips are active on the foliage underside.',
        applicationTimingTe: 'సాయంత్రం వేళల్లో ఆకుల అడుగుభాగం బాగా తడిసేలా పిచికారీ చేయాలి.',
        urgency: 'immediate_curative'
      },
      {
        type: 'organic_botanical',
        titleEn: 'Botanical Repellent: Cold-Pressed Neem Oil (10,000 PPM)',
        titleTe: 'సేంద్రీయ రక్షణ: వేప నూనె 10,000 PPM',
        genericSaltEn: 'Azadirachtin 1% EC (10,000 PPM)',
        genericSaltTe: 'అజాడిరక్టిన్ 1% EC (10,000 PPM)',
        dosageEn: '500 ml per acre mixed with mild liquid soap.',
        dosageTe: 'ఎకరాకు 500 మి.లీ., కొద్దిగా సబ్బు నీటితో కలిపి చల్లాలి.',
        modeOfActionEn: 'Acts as an anti-feedant and disrupts vector reproduction, breaking the virus cycle.',
        modeOfActionTe: 'పురుగు గుడ్లు పెట్టకుండా మరియు రసం పీల్చకుండా వికర్షకంగా పనిచేస్తుంది.',
        applicationTimingEn: 'Spray every 10 days as maintenance protection.',
        applicationTimingTe: 'ప్రతి 10 రోజులకు ఒకసారి క్రమం తప్పకుండా పిచికారీ చేయాలి.',
        urgency: 'preventive_early'
      }
    ]
  },
  {
    id: 'chilli_dieback',
    cropId: 'chilli',
    cropNameEn: 'Red Chilli',
    cropNameTe: 'మిర్చి',
    diseaseNameEn: 'Dieback / Anthracnose Fruit Rot',
    diseaseNameTe: 'ఎండు తెగులు / కాయ కుళ్ళు తెగులు (Dieback & Fruit Rot)',
    image: '/images/chilli_ripe_harvest.jpg',
    symptomsEn: [
      'Necrotic blackening and dying back of twigs starting from tip downwards.',
      'Circular sunken spots on green and ripe chilli fruits.',
      'Concentrated rings of dark fungal fruiting bodies inside fruit lesions.'
    ],
    symptomsTe: [
      'కొమ్మల చివర్ల నుండి ఎండిపోయి క్రిందికి కాలిపోయినట్లు నల్లబడటం.',
      'పండిన మిర్చి కాయలపై గుండ్రటి నల్లటి గుంటల వంటి మచ్చలు.'
    ],
    causesEn: 'Colletotrichum fungus spreading during humid warm rainy spells.',
    causesTe: 'తుంపర వర్షాలు మరియు గాలిలో తేమ ఎక్కువగా ఉన్నప్పుడు వ్యాపిస్తుంది.',
    preventionEn: [
      'Collect and burn infected twigs and mummified fruits.',
      'Avoid harvesting when fruits are wet with dew or rain.'
    ],
    preventionTe: [
      'ఎండిపోయిన కొమ్మలను, కుళ్ళిన కాయలను కోసి దూరంగా నాశనం చేయాలి.'
    ],
    severity: 'high',
    safeHarvestIntervalDays: 14,
    fertilizerNutrientAdviceEn: 'Foliar application of Calcium Nitrate (1 kg/acre) + Boron (250g/acre) strengthens fruit skin elasticity and prevents fruit cracking through which anthracnose enters.',
    fertilizerNutrientAdviceTe: 'కాల్షియం నైట్రేట్ (1 కేజీ) మరియు బోరాన్ (250 గ్రా.) కలిపి పిచికారీ చేస్తే మిర్చి కాయల తొక్క గట్టిపడి కాయ కుళ్ళు రాకుండా నిరోధిస్తుంది.',
    scientificTreatments: [
      {
        type: 'fungicide',
        titleEn: 'Broad-Spectrum Fungicide: Copper Oxychloride 50% WP or Azoxystrobin',
        titleTe: 'ప్రధాన నివారణ మందు: కాపర్ ఆక్సిక్లోరైడ్ 50% WP (బ్లైటాక్స్)',
        genericSaltEn: 'Copper Oxychloride 50% WP (Brand: Blitox) or Azoxystrobin 18.2% + Difenoconazole 11.4% SC',
        genericSaltTe: 'కాపర్ ఆక్సిక్లోరైడ్ 50% WP లేదా అజాక్సిస్ట్రోబిన్ + డైఫెనోకొనాజోల్',
        dosageEn: '500g Copper Oxychloride or 200 ml Azoxystrobin mix per acre in 200 L water.',
        dosageTe: 'ఎకరాకు 500 గ్రాముల కాపర్ ఆక్సిక్లోరైడ్, 200 లీటర్ల నీటిలో కలిపి పిచికారీ చేయాలి.',
        modeOfActionEn: 'Destroys fungal enzyme activity and eliminates spore germination on pods and branches.',
        modeOfActionTe: 'కాయలపై శిలీంధ్ర బీజాలు వృద్ధి చెందకుండా అడ్డుకుని కాయ కుళ్ళను నివారిస్తుంది.',
        applicationTimingEn: 'Spray during flower set and when green pods begin turning red.',
        applicationTimingTe: 'పూత మరియు కాయ రంగు మారే సమయంలో వర్షం వెలిసిన వెంటనే పిచికారీ చేయాలి.',
        urgency: 'immediate_curative'
      }
    ]
  },

  // =========================================================================
  // COTTON DISEASES & PESTS
  // =========================================================================
  {
    id: 'cotton_bollworm',
    cropId: 'cotton',
    cropNameEn: 'Cotton',
    cropNameTe: 'పత్తి',
    diseaseNameEn: 'Pink Bollworm & Bacterial Blight',
    diseaseNameTe: 'గులాబీ రంగు పురుగు & ఆకు మచ్చ తెగులు (Pink Bollworm & Blight)',
    image: '/images/cotton_boll_picking.jpg',
    symptomsEn: [
      'Rosetted un-opened flowers due to pink bollworm larvae weaving petals.',
      'Bored holes in young bolls with visible frass excreated outside.',
      'Angular water-soaked spots on leaves turning brown-black (Angular Leaf Spot).'
    ],
    symptomsTe: [
      'పువ్వులు విచ్చుకోకుండా గులాబీ రంగు పురుగు వల్ల ముడుచుకుపోవడం.',
      'కాయలపై రంధ్రాలు పడి పురుగు మలం బయటకు రావడం.',
      'ఆకులపై కోణీయ ఆకారపు నల్లటి నీటి మచ్చలు.'
    ],
    causesEn: 'Larval feeding inside developing bolls destroying lint quality and seed germinability.',
    causesTe: 'పురుగులు పత్తి కాయల లోపలకు చొరబడి పత్తి పీచు మరియు గింజలను నాశనం చేస్తాయి.',
    preventionEn: [
      'Set up Pheromone traps (8 traps/acre) to monitor adult pink bollworm moths.',
      'Release Trichogramma egg parasitoids during flower formation phase.'
    ],
    preventionTe: [
      'ఎకరాకు 8 లింగ ఆకర్షణ బుట్టలను (Pheromone Traps) అమర్చాలి.'
    ],
    severity: 'high',
    safeHarvestIntervalDays: 21,
    fertilizerNutrientAdviceEn: 'Avoid excessive nitrogen fertilization beyond 60-70 days, which leads to vegetative plant luxury and invites continuous moth egg-laying. Apply Magnesium Sulphate @ 10 kg/acre + Boron 1g/L to prevent square and boll shedding.',
    fertilizerNutrientAdviceTe: 'అదనపు యూరియా వేస్తే మొక్క అధికంగా ఏపుగా పెరిగి గులాబీ రంగు పురుగు గుడ్లు పెట్టడానికి అనుకూలంగా మారుతుంది. పూత మరియు పిందె రాలకుండా మెగ్నీషియం సల్ఫేట్, బోరాన్ పిచికారీ చేయాలి.',
    scientificTreatments: [
      {
        type: 'pesticide',
        titleEn: 'Target Larvicide: Chlorantraniliprole 18.5% SC or Emamectin Benzoate',
        titleTe: 'ప్రధాన పురుగు మందు: క్లోరాంట్రానిలిప్రోల్ 18.5% SC (కొరాజెన్) / ఎమామెక్టిన్',
        genericSaltEn: 'Chlorantraniliprole 18.5% SC (Brand: Coragen) or Emamectin Benzoate 5% SG (Brand: Proclaim)',
        genericSaltTe: 'క్లోరాంట్రానిలిప్రోల్ 18.5% SC లేదా ఎమామెక్టిన్ బెంజోయేట్ 5% SG',
        dosageEn: '60 ml Chlorantraniliprole or 100g Emamectin per acre in 200 L water.',
        dosageTe: 'ఎకరాకు 60 మి.లీ. క్లోరాంట్రానిలిప్రోల్ లేదా 100 గ్రాముల ఎమామెక్టిన్ కలపాలి.',
        modeOfActionEn: 'Activates ryanodine receptors causing immediate larval muscle paralysis and feeding cessation within hours.',
        modeOfActionTe: 'పురుగు కండరాలను స్తంభింపజేసి కొన్ని గంటల్లోనే మేత తినకుండా చంపివేస్తుంది.',
        applicationTimingEn: 'Spray when rosetted flowers appear or 8 moths caught per pheromone trap for 3 consecutive days.',
        applicationTimingTe: 'ముడుచుకున్న పువ్వులు కనిపించినప్పుడు లేదా లింగ ఆకర్షణ బుట్టల్లో పురుగులు పడినప్పుడు వెంటనే చల్లాలి.',
        urgency: 'immediate_curative'
      }
    ]
  },

  // =========================================================================
  // GROUNDNUT / PEANUT DISEASES
  // =========================================================================
  {
    id: 'groundnut_tikka',
    cropId: 'groundnut',
    cropNameEn: 'Groundnut / Peanut',
    cropNameTe: 'వేరుశనగ',
    diseaseNameEn: 'Tikka Leaf Spot (Cercospora arachidicola)',
    diseaseNameTe: 'తిక్కా ఆకుమచ్చ తెగులు (Tikka Leaf Spot)',
    image: '/images/peanut_tikka_leaf_spot.jpg',
    symptomsEn: [
      'Circular to irregular dark brown spots surrounded by prominent yellow halo rings on leaves.',
      'Severe defoliation leaving stems bare and reducing photosynthesis.',
      'Premature pod maturation with small, shriveled peanut kernels.'
    ],
    symptomsTe: [
      'ఆకులపై చుట్టూ పసుపు రంగు వలయంతో కూడిన గుండ్రటి ముదురు గోధుమ లేదా నల్లటి మచ్చలు.',
      'తీవ్రత పెరిగితే ఆకులన్నీ రాలిపోయి కాండం మాత్రమే మిగులుతుంది.',
      'కాయలు చిన్నవిగా మారి గింజలు సరిగ్గా ఊరవు.'
    ],
    causesEn: 'Air-borne fungal spores spreading during warm and humid rainy weather (25-30°C and >80% relative humidity).',
    causesTe: 'వాతావరణంలో అధిక తేమ, వెచ్చని ఉష్ణోగ్రతలు మరియు చిరుజల్లుల వల్ల గాలి ద్వారా వ్యాపిస్తుంది.',
    preventionEn: [
      'Treat seeds with Mancozeb @ 3g/kg seed or Trichoderma viride @ 4g/kg before sowing.',
      'Spray Mancozeb 75% WP @ 2g/L or Tebuconazole 25.9% EC @ 1ml/L at first appearance of spots.',
      'Practice crop rotation with maize or sorghum to break the fungal life cycle.'
    ],
    preventionTe: [
      'విత్తే ముందు మాంకోజెబ్ లేదా ట్రైకోడెర్మా విరిడెతో విత్తన శుద్ధి తప్పక చేయాలి.',
      'మచ్చలు కనిపించగానే మాంకోజెబ్ (2 గ్రా./లీ.) లేదా టెబుకొనాజోల్ (1 మి.లీ./లీ.) పిచికారీ చేయాలి.',
      'పంట మార్పిడి విధానాన్ని పాటించాలి.'
    ],
    severity: 'high',
    safeHarvestIntervalDays: 18,
    fertilizerNutrientAdviceEn: 'Apply Gypsum @ 200 kg/acre at flowering/pegging phase (40-45 days). Gypsum provides essential Calcium for pod filling and Sulphur to build strong natural disease resistance against Tikka fungi.',
    fertilizerNutrientAdviceTe: 'పూత మరియు ఊడలు దిగే దశలో (40-45 రోజులు) ఎకరాకు 200 కేజీల జిప్సం వేయాలి. జిప్సంలోని కాల్షియం కాయ గట్టిపడటానికి, సల్ఫర్ తెగుళ్ళను తట్టుకోవడానికి ఎంతో అవసరం.',
    scientificTreatments: [
      {
        type: 'fungicide',
        titleEn: 'Dual-Action Fungicide: Carbendazim 12% + Mancozeb 63% WP (SAAF)',
        titleTe: 'ద్విగుణ నివారణ మందు: కార్బండజిమ్ 12% + మాంకోజెబ్ 63% WP (సాఫ్)',
        genericSaltEn: 'Carbendazim 12% + Mancozeb 63% WP (Brand: SAAF / Sixer)',
        genericSaltTe: 'కార్బండజిమ్ 12% + మాంకోజెబ్ 63% WP',
        dosageEn: '400 grams per acre in 200 liters water.',
        dosageTe: 'ఎకరాకు 400 గ్రాములు, 200 లీటర్ల నీటిలో కలిపి పిచికారీ చేయాలి.',
        modeOfActionEn: 'Carbendazim provides systemic protection inside leaf tissue while Mancozeb forms an external contact barrier stopping spore reinfection.',
        modeOfActionTe: 'కార్బండజిమ్ ఆకు లోపలికి వెళ్లి తెగులును నయం చేస్తుంది; మాంకోజెబ్ ఆకుపై కవచంలా ఉండి కొత్త మచ్చలు రాకుండా ఆపుతుంది.',
        applicationTimingEn: 'Spray as soon as yellow halo rings appear on lower canopy leaves.',
        applicationTimingTe: 'కింది ఆకులపై పసుపు వలయాల మచ్చలు కనిపించిన వెంటనే పిచికారీ చేయాలి.',
        urgency: 'immediate_curative'
      },
      {
        type: 'fungicide',
        titleEn: 'Advanced Curative: Tebuconazole 18.3% + Azoxystrobin 11% SC',
        titleTe: 'ఆధునిక నివారణ మందు: టెబుకొనాజోల్ + అజాక్సిస్ట్రోబిన్ (కస్టోడియా)',
        genericSaltEn: 'Tebuconazole 18.3% + Azoxystrobin 11% SC (Brand: Custodia)',
        genericSaltTe: 'టెబుకొనాజోల్ 18.3% + అజాక్సిస్ట్రోబిన్ 11% SC',
        dosageEn: '300 ml per acre in 200 L water.',
        dosageTe: 'ఎకరాకు 300 మి.లీ., 200 లీటర్ల నీటిలో కలిపి చల్లాలి.',
        modeOfActionEn: 'Translaminar dual-action preventing spore germination and leaf premature drop.',
        modeOfActionTe: 'ఆకు రాలిపోకుండా ఆపి గింజ ఊరడానికి సహాయపడుతుంది.',
        applicationTimingEn: 'Ideal for mid-to-late stage severe outbreaks.',
        applicationTimingTe: 'తెగులు ఉధృతి ఎక్కువగా ఉన్నప్పుడు పిచికారీ చేయాలి.',
        urgency: 'immediate_curative'
      }
    ]
  },
  {
    id: 'groundnut_collar_rot',
    cropId: 'groundnut',
    cropNameEn: 'Groundnut / Peanut',
    cropNameTe: 'వేరుశనగ',
    diseaseNameEn: 'Collar Rot & Stem Rot (Sclerotium rolfsii)',
    diseaseNameTe: 'మొదలు కుళ్ళు & కాండం కుళ్ళు తెగులు (Collar / Stem Rot)',
    image: '/images/peanut_stem_rot.jpg',
    symptomsEn: [
      'Rapid wilting and yellowing of branches near soil level.',
      'Collar region near soil line turns brown, rots, and develops white fan-like fungal mycelium.',
      'Brown mustard seed-like sclerotial bodies visible around infected stems.'
    ],
    symptomsTe: [
      'భూమి మట్టం వద్ద కాండం మొదలు గోధుమ రంగులోకి మారి కుళ్ళిపోతుంది.',
      'మొక్కలు అకస్మాత్తుగా వాడిపోయి ఎండుతాయి; మొదలుపై తెల్లటి బూజు మరియు ఆవగింజల వంటి నమూనాలు కనిపిస్తాయి.',
      'తీవ్రమైన సందర్భాలలో మొక్కలు సులభంగా చేతికి ఊడివస్తాయి.'
    ],
    causesEn: 'Soil-borne fungus surviving in crop residue and thriving in wet soils followed by warm dry spells.',
    causesTe: 'భూమిలో ఉండే శిలీంధ్రం వల్ల నేలలోని తేమ, వేడి వాతావరణం కలిసినప్పుడు వేగంగా దాడి చేస్తుంది.',
    preventionEn: [
      'Deep summer ploughing to bury sclerotia and expose pathogens to solar heat.',
      'Apply Trichoderma harzianum enriched FYM (5 kg mixed in 500 kg manure/acre) at sowing.',
      'Drench the root zone with Carbendazim 12% + Mancozeb 63% WP (SAAF) @ 2g/L water.'
    ],
    preventionTe: [
      'వేసవి లోతు దుక్కులు చేసి తెగులు కారకాలను ఎండలో నశించేలా చేయాలి.',
      'ట్రైకోడెర్మా కలిపిన పశువుల ఎరువును నేలలో వేయాలి.',
      'సాఫ్ (SAAF) శిలీంధ్ర నాశిని ద్రావణాన్ని మొదళ్ళ చుట్టూ తడిసేలా పోయాలి.'
    ],
    severity: 'high',
    safeHarvestIntervalDays: 20,
    fertilizerNutrientAdviceEn: 'Avoid waterlogging around plant roots. Soil application of bio-fertilizers (Trichoderma harzianum @ 2-3 kg/acre with 100 kg compost) suppresses soil pathogen sclerotia naturally.',
    fertilizerNutrientAdviceTe: 'మొక్క మొదళ్ళ దగ్గర నీరు నిలవకుండా చూడాలి. పశువుల ఎరువుతో పాటు ట్రైకోడెర్మా బయో-ఫంగిసైడ్ వేస్తే నేలలోని తెగులు శిలీంధ్రాలు సహజంగా నశిస్తాయి.',
    scientificTreatments: [
      {
        type: 'fungicide',
        titleEn: 'Soil Drenching: Hexaconazole 5% SC or SAAF',
        titleTe: 'మొదళ్ళ తడుపుట: హెక్సాకొనాజోల్ 5% SC లేదా సాఫ్',
        genericSaltEn: 'Hexaconazole 5% SC (Brand: Contaf) or Carbendazim + Mancozeb',
        genericSaltTe: 'హెక్సాకొనాజోల్ 5% SC లేదా కార్బండజిమ్ + మాంకోజెబ్',
        dosageEn: '2 ml per liter of water. Drench soil around affected plant collars.',
        dosageTe: 'లీటరు నీటికి 2 మి.లీ. కలిపి మొక్కల మొదళ్ళు తడిచేలా భూమిపై పోయాలి.',
        modeOfActionEn: 'Penetrates root bark and kills fungal mycelial fan directly in root zone.',
        modeOfActionTe: 'మొక్క మొదలు మరియు వేర్ల లోపలికి వెళ్లి శిలీంధ్రాన్ని పూర్తిగా అంతం చేస్తుంది.',
        applicationTimingEn: 'Drench immediately at first sign of drooping collar branches.',
        applicationTimingTe: 'మొక్కలు వాడిపోవడం ప్రారంభమైన వెంటనే మొదళ్ళ వద్ద పోయాలి.',
        urgency: 'immediate_curative'
      }
    ]
  },
  {
    id: 'groundnut_bud_necrosis',
    cropId: 'groundnut',
    cropNameEn: 'Groundnut / Peanut',
    cropNameTe: 'వేరుశనగ',
    diseaseNameEn: 'Peanut Bud Necrosis Disease (PBND)',
    diseaseNameTe: 'మొవ్వ కుళ్ళు తెగులు (Bud Necrosis Disease)',
    image: '/images/peanut_bud_necrosis.jpg',
    symptomsEn: [
      'Chlorotic ring spots and mottling on young terminal leaves.',
      'Necrosis of terminal growing buds leading to proliferated axillary shoots (witches broom appearance).',
      'Stunting of plants with drastically reduced pod formation.'
    ],
    symptomsTe: [
      'లేత మొవ్వ ఆకులపై పసుపు రంగు వలయాలు, నలుపు మచ్చలు ఏర్పడి మొవ్వ ఎండిపోతుంది.',
      'ఎదుగుదల నిలిచిపోయి పక్కనుండి పిలకలు ఎక్కువగా వచ్చి మొక్క గిడసబారిపోతుంది.',
      'పూత, కాయలు ఏర్పడటం గణనీయంగా తగ్గిపోతుంది.'
    ],
    causesEn: 'Thrips vectors (Thrips palmi) transmitting Tospovirus during dry sunny weather.',
    causesTe: 'తామర పురుగులు (Thrips) రసం పీల్చి ఈ వైరస్ తెగులును ఇతర మొక్కలకు వేగంగా వ్యాపింపజేస్తాయి.',
    preventionEn: [
      'Maintain dense plant population (33 plants per square meter) to reduce thrips landing.',
      'Intercrop with pearl millet or sorghum (4:1 ratio) to act as natural barrier.',
      'Spray Imidacloprid 17.8% SL @ 0.3ml/L or Dimethoate 30% EC @ 2ml/L to control vector thrips.'
    ],
    preventionTe: [
      'పైరు సాంద్రత తగ్గకుండా తగినంత విత్తనాన్ని ఉపయోగించాలి.',
      'సజ్జ లేదా జొన్నను అంతరపంటగా సాగుచేసి తామర పురుగులను అడ్డుకోవాలి.',
      'ఇమిడాక్లోప్రిడ్ లేదా డైమిథోయేట్ మందులను పిచికారీ చేసి తామర పురుగులను నివారించాలి.'
    ],
    severity: 'medium',
    safeHarvestIntervalDays: 15,
    fertilizerNutrientAdviceEn: 'Foliar spray of 19-19-19 water-soluble fertilizer @ 1 kg/acre + Zinc Sulphate (2g/L) helps stunted plants quickly resume vegetative flushing and overcomes viral chlorosis.',
    fertilizerNutrientAdviceTe: '19-19-19 నీటిలో కరిగే ఎరువు (1 కేజీ) మరియు జింక్ సల్ఫేట్ (2 గ్రా./లీ.) ఆకులపై పిచికారీ చేస్తే గిడసబారిన మొక్కలు త్వరగా కోలుకుని పచ్చగా పెరుగుతాయి.',
    scientificTreatments: [
      {
        type: 'pesticide',
        titleEn: 'Vector Control: Imidacloprid 17.8% SL',
        titleTe: 'తామర పురుగు నివారణ: ఇమిడాక్లోప్రిడ్ 17.8% SL (కాన్ఫిడార్)',
        genericSaltEn: 'Imidacloprid 17.8% SL (Brand: Confidor)',
        genericSaltTe: 'ఇమిడాక్లోప్రిడ్ 17.8% SL',
        dosageEn: '60 ml per acre in 200 L water.',
        dosageTe: 'ఎకరాకు 60 మి.లీ., 200 లీటర్ల నీటిలో కలిపి పిచికారీ చేయాలి.',
        modeOfActionEn: 'Systemic neonicotinoid targeting thrips nervous system, eliminating sap-sucking viral transmitters.',
        modeOfActionTe: 'తామర పురుగులను నాశనం చేసి వైరస్ ఇతర మొక్కలకు వ్యాపించకుండా అరికడుతుంది.',
        applicationTimingEn: 'Spray during 20-45 days crop stage when thrips flight peaks.',
        applicationTimingTe: 'పంట 20-45 రోజుల దశలో తామర పురుగులు ఎక్కువగా ఉన్నప్పుడు చల్లాలి.',
        urgency: 'immediate_curative'
      }
    ]
  },

  // =========================================================================
  // MAIZE / CORN DISEASES & PESTS
  // =========================================================================
  {
    id: 'maize_fall_armyworm',
    cropId: 'maize',
    cropNameEn: 'Maize / Corn',
    cropNameTe: 'మొక్కజొన్న',
    diseaseNameEn: 'Fall Armyworm (Spodoptera frugiperda)',
    diseaseNameTe: 'కత్తెర పురుగు (Fall Armyworm)',
    image: '/images/maize_fall_armyworm.jpg',
    symptomsEn: [
      'Elongated pinholes and window pane patches on young leaf whorls.',
      'Ragged, torn leaves with heavy sawdust-like caterpillar frass inside central leaf funnel.',
      'Boring into tassel, developing ears, and cob kernels causing devastating yield loss.'
    ],
    symptomsTe: [
      'మొక్కజొన్న సుడులలోని లేత ఆకులపై చిన్న చిన్న రంధ్రాలు, కిటికీ వంటి పల్చటి మచ్చలు.',
      'సుడి లోపల చెక్క రంపపు పొట్టు వంటి పురుగు విసర్జితాలు, ఆకులు చిరిగిపోయినట్లు ఉండటం.',
      'కంకి మరియు గింజలను తొలిచి తీవ్ర నష్టాన్ని కలిగించడం.'
    ],
    causesEn: 'Nocturnal moth larvae with ferocious appetite multiplying across continuous maize plantings.',
    causesTe: 'రాత్రి వేళల్లో రెక్కల పురుగులు గుడ్లు పెట్టి లార్వాలు సుడి లోపల దాగి విపరీతంగా తింటాయి.',
    preventionEn: [
      'Apply dry sand or wood ash mixed with lime into whorls during early vegetative phase.',
      'Install pheromone traps @ 5 per acre for monitoring adult moths.',
      'Spray Emamectin Benzoate 5% SG @ 0.4g/L or Chlorantraniliprole 18.5% SC @ 0.4ml/L directing nozzle into the whorl.'
    ],
    preventionTe: [
      'మొదటి దశలో సుడిలో ఇసుక లేదా సున్నం కలిపిన బూడిదను వేయాలి.',
      'ఎకరాకు 5 లింగ ఆకర్షణ బుట్టలను ఏర్పాటు చేయాలి.',
      'ఎమామెక్టిన్ బెంజోయేట్ లేదా క్లోరాంట్రానిలిప్రోల్ మందులను స్ప్రే నాజిల్ నేరుగా సుడిలోకి వెళ్ళేలా పిచికారీ చేయాలి.'
    ],
    severity: 'high',
    safeHarvestIntervalDays: 14,
    fertilizerNutrientAdviceEn: 'Split Nitrogen fertilizer into 3 equal splits (sowing, knee-high 30 days, and tasseling 50 days). Apply Zinc Sulphate @ 10 kg/acre at sowing to strengthen maize stalk toughness.',
    fertilizerNutrientAdviceTe: 'నత్రజని ఎరువులను ఒకేసారి కాకుండా మూడు విడతలుగా (విత్తినప్పుడు, మోకాలి ఎత్తు దశ, పూత దశ) వేయాలి. జింక్ సల్ఫేట్ వేస్తే కాండం గట్టిపడి పురుగును తట్టుకుంటుంది.',
    scientificTreatments: [
      {
        type: 'pesticide',
        titleEn: 'Target Armyworm Insecticide: Emamectin Benzoate 5% SG',
        titleTe: 'కత్తెర పురుగు ప్రత్యేక మందు: ఎమామెక్టిన్ బెంజోయేట్ 5% SG (ప్రోక్లైమ్)',
        genericSaltEn: 'Emamectin Benzoate 5% SG (Brand: Proclaim)',
        genericSaltTe: 'ఎమామెక్టిన్ బెంజోయేట్ 5% SG',
        dosageEn: '80 grams per acre in 200 liters water directly into central whorls.',
        dosageTe: 'ఎకరాకు 80 గ్రాములు 200 లీటర్ల నీటిలో కలిపి సుడి లోపలికి వెళ్ళేలా చల్లాలి.',
        modeOfActionEn: 'Neuromuscular chloride channel activator causing irreversible muscle relaxation in Fall Armyworm larvae within 2 hours.',
        modeOfActionTe: 'పురుగు నాడీ వ్యవస్థపై పనిచేసి సుడిలో దాగి ఉన్న లార్వాలను కొన్ని గంటల్లో చంపివేస్తుంది.',
        applicationTimingEn: 'Spray early morning or late evening directing knapsack nozzle into central leaf funnels.',
        applicationTimingTe: 'ఉదయం లేదా సాయంత్రం వేళల్లో నాజిల్ నేరుగా సుడిలోకి ఉండేలా పిచికారీ చేయాలి.',
        urgency: 'immediate_curative'
      }
    ]
  },
  {
    id: 'maize_turcicum_blight',
    cropId: 'maize',
    cropNameEn: 'Maize / Corn',
    cropNameTe: 'మొక్కజొన్న',
    diseaseNameEn: 'Turcicum Leaf Blight (Exserohilum turcicum)',
    diseaseNameTe: 'తురుసికం ఆకు ఎండు తెగులు (Turcicum Leaf Blight)',
    image: '/images/maize_turcicum_blight.jpg',
    symptomsEn: [
      'Long, elliptical spindle-shaped grayish-green to tan lesions on lower leaves.',
      'Lesions expand up to 15 cm along veins, merging and giving plant a burnt scorched appearance.',
      'Premature drying of canopy leaves leading to poor cob filling and light grains.'
    ],
    symptomsTe: [
      'క్రింది ఆకులపై పొడవాటి పడవ లేదా కంటి ఆకారపు బూడిద-గోధుమ రంగు మచ్చలు.',
      'మచ్చలు క్రమేణా కలిసిపోయి ఆకులన్నీ కాలిపోయినట్లు ఎండిపోతాయి.',
      'ఆకులు ఎండిపోవడం వల్ల కండెలో గింజలు గట్టిపడక తేలికపాటి గింజలు ఏర్పడతాయి.'
    ],
    causesEn: 'Fungus sporulating heavily during cool humid weather with heavy dew and moderate temperatures (18-27°C).',
    causesTe: 'చల్లని మరియు అధిక తేమతో కూడిన మంచు వాతావరణంలో శిలీంధ్ర బీజాలు వేగంగా విస్తరిస్తాయి.',
    preventionEn: [
      'Choose resistant hybrid seeds (e.g. Pioneer P3396 or DKC 9108).',
      'Spray Mancozeb 75% WP @ 2.5g/L or Azoxystrobin 18.2% + Difenoconazole 11.4% SC @ 1ml/L at disease onset.',
      'Avoid high plant density and ensure balanced potassium fertilization.'
    ],
    preventionTe: [
      'తెగులును తట్టుకునే రకాలను ఎంచుకోవాలి.',
      'తెగులు కనిపించిన వెంటనే మాంకోజెబ్ లేదా అజాక్సిస్ట్రోబిన్ + డైఫెనోకొనాజోల్ పిచికారీ చేయాలి.',
      'పైరుకు సిఫార్సు చేసిన పొటాష్ ఎరువులను సకాలంలో అందించాలి.'
    ],
    severity: 'medium',
    safeHarvestIntervalDays: 21,
    fertilizerNutrientAdviceEn: 'Ensure adequate Potash (MOP @ 25 kg/acre) application. Potassium hardens leaf cell walls, making it difficult for Turcicum fungal hyphae to penetrate vascular tissues.',
    fertilizerNutrientAdviceTe: 'ఎకరాకు 25 కేజీల పొటాష్ వేయడం ముఖ్యం. పొటాష్ ఆకు కణాలను గట్టిపరిచి శిలీంధ్రం ఆకుల లోపలికి చొరబడకుండా అడ్డుకుంటుంది.',
    scientificTreatments: [
      {
        type: 'fungicide',
        titleEn: 'Curative Systemic Fungicide: Custodia or Mancozeb',
        titleTe: 'ప్రధాన నివారణ మందు: కస్టోడియా (అజాక్సిస్ట్రోబిన్ + టెబుకొనాజోల్)',
        genericSaltEn: 'Azoxystrobin 11% + Tebuconazole 18.3% SC (Brand: Custodia) or Mancozeb 75% WP',
        genericSaltTe: 'అజాక్సిస్ట్రోబిన్ 11% + టెబుకొనాజోల్ 18.3% SC',
        dosageEn: '300 ml per acre in 200 L water.',
        dosageTe: 'ఎకరాకు 300 మి.లీ., 200 లీటర్ల నీటిలో కలిపి పిచికారీ చేయాలి.',
        modeOfActionEn: 'Inhibits fungal mitochondrial respiration and halts elongation of spindle lesions.',
        modeOfActionTe: 'మచ్చలు ఆకు మొత్తం విస్తరించకుండా మరియు ఆకులు ఎండిపోకుండా ఆపుతుంది.',
        applicationTimingEn: 'Spray immediately upon noticing first spindle lesions on bottom leaves.',
        applicationTimingTe: 'క్రింది ఆకులపై మొదటి మచ్చలు కనిపించిన వెంటనే పిచికారీ చేయాలి.',
        urgency: 'immediate_curative'
      }
    ]
  },
  {
    id: 'maize_downy_mildew',
    cropId: 'maize',
    cropNameEn: 'Maize / Corn',
    cropNameTe: 'మొక్కజొన్న',
    diseaseNameEn: 'Downy Mildew & Stem Borer',
    diseaseNameTe: 'బూజు తెగులు & కాండం తొలిచే పురుగు (Downy Mildew & Borer)',
    image: '/images/maize_downy_mildew.jpg',
    symptomsEn: [
      'Chlorotic yellow-white parallel striping running the full length of leaves.',
      'Downy white fungal growth on leaf undersides in early morning humidity.',
      'Stem borer holes on stalks with dead heart in seedlings.'
    ],
    symptomsTe: [
      'ఆకులపై ఈనెల వెంబడి తెల్లటి లేదా లేత పసుపు రంగు చారలు.',
      'ఉదయం వేళల్లో ఆకుల అడుగు భాగంలో తెల్లటి బూజు వంటి పొర.',
      'కాండంలో రంధ్రాలు పడి మొక్క సుడి ఎండిపోవడం (డెడ్ హార్ట్).'
    ],
    causesEn: 'Soil-borne oospores and stem borer larvae invading the vascular system of young seedlings.',
    causesTe: 'విత్తనం మరియు నేల ద్వారా శిలీంధ్రం వ్యాపిస్తుంది; కాండం తొలిచే పురుగు లేత దశలో రంధ్రాలు చేస్తుంది.',
    preventionEn: [
      'Seed treatment with Metalaxyl-M 31.8% FS @ 2.5 ml/kg seed before sowing.',
      'Rogue out and destroy infected striped plants during first 30 days.',
      'Spray Carbofuran 3G granules @ 3 kg/acre in leaf whorls for stem borer.'
    ],
    preventionTe: [
      'మెటలాక్సిల్ మందుతో విత్తన శుద్ధి తప్పనిసరిగా చేయాలి.',
      'మొదటి 30 రోజుల్లో తెగులు సోకిన మొక్కలను పీకి నాశనం చేయాలి.',
      'కాండం తొలిచే పురుగు నివారణకు కార్బోఫ్యూరాన్ గుళికలను సుడిలో వేయాలి.'
    ],
    severity: 'medium',
    safeHarvestIntervalDays: 20,
    fertilizerNutrientAdviceEn: 'Do not allow standing water in maize seedling stage. Apply balanced NPK with Zinc Sulphate. Destroy infected yellow-striped seedlings immediately so downy spores do not spread across the field.',
    fertilizerNutrientAdviceTe: 'లేత దశలో మొక్కజొన్న మడుల్లో నీరు నిల్వ ఉండరాదు. జింక్ ఎరువును అందించాలి. పసుపు చారలు వచ్చిన మొక్కలను పీకి కాల్చివేయాలి.',
    scientificTreatments: [
      {
        type: 'fungicide',
        titleEn: 'Downy Mildew Specialist: Metalaxyl-M 4% + Mancozeb 64% WP',
        titleTe: 'బూజు తెగులు ప్రత్యేక మందు: మెటలాక్సిల్ + మాంకోజెబ్ (రిడోమిల్ గోల్డ్)',
        genericSaltEn: 'Metalaxyl-M 4% + Mancozeb 64% WP (Brand: Ridomil Gold)',
        genericSaltTe: 'మెటలాక్సిల్ + మాంకోజెబ్ (రిడోమిల్ గోల్డ్)',
        dosageEn: '400 grams per acre in 200 L water.',
        dosageTe: 'ఎకరాకు 400 గ్రాములు 200 లీటర్ల నీటిలో కలిపి పిచికారీ చేయాలి.',
        modeOfActionEn: 'Inhibits RNA polymerase in oomycete fungi, stopping downy spore propagation.',
        modeOfActionTe: 'బూజు తెగులు కారకాలను నిర్మూలించి తెల్లటి చారలు ఇతర ఆకులకు రాకుండా ఆపుతుంది.',
        applicationTimingEn: 'Spray in early vegetative stage when leaf striping is first observed.',
        applicationTimingTe: 'ఆకులపై చారలు కనిపించిన వెంటనే ఉదయం వేళల్లో పిచికారీ చేయాలి.',
        urgency: 'immediate_curative'
      }
    ]
  }
];
