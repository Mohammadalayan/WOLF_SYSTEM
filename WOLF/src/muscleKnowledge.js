// WOLF Muscle Guide knowledge base
// Keys use the model's `base`, so left/right structures share the same entry.

const ex = (id, name, arabicName, sets, reps, instructions, instructionsAr, primaryMuscles, secondaryMuscles = []) => ({
  id, name, arabicName, level: "Beginner", sets, reps, instructions, instructionsAr, primaryMuscles, secondaryMuscles
});

const gym = {
  rectus_abdominis: {
    commonName: "Rectus Abdominis", arabicName: "العضلة المستقيمة البطنية", category: "Core", region: "Front of abdomen",
    overview: "The main visible abdominal muscle. It flexes the trunk and helps resist unwanted spinal movement.", overviewAr: "العضلة الأمامية الرئيسية للبطن؛ تثني الجذع وتساعد على تثبيت العمود الفقري.",
    functions: ["Trunk flexion", "Trunk stabilization"], functionsAr: ["ثني الجذع", "تثبيت الجذع"], recoveryHours: [24, 48], weeklyFrequency: "2–4 sessions", restBetweenSetsSeconds: [60, 120],
    exercises: [ex("cable-crunch", "Cable Crunch", "كرنش كيبل", 3, "10–15", ["Kneel facing the cable.", "Curl ribs toward pelvis without pulling with arms.", "Return slowly."], ["اركع أمام الكيبل.", "قرّب الأضلاع من الحوض بثني الجذع.", "ارجع ببطء."], ["Rectus Abdominis"], ["Obliques"]), ex("reverse-crunch", "Reverse Crunch", "كرنش عكسي", 3, "10–15", ["Lie on your back with knees bent.", "Curl pelvis gently off the floor.", "Lower without swinging."], ["استلقِ مع ثني الركبتين.", "ارفع الحوض قليلاً عن الأرض.", "أنزل من دون تأرجح."], ["Rectus Abdominis"])],
    trainingNotes: "Train with controlled flexion and anti-extension. Ab exercises do not selectively burn belly fat.", progressTracking: "Track clean reps, resistance, range and control."
  },
  external_oblique: {
    commonName: "External Oblique", arabicName: "المائلة الخارجية", category: "Core", region: "Sides of abdomen",
    overview: "Rotates and side-bends the trunk and helps brace the abdomen.", overviewAr: "تدوّر الجذع وتثنيه جانبياً وتساعد على تثبيت البطن.", functions: ["Trunk rotation", "Lateral flexion", "Abdominal bracing"], functionsAr: ["تدوير الجذع", "الثني الجانبي", "تثبيت البطن"], recoveryHours: [24, 48], weeklyFrequency: "2–3 sessions", restBetweenSetsSeconds: [60, 120],
    exercises: [ex("pallof-press", "Pallof Press", "بالوف برس", 3, "10–15 each side", ["Stand sideways to cable.", "Press hands forward while resisting rotation.", "Repeat both sides."], ["قف جانبياً أمام الكيبل.", "ادفع يديك للأمام وقاوم دوران الجذع.", "كرر للجهتين."], ["Obliques"], ["Transversus Abdominis"])],
    trainingNotes: "Use controlled rotation and anti-rotation. Avoid heavily loaded twisting if it causes back pain.", progressTracking: "Track resistance and symmetrical trunk control."
  },
  internal_oblique: { commonName: "Internal Oblique", arabicName: "المائلة الداخلية", category: "Core", region: "Deep sides of abdomen", overview: "A deep abdominal muscle that assists trunk rotation, side-bending and abdominal pressure control.", overviewAr: "عضلة عميقة تساعد على تدوير الجذع وثنيه جانبياً والتحكم بضغط البطن.", functions: ["Trunk rotation", "Lateral flexion", "Abdominal compression"], functionsAr: ["تدوير الجذع", "الثني الجانبي", "ضغط البطن"], recoveryHours: [24, 48], weeklyFrequency: "2–3 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("pallof-press-internal", "Pallof Press", "بالوف برس", 3, "10–15 each side", ["Stand sideways to resistance.", "Press forward and resist rotation.", "Keep ribs stacked over pelvis."], ["قف جانبياً أمام المقاومة.", "ادفع للأمام وقاوم الدوران.", "حافظ على ثبات الجذع."], ["Internal Obliques"], ["External Obliques"])], trainingNotes: "Usually trained with the external obliques and deeper core muscles.", progressTracking: "Track Pallof press resistance and control." },
  transversus_abdominis: { commonName: "Transversus Abdominis", arabicName: "المستعرضة البطنية", category: "Deep Core", region: "Deep abdominal wall", overview: "The deepest broad abdominal muscle. It helps create abdominal tension and stabilize the trunk.", overviewAr: "أعمق عضلات جدار البطن؛ تساعد على شدّ البطن وتثبيت الجذع.", functions: ["Abdominal bracing", "Trunk stabilization"], functionsAr: ["شدّ البطن", "تثبيت الجذع"], recoveryHours: [24, 48], weeklyFrequency: "2–4 sessions", restBetweenSetsSeconds: [45, 90], exercises: [ex("dead-bug", "Dead Bug", "ديد باغ", 3, "8–12 each side", ["Lie on your back with arms up and knees bent.", "Brace and extend opposite arm and leg.", "Keep lower back controlled."], ["استلقِ وارفع الذراعين مع ثني الركبتين.", "شدّ الوسط ومدّ الذراع والساق المعاكستين.", "حافظ على ثبات أسفل الظهر."], ["Deep Core"], ["Rectus Abdominis"])], trainingNotes: "Use dead bugs, bird dogs, carries and Pallof presses; coordinate breathing with bracing.", progressTracking: "Track controlled reps and breathing without excessive breath-holding." },
  latissimus_dorsi: { commonName: "Latissimus Dorsi", arabicName: "الظهرية العريضة", category: "Back", region: "Sides of mid and lower back", overview: "A large back muscle that pulls the upper arm down and toward the body, contributing to a V-shaped back.", overviewAr: "عضلة كبيرة تسحب الذراع للأسفل وباتجاه الجسم وتساهم بعرض الظهر وشكل V.", functions: ["Shoulder extension", "Shoulder adduction", "Internal rotation assistance"], functionsAr: ["مدّ الكتف", "تقريب الذراع", "المساعدة في التدوير الداخلي"], recoveryHours: [48, 72], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [120, 180], exercises: [ex("lat-pulldown", "Lat Pulldown", "سحب علوي", 3, "8–12", ["Grip bar slightly wider than shoulders.", "Pull elbows down toward sides.", "Return slowly."], ["امسك البار أعرض قليلاً من الكتفين.", "اسحب المرفقين للأسفل.", "ارجع ببطء."], ["Latissimus Dorsi"], ["Biceps", "Teres Major"]), ex("chest-supported-row", "Chest-Supported Row", "تجديف مع إسناد الصدر", 3, "8–12", ["Keep chest supported.", "Pull elbows back without shrugging.", "Lower with control."], ["اسند صدرك على المقعد.", "اسحب المرفقين للخلف من دون رفع الكتفين.", "أنزل بتحكم."], ["Lats"], ["Biceps", "Rear Deltoids"])], trainingNotes: "Combine vertical pulls and rows. Avoid turning each rep into a shrug or torso swing.", progressTracking: "Track pulldown, pull-up and row performance with consistent range." },
  pectoralis_major_clavicular: { commonName: "Pectoralis Major – Clavicular Head", arabicName: "الرأس الترقوي للصدر", category: "Chest", region: "Upper chest", overview: "The upper portion of the chest muscle. It assists shoulder flexion and horizontal adduction.", overviewAr: "الجزء العلوي من الصدر؛ يساعد على رفع الذراع وتقريبها أفقياً.", functions: ["Shoulder flexion", "Horizontal adduction"], functionsAr: ["ثني الكتف", "تقريب الذراع أفقياً"], recoveryHours: [48, 72], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [120, 180], exercises: [ex("incline-db-press", "Incline Dumbbell Press", "ضغط دمبل مائل", 3, "6–12", ["Set a low-to-moderate bench incline.", "Lower dumbbells toward upper chest.", "Press up under control."], ["اضبط المقعد على ميل خفيف إلى متوسط.", "أنزل الدمبل باتجاه أعلى الصدر.", "ادفع للأعلى بتحكم."], ["Upper Chest"], ["Anterior Deltoids", "Triceps"])], trainingNotes: "A low incline can emphasize upper chest. Very steep inclines shift more work to front delts.", progressTracking: "Track incline pressing with the same bench angle and range." },
  pectoralis_major_sternocostal: { commonName: "Pectoralis Major – Sternocostal Head", arabicName: "الجزء الأوسط من الصدر", category: "Chest", region: "Middle chest", overview: "The large central portion of the chest muscle. It brings the upper arm across the body during pressing.", overviewAr: "الجزء الأكبر من الصدر؛ يقرّب الذراع أمام الجسم ويساهم في حركات الدفع.", functions: ["Horizontal adduction", "Shoulder internal rotation"], functionsAr: ["تقريب الذراع أفقياً", "تدوير الكتف للداخل"], recoveryHours: [48, 72], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [120, 180], exercises: [ex("bench-press", "Barbell Bench Press", "بنش برس", 3, "6–10", ["Set shoulder blades against bench.", "Lower bar toward mid chest.", "Press up with wrists over elbows."], ["ثبّت لوحي الكتف على المقعد.", "أنزل البار باتجاه منتصف الصدر.", "ادفع مع إبقاء الرسغ فوق الكوع."], ["Chest"], ["Triceps", "Anterior Deltoids"]), ex("machine-chest-press", "Machine Chest Press", "ضغط صدر جهاز", 3, "8–12", ["Set handles at mid-chest height.", "Press forward smoothly.", "Return slowly."], ["اضبط المقابض بمستوى منتصف الصدر.", "ادفع للأمام بسلاسة.", "ارجع ببطء."], ["Chest"], ["Triceps"])], trainingNotes: "Combine a stable press with a fly variation. Avoid bouncing at the bottom.", progressTracking: "Track pressing load, reps and controlled range." },
  deltoid_anterior: { commonName: "Anterior Deltoid", arabicName: "الكتف الأمامي", category: "Shoulders", region: "Front of shoulder", overview: "The front portion of the deltoid. It raises the arm forward and assists pressing.", overviewAr: "الجزء الأمامي من الكتف؛ يرفع الذراع للأمام ويساعد في تمارين الدفع.", functions: ["Shoulder flexion", "Horizontal adduction"], functionsAr: ["رفع الذراع للأمام", "تقريب الذراع أفقياً"], recoveryHours: [48, 72], weeklyFrequency: "1–3 sessions", restBetweenSetsSeconds: [90, 150], exercises: [ex("db-shoulder-press", "Dumbbell Shoulder Press", "ضغط كتف دمبل", 3, "6–10", ["Start dumbbells at shoulder level.", "Brace and press overhead.", "Lower without excessive back arch."], ["ابدأ والدمبل بمستوى الكتفين.", "ثبّت الجذع وادفع فوق الرأس.", "أنزل من دون تقويس الظهر."], ["Deltoids"], ["Triceps"])], trainingNotes: "Front delts already work during chest and shoulder presses. Extra isolation is optional.", progressTracking: "Track overhead pressing with stable trunk position." },
  deltoid_lateral: { commonName: "Lateral Deltoid", arabicName: "الكتف الجانبي", category: "Shoulders", region: "Side of shoulder", overview: "The side portion of the deltoid. It raises the arm out to the side and contributes to shoulder width.", overviewAr: "الجزء الجانبي من الكتف؛ يرفع الذراع جانبياً ويساهم في عرض الكتفين.", functions: ["Shoulder abduction"], functionsAr: ["إبعاد الذراع جانبياً"], recoveryHours: [24, 48], weeklyFrequency: "2–3 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("cable-lateral-raise", "Cable Lateral Raise", "رفرفة جانبية كيبل", 3, "10–20", ["Stand beside low cable.", "Raise arm out to side with soft elbow.", "Lower slowly without shrugging."], ["قف بجانب كيبل منخفض.", "ارفع الذراع جانبياً مع ثني بسيط للكوع.", "أنزل ببطء من دون رفع الكتف."], ["Lateral Deltoid"]), ex("db-lateral-raise", "Dumbbell Lateral Raise", "رفرفة جانبية دمبل", 3, "12–20", ["Use light dumbbells.", "Raise arms slightly forward of your body.", "Lower without swinging."], ["استخدم دمبل خفيفاً.", "ارفع الذراعين قليلاً أمام الجسم.", "أنزل من دون تأرجح."], ["Lateral Deltoid"])], trainingNotes: "Use controlled reps and avoid shrugging. Front raises are not a substitute for lateral raises.", progressTracking: "Track reps and load with the same range and minimal momentum." },
  deltoid_posterior: { commonName: "Posterior Deltoid", arabicName: "الكتف الخلفي", category: "Shoulders", region: "Back of shoulder", overview: "The rear deltoid moves the upper arm backward and supports horizontal pulling.", overviewAr: "الجزء الخلفي من الكتف؛ يسحب الذراع للخلف ويساعد في حركات السحب.", functions: ["Shoulder extension", "Horizontal abduction"], functionsAr: ["مدّ الكتف", "إبعاد الذراع أفقياً للخلف"], recoveryHours: [24, 48], weeklyFrequency: "2–3 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("reverse-fly", "Reverse Cable Fly", "رفرفة خلفية كيبل", 3, "12–20", ["Set cables around chest height.", "Move arms out and back.", "Avoid shrugging and return slowly."], ["اضبط الكيبل بمستوى الصدر.", "افتح الذراعين للخارج والخلف.", "تجنب رفع الكتفين وارجع ببطء."], ["Rear Deltoids"], ["Rhomboids", "Middle Trapezius"]), ex("face-pull", "Face Pull", "فيس بول", 2, "12–15", ["Pull rope toward eye level.", "Let elbows travel outward.", "Control the return."], ["اسحب الحبل باتجاه مستوى العين.", "افتح المرفقين للخارج.", "تحكم بالعودة."], ["Rear Deltoids"], ["Rotator Cuff"])], trainingNotes: "Rows also train rear delts; reverse flyes add direct work.", progressTracking: "Track reverse-fly reps and load with a stable torso." },
  trapezius_upper: { commonName: "Upper Trapezius", arabicName: "الترابيس العلوية", category: "Back", region: "Upper back and neck", overview: "Elevates and upwardly rotates the shoulder blade and supports the neck and shoulder girdle.", overviewAr: "ترفع لوح الكتف وتساعد على تدويره للأعلى وتدعم منطقة الرقبة والكتف.", functions: ["Scapular elevation", "Upward rotation"], functionsAr: ["رفع لوح الكتف", "تدويره للأعلى"], recoveryHours: [24, 48], weeklyFrequency: "1–2 sessions", restBetweenSetsSeconds: [90, 150], exercises: [ex("db-shrug", "Dumbbell Shrug", "شراگ دمبل", 3, "10–15", ["Stand tall holding dumbbells.", "Raise shoulders straight up.", "Pause and lower without rolling."], ["قف مستقيماً وأمسك الدمبل.", "ارفع الكتفين للأعلى بشكل مستقيم.", "اثبت وأنزل من دون تدوير."], ["Upper Trapezius"]), ex("farmer-carry", "Farmer Carry", "مشي المزارع", 3, "20–40 seconds", ["Hold weights at your sides.", "Walk tall with steady steps.", "Avoid leaning."], ["احمل الأوزان بجانب جسمك.", "امشِ باستقامة وخطوات ثابتة.", "تجنب الميلان."], ["Traps", "Core"], ["Forearms"])], trainingNotes: "Traps also work during carries, rows and deadlifts. Do not roll shoulders during shrugs.", progressTracking: "Track controlled shrug load or carry duration." },
  trapezius_middle: { commonName: "Middle Trapezius", arabicName: "الترابيس الوسطى", category: "Back", region: "Between shoulder blades", overview: "Retracts the shoulder blades and helps maintain upper-back posture.", overviewAr: "تسحب لوحي الكتف للخلف وتساعد على ثبات أعلى الظهر.", functions: ["Scapular retraction", "Scapular stabilization"], functionsAr: ["سحب لوحي الكتف للخلف", "تثبيت لوحي الكتف"], recoveryHours: [24, 48], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [90, 150], exercises: [ex("seated-row", "Seated Cable Row", "تجديف كيبل جالس", 3, "8–12", ["Sit tall.", "Pull elbows back and bring shoulder blades together.", "Return slowly."], ["اجلس باستقامة.", "اسحب المرفقين للخلف وقرّب لوحي الكتف.", "ارجع ببطء."], ["Middle Trapezius", "Rhomboids"], ["Lats", "Biceps"])], trainingNotes: "Train with rows and reverse-fly patterns without excessive shrugging.", progressTracking: "Track rows with a controlled pause." },
  trapezius_lower: { commonName: "Lower Trapezius", arabicName: "الترابيس السفلية", category: "Back", region: "Lower upper-back", overview: "Helps depress and upwardly rotate the shoulder blade and supports overhead shoulder mechanics.", overviewAr: "تساعد على خفض لوح الكتف وتدويره للأعلى ودعم حركة الكتف فوق الرأس.", functions: ["Scapular depression", "Upward rotation"], functionsAr: ["خفض لوح الكتف", "تدويره للأعلى"], recoveryHours: [24, 48], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("prone-y-raise", "Prone Y Raise", "رفع Y على البنش", 2, "10–15", ["Lie face down on incline bench.", "Raise arms in a Y shape with thumbs up.", "Keep shoulders away from ears."], ["استلقِ على بنش مائل ووجهك للأسفل.", "ارفع الذراعين على شكل Y والإبهام للأعلى.", "أبعد الكتفين عن الأذنين."], ["Lower Trapezius"], ["Rotator Cuff"])], trainingNotes: "Use light controlled Y-raises and wall slides; prioritize control over load.", progressTracking: "Track smooth, pain-free range and control." },
  rhomboids: { commonName: "Rhomboids", arabicName: "العضلات المعينية", category: "Back", region: "Between shoulder blades", overview: "Retract and downwardly rotate the shoulder blades and assist upper-back control.", overviewAr: "تسحب لوحي الكتف للخلف وتساعد على تدويرهما للأسفل والتحكم بأعلى الظهر.", functions: ["Scapular retraction", "Downward rotation"], functionsAr: ["سحب لوحي الكتف للخلف", "تدويرهما للأسفل"], recoveryHours: [24, 48], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [90, 150], exercises: [ex("chest-supported-row-rhomboid", "Chest-Supported Row", "تجديف مع إسناد الصدر", 3, "8–12", ["Keep chest supported.", "Pull elbows back and gently squeeze shoulder blades.", "Lower slowly."], ["أبقِ الصدر مسنوداً.", "اسحب المرفقين وقرّب لوحي الكتف.", "أنزل ببطء."], ["Rhomboids", "Middle Trapezius"], ["Rear Deltoids", "Lats"])], trainingNotes: "Rows train rhomboids alongside the middle trapezius.", progressTracking: "Track row performance with controlled scapular movement." },
  erector_spinae: { commonName: "Erector Spinae", arabicName: "ناصبات العمود الفقري", category: "Back", region: "Along the spine", overview: "Muscles that extend the spine and resist unwanted spinal flexion during lifting and daily movement.", overviewAr: "عضلات تمدّ العمود الفقري وتقاوم انحناءه الزائد أثناء الرفع والحركة اليومية.", functions: ["Spinal extension", "Postural endurance", "Resisting spinal flexion"], functionsAr: ["مدّ العمود الفقري", "تحمل الوضعية", "مقاومة الانحناء"], recoveryHours: [48, 72], weeklyFrequency: "1–2 sessions", restBetweenSetsSeconds: [150, 240], exercises: [ex("romanian-deadlift", "Romanian Deadlift", "ديدلفت روماني", 3, "6–10", ["Push hips back with a slight knee bend.", "Keep bar close and spine steady.", "Drive hips forward to stand."], ["ادفع الحوض للخلف مع ثني بسيط للركبة.", "أبقِ البار قريباً والظهر ثابتاً.", "ادفع الحوض للأمام للوقوف."], ["Hamstrings", "Erector Spinae"], ["Glutes"]), ex("bird-dog", "Bird Dog", "بيرد دوغ", 2, "8–12 each side", ["Start on hands and knees.", "Extend opposite arm and leg without rotating.", "Pause and return."], ["ابدأ على اليدين والركبتين.", "مدّ الذراع والساق المعاكستين من دون تدوير الجسم.", "اثبت ثم ارجع."], ["Erector Spinae"], ["Deep Core"])], trainingNotes: "Deadlifts and hinges load the back substantially. Do not train through sharp or radiating pain.", progressTracking: "Track hinge performance and stop sets when spinal position is lost." },
  biceps_brachii_long: { commonName: "Biceps – Long Head", arabicName: "الرأس الطويل للبايسبس", category: "Upper Arm", region: "Front of upper arm", overview: "One head of the biceps. It flexes the elbow, supinates the forearm and crosses the shoulder joint.", overviewAr: "أحد رأسي البايسبس؛ يثني الكوع ويدير الساعد للأعلى ويساهم بحركة الكتف.", functions: ["Elbow flexion", "Forearm supination"], functionsAr: ["ثني الكوع", "تدوير الساعد للأعلى"], recoveryHours: [24, 48], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("incline-curl", "Incline Dumbbell Curl", "بايسبس دمبل مائل", 3, "8–12", ["Sit on low-incline bench with arms hanging.", "Curl without swinging.", "Lower under control."], ["اجلس على بنش مائل واترك الذراعين للأسفل.", "ارفع من دون تأرجح.", "أنزل بتحكم."], ["Biceps"], ["Brachialis", "Brachioradialis"])], trainingNotes: "The two biceps heads work together and cannot be fully isolated. Incline curls may bias the long head, not isolate it.", progressTracking: "Track strict curl reps and load." },
  biceps_brachii_short: { commonName: "Biceps – Short Head", arabicName: "الرأس القصير للبايسبس", category: "Upper Arm", region: "Front of upper arm", overview: "One of the two biceps heads. It bends the elbow and rotates the forearm so the palm faces upward.", overviewAr: "أحد رأسي البايسبس؛ يثني الكوع ويدوّر الساعد لتتجه راحة اليد للأعلى.", functions: ["Elbow flexion", "Forearm supination", "Assists shoulder flexion"], functionsAr: ["ثني الكوع", "تدوير الساعد للأعلى", "المساعدة في ثني الكتف"], recoveryHours: [24, 48], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("dumbbell-curl", "Dumbbell Curl", "بايسبس دمبل", 3, "8–12", ["Stand upright with dumbbells.", "Keep elbows near your body.", "Curl without swinging and lower slowly."], ["قف مستقيماً وأمسك الدمبل.", "حافظ على الكوعين بجانب الجسم.", "ارفع من دون تأرجح وأنزل ببطء."], ["Biceps"], ["Brachialis", "Brachioradialis"]), ex("preacher-curl", "Preacher Curl", "بريشر كيرل", 3, "10–12", ["Rest upper arms on preacher pad.", "Curl while keeping arms supported.", "Lower under control."], ["ضع العضدين على مسند البريشر.", "ارفع مع تثبيت العضدين.", "أنزل بتحكم."], ["Biceps"], ["Brachialis"]), ex("chin-up", "Chin-Up", "تشين أب", 3, "6–10", ["Use an underhand grip.", "Pull until chin reaches bar height.", "Lower slowly."], ["استخدم قبضة سفلية وراحة اليد باتجاهك.", "اسحب حتى يصل الذقن لمستوى البار.", "انزل ببطء."], ["Biceps", "Latissimus Dorsi"], ["Brachialis", "Forearms"])], trainingNotes: "The short head cannot be completely isolated from the long head. Curl variations can change emphasis but both heads contribute.", progressTracking: "Track strict curl reps and load without torso swing." },
  brachialis: { commonName: "Brachialis", arabicName: "العضلة العضدية", category: "Upper Arm", region: "Deep front of upper arm", overview: "A powerful elbow flexor beneath the biceps. It works regardless of forearm rotation.", overviewAr: "عضلة قوية لثني الكوع تقع تحت البايسبس وتعمل باختلاف وضعية الساعد.", functions: ["Elbow flexion"], functionsAr: ["ثني الكوع"], recoveryHours: [24, 48], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("hammer-curl", "Hammer Curl", "هامر كيرل", 3, "8–12", ["Hold dumbbells with palms facing each other.", "Curl with neutral wrists.", "Lower slowly."], ["امسك الدمبل وراحتا اليدين متقابلتان.", "ارفع مع تثبيت الرسغ.", "أنزل ببطء."], ["Brachialis", "Brachioradialis"], ["Biceps"])], trainingNotes: "Hammer and reverse curls involve brachialis; it also works in ordinary curls and pulls.", progressTracking: "Track hammer-curl reps and load." },
  triceps_long: { commonName: "Triceps – Long Head", arabicName: "الرأس الطويل للترايسبس", category: "Upper Arm", region: "Back of upper arm", overview: "The long head crosses the shoulder and elbow. It extends the elbow and assists shoulder extension.", overviewAr: "الرأس الطويل يعبر الكتف والكوع؛ يمدّ الكوع ويساعد على مدّ الكتف.", functions: ["Elbow extension", "Shoulder extension assistance"], functionsAr: ["مدّ الكوع", "المساعدة في مدّ الكتف"], recoveryHours: [24, 48], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("overhead-extension", "Overhead Cable Extension", "تمديد ترايسبس فوق الرأس", 3, "10–15", ["Bend elbows overhead.", "Extend elbows while keeping upper arms steady.", "Return slowly."], ["اثنِ الكوعين فوق الرأس.", "مدّ الكوعين مع تثبيت العضدين.", "ارجع ببطء."], ["Triceps Long Head"]), ex("rope-pushdown", "Rope Pushdown", "ترايسبس حبل", 3, "10–15", ["Keep elbows near sides.", "Push rope down by extending elbows.", "Return slowly."], ["أبقِ الكوعين بجانب الجسم.", "ادفع الحبل للأسفل بمدّ الكوع.", "ارجع ببطء."], ["Triceps"], ["Anconeus"])], trainingNotes: "Overhead work loads the long head at a longer muscle length. Balance with presses and pushdowns.", progressTracking: "Track extension reps and load with stable upper arms." },
  triceps_lateral: { commonName: "Triceps – Lateral Head", arabicName: "الرأس الجانبي للترايسبس", category: "Upper Arm", region: "Outer back of upper arm", overview: "A triceps head contributing to elbow extension during presses and pushdowns.", overviewAr: "رأس من الترايسبس يساهم في مدّ الكوع خلال تمارين الدفع والتمديد.", functions: ["Elbow extension"], functionsAr: ["مدّ الكوع"], recoveryHours: [24, 48], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("straight-bar-pushdown", "Straight-Bar Pushdown", "ترايسبس بار", 3, "8–15", ["Keep elbows tucked.", "Extend elbows smoothly.", "Return without shoulders rolling forward."], ["أبقِ الكوعين قريبين من الجسم.", "مدّ الكوعين بسلاسة.", "ارجع من دون تدوير الكتفين للأمام."], ["Triceps"])], trainingNotes: "No exercise perfectly isolates one triceps head; all extension variations involve the group.", progressTracking: "Track pushdown and pressing performance." },
  triceps_medial: { commonName: "Triceps – Medial Head", arabicName: "الرأس الإنسي للترايسبس", category: "Upper Arm", region: "Deep back of upper arm", overview: "A deep triceps head active in elbow extension across many loads and arm positions.", overviewAr: "رأس عميق من الترايسبس يعمل في مدّ الكوع عبر أوزان ووضعيات مختلفة.", functions: ["Elbow extension"], functionsAr: ["مدّ الكوع"], recoveryHours: [24, 48], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("close-grip-pushup", "Close-Grip Push-Up", "ضغط ضيق", 3, "8–15", ["Place hands slightly narrower than shoulders.", "Keep body straight.", "Lower under control and press up."], ["ضع اليدين أضيق قليلاً من الكتفين.", "حافظ على الجسم مستقيماً.", "انزل بتحكم ثم ادفع للأعلى."], ["Triceps"], ["Chest", "Anterior Deltoids"])], trainingNotes: "Works in nearly all elbow-extension exercises and cannot be isolated from the other heads.", progressTracking: "Track overall triceps extension performance." },
  gluteus_maximus: { commonName: "Gluteus Maximus", arabicName: "الألوية الكبرى", category: "Glutes", region: "Back of hip", overview: "The largest glute muscle. It extends and externally rotates the hip.", overviewAr: "أكبر عضلات المؤخرة؛ تمدّ مفصل الورك وتساعد على تدويره للخارج.", functions: ["Hip extension", "External rotation"], functionsAr: ["مدّ الورك", "تدوير الورك للخارج"], recoveryHours: [48, 72], weeklyFrequency: "1–2 sessions", restBetweenSetsSeconds: [120, 180], exercises: [ex("hip-thrust", "Hip Thrust", "هيب ثرست", 3, "8–12", ["Set upper back against bench.", "Drive through feet and extend hips.", "Keep ribs down; avoid over-arching."], ["اسند أعلى الظهر على بنش.", "ادفع بالقدمين ومدّ الورك.", "ثبّت الأضلاع وتجنب تقويس الظهر."], ["Gluteus Maximus"], ["Hamstrings"]), ex("romanian-deadlift-glute", "Romanian Deadlift", "ديدلفت روماني", 3, "6–10", ["Push hips back with soft knees.", "Keep weight close.", "Drive hips forward to stand."], ["ادفع الحوض للخلف مع ثني بسيط للركبة.", "أبقِ الوزن قريباً.", "ادفع الحوض للأمام للوقوف."], ["Glutes", "Hamstrings"], ["Erector Spinae"])], trainingNotes: "Squats, hinges and hip thrusts train glutes. Choose low direct volume if you do not want extra glute growth.", progressTracking: "Track load, reps and range on hip-extension movements." },
  gluteus_medius: { commonName: "Gluteus Medius", arabicName: "الألوية الوسطى", category: "Hip", region: "Outer upper hip", overview: "A key hip stabilizer that abducts the thigh and keeps the pelvis level during single-leg support.", overviewAr: "عضلة تثبّت الورك وتبعد الفخذ وتحافظ على توازن الحوض أثناء الوقوف على رجل واحدة.", functions: ["Hip abduction", "Pelvic stabilization"], functionsAr: ["إبعاد الفخذ", "تثبيت الحوض"], recoveryHours: [24, 48], weeklyFrequency: "2 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("side-lying-abduction", "Side-Lying Hip Abduction", "إبعاد الورك أثناء الاستلقاء", 2, "12–20 each side", ["Lie on side with hips stacked.", "Raise top leg without rolling pelvis.", "Lower slowly."], ["استلقِ على جانبك مع تثبيت الحوض.", "ارفع الساق العليا من دون تدوير الحوض.", "أنزل ببطء."], ["Gluteus Medius"], ["Gluteus Minimus"]), ex("band-walk", "Lateral Band Walk", "مشي جانبي بالمطاط", 2, "10–15 steps each way", ["Place band around thighs or ankles.", "Step sideways with knees softly bent.", "Keep band tension."], ["ضع المطاط حول الفخذين أو الكاحلين.", "خذ خطوات جانبية مع ثني بسيط للركبتين.", "حافظ على شدّ المطاط."], ["Gluteus Medius"], ["Tensor Fasciae Latae"])], trainingNotes: "Use direct work when needed for strength or stability; high-volume isolation is optional.", progressTracking: "Track band resistance, controlled reps and single-leg balance." },
  rectus_femoris: { commonName: "Rectus Femoris", arabicName: "المستقيمة الفخذية", category: "Quadriceps", region: "Front of thigh", overview: "A quadriceps muscle that extends the knee and flexes the hip because it crosses both joints.", overviewAr: "عضلة من الفخذ الأمامي تمدّ الركبة وتثني الورك لأنها تعبر المفصلين.", functions: ["Knee extension", "Hip flexion"], functionsAr: ["مدّ الركبة", "ثني الورك"], recoveryHours: [48, 72], weeklyFrequency: "1–2 sessions", restBetweenSetsSeconds: [120, 180], exercises: [ex("leg-extension", "Leg Extension", "تمديد الأرجل", 3, "10–15", ["Align machine pivot with knee.", "Extend knees smoothly.", "Lower slowly."], ["طابق محور الجهاز مع الركبة.", "مدّ الركبتين بسلاسة.", "أنزل ببطء."], ["Quadriceps"]), ex("goblet-squat", "Goblet Squat", "سكوات دمبل", 3, "8–12", ["Hold dumbbell at chest.", "Squat while keeping feet planted.", "Stand through whole foot."], ["أمسك الدمبل أمام الصدر.", "انزل مع تثبيت القدمين.", "اصعد بالدفع عبر كامل القدم."], ["Quadriceps"], ["Glutes", "Core"])], trainingNotes: "Squats and leg extensions train quadriceps; no movement fully isolates this head.", progressTracking: "Track squat and leg-extension performance with consistent range." },
  vastus_lateralis: { commonName: "Vastus Lateralis", arabicName: "المتسعة الوحشية", category: "Quadriceps", region: "Outer front thigh", overview: "The large outer quadriceps muscle. Its main role is extending the knee.", overviewAr: "عضلة كبيرة من الجهة الخارجية للفخذ الأمامي؛ وظيفتها الأساسية مدّ الركبة.", functions: ["Knee extension"], functionsAr: ["مدّ الركبة"], recoveryHours: [48, 72], weeklyFrequency: "1–2 sessions", restBetweenSetsSeconds: [120, 180], exercises: [ex("leg-press", "Leg Press", "ليغ برس", 3, "8–12", ["Set feet around shoulder width.", "Lower while pelvis stays stable.", "Press without forcefully locking knees."], ["ضع القدمين بعرض الكتفين تقريباً.", "أنزل مع ثبات الحوض.", "ادفع من دون قفل الركبتين بعنف."], ["Quadriceps"], ["Glutes"])], trainingNotes: "Squats, leg presses and leg extensions train the quadriceps group; foot position does not reliably isolate one head.", progressTracking: "Track total quadriceps strength and controlled range." },
  vastus_medialis: { commonName: "Vastus Medialis", arabicName: "المتسعة الإنسية", category: "Quadriceps", region: "Inner front thigh near knee", overview: "The inner quadriceps muscle. It extends the knee and contributes to patellar control.", overviewAr: "عضلة داخلية من الفخذ الأمامي؛ تمدّ الركبة وتساهم في التحكم بالرضفة.", functions: ["Knee extension", "Patellar control contribution"], functionsAr: ["مدّ الركبة", "المساهمة في التحكم بالرضفة"], recoveryHours: [48, 72], weeklyFrequency: "1–2 sessions", restBetweenSetsSeconds: [120, 180], exercises: [ex("split-squat", "Split Squat", "سكوات مقسوم", 3, "8–12 each side", ["Take a stable split stance.", "Lower back knee toward floor.", "Push through front foot to rise."], ["اتخذ وضعية ثابتة والقدمين متباعدتين.", "أنزل الركبة الخلفية باتجاه الأرض.", "ادفع بالقدم الأمامية للصعود."], ["Quadriceps"], ["Glutes"])], trainingNotes: "Cannot be completely isolated from other quadriceps muscles. Use pain-free squats and leg extensions.", progressTracking: "Track symmetrical, pain-free knee-extension strength." },
  biceps_femoris_long: { commonName: "Biceps Femoris – Long Head", arabicName: "الرأس الطويل لذات الرأسين الفخذية", category: "Hamstrings", region: "Back of thigh", overview: "A hamstring muscle that extends the hip, flexes the knee and externally rotates the bent lower leg.", overviewAr: "عضلة خلفية تمدّ الورك وتثني الركبة وتدوّر الساق للخارج عند ثنيها.", functions: ["Hip extension", "Knee flexion"], functionsAr: ["مدّ الورك", "ثني الركبة"], recoveryHours: [48, 72], weeklyFrequency: "1–2 sessions", restBetweenSetsSeconds: [120, 180], exercises: [ex("lying-leg-curl", "Lying Leg Curl", "ثني الأرجل مستلقياً", 3, "8–12", ["Align knees with machine pivot.", "Curl heels toward hips.", "Lower slowly."], ["طابق الركبتين مع محور الجهاز.", "قرّب الكعبين نحو الوركين.", "أنزل ببطء."], ["Hamstrings"], ["Gastrocnemius"]), ex("rdl-hamstrings", "Romanian Deadlift", "ديدلفت روماني", 3, "6–10", ["Hinge at hips with soft knees.", "Keep bar close and spine steady.", "Return by extending hips."], ["اثنِ الورك مع ثني بسيط للركبتين.", "أبقِ البار قريباً والظهر ثابتاً.", "ارجع بمدّ الورك."], ["Hamstrings"], ["Glutes", "Erector Spinae"])], trainingNotes: "Combine a hip hinge with a knee-flexion curl for complete hamstring training.", progressTracking: "Track RDL and leg-curl performance with controlled lowering." },
  gastrocnemius_medial: { commonName: "Medial Gastrocnemius", arabicName: "الرأس الداخلي للسمانة", category: "Calves", region: "Back of lower leg", overview: "The inner calf head plantarflexes the ankle and assists knee flexion.", overviewAr: "الرأس الداخلي للسمانة يدفع القدم للأسفل ويساعد على ثني الركبة.", functions: ["Ankle plantarflexion", "Assists knee flexion"], functionsAr: ["دفع القدم للأسفل", "المساعدة في ثني الركبة"], recoveryHours: [24, 48], weeklyFrequency: "2–3 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("standing-calf-raise", "Standing Calf Raise", "رفع السمانة واقفاً", 3, "10–15", ["Place forefeet on platform.", "Lower heels into comfortable stretch.", "Rise fully and pause."], ["ضع مقدمة القدم على المنصة.", "أنزل الكعبين إلى تمدد مريح.", "ارفع الكعبين بالكامل واثبت."], ["Gastrocnemius"], ["Soleus"])], trainingNotes: "Standing calf raises with straighter knees bias gastrocnemius; seated raises bias soleus.", progressTracking: "Track full range, pause and progressive reps or load." },
  soleus: { commonName: "Soleus", arabicName: "النعلية", category: "Calves", region: "Deep calf", overview: "A deep calf muscle that plantarflexes the ankle and works during walking and standing.", overviewAr: "عضلة عميقة في السمانة تدفع القدم للأسفل وتعمل أثناء المشي والوقوف.", functions: ["Ankle plantarflexion", "Postural endurance"], functionsAr: ["دفع القدم للأسفل", "تحمل الوقوف"], recoveryHours: [24, 48], weeklyFrequency: "2–3 sessions", restBetweenSetsSeconds: [60, 120], exercises: [ex("seated-calf-raise", "Seated Calf Raise", "رفع السمانة جالساً", 3, "12–20", ["Sit with knees bent and forefeet supported.", "Lower heels slowly.", "Raise heels fully and pause."], ["اجلس مع ثني الركبتين ومقدمة القدم على المنصة.", "أنزل الكعبين ببطء.", "ارفع الكعبين بالكامل واثبت."], ["Soleus"], ["Gastrocnemius"])], trainingNotes: "Seated calf raises with bent knees bias soleus. Use a controlled stretch and full ankle movement.", progressTracking: "Track seated calf-raise reps and load." }
};

// Anatomical muscles not normally isolated for bodybuilding. The entries below
// describe their function and explain that they are trained indirectly or functionally.
const anatomy = {
  pectoralis_major_abdominal: ["Pectoralis Major – Abdominal Head", "الجزء البطني من الصدر", "Chest", "Lower chest", "Lower chest fibers assist shoulder adduction and extension from a flexed position.", "تساعد الألياف السفلية على تقريب الذراع ومدّ الكتف من وضعية الرفع.", ["Shoulder adduction", "Shoulder extension assistance"], ["تقريب الذراع", "المساعدة في مدّ الكتف"]],
  pectoralis_minor: ["Pectoralis Minor", "الصدرية الصغيرة", "Chest", "Deep beneath chest", "A deep muscle that helps control and move the shoulder blade.", "عضلة عميقة تساعد على تحريك لوح الكتف والتحكم به.", ["Scapular protraction", "Scapular depression"], ["تقديم لوح الكتف", "خفض لوح الكتف"]],
  serratus_anterior: ["Serratus Anterior", "المنشارية الأمامية", "Shoulder Girdle", "Side of rib cage", "Protracts and upwardly rotates the shoulder blade and holds it against the rib cage.", "تقدم لوح الكتف وتدوّره للأعلى وتثبته على القفص الصدري.", ["Scapular protraction", "Upward rotation"], ["تقديم لوح الكتف", "تدويره للأعلى"]],
  teres_major: ["Teres Major", "المدورة الكبرى", "Back", "Back of armpit", "Assists the lats with shoulder extension, adduction and internal rotation.", "تساعد الظهرية العريضة في مدّ الذراع وتقريبها وتدويرها للداخل.", ["Shoulder extension", "Adduction"], ["مدّ الكتف", "تقريب الذراع"]],
  supraspinatus: ["Supraspinatus", "فوق الشوكة", "Rotator Cuff", "Top of shoulder blade", "Helps initiate arm abduction and stabilizes the shoulder joint.", "تساعد على بدء إبعاد الذراع وتثبيت مفصل الكتف.", ["Assists shoulder abduction", "Shoulder stabilization"], ["المساعدة في إبعاد الذراع", "تثبيت الكتف"]],
  infraspinatus: ["Infraspinatus", "تحت الشوكة", "Rotator Cuff", "Back of shoulder blade", "Externally rotates the shoulder and helps stabilize the joint.", "تدوّر الكتف للخارج وتساعد على تثبيت المفصل.", ["External rotation", "Shoulder stabilization"], ["التدوير الخارجي", "تثبيت الكتف"]],
  teres_minor: ["Teres Minor", "المدورة الصغرى", "Rotator Cuff", "Back of shoulder", "Externally rotates the shoulder and contributes to joint stability.", "تدوّر الكتف للخارج وتساهم في ثبات المفصل.", ["External rotation", "Shoulder stabilization"], ["التدوير الخارجي", "تثبيت الكتف"]],
  subscapularis: ["Subscapularis", "تحت الكتف", "Rotator Cuff", "Front of shoulder blade", "Internally rotates the shoulder and stabilizes the humeral head.", "تدوّر الكتف للداخل وتثبت رأس عظم العضد.", ["Internal rotation", "Shoulder stabilization"], ["التدوير الداخلي", "تثبيت الكتف"]],
  brachioradialis: ["Brachioradialis", "العضدية الكعبرية", "Forearm", "Outer forearm", "Flexes the elbow, especially with a neutral grip.", "تثني الكوع خصوصاً مع القبضة المحايدة.", ["Elbow flexion"], ["ثني الكوع"]],
  coracobrachialis: ["Coracobrachialis", "الغرابية العضدية", "Upper Arm", "Deep upper inner arm", "Assists shoulder flexion and adduction.", "تساعد على ثني الكتف وتقريب الذراع.", ["Shoulder flexion", "Shoulder adduction"], ["ثني الكتف", "تقريب الذراع"]],
  anconeus: ["Anconeus", "المرفقية", "Forearm", "Back of elbow", "Assists elbow extension and stabilizes the elbow.", "تساعد على مدّ الكوع وتثبيته.", ["Elbow extension", "Elbow stabilization"], ["مدّ الكوع", "تثبيت الكوع"]],
  quadratus_lumborum: ["Quadratus Lumborum", "المربعة القطنية", "Deep Core", "Deep lower back", "Side-bends the trunk and helps stabilize the pelvis and lower back.", "تثني الجذع جانبياً وتساعد على تثبيت الحوض وأسفل الظهر.", ["Lateral trunk flexion", "Pelvic stabilization"], ["الثني الجانبي", "تثبيت الحوض"]],
  deep_spinal_muscles: ["Deep Spinal Muscles", "عضلات العمود الفقري العميقة", "Deep Back", "Along the spine", "Small stabilizers that control segmental spinal movement and posture.", "عضلات صغيرة تثبّت الفقرات وتتحكم بحركتها ووضعيتها.", ["Spinal stabilization", "Postural control"], ["تثبيت الفقرات", "التحكم بالوضعية"]],
  pelvic_floor: ["Pelvic Floor Muscles", "عضلات قاع الحوض", "Pelvic Floor", "Base of pelvis", "Support pelvic organs and contribute to continence and pressure management.", "تدعم أعضاء الحوض وتساهم في التحكم بالإخراج وتنظيم الضغط الداخلي.", ["Pelvic support", "Continence", "Pressure management"], ["دعم الحوض", "التحكم بالإخراج", "تنظيم الضغط"]],
  sternocleidomastoid: ["Sternocleidomastoid", "القصية الترقوية الخشائية", "Neck", "Front and side of neck", "Rotates and flexes the neck.", "تدوّر الرقبة وتثنيها.", ["Neck rotation", "Neck flexion"], ["تدوير الرقبة", "ثني الرقبة"]],
  scalenes: ["Scalenes", "السلمية", "Neck", "Side of neck", "Assist neck movement and elevate upper ribs during breathing.", "تساعد على حركة الرقبة ورفع الأضلاع العليا أثناء التنفس.", ["Neck side-bending", "Assist inhalation"], ["الثني الجانبي للرقبة", "المساعدة في الشهيق"]],
  levator_scapulae: ["Levator Scapulae", "رافعة لوح الكتف", "Neck", "Back-side of neck", "Elevates and downwardly rotates the shoulder blade.", "ترفع لوح الكتف وتساعد على تدويره للأسفل.", ["Scapular elevation", "Downward rotation"], ["رفع لوح الكتف", "تدويره للأسفل"]],
  splenius: ["Splenius", "الطحالية", "Neck", "Back of neck", "Extends and rotates the head and neck.", "تمدّ الرأس والرقبة وتدوّرهما.", ["Neck extension", "Neck rotation"], ["مدّ الرقبة", "تدوير الرقبة"]],
  semispinalis_capitis: ["Semispinalis Capitis", "نصف الشوكية للرأس", "Neck", "Deep back of neck", "Extends the head and helps rotate it to the opposite side.", "تمدّ الرأس وتساعد على تدويره للجهة المقابلة.", ["Head extension", "Contralateral rotation"], ["مدّ الرأس", "التدوير للجهة المقابلة"]],
  infrahyoid_muscles: ["Infrahyoid Muscles", "العضلات تحت اللامية", "Neck", "Front lower neck", "Move and stabilize the hyoid bone during swallowing and speech.", "تحرك العظم اللامي وتثبته أثناء البلع والكلام.", ["Hyoid depression", "Hyoid stabilization"], ["خفض العظم اللامي", "تثبيته"]],
  suprahyoid_muscles: ["Suprahyoid Muscles", "العضلات فوق اللامية", "Neck", "Under the jaw", "Elevate the hyoid and assist swallowing and jaw opening.", "ترفع العظم اللامي وتساعد على البلع وفتح الفك.", ["Hyoid elevation", "Swallowing assistance"], ["رفع العظم اللامي", "المساعدة في البلع"]],
  intercostals: ["Intercostal Muscles", "العضلات الوربية", "Respiratory", "Between ribs", "Assist rib movement during breathing.", "تساعد على حركة الأضلاع أثناء التنفس.", ["Rib movement during breathing"], ["تحريك الأضلاع أثناء التنفس"]],
  serratus_posterior_inferior: ["Serratus Posterior Inferior", "المنشارية الخلفية السفلية", "Back", "Lower back of rib cage", "A small posterior muscle associated with lower rib movement.", "عضلة خلفية صغيرة مرتبطة بحركة الأضلاع السفلية.", ["Assists lower rib movement"], ["المساعدة في حركة الأضلاع السفلية"]],
  iliacus: ["Iliacus", "الحرقفية", "Hip Flexors", "Front of pelvis", "Works with psoas major as iliopsoas to flex the hip.", "تعمل مع القطنية الكبرى لثني الورك.", ["Hip flexion"], ["ثني الورك"]],
  psoas_major: ["Psoas Major", "القطنية الكبرى", "Hip Flexors", "Deep front of hip", "A deep hip flexor connecting lumbar spine to femur.", "عضلة عميقة تثني الورك وتربط الفقرات القطنية بعظم الفخذ.", ["Hip flexion", "Trunk stabilization"], ["ثني الورك", "تثبيت الجذع"]],
  sartorius: ["Sartorius", "الخياطية", "Thigh", "Diagonal across front thigh", "Assists hip flexion, abduction, external rotation and knee flexion.", "تساعد على ثني الورك وإبعاد الفخذ وتدويره للخارج وثني الركبة.", ["Hip flexion", "Hip abduction", "Knee flexion"], ["ثني الورك", "إبعاد الفخذ", "ثني الركبة"]],
  tensor_fasciae_latae: ["Tensor Fasciae Latae", "موترة اللفافة العريضة", "Hip", "Outer front hip", "Assists hip flexion, abduction and internal rotation.", "تساعد على ثني الورك وإبعاد الفخذ وتدويره للداخل.", ["Hip flexion", "Abduction", "Internal rotation"], ["ثني الورك", "إبعاد الفخذ", "التدوير الداخلي"]],
  piriformis: ["Piriformis", "الكمثرية", "Deep Hip", "Deep behind hip", "Externally rotates the hip and assists abduction when the hip is flexed.", "تدوّر الورك للخارج وتساعد على إبعاد الفخذ عند ثني الورك.", ["External rotation", "Abduction assistance"], ["التدوير الخارجي", "المساعدة في الإبعاد"]],
  deep_hip_rotators: ["Deep Hip Rotators", "مدوّرات الورك العميقة", "Deep Hip", "Deep behind hip", "Small muscles that rotate and stabilize the hip joint.", "عضلات صغيرة تدوّر مفصل الورك وتساعد على تثبيته.", ["Hip rotation", "Hip stabilization"], ["تدوير الورك", "تثبيت الورك"]],
  gluteus_minimus: ["Gluteus Minimus", "الألوية الصغرى", "Hip", "Deep outer hip", "Abducts the hip and stabilizes the pelvis during single-leg support.", "تبعد الفخذ وتثبت الحوض أثناء الوقوف على رجل واحدة.", ["Hip abduction", "Pelvic stabilization"], ["إبعاد الفخذ", "تثبيت الحوض"]],
  vastus_intermedius: ["Vastus Intermedius", "المتسعة الوسطى", "Quadriceps", "Deep front thigh", "A deep quadriceps muscle whose main role is knee extension.", "عضلة عميقة من الفخذ الأمامي ووظيفتها مدّ الركبة.", ["Knee extension"], ["مدّ الركبة"]],
  adductor_longus: ["Adductor Longus", "المقربة الطويلة", "Adductors", "Inner thigh", "Brings the thigh toward the body's midline.", "تقرّب الفخذ نحو منتصف الجسم.", ["Hip adduction"], ["تقريب الفخذ"]],
  adductor_brevis: ["Adductor Brevis", "المقربة القصيرة", "Adductors", "Deep inner thigh", "A deep thigh adductor.", "عضلة عميقة تقرّب الفخذ نحو منتصف الجسم.", ["Hip adduction"], ["تقريب الفخذ"]],
  adductor_magnus: ["Adductor Magnus", "المقربة الكبرى", "Adductors", "Inner and back thigh", "A large adductor; some fibers also assist hip extension.", "عضلة كبيرة تقرّب الفخذ وتساعد بعض أجزائها على مدّ الورك.", ["Hip adduction", "Hip extension assistance"], ["تقريب الفخذ", "المساعدة في مدّ الورك"]],
  gracilis: ["Gracilis", "الرشيقة", "Adductors", "Inner thigh", "Adducts the hip and assists knee flexion.", "تقرّب الفخذ وتساعد على ثني الركبة.", ["Hip adduction", "Knee flexion"], ["تقريب الفخذ", "ثني الركبة"]],
  pectineus: ["Pectineus", "المشطية", "Adductors", "Upper inner thigh", "Assists hip adduction and flexion.", "تساعد على تقريب الفخذ وثني الورك.", ["Hip adduction", "Hip flexion"], ["تقريب الفخذ", "ثني الورك"]],
  semitendinosus: ["Semitendinosus", "نصف الوترية", "Hamstrings", "Back of thigh", "Extends the hip, flexes the knee and internally rotates the bent lower leg.", "تمدّ الورك وتثني الركبة وتدوّر الساق للداخل.", ["Hip extension", "Knee flexion"], ["مدّ الورك", "ثني الركبة"]],
  semimembranosus: ["Semimembranosus", "نصف الغشائية", "Hamstrings", "Back of thigh", "Extends the hip, flexes the knee and internally rotates the lower leg.", "تمدّ الورك وتثني الركبة وتدوّر الساق للداخل.", ["Hip extension", "Knee flexion"], ["مدّ الورك", "ثني الركبة"]],
  biceps_femoris_short: ["Biceps Femoris – Short Head", "الرأس القصير لذات الرأسين الفخذية", "Hamstrings", "Back of thigh", "Flexes the knee and externally rotates the bent lower leg; it does not cross the hip.", "تثني الركبة وتدوّر الساق للخارج ولا تعبر مفصل الورك.", ["Knee flexion", "External rotation"], ["ثني الركبة", "التدوير الخارجي"]],
  gastrocnemius_lateral: ["Lateral Gastrocnemius", "الرأس الخارجي للسمانة", "Calves", "Back of lower leg", "Plantarflexes the ankle and assists knee flexion.", "تدفع القدم للأسفل وتساعد على ثني الركبة.", ["Ankle plantarflexion", "Knee flexion assistance"], ["دفع القدم للأسفل", "المساعدة في ثني الركبة"]],
  popliteus: ["Popliteus", "المأبضية", "Deep Calf", "Back of knee", "Helps unlock and stabilize the knee.", "تساعد على بدء ثني الركبة وتثبيتها.", ["Knee unlocking", "Knee stabilization"], ["بدء ثني الركبة", "تثبيت الركبة"]],
  tibialis_posterior: ["Tibialis Posterior", "الظنبوبية الخلفية", "Deep Calf", "Deep inner lower leg", "Supports the foot arch and assists inversion and plantarflexion.", "تدعم قوس القدم وتساعد على تدوير باطنها للداخل ودفعها للأسفل.", ["Foot inversion", "Arch support"], ["تدوير القدم للداخل", "دعم القوس"]],
  flexor_digitorum_longus: ["Flexor Digitorum Longus", "مثنية الأصابع الطويلة", "Deep Calf", "Deep inner lower leg", "Flexes the lesser toes and helps support the foot.", "تثني أصابع القدم الصغيرة وتساعد على دعم القدم.", ["Toe flexion", "Foot support"], ["ثني الأصابع", "دعم القدم"]],
  flexor_hallucis_longus: ["Flexor Hallucis Longus", "مثنية إبهام القدم الطويلة", "Deep Calf", "Deep back of lower leg", "Flexes the big toe and contributes to push-off during walking.", "تثني إصبع القدم الكبير وتساهم في الدفع أثناء المشي.", ["Big-toe flexion", "Push-off"], ["ثني الإصبع الكبير", "الدفع أثناء المشي"]],
  tibialis_anterior: ["Tibialis Anterior", "الظنبوبية الأمامية", "Shins", "Front of shin", "Lifts the foot upward and controls foot lowering during walking.", "ترفع القدم للأعلى وتتحكم بنزولها أثناء المشي.", ["Ankle dorsiflexion", "Inversion"], ["رفع القدم", "تدويرها للداخل"]],
  extensor_digitorum_longus: ["Extensor Digitorum Longus", "باسطة الأصابع الطويلة", "Shins", "Front outer lower leg", "Extends the smaller toes and assists lifting the foot.", "تمدّ أصابع القدم الصغيرة وتساعد على رفع القدم.", ["Toe extension", "Dorsiflexion"], ["مدّ الأصابع", "رفع القدم"]],
  extensor_hallucis_longus: ["Extensor Hallucis Longus", "باسطة إبهام القدم الطويلة", "Shins", "Front of lower leg", "Extends the big toe and assists ankle dorsiflexion.", "تمدّ إصبع القدم الكبير وتساعد على رفع القدم.", ["Big-toe extension", "Dorsiflexion"], ["مدّ الإصبع الكبير", "رفع القدم"]],
  fibularis_longus: ["Fibularis Longus", "الشظوية الطويلة", "Peroneals", "Outer lower leg", "Everts the foot and helps support the foot arch.", "تدير القدم للخارج وتساعد على دعم قوسها.", ["Foot eversion", "Arch support"], ["تدوير القدم للخارج", "دعم القوس"]],
  fibularis_brevis: ["Fibularis Brevis", "الشظوية القصيرة", "Peroneals", "Outer lower leg", "Everts the foot and assists ankle stability.", "تدير القدم للخارج وتساعد على ثبات الكاحل.", ["Foot eversion", "Ankle stabilization"], ["تدوير القدم للخارج", "تثبيت الكاحل"]],
  flexor_carpi_radialis: ["Flexor Carpi Radialis", "مثنية الرسغ الكعبرية", "Forearm", "Front of forearm", "Flexes and abducts the wrist.", "تثني الرسغ وتحركه باتجاه الإبهام.", ["Wrist flexion", "Radial deviation"], ["ثني الرسغ", "تحريكه باتجاه الإبهام"]],
  palmaris_longus: ["Palmaris Longus", "الراحية الطويلة", "Forearm", "Front of forearm", "A variable muscle that tenses palmar fascia and weakly flexes the wrist; some people naturally lack it.", "عضلة قد تكون غائبة طبيعياً عند بعض الأشخاص؛ تشد اللفافة الراحية وتساعد قليلاً على ثني الرسغ.", ["Wrist flexion assistance", "Palmar fascia tension"], ["المساعدة في ثني الرسغ", "شد اللفافة الراحية"]],
  flexor_carpi_ulnaris: ["Flexor Carpi Ulnaris", "مثنية الرسغ الزندية", "Forearm", "Front inner forearm", "Flexes the wrist and moves it toward the little-finger side.", "تثني الرسغ وتحركه باتجاه الخنصر.", ["Wrist flexion", "Ulnar deviation"], ["ثني الرسغ", "تحريكه باتجاه الخنصر"]],
  flexor_digitorum_superficialis: ["Flexor Digitorum Superficialis", "مثنية الأصابع السطحية", "Forearm", "Front forearm", "Flexes the middle finger joints and assists grip.", "تثني المفاصل الوسطى للأصابع وتساعد على القبضة.", ["Finger flexion", "Grip"], ["ثني الأصابع", "القبضة"]],
  flexor_digitorum_profundus: ["Flexor Digitorum Profundus", "مثنية الأصابع العميقة", "Forearm", "Deep front forearm", "Flexes fingertip joints and contributes to grip strength.", "تثني مفاصل أطراف الأصابع وتساهم في قوة القبضة.", ["Distal finger flexion", "Grip"], ["ثني أطراف الأصابع", "القبضة"]],
  flexor_pollicis_longus: ["Flexor Pollicis Longus", "مثنية الإبهام الطويلة", "Forearm", "Deep front forearm", "Flexes the thumb tip and contributes to pinch grip.", "تثني طرف الإبهام وتساهم في قوة القرص.", ["Thumb flexion", "Pinch grip"], ["ثني الإبهام", "القرص"]],
  pronator_teres: ["Pronator Teres", "الكابة المدورة", "Forearm", "Front forearm near elbow", "Turns the forearm so the palm faces down and assists elbow flexion.", "تدوّر الساعد لتتجه راحة اليد للأسفل وتساعد على ثني الكوع.", ["Forearm pronation", "Elbow flexion assistance"], ["كبّ الساعد", "المساعدة في ثني الكوع"]],
  pronator_quadratus: ["Pronator Quadratus", "الكابة المربعة", "Forearm", "Deep near wrist", "Pronates the forearm and stabilizes the forearm bones.", "تدوّر الساعد للداخل وتساعد على تثبيت عظمي الساعد.", ["Forearm pronation", "Forearm stabilization"], ["كبّ الساعد", "تثبيت الساعد"]],
  extensor_carpi_radialis_longus: ["Extensor Carpi Radialis Longus", "باسطة الرسغ الكعبرية الطويلة", "Forearm", "Back outer forearm", "Extends and abducts the wrist.", "تمدّ الرسغ وتحركه باتجاه الإبهام.", ["Wrist extension", "Radial deviation"], ["مدّ الرسغ", "تحريكه باتجاه الإبهام"]],
  extensor_carpi_radialis_brevis: ["Extensor Carpi Radialis Brevis", "باسطة الرسغ الكعبرية القصيرة", "Forearm", "Back outer forearm", "Extends and abducts the wrist and stabilizes it during gripping.", "تمدّ الرسغ وتحركه باتجاه الإبهام وتثبته أثناء القبضة.", ["Wrist extension", "Radial deviation"], ["مدّ الرسغ", "تحريكه باتجاه الإبهام"]],
  extensor_digitorum: ["Extensor Digitorum", "باسطة الأصابع", "Forearm", "Back of forearm", "Extends the fingers and assists wrist extension.", "تمدّ الأصابع وتساعد على مدّ الرسغ.", ["Finger extension", "Wrist extension"], ["مدّ الأصابع", "مدّ الرسغ"]],
  extensor_carpi_ulnaris: ["Extensor Carpi Ulnaris", "باسطة الرسغ الزندية", "Forearm", "Back inner forearm", "Extends the wrist and moves it toward the little-finger side.", "تمدّ الرسغ وتحركه باتجاه الخنصر.", ["Wrist extension", "Ulnar deviation"], ["مدّ الرسغ", "تحريكه باتجاه الخنصر"]],
  supinator: ["Supinator", "الاستلقائية", "Forearm", "Deep outer forearm", "Rotates the forearm so the palm faces upward.", "تدوّر الساعد لتتجه راحة اليد للأعلى.", ["Forearm supination"], ["استلقاء الساعد"]],
  thumb_extensors: ["Thumb Extensors", "باسطات الإبهام", "Forearm", "Back of forearm", "A group that extends and positions the thumb.", "مجموعة تمدّ الإبهام وتساعد على تحريكه.", ["Thumb extension", "Thumb positioning"], ["مدّ الإبهام", "تحريك الإبهام"]],
  thenar_muscles: ["Thenar Muscles", "عضلات قاعدة الإبهام", "Hand", "Palm at base of thumb", "Small muscles that position the thumb for grasping and precision tasks.", "عضلات صغيرة تحرك الإبهام وتساعد على القبض والحركات الدقيقة.", ["Thumb opposition", "Thumb abduction"], ["مقابلة الإبهام", "إبعاده"]],
  adductor_pollicis: ["Adductor Pollicis", "مقربة الإبهام", "Hand", "Deep palm", "Brings the thumb toward the palm and supports pinch strength.", "تقرّب الإبهام نحو راحة اليد وتدعم قوة القرص.", ["Thumb adduction", "Pinch grip"], ["تقريب الإبهام", "القرص"]],
  hypothenar_muscles: ["Hypothenar Muscles", "عضلات قاعدة الخنصر", "Hand", "Palm at base of little finger", "Small muscles that move and position the little finger.", "عضلات صغيرة تحرك الخنصر وتساعد على تثبيته.", ["Little-finger movement"], ["تحريك الخنصر"]],
  interossei_hand: ["Hand Interossei", "العضلات بين العظمية لليد", "Hand", "Between hand bones", "Spread and bring fingers together and assist finger control.", "تباعد الأصابع وتقربها وتساعد على التحكم بها.", ["Finger abduction", "Finger adduction"], ["إبعاد الأصابع", "تقريب الأصابع"]],
  lumbricals_hand: ["Hand Lumbricals", "العضلات الدودية لليد", "Hand", "Palm and fingers", "Coordinate finger joint positions during precision grip.", "تنسق وضعية مفاصل الأصابع أثناء القبض الدقيق.", ["Finger joint coordination"], ["تنسيق مفاصل الأصابع"]],
  abductor_hallucis: ["Abductor Hallucis", "مبعدة إبهام القدم", "Foot", "Inner sole", "Moves the big toe away from other toes and supports the arch.", "تبعد إصبع القدم الكبير وتدعم قوس القدم.", ["Big-toe abduction", "Arch support"], ["إبعاد الإصبع الكبير", "دعم القوس"]],
  flexor_digitorum_brevis: ["Flexor Digitorum Brevis", "مثنية الأصابع القصيرة", "Foot", "Sole of foot", "Flexes the smaller toes and contributes to foot support.", "تثني أصابع القدم الصغيرة وتساهم في دعم القدم.", ["Toe flexion", "Foot support"], ["ثني الأصابع", "دعم القدم"]],
  little_toe_muscles: ["Little Toe Muscles", "عضلات إصبع القدم الصغير", "Foot", "Outer sole", "Small intrinsic muscles that move and stabilize the little toe.", "عضلات صغيرة تحرك إصبع القدم الصغير وتثبته.", ["Little-toe movement"], ["تحريك إصبع القدم الصغير"]],
  flexor_hallucis_brevis: ["Flexor Hallucis Brevis", "مثنية إبهام القدم القصيرة", "Foot", "Ball of foot", "Flexes the big toe at its base and supports push-off.", "تثني قاعدة إصبع القدم الكبير وتدعم الدفع.", ["Big-toe flexion", "Push-off"], ["ثني الإصبع الكبير", "الدفع"]],
  adductor_hallucis: ["Adductor Hallucis", "مقربة إبهام القدم", "Foot", "Deep sole", "Brings the big toe toward the other toes and supports the arch.", "تقرّب إصبع القدم الكبير من بقية الأصابع وتدعم القوس.", ["Big-toe adduction", "Arch support"], ["تقريب الإصبع الكبير", "دعم القوس"]],
  extensor_hallucis_brevis: ["Extensor Hallucis Brevis", "باسطة إبهام القدم القصيرة", "Foot", "Top of foot", "Extends the big toe at its base.", "تمدّ إصبع القدم الكبير من قاعدته.", ["Big-toe extension"], ["مدّ الإصبع الكبير"]],
  interossei_foot: ["Foot Interossei", "العضلات بين العظمية للقدم", "Foot", "Between foot bones", "Move toes apart and together and stabilize the forefoot.", "تباعد أصابع القدم وتقربها وتثبت مقدمتها.", ["Toe abduction", "Toe adduction"], ["إبعاد الأصابع", "تقريب الأصابع"]],
  extensor_digitorum_brevis: ["Extensor Digitorum Brevis", "باسطة الأصابع القصيرة", "Foot", "Top of foot", "Assists extension of the smaller toes.", "تساعد على مدّ أصابع القدم الصغيرة.", ["Toe extension"], ["مدّ الأصابع"]],
  quadratus_plantae: ["Quadratus Plantae", "المربعة الأخمصية", "Foot", "Deep sole", "Assists the long toe flexor tendons and coordinates toe flexion.", "تساعد أوتار مثنيات الأصابع الطويلة وتنسق ثني أصابع القدم.", ["Assists toe flexion"], ["المساعدة في ثني الأصابع"]],
  temporalis: ["Temporalis", "الصدغية", "Jaw", "Side of skull", "A chewing muscle that elevates and retracts the jaw.", "عضلة للمضغ ترفع الفك وتسحبه للخلف.", ["Jaw elevation", "Jaw retraction"], ["رفع الفك", "سحب الفك للخلف"]],
  masseter: ["Masseter", "الماضغة", "Jaw", "Side of jaw", "A major chewing muscle that elevates the mandible.", "عضلة رئيسية للمضغ ترفع الفك السفلي.", ["Jaw elevation"], ["رفع الفك"]],
  medial_pterygoid: ["Medial Pterygoid", "الجناحية الإنسية", "Jaw", "Deep inner jaw", "Elevates and assists side-to-side movement of the jaw.", "ترفع الفك وتساعد على تحريكه جانبياً.", ["Jaw elevation", "Side-to-side movement"], ["رفع الفك", "تحريك الفك جانبياً"]],
  lateral_pterygoid: ["Lateral Pterygoid", "الجناحية الوحشية", "Jaw", "Deep jaw", "Moves the jaw forward and side-to-side and assists mouth opening.", "تقدم الفك وتحركه جانبياً وتساعد على فتح الفم.", ["Jaw protrusion", "Mouth opening"], ["تقديم الفك", "فتح الفم"]],
  tongue: ["Tongue Muscles", "عضلات اللسان", "Head", "Inside mouth", "Shape and move the tongue for speech, swallowing and food handling.", "تغيّر شكل اللسان وتحركه للكلام والبلع وتحريك الطعام.", ["Tongue movement"], ["تحريك اللسان"]],
  frontalis: ["Frontalis", "الجبهية", "Face", "Forehead", "Raises the eyebrows and wrinkles the forehead.", "ترفع الحاجبين وتجعّد الجبهة.", ["Eyebrow elevation"], ["رفع الحاجبين"]],
  occipitalis: ["Occipitalis", "القذالية", "Face", "Back of scalp", "Moves the scalp backward.", "تحرك فروة الرأس للخلف.", ["Scalp movement"], ["تحريك فروة الرأس"]],
  corrugator_supercilii: ["Corrugator Supercilii", "مقطبة الحاجب", "Face", "Between eyebrows", "Draws eyebrows inward and downward during frowning.", "تسحب الحاجبين للداخل والأسفل أثناء العبوس.", ["Eyebrow movement"], ["تحريك الحاجبين"]],
  orbicularis_oculi: ["Orbicularis Oculi", "الدائرية العينية", "Face", "Around eyes", "Closes the eyelids during blinking and squinting.", "تغلق الجفون أثناء الرمش وتضييق العينين.", ["Eyelid closure"], ["إغلاق الجفون"]],
  nasalis: ["Nasalis", "الأنفية", "Face", "Nose", "Moves nasal cartilage and changes nostril shape.", "تحرك غضاريف الأنف وتغيّر شكل فتحتي الأنف.", ["Nostril movement"], ["تحريك فتحتي الأنف"]],
  levator_labii_superioris_alaeque_nasi: ["Levator Labii Superioris Alaeque Nasi", "رافعة الشفة العليا وجناح الأنف", "Face", "Beside nose", "Raises upper lip and helps flare the nostril.", "ترفع الشفة العليا وتساعد على توسيع فتحة الأنف.", ["Upper-lip elevation", "Nostril dilation"], ["رفع الشفة العليا", "توسيع فتحة الأنف"]],
  levator_labii_superioris: ["Levator Labii Superioris", "رافعة الشفة العليا", "Face", "Beside upper lip", "Raises the upper lip.", "ترفع الشفة العليا.", ["Upper-lip elevation"], ["رفع الشفة العليا"]],
  zygomaticus_minor: ["Zygomaticus Minor", "الوجنية الصغرى", "Face", "Cheek", "Raises the upper lip during facial expression.", "ترفع الشفة العليا أثناء تعابير الوجه.", ["Upper-lip elevation"], ["رفع الشفة العليا"]],
  zygomaticus_major: ["Zygomaticus Major", "الوجنية الكبرى", "Face", "Cheek", "Pulls mouth corners upward during smiling.", "تسحب زوايا الفم للأعلى أثناء الابتسام.", ["Smile"], ["الابتسام"]],
  levator_anguli_oris: ["Levator Anguli Oris", "رافعة زاوية الفم", "Face", "Beside mouth", "Raises the corner of the mouth.", "ترفع زاوية الفم.", ["Mouth-corner elevation"], ["رفع زاوية الفم"]],
  buccinator: ["Buccinator", "المبوقة", "Face", "Cheek wall", "Compresses the cheek and keeps food between the teeth during chewing.", "تضغط الخد وتبقي الطعام بين الأسنان أثناء المضغ.", ["Cheek compression"], ["ضغط الخد"]],
  risorius: ["Risorius", "الضحكية", "Face", "Side of mouth", "Draws the corner of the mouth laterally.", "تسحب زاوية الفم جانبياً.", ["Mouth-corner retraction"], ["سحب زاوية الفم جانبياً"]],
  depressor_anguli_oris: ["Depressor Anguli Oris", "خافضة زاوية الفم", "Face", "Lower side of mouth", "Pulls the corners of the mouth downward.", "تسحب زوايا الفم للأسفل.", ["Mouth-corner depression"], ["خفض زاوية الفم"]],
  depressor_labii_inferioris: ["Depressor Labii Inferioris", "خافضة الشفة السفلى", "Face", "Lower lip", "Pulls the lower lip downward.", "تسحب الشفة السفلى للأسفل.", ["Lower-lip depression"], ["خفض الشفة السفلى"]],
  mentalis: ["Mentalis", "الذقنية", "Face", "Chin", "Raises and protrudes the lower lip and wrinkles the chin.", "ترفع الشفة السفلى وتبرزها وتجعّد جلد الذقن.", ["Lower-lip protrusion"], ["إبراز الشفة السفلى"]],
  auricular_muscles: ["Auricular Muscles", "عضلات الأذن", "Face", "Around outer ear", "Small muscles producing minor outer-ear movements in some people.", "عضلات صغيرة تحرك الأذن الخارجية بشكل محدود لدى بعض الأشخاص.", ["Minor ear movement"], ["تحريك الأذن"]],
  procerus: ["Procerus", "الهرمية", "Face", "Bridge of nose", "Draws skin between eyebrows downward.", "تسحب الجلد بين الحاجبين للأسفل.", ["Brow movement"], ["تحريك الحاجبين"]],
  orbicularis_oris: ["Orbicularis Oris", "الدائرية الفموية", "Face", "Around mouth", "Closes and purses the lips.", "تغلق الشفتين وتضمهما.", ["Lip closure"], ["إغلاق الشفتين"]],
  depressor_septi_nasi: ["Depressor Septi Nasi", "خافضة حاجز الأنف", "Face", "Base of nose", "Moves the nasal septum and tip downward.", "تحرك حاجز الأنف وطرفه للأسفل.", ["Nasal tip movement"], ["تحريك طرف الأنف"]],
  extraocular_muscles: ["Extraocular Muscles", "عضلات العين الخارجية", "Eye", "Around eyeball", "Move the eyeballs in different directions; they are not bodybuilding muscles.", "تحرك مقلتي العين باتجاهات مختلفة وليست عضلات للتضخيم الرياضي.", ["Eye movement"], ["تحريك العين"]]
};

const indirectSuggestions = {
  serratus_anterior: ["Push-Up Plus", "Wall Slide"],
  supraspinatus: ["Light Scaption Raise", "Pain-free Shoulder Abduction"],
  infraspinatus: ["Cable External Rotation", "Side-Lying External Rotation"],
  teres_minor: ["Cable External Rotation", "Side-Lying External Rotation"],
  subscapularis: ["Cable Internal Rotation", "Band Internal Rotation"],
  brachioradialis: ["Hammer Curl", "Reverse Curl"],
  tibialis_anterior: ["Tibialis Raise", "Band Dorsiflexion"],
  fibularis_longus: ["Band Eversion", "Single-Leg Balance"],
  fibularis_brevis: ["Band Eversion", "Single-Leg Balance"],
  adductor_longus: ["Adductor Machine", "Copenhagen Plank"],
  adductor_brevis: ["Adductor Machine", "Copenhagen Plank"],
  adductor_magnus: ["Adductor Machine", "Squat"],
  gracilis: ["Adductor Machine", "Side Lunge"],
  pectineus: ["Adductor Machine", "Controlled Hip Flexion"]
};

const anatomyEntry = (base, d) => ({
  commonName: d[0], arabicName: d[1], category: d[2], region: d[3], overview: d[4], overviewAr: d[5],
  anatomy: { origin: "Detailed attachment landmarks can be added from an anatomy reference.", insertion: "Detailed attachment landmarks can be added from an anatomy reference.", functions: d[6], functionsAr: d[7] },
  functions: d[6], functionsAr: d[7], exercises: [], trainingCategory: "Indirect / functional",
  recoveryHours: null, recoveryNote: "No separate gym recovery estimate: this structure is not normally isolated in bodybuilding.", weeklyFrequency: "Not separately programmed", restBetweenSetsSeconds: null,
  trainingNotes: "This structure is not normally isolated for bodybuilding. It works as part of coordinated movement or may need specific rehabilitation guidance. Do not add direct work if it causes pain.",
  progressTracking: "Track the relevant compound movement, coordination, pain-free range and control.",
  exerciseSuggestions: indirectSuggestions[base] || [],
  exerciseNote: "Movement examples only; these are not a prescription to isolate this small anatomical structure.", relatedMuscles: []
});

const muscleKnowledge = { ...gym };
for (const [base, data] of Object.entries(anatomy)) muscleKnowledge[base] = anatomyEntry(base, data);

// Alias common model naming variants to a shared knowledge entry.
const aliases = {
  trapezius_middle: "trapezius_middle", trapezius_lower: "trapezius_lower",
  biceps_brachii_short: "biceps_brachii_short", biceps_brachii_long: "biceps_brachii_long"
};



// -----------------------------------------------------------------------------
// WOLF MODEL LINKING DATA
// Source model: human-muscle-rig v1.2.0 (CC BY 4.0).
// Only structures whose model layer is "muscles" are included here.
// The model contains 258 side-specific structures representing 131 unique bases.
// -----------------------------------------------------------------------------
export const modelMuscleCatalog = [
  {
    "id": "rectus_abdominis_r",
    "base": "rectus_abdominis",
    "side": "right",
    "group": "abs",
    "part": null,
    "name": "Rectus abdominis",
    "latinName": "Musculus rectus abdominis",
    "germanName": "Gerader Bauchmuskel",
    "fma": [
      "FMA13377"
    ],
    "origin": "mixed",
    "mirror": "rectus_abdominis_l",
    "cell": 128,
    "triangles": 1330,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "rectus_abdominis_l",
    "base": "rectus_abdominis",
    "side": "left",
    "group": "abs",
    "part": null,
    "name": "Rectus abdominis",
    "latinName": "Musculus rectus abdominis",
    "germanName": "Gerader Bauchmuskel",
    "fma": [
      "FMA13378"
    ],
    "origin": "mixed",
    "mirror": "rectus_abdominis_r",
    "cell": 129,
    "triangles": 1330,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "external_oblique_r",
    "base": "external_oblique",
    "side": "right",
    "group": "obliques",
    "part": null,
    "name": "External oblique",
    "latinName": "Musculus obliquus externus abdominis",
    "germanName": "Äußerer schräger Bauchmuskel",
    "fma": [
      "FMA13336",
      "FMA21964"
    ],
    "origin": "bodyparts3d",
    "mirror": "external_oblique_l",
    "cell": 130,
    "triangles": 2514,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "external_oblique_l",
    "base": "external_oblique",
    "side": "left",
    "group": "obliques",
    "part": null,
    "name": "External oblique",
    "latinName": "Musculus obliquus externus abdominis",
    "germanName": "Äußerer schräger Bauchmuskel",
    "fma": [
      "FMA13337",
      "FMA21965"
    ],
    "origin": "bodyparts3d",
    "mirror": "external_oblique_r",
    "cell": 131,
    "triangles": 2514,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "internal_oblique_r",
    "base": "internal_oblique",
    "side": "right",
    "group": "obliques",
    "part": null,
    "name": "Internal oblique",
    "latinName": "Musculus obliquus internus abdominis",
    "germanName": "Innerer schräger Bauchmuskel",
    "fma": [
      "FMA13892"
    ],
    "origin": "bodyparts3d",
    "mirror": "internal_oblique_l",
    "cell": 132,
    "triangles": 1032,
    "variants": [
      "full"
    ]
  },
  {
    "id": "internal_oblique_l",
    "base": "internal_oblique",
    "side": "left",
    "group": "obliques",
    "part": null,
    "name": "Internal oblique",
    "latinName": "Musculus obliquus internus abdominis",
    "germanName": "Innerer schräger Bauchmuskel",
    "fma": [
      "FMA13893"
    ],
    "origin": "bodyparts3d",
    "mirror": "internal_oblique_r",
    "cell": 133,
    "triangles": 1032,
    "variants": [
      "full"
    ]
  },
  {
    "id": "transversus_abdominis_r",
    "base": "transversus_abdominis",
    "side": "right",
    "group": "deep_core",
    "part": null,
    "name": "Transversus abdominis",
    "latinName": "Musculus transversus abdominis",
    "germanName": "Querer Bauchmuskel",
    "fma": [
      "FMA22344"
    ],
    "origin": "bodyparts3d",
    "mirror": "transversus_abdominis_l",
    "cell": 134,
    "triangles": 1938,
    "variants": [
      "full"
    ]
  },
  {
    "id": "transversus_abdominis_l",
    "base": "transversus_abdominis",
    "side": "left",
    "group": "deep_core",
    "part": null,
    "name": "Transversus abdominis",
    "latinName": "Musculus transversus abdominis",
    "germanName": "Querer Bauchmuskel",
    "fma": [
      "FMA22345"
    ],
    "origin": "bodyparts3d",
    "mirror": "transversus_abdominis_r",
    "cell": 135,
    "triangles": 1938,
    "variants": [
      "full"
    ]
  },
  {
    "id": "quadratus_lumborum_r",
    "base": "quadratus_lumborum",
    "side": "right",
    "group": "deep_core",
    "part": null,
    "name": "Quadratus lumborum",
    "latinName": "Musculus quadratus lumborum",
    "germanName": "Quadratischer Lendenmuskel",
    "fma": [
      "FMA22348"
    ],
    "origin": "bodyparts3d",
    "mirror": "quadratus_lumborum_l",
    "cell": 136,
    "triangles": 392,
    "variants": [
      "full"
    ]
  },
  {
    "id": "quadratus_lumborum_l",
    "base": "quadratus_lumborum",
    "side": "left",
    "group": "deep_core",
    "part": null,
    "name": "Quadratus lumborum",
    "latinName": "Musculus quadratus lumborum",
    "germanName": "Quadratischer Lendenmuskel",
    "fma": [
      "FMA22349"
    ],
    "origin": "bodyparts3d",
    "mirror": "quadratus_lumborum_r",
    "cell": 137,
    "triangles": 392,
    "variants": [
      "full"
    ]
  },
  {
    "id": "latissimus_dorsi_r",
    "base": "latissimus_dorsi",
    "side": "right",
    "group": "lats",
    "part": null,
    "name": "Latissimus dorsi",
    "latinName": "Musculus latissimus dorsi",
    "germanName": "Breiter Rückenmuskel",
    "fma": [
      "FMA13358"
    ],
    "origin": "bodyparts3d",
    "mirror": "latissimus_dorsi_l",
    "cell": 138,
    "triangles": 1758,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "latissimus_dorsi_l",
    "base": "latissimus_dorsi",
    "side": "left",
    "group": "lats",
    "part": null,
    "name": "Latissimus dorsi",
    "latinName": "Musculus latissimus dorsi",
    "germanName": "Breiter Rückenmuskel",
    "fma": [
      "FMA13359"
    ],
    "origin": "bodyparts3d",
    "mirror": "latissimus_dorsi_r",
    "cell": 139,
    "triangles": 1758,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "serratus_anterior_r",
    "base": "serratus_anterior",
    "side": "right",
    "group": "serratus",
    "part": null,
    "name": "Serratus anterior",
    "latinName": "Musculus serratus anterior",
    "germanName": "Vorderer Sägezahnmuskel",
    "fma": [
      "FMA13398"
    ],
    "origin": "bodyparts3d",
    "mirror": "serratus_anterior_l",
    "cell": 140,
    "triangles": 1292,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "serratus_anterior_l",
    "base": "serratus_anterior",
    "side": "left",
    "group": "serratus",
    "part": null,
    "name": "Serratus anterior",
    "latinName": "Musculus serratus anterior",
    "germanName": "Vorderer Sägezahnmuskel",
    "fma": [
      "FMA13399"
    ],
    "origin": "bodyparts3d",
    "mirror": "serratus_anterior_r",
    "cell": 141,
    "triangles": 1292,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pectoralis_major_clavicular_r",
    "base": "pectoralis_major_clavicular",
    "side": "right",
    "group": "chest",
    "part": null,
    "name": "Pectoralis major, clavicular part",
    "latinName": "Musculus pectoralis major, pars clavicularis",
    "germanName": "Großer Brustmuskel, Schlüsselbeinanteil",
    "fma": [
      "FMA34690"
    ],
    "origin": "bodyparts3d",
    "mirror": "pectoralis_major_clavicular_l",
    "cell": 142,
    "triangles": 318,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pectoralis_major_clavicular_l",
    "base": "pectoralis_major_clavicular",
    "side": "left",
    "group": "chest",
    "part": null,
    "name": "Pectoralis major, clavicular part",
    "latinName": "Musculus pectoralis major, pars clavicularis",
    "germanName": "Großer Brustmuskel, Schlüsselbeinanteil",
    "fma": [
      "FMA34691"
    ],
    "origin": "bodyparts3d",
    "mirror": "pectoralis_major_clavicular_r",
    "cell": 143,
    "triangles": 318,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pectoralis_major_sternocostal_r",
    "base": "pectoralis_major_sternocostal",
    "side": "right",
    "group": "chest",
    "part": null,
    "name": "Pectoralis major, sternocostal part",
    "latinName": "Musculus pectoralis major, pars sternocostalis",
    "germanName": "Großer Brustmuskel, Brustbein-Rippen-Anteil",
    "fma": [
      "FMA79979"
    ],
    "origin": "bodyparts3d",
    "mirror": "pectoralis_major_sternocostal_l",
    "cell": 144,
    "triangles": 1222,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pectoralis_major_sternocostal_l",
    "base": "pectoralis_major_sternocostal",
    "side": "left",
    "group": "chest",
    "part": null,
    "name": "Pectoralis major, sternocostal part",
    "latinName": "Musculus pectoralis major, pars sternocostalis",
    "germanName": "Großer Brustmuskel, Brustbein-Rippen-Anteil",
    "fma": [
      "FMA79980"
    ],
    "origin": "bodyparts3d",
    "mirror": "pectoralis_major_sternocostal_r",
    "cell": 145,
    "triangles": 1222,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pectoralis_major_abdominal_r",
    "base": "pectoralis_major_abdominal",
    "side": "right",
    "group": "chest",
    "part": null,
    "name": "Pectoralis major, abdominal part",
    "latinName": "Musculus pectoralis major, pars abdominalis",
    "germanName": "Großer Brustmuskel, Bauchanteil",
    "fma": [
      "FMA45874"
    ],
    "origin": "bodyparts3d",
    "mirror": "pectoralis_major_abdominal_l",
    "cell": 146,
    "triangles": 252,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pectoralis_major_abdominal_l",
    "base": "pectoralis_major_abdominal",
    "side": "left",
    "group": "chest",
    "part": null,
    "name": "Pectoralis major, abdominal part",
    "latinName": "Musculus pectoralis major, pars abdominalis",
    "germanName": "Großer Brustmuskel, Bauchanteil",
    "fma": [
      "FMA45875"
    ],
    "origin": "bodyparts3d",
    "mirror": "pectoralis_major_abdominal_r",
    "cell": 147,
    "triangles": 252,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pectoralis_minor_r",
    "base": "pectoralis_minor",
    "side": "right",
    "group": "chest",
    "part": null,
    "name": "Pectoralis minor",
    "latinName": "Musculus pectoralis minor",
    "germanName": "Kleiner Brustmuskel",
    "fma": [
      "FMA13375"
    ],
    "origin": "bodyparts3d",
    "mirror": "pectoralis_minor_l",
    "cell": 148,
    "triangles": 272,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pectoralis_minor_l",
    "base": "pectoralis_minor",
    "side": "left",
    "group": "chest",
    "part": null,
    "name": "Pectoralis minor",
    "latinName": "Musculus pectoralis minor",
    "germanName": "Kleiner Brustmuskel",
    "fma": [
      "FMA13376"
    ],
    "origin": "bodyparts3d",
    "mirror": "pectoralis_minor_r",
    "cell": 149,
    "triangles": 272,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "trapezius_middle_r",
    "base": "trapezius_middle",
    "side": "right",
    "group": "traps",
    "part": null,
    "name": "Trapezius, middle part",
    "latinName": "Musculus trapezius, pars transversa",
    "germanName": "Trapezmuskel, mittlerer Anteil",
    "fma": [
      "FMA33584"
    ],
    "origin": "bodyparts3d",
    "mirror": "trapezius_middle_l",
    "cell": 150,
    "triangles": 388,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "trapezius_middle_l",
    "base": "trapezius_middle",
    "side": "left",
    "group": "traps",
    "part": null,
    "name": "Trapezius, middle part",
    "latinName": "Musculus trapezius, pars transversa",
    "germanName": "Trapezmuskel, mittlerer Anteil",
    "fma": [
      "FMA33585"
    ],
    "origin": "bodyparts3d",
    "mirror": "trapezius_middle_r",
    "cell": 151,
    "triangles": 388,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "trapezius_lower_r",
    "base": "trapezius_lower",
    "side": "right",
    "group": "traps",
    "part": null,
    "name": "Trapezius, lower part",
    "latinName": "Musculus trapezius, pars ascendens",
    "germanName": "Trapezmuskel, unterer Anteil",
    "fma": [
      "FMA33581"
    ],
    "origin": "bodyparts3d",
    "mirror": "trapezius_lower_l",
    "cell": 152,
    "triangles": 948,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "trapezius_lower_l",
    "base": "trapezius_lower",
    "side": "left",
    "group": "traps",
    "part": null,
    "name": "Trapezius, lower part",
    "latinName": "Musculus trapezius, pars ascendens",
    "germanName": "Trapezmuskel, unterer Anteil",
    "fma": [
      "FMA33583"
    ],
    "origin": "bodyparts3d",
    "mirror": "trapezius_lower_r",
    "cell": 153,
    "triangles": 948,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "rhomboids_r",
    "base": "rhomboids",
    "side": "right",
    "group": "upper_back",
    "part": null,
    "name": "Rhomboids",
    "latinName": "Musculi rhomboidei",
    "germanName": "Rautenmuskeln",
    "fma": [
      "FMA13381",
      "FMA13383"
    ],
    "origin": "bodyparts3d",
    "mirror": "rhomboids_l",
    "cell": 154,
    "triangles": 352,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "rhomboids_l",
    "base": "rhomboids",
    "side": "left",
    "group": "upper_back",
    "part": null,
    "name": "Rhomboids",
    "latinName": "Musculi rhomboidei",
    "germanName": "Rautenmuskeln",
    "fma": [
      "FMA13382",
      "FMA13384"
    ],
    "origin": "bodyparts3d",
    "mirror": "rhomboids_r",
    "cell": 155,
    "triangles": 352,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "teres_major_r",
    "base": "teres_major",
    "side": "right",
    "group": "upper_back",
    "part": null,
    "name": "Teres major",
    "latinName": "Musculus teres major",
    "germanName": "Großer Rundmuskel",
    "fma": [
      "FMA32551"
    ],
    "origin": "bodyparts3d",
    "mirror": "teres_major_l",
    "cell": 156,
    "triangles": 244,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "teres_major_l",
    "base": "teres_major",
    "side": "left",
    "group": "upper_back",
    "part": null,
    "name": "Teres major",
    "latinName": "Musculus teres major",
    "germanName": "Großer Rundmuskel",
    "fma": [
      "FMA32552"
    ],
    "origin": "bodyparts3d",
    "mirror": "teres_major_r",
    "cell": 157,
    "triangles": 244,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "erector_spinae_r",
    "base": "erector_spinae",
    "side": "right",
    "group": "lower_back",
    "part": null,
    "name": "Erector spinae",
    "latinName": "Musculus erector spinae",
    "germanName": "Rückenstrecker",
    "fma": [
      "FMA22740",
      "FMA22742",
      "FMA22744",
      "FMA22751",
      "FMA22754",
      "FMA22757",
      "FMA22779",
      "FMA77179"
    ],
    "origin": "bodyparts3d",
    "mirror": "erector_spinae_l",
    "cell": 158,
    "triangles": 2092,
    "variants": [
      "full"
    ]
  },
  {
    "id": "erector_spinae_l",
    "base": "erector_spinae",
    "side": "left",
    "group": "lower_back",
    "part": null,
    "name": "Erector spinae",
    "latinName": "Musculus erector spinae",
    "germanName": "Rückenstrecker",
    "fma": [
      "FMA22741",
      "FMA22743",
      "FMA22745",
      "FMA22753",
      "FMA22756",
      "FMA22758",
      "FMA22780",
      "FMA77179"
    ],
    "origin": "bodyparts3d",
    "mirror": "erector_spinae_r",
    "cell": 159,
    "triangles": 2092,
    "variants": [
      "full"
    ]
  },
  {
    "id": "deep_spinal_muscles_r",
    "base": "deep_spinal_muscles",
    "side": "right",
    "group": "lower_back",
    "part": null,
    "name": "Deep spinal muscles (multifidus group)",
    "latinName": "Musculi transversospinales",
    "germanName": "Tiefe Rückenmuskeln (Multifidus-Gruppe)",
    "fma": [
      "FMA22850",
      "FMA22851",
      "FMA22872",
      "FMA22878",
      "FMA23083",
      "FMA23089"
    ],
    "origin": "bodyparts3d",
    "mirror": "deep_spinal_muscles_l",
    "cell": 160,
    "triangles": 1260,
    "variants": [
      "full"
    ]
  },
  {
    "id": "deep_spinal_muscles_l",
    "base": "deep_spinal_muscles",
    "side": "left",
    "group": "lower_back",
    "part": null,
    "name": "Deep spinal muscles (multifidus group)",
    "latinName": "Musculi transversospinales",
    "germanName": "Tiefe Rückenmuskeln (Multifidus-Gruppe)",
    "fma": [
      "FMA22850",
      "FMA22851",
      "FMA22873",
      "FMA22879",
      "FMA23083",
      "FMA23090"
    ],
    "origin": "bodyparts3d",
    "mirror": "deep_spinal_muscles_r",
    "cell": 161,
    "triangles": 1260,
    "variants": [
      "full"
    ]
  },
  {
    "id": "serratus_posterior_inferior_r",
    "base": "serratus_posterior_inferior",
    "side": "right",
    "group": "lower_back",
    "part": null,
    "name": "Serratus posterior inferior",
    "latinName": "Musculus serratus posterior inferior",
    "germanName": "Hinterer unterer Sägezahnmuskel",
    "fma": [
      "FMA13405"
    ],
    "origin": "bodyparts3d",
    "mirror": "serratus_posterior_inferior_l",
    "cell": 162,
    "triangles": 480,
    "variants": [
      "full"
    ]
  },
  {
    "id": "serratus_posterior_inferior_l",
    "base": "serratus_posterior_inferior",
    "side": "left",
    "group": "lower_back",
    "part": null,
    "name": "Serratus posterior inferior",
    "latinName": "Musculus serratus posterior inferior",
    "germanName": "Hinterer unterer Sägezahnmuskel",
    "fma": [
      "FMA13406"
    ],
    "origin": "bodyparts3d",
    "mirror": "serratus_posterior_inferior_r",
    "cell": 163,
    "triangles": 480,
    "variants": [
      "full"
    ]
  },
  {
    "id": "intercostals_r",
    "base": "intercostals",
    "side": "right",
    "group": "intercostals",
    "part": null,
    "name": "Intercostal muscles",
    "latinName": "Musculi intercostales",
    "germanName": "Zwischenrippenmuskeln",
    "fma": [
      "FMA9756",
      "FMA9757",
      "FMA9758"
    ],
    "origin": "bodyparts3d",
    "mirror": "intercostals_l",
    "cell": 164,
    "triangles": 2948,
    "variants": [
      "full"
    ]
  },
  {
    "id": "intercostals_l",
    "base": "intercostals",
    "side": "left",
    "group": "intercostals",
    "part": null,
    "name": "Intercostal muscles",
    "latinName": "Musculi intercostales",
    "germanName": "Zwischenrippenmuskeln",
    "fma": [
      "FMA9756",
      "FMA9757",
      "FMA9758"
    ],
    "origin": "bodyparts3d",
    "mirror": "intercostals_r",
    "cell": 165,
    "triangles": 2948,
    "variants": [
      "full"
    ]
  },
  {
    "id": "sternocleidomastoid_r",
    "base": "sternocleidomastoid",
    "side": "right",
    "group": "neck",
    "part": null,
    "name": "Sternocleidomastoid",
    "latinName": "Musculus sternocleidomastoideus",
    "germanName": "Kopfwender",
    "fma": [
      "FMA13408"
    ],
    "origin": "bodyparts3d",
    "mirror": "sternocleidomastoid_l",
    "cell": 166,
    "triangles": 340,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "sternocleidomastoid_l",
    "base": "sternocleidomastoid",
    "side": "left",
    "group": "neck",
    "part": null,
    "name": "Sternocleidomastoid",
    "latinName": "Musculus sternocleidomastoideus",
    "germanName": "Kopfwender",
    "fma": [
      "FMA13409"
    ],
    "origin": "bodyparts3d",
    "mirror": "sternocleidomastoid_r",
    "cell": 167,
    "triangles": 340,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "scalenes_r",
    "base": "scalenes",
    "side": "right",
    "group": "neck",
    "part": null,
    "name": "Scalene muscles",
    "latinName": "Musculi scaleni",
    "germanName": "Treppenmuskeln",
    "fma": [
      "FMA13388",
      "FMA13390",
      "FMA13392"
    ],
    "origin": "bodyparts3d",
    "mirror": "scalenes_l",
    "cell": 168,
    "triangles": 168,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "scalenes_l",
    "base": "scalenes",
    "side": "left",
    "group": "neck",
    "part": null,
    "name": "Scalene muscles",
    "latinName": "Musculi scaleni",
    "germanName": "Treppenmuskeln",
    "fma": [
      "FMA13389",
      "FMA13391",
      "FMA13393"
    ],
    "origin": "bodyparts3d",
    "mirror": "scalenes_r",
    "cell": 169,
    "triangles": 168,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "levator_scapulae_r",
    "base": "levator_scapulae",
    "side": "right",
    "group": "neck",
    "part": null,
    "name": "Levator scapulae",
    "latinName": "Musculus levator scapulae",
    "germanName": "Schulterblattheber",
    "fma": [
      "FMA32540"
    ],
    "origin": "bodyparts3d",
    "mirror": "levator_scapulae_l",
    "cell": 170,
    "triangles": 206,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "levator_scapulae_l",
    "base": "levator_scapulae",
    "side": "left",
    "group": "neck",
    "part": null,
    "name": "Levator scapulae",
    "latinName": "Musculus levator scapulae",
    "germanName": "Schulterblattheber",
    "fma": [
      "FMA32541"
    ],
    "origin": "bodyparts3d",
    "mirror": "levator_scapulae_r",
    "cell": 171,
    "triangles": 206,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "splenius_r",
    "base": "splenius",
    "side": "right",
    "group": "neck",
    "part": null,
    "name": "Splenius",
    "latinName": "Musculus splenius",
    "germanName": "Riemenmuskel",
    "fma": [
      "FMA22726",
      "FMA22728"
    ],
    "origin": "bodyparts3d",
    "mirror": "splenius_l",
    "cell": 172,
    "triangles": 452,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "splenius_l",
    "base": "splenius",
    "side": "left",
    "group": "neck",
    "part": null,
    "name": "Splenius",
    "latinName": "Musculus splenius",
    "germanName": "Riemenmuskel",
    "fma": [
      "FMA22727",
      "FMA22729"
    ],
    "origin": "bodyparts3d",
    "mirror": "splenius_r",
    "cell": 173,
    "triangles": 452,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "semispinalis_capitis_r",
    "base": "semispinalis_capitis",
    "side": "right",
    "group": "neck",
    "part": null,
    "name": "Semispinalis capitis",
    "latinName": "Musculus semispinalis capitis",
    "germanName": "Halbdornmuskel des Kopfes",
    "fma": [
      "FMA22874",
      "FMA22876"
    ],
    "origin": "bodyparts3d",
    "mirror": "semispinalis_capitis_l",
    "cell": 174,
    "triangles": 290,
    "variants": [
      "full"
    ]
  },
  {
    "id": "semispinalis_capitis_l",
    "base": "semispinalis_capitis",
    "side": "left",
    "group": "neck",
    "part": null,
    "name": "Semispinalis capitis",
    "latinName": "Musculus semispinalis capitis",
    "germanName": "Halbdornmuskel des Kopfes",
    "fma": [
      "FMA22875",
      "FMA22877"
    ],
    "origin": "bodyparts3d",
    "mirror": "semispinalis_capitis_r",
    "cell": 175,
    "triangles": 290,
    "variants": [
      "full"
    ]
  },
  {
    "id": "infrahyoid_muscles_r",
    "base": "infrahyoid_muscles",
    "side": "right",
    "group": "neck",
    "part": null,
    "name": "Infrahyoid muscles",
    "latinName": "Musculi infrahyoidei",
    "germanName": "Untere Zungenbeinmuskeln",
    "fma": [
      "FMA13346",
      "FMA13348",
      "FMA13350",
      "FMA13352"
    ],
    "origin": "bodyparts3d",
    "mirror": "infrahyoid_muscles_l",
    "cell": 176,
    "triangles": 272,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "infrahyoid_muscles_l",
    "base": "infrahyoid_muscles",
    "side": "left",
    "group": "neck",
    "part": null,
    "name": "Infrahyoid muscles",
    "latinName": "Musculi infrahyoidei",
    "germanName": "Untere Zungenbeinmuskeln",
    "fma": [
      "FMA13347",
      "FMA13349",
      "FMA13351",
      "FMA13353"
    ],
    "origin": "bodyparts3d",
    "mirror": "infrahyoid_muscles_r",
    "cell": 177,
    "triangles": 272,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "trapezius_upper_r",
    "base": "trapezius_upper",
    "side": "right",
    "group": "traps",
    "part": null,
    "name": "Trapezius, upper part",
    "latinName": "Musculus trapezius, pars descendens",
    "germanName": "Trapezmuskel, oberer Anteil",
    "fma": [
      "FMA33586"
    ],
    "origin": "bodyparts3d",
    "mirror": "trapezius_upper_l",
    "cell": 178,
    "triangles": 604,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "trapezius_upper_l",
    "base": "trapezius_upper",
    "side": "left",
    "group": "traps",
    "part": null,
    "name": "Trapezius, upper part",
    "latinName": "Musculus trapezius, pars descendens",
    "germanName": "Trapezmuskel, oberer Anteil",
    "fma": [
      "FMA33587"
    ],
    "origin": "bodyparts3d",
    "mirror": "trapezius_upper_r",
    "cell": 179,
    "triangles": 604,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "deltoid_anterior_r",
    "base": "deltoid_anterior",
    "side": "right",
    "group": "shoulders",
    "part": null,
    "name": "Deltoid, front part",
    "latinName": "Musculus deltoideus, pars clavicularis",
    "germanName": "Deltamuskel, vorderer Anteil",
    "fma": [
      "FMA34680"
    ],
    "origin": "bodyparts3d",
    "mirror": "deltoid_anterior_l",
    "cell": 180,
    "triangles": 360,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "deltoid_anterior_l",
    "base": "deltoid_anterior",
    "side": "left",
    "group": "shoulders",
    "part": null,
    "name": "Deltoid, front part",
    "latinName": "Musculus deltoideus, pars clavicularis",
    "germanName": "Deltamuskel, vorderer Anteil",
    "fma": [
      "FMA34681"
    ],
    "origin": "bodyparts3d",
    "mirror": "deltoid_anterior_r",
    "cell": 181,
    "triangles": 360,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "deltoid_lateral_r",
    "base": "deltoid_lateral",
    "side": "right",
    "group": "shoulders",
    "part": null,
    "name": "Deltoid, middle part",
    "latinName": "Musculus deltoideus, pars acromialis",
    "germanName": "Deltamuskel, mittlerer Anteil",
    "fma": [
      "FMA34682"
    ],
    "origin": "bodyparts3d",
    "mirror": "deltoid_lateral_l",
    "cell": 182,
    "triangles": 428,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "deltoid_lateral_l",
    "base": "deltoid_lateral",
    "side": "left",
    "group": "shoulders",
    "part": null,
    "name": "Deltoid, middle part",
    "latinName": "Musculus deltoideus, pars acromialis",
    "germanName": "Deltamuskel, mittlerer Anteil",
    "fma": [
      "FMA34683"
    ],
    "origin": "bodyparts3d",
    "mirror": "deltoid_lateral_r",
    "cell": 183,
    "triangles": 428,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "deltoid_posterior_r",
    "base": "deltoid_posterior",
    "side": "right",
    "group": "shoulders",
    "part": null,
    "name": "Deltoid, rear part",
    "latinName": "Musculus deltoideus, pars spinalis",
    "germanName": "Deltamuskel, hinterer Anteil",
    "fma": [
      "FMA34684"
    ],
    "origin": "bodyparts3d",
    "mirror": "deltoid_posterior_l",
    "cell": 184,
    "triangles": 598,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "deltoid_posterior_l",
    "base": "deltoid_posterior",
    "side": "left",
    "group": "shoulders",
    "part": null,
    "name": "Deltoid, rear part",
    "latinName": "Musculus deltoideus, pars spinalis",
    "germanName": "Deltamuskel, hinterer Anteil",
    "fma": [
      "FMA34685"
    ],
    "origin": "bodyparts3d",
    "mirror": "deltoid_posterior_r",
    "cell": 185,
    "triangles": 598,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "supraspinatus_r",
    "base": "supraspinatus",
    "side": "right",
    "group": "rotator_cuff",
    "part": null,
    "name": "Supraspinatus",
    "latinName": "Musculus supraspinatus",
    "germanName": "Obergrätenmuskel",
    "fma": [
      "FMA32544"
    ],
    "origin": "bodyparts3d",
    "mirror": "supraspinatus_l",
    "cell": 186,
    "triangles": 226,
    "variants": [
      "full"
    ]
  },
  {
    "id": "supraspinatus_l",
    "base": "supraspinatus",
    "side": "left",
    "group": "rotator_cuff",
    "part": null,
    "name": "Supraspinatus",
    "latinName": "Musculus supraspinatus",
    "germanName": "Obergrätenmuskel",
    "fma": [
      "FMA32545"
    ],
    "origin": "bodyparts3d",
    "mirror": "supraspinatus_r",
    "cell": 187,
    "triangles": 226,
    "variants": [
      "full"
    ]
  },
  {
    "id": "infraspinatus_r",
    "base": "infraspinatus",
    "side": "right",
    "group": "rotator_cuff",
    "part": null,
    "name": "Infraspinatus",
    "latinName": "Musculus infraspinatus",
    "germanName": "Untergrätenmuskel",
    "fma": [
      "FMA32547"
    ],
    "origin": "bodyparts3d",
    "mirror": "infraspinatus_l",
    "cell": 188,
    "triangles": 478,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "infraspinatus_l",
    "base": "infraspinatus",
    "side": "left",
    "group": "rotator_cuff",
    "part": null,
    "name": "Infraspinatus",
    "latinName": "Musculus infraspinatus",
    "germanName": "Untergrätenmuskel",
    "fma": [
      "FMA32548"
    ],
    "origin": "bodyparts3d",
    "mirror": "infraspinatus_r",
    "cell": 189,
    "triangles": 478,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "teres_minor_r",
    "base": "teres_minor",
    "side": "right",
    "group": "rotator_cuff",
    "part": null,
    "name": "Teres minor",
    "latinName": "Musculus teres minor",
    "germanName": "Kleiner Rundmuskel",
    "fma": [
      "FMA32553"
    ],
    "origin": "bodyparts3d",
    "mirror": "teres_minor_l",
    "cell": 190,
    "triangles": 188,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "teres_minor_l",
    "base": "teres_minor",
    "side": "left",
    "group": "rotator_cuff",
    "part": null,
    "name": "Teres minor",
    "latinName": "Musculus teres minor",
    "germanName": "Kleiner Rundmuskel",
    "fma": [
      "FMA32554"
    ],
    "origin": "bodyparts3d",
    "mirror": "teres_minor_r",
    "cell": 191,
    "triangles": 188,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "subscapularis_r",
    "base": "subscapularis",
    "side": "right",
    "group": "rotator_cuff",
    "part": null,
    "name": "Subscapularis",
    "latinName": "Musculus subscapularis",
    "germanName": "Unterschulterblattmuskel",
    "fma": [
      "FMA13414"
    ],
    "origin": "bodyparts3d",
    "mirror": "subscapularis_l",
    "cell": 192,
    "triangles": 686,
    "variants": [
      "full"
    ]
  },
  {
    "id": "subscapularis_l",
    "base": "subscapularis",
    "side": "left",
    "group": "rotator_cuff",
    "part": null,
    "name": "Subscapularis",
    "latinName": "Musculus subscapularis",
    "germanName": "Unterschulterblattmuskel",
    "fma": [
      "FMA13415"
    ],
    "origin": "bodyparts3d",
    "mirror": "subscapularis_r",
    "cell": 193,
    "triangles": 686,
    "variants": [
      "full"
    ]
  },
  {
    "id": "biceps_brachii_long_r",
    "base": "biceps_brachii_long",
    "side": "right",
    "group": "biceps",
    "part": null,
    "name": "Biceps brachii, long head",
    "latinName": "Musculus biceps brachii, caput longum",
    "germanName": "Bizeps, langer Kopf",
    "fma": [
      "FMA37686"
    ],
    "origin": "bodyparts3d",
    "mirror": "biceps_brachii_long_l",
    "cell": 194,
    "triangles": 460,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "biceps_brachii_long_l",
    "base": "biceps_brachii_long",
    "side": "left",
    "group": "biceps",
    "part": null,
    "name": "Biceps brachii, long head",
    "latinName": "Musculus biceps brachii, caput longum",
    "germanName": "Bizeps, langer Kopf",
    "fma": [
      "FMA37687"
    ],
    "origin": "bodyparts3d",
    "mirror": "biceps_brachii_long_r",
    "cell": 195,
    "triangles": 460,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "biceps_brachii_short_r",
    "base": "biceps_brachii_short",
    "side": "right",
    "group": "biceps",
    "part": null,
    "name": "Biceps brachii, short head",
    "latinName": "Musculus biceps brachii, caput breve",
    "germanName": "Bizeps, kurzer Kopf",
    "fma": [
      "FMA37684"
    ],
    "origin": "bodyparts3d",
    "mirror": "biceps_brachii_short_l",
    "cell": 196,
    "triangles": 398,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "biceps_brachii_short_l",
    "base": "biceps_brachii_short",
    "side": "left",
    "group": "biceps",
    "part": null,
    "name": "Biceps brachii, short head",
    "latinName": "Musculus biceps brachii, caput breve",
    "germanName": "Bizeps, kurzer Kopf",
    "fma": [
      "FMA37685"
    ],
    "origin": "bodyparts3d",
    "mirror": "biceps_brachii_short_r",
    "cell": 197,
    "triangles": 398,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "coracobrachialis_r",
    "base": "coracobrachialis",
    "side": "right",
    "group": "biceps",
    "part": null,
    "name": "Coracobrachialis",
    "latinName": "Musculus coracobrachialis",
    "germanName": "Hakenarmmuskel",
    "fma": [
      "FMA37665"
    ],
    "origin": "bodyparts3d",
    "mirror": "coracobrachialis_l",
    "cell": 198,
    "triangles": 168,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "coracobrachialis_l",
    "base": "coracobrachialis",
    "side": "left",
    "group": "biceps",
    "part": null,
    "name": "Coracobrachialis",
    "latinName": "Musculus coracobrachialis",
    "germanName": "Hakenarmmuskel",
    "fma": [
      "FMA37666"
    ],
    "origin": "bodyparts3d",
    "mirror": "coracobrachialis_r",
    "cell": 199,
    "triangles": 168,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "brachialis_r",
    "base": "brachialis",
    "side": "right",
    "group": "biceps",
    "part": null,
    "name": "Brachialis",
    "latinName": "Musculus brachialis",
    "germanName": "Armbeuger",
    "fma": [
      "FMA37668"
    ],
    "origin": "bodyparts3d",
    "mirror": "brachialis_l",
    "cell": 200,
    "triangles": 494,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "brachialis_l",
    "base": "brachialis",
    "side": "left",
    "group": "biceps",
    "part": null,
    "name": "Brachialis",
    "latinName": "Musculus brachialis",
    "germanName": "Armbeuger",
    "fma": [
      "FMA37669"
    ],
    "origin": "bodyparts3d",
    "mirror": "brachialis_r",
    "cell": 201,
    "triangles": 494,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "triceps_long_r",
    "base": "triceps_long",
    "side": "right",
    "group": "triceps",
    "part": null,
    "name": "Triceps brachii, long head",
    "latinName": "Musculus triceps brachii, caput longum",
    "germanName": "Trizeps, langer Kopf",
    "fma": [
      "FMA37699"
    ],
    "origin": "bodyparts3d",
    "mirror": "triceps_long_l",
    "cell": 202,
    "triangles": 526,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "triceps_long_l",
    "base": "triceps_long",
    "side": "left",
    "group": "triceps",
    "part": null,
    "name": "Triceps brachii, long head",
    "latinName": "Musculus triceps brachii, caput longum",
    "germanName": "Trizeps, langer Kopf",
    "fma": [
      "FMA37700"
    ],
    "origin": "bodyparts3d",
    "mirror": "triceps_long_r",
    "cell": 203,
    "triangles": 526,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "triceps_lateral_r",
    "base": "triceps_lateral",
    "side": "right",
    "group": "triceps",
    "part": null,
    "name": "Triceps brachii, lateral head",
    "latinName": "Musculus triceps brachii, caput laterale",
    "germanName": "Trizeps, seitlicher Kopf",
    "fma": [
      "FMA37697"
    ],
    "origin": "bodyparts3d",
    "mirror": "triceps_lateral_l",
    "cell": 204,
    "triangles": 502,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "triceps_lateral_l",
    "base": "triceps_lateral",
    "side": "left",
    "group": "triceps",
    "part": null,
    "name": "Triceps brachii, lateral head",
    "latinName": "Musculus triceps brachii, caput laterale",
    "germanName": "Trizeps, seitlicher Kopf",
    "fma": [
      "FMA37698"
    ],
    "origin": "bodyparts3d",
    "mirror": "triceps_lateral_r",
    "cell": 205,
    "triangles": 502,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "triceps_medial_r",
    "base": "triceps_medial",
    "side": "right",
    "group": "triceps",
    "part": null,
    "name": "Triceps brachii, medial head",
    "latinName": "Musculus triceps brachii, caput mediale",
    "germanName": "Trizeps, innerer Kopf",
    "fma": [
      "FMA37695"
    ],
    "origin": "bodyparts3d",
    "mirror": "triceps_medial_l",
    "cell": 206,
    "triangles": 384,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "triceps_medial_l",
    "base": "triceps_medial",
    "side": "left",
    "group": "triceps",
    "part": null,
    "name": "Triceps brachii, medial head",
    "latinName": "Musculus triceps brachii, caput mediale",
    "germanName": "Trizeps, innerer Kopf",
    "fma": [
      "FMA37696"
    ],
    "origin": "bodyparts3d",
    "mirror": "triceps_medial_r",
    "cell": 207,
    "triangles": 384,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "anconeus_r",
    "base": "anconeus",
    "side": "right",
    "group": "triceps",
    "part": null,
    "name": "Anconeus",
    "latinName": "Musculus anconeus",
    "germanName": "Ellenbogenhöckermuskel",
    "fma": [
      "FMA37705"
    ],
    "origin": "bodyparts3d",
    "mirror": "anconeus_l",
    "cell": 208,
    "triangles": 100,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "anconeus_l",
    "base": "anconeus",
    "side": "left",
    "group": "triceps",
    "part": null,
    "name": "Anconeus",
    "latinName": "Musculus anconeus",
    "germanName": "Ellenbogenhöckermuskel",
    "fma": [
      "FMA37706"
    ],
    "origin": "bodyparts3d",
    "mirror": "anconeus_r",
    "cell": 209,
    "triangles": 100,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "brachioradialis_r",
    "base": "brachioradialis",
    "side": "right",
    "group": "forearm_extensors",
    "part": null,
    "name": "Brachioradialis",
    "latinName": "Musculus brachioradialis",
    "germanName": "Oberarmspeichenmuskel",
    "fma": [
      "FMA38486"
    ],
    "origin": "bodyparts3d",
    "mirror": "brachioradialis_l",
    "cell": 210,
    "triangles": 470,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "brachioradialis_l",
    "base": "brachioradialis",
    "side": "left",
    "group": "forearm_extensors",
    "part": null,
    "name": "Brachioradialis",
    "latinName": "Musculus brachioradialis",
    "germanName": "Oberarmspeichenmuskel",
    "fma": [
      "FMA38487"
    ],
    "origin": "bodyparts3d",
    "mirror": "brachioradialis_r",
    "cell": 211,
    "triangles": 470,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pronator_teres_r",
    "base": "pronator_teres",
    "side": "right",
    "group": "forearm_flexors",
    "part": null,
    "name": "Pronator teres",
    "latinName": "Musculus pronator teres",
    "germanName": "Runder Einwärtsdreher",
    "fma": [
      "FMA38560",
      "FMA38562"
    ],
    "origin": "bodyparts3d",
    "mirror": "pronator_teres_l",
    "cell": 212,
    "triangles": 176,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pronator_teres_l",
    "base": "pronator_teres",
    "side": "left",
    "group": "forearm_flexors",
    "part": null,
    "name": "Pronator teres",
    "latinName": "Musculus pronator teres",
    "germanName": "Runder Einwärtsdreher",
    "fma": [
      "FMA38561",
      "FMA38563"
    ],
    "origin": "bodyparts3d",
    "mirror": "pronator_teres_r",
    "cell": 213,
    "triangles": 176,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_carpi_radialis_r",
    "base": "flexor_carpi_radialis",
    "side": "right",
    "group": "forearm_flexors",
    "part": null,
    "name": "Flexor carpi radialis",
    "latinName": "Musculus flexor carpi radialis",
    "germanName": "Speichenseitiger Handbeuger",
    "fma": [
      "FMA38460"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_carpi_radialis_l",
    "cell": 214,
    "triangles": 258,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_carpi_radialis_l",
    "base": "flexor_carpi_radialis",
    "side": "left",
    "group": "forearm_flexors",
    "part": null,
    "name": "Flexor carpi radialis",
    "latinName": "Musculus flexor carpi radialis",
    "germanName": "Speichenseitiger Handbeuger",
    "fma": [
      "FMA38461"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_carpi_radialis_r",
    "cell": 215,
    "triangles": 258,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "palmaris_longus_r",
    "base": "palmaris_longus",
    "side": "right",
    "group": "forearm_flexors",
    "part": null,
    "name": "Palmaris longus",
    "latinName": "Musculus palmaris longus",
    "germanName": "Langer Hohlhandmuskel",
    "fma": [
      "FMA38463"
    ],
    "origin": "bodyparts3d",
    "mirror": "palmaris_longus_l",
    "cell": 216,
    "triangles": 300,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "palmaris_longus_l",
    "base": "palmaris_longus",
    "side": "left",
    "group": "forearm_flexors",
    "part": null,
    "name": "Palmaris longus",
    "latinName": "Musculus palmaris longus",
    "germanName": "Langer Hohlhandmuskel",
    "fma": [
      "FMA38464"
    ],
    "origin": "bodyparts3d",
    "mirror": "palmaris_longus_r",
    "cell": 217,
    "triangles": 300,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_carpi_ulnaris_r",
    "base": "flexor_carpi_ulnaris",
    "side": "right",
    "group": "forearm_flexors",
    "part": null,
    "name": "Flexor carpi ulnaris",
    "latinName": "Musculus flexor carpi ulnaris",
    "germanName": "Ellenseitiger Handbeuger",
    "fma": [
      "FMA38617",
      "FMA38619"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_carpi_ulnaris_l",
    "cell": 218,
    "triangles": 436,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_carpi_ulnaris_l",
    "base": "flexor_carpi_ulnaris",
    "side": "left",
    "group": "forearm_flexors",
    "part": null,
    "name": "Flexor carpi ulnaris",
    "latinName": "Musculus flexor carpi ulnaris",
    "germanName": "Ellenseitiger Handbeuger",
    "fma": [
      "FMA38618",
      "FMA38620"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_carpi_ulnaris_r",
    "cell": 219,
    "triangles": 436,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_digitorum_superficialis_r",
    "base": "flexor_digitorum_superficialis",
    "side": "right",
    "group": "forearm_flexors",
    "part": null,
    "name": "Flexor digitorum superficialis",
    "latinName": "Musculus flexor digitorum superficialis",
    "germanName": "Oberflächlicher Fingerbeuger",
    "fma": [
      "FMA38470"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_digitorum_superficialis_l",
    "cell": 220,
    "triangles": 680,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_digitorum_superficialis_l",
    "base": "flexor_digitorum_superficialis",
    "side": "left",
    "group": "forearm_flexors",
    "part": null,
    "name": "Flexor digitorum superficialis",
    "latinName": "Musculus flexor digitorum superficialis",
    "germanName": "Oberflächlicher Fingerbeuger",
    "fma": [
      "FMA38471"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_digitorum_superficialis_r",
    "cell": 221,
    "triangles": 680,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_digitorum_profundus_r",
    "base": "flexor_digitorum_profundus",
    "side": "right",
    "group": "forearm_flexors",
    "part": null,
    "name": "Flexor digitorum profundus",
    "latinName": "Musculus flexor digitorum profundus",
    "germanName": "Tiefer Fingerbeuger",
    "fma": [
      "FMA38479"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_digitorum_profundus_l",
    "cell": 222,
    "triangles": 504,
    "variants": [
      "full"
    ]
  },
  {
    "id": "flexor_digitorum_profundus_l",
    "base": "flexor_digitorum_profundus",
    "side": "left",
    "group": "forearm_flexors",
    "part": null,
    "name": "Flexor digitorum profundus",
    "latinName": "Musculus flexor digitorum profundus",
    "germanName": "Tiefer Fingerbeuger",
    "fma": [
      "FMA38480"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_digitorum_profundus_r",
    "cell": 223,
    "triangles": 504,
    "variants": [
      "full"
    ]
  },
  {
    "id": "flexor_pollicis_longus_r",
    "base": "flexor_pollicis_longus",
    "side": "right",
    "group": "forearm_flexors",
    "part": null,
    "name": "Flexor pollicis longus",
    "latinName": "Musculus flexor pollicis longus",
    "germanName": "Langer Daumenbeuger",
    "fma": [
      "FMA38482"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_pollicis_longus_l",
    "cell": 224,
    "triangles": 150,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_pollicis_longus_l",
    "base": "flexor_pollicis_longus",
    "side": "left",
    "group": "forearm_flexors",
    "part": null,
    "name": "Flexor pollicis longus",
    "latinName": "Musculus flexor pollicis longus",
    "germanName": "Langer Daumenbeuger",
    "fma": [
      "FMA38484"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_pollicis_longus_r",
    "cell": 225,
    "triangles": 150,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pronator_quadratus_r",
    "base": "pronator_quadratus",
    "side": "right",
    "group": "forearm_flexors",
    "part": null,
    "name": "Pronator quadratus",
    "latinName": "Musculus pronator quadratus",
    "germanName": "Quadratischer Einwärtsdreher",
    "fma": [
      "FMA38454"
    ],
    "origin": "bodyparts3d",
    "mirror": "pronator_quadratus_l",
    "cell": 226,
    "triangles": 96,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pronator_quadratus_l",
    "base": "pronator_quadratus",
    "side": "left",
    "group": "forearm_flexors",
    "part": null,
    "name": "Pronator quadratus",
    "latinName": "Musculus pronator quadratus",
    "germanName": "Quadratischer Einwärtsdreher",
    "fma": [
      "FMA38455"
    ],
    "origin": "bodyparts3d",
    "mirror": "pronator_quadratus_r",
    "cell": 227,
    "triangles": 96,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_carpi_radialis_longus_r",
    "base": "extensor_carpi_radialis_longus",
    "side": "right",
    "group": "forearm_extensors",
    "part": null,
    "name": "Extensor carpi radialis longus",
    "latinName": "Musculus extensor carpi radialis longus",
    "germanName": "Langer speichenseitiger Handstrecker",
    "fma": [
      "FMA38495"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_carpi_radialis_longus_l",
    "cell": 228,
    "triangles": 260,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_carpi_radialis_longus_l",
    "base": "extensor_carpi_radialis_longus",
    "side": "left",
    "group": "forearm_extensors",
    "part": null,
    "name": "Extensor carpi radialis longus",
    "latinName": "Musculus extensor carpi radialis longus",
    "germanName": "Langer speichenseitiger Handstrecker",
    "fma": [
      "FMA38496"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_carpi_radialis_longus_r",
    "cell": 229,
    "triangles": 260,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_carpi_radialis_brevis_r",
    "base": "extensor_carpi_radialis_brevis",
    "side": "right",
    "group": "forearm_extensors",
    "part": null,
    "name": "Extensor carpi radialis brevis",
    "latinName": "Musculus extensor carpi radialis brevis",
    "germanName": "Kurzer speichenseitiger Handstrecker",
    "fma": [
      "FMA38498"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_carpi_radialis_brevis_l",
    "cell": 230,
    "triangles": 232,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_carpi_radialis_brevis_l",
    "base": "extensor_carpi_radialis_brevis",
    "side": "left",
    "group": "forearm_extensors",
    "part": null,
    "name": "Extensor carpi radialis brevis",
    "latinName": "Musculus extensor carpi radialis brevis",
    "germanName": "Kurzer speichenseitiger Handstrecker",
    "fma": [
      "FMA38499"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_carpi_radialis_brevis_r",
    "cell": 231,
    "triangles": 232,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_digitorum_r",
    "base": "extensor_digitorum",
    "side": "right",
    "group": "forearm_extensors",
    "part": null,
    "name": "Extensor digitorum",
    "latinName": "Musculus extensor digitorum",
    "germanName": "Fingerstrecker",
    "fma": [
      "FMA38501",
      "FMA38504",
      "FMA38525"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_digitorum_l",
    "cell": 232,
    "triangles": 608,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_digitorum_l",
    "base": "extensor_digitorum",
    "side": "left",
    "group": "forearm_extensors",
    "part": null,
    "name": "Extensor digitorum",
    "latinName": "Musculus extensor digitorum",
    "germanName": "Fingerstrecker",
    "fma": [
      "FMA38502",
      "FMA38505",
      "FMA38526"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_digitorum_r",
    "cell": 233,
    "triangles": 608,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_carpi_ulnaris_r",
    "base": "extensor_carpi_ulnaris",
    "side": "right",
    "group": "forearm_extensors",
    "part": null,
    "name": "Extensor carpi ulnaris",
    "latinName": "Musculus extensor carpi ulnaris",
    "germanName": "Ellenseitiger Handstrecker",
    "fma": [
      "FMA38507"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_carpi_ulnaris_l",
    "cell": 234,
    "triangles": 212,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_carpi_ulnaris_l",
    "base": "extensor_carpi_ulnaris",
    "side": "left",
    "group": "forearm_extensors",
    "part": null,
    "name": "Extensor carpi ulnaris",
    "latinName": "Musculus extensor carpi ulnaris",
    "germanName": "Ellenseitiger Handstrecker",
    "fma": [
      "FMA38508"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_carpi_ulnaris_r",
    "cell": 235,
    "triangles": 212,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "supinator_r",
    "base": "supinator",
    "side": "right",
    "group": "forearm_extensors",
    "part": null,
    "name": "Supinator",
    "latinName": "Musculus supinator",
    "germanName": "Auswärtsdreher",
    "fma": [
      "FMA38513"
    ],
    "origin": "bodyparts3d",
    "mirror": "supinator_l",
    "cell": 236,
    "triangles": 160,
    "variants": [
      "full"
    ]
  },
  {
    "id": "supinator_l",
    "base": "supinator",
    "side": "left",
    "group": "forearm_extensors",
    "part": null,
    "name": "Supinator",
    "latinName": "Musculus supinator",
    "germanName": "Auswärtsdreher",
    "fma": [
      "FMA38514"
    ],
    "origin": "bodyparts3d",
    "mirror": "supinator_r",
    "cell": 237,
    "triangles": 160,
    "variants": [
      "full"
    ]
  },
  {
    "id": "thumb_extensors_r",
    "base": "thumb_extensors",
    "side": "right",
    "group": "forearm_extensors",
    "part": null,
    "name": "Long thumb muscles (abductor and extensors)",
    "latinName": "Musculi abductor pollicis longus et extensores pollicis",
    "germanName": "Lange Daumenmuskeln (Abspreizer und Strecker)",
    "fma": [
      "FMA38516",
      "FMA38519",
      "FMA38522"
    ],
    "origin": "bodyparts3d",
    "mirror": "thumb_extensors_l",
    "cell": 238,
    "triangles": 282,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "thumb_extensors_l",
    "base": "thumb_extensors",
    "side": "left",
    "group": "forearm_extensors",
    "part": null,
    "name": "Long thumb muscles (abductor and extensors)",
    "latinName": "Musculi abductor pollicis longus et extensores pollicis",
    "germanName": "Lange Daumenmuskeln (Abspreizer und Strecker)",
    "fma": [
      "FMA38517",
      "FMA38520",
      "FMA38523"
    ],
    "origin": "bodyparts3d",
    "mirror": "thumb_extensors_r",
    "cell": 239,
    "triangles": 282,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gluteus_maximus_r",
    "base": "gluteus_maximus",
    "side": "right",
    "group": "glutes",
    "part": null,
    "name": "Gluteus maximus",
    "latinName": "Musculus gluteus maximus",
    "germanName": "Großer Gesäßmuskel",
    "fma": [
      "FMA22328"
    ],
    "origin": "bodyparts3d",
    "mirror": "gluteus_maximus_l",
    "cell": 240,
    "triangles": 1270,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gluteus_maximus_l",
    "base": "gluteus_maximus",
    "side": "left",
    "group": "glutes",
    "part": null,
    "name": "Gluteus maximus",
    "latinName": "Musculus gluteus maximus",
    "germanName": "Großer Gesäßmuskel",
    "fma": [
      "FMA22329"
    ],
    "origin": "bodyparts3d",
    "mirror": "gluteus_maximus_r",
    "cell": 241,
    "triangles": 1270,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gluteus_medius_r",
    "base": "gluteus_medius",
    "side": "right",
    "group": "glutes",
    "part": null,
    "name": "Gluteus medius",
    "latinName": "Musculus gluteus medius",
    "germanName": "Mittlerer Gesäßmuskel",
    "fma": [
      "FMA22330"
    ],
    "origin": "bodyparts3d",
    "mirror": "gluteus_medius_l",
    "cell": 242,
    "triangles": 664,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gluteus_medius_l",
    "base": "gluteus_medius",
    "side": "left",
    "group": "glutes",
    "part": null,
    "name": "Gluteus medius",
    "latinName": "Musculus gluteus medius",
    "germanName": "Mittlerer Gesäßmuskel",
    "fma": [
      "FMA22331"
    ],
    "origin": "bodyparts3d",
    "mirror": "gluteus_medius_r",
    "cell": 243,
    "triangles": 664,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gluteus_minimus_r",
    "base": "gluteus_minimus",
    "side": "right",
    "group": "glutes",
    "part": null,
    "name": "Gluteus minimus",
    "latinName": "Musculus gluteus minimus",
    "germanName": "Kleiner Gesäßmuskel",
    "fma": [
      "FMA22332"
    ],
    "origin": "bodyparts3d",
    "mirror": "gluteus_minimus_l",
    "cell": 244,
    "triangles": 356,
    "variants": [
      "full"
    ]
  },
  {
    "id": "gluteus_minimus_l",
    "base": "gluteus_minimus",
    "side": "left",
    "group": "glutes",
    "part": null,
    "name": "Gluteus minimus",
    "latinName": "Musculus gluteus minimus",
    "germanName": "Kleiner Gesäßmuskel",
    "fma": [
      "FMA22333"
    ],
    "origin": "bodyparts3d",
    "mirror": "gluteus_minimus_r",
    "cell": 245,
    "triangles": 356,
    "variants": [
      "full"
    ]
  },
  {
    "id": "tensor_fasciae_latae_r",
    "base": "tensor_fasciae_latae",
    "side": "right",
    "group": "hip_abductors",
    "part": null,
    "name": "Tensor fasciae latae",
    "latinName": "Musculus tensor fasciae latae",
    "germanName": "Schenkelbindenspanner",
    "fma": [
      "FMA22425"
    ],
    "origin": "bodyparts3d",
    "mirror": "tensor_fasciae_latae_l",
    "cell": 246,
    "triangles": 276,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "tensor_fasciae_latae_l",
    "base": "tensor_fasciae_latae",
    "side": "left",
    "group": "hip_abductors",
    "part": null,
    "name": "Tensor fasciae latae",
    "latinName": "Musculus tensor fasciae latae",
    "germanName": "Schenkelbindenspanner",
    "fma": [
      "FMA22426"
    ],
    "origin": "bodyparts3d",
    "mirror": "tensor_fasciae_latae_r",
    "cell": 247,
    "triangles": 276,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "piriformis_r",
    "base": "piriformis",
    "side": "right",
    "group": "hip_rotators",
    "part": null,
    "name": "Piriformis",
    "latinName": "Musculus piriformis",
    "germanName": "Birnenförmiger Muskel",
    "fma": [
      "FMA22340"
    ],
    "origin": "bodyparts3d",
    "mirror": "piriformis_l",
    "cell": 248,
    "triangles": 194,
    "variants": [
      "full"
    ]
  },
  {
    "id": "piriformis_l",
    "base": "piriformis",
    "side": "left",
    "group": "hip_rotators",
    "part": null,
    "name": "Piriformis",
    "latinName": "Musculus piriformis",
    "germanName": "Birnenförmiger Muskel",
    "fma": [
      "FMA22341"
    ],
    "origin": "bodyparts3d",
    "mirror": "piriformis_r",
    "cell": 249,
    "triangles": 194,
    "variants": [
      "full"
    ]
  },
  {
    "id": "deep_hip_rotators_r",
    "base": "deep_hip_rotators",
    "side": "right",
    "group": "hip_rotators",
    "part": null,
    "name": "Deep hip rotators",
    "latinName": "Musculi obturatorii, gemelli et quadratus femoris",
    "germanName": "Tiefe Hüftaußenrotatoren",
    "fma": [
      "FMA22324",
      "FMA22326",
      "FMA22334",
      "FMA22336",
      "FMA22338"
    ],
    "origin": "bodyparts3d",
    "mirror": "deep_hip_rotators_l",
    "cell": 250,
    "triangles": 568,
    "variants": [
      "full"
    ]
  },
  {
    "id": "deep_hip_rotators_l",
    "base": "deep_hip_rotators",
    "side": "left",
    "group": "hip_rotators",
    "part": null,
    "name": "Deep hip rotators",
    "latinName": "Musculi obturatorii, gemelli et quadratus femoris",
    "germanName": "Tiefe Hüftaußenrotatoren",
    "fma": [
      "FMA22325",
      "FMA22327",
      "FMA22335",
      "FMA22337",
      "FMA22339"
    ],
    "origin": "bodyparts3d",
    "mirror": "deep_hip_rotators_r",
    "cell": 251,
    "triangles": 568,
    "variants": [
      "full"
    ]
  },
  {
    "id": "iliacus_r",
    "base": "iliacus",
    "side": "right",
    "group": "hip_flexors",
    "part": null,
    "name": "Iliacus",
    "latinName": "Musculus iliacus",
    "germanName": "Darmbeinmuskel",
    "fma": [
      "FMA22322"
    ],
    "origin": "bodyparts3d",
    "mirror": "iliacus_l",
    "cell": 252,
    "triangles": 554,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "iliacus_l",
    "base": "iliacus",
    "side": "left",
    "group": "hip_flexors",
    "part": null,
    "name": "Iliacus",
    "latinName": "Musculus iliacus",
    "germanName": "Darmbeinmuskel",
    "fma": [
      "FMA22323"
    ],
    "origin": "bodyparts3d",
    "mirror": "iliacus_r",
    "cell": 253,
    "triangles": 554,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "psoas_major_r",
    "base": "psoas_major",
    "side": "right",
    "group": "hip_flexors",
    "part": null,
    "name": "Psoas major",
    "latinName": "Musculus psoas major",
    "germanName": "Großer Lendenmuskel",
    "fma": [
      "FMA22342"
    ],
    "origin": "bodyparts3d",
    "mirror": "psoas_major_l",
    "cell": 254,
    "triangles": 732,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "psoas_major_l",
    "base": "psoas_major",
    "side": "left",
    "group": "hip_flexors",
    "part": null,
    "name": "Psoas major",
    "latinName": "Musculus psoas major",
    "germanName": "Großer Lendenmuskel",
    "fma": [
      "FMA22343"
    ],
    "origin": "bodyparts3d",
    "mirror": "psoas_major_r",
    "cell": 255,
    "triangles": 732,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "sartorius_r",
    "base": "sartorius",
    "side": "right",
    "group": "hip_flexors",
    "part": null,
    "name": "Sartorius",
    "latinName": "Musculus sartorius",
    "germanName": "Schneidermuskel",
    "fma": [
      "FMA22354"
    ],
    "origin": "bodyparts3d",
    "mirror": "sartorius_l",
    "cell": 256,
    "triangles": 818,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "sartorius_l",
    "base": "sartorius",
    "side": "left",
    "group": "hip_flexors",
    "part": null,
    "name": "Sartorius",
    "latinName": "Musculus sartorius",
    "germanName": "Schneidermuskel",
    "fma": [
      "FMA22355"
    ],
    "origin": "bodyparts3d",
    "mirror": "sartorius_r",
    "cell": 257,
    "triangles": 818,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "rectus_femoris_r",
    "base": "rectus_femoris",
    "side": "right",
    "group": "quads",
    "part": null,
    "name": "Rectus femoris",
    "latinName": "Musculus rectus femoris",
    "germanName": "Gerader Oberschenkelmuskel",
    "fma": [
      "FMA38928"
    ],
    "origin": "bodyparts3d",
    "mirror": "rectus_femoris_l",
    "cell": 258,
    "triangles": 1216,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "rectus_femoris_l",
    "base": "rectus_femoris",
    "side": "left",
    "group": "quads",
    "part": null,
    "name": "Rectus femoris",
    "latinName": "Musculus rectus femoris",
    "germanName": "Gerader Oberschenkelmuskel",
    "fma": [
      "FMA38929"
    ],
    "origin": "bodyparts3d",
    "mirror": "rectus_femoris_r",
    "cell": 259,
    "triangles": 1216,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "vastus_lateralis_r",
    "base": "vastus_lateralis",
    "side": "right",
    "group": "quads",
    "part": null,
    "name": "Vastus lateralis",
    "latinName": "Musculus vastus lateralis",
    "germanName": "Äußerer Schenkelmuskel",
    "fma": [
      "FMA38930"
    ],
    "origin": "bodyparts3d",
    "mirror": "vastus_lateralis_l",
    "cell": 260,
    "triangles": 1450,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "vastus_lateralis_l",
    "base": "vastus_lateralis",
    "side": "left",
    "group": "quads",
    "part": null,
    "name": "Vastus lateralis",
    "latinName": "Musculus vastus lateralis",
    "germanName": "Äußerer Schenkelmuskel",
    "fma": [
      "FMA38931"
    ],
    "origin": "bodyparts3d",
    "mirror": "vastus_lateralis_r",
    "cell": 261,
    "triangles": 1450,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "vastus_medialis_r",
    "base": "vastus_medialis",
    "side": "right",
    "group": "quads",
    "part": null,
    "name": "Vastus medialis",
    "latinName": "Musculus vastus medialis",
    "germanName": "Innerer Schenkelmuskel",
    "fma": [
      "FMA38932"
    ],
    "origin": "bodyparts3d",
    "mirror": "vastus_medialis_l",
    "cell": 262,
    "triangles": 892,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "vastus_medialis_l",
    "base": "vastus_medialis",
    "side": "left",
    "group": "quads",
    "part": null,
    "name": "Vastus medialis",
    "latinName": "Musculus vastus medialis",
    "germanName": "Innerer Schenkelmuskel",
    "fma": [
      "FMA38933"
    ],
    "origin": "bodyparts3d",
    "mirror": "vastus_medialis_r",
    "cell": 263,
    "triangles": 892,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "vastus_intermedius_r",
    "base": "vastus_intermedius",
    "side": "right",
    "group": "quads",
    "part": null,
    "name": "Vastus intermedius",
    "latinName": "Musculus vastus intermedius",
    "germanName": "Mittlerer Schenkelmuskel",
    "fma": [
      "FMA38934"
    ],
    "origin": "bodyparts3d",
    "mirror": "vastus_intermedius_l",
    "cell": 264,
    "triangles": 902,
    "variants": [
      "full"
    ]
  },
  {
    "id": "vastus_intermedius_l",
    "base": "vastus_intermedius",
    "side": "left",
    "group": "quads",
    "part": null,
    "name": "Vastus intermedius",
    "latinName": "Musculus vastus intermedius",
    "germanName": "Mittlerer Schenkelmuskel",
    "fma": [
      "FMA38935"
    ],
    "origin": "bodyparts3d",
    "mirror": "vastus_intermedius_r",
    "cell": 265,
    "triangles": 902,
    "variants": [
      "full"
    ]
  },
  {
    "id": "adductor_longus_r",
    "base": "adductor_longus",
    "side": "right",
    "group": "adductors",
    "part": null,
    "name": "Adductor longus",
    "latinName": "Musculus adductor longus",
    "germanName": "Langer Adduktor",
    "fma": [
      "FMA22456"
    ],
    "origin": "bodyparts3d",
    "mirror": "adductor_longus_l",
    "cell": 266,
    "triangles": 586,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "adductor_longus_l",
    "base": "adductor_longus",
    "side": "left",
    "group": "adductors",
    "part": null,
    "name": "Adductor longus",
    "latinName": "Musculus adductor longus",
    "germanName": "Langer Adduktor",
    "fma": [
      "FMA22457"
    ],
    "origin": "bodyparts3d",
    "mirror": "adductor_longus_r",
    "cell": 267,
    "triangles": 586,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "adductor_brevis_r",
    "base": "adductor_brevis",
    "side": "right",
    "group": "adductors",
    "part": null,
    "name": "Adductor brevis",
    "latinName": "Musculus adductor brevis",
    "germanName": "Kurzer Adduktor",
    "fma": [
      "FMA22452"
    ],
    "origin": "bodyparts3d",
    "mirror": "adductor_brevis_l",
    "cell": 268,
    "triangles": 316,
    "variants": [
      "full"
    ]
  },
  {
    "id": "adductor_brevis_l",
    "base": "adductor_brevis",
    "side": "left",
    "group": "adductors",
    "part": null,
    "name": "Adductor brevis",
    "latinName": "Musculus adductor brevis",
    "germanName": "Kurzer Adduktor",
    "fma": [
      "FMA22454"
    ],
    "origin": "bodyparts3d",
    "mirror": "adductor_brevis_r",
    "cell": 269,
    "triangles": 316,
    "variants": [
      "full"
    ]
  },
  {
    "id": "adductor_magnus_r",
    "base": "adductor_magnus",
    "side": "right",
    "group": "adductors",
    "part": null,
    "name": "Adductor magnus",
    "latinName": "Musculus adductor magnus",
    "germanName": "Großer Adduktor",
    "fma": [
      "FMA22459",
      "FMA43886"
    ],
    "origin": "bodyparts3d",
    "mirror": "adductor_magnus_l",
    "cell": 270,
    "triangles": 1350,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "adductor_magnus_l",
    "base": "adductor_magnus",
    "side": "left",
    "group": "adductors",
    "part": null,
    "name": "Adductor magnus",
    "latinName": "Musculus adductor magnus",
    "germanName": "Großer Adduktor",
    "fma": [
      "FMA22460",
      "FMA43887"
    ],
    "origin": "bodyparts3d",
    "mirror": "adductor_magnus_r",
    "cell": 271,
    "triangles": 1350,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gracilis_r",
    "base": "gracilis",
    "side": "right",
    "group": "adductors",
    "part": null,
    "name": "Gracilis",
    "latinName": "Musculus gracilis",
    "germanName": "Schlanker Muskel",
    "fma": [
      "FMA43883"
    ],
    "origin": "bodyparts3d",
    "mirror": "gracilis_l",
    "cell": 272,
    "triangles": 758,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gracilis_l",
    "base": "gracilis",
    "side": "left",
    "group": "adductors",
    "part": null,
    "name": "Gracilis",
    "latinName": "Musculus gracilis",
    "germanName": "Schlanker Muskel",
    "fma": [
      "FMA43884"
    ],
    "origin": "bodyparts3d",
    "mirror": "gracilis_r",
    "cell": 273,
    "triangles": 758,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pectineus_r",
    "base": "pectineus",
    "side": "right",
    "group": "adductors",
    "part": null,
    "name": "Pectineus",
    "latinName": "Musculus pectineus",
    "germanName": "Kammmuskel",
    "fma": [
      "FMA22450"
    ],
    "origin": "bodyparts3d",
    "mirror": "pectineus_l",
    "cell": 274,
    "triangles": 292,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pectineus_l",
    "base": "pectineus",
    "side": "left",
    "group": "adductors",
    "part": null,
    "name": "Pectineus",
    "latinName": "Musculus pectineus",
    "germanName": "Kammmuskel",
    "fma": [
      "FMA22451"
    ],
    "origin": "bodyparts3d",
    "mirror": "pectineus_r",
    "cell": 275,
    "triangles": 292,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "biceps_femoris_long_r",
    "base": "biceps_femoris_long",
    "side": "right",
    "group": "hamstrings",
    "part": null,
    "name": "Biceps femoris, long head",
    "latinName": "Musculus biceps femoris, caput longum",
    "germanName": "Beinbizeps, langer Kopf",
    "fma": [
      "FMA45888"
    ],
    "origin": "bodyparts3d",
    "mirror": "biceps_femoris_long_l",
    "cell": 276,
    "triangles": 1208,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "biceps_femoris_long_l",
    "base": "biceps_femoris_long",
    "side": "left",
    "group": "hamstrings",
    "part": null,
    "name": "Biceps femoris, long head",
    "latinName": "Musculus biceps femoris, caput longum",
    "germanName": "Beinbizeps, langer Kopf",
    "fma": [
      "FMA45889"
    ],
    "origin": "bodyparts3d",
    "mirror": "biceps_femoris_long_r",
    "cell": 277,
    "triangles": 1208,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "biceps_femoris_short_r",
    "base": "biceps_femoris_short",
    "side": "right",
    "group": "hamstrings",
    "part": null,
    "name": "Biceps femoris, short head",
    "latinName": "Musculus biceps femoris, caput breve",
    "germanName": "Beinbizeps, kurzer Kopf",
    "fma": [
      "FMA45891"
    ],
    "origin": "bodyparts3d",
    "mirror": "biceps_femoris_short_l",
    "cell": 278,
    "triangles": 346,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "biceps_femoris_short_l",
    "base": "biceps_femoris_short",
    "side": "left",
    "group": "hamstrings",
    "part": null,
    "name": "Biceps femoris, short head",
    "latinName": "Musculus biceps femoris, caput breve",
    "germanName": "Beinbizeps, kurzer Kopf",
    "fma": [
      "FMA45892"
    ],
    "origin": "bodyparts3d",
    "mirror": "biceps_femoris_short_r",
    "cell": 279,
    "triangles": 346,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "semitendinosus_r",
    "base": "semitendinosus",
    "side": "right",
    "group": "hamstrings",
    "part": null,
    "name": "Semitendinosus",
    "latinName": "Musculus semitendinosus",
    "germanName": "Halbsehnenmuskel",
    "fma": [
      "FMA22358"
    ],
    "origin": "bodyparts3d",
    "mirror": "semitendinosus_l",
    "cell": 280,
    "triangles": 700,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "semitendinosus_l",
    "base": "semitendinosus",
    "side": "left",
    "group": "hamstrings",
    "part": null,
    "name": "Semitendinosus",
    "latinName": "Musculus semitendinosus",
    "germanName": "Halbsehnenmuskel",
    "fma": [
      "FMA22359"
    ],
    "origin": "bodyparts3d",
    "mirror": "semitendinosus_r",
    "cell": 281,
    "triangles": 700,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "semimembranosus_r",
    "base": "semimembranosus",
    "side": "right",
    "group": "hamstrings",
    "part": null,
    "name": "Semimembranosus",
    "latinName": "Musculus semimembranosus",
    "germanName": "Plattsehnenmuskel",
    "fma": [
      "FMA22448"
    ],
    "origin": "bodyparts3d",
    "mirror": "semimembranosus_l",
    "cell": 282,
    "triangles": 1094,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "semimembranosus_l",
    "base": "semimembranosus",
    "side": "left",
    "group": "hamstrings",
    "part": null,
    "name": "Semimembranosus",
    "latinName": "Musculus semimembranosus",
    "germanName": "Plattsehnenmuskel",
    "fma": [
      "FMA22449"
    ],
    "origin": "bodyparts3d",
    "mirror": "semimembranosus_r",
    "cell": 283,
    "triangles": 1094,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gastrocnemius_medial_r",
    "base": "gastrocnemius_medial",
    "side": "right",
    "group": "calves",
    "part": null,
    "name": "Gastrocnemius, medial head",
    "latinName": "Musculus gastrocnemius, caput mediale",
    "germanName": "Zwillingswadenmuskel, innerer Kopf",
    "fma": [
      "FMA45957"
    ],
    "origin": "bodyparts3d",
    "mirror": "gastrocnemius_medial_l",
    "cell": 284,
    "triangles": 928,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gastrocnemius_medial_l",
    "base": "gastrocnemius_medial",
    "side": "left",
    "group": "calves",
    "part": null,
    "name": "Gastrocnemius, medial head",
    "latinName": "Musculus gastrocnemius, caput mediale",
    "germanName": "Zwillingswadenmuskel, innerer Kopf",
    "fma": [
      "FMA45958"
    ],
    "origin": "bodyparts3d",
    "mirror": "gastrocnemius_medial_r",
    "cell": 285,
    "triangles": 928,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gastrocnemius_lateral_r",
    "base": "gastrocnemius_lateral",
    "side": "right",
    "group": "calves",
    "part": null,
    "name": "Gastrocnemius, lateral head",
    "latinName": "Musculus gastrocnemius, caput laterale",
    "germanName": "Zwillingswadenmuskel, äußerer Kopf",
    "fma": [
      "FMA45960"
    ],
    "origin": "bodyparts3d",
    "mirror": "gastrocnemius_lateral_l",
    "cell": 286,
    "triangles": 786,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "gastrocnemius_lateral_l",
    "base": "gastrocnemius_lateral",
    "side": "left",
    "group": "calves",
    "part": null,
    "name": "Gastrocnemius, lateral head",
    "latinName": "Musculus gastrocnemius, caput laterale",
    "germanName": "Zwillingswadenmuskel, äußerer Kopf",
    "fma": [
      "FMA45961"
    ],
    "origin": "bodyparts3d",
    "mirror": "gastrocnemius_lateral_r",
    "cell": 287,
    "triangles": 786,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "soleus_r",
    "base": "soleus",
    "side": "right",
    "group": "calves",
    "part": null,
    "name": "Soleus",
    "latinName": "Musculus soleus",
    "germanName": "Schollenmuskel",
    "fma": [
      "FMA22558",
      "FMA22560"
    ],
    "origin": "bodyparts3d",
    "mirror": "soleus_l",
    "cell": 288,
    "triangles": 1286,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "soleus_l",
    "base": "soleus",
    "side": "left",
    "group": "calves",
    "part": null,
    "name": "Soleus",
    "latinName": "Musculus soleus",
    "germanName": "Schollenmuskel",
    "fma": [
      "FMA22559",
      "FMA22561"
    ],
    "origin": "bodyparts3d",
    "mirror": "soleus_r",
    "cell": 289,
    "triangles": 1286,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "popliteus_r",
    "base": "popliteus",
    "side": "right",
    "group": "deep_calf",
    "part": null,
    "name": "Popliteus",
    "latinName": "Musculus popliteus",
    "germanName": "Kniekehlenmuskel",
    "fma": [
      "FMA22591"
    ],
    "origin": "bodyparts3d",
    "mirror": "popliteus_l",
    "cell": 290,
    "triangles": 174,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "popliteus_l",
    "base": "popliteus",
    "side": "left",
    "group": "deep_calf",
    "part": null,
    "name": "Popliteus",
    "latinName": "Musculus popliteus",
    "germanName": "Kniekehlenmuskel",
    "fma": [
      "FMA22592"
    ],
    "origin": "bodyparts3d",
    "mirror": "popliteus_r",
    "cell": 291,
    "triangles": 174,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "tibialis_posterior_r",
    "base": "tibialis_posterior",
    "side": "right",
    "group": "deep_calf",
    "part": null,
    "name": "Tibialis posterior",
    "latinName": "Musculus tibialis posterior",
    "germanName": "Hinterer Schienbeinmuskel",
    "fma": [
      "FMA65018"
    ],
    "origin": "bodyparts3d",
    "mirror": "tibialis_posterior_l",
    "cell": 292,
    "triangles": 432,
    "variants": [
      "full"
    ]
  },
  {
    "id": "tibialis_posterior_l",
    "base": "tibialis_posterior",
    "side": "left",
    "group": "deep_calf",
    "part": null,
    "name": "Tibialis posterior",
    "latinName": "Musculus tibialis posterior",
    "germanName": "Hinterer Schienbeinmuskel",
    "fma": [
      "FMA65019"
    ],
    "origin": "bodyparts3d",
    "mirror": "tibialis_posterior_r",
    "cell": 293,
    "triangles": 432,
    "variants": [
      "full"
    ]
  },
  {
    "id": "flexor_digitorum_longus_r",
    "base": "flexor_digitorum_longus",
    "side": "right",
    "group": "deep_calf",
    "part": null,
    "name": "Flexor digitorum longus",
    "latinName": "Musculus flexor digitorum longus",
    "germanName": "Langer Zehenbeuger",
    "fma": [
      "FMA65016"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_digitorum_longus_l",
    "cell": 294,
    "triangles": 524,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_digitorum_longus_l",
    "base": "flexor_digitorum_longus",
    "side": "left",
    "group": "deep_calf",
    "part": null,
    "name": "Flexor digitorum longus",
    "latinName": "Musculus flexor digitorum longus",
    "germanName": "Langer Zehenbeuger",
    "fma": [
      "FMA65017"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_digitorum_longus_r",
    "cell": 295,
    "triangles": 524,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_hallucis_longus_r",
    "base": "flexor_hallucis_longus",
    "side": "right",
    "group": "deep_calf",
    "part": null,
    "name": "Flexor hallucis longus",
    "latinName": "Musculus flexor hallucis longus",
    "germanName": "Langer Großzehenbeuger",
    "fma": [
      "FMA65014"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_hallucis_longus_l",
    "cell": 296,
    "triangles": 452,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "flexor_hallucis_longus_l",
    "base": "flexor_hallucis_longus",
    "side": "left",
    "group": "deep_calf",
    "part": null,
    "name": "Flexor hallucis longus",
    "latinName": "Musculus flexor hallucis longus",
    "germanName": "Langer Großzehenbeuger",
    "fma": [
      "FMA65015"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_hallucis_longus_r",
    "cell": 297,
    "triangles": 452,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "tibialis_anterior_r",
    "base": "tibialis_anterior",
    "side": "right",
    "group": "shins",
    "part": null,
    "name": "Tibialis anterior",
    "latinName": "Musculus tibialis anterior",
    "germanName": "Vorderer Schienbeinmuskel",
    "fma": [
      "FMA22544"
    ],
    "origin": "bodyparts3d",
    "mirror": "tibialis_anterior_l",
    "cell": 298,
    "triangles": 614,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "tibialis_anterior_l",
    "base": "tibialis_anterior",
    "side": "left",
    "group": "shins",
    "part": null,
    "name": "Tibialis anterior",
    "latinName": "Musculus tibialis anterior",
    "germanName": "Vorderer Schienbeinmuskel",
    "fma": [
      "FMA22545"
    ],
    "origin": "bodyparts3d",
    "mirror": "tibialis_anterior_r",
    "cell": 299,
    "triangles": 614,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_digitorum_longus_r",
    "base": "extensor_digitorum_longus",
    "side": "right",
    "group": "shins",
    "part": null,
    "name": "Extensor digitorum longus",
    "latinName": "Musculus extensor digitorum longus",
    "germanName": "Langer Zehenstrecker",
    "fma": [
      "FMA22548",
      "FMA22550"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_digitorum_longus_l",
    "cell": 300,
    "triangles": 568,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_digitorum_longus_l",
    "base": "extensor_digitorum_longus",
    "side": "left",
    "group": "shins",
    "part": null,
    "name": "Extensor digitorum longus",
    "latinName": "Musculus extensor digitorum longus",
    "germanName": "Langer Zehenstrecker",
    "fma": [
      "FMA22549",
      "FMA22551"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_digitorum_longus_r",
    "cell": 301,
    "triangles": 568,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_hallucis_longus_r",
    "base": "extensor_hallucis_longus",
    "side": "right",
    "group": "shins",
    "part": null,
    "name": "Extensor hallucis longus",
    "latinName": "Musculus extensor hallucis longus",
    "germanName": "Langer Großzehenstrecker",
    "fma": [
      "FMA22546"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_hallucis_longus_l",
    "cell": 302,
    "triangles": 174,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "extensor_hallucis_longus_l",
    "base": "extensor_hallucis_longus",
    "side": "left",
    "group": "shins",
    "part": null,
    "name": "Extensor hallucis longus",
    "latinName": "Musculus extensor hallucis longus",
    "germanName": "Langer Großzehenstrecker",
    "fma": [
      "FMA22547"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_hallucis_longus_r",
    "cell": 303,
    "triangles": 174,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "fibularis_longus_r",
    "base": "fibularis_longus",
    "side": "right",
    "group": "peroneals",
    "part": null,
    "name": "Fibularis longus",
    "latinName": "Musculus fibularis longus",
    "germanName": "Langer Wadenbeinmuskel",
    "fma": [
      "FMA22552"
    ],
    "origin": "bodyparts3d",
    "mirror": "fibularis_longus_l",
    "cell": 304,
    "triangles": 478,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "fibularis_longus_l",
    "base": "fibularis_longus",
    "side": "left",
    "group": "peroneals",
    "part": null,
    "name": "Fibularis longus",
    "latinName": "Musculus fibularis longus",
    "germanName": "Langer Wadenbeinmuskel",
    "fma": [
      "FMA22553"
    ],
    "origin": "bodyparts3d",
    "mirror": "fibularis_longus_r",
    "cell": 305,
    "triangles": 478,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "fibularis_brevis_r",
    "base": "fibularis_brevis",
    "side": "right",
    "group": "peroneals",
    "part": null,
    "name": "Fibularis brevis",
    "latinName": "Musculus fibularis brevis",
    "germanName": "Kurzer Wadenbeinmuskel",
    "fma": [
      "FMA22554"
    ],
    "origin": "bodyparts3d",
    "mirror": "fibularis_brevis_l",
    "cell": 306,
    "triangles": 206,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "fibularis_brevis_l",
    "base": "fibularis_brevis",
    "side": "left",
    "group": "peroneals",
    "part": null,
    "name": "Fibularis brevis",
    "latinName": "Musculus fibularis brevis",
    "germanName": "Kurzer Wadenbeinmuskel",
    "fma": [
      "FMA22555"
    ],
    "origin": "bodyparts3d",
    "mirror": "fibularis_brevis_r",
    "cell": 307,
    "triangles": 206,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pelvic_floor_r",
    "base": "pelvic_floor",
    "side": "right",
    "group": "deep_core",
    "part": null,
    "name": "Pelvic floor",
    "latinName": "Diaphragma pelvis",
    "germanName": "Beckenboden",
    "fma": [
      "FMA45854",
      "FMA45858",
      "FMA46443"
    ],
    "origin": "bodyparts3d",
    "mirror": "pelvic_floor_l",
    "cell": 308,
    "triangles": 258,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "pelvic_floor_l",
    "base": "pelvic_floor",
    "side": "left",
    "group": "deep_core",
    "part": null,
    "name": "Pelvic floor",
    "latinName": "Diaphragma pelvis",
    "germanName": "Beckenboden",
    "fma": [
      "FMA45855",
      "FMA45859",
      "FMA46444"
    ],
    "origin": "bodyparts3d",
    "mirror": "pelvic_floor_r",
    "cell": 309,
    "triangles": 258,
    "variants": [
      "full",
      "lite"
    ]
  },
  {
    "id": "thenar_muscles_r",
    "base": "thenar_muscles",
    "side": "right",
    "group": "hand_muscles",
    "part": null,
    "name": "Thenar muscles",
    "latinName": "Musculi thenaris",
    "germanName": "Daumenballenmuskeln",
    "fma": [
      "FMA37386",
      "FMA37390",
      "FMA65198"
    ],
    "origin": "bodyparts3d",
    "mirror": "thenar_muscles_l",
    "cell": 310,
    "triangles": 389,
    "variants": [
      "full"
    ]
  },
  {
    "id": "thenar_muscles_l",
    "base": "thenar_muscles",
    "side": "left",
    "group": "hand_muscles",
    "part": null,
    "name": "Thenar muscles",
    "latinName": "Musculi thenaris",
    "germanName": "Daumenballenmuskeln",
    "fma": [
      "FMA37387",
      "FMA37391",
      "FMA65199"
    ],
    "origin": "bodyparts3d",
    "mirror": "thenar_muscles_r",
    "cell": 311,
    "triangles": 389,
    "variants": [
      "full"
    ]
  },
  {
    "id": "adductor_pollicis_r",
    "base": "adductor_pollicis",
    "side": "right",
    "group": "hand_muscles",
    "part": null,
    "name": "Adductor pollicis",
    "latinName": "Musculus adductor pollicis",
    "germanName": "Daumenanzieher",
    "fma": [
      "FMA46121",
      "FMA46123"
    ],
    "origin": "bodyparts3d",
    "mirror": "adductor_pollicis_l",
    "cell": 312,
    "triangles": 413,
    "variants": [
      "full"
    ]
  },
  {
    "id": "adductor_pollicis_l",
    "base": "adductor_pollicis",
    "side": "left",
    "group": "hand_muscles",
    "part": null,
    "name": "Adductor pollicis",
    "latinName": "Musculus adductor pollicis",
    "germanName": "Daumenanzieher",
    "fma": [
      "FMA46122",
      "FMA46124"
    ],
    "origin": "bodyparts3d",
    "mirror": "adductor_pollicis_r",
    "cell": 313,
    "triangles": 413,
    "variants": [
      "full"
    ]
  },
  {
    "id": "hypothenar_muscles_r",
    "base": "hypothenar_muscles",
    "side": "right",
    "group": "hand_muscles",
    "part": null,
    "name": "Hypothenar muscles",
    "latinName": "Musculi hypothenaris",
    "germanName": "Kleinfingerballenmuskeln",
    "fma": [
      "FMA37396",
      "FMA37398",
      "FMA37400"
    ],
    "origin": "bodyparts3d",
    "mirror": "hypothenar_muscles_l",
    "cell": 314,
    "triangles": 398,
    "variants": [
      "full"
    ]
  },
  {
    "id": "hypothenar_muscles_l",
    "base": "hypothenar_muscles",
    "side": "left",
    "group": "hand_muscles",
    "part": null,
    "name": "Hypothenar muscles",
    "latinName": "Musculi hypothenaris",
    "germanName": "Kleinfingerballenmuskeln",
    "fma": [
      "FMA37397",
      "FMA37399",
      "FMA37401"
    ],
    "origin": "bodyparts3d",
    "mirror": "hypothenar_muscles_r",
    "cell": 315,
    "triangles": 398,
    "variants": [
      "full"
    ]
  },
  {
    "id": "interossei_hand_r",
    "base": "interossei_hand",
    "side": "right",
    "group": "hand_muscles",
    "part": null,
    "name": "Interossei of the hand",
    "latinName": "Musculi interossei manus",
    "germanName": "Zwischenknochenmuskeln der Hand",
    "fma": [
      "FMA42402",
      "FMA42404"
    ],
    "origin": "bodyparts3d",
    "mirror": "interossei_hand_l",
    "cell": 316,
    "triangles": 568,
    "variants": [
      "full"
    ]
  },
  {
    "id": "interossei_hand_l",
    "base": "interossei_hand",
    "side": "left",
    "group": "hand_muscles",
    "part": null,
    "name": "Interossei of the hand",
    "latinName": "Musculi interossei manus",
    "germanName": "Zwischenknochenmuskeln der Hand",
    "fma": [
      "FMA42403",
      "FMA42405"
    ],
    "origin": "bodyparts3d",
    "mirror": "interossei_hand_r",
    "cell": 317,
    "triangles": 568,
    "variants": [
      "full"
    ]
  },
  {
    "id": "lumbricals_hand_r",
    "base": "lumbricals_hand",
    "side": "right",
    "group": "hand_muscles",
    "part": null,
    "name": "Lumbricals of the hand",
    "latinName": "Musculi lumbricales manus",
    "germanName": "Wurmmuskeln der Hand",
    "fma": [
      "FMA42398"
    ],
    "origin": "bodyparts3d",
    "mirror": "lumbricals_hand_l",
    "cell": 318,
    "triangles": 376,
    "variants": [
      "full"
    ]
  },
  {
    "id": "lumbricals_hand_l",
    "base": "lumbricals_hand",
    "side": "left",
    "group": "hand_muscles",
    "part": null,
    "name": "Lumbricals of the hand",
    "latinName": "Musculi lumbricales manus",
    "germanName": "Wurmmuskeln der Hand",
    "fma": [
      "FMA42399"
    ],
    "origin": "bodyparts3d",
    "mirror": "lumbricals_hand_r",
    "cell": 319,
    "triangles": 376,
    "variants": [
      "full"
    ]
  },
  {
    "id": "abductor_hallucis_r",
    "base": "abductor_hallucis",
    "side": "right",
    "group": "foot_muscles",
    "part": null,
    "name": "Abductor hallucis",
    "latinName": "Musculus abductor hallucis",
    "germanName": "Großzehenabspreizer",
    "fma": [
      "FMA37459"
    ],
    "origin": "bodyparts3d",
    "mirror": "abductor_hallucis_l",
    "cell": 320,
    "triangles": 502,
    "variants": [
      "full"
    ]
  },
  {
    "id": "abductor_hallucis_l",
    "base": "abductor_hallucis",
    "side": "left",
    "group": "foot_muscles",
    "part": null,
    "name": "Abductor hallucis",
    "latinName": "Musculus abductor hallucis",
    "germanName": "Großzehenabspreizer",
    "fma": [
      "FMA37460"
    ],
    "origin": "bodyparts3d",
    "mirror": "abductor_hallucis_r",
    "cell": 321,
    "triangles": 502,
    "variants": [
      "full"
    ]
  },
  {
    "id": "flexor_digitorum_brevis_r",
    "base": "flexor_digitorum_brevis",
    "side": "right",
    "group": "foot_muscles",
    "part": null,
    "name": "Flexor digitorum brevis",
    "latinName": "Musculus flexor digitorum brevis",
    "germanName": "Kurzer Zehenbeuger",
    "fma": [
      "FMA37461"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_digitorum_brevis_l",
    "cell": 322,
    "triangles": 1031,
    "variants": [
      "full"
    ]
  },
  {
    "id": "flexor_digitorum_brevis_l",
    "base": "flexor_digitorum_brevis",
    "side": "left",
    "group": "foot_muscles",
    "part": null,
    "name": "Flexor digitorum brevis",
    "latinName": "Musculus flexor digitorum brevis",
    "germanName": "Kurzer Zehenbeuger",
    "fma": [
      "FMA37462"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_digitorum_brevis_r",
    "cell": 323,
    "triangles": 1031,
    "variants": [
      "full"
    ]
  },
  {
    "id": "little_toe_muscles_r",
    "base": "little_toe_muscles",
    "side": "right",
    "group": "foot_muscles",
    "part": null,
    "name": "Little-toe muscles",
    "latinName": "Musculi digiti minimi pedis",
    "germanName": "Kleinzehenmuskeln",
    "fma": [
      "FMA37463",
      "FMA37471",
      "FMA86034"
    ],
    "origin": "bodyparts3d",
    "mirror": "little_toe_muscles_l",
    "cell": 324,
    "triangles": 575,
    "variants": [
      "full"
    ]
  },
  {
    "id": "little_toe_muscles_l",
    "base": "little_toe_muscles",
    "side": "left",
    "group": "foot_muscles",
    "part": null,
    "name": "Little-toe muscles",
    "latinName": "Musculi digiti minimi pedis",
    "germanName": "Kleinzehenmuskeln",
    "fma": [
      "FMA37464",
      "FMA37472",
      "FMA86035"
    ],
    "origin": "bodyparts3d",
    "mirror": "little_toe_muscles_r",
    "cell": 325,
    "triangles": 575,
    "variants": [
      "full"
    ]
  },
  {
    "id": "flexor_hallucis_brevis_r",
    "base": "flexor_hallucis_brevis",
    "side": "right",
    "group": "foot_muscles",
    "part": null,
    "name": "Flexor hallucis brevis",
    "latinName": "Musculus flexor hallucis brevis",
    "germanName": "Kurzer Großzehenbeuger",
    "fma": [
      "FMA45971",
      "FMA45973"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_hallucis_brevis_l",
    "cell": 326,
    "triangles": 463,
    "variants": [
      "full"
    ]
  },
  {
    "id": "flexor_hallucis_brevis_l",
    "base": "flexor_hallucis_brevis",
    "side": "left",
    "group": "foot_muscles",
    "part": null,
    "name": "Flexor hallucis brevis",
    "latinName": "Musculus flexor hallucis brevis",
    "germanName": "Kurzer Großzehenbeuger",
    "fma": [
      "FMA45972",
      "FMA45974"
    ],
    "origin": "bodyparts3d",
    "mirror": "flexor_hallucis_brevis_r",
    "cell": 327,
    "triangles": 463,
    "variants": [
      "full"
    ]
  },
  {
    "id": "adductor_hallucis_r",
    "base": "adductor_hallucis",
    "side": "right",
    "group": "foot_muscles",
    "part": null,
    "name": "Adductor hallucis",
    "latinName": "Musculus adductor hallucis",
    "germanName": "Großzehenanzieher",
    "fma": [
      "FMA46018",
      "FMA46020"
    ],
    "origin": "bodyparts3d",
    "mirror": "adductor_hallucis_l",
    "cell": 328,
    "triangles": 325,
    "variants": [
      "full"
    ]
  },
  {
    "id": "adductor_hallucis_l",
    "base": "adductor_hallucis",
    "side": "left",
    "group": "foot_muscles",
    "part": null,
    "name": "Adductor hallucis",
    "latinName": "Musculus adductor hallucis",
    "germanName": "Großzehenanzieher",
    "fma": [
      "FMA46019",
      "FMA46021"
    ],
    "origin": "bodyparts3d",
    "mirror": "adductor_hallucis_r",
    "cell": 329,
    "triangles": 325,
    "variants": [
      "full"
    ]
  },
  {
    "id": "extensor_hallucis_brevis_r",
    "base": "extensor_hallucis_brevis",
    "side": "right",
    "group": "foot_muscles",
    "part": null,
    "name": "Extensor hallucis brevis",
    "latinName": "Musculus extensor hallucis brevis",
    "germanName": "Kurzer Großzehenstrecker",
    "fma": [
      "FMA51144"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_hallucis_brevis_l",
    "cell": 330,
    "triangles": 340,
    "variants": [
      "full"
    ]
  },
  {
    "id": "extensor_hallucis_brevis_l",
    "base": "extensor_hallucis_brevis",
    "side": "left",
    "group": "foot_muscles",
    "part": null,
    "name": "Extensor hallucis brevis",
    "latinName": "Musculus extensor hallucis brevis",
    "germanName": "Kurzer Großzehenstrecker",
    "fma": [
      "FMA51145"
    ],
    "origin": "bodyparts3d",
    "mirror": "extensor_hallucis_brevis_r",
    "cell": 331,
    "triangles": 340,
    "variants": [
      "full"
    ]
  },
  {
    "id": "interossei_foot_r",
    "base": "interossei_foot",
    "side": "right",
    "group": "foot_muscles",
    "part": null,
    "name": "Interossei and lumbricals of the foot",
    "latinName": "Musculi interossei et lumbricales pedis",
    "germanName": "Zwischenknochen- und Wurmmuskeln des Fußes",
    "fma": [
      "FMA37483",
      "FMA37485",
      "FMA37717",
      "FMA37719",
      "FMA37741",
      "FMA37743",
      "FMA37745"
    ],
    "origin": "mixed",
    "mirror": "interossei_foot_l",
    "cell": 332,
    "triangles": 1701,
    "variants": [
      "full"
    ]
  },
  {
    "id": "interossei_foot_l",
    "base": "interossei_foot",
    "side": "left",
    "group": "foot_muscles",
    "part": null,
    "name": "Interossei and lumbricals of the foot",
    "latinName": "Musculi interossei et lumbricales pedis",
    "germanName": "Zwischenknochen- und Wurmmuskeln des Fußes",
    "fma": [
      "FMA37484",
      "FMA37486",
      "FMA37718",
      "FMA37720",
      "FMA37742",
      "FMA37744",
      "FMA37746"
    ],
    "origin": "mixed",
    "mirror": "interossei_foot_r",
    "cell": 333,
    "triangles": 1701,
    "variants": [
      "full"
    ]
  },
  {
    "id": "extensor_digitorum_brevis_r",
    "base": "extensor_digitorum_brevis",
    "side": "right",
    "group": "foot_muscles",
    "part": null,
    "name": "Extensor digitorum brevis",
    "latinName": "Musculus extensor digitorum brevis",
    "germanName": "Kurzer Zehenstrecker",
    "fma": [],
    "origin": "generated",
    "mirror": "extensor_digitorum_brevis_l",
    "cell": 470,
    "triangles": 1196,
    "variants": [
      "full"
    ]
  },
  {
    "id": "extensor_digitorum_brevis_l",
    "base": "extensor_digitorum_brevis",
    "side": "left",
    "group": "foot_muscles",
    "part": null,
    "name": "Extensor digitorum brevis",
    "latinName": "Musculus extensor digitorum brevis",
    "germanName": "Kurzer Zehenstrecker",
    "fma": [],
    "origin": "generated",
    "mirror": "extensor_digitorum_brevis_r",
    "cell": 471,
    "triangles": 1196,
    "variants": [
      "full"
    ]
  },
  {
    "id": "quadratus_plantae_r",
    "base": "quadratus_plantae",
    "side": "right",
    "group": "foot_muscles",
    "part": null,
    "name": "Quadratus plantae",
    "latinName": "Musculus quadratus plantae",
    "germanName": "Quadratischer Sohlenmuskel",
    "fma": [
      "FMA37465"
    ],
    "origin": "bodyparts3d",
    "mirror": "quadratus_plantae_l",
    "cell": 472,
    "triangles": 373,
    "variants": [
      "full"
    ]
  },
  {
    "id": "quadratus_plantae_l",
    "base": "quadratus_plantae",
    "side": "left",
    "group": "foot_muscles",
    "part": null,
    "name": "Quadratus plantae",
    "latinName": "Musculus quadratus plantae",
    "germanName": "Quadratischer Sohlenmuskel",
    "fma": [
      "FMA37466"
    ],
    "origin": "bodyparts3d",
    "mirror": "quadratus_plantae_r",
    "cell": 473,
    "triangles": 373,
    "variants": [
      "full"
    ]
  },
  {
    "id": "temporalis_r",
    "base": "temporalis",
    "side": "right",
    "group": "chewing_muscles",
    "part": "face_muscles",
    "name": "Temporalis",
    "latinName": "Musculus temporalis",
    "germanName": "Schläfenmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "temporalis_l",
    "cell": 420,
    "triangles": 1228,
    "variants": [
      "full"
    ]
  },
  {
    "id": "temporalis_l",
    "base": "temporalis",
    "side": "left",
    "group": "chewing_muscles",
    "part": "face_muscles",
    "name": "Temporalis",
    "latinName": "Musculus temporalis",
    "germanName": "Schläfenmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "temporalis_r",
    "cell": 421,
    "triangles": 1228,
    "variants": [
      "full"
    ]
  },
  {
    "id": "masseter_r",
    "base": "masseter",
    "side": "right",
    "group": "chewing_muscles",
    "part": "face_muscles",
    "name": "Masseter",
    "latinName": "Musculus masseter",
    "germanName": "Kaumuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "masseter_l",
    "cell": 422,
    "triangles": 1096,
    "variants": [
      "full"
    ]
  },
  {
    "id": "masseter_l",
    "base": "masseter",
    "side": "left",
    "group": "chewing_muscles",
    "part": "face_muscles",
    "name": "Masseter",
    "latinName": "Musculus masseter",
    "germanName": "Kaumuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "masseter_r",
    "cell": 423,
    "triangles": 1096,
    "variants": [
      "full"
    ]
  },
  {
    "id": "medial_pterygoid_r",
    "base": "medial_pterygoid",
    "side": "right",
    "group": "chewing_muscles",
    "part": "face_muscles",
    "name": "Medial pterygoid",
    "latinName": "Musculus pterygoideus medialis",
    "germanName": "Innerer Flügelmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "medial_pterygoid_l",
    "cell": 424,
    "triangles": 568,
    "variants": [
      "full"
    ]
  },
  {
    "id": "medial_pterygoid_l",
    "base": "medial_pterygoid",
    "side": "left",
    "group": "chewing_muscles",
    "part": "face_muscles",
    "name": "Medial pterygoid",
    "latinName": "Musculus pterygoideus medialis",
    "germanName": "Innerer Flügelmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "medial_pterygoid_r",
    "cell": 425,
    "triangles": 568,
    "variants": [
      "full"
    ]
  },
  {
    "id": "lateral_pterygoid_r",
    "base": "lateral_pterygoid",
    "side": "right",
    "group": "chewing_muscles",
    "part": "face_muscles",
    "name": "Lateral pterygoid",
    "latinName": "Musculus pterygoideus lateralis",
    "germanName": "Äußerer Flügelmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "lateral_pterygoid_l",
    "cell": 426,
    "triangles": 752,
    "variants": [
      "full"
    ]
  },
  {
    "id": "lateral_pterygoid_l",
    "base": "lateral_pterygoid",
    "side": "left",
    "group": "chewing_muscles",
    "part": "face_muscles",
    "name": "Lateral pterygoid",
    "latinName": "Musculus pterygoideus lateralis",
    "germanName": "Äußerer Flügelmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "lateral_pterygoid_r",
    "cell": 427,
    "triangles": 752,
    "variants": [
      "full"
    ]
  },
  {
    "id": "frontalis_r",
    "base": "frontalis",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Frontalis",
    "latinName": "Venter frontalis musculi occipitofrontalis",
    "germanName": "Stirnmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "frontalis_l",
    "cell": 428,
    "triangles": 1084,
    "variants": [
      "full"
    ]
  },
  {
    "id": "frontalis_l",
    "base": "frontalis",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Frontalis",
    "latinName": "Venter frontalis musculi occipitofrontalis",
    "germanName": "Stirnmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "frontalis_r",
    "cell": 429,
    "triangles": 1084,
    "variants": [
      "full"
    ]
  },
  {
    "id": "occipitalis_r",
    "base": "occipitalis",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Occipitalis",
    "latinName": "Venter occipitalis musculi occipitofrontalis",
    "germanName": "Hinterhauptsmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "occipitalis_l",
    "cell": 430,
    "triangles": 380,
    "variants": [
      "full"
    ]
  },
  {
    "id": "occipitalis_l",
    "base": "occipitalis",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Occipitalis",
    "latinName": "Venter occipitalis musculi occipitofrontalis",
    "germanName": "Hinterhauptsmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "occipitalis_r",
    "cell": 431,
    "triangles": 380,
    "variants": [
      "full"
    ]
  },
  {
    "id": "corrugator_supercilii_r",
    "base": "corrugator_supercilii",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Corrugator supercilii",
    "latinName": "Musculus corrugator supercilii",
    "germanName": "Augenbrauenrunzler",
    "fma": [],
    "origin": "generated",
    "mirror": "corrugator_supercilii_l",
    "cell": 432,
    "triangles": 500,
    "variants": [
      "full"
    ]
  },
  {
    "id": "corrugator_supercilii_l",
    "base": "corrugator_supercilii",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Corrugator supercilii",
    "latinName": "Musculus corrugator supercilii",
    "germanName": "Augenbrauenrunzler",
    "fma": [],
    "origin": "generated",
    "mirror": "corrugator_supercilii_r",
    "cell": 433,
    "triangles": 500,
    "variants": [
      "full"
    ]
  },
  {
    "id": "orbicularis_oculi_r",
    "base": "orbicularis_oculi",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Orbicularis oculi",
    "latinName": "Musculus orbicularis oculi",
    "germanName": "Augenringmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "orbicularis_oculi_l",
    "cell": 434,
    "triangles": 2240,
    "variants": [
      "full"
    ]
  },
  {
    "id": "orbicularis_oculi_l",
    "base": "orbicularis_oculi",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Orbicularis oculi",
    "latinName": "Musculus orbicularis oculi",
    "germanName": "Augenringmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "orbicularis_oculi_r",
    "cell": 435,
    "triangles": 2240,
    "variants": [
      "full"
    ]
  },
  {
    "id": "nasalis_r",
    "base": "nasalis",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Nasalis",
    "latinName": "Musculus nasalis",
    "germanName": "Nasenmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "nasalis_l",
    "cell": 436,
    "triangles": 656,
    "variants": [
      "full"
    ]
  },
  {
    "id": "nasalis_l",
    "base": "nasalis",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Nasalis",
    "latinName": "Musculus nasalis",
    "germanName": "Nasenmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "nasalis_r",
    "cell": 437,
    "triangles": 656,
    "variants": [
      "full"
    ]
  },
  {
    "id": "levator_labii_superioris_alaeque_nasi_r",
    "base": "levator_labii_superioris_alaeque_nasi",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Levator labii superioris alaeque nasi",
    "latinName": "Musculus levator labii superioris alaeque nasi",
    "germanName": "Heber der Oberlippe und des Nasenflügels",
    "fma": [],
    "origin": "generated",
    "mirror": "levator_labii_superioris_alaeque_nasi_l",
    "cell": 438,
    "triangles": 356,
    "variants": [
      "full"
    ]
  },
  {
    "id": "levator_labii_superioris_alaeque_nasi_l",
    "base": "levator_labii_superioris_alaeque_nasi",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Levator labii superioris alaeque nasi",
    "latinName": "Musculus levator labii superioris alaeque nasi",
    "germanName": "Heber der Oberlippe und des Nasenflügels",
    "fma": [],
    "origin": "generated",
    "mirror": "levator_labii_superioris_alaeque_nasi_r",
    "cell": 439,
    "triangles": 356,
    "variants": [
      "full"
    ]
  },
  {
    "id": "levator_labii_superioris_r",
    "base": "levator_labii_superioris",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Levator labii superioris",
    "latinName": "Musculus levator labii superioris",
    "germanName": "Oberlippenheber",
    "fma": [],
    "origin": "generated",
    "mirror": "levator_labii_superioris_l",
    "cell": 440,
    "triangles": 556,
    "variants": [
      "full"
    ]
  },
  {
    "id": "levator_labii_superioris_l",
    "base": "levator_labii_superioris",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Levator labii superioris",
    "latinName": "Musculus levator labii superioris",
    "germanName": "Oberlippenheber",
    "fma": [],
    "origin": "generated",
    "mirror": "levator_labii_superioris_r",
    "cell": 441,
    "triangles": 556,
    "variants": [
      "full"
    ]
  },
  {
    "id": "zygomaticus_minor_r",
    "base": "zygomaticus_minor",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Zygomaticus minor",
    "latinName": "Musculus zygomaticus minor",
    "germanName": "Kleiner Jochbeinmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "zygomaticus_minor_l",
    "cell": 442,
    "triangles": 276,
    "variants": [
      "full"
    ]
  },
  {
    "id": "zygomaticus_minor_l",
    "base": "zygomaticus_minor",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Zygomaticus minor",
    "latinName": "Musculus zygomaticus minor",
    "germanName": "Kleiner Jochbeinmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "zygomaticus_minor_r",
    "cell": 443,
    "triangles": 276,
    "variants": [
      "full"
    ]
  },
  {
    "id": "zygomaticus_major_r",
    "base": "zygomaticus_major",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Zygomaticus major",
    "latinName": "Musculus zygomaticus major",
    "germanName": "Großer Jochbeinmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "zygomaticus_major_l",
    "cell": 444,
    "triangles": 380,
    "variants": [
      "full"
    ]
  },
  {
    "id": "zygomaticus_major_l",
    "base": "zygomaticus_major",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Zygomaticus major",
    "latinName": "Musculus zygomaticus major",
    "germanName": "Großer Jochbeinmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "zygomaticus_major_r",
    "cell": 445,
    "triangles": 380,
    "variants": [
      "full"
    ]
  },
  {
    "id": "levator_anguli_oris_r",
    "base": "levator_anguli_oris",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Levator anguli oris",
    "latinName": "Musculus levator anguli oris",
    "germanName": "Mundwinkelheber",
    "fma": [],
    "origin": "generated",
    "mirror": "levator_anguli_oris_l",
    "cell": 446,
    "triangles": 444,
    "variants": [
      "full"
    ]
  },
  {
    "id": "levator_anguli_oris_l",
    "base": "levator_anguli_oris",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Levator anguli oris",
    "latinName": "Musculus levator anguli oris",
    "germanName": "Mundwinkelheber",
    "fma": [],
    "origin": "generated",
    "mirror": "levator_anguli_oris_r",
    "cell": 447,
    "triangles": 444,
    "variants": [
      "full"
    ]
  },
  {
    "id": "buccinator_r",
    "base": "buccinator",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Buccinator",
    "latinName": "Musculus buccinator",
    "germanName": "Wangenmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "buccinator_l",
    "cell": 448,
    "triangles": 932,
    "variants": [
      "full"
    ]
  },
  {
    "id": "buccinator_l",
    "base": "buccinator",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Buccinator",
    "latinName": "Musculus buccinator",
    "germanName": "Wangenmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "buccinator_r",
    "cell": 449,
    "triangles": 932,
    "variants": [
      "full"
    ]
  },
  {
    "id": "risorius_r",
    "base": "risorius",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Risorius",
    "latinName": "Musculus risorius",
    "germanName": "Lachmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "risorius_l",
    "cell": 450,
    "triangles": 308,
    "variants": [
      "full"
    ]
  },
  {
    "id": "risorius_l",
    "base": "risorius",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Risorius",
    "latinName": "Musculus risorius",
    "germanName": "Lachmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "risorius_r",
    "cell": 451,
    "triangles": 308,
    "variants": [
      "full"
    ]
  },
  {
    "id": "depressor_anguli_oris_r",
    "base": "depressor_anguli_oris",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Depressor anguli oris",
    "latinName": "Musculus depressor anguli oris",
    "germanName": "Mundwinkelsenker",
    "fma": [],
    "origin": "generated",
    "mirror": "depressor_anguli_oris_l",
    "cell": 452,
    "triangles": 556,
    "variants": [
      "full"
    ]
  },
  {
    "id": "depressor_anguli_oris_l",
    "base": "depressor_anguli_oris",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Depressor anguli oris",
    "latinName": "Musculus depressor anguli oris",
    "germanName": "Mundwinkelsenker",
    "fma": [],
    "origin": "generated",
    "mirror": "depressor_anguli_oris_r",
    "cell": 453,
    "triangles": 556,
    "variants": [
      "full"
    ]
  },
  {
    "id": "depressor_labii_inferioris_r",
    "base": "depressor_labii_inferioris",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Depressor labii inferioris",
    "latinName": "Musculus depressor labii inferioris",
    "germanName": "Unterlippensenker",
    "fma": [],
    "origin": "generated",
    "mirror": "depressor_labii_inferioris_l",
    "cell": 454,
    "triangles": 476,
    "variants": [
      "full"
    ]
  },
  {
    "id": "depressor_labii_inferioris_l",
    "base": "depressor_labii_inferioris",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Depressor labii inferioris",
    "latinName": "Musculus depressor labii inferioris",
    "germanName": "Unterlippensenker",
    "fma": [],
    "origin": "generated",
    "mirror": "depressor_labii_inferioris_r",
    "cell": 455,
    "triangles": 476,
    "variants": [
      "full"
    ]
  },
  {
    "id": "mentalis_r",
    "base": "mentalis",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Mentalis",
    "latinName": "Musculus mentalis",
    "germanName": "Kinnmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "mentalis_l",
    "cell": 456,
    "triangles": 356,
    "variants": [
      "full"
    ]
  },
  {
    "id": "mentalis_l",
    "base": "mentalis",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Mentalis",
    "latinName": "Musculus mentalis",
    "germanName": "Kinnmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": "mentalis_r",
    "cell": 457,
    "triangles": 356,
    "variants": [
      "full"
    ]
  },
  {
    "id": "auricular_muscles_r",
    "base": "auricular_muscles",
    "side": "right",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Auricular muscles",
    "latinName": "Musculi auriculares",
    "germanName": "Ohrmuskeln",
    "fma": [],
    "origin": "generated",
    "mirror": "auricular_muscles_l",
    "cell": 458,
    "triangles": 1184,
    "variants": [
      "full"
    ]
  },
  {
    "id": "auricular_muscles_l",
    "base": "auricular_muscles",
    "side": "left",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Auricular muscles",
    "latinName": "Musculi auriculares",
    "germanName": "Ohrmuskeln",
    "fma": [],
    "origin": "generated",
    "mirror": "auricular_muscles_r",
    "cell": 459,
    "triangles": 1184,
    "variants": [
      "full"
    ]
  },
  {
    "id": "extraocular_muscles_r",
    "base": "extraocular_muscles",
    "side": "right",
    "group": "eyes",
    "part": "face_muscles",
    "name": "Extra-ocular muscles",
    "latinName": "Musculi externi bulbi oculi",
    "germanName": "Äußere Augenmuskeln",
    "fma": [
      "FMA49044",
      "FMA49046",
      "FMA49048",
      "FMA49050",
      "FMA49052",
      "FMA49054",
      "FMA49056"
    ],
    "origin": "bodyparts3d",
    "mirror": "extraocular_muscles_l",
    "cell": 460,
    "triangles": 816,
    "variants": [
      "full"
    ]
  },
  {
    "id": "extraocular_muscles_l",
    "base": "extraocular_muscles",
    "side": "left",
    "group": "eyes",
    "part": "face_muscles",
    "name": "Extra-ocular muscles",
    "latinName": "Musculi externi bulbi oculi",
    "germanName": "Äußere Augenmuskeln",
    "fma": [
      "FMA49045",
      "FMA49047",
      "FMA49049",
      "FMA49051",
      "FMA49053",
      "FMA49055",
      "FMA49057"
    ],
    "origin": "bodyparts3d",
    "mirror": "extraocular_muscles_r",
    "cell": 461,
    "triangles": 816,
    "variants": [
      "full"
    ]
  },
  {
    "id": "suprahyoid_muscles_r",
    "base": "suprahyoid_muscles",
    "side": "right",
    "group": "neck",
    "part": null,
    "name": "Suprahyoid muscles",
    "latinName": "Musculi suprahyoidei",
    "germanName": "Obere Zungenbeinmuskeln",
    "fma": [
      "FMA45826",
      "FMA46292",
      "FMA46321",
      "FMA46326"
    ],
    "origin": "bodyparts3d",
    "mirror": "suprahyoid_muscles_l",
    "cell": 462,
    "triangles": 448,
    "variants": [
      "full"
    ]
  },
  {
    "id": "suprahyoid_muscles_l",
    "base": "suprahyoid_muscles",
    "side": "left",
    "group": "neck",
    "part": null,
    "name": "Suprahyoid muscles",
    "latinName": "Musculi suprahyoidei",
    "germanName": "Obere Zungenbeinmuskeln",
    "fma": [
      "FMA45827",
      "FMA46293",
      "FMA46322",
      "FMA46327"
    ],
    "origin": "bodyparts3d",
    "mirror": "suprahyoid_muscles_r",
    "cell": 463,
    "triangles": 448,
    "variants": [
      "full"
    ]
  },
  {
    "id": "procerus",
    "base": "procerus",
    "side": "midline",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Procerus",
    "latinName": "Musculus procerus",
    "germanName": "Schlanker Nasenmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": null,
    "cell": 466,
    "triangles": 428,
    "variants": [
      "full"
    ]
  },
  {
    "id": "orbicularis_oris",
    "base": "orbicularis_oris",
    "side": "midline",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Orbicularis oris",
    "latinName": "Musculus orbicularis oris",
    "germanName": "Mundringmuskel",
    "fma": [],
    "origin": "generated",
    "mirror": null,
    "cell": 467,
    "triangles": 1734,
    "variants": [
      "full"
    ]
  },
  {
    "id": "tongue",
    "base": "tongue",
    "side": "midline",
    "group": "chewing_muscles",
    "part": "face_muscles",
    "name": "Tongue",
    "latinName": "Lingua",
    "germanName": "Zunge",
    "fma": [
      "FMA54640"
    ],
    "origin": "bodyparts3d",
    "mirror": null,
    "cell": 468,
    "triangles": 526,
    "variants": [
      "full"
    ]
  },
  {
    "id": "depressor_septi_nasi",
    "base": "depressor_septi_nasi",
    "side": "midline",
    "group": "face_muscles",
    "part": "face_muscles",
    "name": "Depressor septi nasi",
    "latinName": "Musculus depressor septi nasi",
    "germanName": "Nasenscheidewandsenker",
    "fma": [],
    "origin": "generated",
    "mirror": null,
    "cell": 469,
    "triangles": 328,
    "variants": [
      "full"
    ]
  }
];

const modelMusclesByBase = modelMuscleCatalog.reduce((acc, item) => {
  (acc[item.base] ||= []).push(item);
  return acc;
}, {});

// Enrich every knowledge entry with its exact model identifiers and metadata.
for (const [base, items] of Object.entries(modelMusclesByBase)) {
  const entry = muscleKnowledge[base];
  if (!entry) continue;
  const first = items[0];
  entry.model = {
    base,
    ids: items.map(item => item.id),
    sides: [...new Set(items.map(item => item.side))],
    group: first.group,
    part: first.part,
    englishName: first.name,
    latinName: first.latinName,
    germanName: first.germanName,
    fma: [...new Set(items.flatMap(item => item.fma || []))],
    structureCount: items.length,
    mirrorIds: items.map(item => item.mirror).filter(Boolean)
  };
  entry.modelIds = entry.model.ids;
  entry.modelGroup = entry.model.group;
  entry.modelSides = entry.model.sides;
  entry.scientificName = entry.scientificName || first.latinName || first.name;
  entry.commonName = entry.commonName || first.name;
  entry.arabicName = entry.arabicName || "اسم عربي غير متوفر";
  entry.trainingCategory = entry.trainingCategory || (entry.exercises?.length ? "Direct training" : "Indirect / functional");
  entry.exerciseSuggestions = entry.exerciseSuggestions || (entry.exercises || []).map(x => x.name);
  entry.relatedMuscles = entry.relatedMuscles || [];

  // Do not present template placeholders as real anatomical attachment data.
  if (entry.anatomy) {
    const placeholder = "Detailed attachment landmarks can be added from an anatomy reference.";
    if (entry.anatomy.origin === placeholder) entry.anatomy.origin = "Not specified in the current verified knowledge data.";
    if (entry.anatomy.insertion === placeholder) entry.anatomy.insertion = "Not specified in the current verified knowledge data.";
  }
}

const normalizeMuscleQuery = value => String(value ?? "")
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[\u064B-\u065F\u0670]/g, "")
  .replace(/[أإآ]/g, "ا")
  .replace(/ى/g, "ي")
  .replace(/ة/g, "ه")
  .replace(/[^\p{L}\p{N}]+/gu, " ")
  .trim();

/**
 * Returns knowledge for a model ID, base ID, English/Arabic/scientific name.
 * Examples: rectus_abdominis_r, rectus_abdominis_l, "Rectus abdominis".
 */
export function getMuscleKnowledge(muscleId) {
  if (!muscleId) return null;
  const raw = String(muscleId).trim();
  if (muscleKnowledge[raw]) return muscleKnowledge[raw];
  const id = raw.toLowerCase();
  const base = id.replace(/_(left|right)$/i, "").replace(/_[lr]$/i, "");
  if (muscleKnowledge[base]) return muscleKnowledge[base];
  const query = normalizeMuscleQuery(raw);
  if (!query) return null;
  for (const [key, entry] of Object.entries(muscleKnowledge)) {
    const names = [key, entry.commonName, entry.arabicName, entry.scientificName,
      entry.model?.englishName, entry.model?.latinName, ...(entry.aliases || [])];
    if (names.some(name => normalizeMuscleQuery(name) === query)) return entry;
  }
  return null;
}

/** Search by exact or partial model ID, English, Arabic, Latin or German name. */
export function searchMuscles(query, limit = 30) {
  const q = normalizeMuscleQuery(query);
  if (!q) return [];
  const results = [];
  for (const [base, entry] of Object.entries(muscleKnowledge)) {
    const names = [base, entry.commonName, entry.arabicName, entry.scientificName,
      entry.model?.englishName, entry.model?.latinName, entry.model?.germanName,
      entry.category, entry.region, entry.modelGroup, ...(entry.aliases || [])];
    const normalized = names.filter(Boolean).map(normalizeMuscleQuery);
    const exact = normalized.some(name => name === q);
    const starts = normalized.some(name => name.startsWith(q));
    const partial = normalized.some(name => name.includes(q));
    if (exact || starts || partial) {
      results.push({
        id: base,
        name: entry.commonName,
        arabicName: entry.arabicName,
        scientificName: entry.scientificName,
        category: entry.category,
        group: entry.modelGroup,
        modelIds: entry.modelIds || [],
        matchScore: exact ? 3 : starts ? 2 : 1
      });
    }
  }
  return results.sort((a, b) => b.matchScore - a.matchScore || a.name.localeCompare(b.name)).slice(0, limit);
}

/** Returns side-specific model structures for a base or full model ID. */
export function getMuscleModelStructures(muscleId) {
  if (!muscleId) return [];
  const id = String(muscleId).toLowerCase();
  const exact = modelMuscleCatalog.find(item => item.id === id);
  if (exact) return [exact];
  const base = id.replace(/_(left|right)$/i, "").replace(/_[lr]$/i, "");
  return modelMusclesByBase[base] || [];
}

export function getMuscleRecovery(muscleId) {
  return getMuscleKnowledge(muscleId)?.recoveryHours ?? null;
}

export { muscleKnowledge };
export default muscleKnowledge;
