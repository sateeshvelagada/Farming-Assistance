import { CropFarmingGuide } from '../types';

export const mockFarmingGuides: Record<string, CropFarmingGuide> = {
  // -------------------------------------------------------------
  // 1. RICE / PADDY (వరి) - MTU 1001 & Varieties
  // -------------------------------------------------------------
  'rice_1001': {
    cropId: 'rice',
    varietyId: 'rice_1001',
    cropNameEn: 'Rice / Paddy',
    cropNameTe: 'వరి',
    varietyName: 'MTU 1001 (Vijetha)',
    totalDurationDays: 135,
    idealSoilEn: 'Clay loam to heavy clay soils with good water retention capacity (pH 6.0 - 7.5)',
    idealSoilTe: 'నీటిని పట్టి ఉంచే నల్లరేగడి లేదా బంకమన్ను నేలలు (pH 6.0 - 7.5)',
    waterRequirementEn: '1100 - 1250 mm total irrigation depth',
    waterRequirementTe: '1100 - 1250 మి.మీ నీటి సరఫరా',
    expectedYieldPerAcreEn: '28 - 34 Quintals / Acre (32-38 Bags)',
    expectedYieldPerAcreTe: 'ఎకరాకు 28 - 34 క్వింటాళ్ళు (32-38 బస్తాలు)',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Land Preparation & Puddling',
        titleTe: '01 నేల సిద్ధం చేయడం & తోముడు (Land Prep)',
        durationEn: 'Days 1 - 10',
        durationTe: '1 - 10 రోజులు',
        image: '/images/village_land_prep.jpg',
        descriptionEn: 'Deep summer plowing followed by flooding and puddling with tractor cage wheels to create a smooth, weed-free mud bed.',
        descriptionTe: 'వేసవిలో లోతు దుక్కులు దున్ని, నీటిని నిలిపి ట్రాక్టర్ తోముడు (పడ్లింగ్) ద్వారా నేలను మెత్తగా తయారు చేయాలి.',
        correctMethodEn: 'Plough the field 2-3 times at 20 cm depth to break hardpan. Flood the plot with 5-7 cm water and puddle with cage wheels 2 days before planting. Level with a wooden leveling plank so water depth remains uniform across the field.',
        correctMethodTe: 'మొదట 20 సెం.మీ లోతు దుక్కి దున్ని, 5-7 సెం.మీ నీరు నిలబెట్టి కేజ్ వీల్స్‌తో రెండుసార్లు తోముడు (పడ్లింగ్) చేయాలి. పొలం అంతటా నీరు సమానంగా ఉండేలా లెవలింగ్ పలకతో చదును చేయాలి.',
        mistakesToAvoidEn: 'Do not transplant in unlevelled land; uneven spots cause standing water that rots young seedlings or dry patches where weeds multiply.',
        mistakesToAvoidTe: 'ఎగుడుదిగుడుగా ఉన్న పొలంలో నాట్లు వేయకూడదు. పల్లపు ప్రాంతాల్లో నారు కుళ్లిపోతుంది, మెరక ప్రాంతాల్లో కలుపు విపరీతంగా పెరుగుతుంది.',
        keyPracticesEn: [
          'Apply 5-8 tons of well-decomposed Farm Yard Manure (FYM) per acre 15 days before puddling.',
          'Incorporate green manure crops like Dhaincha or Sunnhemp into the soil.'
        ],
        keyPracticesTe: [
          'ఎకరాకు 5-8 టన్నుల మగ్గిన పశువుల ఎరువును తోముడుకు 15 రోజుల ముందే నేలలో కలపాలి.',
          'జీలుగు లేదా జనుము పచ్చిరొట్ట పైరును దుక్కిలోనే తొక్కించి కుళ్ళనివ్వాలి.'
        ]
      },
      {
        stepNumber: 2,
        titleEn: 'Seed Selection & Quality Grading',
        titleTe: '02 విత్తన ఎంపిక & నాణ్యత పరీక్ష (Seed Selection)',
        durationEn: 'Days 10 - 12',
        durationTe: '10 - 12 రోజులు',
        image: '/images/village_seeds_sprout.jpg',
        descriptionEn: 'Select certified high-purity MTU 1001 seeds (20-25 kg seeds required for 1 acre nursery) and test density in salt brine.',
        descriptionTe: 'ధృవీకరించబడిన మేలైన MTU 1001 విత్తనాలను ఎంచుకోవాలి (ఎకరాకు 20-25 కేజీల విత్తనాలు అవసరం).',
        correctMethodEn: 'Perform the salt water density test: dissolve 200g common salt in 1 liter clean water (or until a fresh raw egg floats). Pour seeds into the water, stir well, and immediately scoop out all floating empty or light chaffy seeds. Collect only the heavy seeds that sink to the bottom and wash them thoroughly 3 times in fresh water.',
        correctMethodTe: 'ఉప్పు నీటి ద్రావణ పరీక్ష చేయండి: ఒక లీటరు నీటిలో 200 గ్రాముల ఉప్పు కలపండి (కోడిగుడ్డు తేలేంత వరకు). విత్తనాలను పోసి కలపండి. పైకి తేలిన పొల్లు గింజలను తొలగించి, అడుగున మునిగిన గట్టి విత్తనాలను తీసి 3 సార్లు మంచినీటితో కడగాలి.',
        mistakesToAvoidEn: 'Never sow un-graded seeds directly; chaffy grains reduce seedling emergence by 25%. Never leave seeds in salt water for more than 15 minutes.',
        mistakesToAvoidTe: 'పొల్లు గింజలతో కలిపి నాటకూడదు. ఉప్పు నీటిలో విత్తనాలను 15 నిమిషాల కంటే ఎక్కువసేపు ఉంచరాదు.',
        keyPracticesEn: [
          'Select only government-certified or reputed breeder foundation seed bags.',
          'Ensure seed germination percentage is tested and exceeds 85%.'
        ],
        keyPracticesTe: [
          'ధృవీకరించబడిన బ్రీడర్ లేదా ఫౌండేషన్ సీడ్ బ్యాగులను మాత్రమే వాడాలి.',
          'మొలక శాతం 85% కంటే ఎక్కువ ఉండేలా చూసుకోవాలి.'
        ]
      },
      {
        stepNumber: 3,
        titleEn: 'Seed Treatment & Sprouting',
        titleTe: '03 విత్తన శుద్ధి & మొలక కట్టడం (Sprouting)',
        durationEn: 'Days 12 - 14',
        durationTe: '12 - 14 రోజులు',
        image: '/images/village_seeds_sprout.jpg',
        descriptionEn: 'Treat soaked germinating seeds with systemic fungicide to safeguard against seed-borne blast and seedling blight.',
        descriptionTe: 'మొలక కట్టే విత్తనాలకు తెగుళ్లు రాకుండా సిఫార్సు చేసిన శిలీంద్ర నాశినులతో విత్తన శుద్ధి చేయాలి.',
        correctMethodEn: 'Mix 2g Carbendazim 50% WP or 2g Tricyclazole per 1 kg of seed in water. Soak seeds for 24 hours. Drain excess water and bundle the moist seeds in clean jute bags in a warm shade. Keep moist for 24-36 hours until white sprouts (2 mm) emerge.',
        correctMethodTe: 'కిలో విత్తనానికి 2 గ్రాముల కార్బెండజిమ్ లేదా ట్రైసైక్లజోల్ మందును నీటిలో కలిపి 24 గంటలు నానబెట్టాలి. నీటిని తీసేసి గోనె సంచులలో గాలి తగిలేలా ఉంచితే 24-36 గంటల్లో 2 మి.మీ చిన్న తెల్లని మొలకలు వస్తాయి.',
        mistakesToAvoidEn: 'Do not allow sprouts to grow longer than 3-4 mm, as longer sprouts easily snap during nursery broadcasting. Do not expose moist bags to hot direct sun.',
        mistakesToAvoidTe: 'మొలకలు 4 మి.మీ కంటే ఎక్కువ పెరగనివ్వకూడదు, లేకపోతే చల్లేటప్పుడు విరిగిపోతాయి. నానబెట్టిన విత్తనాల సంచులను ఎండలో పెట్టరాదు.',
        keyPracticesEn: [
          'Use clean gunny bags that are free from residual pesticide or fertilizer traces.',
          'Sprinkle lukewarm water on bags twice daily to maintain proper sprouting humidity.'
        ],
        keyPracticesTe: [
          'ఎరువులు లేదా క్రిమిసంహారకాలు లేని శుభ్రమైన గోనె సంచులను మాత్రమే వాడాలి.',
          'తేమ ఆరిపోకుండా రోజుకు రెండుసార్లు సంచులపై తేలికగా నీటిని చిలకరించాలి.'
        ]
      },
      {
        stepNumber: 4,
        titleEn: 'Sowing & Transplanting (Seed Putting)',
        titleTe: '04 నారు నాట్లు వేయడం (Transplanting)',
        durationEn: 'Days 15 - 35',
        durationTe: '15 - 35 రోజులు',
        image: '/images/village_transplanting.jpg',
        descriptionEn: 'Raise healthy seedlings in nursery for 25-30 days and transplant 2-3 seedlings per hill in straight line planting.',
        descriptionTe: 'నారుమడిలో 25-30 రోజులు పెంచిన నారును సాలు పద్ధతిలో కుదురుకి 2-3 మొక్కల చొప్పున సరైన దూరంలో నాటాలి.',
        correctMethodEn: 'Maintain precise spacing: 20 cm between rows and 15 cm between hills (approx. 33 hills per square meter). Crucial technique: Plant seedlings at shallow depth (2 to 3 cm) in soft mud. Grip seedlings gently near the collar and insert vertically without bending roots upwards.',
        correctMethodTe: 'సాలుకి సాలుకి 20 సెం.మీ, కుదురుకి కుదురుకి 15 సెం.మీ దూరం పాటించండి (చదరపు మీటరుకు 33 కుదుళ్ళు). ముఖ్యమైన పద్ధతి: నారును బురదలో కేవలం 2-3 సెం.మీ లోతులో మాత్రమే తేలికగా నాటాలి. వేర్లు పైకి వంగిపోకుండా నిటారుగా ఉండేలా చూడాలి.',
        mistakesToAvoidEn: 'Never plant seedlings too deep (>4 cm); deep planting suffocates roots, delays tillering by 12 days, and causes poor establishment. Never plant more than 4 seedlings per hill.',
        mistakesToAvoidTe: 'నారును ఎక్కువ లోతుగా (4 సెం.మీ కంటే ఎక్కువ) నాటకూడదు. లోతుగా నాటితే వేర్లకు గాలి అందక పిలకలు తొడగడం ఆలస్యమవుతుంది.',
        keyPracticesEn: [
          'Transplant 25-day-old sturdy seedlings with 4-5 green leaves.',
          'Maintain 2-3 cm shallow water level in field on transplanting day to keep seedlings upright.'
        ],
        keyPracticesTe: [
          '4-5 ఆకులు ఉన్న 25 రోజుల బలమైన నారును మాత్రమే నాటడానికి ఎంచుకోవాలి.',
          'నాట్లు వేసే సమయంలో పొలంలో 2-3 సెం.మీ మాత్రమే నీరు ఉంచాలి.'
        ]
      },
      {
        stepNumber: 5,
        titleEn: 'Irrigation & Water Management',
        titleTe: '05 నీటి యాజమాన్యం (Irrigation)',
        durationEn: 'Days 35 - 110',
        durationTe: '35 - 110 రోజులు',
        image: '/images/village_irrigation.jpg',
        descriptionEn: 'Maintain 2-3 cm shallow water level during initial establishment and 5 cm during tillering & flowering.',
        descriptionTe: 'మొదటి 10 రోజులు 2 సెం.మీ, ఆ తర్వాత పిలకలు తొడిగే దశలో మరియు ఈనే దశలో 5 సెం.మీ నీటిని నిలపాలి.',
        correctMethodEn: 'Practice Alternate Wetting and Drying (AWD) during active tillering: allow field water to drop until hairline cracks appear on soil surface, then re-irrigate to 5 cm. Keep steady 5 cm water from panicle initiation to flowering. Drain water completely 10-12 days before final harvest.',
        correctMethodTe: 'పిలకలు తొడిగే దశలో నీటిని మార్చి మార్చి ఆరబెట్టి పారించే పద్ధతి (AWD) పాటించాలి. నేల పైపొరపై సన్నటి బీటలు వచ్చేవరకు ఆరనిచ్చి, తిరిగి 5 సెం.మీ నీరు పెట్టాలి. కోతకు 10-12 రోజుల ముందు పొలంలో నీటిని పూర్తిగా తీసివేయాలి.',
        mistakesToAvoidEn: 'Avoid deep flooding (>8 cm) during early tillering because it drowns tiller buds. Never allow the soil to dry out during flowering and milk-grain stages.',
        mistakesToAvoidTe: 'మొదటి దశలో 8 సెం.మీ కంటే ఎక్కువ నీరు నింపకూడదు. అలాగే పూత మరియు పాలు పోసుకునే దశలో పొలాన్ని ఎండనివ్వకూడదు.',
        keyPracticesEn: [
          'Install a simple perforated PVC field water tube to observe below-surface water level.',
          'Ensure drainage channels around bunds are cleared for heavy monsoon runoff.'
        ],
        keyPracticesTe: [
          'భూమిలో నీటి మట్టాన్ని గమనించడానికి పీవీసీ పైపును పొలంలో అమర్చుకోవచ్చు.',
          'అధిక వర్షాలు పడినప్పుడు నీరు పోవడానికి గట్ల వెంట మురుగు కాలువలను శుభ్రంగా ఉంచాలి.'
        ]
      },
      {
        stepNumber: 6,
        titleEn: 'Fertilizer & Nutrient Schedule',
        titleTe: '06 ఎరువుల యాజమాన్యం (Fertilizers)',
        durationEn: 'Days 30 - 85',
        durationTe: '30 - 85 రోజులు',
        image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Balanced application of NPK (48 kg Nitrogen, 24 kg Phosphorus, 24 kg Potash per acre).',
        descriptionTe: 'ఎకరాకు సిఫార్సు చేసిన NPK సమతుల్య ఎరువులను 3 విడతలలో సరిగ్గా అందించాలి.',
        correctMethodEn: 'Apply all Phosphorus (SSP) and 50% Potash as basal at puddling. Split Urea (Nitrogen) into 3 equal parts: 1st at 20-25 days after transplanting, 2nd at panicle initiation (40-45 days), and 3rd at booting stage (60 days). Broadcast in the evening on drained moist soil.',
        correctMethodTe: 'భాస్వరం మొత్తం మరియు పొటాష్‌లో 50% దుక్కిలోనే వేయాలి. యూరియాను 3 సమాన విడతలుగా వేయాలి: నాటిన 20-25 రోజులకు మొదటి విడత, చిరుపొట్ట దశలో రెండవ విడత, ఈనె దశలో మూడవ విడత సాయంత్రం వేళల్లో చల్లాలి.',
        mistakesToAvoidEn: 'Never broadcast Urea directly into high standing water or before rain, as 50% will wash away. Avoid excessive Nitrogen which invites severe leaf folder and blast attacks.',
        mistakesToAvoidTe: 'ఎక్కువ నీరు నిలిచి ఉన్నప్పుడు లేదా వర్షం వచ్చే సూచన ఉన్నప్పుడు యూరియా చల్లకూడదు. అధిక యూరియా వాడితే తెగుళ్ళు, పురుగులు ఎక్కువవుతాయి.',
        keyPracticesEn: [
          'Apply Zinc Sulphate @ 10-15 kg/acre if soil test shows deficiency (do not mix with phosphate).',
          'Use neem-coated urea to slow release nutrients and maximize root uptake.'
        ],
        keyPracticesTe: [
          'జింక్ లోపం ఉంటే ఎకరాకు 10-15 కిలోల జింక్ సల్ఫేట్ వేయాలి (డిఎపి/ఫాస్ఫేట్‌తో కలపరాదు).',
          'వేప పూత పూసిన యూరియాను వాడటం ద్వారా పోషకాలు ఎక్కువ కాలం మొక్కకు అందుతాయి.'
        ]
      },
      {
        stepNumber: 7,
        titleEn: 'Weed Management & Control',
        titleTe: '07 కలుపు నివారణ (Weed Control)',
        durationEn: 'Days 20 - 45',
        durationTe: '20 - 45 రోజులు',
        image: '/images/village_crop_weeding.jpg',
        descriptionEn: 'Control aquatic and broadleaf weeds using pre-emergence herbicide followed by cono-weeder.',
        descriptionTe: 'నాటిన 3-5 రోజుల్లో ముందస్తు కలుపు నివారిణిని చల్లి, 20-25 రోజులకు కోనోవీడర్ ఉపయోగించాలి.',
        correctMethodEn: 'Apply Pretilachlor 50% EC @ 600 ml/acre mixed with 20 kg dry sand within 3-5 days after transplanting in thin standing water. Run a Japanese cono-weeder between straight rows at 20-25 days; this buries weeds into mud and aerates roots.',
        correctMethodTe: 'నాటిన 3-5 రోజుల్లో ప్రేటిలాక్లోర్ 600 మి.లీ మందును 20 కేజీల పొడి ఇసుకలో కలిపి పలుచని నీరు ఉన్నప్పుడు చల్లాలి. 20-25 రోజులకు సాలుల్లో కోనోవీడర్ తిప్పడం ద్వారా కలుపు తొలగి భూమికి గాలి అందుతుంది.',
        mistakesToAvoidEn: 'Applying herbicide onto completely dry soil causes crop burning and fails to kill weed seeds. Never let weeds reach flowering stage.',
        mistakesToAvoidTe: 'పొలంలో నీరు లేకుండా ఎండిపోయినప్పుడు కలుపు మందు చల్లరాదు. కలుపు మొక్కలు పూత దశకు చేరేవరకు ఉంచకూడదు.',
        keyPracticesEn: [
          'Ensure standing water of 2-3 cm is retained for 48 hours after herbicide sand broadcast.',
          'Conduct one hand weeding at 35-40 days to pluck rogue weeds along bunds.'
        ],
        keyPracticesTe: [
          'కలుపు మందు చల్లిన తర్వాత కనీసం 48 గంటలు పొలంలో 2-3 సెం.మీ నీరు ఉండేలా చూడాలి.',
          '35-40 రోజులకు గట్ల వెంట చేతితో ఒకసారి కలుపు తీయించాలి.'
        ]
      },
      {
        stepNumber: 8,
        titleEn: 'Crop Growth & Tiller Monitoring',
        titleTe: '08 పంట ఎదుగుదల & పిలకలు (Crop Growth)',
        durationEn: 'Days 45 - 75',
        durationTe: '45 - 75 రోజులు',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Monitor tiller count, leaf canopy color (LCC chart 4 level) and zinc deficiency signs.',
        descriptionTe: 'పిలకల సంఖ్య, ఆకుల రంగు మరియు సూక్ష్మ పోషకాల లోపాలను క్రమం తప్పకుండా పరిశీలించాలి.',
        correctMethodEn: 'Inspect 10 random hills across the field every week. Ensure each hill produces 18-25 strong tillers. Compare leaf greenness using the standard Leaf Color Chart (LCC); if color falls to level 3, immediately schedule top-dressing.',
        correctMethodTe: 'ప్రతి వారం పొలంలో అక్కడక్కడా 10 కుదుళ్లను పరిశీలించండి. ప్రతి కుదురుకు 18-25 ఆరోగ్యకరమైన పిలకలు ఉండేలా చూడండి. ఆకుల పచ్చదనం తగ్గితే తక్షణమే పోషకాలు అందించండి.',
        mistakesToAvoidEn: 'Do not ignore rusty bronze patches appearing on lower leaves; this is zinc deficiency, not a fungal disease. Spray Zinc Sulphate 0.5% + Lime 0.25%.',
        mistakesToAvoidTe: 'కింది ఆకులపై తుప్పు మచ్చలు కనిపిస్తే అది జింక్ లోపమని గుర్తించండి. వెంటనే లీటరు నీటికి 2 గ్రాముల జింక్ సల్ఫేట్ పిచికారీ చేయాలి.',
        keyPracticesEn: [
          'Ensure strong root anchorage by maintaining intermittent soil aeration.',
          'Prune weak or late non-productive tillers by adjusting irrigation levels.'
        ],
        keyPracticesTe: [
          'వేర్లకు గాలి అంది బలంగా ఉండటానికి అడపాదడపా నీటిని ఆరబెట్టాలి.',
          'బలం లేని పనికిరాని పిలకలు పెరగకుండా నీటి యాజమాన్యం పాటించాలి.'
        ]
      },
      {
        stepNumber: 9,
        titleEn: 'Disease Identification & Control',
        titleTe: '09 తెగుళ్ళ యాజమాన్యం (Disease Control)',
        durationEn: 'Days 60 - 95',
        durationTe: '60 - 95 రోజులు',
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Scout regularly for blast spots, sheath blight and bacterial leaf blight.',
        descriptionTe: 'అగ్గి తెగులు, మడత తెగులు, కాండం కుళ్ళు లక్షణాలను గమనించి తగిన శిలీంద్ర నాశిని వాడాలి.',
        correctMethodEn: 'Scout field borders and cloudy spots for spindle-shaped blast lesions (brown border, ash center). At first sign, spray Tricyclazole 75% WP @ 120g/acre or Isoprothiolane 40% EC @ 300ml/acre in 200 liters of water with a fine nozzle.',
        correctMethodTe: 'ఆకులపై కంటి ఆకారంలో బూడిద రంగు మచ్చలు (అగ్గి తెగులు) కనిపిస్తే ఎకరాకు 120 గ్రాముల ట్రైసైక్లజోల్ లేదా 300 మి.లీ ఐసోప్రోథియోలేన్ మందును 200 లీటర్ల నీటిలో కలిపి పిచికారీ చేయాలి.',
        mistakesToAvoidEn: 'Do not spray chemicals during midday sun or strong wind. Avoid combining unauthorized chemicals that cause leaf scorch.',
        mistakesToAvoidTe: 'మధ్యాహ్నం ఎండలో లేదా గాలి బలంగా వీచేటప్పుడు మందులు పిచికారీ చేయకూడదు.',
        keyPracticesEn: [
          'Check the in-app Disease & Remedies section to see which seller has fresh stocks nearby.',
          'Always add a sticking agent (spreader) during monsoon sprays to prevent wash-off.'
        ],
        keyPracticesTe: [
          'దగ్గరలోని షాపులలో అందుబాటులో ఉన్న ఎరువులు/మందుల వివరాలను యాప్‌లో చూసి కొనుగోలు చేయండి.',
          'వర్షాకాలంలో మందు కొట్టేటప్పుడు తప్పనిసరిగా జిగురు (స్ప్రెడర్) కలపాలి.'
        ]
      },
      {
        stepNumber: 10,
        titleEn: 'Pest Management & Safe Spraying',
        titleTe: '10 పురుగుల నివారణ & పిచికారీ (Pest Control)',
        durationEn: 'Days 70 - 105',
        durationTe: '70 - 105 రోజులు',
        image: '/images/village_knapsack_spray.jpg',
        descriptionEn: 'Protect crop against Yellow Stem Borer (dead hearts) and Brown Plant Hopper (BPH).',
        descriptionTe: 'కాండం తొలిచే పురుగు మరియు సుడి దోమ (BPH) దాడి నుండి పైరును రక్షించుకోవాలి.',
        correctMethodEn: 'Install 8 pheromone traps per acre to monitor yellow stem borer moths. For leaf folder or stem borer, spray Chlorantraniliprole 18.5% SC @ 60ml/acre. For Brown Plant Hopper, drain water from field and direct spray to the base of tillers with Pymetrozine 50% WDG @ 120g/acre.',
        correctMethodTe: 'కాండం తొలిచే పురుగు కోసం ఎకరాకు 8 లింగ ఆకర్షణ బుట్టలు పెట్టండి. సుడి దోమ ఆశిస్తే పొలంలో నీటిని తీసేసి, కుదుళ్ళ మొదళ్ళపై పడేలా పైమెట్రోజిన్ 120 గ్రా చల్లాలి.',
        mistakesToAvoidEn: 'Never use synthetic pyrethroids; they kill friendly spiders and cause severe resurgence of brown plant hoppers. Always wear face mask and gloves.',
        mistakesToAvoidTe: 'సింథటిక్ పైరెథ్రాయిడ్స్ వాడకూడదు, ఇవి మేలు చేసే సాలీళ్లను చంపి సుడిదోమ తీవ్రతను పెంచుతాయి.',
        keyPracticesEn: [
          'Walk alleys (row spacing paths of 30 cm every 2 meters) to allow sunlight and deter BPH colonies.',
          'Spray with the wind direction, never against it.'
        ],
        keyPracticesTe: [
          'పొలంలో ప్రతి 2 మీటర్లకు 30 సెం.మీ బాటలు తీయడం వలన గాలి, వెలుతురు ప్రసరించి సుడి దోమ రాదు.',
          'గాలి వీచే దిశలోనే పిచికారీ చేయాలి, ఎదురుగాలిలో కొట్టరాదు.'
        ]
      },
      {
        stepNumber: 11,
        titleEn: 'Harvesting at Peak Maturity',
        titleTe: '11 పంట కోత & నూర్పిడి (Harvesting)',
        durationEn: 'Days 125 - 135',
        durationTe: '125 - 135 రోజులు',
        image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Harvest when 80-85% panicle grains turn golden yellow and grain moisture drops to 20%.',
        descriptionTe: '80-85% వెన్నులు బంగారు పసుపు రంగులోకి మారి, గింజల్లో తేమ 20% ఉన్నప్పుడు కోత కోయాలి.',
        correctMethodEn: 'Initiate harvest when the top grains are straw-colored and lower grains have hardened. Use clean combine harvesters with well-adjusted cylinder clearance to prevent grain cracking. For manual sickle harvest, cut 10 cm above ground and bundle immediately.',
        correctMethodTe: 'వెన్నుల్లో 80% గింజలు బంగారు పసుపు రంగులోకి మారినప్పుడు కోత కోయాలి. కంబైన్ హార్వెస్టర్ ద్వారా లేదా కొడవళ్ళతో నేల నుండి 10 సెం.మీ ఎత్తులో కోసి వెంటనే కట్టలు కట్టాలి.',
        mistakesToAvoidEn: 'Do not delay harvest until panicles are completely dried out; late harvesting causes shattering losses of 10-15% and increases broken rice grains during milling.',
        mistakesToAvoidTe: 'మరీ ఎక్కువగా ఎండే వరకు కోతను ఆలస్యం చేయరాదు. ఆలస్యమైతే గింజ రాలిపోవడం మరియు మర ఆడించినప్పుడు నూకలు ఎక్కువ కావడం జరుగుతుంది.',
        keyPracticesEn: [
          'Drain field water completely 10-12 days before the scheduled harvest date.',
          'Harvest during sunny morning hours once dew on leaves has evaporated.'
        ],
        keyPracticesTe: [
          'కోతకు 10-12 రోజుల ముందే పొలంలో నీటిని పూర్తిగా తీసి నేలను ఆరబెట్టాలి.',
          'మంచు ఆరిపోయిన తర్వాత మాత్రమే కోత పనులు మొదలుపెట్టాలి.'
        ]
      },
      {
        stepNumber: 12,
        titleEn: 'Post-Harvest Drying, Bagging & Market Sale',
        titleTe: '12 ఆరబెట్టడం, బస్తాలు కట్టడం & అమ్మకం (Post-Harvest)',
        durationEn: 'Days 135 - 140',
        durationTe: '135 - 140 రోజులు',
        image: '/images/village_harvest_dry.jpg',
        descriptionEn: 'Sun dry paddy grains on clean tarpaulin till moisture reaches 12-13% before bagging for buyer sale.',
        descriptionTe: 'ధాన్యాన్ని తార్పాలిన్లపై పలుచగా ఆరబెట్టి తేమ 12-13%కి వచ్చాక శుభ్రమైన సంచులలో నింపి ఉత్తమ ధరకు అమ్మాలి.',
        correctMethodEn: 'Spread grain evenly on clean tarpaulins in 5 cm thin layers. Rake grain every 2 hours between 8 AM and 4 PM for uniform sun drying. Test moisture: a grain should crack crisply between teeth without flattening. Pack into clean, dry gunny bags (75 kg standard). Check live buyer demand on this platform to initiate sales directly with top-paying buyers.',
        correctMethodTe: 'ధాన్యాన్ని శుభ్రమైన తార్పాలిన్లపై 5 సెం.మీ మందంలో పలుచగా పరచి, ప్రతి 2 గంటలకు ఒకసారి కదిలిస్తూ ఎండబెట్టాలి. పంటి కింద పెట్టి కొరికితే గట్టిగా శబ్దం వచ్చేలా 12-13% తేమ ఉండేలా చూసి 75 కేజీల బస్తాలలో నింపండి. యాప్‌లోని కొనుగోలుదారుల ధరలను పోల్చి అత్యధిక ధరకు అమ్మండి.',
        mistakesToAvoidEn: 'Never dump grain on bare dusty soil, which introduces gravel and lowers your market rate by ₹150-200/quintal. Never pack hot sun-baked grain immediately into airtight bags.',
        mistakesToAvoidTe: 'మట్టి నేలపై ధాన్యం ఆరబోయకూడదు, దుమ్ము రాళ్ళు కలిస్తే క్వింటాలుకు ₹200 వరకు రేటు తగ్గుతుంది. వేడిగా ఉన్న ధాన్యాన్ని వెంటనే సంచుల్లో నింపరాదు.',
        keyPracticesEn: [
          'Use the app marketplace to directly call verified buyers who offer premium rates.',
          'Store bags elevated on wooden pallets away from damp concrete walls.'
        ],
        keyPracticesTe: [
          'మంచి ధర ఇచ్చే కొనుగోలుదారులను యాప్ ద్వారా సంప్రదించి నేరుగా విక్రయించండి.',
          'బస్తాలను నేలపై కాకుండా చెక్క పలకలపై గాలి తగిలేలా నిల్వ చేయాలి.'
        ]
      }
    ]
  },

  // -------------------------------------------------------------
  // 2. RED CHILLI (మిర్చి) - Teja S17 & Varieties
  // -------------------------------------------------------------
  'chilli_teja': {
    cropId: 'chilli',
    varietyId: 'chilli_teja',
    cropNameEn: 'Red Chilli',
    cropNameTe: 'మిర్చి',
    varietyName: 'Teja S17 (Export Quality)',
    totalDurationDays: 160,
    idealSoilEn: 'Well-drained red loams and fertile black cotton soils (pH 6.5 - 7.8)',
    idealSoilTe: 'నీరు త్వరగా ఇంకే ఎర్ర చేను లేదా సారవంతమైన నల్లరేగడి నేలలు',
    waterRequirementEn: '600 - 800 mm drip irrigation or light furrow irrigation',
    waterRequirementTe: 'డ్రిప్ లేదా తేలికపాటి కాలువల ద్వారా నీటి పారుదల',
    expectedYieldPerAcreEn: '22 - 28 Quintals / Acre Dry Red Chilli',
    expectedYieldPerAcreTe: 'ఎకరాకు 22 - 28 క్వింటాళ్ళ ఎండు మిర్చి దిగుబడి',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Land Preparation & Raised Bed Formation',
        titleTe: '01 నేల సిద్ధం చేయడం & బోదెల ఏర్పాటు (Land Prep)',
        durationEn: 'Days 1 - 15',
        durationTe: '1 - 15 రోజులు',
        image: '/images/chilli_bed_drip.jpg',
        descriptionEn: 'Deep disc plowing followed by rotavator passes to form broad raised beds and furrows for drip laterals.',
        descriptionTe: 'నేలను 3-4 సార్లు మెత్తగా దున్ని డ్రిప్ పైపులు పరచడానికి బోదెలను సిద్ధం చేయాలి.',
        correctMethodEn: 'Plough deeply with disc plough followed by 2 passes of rotavator. Form broad raised beds of 90 cm top width, 15 cm height, and 45 cm furrow path. Apply 10 tons well-rotted FYM and 250 kg neem cake per acre during final ploughing.',
        correctMethodTe: 'నేలను రోటవేటర్‌తో మెత్తగా దున్ని 90 సెం.మీ వెడల్పు, 15 సెం.మీ ఎత్తు గల బోదెలను సిద్ధం చేయాలి. ఆఖరి దుక్కిలో ఎకరాకు 10 టన్నుల పశువుల ఎరువు మరియు 250 కిలోల వేప పిండి వేయాలి.',
        mistakesToAvoidEn: 'Do not prepare land when soil is wet or cloddy; hard soil clods tear plastic mulch and puncture drip laterals.',
        mistakesToAvoidTe: 'నేల తేమగా ఉన్నప్పుడు దున్నకూడదు, గడ్డలు డ్రిప్ పైపులను మరియు మల్చింగ్ షీట్‌ను దెబ్బతీస్తాయి.',
        keyPracticesEn: ['Apply basal Trichoderma enriched compost to protect against soil-borne wilt.'],
        keyPracticesTe: ['ట్రైకోడెర్మ కలిపిన కంపోస్ట్ ఎరువును నేలలో కలిపి ఎండు తెగులును నివారించాలి.']
      },
      {
        stepNumber: 2,
        titleEn: 'Seed Selection & Hybrid Procuring',
        titleTe: '02 హైబ్రిడ్ విత్తన ఎంపిక (Seed Selection)',
        durationEn: 'Days 15 - 18',
        durationTe: '15 - 18 రోజులు',
        image: '/images/chilli_nursery_tray.jpg',
        descriptionEn: 'Procure 100g hybrid Teja S17 certified seeds per acre for seedling tray nursery raising.',
        descriptionTe: 'ప్రోట్రే నారు పెంపకానికి ఎకరాకు 100 గ్రాముల తేజా S17 విత్తనాలు ఎంచుకోవాలి.',
        correctMethodEn: 'Buy sealed company packs of genuine Teja S17 or US 341 hybrid seeds. Inspect seed lot purity and physical germination test (should be >90%).',
        correctMethodTe: 'సీల్ చేయబడిన మేలైన తేజా S17 హైబ్రిడ్ విత్తనాలను ఎంచుకోవాలి. 90% కంటే ఎక్కువ మొలక శాతం ఉండేలా చూడాలి.',
        mistakesToAvoidEn: 'Never use loose unbranded local seeds; they carry viral infections and give highly uneven pungent pods.',
        mistakesToAvoidTe: 'బ్రాండ్ లేని లూజ్ విత్తనాలను వాడరాదు, వీటి ద్వారా వైరస్ తెగుళ్ళు వేగంగా వ్యాపిస్తాయి.',
        keyPracticesEn: ['Keep purchase bills for batch traceability and quality guarantee.'],
        keyPracticesTe: ['విత్తనాల బిల్లులను భద్రపరుచుకోవాలి.']
      },
      {
        stepNumber: 3,
        titleEn: 'Pro-Tray Nursery Raising',
        titleTe: '03 ప్రోట్రేలలో నారు పెంపకం (Pro-Tray Nursery)',
        durationEn: 'Days 18 - 50',
        durationTe: '18 - 50 రోజులు',
        image: '/images/chilli_nursery_tray.jpg',
        descriptionEn: 'Raise seedlings in 98-well pro-trays using sterilized coco-peat for 35-40 days under 50% shade net.',
        descriptionTe: 'కొకోపీట్ నింపిన 98 గడుల ప్రోట్రేలలో 35-40 రోజులు 50% షేడ్‌నెట్ కింద ఆరోగ్యకరమైన నారు పెంచాలి.',
        correctMethodEn: 'Fill 98-cavity trays with sterile coco-peat mixed with Pseudomonas (10g/kg). Place one treated seed per cavity at 0.5 cm depth and cover lightly. Stack trays for 3 days until emergence, then arrange under 50% green agro-shade net. Water twice daily with a fine rose cane.',
        correctMethodTe: '98 గడుల ప్రోట్రేలలో కొకోపీట్ నింపి గడికి ఒక విత్తనం చొప్పున అర సెం.మీ లోతులో వేయాలి. మొలక వచ్చే వరకు 3 రోజులు దొంతరగా పెట్టి, ఆపై షేడ్‌నెట్ కింద ఉంచి రోజూ ఉదయం సాయంత్రం రోజ్‌కేన్‌తో నీరు పోయాలి.',
        mistakesToAvoidEn: 'Do not use raw garden soil in trays; it causes damping-off root rot. Do not overwater.',
        mistakesToAvoidTe: 'ట్రేలలో సాధారణ మట్టిని వాడరాదు, అధిక నీరు పోస్తే నారు కుళ్ళు తెగులు వస్తుంది.',
        keyPracticesEn: ['Drench seedlings with Copper Oxychloride 2g/L at day 20 to safeguard roots.'],
        keyPracticesTe: ['20వ రోజున నారు మొదళ్ళలో కాపర్ ఆక్సీక్లోరైడ్ ద్రావణాన్ని తడపాలి.']
      },
      {
        stepNumber: 4,
        titleEn: 'Mulching & Transplanting (Seed Putting)',
        titleTe: '04 మల్చింగ్ & నాట్లు వేయడం (Transplanting)',
        durationEn: 'Days 50 - 55',
        durationTe: '50 - 55 రోజులు',
        image: '/images/chilli_mulch_transplant.jpg',
        descriptionEn: 'Transplant healthy sturdy seedlings at 80 cm row to row and 40 cm plant spacing under silver-black mulch.',
        descriptionTe: 'సిల్వర్ బ్లాక్ మల్చింగ్ పేపర్‌లో సాలుకి 80 సెం.మీ, మొక్కకి 40 సెం.మీ దూరంలో సాయంత్రం వేళల్లో నాటాలి.',
        correctMethodEn: 'Lay 25-micron silver-black plastic mulch sheet over the raised beds with drip lines running underneath. Punch 6 cm round holes at 80 cm row and 40 cm plant spacing. Dip 35-day seedling root balls in Trichoderma/Pseudomonas solution and insert firmly into the moist hole up to root collar.',
        correctMethodTe: 'డ్రిప్ పైపులపై 25 మైక్రాన్ల మల్చింగ్ షీట్ పరచి, సాలుకి 80 సెం.మీ, మొక్కకి 40 సెం.మీ దూరంలో రంధ్రాలు చేయాలి. 35 రోజుల నారును ట్రైకోడెర్మ ద్రావణంలో ముంచి, వేర్లు పాడవకుండా రంధ్రంలో నిటారుగా నాటాలి.',
        mistakesToAvoidEn: 'Never plant in scorching midday sun; plant after 3:30 PM. Ensure root plug is not buried too deep under mulch.',
        mistakesToAvoidTe: 'మధ్యాహ్నం ఎండలో నాటరాదు, సాయంత్రం 3:30 తర్వాత మాత్రమే నాటుకోవాలి.',
        keyPracticesEn: ['Give immediate light drip irrigation for 30 minutes right after transplanting.'],
        keyPracticesTe: ['నాట్లు వేసిన వెంటనే 30 నిమిషాలు డ్రిప్ ద్వారా నీరు అందించాలి.']
      },
      {
        stepNumber: 5,
        titleEn: 'Drip Irrigation & Fertigation',
        titleTe: '05 డ్రిప్ పారుదల & ఫెర్టిగేషన్ (Irrigation)',
        durationEn: 'Days 55 - 140',
        durationTe: '55 - 140 రోజులు',
        image: '/images/chilli_bed_drip.jpg',
        descriptionEn: 'Provide daily micro-drip fertigation supplying soluble NPK 19-19-19 and Calcium Nitrate.',
        descriptionTe: 'డ్రిప్ ద్వారా ప్రతిరోజూ అవసరమైన నీటితో పాటు ద్రావణీయ ఎరువులను క్రమం తప్పకుండా అందించాలి.',
        correctMethodEn: 'Operate drip irrigation daily for 1 to 1.5 hours based on soil tensiometer readings. Inject water-soluble fertilizers (NPK 19-19-19 @ 3 kg/acre twice a week during vegetative stage, shifting to 0-52-34 and Potassium Nitrate 13-0-45 during flowering and fruit setting).',
        correctMethodTe: 'రోజుకు 1 నుండి 1.5 గంటలు డ్రిప్ నడపాలి. మొదటి దశలో 19-19-19 ఎరువును వారానికి 3 కిలోలు, పూత మరియు కాయ దశలో 0-52-34 మరియు పొటాషియం నైట్రేట్ ఎరువులను డ్రిప్ ద్వారా అందించాలి.',
        mistakesToAvoidEn: 'Avoid excessive moisture around stems which induces Phytophthora root rot. Flush drip laterals weekly.',
        mistakesToAvoidTe: 'మొక్క మొదళ్ళలో నీరు ఎక్కువైతే వేరుకుళ్ళు వస్తుంది. వారానికి ఒకసారి డ్రిప్ పైపులను ఫ్లష్ చేయాలి.',
        keyPracticesEn: ['Inject Calcium Nitrate and Boron separately to prevent blossom end rot.'],
        keyPracticesTe: ['కాయ చివర కుళ్ళు రాకుండా కాల్షియం నైట్రేట్ మరియు బోరాన్ అందించాలి.']
      },
      {
        stepNumber: 6,
        titleEn: 'Micronutrient Foliar Sprays',
        titleTe: '06 పోషకాల యాజమాన్యం & పూత నిలపడం (Nutrition)',
        durationEn: 'Days 60 - 130',
        durationTe: '60 - 130 రోజులు',
        image: '/images/chilli_plant_growth.jpg',
        descriptionEn: 'Apply Boron and Zinc foliar sprays during flowering to prevent flower drop and promote glossy pods.',
        descriptionTe: 'పూత నిలబడటానికి బోరాన్ మరియు జింక్ సూక్ష్మ పోషకాలను సమయానుకూలంగా పిచికారీ చేయాలి.',
        correctMethodEn: 'Spray Chelated Micronutrient Formula @ 2g/liter mixed with Boron 20% (1g/liter) at early flower flush. Repeat at 15-day intervals to maximize flower retention and glossy pod formation.',
        correctMethodTe: 'పూత ప్రారంభ దశలో లీటరు నీటికి 2 గ్రాముల సూక్ష్మ పోషకాలు మరియు 1 గ్రాము బోరాన్ కలిపి పిచికారీ చేయాలి. ప్రతి 15 రోజులకు ఒకసారి పునరావృతం చేయాలి.',
        mistakesToAvoidEn: 'Do not spray during full bloom at noon when bees and natural pollinators are active.',
        mistakesToAvoidTe: 'తేనెటీగలు తిరిగే మధ్యాహ్న సమయాల్లో పిచికారీ చేయరాదు.',
        keyPracticesEn: ['Use balanced sea-weed extract or humic acid for vigorous branching.'],
        keyPracticesTe: ['మొక్క కొమ్మలు బాగా రావడానికి హ్యూమిక్ యాసిడ్ లేదా సీవీడ్ సారం వాడాలి.']
      },
      {
        stepNumber: 7,
        titleEn: 'Weed Control & Furrow Maintenance',
        titleTe: '07 కలుపు నివారణ & నిర్వహణ (Weeding)',
        durationEn: 'Days 55 - 90',
        durationTe: '55 - 90 రోజులు',
        image: '/images/chilli_mulch_transplant.jpg',
        descriptionEn: '25 micron silver-black plastic mulch sheet suppresses weed emergence on beds.',
        descriptionTe: 'ప్లాస్టిక్ మల్చింగ్ పేపర్ ద్వారా బెడ్లపై కలుపు పూర్తిగా అణచివేయబడుతుంది.',
        correctMethodEn: 'Mulch prevents 95% of weed growth on beds. Keep furrow walking paths weed-free by manual weeding or using a mini-tiller cultivator between beds.',
        correctMethodTe: 'మల్చింగ్ షీట్ వలన బెడ్లపై కలుపు రాదు. నడిచే కాలువల్లో వచ్చే కలుపును చిన్న పవర్ టిల్లర్ ద్వారా లేదా చేతితో తొలగించాలి.',
        mistakesToAvoidEn: 'Do not use glyphosate or non-selective herbicides inside the chilli field, as spray drift will instantly kill chilli plants.',
        mistakesToAvoidTe: 'రైతులు మిర్చి తోటలో గ్లైఫోసేట్ వంటి తీవ్రమైన కలుపు మందులను చల్లకూడదు, గాలికి మిర్చి మొక్కలు మాడిపోతాయి.',
        keyPracticesEn: ['Cover bed edges with soil tightly so wind cannot dislodge the mulch film.'],
        keyPracticesTe: ['గాలికి మల్చింగ్ షీట్ ఎగిరిపోకుండా అంచుల వెంట మట్టిని కప్పాలి.']
      },
      {
        stepNumber: 8,
        titleEn: 'Plant Staking & Trellising',
        titleTe: '08 కొమ్మలకు కర్రల మద్దతు (Staking)',
        durationEn: 'Days 70 - 120',
        durationTe: '70 - 120 రోజులు',
        image: '/images/chilli_plant_growth.jpg',
        descriptionEn: 'Tie heavy chilli bushes to nylon trellis twine and bamboo stakes.',
        descriptionTe: 'కాయల బరువుకు కొమ్మలు విరగకుండా వెదురు బొంగులు, నైలాన్ తాళ్ళతో మద్దతు ఇవ్వాలి.',
        correctMethodEn: 'Install strong bamboo stakes (1.5 m height) every 3 meters along the row. Run 2 tiers of UV-stabilized nylon twine at 30 cm and 60 cm heights to sandwich and support heavy fruiting chilli branches.',
        correctMethodTe: 'వరుస వెంట ప్రతి 3 మీటర్లకు బలమైన వెదురు బొంగులు పాతి, 30 సెం.మీ మరియు 60 సెం.మీ ఎత్తులో రెండు వరుసల నైలాన్ తాళ్ళను కట్టి కొమ్మలకు ఆధారం ఇవ్వాలి.',
        mistakesToAvoidEn: 'Do not allow heavy branches laden with chillies to touch damp soil; contact with mud induces fruit rot.',
        mistakesToAvoidTe: 'మిర్చి కాయలతో బరువెక్కిన కొమ్మలు నేలను తాకనివ్వకూడదు, నేలకు తగిలితే కాయ కుళ్ళు తెగులు వస్తుంది.',
        keyPracticesEn: ['Drive stakes deep into the furrow for stability against monsoon gales.'],
        keyPracticesTe: ['ఈదురు గాలులకు పడిపోకుండా కర్రలను లోతుగా పాతాలి.']
      },
      {
        stepNumber: 9,
        titleEn: 'Disease Management (Dieback & Fruit Rot)',
        titleTe: '09 తెగుళ్ళ యాజమాన్యం - కాయ కుళ్ళు (Disease Control)',
        durationEn: 'Days 75 - 130',
        durationTe: '75 - 130 రోజులు',
        image: '/images/chilli_plant_growth.jpg',
        descriptionEn: 'Control anthracnose fruit rot, powdery mildew and bacterial leaf spots.',
        descriptionTe: 'కాయ కుళ్ళు తెగులు, కొమ్మ ఎండు తెగులు మరియు బూడిద తెగుళ్ళను సకాలంలో అరికట్టాలి.',
        correctMethodEn: 'At first appearance of circular sunken spots on ripening fruit, spray Azoxystrobin 18.2% + Difenoconazole 11.4% SC @ 1 ml/liter or Copper Oxychloride 50% WP @ 2.5 g/liter.',
        correctMethodTe: 'కాయలపై గుండ్రటి మచ్చలు లేదా కొమ్మ ఎండు లక్షణాలు కనిపిస్తే అజాక్సిస్ట్రోబిన్ + డైఫెనోకొనజోల్ 1 మి.లీ లేదా కాపర్ ఆక్సీక్లోరైడ్ 2.5 గ్రాముల చొప్పున లీటరు నీటిలో కలిపి పిచికారీ చేయాలి.',
        mistakesToAvoidEn: 'Never leave infected rotten fruits on bushes; pluck and destroy them outside the field perimeter.',
        mistakesToAvoidTe: 'తెగులు సోకిన కుళ్ళిన కాయలను మొక్కలపైనే ఉంచకూడదు, వెంటనే కోసి పొలానికి దూరంగా కాల్చివేయాలి.',
        keyPracticesEn: ['Refer to the in-app Disease Hub to find local input dealers with ready stock.'],
        keyPracticesTe: ['యాప్‌లోని తెగుళ్ళ విభాగంలో సరిపోయే మందులను మరియు దుకాణాలను పరిశీలించండి.']
      },
      {
        stepNumber: 10,
        titleEn: 'Pest Management (Black Thrips & Mites)',
        titleTe: '10 పురుగుల నివారణ - నల్ల తామర పురుగు (Pest Control)',
        durationEn: 'Days 85 - 140',
        durationTe: '85 - 140 రోజులు',
        image: '/images/village_knapsack_spray.jpg',
        descriptionEn: 'Deploy blue/yellow sticky traps and spray targeted solutions for black thrips and yellow mites.',
        descriptionTe: 'నల్ల తామర పురుగు మరియు నల్లి నివారణకు నీలం/పసుపు జిగురు అట్టలు మరియు సిఫార్సు మందులు వాడాలి.',
        correctMethodEn: 'Install 30 blue sticky traps per acre at canopy level for black thrips and 20 yellow traps for whiteflies. For severe thrips leaf curl, spray Diafenthiuron 50% WP @ 1.25 g/liter or Broflanilide 300 SC @ 0.1 ml/liter. For mites, spray Spiromesifen 22.9% SC @ 1 ml/liter.',
        correctMethodTe: 'ఎకరాకు 30 నీలం జిగురు అట్టలు, 20 పసుపు అట్టలు ఏర్పాటు చేయండి. నల్ల తామర పురుగు తీవ్రత ఉంటే డయాఫెంథియురాన్ 1.25 గ్రాములు లేదా బ్రోఫ్లానిలైడ్ పిచికారీ చేయండి. నల్లి కోసం స్పైరోమెసిఫెన్ 1 మి.లీ చల్లాలి.',
        mistakesToAvoidEn: 'Avoid repeated back-to-back spraying of the same chemical; rotate chemical modes of action to prevent pest resistance.',
        mistakesToAvoidTe: 'ఒకే మందును మాటిమాటికీ కొట్టరాదు, మార్చి మార్చి కొట్టడం వలన పురుగులకు రోగనిరోధక శక్తి రాదు.',
        keyPracticesEn: ['Spray in late evening when thrips emerge from flowers.'],
        keyPracticesTe: ['సాయంత్రం వేళల్లో పిచికారీ చేస్తే తామర పురుగులు త్వరగా నశిస్తాయి.']
      },
      {
        stepNumber: 11,
        titleEn: 'Harvesting Ripe Red Chilli',
        titleTe: '11 ఎర్ర మిర్చి కోత (Harvesting)',
        durationEn: 'Days 120 - 150',
        durationTe: '120 - 150 రోజులు',
        image: '/images/chilli_ripe_harvest.jpg',
        descriptionEn: 'Pick fully ripe deep red chillies in 3-4 pickings at 15-day intervals.',
        descriptionTe: 'బాగా పండిన ఎర్రటి మిర్చిని 15 రోజుల వ్యవధిలో 3-4 కోతలు కోయాలి.',
        correctMethodEn: 'Harvest only when pods turn deep red and fully ripe. Pluck pods with stalks intact; pods without stalks rot easily and fetch lower market rates. Harvest into clean plastic crates.',
        correctMethodTe: 'కాయలు పూర్తిగా ఎరుపు రంగులోకి మారిన తర్వాత మాత్రమే తొడిమతో సహా కోయాలి. తొడిమ లేకపోతే కాయ కుళ్ళిపోతుంది మరియు మార్కెట్లో ధర తగ్గుతుంది.',
        mistakesToAvoidEn: 'Do not harvest semi-green or wet pods immediately after rain, which leads to white mold during drying.',
        mistakesToAvoidTe: 'వర్షం పడిన వెంటనే తడి కాయలను కోయరాదు, తడి కాయలపై తెల్లటి బూజు పడుతుంది.',
        keyPracticesEn: ['Wear cotton gloves during harvesting to protect fingers from capsaicin burns.'],
        keyPracticesTe: ['కోత సమయంలో చేతులకు కాటన్ గ్లౌజులు ధరిస్తే మిర్చి మంట నుండి రక్షణ లభిస్తుంది.']
      },
      {
        stepNumber: 12,
        titleEn: 'Sun Drying & Guntur Market Sale',
        titleTe: '12 ఎండబెట్టడం & గుంటూరు యార్డ్ అమ్మకం (Post-Harvest)',
        durationEn: 'Days 150 - 160',
        durationTe: '150 - 160 రోజులు',
        image: '/images/chilli_dry_guntur.jpg',
        descriptionEn: 'Sun-dry on poly-sheets to 10% moisture and sell to Guntur exporters at peak market rates.',
        descriptionTe: 'మిర్చిని శుభ్రమైన టార్పాలిన్లపై ఎండబెట్టి 10% తేమకు రాగానే గుంటూరు కొనుగోలుదారులకు అత్యధిక ధరకు అమ్మాలి.',
        correctMethodEn: 'Spread harvested red pods thinly on clean poly-sheets or inside solar tunnel dryers for 7-10 days. Turn pods twice daily for uniform deep red color retention until moisture reaches 10% (crinkling sound when pressed). Grade into top quality and sort out discolored/white pods (Talu). Pack into clean jute bags (30-40 kg). Use the platform to sell directly to Guntur/Khammam buyers.',
        correctMethodTe: 'కోసిన కాయలను శుభ్రమైన టార్పాలిన్లపై పలుచగా పరచి 7-10 రోజులు ఎండబెట్టాలి. తేమ 10%కి చేరాక తాలు కాయలను వేరు చేసి మంచి నాణ్యమైన కాయలను బస్తాలలో నింపాలి. మన యాప్‌లోని కొనుగోలుదారులతో సంప్రదించి అత్యధిక ధరకు విక్రయించండి.',
        mistakesToAvoidEn: 'Never dry chillies on bare dirt or asphalt roads; contaminants ruin export grade quality.',
        mistakesToAvoidTe: 'తారు రోడ్లపై లేదా మట్టి నేలపై ఎండబెట్టరాదు, దుమ్ము మరియు రాళ్ళు చేరితే ఎగుమతి నాణ్యత కోల్పోతుంది.',
        keyPracticesEn: ['Compare multiple buyer rates in the selling tab to negotiate peak price per quintal.'],
        keyPracticesTe: ['యాప్‌లోని కొనుగోలుదారుల ధరలను పరిశీలించి అత్యధిక రేటు ఇచ్చే వారికి నేరుగా అమ్మండి.']
      }
    ]
  },

  // -------------------------------------------------------------
  // 3. COTTON (పత్తి) - Bt Cotton Bollgard II & Varieties
  // -------------------------------------------------------------
  'cotton_bg2': {
    cropId: 'cotton',
    varietyId: 'cotton_bg2',
    cropNameEn: 'Cotton',
    cropNameTe: 'పత్తి',
    varietyName: 'Bt Cotton Bollgard II',
    totalDurationDays: 165,
    idealSoilEn: 'Deep black cotton soils (Vertisols) with good moisture retention (pH 6.5 - 8.2)',
    idealSoilTe: 'లోతైన నల్లరేగడి నేలలు లేదా తేమను నిలుపుకునే సారవంతమైన భూములు',
    waterRequirementEn: '650 - 800 mm irrigation or protective furrow water',
    waterRequirementTe: '650 - 800 మి.మీ నీటి సరఫరా లేదా రక్షక తడులు',
    expectedYieldPerAcreEn: '12 - 16 Quintals / Acre Seed Cotton (Kapas)',
    expectedYieldPerAcreTe: 'ఎకరాకు 12 - 16 క్వింటాళ్ళ కాపాస్ (పత్తి) దిగుబడి',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Deep Summer Tillage & Bed Preparation',
        titleTe: '01 వేసవి లోతు దుక్కి & నేల తయారీ (Land Prep)',
        durationEn: 'Days 1 - 15',
        durationTe: '1 - 15 రోజులు',
        image: '/images/village_land_prep.jpg',
        descriptionEn: 'Deep summer ploughing to expose hibernating pupae of bollworms and pulverize black soil clods.',
        descriptionTe: 'గులాబీ రంగు పురుగు కోశస్థ దశలను నాశనం చేయడానికి వేసవిలో లోతు దుక్కులు దున్నాలి.',
        correctMethodEn: 'Plough the soil with MB plough up to 25-30 cm depth in May. Work with disc harrow to break heavy clods. Make ridges and furrows at 90 cm width.',
        correctMethodTe: 'మే నెలలో 25-30 సెం.మీ లోతు దుక్కి దున్ని, రోటవేటర్‌తో చదును చేసి 90 సెం.మీ దూరంలో బోదెలు చేయాలి.',
        mistakesToAvoidEn: 'Avoid working on excessively dry hard soil or completely soggy soil which causes structural compaction.',
        mistakesToAvoidTe: 'విపరీతమైన తేమ లేదా విపరీతమైన గట్టి నేలలో దున్నరాదు.',
        keyPracticesEn: ['Incorporate 8 tons of farmyard manure per acre.'],
        keyPracticesTe: ['ఎకరాకు 8 టన్నుల పశువుల ఎరువు వేయాలి.']
      },
      {
        stepNumber: 2,
        titleEn: 'Certified Hybrid Seed Selection',
        titleTe: '02 ధృవీకరించిన Bt విత్తన ఎంపిక (Seed Selection)',
        durationEn: 'Days 15 - 18',
        durationTe: '15 - 18 రోజులు',
        image: '/images/village_seeds_sprout.jpg',
        descriptionEn: 'Procure authentic government-approved BG-II hybrid packets (450g BG-II + 120g Non-Bt Refuge seeds).',
        descriptionTe: 'ప్రభుత్వ అనుమతి పొందిన అసలైన BG-II విత్తన ప్యాకెట్లను మాత్రమే తీసుకోవాలి.',
        correctMethodEn: 'Check the holographic security seal on the packet. Ensure the refuge seed packet is included for mandatory border sowing.',
        correctMethodTe: 'సీల్ మరియు హోలోగ్రామ్ సరిచూసుకోవాలి. సరిహద్దుల్లో వేయడానికి ఇచ్చిన రెఫ్యూజీ విత్తనాలను భద్రపరచాలి.',
        mistakesToAvoidEn: 'Never purchase unauthorized loose seeds without batch numbers.',
        mistakesToAvoidTe: 'బిల్లు లేని నకిలీ విత్తనాలను ఎట్టిపరిస్థితుల్లోనూ కొనరాదు.',
        keyPracticesEn: ['Test seed vigor before planting.'],
        keyPracticesTe: ['నాటే ముందు మొలక శాతాన్ని సరిచూసుకోవాలి.']
      },
      {
        stepNumber: 3,
        titleEn: 'Seed Treatment with Imidacloprid',
        titleTe: '03 విత్తన శుద్ధి (Seed Treatment)',
        durationEn: 'Days 18 - 20',
        durationTe: '18 - 20 రోజులు',
        image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Protect young seedlings from early sucking pests (aphids, jassids, thrips) for 25-30 days.',
        descriptionTe: 'రసం పీల్చే పురుగుల నుండి రక్షణ కోసం విత్తన శుద్ధి చేయాలి.',
        correctMethodEn: 'Treat seeds with Imidacloprid 70% WS @ 5g/kg or Thiamethoxam 70% WS @ 4g/kg seed. Dry under shade on newspaper.',
        correctMethodTe: 'కిలో విత్తనానికి 5 గ్రాముల ఇమిడాక్లోప్రిడ్ లేదా థయామెథాక్సామ్ కలిపి నీడలో ఆరబెట్టాలి.',
        mistakesToAvoidEn: 'Do not dry treated seeds under direct scorching sunlight.',
        mistakesToAvoidTe: 'మందు కలిపిన విత్తనాలను ఎండలో ఆరబెట్టకూడదు.',
        keyPracticesEn: ['Use rubber gloves while mixing chemicals.'],
        keyPracticesTe: ['చేతులకు గ్లౌజులు ధరించి విత్తనాలను కలపాలి.']
      },
      {
        stepNumber: 4,
        titleEn: 'Dibbling & Spacing (Seed Putting)',
        titleTe: '04 విత్తనాలు విత్తుకోవడం (Dibbling & Sowing)',
        durationEn: 'Days 20 - 25',
        durationTe: '20 - 25 రోజులు',
        image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Dibble single seeds per hill at 90 cm row-to-row and 60 cm plant-to-plant spacing.',
        descriptionTe: 'సాలుకి 90 సెం.మీ, మొక్కకి 60 సెం.మీ దూరంలో కుదురుకు ఒక విత్తనం చొప్పున నాటాలి.',
        correctMethodEn: 'Dibble seeds at 3-4 cm depth in moist soil ridges. Plant non-Bt refuge seeds in 4 border rows around the plot to prevent pest resistance.',
        correctMethodTe: 'తేమ ఉన్న బోదెలపై 3-4 సెం.మీ లోతులో విత్తనాలు పెట్టాలి. చేను చుట్టూ 4 వరుసల్లో రెఫ్యూజీ విత్తనాలు నాటాలి.',
        mistakesToAvoidEn: 'Do not plant seeds deeper than 5 cm as this causes seedling death before emergence.',
        mistakesToAvoidTe: '5 సెం.మీ కంటే ఎక్కువ లోతులో విత్తనాలు వేయరాదు.',
        keyPracticesEn: ['Gap fill within 7 days of germination.'],
        keyPracticesTe: ['మొలక రాని చోట వారం రోజుల్లోనే తిరిగి విత్తాలి.']
      },
      {
        stepNumber: 5,
        titleEn: 'Irrigation & Drainage Management',
        titleTe: '05 నీటి తడులు & మురుగు నీటి తొలగింపు (Irrigation)',
        durationEn: 'Days 30 - 130',
        durationTe: '30 - 130 రోజులు',
        image: '/images/village_irrigation.jpg',
        descriptionEn: 'Provide critical irrigations during square formation, flowering, and boll development.',
        descriptionTe: 'పూత, కాయ మరియు కాయ ఎదుగుదల దశల్లో నీటి తడులు తప్పనిసరిగా ఇవ్వాలి.',
        correctMethodEn: 'Irrigate alternate furrows to save 30% water. Never allow water stagnation for more than 12 hours after heavy rains; drain immediately.',
        correctMethodTe: 'ఒక బోదె విడిచి ఒక బోదెకు నీరు పెట్టడం ద్వారా నీరు ఆదా అవుతుంది. పొలంలో నీరు నిల్వ ఉండకుండా వెంటనే తీసివేయాలి.',
        mistakesToAvoidEn: 'Avoid moisture stress during boll enlargement stage as it triggers mass boll shedding.',
        mistakesToAvoidTe: 'కాయ ఎదుగుదల దశలో నీటి కొరత రానివ్వకూడదు, లేకపోతే కాయలు రాలిపోతాయి.',
        keyPracticesEn: ['Drip irrigation gives 40% higher boll retention.'],
        keyPracticesTe: ['డ్రిప్ ద్వారా తడులు ఇస్తే కాయలు ఎక్కువగా నిలబడతాయి.']
      },
      {
        stepNumber: 6,
        titleEn: 'Nutrient Application & Split Dosage',
        titleTe: '06 ఎరువుల మోతాదు (Nutrient Application)',
        durationEn: 'Days 30 - 90',
        durationTe: '30 - 90 రోజులు',
        image: 'https://images.unsplash.com/photo-1589923188651-268a9765e432?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Apply recommended NPK (60 kg N, 30 kg P, 30 kg K per acre) in 3 equal splits.',
        descriptionTe: 'సిఫార్సు చేసిన నత్రజని, భాస్వరం, పొటాష్ ఎరువులను 3 సమ భాగాలుగా వేయాలి.',
        correctMethodEn: 'Apply full Phosphorus as basal. Split Urea and Potash at 20, 45, and 65 days after sowing into pockets 7 cm away from plant stem.',
        correctMethodTe: 'మొక్క మొదలుకు 7 సెం.మీ దూరంలో గుంతలు తీసి యూరియా మరియు పొటాష్ ఎరువులను వేసి కప్పాలి.',
        mistakesToAvoidEn: 'Do not drop fertilizer touching the green stem base.',
        mistakesToAvoidTe: 'ఎరువును నేరుగా కాండం మొదలుకు తగిలేలా వేయకూడదు.',
        keyPracticesEn: ['Spray 2% DAP or Potassium Nitrate at flowering to boost boll weight.'],
        keyPracticesTe: ['పూత దశలో 2% డిఎపి లేదా పొటాషియం నైట్రేట్ ద్రావణాన్ని పిచికారీ చేయాలి.']
      },
      {
        stepNumber: 7,
        titleEn: 'Intercultivation & Blade Harrow Weeding',
        titleTe: '07 అంతరకృషి & కలుపు నివారణ (Intercultivation)',
        durationEn: 'Days 25 - 60',
        durationTe: '25 - 60 రోజులు',
        image: '/images/village_crop_weeding.jpg',
        descriptionEn: 'Perform intercultivation with bullock or tractor-drawn blade harrows between rows.',
        descriptionTe: 'గుంటుక లేదా దంతెలతో సాలుల మధ్య అంతరకృషి చేసి కలుపును తొలగించాలి.',
        correctMethodEn: 'Run blade harrows 2-3 times at 15-day intervals. This removes weeds, forms dust mulch to conserve moisture, and aerates roots.',
        correctMethodTe: 'ప్రతి 15 రోజులకు ఒకసారి గుంటుక తోలడం వల్ల కలుపు పోయి భూమిలో తేమ ఆరిపోకుండా ఉంటుంది.',
        mistakesToAvoidEn: 'Do not run harrows too close to crop lines once square formation starts.',
        mistakesToAvoidTe: 'పూత దశ మొదలయ్యాక మొక్కల వేర్లు తెగేలా లోతుగా గుంటుక తోలరాదు.',
        keyPracticesEn: ['Earthing up soil around plants at 45 days prevents lodging.'],
        keyPracticesTe: ['45వ రోజున మొక్క మొదళ్ళకు మట్టిని ఎగదోయాలి.']
      },
      {
        stepNumber: 8,
        titleEn: 'Square & Boll Formation Monitoring',
        titleTe: '08 కాయలు & కొమ్మల ఎదుగుదల (Boll Formation)',
        durationEn: 'Days 60 - 110',
        durationTe: '60 - 110 రోజులు',
        image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Monitor healthy vegetative-to-reproductive balance, square retention, and nip apical shoots if plants grow too tall.',
        descriptionTe: 'కొమ్మల ఎదుగుదల మరియు కాయల సంఖ్యను క్రమం తప్పకుండా గమనించాలి.',
        correctMethodEn: 'Nip terminal top shoot (de-topping) at 90 days if plant height exceeds 1.2 meters to divert food reserves into boll filling.',
        correctMethodTe: 'మొక్క 4 అడుగుల కంటే ఎక్కువ పెరిగితే 90వ రోజున చివర్లను తుంచడం (డీ-టాపింగ్) ద్వారా కాయలు బరువుగా తయారవుతాయి.',
        mistakesToAvoidEn: 'Do not allow excessive vegetative flushing with excess nitrogen.',
        mistakesToAvoidTe: 'అధిక నత్రజనితో మొక్క ఏపుగా పెరిగి కాయలు రాకుండా పోయేలా చేయరాదు.',
        keyPracticesEn: ['Spray Planofix @ 4ml per 15L water to prevent square shedding.'],
        keyPracticesTe: ['పూత రాలకుండా ప్లానోఫిక్స్ మందును పిచికారీ చేయాలి.']
      },
      {
        stepNumber: 9,
        titleEn: 'Disease Identification & Management',
        titleTe: '09 తెగుళ్ళ యాజమాన్యం (Disease Control)',
        durationEn: 'Days 70 - 120',
        durationTe: '70 - 120 రోజులు',
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Control Alternaria leaf spot, Grey Mildew (Dahiya disease) and bacterial blight.',
        descriptionTe: 'ఆకుమచ్చ తెగులు మరియు దహీయా (బూడిద) తెగుళ్ళను సకాలంలో నివారించాలి.',
        correctMethodEn: 'Spray Carbendazim + Mancozeb (Saaf) @ 2g/liter or Propiconazole 25% EC @ 1ml/liter upon noticing leaf lesions.',
        correctMethodTe: 'ఆకులపై మచ్చలు లేదా తెల్లటి బూడిద పొర కనిపిస్తే సాఫ్ 2 గ్రాములు లేదా ప్రొపికొనజోల్ 1 మి.లీ పిచికారీ చేయాలి.',
        mistakesToAvoidEn: 'Do not ignore lower leaves showing circular brown rings.',
        mistakesToAvoidTe: 'కింది ఆకులపై మచ్చలు కనిపించినప్పుడు నిర్లక్ష్యం చేయరాదు.',
        keyPracticesEn: ['Ensure proper crop canopy aeration.'],
        keyPracticesTe: ['చేనులో గాలి, వెలుతురు బాగా ప్రసరించేలా చూడాలి.']
      },
      {
        stepNumber: 10,
        titleEn: 'Pink Bollworm & Sucking Pest Control',
        titleTe: '10 గులాబీ రంగు పురుగు నివారణ (Pest Control)',
        durationEn: 'Days 80 - 140',
        durationTe: '80 - 140 రోజులు',
        image: '/images/village_knapsack_spray.jpg',
        descriptionEn: 'Deploy pheromone traps for Pink Bollworm (PBW) moths and spray targeted ovicides/larvicides.',
        descriptionTe: 'గులాబీ రంగు పురుగు నివారణకు లింగ ఆకర్షణ బుట్టలు మరియు పురుగు మందులు వాడాలి.',
        correctMethodEn: 'Install 8 PBW pheromone traps/acre. If ETL exceeds 8 moths/trap/day, spray Profenophos 50% EC @ 2ml/L or Chlorantraniliprole @ 0.3ml/L.',
        correctMethodTe: 'ఎకరాకు 8 లింగ ఆకర్షణ బుట్టలు పెట్టండి. పురుగులు ఎక్కువగా ఉంటే ప్రొఫెనోఫాస్ 2 మి.లీ లేదా కోరాజెన్ పిచికారీ చేయాలి.',
        mistakesToAvoidEn: 'Do not use cocktail mixtures without verifying compatibility.',
        mistakesToAvoidTe: 'అనుమతి లేని రసాయన మిశ్రమాలను కలిపి కొట్టరాదు.',
        keyPracticesEn: ['Inspect rosette flowers and destroy them.'],
        keyPracticesTe: ['ముడిచిన పువ్వులను గమనించి నాశనం చేయాలి.']
      },
      {
        stepNumber: 11,
        titleEn: 'Picking Ripe White Cotton Bolls',
        titleTe: '11 పత్తి ఏరడం / కోత (Harvesting)',
        durationEn: 'Days 135 - 165',
        durationTe: '135 - 165 రోజులు',
        image: '/images/cotton_boll_picking.jpg',
        descriptionEn: 'Pick fully opened, dry, clean white cotton bolls in morning pickings.',
        descriptionTe: 'బాగా విచ్చుకున్న తెల్లటి పత్తిని ఉదయం వేళల్లో మాత్రమే ఏరాలి.',
        correctMethodEn: 'Pick cotton after morning dew dries up (after 10 AM). Keep stained/damaged cotton separate from clean white Kapas.',
        correctMethodTe: 'మంచు ఆరిన తర్వాత మాత్రమే పత్తి ఏరాలి. మచ్చలు పడిన పత్తిని మంచి పత్తిలో కలపకుండా వేరుగా ఉంచాలి.',
        mistakesToAvoidEn: 'Never pick wet cotton; moisture causes yellow staining and fungus.',
        mistakesToAvoidTe: 'తడిగా ఉన్నప్పుడు పత్తి ఏరరాదు, రంగు మారి పసుపుగా మారుతుంది.',
        keyPracticesEn: ['Use clean cotton picking cloth bags, never plastic bags.'],
        keyPracticesTe: ['కాటన్ సంచులలో మాత్రమే పత్తిని భద్రపరచాలి.']
      },
      {
        stepNumber: 12,
        titleEn: 'Grading, Sun-Drying & Market Yard Sale',
        titleTe: '12 పత్తి ఎండబెట్టడం & మార్కెట్ అమ్మకం (Post-Harvest)',
        durationEn: 'Days 160 - 175',
        durationTe: '160 - 175 రోజులు',
        image: '/images/village_harvest_dry.jpg',
        descriptionEn: 'Dry Kapas in clean sun yards until moisture drops below 8% and sell to ginning mill buyers.',
        descriptionTe: 'తేమ 8% కంటే తక్కువ ఉండేలా ఎండబెట్టి జిన్నింగ్ మిల్లుల కొనుగోలుదారులకు అమ్మాలి.',
        correctMethodEn: 'Spread picked cotton on clean tarpaulins in bright sun for 2 days. Remove dry leaves, bracts, and trash. Pack into clean sacks and use the app to negotiate directly with verified ginners.',
        correctMethodTe: 'తార్పాలిన్లపై 2 రోజులు ఎండబెట్టి ఆకులు, చెత్తను తొలగించాలి. యాప్‌లోని కొనుగోలుదారుల ధరలను పోల్చి అత్యధిక ధరకు అమ్మండి.',
        mistakesToAvoidEn: 'Do not add moisture to increase weight; buyers deduct penalty prices for high moisture.',
        mistakesToAvoidTe: 'బరువు కోసం పత్తిపై నీరు చిలకరించరాదు, మిల్లులలో భారీగా ధర తగ్గిస్తారు.',
        keyPracticesEn: ['Sell when MSP or spot market rates peak.'],
        keyPracticesTe: ['మంచి మార్కెట్ ధర ఉన్నప్పుడు విక్రయించండి.']
      }
    ]
  },

  // -------------------------------------------------------------
  // 4. MAIZE / CORN (మొక్కజొన్న) - Pioneer Hybrid
  // -------------------------------------------------------------
  'maize_pioneer': {
    cropId: 'maize',
    varietyId: 'maize_pioneer',
    cropNameEn: 'Maize / Corn',
    cropNameTe: 'మొక్కజొన్న',
    varietyName: 'Pioneer 3396 Hybrid',
    totalDurationDays: 110,
    idealSoilEn: 'Deep fertile loams and well-drained alluvial or red soils (pH 6.0 - 7.5)',
    idealSoilTe: 'నీరు ఇంకే సారవంతమైన ఎర్ర నేలలు లేదా ఒండ్రు నేలలు',
    waterRequirementEn: '500 - 600 mm throughout vegetative and cob filling stages',
    waterRequirementTe: '500 - 600 మి.మీ నీటి సరఫరా',
    expectedYieldPerAcreEn: '32 - 38 Quintals / Acre Dry Grain',
    expectedYieldPerAcreTe: 'ఎకరాకు 32 - 38 క్వింటాళ్ళ గింజ దిగుబడి',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Land Ploughing & Ridge-Furrow Layout',
        titleTe: '01 నేల తయారీ & బోదెల ఏర్పాటు (Land Prep)',
        durationEn: 'Days 1 - 10',
        durationTe: '1 - 10 రోజులు',
        image: '/images/village_land_prep.jpg',
        descriptionEn: 'Plough deeply and form ridges and furrows at 60 cm row spacing.',
        descriptionTe: 'నేలను లోతుగా దున్ని 60 సెం.మీ దూరంలో బోదెలు ఏర్పాటు చేయాలి.',
        correctMethodEn: 'Plough twice with disc and rotavator. Incorporate 8-10 tons FYM/acre. Lay furrows at 60 cm spacing for efficient irrigation.',
        correctMethodTe: 'రెండుసార్లు దున్ని ఎకరాకు 8-10 టన్నుల పశువుల ఎరువు వేసి 60 సెం.మీ దూరంలో బోదెలు చేయాలి.',
        mistakesToAvoidEn: 'Avoid cloddy soil; fine tilth is required for uniform seed depth.',
        mistakesToAvoidTe: 'మట్టి గడ్డలు లేకుండా మెత్తగా తయారు చేయాలి.',
        keyPracticesEn: ['Ensure proper field slope for quick drainage.'],
        keyPracticesTe: ['నీరు నిలవకుండా ఉండేలా వాలు చూసుకోవాలి.']
      },
      {
        stepNumber: 2,
        titleEn: 'Hybrid Seed Grading & Inspection',
        titleTe: '02 హైబ్రిడ్ విత్తన ఎంపిక (Seed Selection)',
        durationEn: 'Days 10 - 12',
        durationTe: '10 - 12 రోజులు',
        image: '/images/village_seeds_sprout.jpg',
        descriptionEn: 'Use 7-8 kg certified Pioneer hybrid seed per acre with >95% germination vitality.',
        descriptionTe: 'ఎకరాకు 7-8 కేజీల మేలైన హైబ్రిడ్ విత్తనాలను ఎంచుకోవాలి.',
        correctMethodEn: 'Check company seed tag for purity and physical damage. Sort out undersized or cracked kernels.',
        correctMethodTe: 'విరిగిన గింజలను తీసేసి మంచి లావు గింజలను ఎంచుకోవాలి.',
        mistakesToAvoidEn: 'Never use commercial grain harvested from previous year hybrid crop.',
        mistakesToAvoidTe: 'పాత పంట గింజలను తిరిగి విత్తనంగా వాడరాదు.',
        keyPracticesEn: ['Confirm lot validity date on packaging.'],
        keyPracticesTe: ['ప్యాకెట్‌పై గడువు తేదీని పరిశీలించాలి.']
      },
      {
        stepNumber: 3,
        titleEn: 'Seed Treatment against Fall Armyworm',
        titleTe: '03 కత్తెర పురుగు నివారణకు విత్తన శుద్ధి (Seed Treatment)',
        durationEn: 'Days 12 - 14',
        durationTe: '12 - 14 రోజులు',
        image: 'https://images.unsplash.com/photo-1505471768190-275e2ad7b3f9?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Treat seeds with Fortenza Duo (Cyantraniliprole) to safeguard against early FAW infestation.',
        descriptionTe: 'మొలక దశలో కత్తెర పురుగు ఆశించకుండా విత్తన శుద్ధి తప్పనిసరి.',
        correctMethodEn: 'Mix Cyantraniliprole 19.8% + Thiamethoxam 19.8% FS @ 6ml/kg seed with 10ml water. Coat evenly.',
        correctMethodTe: 'కిలో విత్తనానికి 6 మి.లీ మందును కలిపి సమంగా పూత పట్టించాలి.',
        mistakesToAvoidEn: 'Do not soak seeds in water for long hours.',
        mistakesToAvoidTe: 'విత్తనాలను ఎక్కువసేపు నీటిలో నానబెట్టరాదు.',
        keyPracticesEn: ['Dry treated seeds in shade for 30 minutes.'],
        keyPracticesTe: ['మందు కలిపిన విత్తనాలను నీడలో ఆరబెట్టాలి.']
      },
      {
        stepNumber: 4,
        titleEn: 'Row Sowing at 60x20 cm Spacing',
        titleTe: '04 విత్తనాలు విత్తుకోవడం (Sowing)',
        durationEn: 'Days 14 - 20',
        durationTe: '14 - 20 రోజులు',
        image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Sow seeds 4-5 cm deep at 60 cm between rows and 20 cm between plants (33,000 plants/acre).',
        descriptionTe: 'సాలుకి 60 సెం.మీ, మొక్కకి 20 సెం.మీ దూరంలో 4-5 సెం.మీ లోతులో విత్తాలి.',
        correctMethodEn: 'Place single seed on ridge side at 1/3rd height from top. Cover with loose soil and give light irrigation.',
        correctMethodTe: 'బోదె పక్కన పైనుండి మూడో వంతు ఎత్తులో విత్తనం పెట్టి తేలికగా నీరు పారించాలి.',
        mistakesToAvoidEn: 'Do not drop seeds in deep furrow bottoms where standing water causes seed rotting.',
        mistakesToAvoidTe: 'బోదె అడుగున నీరు నిలిచే చోట విత్తనాలు వేయకూడదు.',
        keyPracticesEn: ['Maintain uniform plant population.'],
        keyPracticesTe: ['మొక్కల సంఖ్య సరిగ్గా ఉండేలా చూడాలి.']
      },
      {
        stepNumber: 5,
        titleEn: 'Critical Irrigation at Tasseling & Silking',
        titleTe: '05 పూత & కండె దశలో నీటి యాజమాన్యం (Irrigation)',
        durationEn: 'Days 25 - 90',
        durationTe: '25 - 90 రోజులు',
        image: '/images/village_irrigation.jpg',
        descriptionEn: 'Ensure uninterrupted soil moisture during knee-high, tasseling, and milk-grain stages.',
        descriptionTe: 'పూత మరియు కండె పాలు పోసుకునే దశల్లో నీటి ఎద్దడి రానివ్వకూడదు.',
        correctMethodEn: 'Irrigate every 8-10 days depending on soil moisture. Ensure good drainage during rains.',
        correctMethodTe: 'నేల తేమను బట్టి ప్రతి 8-10 రోజులకు ఒక తడి ఇవ్వాలి.',
        mistakesToAvoidEn: 'Drying during silking causes barren unfertilized cobs.',
        mistakesToAvoidTe: 'కండె వచ్చే దశలో నీరు లేకపోతే గింజలు సరిగ్గా పట్టవు.',
        keyPracticesEn: ['Stop irrigation 10 days before harvest.'],
        keyPracticesTe: ['కోతకు 10 రోజుల ముందు నీటిని ఆపాలి.']
      },
      {
        stepNumber: 6,
        titleEn: 'Split Nitrogen & Potash Fertilizer',
        titleTe: '06 ఎరువుల సమతుల్య యాజమాన్యం (Fertilizers)',
        durationEn: 'Days 20 - 65',
        durationTe: '20 - 65 రోజులు',
        image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Apply full Phosphorus at sowing. Split Urea (80 kg N) at knee-high and tasseling stages.',
        descriptionTe: 'మొకాల్ల ఎత్తు దశలో మరియు పూత దశలో యూరియా, పొటాష్ ఎరువులను అందించాలి.',
        correctMethodEn: 'Apply basal 50 kg DAP + 20 kg MOP. Top dress Urea in 2 splits at 25 and 45 days after sowing.',
        correctMethodTe: 'దుక్కిలో డిఎపి మరియు పొటాష్ వేసి, 25 మరియు 45వ రోజుల్లో యూరియాను సమభాగాలుగా చల్లాలి.',
        mistakesToAvoidEn: 'Do not broadcast urea during dry spell without immediate irrigation.',
        mistakesToAvoidTe: 'నీటి తడి లేకుండా ఎరువులను చల్లకూడదు.',
        keyPracticesEn: ['Apply Zinc Sulphate @ 10kg/acre if pale leaf striping appears.'],
        keyPracticesTe: ['ఆకులు పాలిపోతే ఎకరాకు 10 కేజీల జింక్ సల్ఫేట్ వేయాలి.']
      },
      {
        stepNumber: 7,
        titleEn: 'Atrazine Herbicide Weed Control',
        titleTe: '07 కలుపు నివారణ (Weed Management)',
        durationEn: 'Days 1 - 30',
        durationTe: '1 - 30 రోజులు',
        image: '/images/village_crop_weeding.jpg',
        descriptionEn: 'Apply Atrazine 50% WP within 3 days of sowing to suppress weed germination.',
        descriptionTe: 'విత్తిన 3 రోజుల్లో అట్రాజిన్ కలుపు మందు చల్లాలి.',
        correctMethodEn: 'Spray Atrazine @ 1 kg/acre in 200L water onto moist soil surface using flat fan nozzle.',
        correctMethodTe: 'తేమ ఉన్నప్పుడు ఎకరాకు కిలో అట్రాజిన్ మందును 200 లీటర్ల నీటిలో కలిపి పిచికారీ చేయాలి.',
        mistakesToAvoidEn: 'Do not disturb soil surface for 15 days after spraying.',
        mistakesToAvoidTe: 'మందు కొట్టిన తర్వాత నేలను కదపరాదు.',
        keyPracticesEn: ['Follow with one manual hoeing at 30 days.'],
        keyPracticesTe: ['30వ రోజున ఒకసారి గొర్రు లేదా చేతితో కలుపు తీయించాలి.']
      },
      {
        stepNumber: 8,
        titleEn: 'Vigorous Growth & Tasseling Inspection',
        titleTe: '08 పంట ఎదుగుదల & కండె పరిశీలన (Crop Growth)',
        durationEn: 'Days 40 - 75',
        durationTe: '40 - 75 రోజులు',
        image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Inspect tassel emergence, silk development, and ear girth.',
        descriptionTe: 'మొక్కజొన్న కండె పొడవు, గింజల వరుసలను పరిశీలించాలి.',
        correctMethodEn: 'Confirm synchronized tasseling and silking for complete grain setting. Earth up rows at 40 days.',
        correctMethodTe: 'కండెలకు బలం చేకూరేలా 40వ రోజున మొక్క మొదళ్ళకు మట్టిని ఎగదోయాలి.',
        mistakesToAvoidEn: 'Do not allow stem borer damage at whorl stage.',
        mistakesToAvoidTe: 'సుడిలో పురుగులు చేరకుండా జాగ్రత్త వహించాలి.',
        keyPracticesEn: ['Check that lower leaves stay green.'],
        keyPracticesTe: ['కింది ఆకులు పచ్చగా ఉండేలా చూసుకోవాలి.']
      },
      {
        stepNumber: 9,
        titleEn: 'Turcicum Leaf Blight & Stem Rot',
        titleTe: '09 ఆకు ఎండు తెగులు నివారణ (Disease Control)',
        durationEn: 'Days 50 - 85',
        durationTe: '50 - 85 రోజులు',
        image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Control fungal leaf blight lesions that dry out functional leaves prematurely.',
        descriptionTe: 'ఆకులపై పొడవాటి మచ్చలు ఏర్పడే తెగులును అరికట్టాలి.',
        correctMethodEn: 'Spray Mancozeb 75% WP @ 2.5g/L or Azoxystrobin @ 1ml/L at initial symptom onset.',
        correctMethodTe: 'లక్షణాలు కనిపించగానే లీటరు నీటికి 2.5 గ్రాముల మాంకోజెబ్ కలిపి పిచికారీ చేయాలి.',
        mistakesToAvoidEn: 'Do not delay spraying until entire canopy dries up.',
        mistakesToAvoidTe: 'ఆకులన్నీ ఎండిపోయే వరకు వేచి ఉండకూడదు.',
        keyPracticesEn: ['Spray lower leaves thoroughly.'],
        keyPracticesTe: ['కింది ఆకులు బాగా తడిసేలా పిచికారీ చేయాలి.']
      },
      {
        stepNumber: 10,
        titleEn: 'Fall Armyworm (FAW) Spraying in Whorl',
        titleTe: '10 కత్తెర పురుగు నివారణ (Pest Control)',
        durationEn: 'Days 20 - 70',
        durationTe: '20 - 70 రోజులు',
        image: '/images/village_knapsack_spray.jpg',
        descriptionEn: 'Control Fall Armyworm larvae inside central leaf whorls before they bore into cobs.',
        descriptionTe: 'సుడిలో దాగి ఉండే కత్తెర పురుగు నివారణకు సరైన పిచికారీ చేయాలి.',
        correctMethodEn: 'Direct spray into central leaf whorls with Emamectin Benzoate 5% SG @ 0.4g/L or Spinetoram 11.7% SC @ 0.5ml/L.',
        correctMethodTe: 'మొక్క సుడిలోకి మందు ద్రావణం చేరేలా ఎమామెక్టిన్ బెంజోయేట్ 0.4 గ్రాములు కలిపి పిచికారీ చేయాలి.',
        mistakesToAvoidEn: 'Do not spray overhead casually; nozzle must be directed straight into whorls.',
        mistakesToAvoidTe: 'పైపైనే కొట్టకూడదు, సుడి లోపలికి మందు వెళ్ళేలా కొట్టాలి.',
        keyPracticesEn: ['Drop sand mixed with neem powder into whorls.'],
        keyPracticesTe: ['వేప పిండి కలిపిన ఇసుకను సుడిలో వేస్తే పురుగు నశిస్తుంది.']
      },
      {
        stepNumber: 11,
        titleEn: 'Harvesting Dry Golden Corn Cobs',
        titleTe: '11 మొక్కజొన్న కండెల కోత (Harvesting)',
        durationEn: 'Days 100 - 110',
        durationTe: '100 - 110 రోజులు',
        image: '/images/maize_cob_field.jpg',
        descriptionEn: 'Harvest when outer husks dry to papery straw color and black layer forms at kernel base.',
        descriptionTe: 'కండె పొట్టు ఎండిపోయి, గింజ మొదట్లో నల్లటి చుక్క ఏర్పడినప్పుడు కోత కోయాలి.',
        correctMethodEn: 'Snap cobs from stalks by pulling downwards. De-husk cobs and discard spoiled tips.',
        correctMethodTe: 'కండెలను కోసి పొట్టు తీసి శుభ్రపరచాలి.',
        mistakesToAvoidEn: 'Do not harvest prematurely when kernels are milky; this shrinks grains upon drying.',
        mistakesToAvoidTe: 'పాలు పోసుకునే దశలో కోయరాదు, గింజలు బరువు రావు.',
        keyPracticesEn: ['Stalks can be used as green cattle fodder.'],
        keyPracticesTe: ['మొక్కల కాండాలను పశువుల మేతగా వాడుకోవచ్చు.']
      },
      {
        stepNumber: 12,
        titleEn: 'Shelling, Sun-Drying & Poultry Mill Sale',
        titleTe: '12 గింజలు ఒలవడం, ఎండబెట్టడం & అమ్మకం (Post-Harvest)',
        durationEn: 'Days 110 - 120',
        durationTe: '110 - 120 రోజులు',
        image: '/images/village_harvest_dry.jpg',
        descriptionEn: 'Sun dry cobs, shell using tractor power sheller, dry grain to 12% moisture, and sell directly to feed mills.',
        descriptionTe: 'గింజలను 12% తేమకు ఎండబెట్టి పౌల్ట్రీ ఫీడ్ మరియు స్టార్చ్ మిల్లులకు నేరుగా అమ్మాలి.',
        correctMethodEn: 'Sun dry cobs for 3-4 days before shelling. Dry grain on tarpaulins to 12% moisture. Pack in 50 kg bags. Use this platform to connect with bulk poultry feed buyers.',
        correctMethodTe: 'కండెల నుండి గింజలను తీసి తార్పాలిన్లపై 12% తేమ వచ్చేలా ఎండబెట్టి 50 కేజీల బస్తాలలో నింపి మంచి ధరకు అమ్మండి.',
        mistakesToAvoidEn: 'Do not store grain at >14% moisture; Aspergillus fungus produces poisonous aflatoxins.',
        mistakesToAvoidTe: 'తేమ ఎక్కువగా ఉన్నప్పుడు నిల్వ చేస్తే బూజు పట్టి ధర పడిపోతుంది.',
        keyPracticesEn: ['Check daily mandi and mill procurement rates in the app.'],
        keyPracticesTe: ['యాప్‌లో మిల్లుల కొనుగోలు ధరలను పరిశీలించండి.']
      }
    ]
  },

  // -------------------------------------------------------------
  // 5. GROUNDNUT / PEANUT (వేరుశనగ) - Kadiri 6 & Varieties
  // -------------------------------------------------------------
  'gn_kadiri_6': {
    cropId: 'groundnut',
    varietyId: 'gn_kadiri_6',
    cropNameEn: 'Groundnut / Peanut',
    cropNameTe: 'వేరుశనగ',
    varietyName: 'Kadiri 6 (K6)',
    totalDurationDays: 105,
    idealSoilEn: 'Well-drained sandy loams, red sandy soils, and friable light loams (pH 6.0 - 7.5)',
    idealSoilTe: 'తేలికపాటి ఇసుక దుబ్బ లేదా ఎర్ర నేలలు (pH 6.0 - 7.5)',
    waterRequirementEn: '400 - 500 mm with critical irrigation at pegging and pod development',
    waterRequirementTe: '400 - 500 మి.మీ నీటి సరఫరా',
    expectedYieldPerAcreEn: '14 - 18 Quintals / Acre Dry Pods',
    expectedYieldPerAcreTe: 'ఎకరాకు 14 - 18 క్వింటాళ్ళ కాయల దిగుబడి',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Land Preparation to Friable Tilth',
        titleTe: '01 నేల సిద్ధం చేయడం (Land Prep)',
        durationEn: 'Days 1 - 10',
        durationTe: '1 - 10 రోజులు',
        image: '/images/village_land_prep.jpg',
        descriptionEn: 'Plough soil to a loose, friable tilth to ensure easy peg penetration later.',
        descriptionTe: 'ఊడలు భూమిలోకి సులభంగా దిగడానికి నేలను మెత్తగా గుల్లబారేలా దున్నాలి.',
        correctMethodEn: 'Plough 2-3 times with cultivator followed by rotavator. Incorporate 5 tons FYM/acre to enhance organic soil porosity.',
        correctMethodTe: 'రెండు మూడు సార్లు దున్ని ఎకరాకు 5 టన్నుల పశువుల ఎరువు వేసి నేలను మెత్తగా చేయాలి.',
        mistakesToAvoidEn: 'Do not prepare land when soggy; heavy compaction prevents subterranean pod development.',
        mistakesToAvoidTe: 'నేల తేమగా ఉన్నప్పుడు దున్నరాదు, భూమి గట్టిపడి కాయలు ఊరవు.',
        keyPracticesEn: ['Apply 200 kg gypsum per acre at land prep to supply sulfur and calcium.'],
        keyPracticesTe: ['దుక్కిలో ఎకరాకు 200 కేజీల జిప్సం వేయాలి.']
      },
      {
        stepNumber: 2,
        titleEn: 'Bold Seed Kernel Selection',
        titleTe: '02 ముదురు గింజల ఎంపిక (Seed Selection)',
        durationEn: 'Days 10 - 12',
        durationTe: '10 - 12 రోజులు',
        image: '/images/village_seeds_sprout.jpg',
        descriptionEn: 'Select 40-45 kg bold, plump Kadiri 6 kernels per acre with intact seed coat.',
        descriptionTe: 'ఎకరాకు 40-45 కేజీల నాణ్యమైన కదిరి 6 పప్పును ఎంచుకోవాలి.',
        correctMethodEn: 'Shell pods gently by hand or rubber pad sheller. Remove shriveled, cracked, or discolored kernels.',
        correctMethodTe: 'పైపొట్టు దెబ్బతినకుండా పప్పును ఒలిచి, ముడతలు లేని లావు గింజలను ఎంచుకోవాలి.',
        mistakesToAvoidEn: 'Never use mechanically bruised kernels with broken testas; they fail to germinate.',
        mistakesToAvoidTe: 'గాయపడిన లేదా పగిలిన గింజలను విత్తనంగా వాడరాదు.',
        keyPracticesEn: ['Ensure seed germination test exceeds 85%.'],
        keyPracticesTe: ['మొలక శాతం 85% ఉండేలా చూసుకోవాలి.']
      },
      {
        stepNumber: 3,
        titleEn: 'Rhizobium & Fungicide Inoculation',
        titleTe: '03 విత్తన శుద్ధి & రైజోబియం (Seed Treatment)',
        durationEn: 'Days 12 - 14',
        durationTe: '12 - 14 రోజులు',
        image: 'https://images.unsplash.com/photo-1589923188651-268a9765e432?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Treat with Mancozeb to prevent collar rot, followed by Rhizobium culture for root nitrogen fixation.',
        descriptionTe: 'మొదలు కుళ్ళు రాకుండా మందులతో విత్తన శుద్ధి మరియు రైజోబియం కలపాలి.',
        correctMethodEn: 'First coat kernels with Mancozeb @ 3g/kg seed. Allow to dry. Then mix with Rhizobium bio-fertilizer (200g/acre) using jaggery solution.',
        correctMethodTe: 'మొదట కిలో పప్పుకు 3 గ్రాముల మాంకోజెబ్ కలిపి ఆరనివ్వాలి. ఆపై రైజోబియం కల్చర్‌ను బెల్లం పాకంతో కలపాలి.',
        mistakesToAvoidEn: 'Do not mix chemical fungicide and bio-fertilizer at the exact same moment.',
        mistakesToAvoidTe: 'రసాయన మందును మరియు జీవన ఎరువును ఒకేసారి కలపరాదు.',
        keyPracticesEn: ['Sow treated seeds within 6 hours of inoculation.'],
        keyPracticesTe: ['శుద్ధి చేసిన 6 గంటల్లోపే విత్తనాలు విత్తుకోవాలి.']
      },
      {
        stepNumber: 4,
        titleEn: 'Sowing by Seed Drill (Seed Putting)',
        titleTe: '04 విత్తనాలు విత్తుకోవడం (Sowing / Seed Drill)',
        durationEn: 'Days 14 - 18',
        durationTe: '14 - 18 రోజులు',
        image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Sow at 30 cm between rows and 10 cm between plants at 5 cm optimum depth.',
        descriptionTe: 'సాలుకి 30 సెం.మీ, మొక్కకి 10 సెం.మీ దూరంలో 5 సెం.మీ లోతులో గొర్రుతో విత్తాలి.',
        correctMethodEn: 'Use a mechanical seed drill or hand dibbler to deposit single seeds into moist soil. Cover lightly with blade plank.',
        correctMethodTe: 'తేమ ఉన్నప్పుడు గొర్రుతో విత్తనాలు వేసి పలక తోలి కప్పాలి.',
        mistakesToAvoidEn: 'Sowing shallower than 3 cm leaves seeds vulnerable to crows and squirrels.',
        mistakesToAvoidTe: 'పైపైన వేస్తే పక్షులు, ఉడుతలు విత్తనాలను తినేస్తాయి.',
        keyPracticesEn: ['Ensure soil has adequate moisture at sowing.'],
        keyPracticesTe: ['పదును ఉన్నప్పుడు మాత్రమే విత్తాలి.']
      },
      {
        stepNumber: 5,
        titleEn: 'Irrigation at Pegging & Pod Growth',
        titleTe: '05 ఊడలు దిగే దశలో నీటి తడులు (Irrigation)',
        durationEn: 'Days 25 - 85',
        durationTe: '25 - 85 రోజులు',
        image: '/images/village_irrigation.jpg',
        descriptionEn: 'Ensure uninterrupted soil moisture during peg penetration (35-50 days) and pod development (50-80 days).',
        descriptionTe: 'ఊడలు దిగే దశలో మరియు కాయ ఊరే దశలో తగినంత తేమ తప్పనిసరి.',
        correctMethodEn: 'Provide light irrigations every 7-10 days. Soft, moist soil is vital for pegs to enter easily and form large pods.',
        correctMethodTe: 'ఊడలు సులువుగా నేలలోకి దిగడానికి నేల మెత్తగా ఉండేలా తేలికపాటి తడులు ఇవ్వాలి.',
        mistakesToAvoidEn: 'Water stress at pegging causes blind pods (empty shells without nuts).',
        mistakesToAvoidTe: 'ఊడల దశలో నీటి ఎద్దడి వస్తే గింజ లేని తాలు కాయలు వస్తాయి.',
        keyPracticesEn: ['Sprinkler irrigation works excellently for groundnut.'],
        keyPracticesTe: ['స్ప్రింక్లర్ల ద్వారా నీరు ఇస్తే కాయలు బాగా దిగుతాయి.']
      },
      {
        stepNumber: 6,
        titleEn: 'Gypsum Application at 40-45 Days',
        titleTe: '06 జిప్సం వేయడం & కాల్షియం పోషణ (Gypsum Application)',
        durationEn: 'Days 40 - 45',
        durationTe: '40 - 45 రోజులు',
        image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Broadcast 200 kg Gypsum per acre around root zones at flowering to supply essential calcium.',
        descriptionTe: 'పూత దశలో ఎకరాకు 200 కేజీల జిప్సం వేసి మట్టిలో కలపాలి.',
        correctMethodEn: 'Broadcast Gypsum on moist soil near plants and incorporate with a light intercultivation hoe. Calcium directly fills and hardens pod shells.',
        correctMethodTe: 'మొక్కల మొదళ్ళ దగ్గర జిప్సం వేసి తేలికగా మట్టితో కప్పాలి. ఇది కాయ గట్టిపడటానికి ఎంతో అవసరం.',
        mistakesToAvoidEn: 'Skipping gypsum results in "pops" (empty black pods without kernel).',
        mistakesToAvoidTe: 'జిప్సం వేయకపోతే కాయలు లోపల గింజ లేకుండా తాలుగా మారతాయి.',
        keyPracticesEn: ['Ensure soil is moist when applying gypsum.'],
        keyPracticesTe: ['నేలలో తేమ ఉన్నప్పుడు మాత్రమే జిప్సం వేయాలి.']
      },
      {
        stepNumber: 7,
        titleEn: 'Intercultivation & Earthing Up',
        titleTe: '07 అంతరకృషి & కలుపు తొలగింపు (Weeding)',
        durationEn: 'Days 20 - 35',
        durationTe: '20 - 35 రోజులు',
        image: '/images/village_crop_weeding.jpg',
        descriptionEn: 'Conduct 2 hoeings at 20 and 35 days to destroy weeds and loosen soil around roots.',
        descriptionTe: '20 మరియు 35వ రోజుల్లో అంతరకృషి చేసి నేలను గుల్లబారేలా చేయాలి.',
        correctMethodEn: 'Run blade harrow between rows at 20 days. Perform hand weeding at 35 days before mass pegging begins.',
        correctMethodTe: 'ఊడలు దిగడానికి ముందే దంతె తోలి కలుపును శుభ్రం చేయాలి.',
        mistakesToAvoidEn: 'Strict rule: NEVER disturb soil or weed mechanically after 45 days, as it snaps entering pegs and destroys yield.',
        mistakesToAvoidTe: '45 రోజుల తర్వాత నేలను కదపరాదు, ఊడలు తెగిపోయి తీవ్ర నష్టం జరుగుతుంది.',
        keyPracticesEn: ['Finish all hoeing before 40 days.'],
        keyPracticesTe: ['40 రోజుల లోపే అన్ని కలుపు పనులు పూర్తి చేయాలి.']
      },
      {
        stepNumber: 8,
        titleEn: 'Peg Penetration & Canopy Monitoring',
        titleTe: '08 ఊడలు దిగడం & పంట ఎదుగుదల (Peg Penetration)',
        durationEn: 'Days 45 - 75',
        durationTe: '45 - 75 రోజులు',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Monitor healthy green canopy and ensure hundreds of pegs are actively entering soil.',
        descriptionTe: 'ఊడలు నేలలోకి సరిగ్గా దిగుతున్నాయా లేదా పరిశీలించాలి.',
        correctMethodEn: 'Carefully lift a plant edge to verify peg density and young pod swelling.',
        correctMethodTe: 'పొలంలో అక్కడక్కడా మొక్కలను పరిశీలించి కాయలు కడుతున్న తీరును చూడాలి.',
        mistakesToAvoidEn: 'Do not walk heavily inside the field during active pegging.',
        mistakesToAvoidTe: 'ఊడలు దిగే సమయంలో పొలంలో ఎక్కువగా తిరగకూడదు.',
        keyPracticesEn: ['Maintain gentle moisture.'],
        keyPracticesTe: ['తేలికపాటి తేమను నిరంతరం కాపాడాలి.']
      },
      {
        stepNumber: 9,
        titleEn: 'Tikka Leaf Spot & Rust Management',
        titleTe: '09 తిక్కా ఆకుమచ్చ & తుప్పు తెగులు (Disease Control)',
        durationEn: 'Days 55 - 85',
        durationTe: '55 - 85 రోజులు',
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&q=80&w=1000',
        descriptionEn: 'Protect leaves from circular dark brown Tikka spots with yellow halos.',
        descriptionTe: 'ఆకులపై గోధుమ రంగు మచ్చలు వచ్చే తిక్కా తెగులును అరికట్టాలి.',
        correctMethodEn: 'Spray Carbendazim 12% + Mancozeb 63% WP (Saaf) @ 2g/L or Tebuconazole @ 1ml/L at first appearance of leaf spots.',
        correctMethodTe: 'మచ్చలు కనిపించగానే లీటరు నీటికి 2 గ్రాముల సాఫ్ మందును పిచికారీ చేయాలి.',
        mistakesToAvoidEn: 'Do not allow severe defoliation which starves ripening nuts.',
        mistakesToAvoidTe: 'ఆకులు రాలిపోయే వరకు నిర్లక్ష్యం చేయరాదు.',
        keyPracticesEn: ['Spray underside of leaves thoroughly.'],
        keyPracticesTe: ['ఆకుల అడుగు భాగం బాగా తడిసేలా కొట్టాలి.']
      },
      {
        stepNumber: 10,
        titleEn: 'Spodoptera Caterpillar Spraying',
        titleTe: '10 లద్దె పురుగు నివారణ (Pest Control)',
        durationEn: 'Days 50 - 80',
        durationTe: '50 - 80 రోజులు',
        image: '/images/village_knapsack_spray.jpg',
        descriptionEn: 'Control defoliating caterpillars (Spodoptera litura) and leaf miners.',
        descriptionTe: 'ఆకులను తినే లద్దె పురుగు మరియు ఆకుమచ్చ పురుగులను నివారించాలి.',
        correctMethodEn: 'Spray Novaluron 10% EC @ 1ml/L or Chlorantraniliprole 18.5% SC @ 0.3ml/L in evening hours.',
        correctMethodTe: 'సాయంత్రం వేళల్లో నోవాల్యూరాన్ లేదా కోరాజెన్ పిచికారీ చేయాలి.',
        mistakesToAvoidEn: 'Do not spray during daytime heat when caterpillars hide in soil.',
        mistakesToAvoidTe: 'ఎండ వేళల్లో పురుగులు నేలలో దాగుంటాయి కాబట్టి సాయంత్రం మాత్రమే కొట్టాలి.',
        keyPracticesEn: ['Use pheromone traps to detect moth emergence.'],
        keyPracticesTe: ['లింగ ఆకర్షణ బుట్టలతో పురుగు ఉనికిని గమనించాలి.']
      },
      {
        stepNumber: 11,
        titleEn: 'Harvesting & Pod Stripping at Maturity',
        titleTe: '11 వేరుశనగ పంట కోత & కాయలు తెంపడం (Harvesting)',
        durationEn: 'Days 95 - 105',
        durationTe: '95 - 105 రోజులు',
        image: '/images/groundnut_harvest_pods.jpg',
        descriptionEn: 'Harvest when 80% pods have prominent net venation and inner shell turns dark brownish.',
        descriptionTe: 'కాయ లోపలి పొర నల్లబడి, పైభాగం గట్టిపడినప్పుడు మొక్కలను పీకాలి.',
        correctMethodEn: 'Give one light irrigation 2 days before pulling to loosen soil. Pull vines smoothly so pods don’t break off underground. Strip pods using pod threshers.',
        correctMethodTe: 'నేల తేలికగా ఉండేందుకు రెండు రోజుల ముందు తేలికపాటి తడి ఇచ్చి మొక్కలను పీకి కాయలను వేరు చేయాలి.',
        mistakesToAvoidEn: 'Pulling in hard bone-dry soil leaves 30% of pods snapped underground.',
        mistakesToAvoidTe: 'ఎండిపోయిన గట్టి నేలలో పీకితే కాయలు భూమిలోనే తెగిపోతాయి.',
        keyPracticesEn: ['Dry vines provide nutritious cattle feed.'],
        keyPracticesTe: ['వేరుశనగ చెత్త పశువులకు మంచి బలమైన మేత.']
      },
      {
        stepNumber: 12,
        titleEn: 'Pod Sun-Drying & Oil Mill Trade',
        titleTe: '12 కాయలు ఎండబెట్టడం & మిల్లులకు అమ్మకం (Post-Harvest)',
        durationEn: 'Days 105 - 115',
        durationTe: '105 - 115 రోజులు',
        image: '/images/village_harvest_dry.jpg',
        descriptionEn: 'Sun-dry stripped pods on tarpaulins until moisture drops to 8-9% (kernels rattle when shaken).',
        descriptionTe: 'కాయలను కదిలిస్తే గింజలు గలగలలాడేలా 8% తేమ వచ్చే వరకు ఎండబెట్టి మంచి ధరకు విక్రయించాలి.',
        correctMethodEn: 'Spread pods thinly in sun for 5-7 days. Rake twice daily. When nuts rattle inside shell, pack into clean gunny bags. Use the app to sell directly to oil expellers and wholesale traders.',
        correctMethodTe: 'తార్పాలిన్లపై 5-7 రోజులు ఎండబెట్టి, కాయలు గలగలలాడాక 40 కేజీల బస్తాలలో నింపి యాప్‌లోని కొనుగోలుదారులకు అత్యధిక ధరకు అమ్మండి.',
        mistakesToAvoidEn: 'Do not heap damp pods in dark rooms; warm humidity breeds Aspergillus flavus fungus.',
        mistakesToAvoidTe: 'తడి కాయలను కుప్పలుగా వేయరాదు, బూజు పట్టి విషపదార్థాలు చేరతాయి.',
        keyPracticesEn: ['Store bags on wooden planks in dry aerated rooms.'],
        keyPracticesTe: ['చెక్క పలకలపై మాత్రమే నిల్వ చేయాలి.']
      }
    ]
  }
};

// Aliases for other varieties to ensure EVERY selected variety and crop displays complete, tailored guides!
mockFarmingGuides['rice_samasur'] = {
  ...mockFarmingGuides['rice_1001'],
  varietyId: 'rice_samasur',
  varietyName: 'BPT 5204 (Samba Mahsuri)',
  totalDurationDays: 145,
  expectedYieldPerAcreEn: '26 - 32 Quintals / Acre Premium Fine Grain',
  expectedYieldPerAcreTe: 'ఎకరాకు 26 - 32 క్వింటాళ్ళ ప్రీమియం సన్న బియ్యం దిగుబడి'
};

mockFarmingGuides['rice_rnr'] = {
  ...mockFarmingGuides['rice_1001'],
  varietyId: 'rice_rnr',
  varietyName: 'RNR 15048 (Telangana Sona)',
  totalDurationDays: 125,
  expectedYieldPerAcreEn: '25 - 30 Quintals / Acre Low-GI Super Fine',
  expectedYieldPerAcreTe: 'ఎకరాకు 25 - 30 క్వింటాళ్ళ షుగర్-ఫ్రీ సన్న బియ్యం'
};

mockFarmingGuides['rice_hmt'] = {
  ...mockFarmingGuides['rice_1001'],
  varietyId: 'rice_hmt',
  varietyName: 'HMT Sona',
  totalDurationDays: 130
};

mockFarmingGuides['chilli_guntur_red'] = {
  ...mockFarmingGuides['chilli_teja'],
  varietyId: 'chilli_guntur_red',
  varietyName: 'Guntur Red 334',
  totalDurationDays: 150
};

mockFarmingGuides['chilli_byadgi'] = {
  ...mockFarmingGuides['chilli_teja'],
  varietyId: 'chilli_byadgi',
  varietyName: 'Byadgi Type / Syngenta 5531',
  totalDurationDays: 155
};

mockFarmingGuides['cotton_hybrid_dch'] = {
  ...mockFarmingGuides['cotton_bg2'],
  varietyId: 'cotton_hybrid_dch',
  varietyName: 'DCH 32 Extra Long Staple',
  totalDurationDays: 180
};

mockFarmingGuides['maize_sweet_corn'] = {
  ...mockFarmingGuides['maize_pioneer'],
  varietyId: 'maize_sweet_corn',
  varietyName: 'Sugar 75 Sweet Corn',
  totalDurationDays: 85
};

mockFarmingGuides['gn_dharani'] = {
  ...mockFarmingGuides['gn_kadiri_6'],
  varietyId: 'gn_dharani',
  varietyName: 'TCGS 1503 (Dharani)',
  totalDurationDays: 115
};

// Direct Crop ID mappings so selecting any crop immediately retrieves its native guide
mockFarmingGuides['rice'] = mockFarmingGuides['rice_1001'];
mockFarmingGuides['chilli'] = mockFarmingGuides['chilli_teja'];
mockFarmingGuides['cotton'] = mockFarmingGuides['cotton_bg2'];
mockFarmingGuides['maize'] = mockFarmingGuides['maize_pioneer'];
mockFarmingGuides['groundnut'] = mockFarmingGuides['gn_kadiri_6'];

// Composite cropId_varietyId mappings so key lookups like `${cropId}_${varietyId}` succeed 100%
mockFarmingGuides['rice_rice_1001'] = mockFarmingGuides['rice_1001'];
mockFarmingGuides['rice_rice_samasur'] = mockFarmingGuides['rice_samasur'];
mockFarmingGuides['rice_rice_rnr'] = mockFarmingGuides['rice_rnr'];
mockFarmingGuides['rice_rice_hmt'] = mockFarmingGuides['rice_hmt'];

mockFarmingGuides['chilli_chilli_teja'] = mockFarmingGuides['chilli_teja'];
mockFarmingGuides['chilli_chilli_guntur_red'] = mockFarmingGuides['chilli_guntur_red'];
mockFarmingGuides['chilli_chilli_byadgi'] = mockFarmingGuides['chilli_byadgi'];

mockFarmingGuides['cotton_cotton_bg2'] = mockFarmingGuides['cotton_bg2'];
mockFarmingGuides['cotton_cotton_hybrid_dch'] = mockFarmingGuides['cotton_hybrid_dch'];

mockFarmingGuides['maize_maize_pioneer'] = mockFarmingGuides['maize_pioneer'];
mockFarmingGuides['maize_maize_sweet_corn'] = mockFarmingGuides['maize_sweet_corn'];

mockFarmingGuides['groundnut_gn_kadiri_6'] = mockFarmingGuides['gn_kadiri_6'];
mockFarmingGuides['groundnut_gn_dharani'] = mockFarmingGuides['gn_dharani'];
mockFarmingGuides['groundnut_groundnut_k6'] = mockFarmingGuides['gn_kadiri_6'];

/**
 * Universal helper that reliably retrieves the correct CropFarmingGuide
 * regardless of whether lookup is requested by cropId, varietyId, or composite key.
 */
export function getFarmingGuide(cropId?: string, varietyId?: string): CropFarmingGuide {
  // 1. Direct match by exact varietyId
  if (varietyId && mockFarmingGuides[varietyId]) {
    return mockFarmingGuides[varietyId];
  }
  // 2. Composite key cropId_varietyId
  if (cropId && varietyId && mockFarmingGuides[`${cropId}_${varietyId}`]) {
    return mockFarmingGuides[`${cropId}_${varietyId}`];
  }
  // 3. Fallback based on cropId
  if (cropId) {
    if (cropId === 'chilli') return mockFarmingGuides['chilli_teja'];
    if (cropId === 'cotton') return mockFarmingGuides['cotton_bg2'];
    if (cropId === 'maize') return mockFarmingGuides['maize_pioneer'];
    if (cropId === 'groundnut') return mockFarmingGuides['gn_kadiri_6'];
    if (cropId === 'rice') return mockFarmingGuides['rice_1001'];
    if (mockFarmingGuides[cropId]) return mockFarmingGuides[cropId];
  }
  // 4. Substring inference on varietyId
  if (varietyId) {
    if (varietyId.includes('chilli')) return mockFarmingGuides['chilli_teja'];
    if (varietyId.includes('cotton')) return mockFarmingGuides['cotton_bg2'];
    if (varietyId.includes('maize') || varietyId.includes('corn')) return mockFarmingGuides['maize_pioneer'];
    if (varietyId.includes('gn') || varietyId.includes('groundnut')) return mockFarmingGuides['gn_kadiri_6'];
    if (varietyId.includes('rice')) return mockFarmingGuides['rice_1001'];
  }
  return mockFarmingGuides['rice_1001'];
}

