// Smart University Portal - Frontend Application Logic
// جامعة عدن - كلية الهندسة (University of Aden - Faculty of Engineering)
// Multi-Model AIaaS Platform with Bilingual Support (Arabic / English)

const API_BASE = window.location.origin;

// ─── State ────────────────────────────────────────────────────────────────────
let currentStudentId = "225033";
let currentLang = "ar"; // Default to Arabic
let currentModelId = "dialogflow-es";
let modelsCatalog = [];
let activeModelFilter = "all";
let currentModelsView = "list"; // Default to list view as requested!
let modelsSearchQuery = "";

// ─── Master Students Registry (Bilingual & Always Synchronized) ───────────────
const STUDENTS_DATA = {
  "225002": {
    "student_id": "225002",
    "name_ar": "أحمد قاسم محمد عبدالقادر",
    "name_en": "Ahmed Qassem Mohammed Adulqader",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.82,
    "status_ar": "ممتاز مع مرتبة الشرف (امتياز)",
    "status_en": "Distinction - Honors",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225002@student.eng-aden.edu.ye"
  },
  "225005": {
    "student_id": "225005",
    "name_ar": "فاطمة حسين مثنى اسكندر",
    "name_en": "Fatema Hussein Mothana Eskndar",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.91,
    "status_ar": "ممتاز مع مرتبة الشرف (امتياز)",
    "status_en": "Distinction - Honors",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225005@student.eng-aden.edu.ye"
  },
  "225011": {
    "student_id": "225011",
    "name_ar": "عمرو خالد ياسين عبدالله",
    "name_en": "Amr Khaled Yassin Abdullah",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.45,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225011@student.eng-aden.edu.ye"
  },
  "225015": {
    "student_id": "225015",
    "name_ar": "عبدالملك فائز عبدالملك",
    "name_en": "Abdulmalek Faez Abdulmalek",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.25,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225015@student.eng-aden.edu.ye"
  },
  "225016": {
    "student_id": "225016",
    "name_ar": "حسن صالح حسين محمد البوبك",
    "name_en": "Hasan Saleh Hussein Mohammed Al-bobk",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.38,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225016@student.eng-aden.edu.ye"
  },
  "225019": {
    "student_id": "225019",
    "name_ar": "مشير أحمد محمد مرشد",
    "name_en": "Musheer Ahmed Mohammed Murshed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.15,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225019@student.eng-aden.edu.ye"
  },
  "225026": {
    "student_id": "225026",
    "name_ar": "ريدان عبدالحكيم محمد فارع",
    "name_en": "Rydan Abdulhakeem Mohammed Farea",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.6,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225026@student.eng-aden.edu.ye"
  },
  "225037": {
    "student_id": "225037",
    "name_ar": "نور نصر قاسم صالح الخجقي",
    "name_en": "Noor Nasr Qassem Saleh Alkhugaqi",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.75,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225037@student.eng-aden.edu.ye"
  },
  "225043": {
    "student_id": "225043",
    "name_ar": "نسمة نواز عبدالملك عبدالكريم",
    "name_en": "Nasmah Nawaz Abdulmalek Abdulkareem",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.68,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225043@student.eng-aden.edu.ye"
  },
  "225045": {
    "student_id": "225045",
    "name_ar": "آفاق عبدالحبيب ياسين علي",
    "name_en": "Afaq Abdulhabeeb Yassin Ali",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.52,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225045@student.eng-aden.edu.ye"
  },
  "225057": {
    "student_id": "225057",
    "name_ar": "محمد نبيل محمد قاسم",
    "name_en": "Mohammed Nabil Mohammed Qassem",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.4,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225057@student.eng-aden.edu.ye"
  },
  "226028": {
    "student_id": "226028",
    "name_ar": "خديجة زكي كرامة سالم",
    "name_en": "Khadegah Zaki Karamah Salim",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.88,
    "status_ar": "ممتاز مع مرتبة الشرف (امتياز)",
    "status_en": "Distinction - Honors",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "226028@student.eng-aden.edu.ye"
  },
  "226058": {
    "student_id": "226058",
    "name_ar": "آية محمد سالم محمد",
    "name_en": "Ayah Mohammed Salem Mohammed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.7,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "226058@student.eng-aden.edu.ye"
  },
  "225503": {
    "student_id": "225503",
    "name_ar": "عمر صالح عمر صالح",
    "name_en": "Omar Saleh Omar Saleh",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group A)",
    "dept_en": "Computer Science & Engineering - B4CS (Group A)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.3,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 150000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي قسط الفصل الثاني (150,000 ريال يمني - نفقة خاصة)",
    "tuition_status_en": "Partially Paid - 150,000 YER (Private System)",
    "tuition_deadline_ar": "25 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225503@student.eng-aden.edu.ye"
  },
  "225033": {
    "student_id": "225033",
    "name_ar": "خالد شهاب محمد أحمد",
    "name_en": "Khaled Shehab Mohammed Ahmed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.85,
    "status_ar": "ممتاز مع مرتبة الشرف الأولى",
    "status_en": "Dean's Honor List - First Class",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل وإصدار كرت الامتحان",
    "tuition_deadline_en": "تم السداد بالكامل وإصدار كرت الامتحان",
    "email": "225033@student.eng-aden.edu.ye"
  },
  "225003": {
    "student_id": "225003",
    "name_ar": "محمد محسن علي حسين",
    "name_en": "Mohammed Mohsen Ali Hussein",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.85,
    "status_ar": "ممتاز مع مرتبة الشرف (امتياز)",
    "status_en": "Distinction - Honors",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225003@student.eng-aden.edu.ye"
  },
  "225012": {
    "student_id": "225012",
    "name_ar": "فاروق ثابت فاضل عاطف",
    "name_en": "Faroq Thabit Fadhel Atef",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.2,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225012@student.eng-aden.edu.ye"
  },
  "225017": {
    "student_id": "225017",
    "name_ar": "حفصة أحمد صالح أحمد",
    "name_en": "Hafsa Ahmed Saleh Ahmed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.94,
    "status_ar": "ممتاز مع مرتبة الشرف (امتياز)",
    "status_en": "Distinction - Honors",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225017@student.eng-aden.edu.ye"
  },
  "225018": {
    "student_id": "225018",
    "name_ar": "ياسين عبدالرزاق حسين هيثم",
    "name_en": "Yassin Abdulrazaq Hussein Haitham",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.35,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225018@student.eng-aden.edu.ye"
  },
  "225027": {
    "student_id": "225027",
    "name_ar": "فاتن عبدالرحمن أحمد عبده حمادي",
    "name_en": "Faten Abdulrahman Ahmed Abdoh Hamadi",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.78,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225027@student.eng-aden.edu.ye"
  },
  "225032": {
    "student_id": "225032",
    "name_ar": "يوسف مصطفى صالح علي محمد",
    "name_en": "Yousef Mustafa Saleh Ali Mohammed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.42,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225032@student.eng-aden.edu.ye"
  },
  "225048": {
    "student_id": "225048",
    "name_ar": "إيمان فؤاد طارش سيف",
    "name_en": "Eman Fuad Taresh Saif",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.65,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225048@student.eng-aden.edu.ye"
  },
  "225051": {
    "student_id": "225051",
    "name_ar": "رغد فهمي عبدالواحد محمد",
    "name_en": "Raghad Fahmi Abdulwahid Mohammed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.8,
    "status_ar": "ممتاز مع مرتبة الشرف (امتياز)",
    "status_en": "Distinction - Honors",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225051@student.eng-aden.edu.ye"
  },
  "225054": {
    "student_id": "225054",
    "name_ar": "عمرو خالد حمود صالح",
    "name_en": "Amr Khaled Hmood Saleh",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.18,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225054@student.eng-aden.edu.ye"
  },
  "225069": {
    "student_id": "225069",
    "name_ar": "دلال رامي عبده علي قائد",
    "name_en": "Dalal Rami Abdoh Ali Qaid",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.55,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225069@student.eng-aden.edu.ye"
  },
  "226055": {
    "student_id": "226055",
    "name_ar": "ابتهال مختار عبدالوارث محمد",
    "name_en": "Ebtehal Mokhtar Abdulwareth Mohammed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.72,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "226055@student.eng-aden.edu.ye"
  },
  "226070": {
    "student_id": "226070",
    "name_ar": "أبرار محمود أحمد عياش الهلالي",
    "name_en": "Abrar Mahmood Ahmed Ayash Alhelali",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.62,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "226070@student.eng-aden.edu.ye"
  },
  "225501": {
    "student_id": "225501",
    "name_ar": "مروى خالد سعيد عبدالرحمن",
    "name_en": "Marwa Khaled Saeed Abdulrahman",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.89,
    "status_ar": "ممتاز مع مرتبة الشرف (امتياز)",
    "status_en": "Distinction - Honors",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (نفقة خاصة - تم سداد الرسوم السنوية وإصدار كرت الامتحان)",
    "tuition_status_en": "Fully Settled (Private System)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225501@student.eng-aden.edu.ye"
  },
  "205052": {
    "student_id": "205052",
    "name_ar": "أشواق عبدالله شوقي أحمد ذعقاري",
    "name_en": "Ashwaq Abdullah Shawqi Ahmed Zokari",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.48,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "205052@student.eng-aden.edu.ye"
  },
  "215027": {
    "student_id": "215027",
    "name_ar": "زيد عامر محمد حسن",
    "name_en": "Zaid Amer Mohammed Hasan",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.22,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "215027@student.eng-aden.edu.ye"
  },
  "225001": {
    "student_id": "225001",
    "name_ar": "عائشة عدنان محمد ناصر",
    "name_en": "Aeshah Adnan Mohammed Nasser",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.96,
    "status_ar": "ممتاز مع مرتبة الشرف (امتياز)",
    "status_en": "Distinction - Honors",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225001@student.eng-aden.edu.ye"
  },
  "225010": {
    "student_id": "225010",
    "name_ar": "دعاء صالح حمود محسن علي",
    "name_en": "Doaa Saleh Hamood Mohsen Ali",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.84,
    "status_ar": "ممتاز مع مرتبة الشرف (امتياز)",
    "status_en": "Distinction - Honors",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225010@student.eng-aden.edu.ye"
  },
  "225020": {
    "student_id": "225020",
    "name_ar": "صلاح صالح محمد عبدالله",
    "name_en": "Salah Saleh Mohammed Abdulla",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.3,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225020@student.eng-aden.edu.ye"
  },
  "225028": {
    "student_id": "225028",
    "name_ar": "منى محمد ناصر علي سعيد",
    "name_en": "Mona Mohammed Nasser Ali Saeed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.65,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225028@student.eng-aden.edu.ye"
  },
  "225049": {
    "student_id": "225049",
    "name_ar": "رانيا عبدالرحمن علي ناشر",
    "name_en": "Rania Abdulrahman Ali Nasher",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.81,
    "status_ar": "ممتاز مع مرتبة الشرف (امتياز)",
    "status_en": "Distinction - Honors",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225049@student.eng-aden.edu.ye"
  },
  "225053": {
    "student_id": "225053",
    "name_ar": "بشير محسن محمد محسن",
    "name_en": "Basheer Mohsen Mohammed Mohsen",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.34,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225053@student.eng-aden.edu.ye"
  },
  "225058": {
    "student_id": "225058",
    "name_ar": "يعقوب قاسم سعيد أحمد",
    "name_en": "Yaqoob Kassem Saeed Ahmed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.5,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225058@student.eng-aden.edu.ye"
  },
  "225059": {
    "student_id": "225059",
    "name_ar": "عبدالله صالح مثنى أحمد",
    "name_en": "Abdullah Saleh Muthanna Ahmed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.42,
    "status_ar": "جيد جداً",
    "status_en": "Very Good",
    "tuition_due": 35000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي رسوم تجديد القيد والأنشطة (35,000 ريال يمني)",
    "tuition_status_en": "Partially Paid - Term Fee: 35,000 YER",
    "tuition_deadline_ar": "30 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225059@student.eng-aden.edu.ye"
  },
  "225065": {
    "student_id": "225065",
    "name_ar": "عبدالله عبدالفتاح حيدرة حسين",
    "name_en": "Abdullah Abdulfattah Haidarah Hussein",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.6,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225065@student.eng-aden.edu.ye"
  },
  "225071": {
    "student_id": "225071",
    "name_ar": "إيمان عبدالحكيم أحمد سعيد",
    "name_en": "Eman Abdulhkeem Ahmed Saeed",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.73,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (النظام العام - بطاقة القيد وكرت الامتحان سارية)",
    "tuition_status_en": "Fully Settled (Public System - Card Valid)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225071@student.eng-aden.edu.ye"
  },
  "225504": {
    "student_id": "225504",
    "name_ar": "نورة مأمون عبدالله سلطان",
    "name_en": "Noora Mamoon Abdullah Sultan",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.66,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 0.0,
    "tuition_status_ar": "خالص الرسوم بالكامل (نفقة خاصة - تم سداد الرسوم السنوية وإصدار كرت الامتحان)",
    "tuition_status_en": "Fully Settled (Private System)",
    "tuition_deadline_ar": "تم السداد بالكامل",
    "tuition_deadline_en": "تم السداد بالكامل",
    "email": "225504@student.eng-aden.edu.ye"
  },
  "225506": {
    "student_id": "225506",
    "name_ar": "نور هشام طه موسى البرعم",
    "name_en": "Noor Hisham Taha Musa Alburam",
    "dept_ar": "علوم وهندسة الحاسوب - الدفعة الرابعة (B4CS - Group B)",
    "dept_en": "Computer Science & Engineering - B4CS (Group B)",
    "year_ar": "المستوى الرابع (السنة النهائية)",
    "year_en": "4th Year (Senior)",
    "gpa": 3.58,
    "status_ar": "جيد جداً مرتفع",
    "status_en": "Very Good (High)",
    "tuition_due": 150000.0,
    "tuition_status_ar": "مدفوع جزئياً - متبقي قسط الفصل الثاني (150,000 ريال يمني - نفقة خاصة)",
    "tuition_status_en": "Partially Paid - 150,000 YER (Private System)",
    "tuition_deadline_ar": "25 ديسمبر 2026",
    "tuition_deadline_en": "Dec 30, 2026",
    "email": "225506@student.eng-aden.edu.ye"
  }
};

// ─── Translations ─────────────────────────────────────────────────────────────
const i18n = {
  ar: {
    brandTitle:        "جامعة عدن - كلية الهندسة",
    brandSubtitle:     "بوابة الطالب - الذكاء الاصطناعي كخدمة (AIaaS)",
    activeStudent:     "الطالب الحالي:",
    aiaasBadge:        "⚡ سحابة الذكاء AIaaS",
    modelNavLabel:     "محرك الذكاء:",
    heroGreetingPrefix:"أهلاً بك، ",
    heroSubtitle:      "مساعدك الأكاديمي الذكي لكلية الهندسة بجامعة عدن جاهز لمساعدتك في استعلامات المعدل، الجداول، الرسوم بالريال اليمني، متطلبات المقررات وخدمات الكلية 24/7.",
    aiOnline:          "الذكاء الاصطناعي متصل ⚡",
    gpaLabel:          "المعدل التراكمي (GPA)",
    tuitionLabel:      "الرسوم المتبقية",
    programLabel:      "القسم الأكاديمي",
    modelsHubTitle:    "قائمة محركات ونماذج الذكاء الاصطناعي (AIaaS)",
    modelsHubDesc:     "قائمة متكاملة لأقوى 29 محرك ذكاء اصطناعي سحابي لمعالجة استفسارات كلية الهندسة - جامعة عدن.",
    viewList:          "قائمة المحركات",
    viewGrid:          "شبكة",
    modelsSearchPlaceholder: "ابحث في قائمة المحركات الذكية (مثال: جيميني، ديب سيك، كلود، كود، استدلال)...",
    tabAll:            "جميع المحركات (29)",
    tabReasoning:      "الاستدلال الهندسي والعلوم",
    tabFast:           "الفائقة السرعة",
    tabCode:           "البرمجة والأكواد الهندسية",
    tabGeneral:        "العامة وثنائية اللغة",
    tabWebhook:        "دايالوج فلو الرسمي",
    selectModelBtn:    "تفعيل هذا المحرك",
    selectedModelBtn:  "✓ المحرك النشط حالياً",
    campusTitle:       "خدمات كلية الهندسة وقاعدة المعرفة الذكية",
    campusTag:         "متكامل عبر نيات Dialogflow والذكاء السحابي",
    svc1Title:         "مكتبة كلية الهندسة",
    svc1Desc:          "مواعيد الدوام بحرم مدينة الشعب، قاعات المطالعة، شروط استعارة الكتب والمراجع الهندسية.",
    svc1Link:          "← اسأل المساعد",
    svc2Title:         "مقررات ومناهج الهندسة",
    svc2Desc:          "المتطلبات السابقة، عدد الساعات المعتمدة، والمدرسين لمقررات IT304 و AI401 و CS204 و EE203.",
    svc2Link:          "← استعلام عن المقررات",
    svc3Title:         "جدول المحاضرات والمختبرات",
    svc3Desc:          "مواعيد المحاضرات الأسبوعية، القاعات الدراسية، ومختبرات الحاسوب وسيسكو بمدينة الشعب.",
    svc3Link:          "← عرض الجدول الدراسي",
    svc4Title:         "القبول والتنسيق والرسوم",
    svc4Desc:          "نسب القبول، امتحانات المفاضلة، رسوم التعليم الموازي والنفقة الخاصة وطرق السداد المعتمدة.",
    svc4Link:          "← استعراض شروط القبول",
    aiaasTitle:        "النموذج المعماري للذكاء الاصطناعي كخدمة (AIaaS)",
    aiaasDesc:         "كيف يطبق المشروع الذكاء الاصطناعي السحابي في خدمة طلاب كلية الهندسة - جامعة عدن:",
    step1Title:        "فهم واستيعاب اللغة (NLU)",
    step1Desc:         "تحليل استفسار الطالب بالعربية الفصحى أو الإنجليزية واستخراج النية والكيانات الأكاديمية.",
    step2Title:        "تنفيذ Webhook آمن (FastAPI)",
    step2Desc:         "معالجة سريعة لطلبات الـ API والاستعلام الدقيق من قاعدة بيانات شؤون الطلاب واللوائح.",
    step3Title:        "استجابة ذكية فورية",
    step3Desc:         "حقن سجلات الطالب (المعدل، الرسوم، الجداول) في رد محادثة طبيعي ودقيق باللغة العربية.",
    botName:           "المساعد الذكي (Dialogflow) - كلية الهندسة",
    botReady:          "متصل وجاهز للمساعدة",
    chip1:             "معدلي التراكمي",
    chip2:             "محاضرات الأحد",
    chip3:             "رسوم كلية الهندسة",
    chip4:             "المقررات والخطة",
    chip5:             "مقرر الذكاء AI401",
    chip6:             "مكتبة الكلية",
    welcomeMsg1:       "أهلاً وسهلاً بك! 👋 أنا المساعد الأكاديمي الذكي لكلية الهندسة - جامعة عدن.",
    welcomeMsg2:       "يمكنك سؤالي باللغة العربية عن معدلك التراكمي، جدول المحاضرات والقاعات، الرسوم الدراسية بالريال اليمني، متطلبات المقررات والمناهج، أو لوائح الكلية والمكتبة!",
    justNow:           "الآن",
    inputPlaceholder:  "اكتب سؤالك هنا (مثلاً: كم معدلي؟ أو ما هو جدولي يوم الأحد؟)...",
    langLabel:         "العربية",
    switchedTo:        "تم تبديل ملف الطالب النشط إلى:",
    howAssist:         "كيف يمكنني مساعدتك في كلية الهندسة اليوم؟",
    resetMsg:          "تمت إعادة ضبط المحادثة. تفضل بسؤالي عن أي استفسار أكاديمي في كلية الهندسة!",
    thinking:          "المساعد الذكي يقوم بالتحليل والاستعلام...",
    thinkingTitle:     "💭 مسار التفكير والاستدلال المنطقي",
    errorBackend:      "⚠️ خطأ: تعذر الاتصال بخادم كلية الهندسة. تأكد من تشغيل الخادم الخلفي.",
    searchPlaceholder: "ابحث برقم القيد (مثال: 225033 أو 225002)...",
    searchBtn:         "بحث",
    searchNotFound: "لم يُعثر على طالب بهذا الرقم في الدفعة الرابعة (B4CS). جرّب: 225033، 225002، 225005...",
    searchError:       "خطأ في الاتصال بقاعدة البيانات. تأكد من تشغيل الخادم.",
    srEmail:           "البريد الجامعي",
    srDept:            "القسم العلمي",
    srYear:            "المستوى الدراسي",
    srGpa:             "المعدل التراكمي (GPA)",
    srTuition:         "الرسوم المستحقة",
    srDeadline:        "موعد السداد",
    srAskBot:          "اسأل المساعد الذكي عن هذا الطالب",
    currency:          "ريال يمني",
    promptGpa:        "ما هو معدلي التراكمي في كلية الهندسة؟",
    promptSunday:     "ما هو جدولي الدراسي يوم الأحد؟",
    promptTuition:    "ما هي الرسوم الدراسية المعتمدة في كلية الهندسة جامعة عدن وطرق السداد؟",
    promptCurriculum: "ما هو المقرر الدراسي والخطة الأكاديمية لكلية الهندسة جامعة عدن؟",
    promptPrereqs:    "ما هي المتطلبات السابقة لمقرر الذكاء الاصطناعي AI401؟",
    promptLibrary:    "ما هي ساعات عمل مكتبة كلية الهندسة بمدينة الشعب؟",
    promptSchedule:   "ما هو جدولي الدراسي الأسبوعي؟",
    promptAdmissions: "ما هي شروط القبول والتسجيل في كلية الهندسة جامعة عدن؟",
  },
  en: {
    brandTitle:        "University of Aden - Faculty of Engineering",
    brandSubtitle:     "Student Portal - AI-as-a-Service (AIaaS)",
    activeStudent:     "Active Student:",
    aiaasBadge:        "⚡ Multi-Model AIaaS Cloud",
    modelNavLabel:     "AI Engine:",
    heroGreetingPrefix:"Welcome back, ",
    heroSubtitle:      "Your AI Academic Assistant for Faculty of Engineering at University of Aden is ready to assist with GPA, schedules, tuition fees in YER, course prerequisites, and campus services 24/7.",
    aiOnline:          "AI Engine Online ⚡",
    gpaLabel:          "Cumulative GPA",
    tuitionLabel:      "Tuition Balance",
    programLabel:      "Academic Department",
    modelsHubTitle:    "AI Cloud Engines & Models List (AIaaS)",
    modelsHubDesc:     "Comprehensive list of 29 top cloud AI models to process Faculty of Engineering inquiries.",
    viewList:          "List View",
    viewGrid:          "Grid View",
    modelsSearchPlaceholder: "Search AI engines list (e.g. Gemini, DeepSeek, Claude, Code)...",
    tabAll:            "All Engines (29)",
    tabReasoning:      "Engineering Reasoning",
    tabFast:           "Ultra Fast",
    tabCode:           "Coding & Software Eng",
    tabGeneral:        "General & Bilingual",
    tabWebhook:        "Official Dialogflow",
    selectModelBtn:    "Activate This Model",
    selectedModelBtn:  "✓ Currently Active",
    campusTitle:       "Faculty of Engineering Services & Knowledge Base",
    campusTag:         "Integrated via Dialogflow Intents & Cloud AI",
    svc1Title:         "Engineering Central Library",
    svc1Desc:          "Opening hours at Madinat Al-Shaab campus, reading halls, reference books, and borrowing policies.",
    svc1Link:          "Ask Assistant →",
    svc2Title:         "Engineering Courses & Syllabi",
    svc2Desc:          "Prerequisites, credit hours, and professors for IT304, AI401, CS204, and EE203.",
    svc2Link:          "Check Courses →",
    svc3Title:         "Lecture & Lab Timetable",
    svc3Desc:          "Weekly schedules, lecture halls, and Cisco computer labs at Madinat Al-Shaab campus.",
    svc3Link:          "View Timetable →",
    svc4Title:         "Admissions, Deadlines & Fees",
    svc4Desc:          "High school GPA thresholds, entrance exams, parallel/self-finance fees in YER, and payment methods.",
    svc4Link:          "Explore Admissions →",
    aiaasTitle:        "AI as a Service (AIaaS) Architectural Model",
    aiaasDesc:         "How this system implements cloud conversational AI for Faculty of Engineering - University of Aden:",
    step1Title:        "Natural Language Understanding",
    step1Desc:         "Google Dialogflow cloud service tokenizes Arabic & English speech, extracts intent, and identifies entities.",
    step2Title:        "Secure Webhook Fulfillment",
    step2Desc:         "FastAPI microservice receives JSON payload, verifies credentials, and queries university database.",
    step3Title:        "Real-time Domain Response",
    step3Desc:         "Dynamic student records (GPA, tuition in YER, schedules) are injected into the conversational response.",
    botName:           "Dialogflow AI Assistant - Faculty of Engineering",
    botReady:          "Ready to assist 24/7",
    chip1:             "Check GPA",
    chip2:             "Sunday Classes",
    chip3:             "Tuition Fees",
    chip4:             "Curriculum & Plan",
    chip5:             "AI401 Course",
    chip6:             "Library Hours",
    chip4:             "AI401 Prereqs",
    chip5:             "Library Hours",
    welcomeMsg1:       "Hello! 👋 I am the AI Academic Assistant for Faculty of Engineering - University of Aden.",
    welcomeMsg2:       "Ask me in Arabic or English about your GPA, weekly class schedule, tuition balance in YER, course prerequisites, or university regulations!",
    justNow:           "Just now",
    inputPlaceholder:  "Type your inquiry (e.g. 'What is my GPA?' or in Arabic)...",
    langLabel:         "العربية",
    switchedTo:        "Switched active student profile to:",
    howAssist:         "How can I assist you at the Faculty of Engineering today?",
    resetMsg:          "Conversation reset. How can I assist you today?",
    thinking:          "AI Engine is analyzing & querying...",
    thinkingTitle:     "💭 Reasoning Steps & Verification",
    errorBackend:      "⚠️ Error: Unable to connect to Faculty of Engineering AI webhook. Make sure backend is running.",
    searchPlaceholder: "ابحث برقم القيد (مثال: 225033 أو 225002)...",
    searchBtn:         "Search",
    searchNotFound: "لم يُعثر على طالب بهذا الرقم في الدفعة الرابعة (B4CS). جرّب: 225033، 225002، 225005...",
    searchError:       "Connection error. Please ensure the backend server is running.",
    srEmail:           "University Email",
    srDept:            "Department",
    srYear:            "Academic Level",
    srGpa:             "Cumulative GPA",
    srTuition:         "Tuition Due",
    srDeadline:        "Payment Deadline",
    srAskBot:          "Ask Bot About This Student",
    currency:          "YER",
    promptGpa:        "What is my GPA at Faculty of Engineering?",
    promptSunday:     "What classes do I have on Sunday?",
    promptTuition:    "How much tuition do I owe in YER?",
    promptPrereqs:    "What are prerequisites for AI401?",
    promptLibrary:    "What are the library hours at Faculty of Engineering?",
    promptSchedule:   "What is my weekly lecture schedule?",
    promptAdmissions: "What are the admission requirements for Faculty of Engineering - University of Aden?",
  }
};

// ─── Fallback Models Catalog (10 AI Models) ───────────────────────────────────
const FALLBACK_MODELS = [
  {
    id: "gemini-2-5-flash",
    name: "Gemini 2.5 Flash",
    name_ar: "جيميناي 2.5 فلاش",
    provider: "Google Cloud",
    provider_ar: "جوجل كلاود (Vertex AI)",
    badge: "Ultra Fast",
    badge_ar: "فائق السرعة",
    icon: "♊",
    category: "fast",
    speed: "18ms • 150 t/s",
    context_window: "1M Tokens",
    description_ar: "نموذج فائق السرعة من جوجل للاستجابات الفورية باللغتين العربية والإنجليزية.",
    description_en: "Ultra-fast multimodal model optimized for real-time university queries.",
    tags: ["Google Vertex AI", "Speed: 150 t/s", "Arabic NLU"]
  },
  {
    id: "gemini-2-5-pro",
    name: "Gemini 2.5 Pro",
    name_ar: "جيميناي 2.5 برو",
    provider: "Google Cloud",
    provider_ar: "جوجل كلاود (Vertex AI)",
    badge: "Deep Research",
    badge_ar: "بحث واستدلال متقدم",
    icon: "✨",
    category: "reasoning",
    speed: "45ms • 95 t/s",
    context_window: "2M Tokens",
    description_ar: "تفكير أكاديمي متقدم وذاكرة سياقية ضخمة لدعم الأبحاث والمقررات المعقدة.",
    description_en: "State-of-the-art academic reasoning and research-grade tutoring.",
    tags: ["Reasoning", "STEM", "2M Context"]
  },
  {
    id: "gpt-4o",
    name: "GPT-4o (Omni)",
    name_ar: "جي بي تي 4o",
    provider: "Azure OpenAI",
    provider_ar: "مايكروسوفت أزور",
    badge: "Flagship",
    badge_ar: "رائد الذكاء",
    icon: "🟢",
    category: "general",
    speed: "24ms • 110 t/s",
    context_window: "128K Tokens",
    description_ar: "نموذج الذكاء الرائد من OpenAI لمعالجة الاستفسارات المعقدة والدقيقة.",
    description_en: "OpenAI flagship model with superior conversational intelligence.",
    tags: ["Azure Cloud", "Complex Queries", "Bilingual"]
  },
  {
    id: "openai-o3-mini",
    name: "OpenAI o3-mini",
    name_ar: "أوبن إيه آي o3-ميني",
    provider: "Azure OpenAI",
    provider_ar: "مايكروسوفت أزور",
    badge: "Logic Reasoning",
    badge_ar: "استدلال منطقي ورياضي",
    icon: "💡",
    category: "reasoning",
    speed: "50ms • 85 t/s",
    context_window: "200K Tokens",
    description_ar: "نموذج استدلال منطقي متخصص في حل المسائل الهندسية والبرمجية المعقدة.",
    description_en: "Specialized reasoning model with built-in chain of thought for math and coding.",
    tags: ["Reasoning", "Math", "Logic"]
  },
  {
    id: "claude-3-5-sonnet",
    name: "Claude 3.5 Sonnet",
    name_ar: "كلود 3.5 سونيت",
    provider: "AWS Bedrock",
    provider_ar: "أمازون ويب سيرفيسز",
    badge: "Writing & Code",
    badge_ar: "كتابة أكاديمية وبرمجة",
    icon: "🎭",
    category: "general",
    speed: "30ms • 95 t/s",
    context_window: "200K Tokens",
    description_ar: "دقة استثنائية في الصياغة الأكاديمية وتحليل المقررات واللوائح الجامعية.",
    description_en: "Exceptional nuance in academic advising and syllabus breakdown.",
    tags: ["Writing", "Analysis", "AWS"]
  },
  {
    id: "deepseek-r1",
    name: "DeepSeek-R1",
    name_ar: "ديب سيك R1 (استدلال)",
    provider: "DeepSeek Cloud",
    provider_ar: "ديب سيك كلاود",
    badge: "Deep Reasoning",
    badge_ar: "استدلال هندسي عميق",
    icon: "🧠",
    category: "reasoning",
    speed: "38ms • 80 t/s",
    context_window: "128K Tokens",
    description_ar: "محرك التفكير المنطقي والهندسي لحساب المعدلات والمتطلبات المعقدة مع خطوات تفكير شفافة.",
    description_en: "Open-weights reasoning engine specialized in STEM and logic with visible thought process.",
    tags: ["Chain-of-Thought", "STEM Logic", "Engineering"]
  },
  {
    id: "llama-3-3-70b",
    name: "Meta Llama 3.3 70B",
    name_ar: "ميتا لاما 3.3 (70B)",
    provider: "Meta AI / Groq",
    provider_ar: "ميتا / سحابة Groq",
    badge: "Ultra Fast LPU",
    badge_ar: "سرعة فائقة Groq",
    icon: "🦙",
    category: "fast",
    speed: "15ms • 280 t/s",
    context_window: "128K Tokens",
    description_ar: "نموذج مفتوح المصدر يعمل بسرعة فائقة جداً على رقاقات LPU للاستجابة اللحظية.",
    description_en: "High-throughput open model running on specialized LPU hardware for instant replies.",
    tags: ["Open Source", "Groq LPU", "High Speed"]
  },
  {
    id: "qwen-2-5-72b",
    name: "Qwen 2.5 72B",
    name_ar: "كوين 2.5 (72B)",
    provider: "Alibaba Cloud",
    provider_ar: "علي بابا كلاود",
    badge: "Arabic Specialist",
    badge_ar: "خبير اللغة العربية",
    icon: "🌐",
    category: "general",
    speed: "26ms • 110 t/s",
    context_window: "128K Tokens",
    description_ar: "أقوى النماذج فهماً وإتقاناً للغة العربية الفصحى والمصطلحات الأكاديمية والهندسية.",
    description_en: "Leading model for Arabic natural language processing and bilingual academic discourse.",
    tags: ["Arabic First", "Bilingual", "Alibaba"]
  },
  {
    id: "mistral-large-2",
    name: "Mistral Large 2",
    name_ar: "ميسترال لارج 2",
    provider: "Mistral Sovereign",
    provider_ar: "ميسترال كلاود الأوروبية",
    badge: "Sovereign AI",
    badge_ar: "السيادة والخصوصية",
    icon: "🌪️",
    category: "general",
    speed: "29ms • 100 t/s",
    context_window: "128K Tokens",
    description_ar: "نموذج أوروبي رائد في حماية الخصوصية والالتزام باللوائح والتعليمات بدقة.",
    description_en: "European sovereign enterprise AI with strict adherence to academic regulations.",
    tags: ["Privacy", "European Cloud", "Precision"]
  },
  {
    id: "dialogflow-official",
    name: "Dialogflow ES (Official)",
    name_ar: "ديالوج فلو الرسمي",
    provider: "Google Cloud Dialogflow",
    provider_ar: "جوجل ديالوج فلو السحابي",
    badge: "Official Webhook",
    badge_ar: "الويب هوك الرسمي",
    icon: "🏛️",
    category: "webhook",
    speed: "10ms",
    context_window: "Intent NLU",
    description_ar: "المحرك السحابي الرسمي المتصل بـ Google Dialogflow ES عبر Webhook بقاعدة البيانات مباشرة.",
    description_en: "Official cloud NLU agent integrated with Dialogflow ES console and live database.",
    tags: ["Official AIaaS", "ES Fulfillment", "Direct DB"]
  }
];

// ─── DOM Elements ─────────────────────────────────────────────────────────────
const studentSelect      = document.getElementById("studentSelect");
const heroGreeting       = document.getElementById("heroGreeting");
const cardGpa            = document.getElementById("cardGpa");
const cardStanding       = document.getElementById("cardStanding");
const cardTuition        = document.getElementById("cardTuition");
const cardTuitionStatus  = document.getElementById("cardTuitionStatus");
const cardDept           = document.getElementById("cardDept");
const cardYear           = document.getElementById("cardYear");
const chatForm           = document.getElementById("chatForm");
const chatInput          = document.getElementById("chatInput");
const chatMessages       = document.getElementById("chatMessages");
const clearChatBtn       = document.getElementById("clearChatBtn");
const langToggleBtn      = document.getElementById("langToggleBtn");
const langLabel          = document.getElementById("langLabel");
const navModelSelect     = document.getElementById("navModelSelect");
const modelsGrid         = document.getElementById("modelsGrid");
const modelsFilterTabs   = document.getElementById("modelsFilterTabs");
const chatModelName      = document.getElementById("chatModelName");
const chatModelCloud     = document.getElementById("chatModelCloud");
const chatModelBadge     = document.getElementById("chatModelBadge");
const chatModelIcon      = document.getElementById("chatModelIcon");
const chatAgentAvatar    = document.getElementById("chatAgentAvatar");
const studentSearchInput = document.getElementById("studentSearchInput");
const studentSearchBtn   = document.getElementById("studentSearchBtn");
const searchResultCard   = document.getElementById("searchResultCard");
const searchError        = document.getElementById("searchError");
const searchErrorMsg     = document.getElementById("searchErrorMsg");

// ─── Synchronize Student Data & Greeting (Guaranteed 100% Match) ─────────────
function loadStudentData(studentId) {
  const normId = (studentId || currentStudentId || "STU1001").toUpperCase();
  currentStudentId = normId;
  const isAr = currentLang === "ar";
  const t = i18n[currentLang] || i18n.ar;

  // 1. Instantly apply from local registry (Guarantees zero lag, offline safety & exact bilingual match)
  const s = STUDENTS_DATA[normId] || STUDENTS_DATA["225033"];
  const studentName = isAr ? s.name_ar : s.name_en;

  if (heroGreeting) {
    heroGreeting.textContent = `${t.heroGreetingPrefix}${studentName}!`;
  }
  if (cardGpa) {
    cardGpa.textContent = `${parseFloat(s.gpa).toFixed(2)} / 4.00`;
  }
  if (cardStanding) {
    cardStanding.textContent = isAr ? s.status_ar : s.status_en;
  }
  if (cardTuition) {
    const formattedTuition = parseFloat(s.tuition_due).toLocaleString();
    cardTuition.textContent = `${formattedTuition} ${t.currency}`;
  }
  if (cardTuitionStatus) {
    cardTuitionStatus.textContent = isAr ? s.tuition_status_ar : s.tuition_status_en;
    cardTuitionStatus.className = s.tuition_due === 0
      ? "stat-sub text-success"
      : "stat-sub text-warning";
  }
  if (cardDept) {
    cardDept.textContent = isAr ? s.dept_ar : s.dept_en;
  }
  if (cardYear) {
    cardYear.textContent = isAr ? s.year_ar : s.year_en;
  }

  // Ensure select dropdown has exact matching selected value
  if (studentSelect && studentSelect.value !== normId) {
    studentSelect.value = normId;
  }

  // 2. Query live backend database if available for real-time updates
  fetch(`${API_BASE}/api/students/${normId}`)
    .then(res => {
      if (!res.ok) return null;
      return res.json();
    })
    .then(data => {
      if (!data) return;
      if (heroGreeting) {
        // Keep localized name matching current language
        const displayName = isAr ? (data.full_name || s.name_ar) : s.name_en;
        heroGreeting.textContent = `${t.heroGreetingPrefix}${displayName}!`;
      }
      if (cardGpa && data.gpa !== undefined) {
        cardGpa.textContent = `${parseFloat(data.gpa).toFixed(2)} / 4.00`;
      }
      if (cardTuition && data.tuition_due !== undefined) {
        cardTuition.textContent = `${parseFloat(data.tuition_due).toLocaleString()} ${t.currency}`;
      }
      if (cardTuitionStatus && data.tuition_status) {
        cardTuitionStatus.textContent = isAr ? data.tuition_status : s.tuition_status_en;
        cardTuitionStatus.className = data.tuition_due === 0 ? "stat-sub text-success" : "stat-sub text-warning";
      }
    })
    .catch(() => {
      // Local registry already applied flawlessly
    });
}

// ─── Apply Language ───────────────────────────────────────────────────────────
function applyLanguage(lang) {
  currentLang = lang;
  const t = i18n[lang] || i18n.ar;
  const isAr = lang === "ar";

  // Direction and font
  document.documentElement.lang = lang;
  document.documentElement.dir  = isAr ? "rtl" : "ltr";
  document.body.style.fontFamily = isAr
    ? "'Tajawal', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    : "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

  // Update data-i18n elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // Update placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  // Update search placeholder explicitly
  if (studentSearchInput) {
    studentSearchInput.placeholder = t.searchPlaceholder;
  }
  const searchBtnText = document.querySelector("#studentSearchBtn span[data-i18n='searchBtn']");
  if (searchBtnText) {
    searchBtnText.textContent = t.searchBtn;
  }

  // Language button label
  if (langLabel) {
    langLabel.textContent = t.langLabel;
  }

  // Update student select dropdown labels to strictly match current language
  if (studentSelect) {
    Array.from(studentSelect.options).forEach(opt => {
      const s = STUDENTS_DATA[opt.value];
      if (s) {
        opt.textContent = isAr
          ? `${s.name_ar} (${s.student_id})`
          : `${s.name_en} (${s.student_id})`;
      }
    });
    studentSelect.value = currentStudentId;
  }

  // Reload student data (Welcome back banner + stats cards)
  loadStudentData(currentStudentId);
  renderModelsNavDropdown();
  renderModelsCards();
  updateChatModelBanner();

  localStorage.setItem("uniLang", lang);
}

function toggleLanguage() {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
}

// ─── Initialize ───────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", async () => {
  // Always enforce Arabic as default across entire website
  const savedLang = "ar";
  localStorage.setItem("uniLang", "ar");
  
  await fetchModelsCatalog();
  applyLanguage(savedLang);

  // Language button
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", toggleLanguage);
  }

  // Student change in dropdown
  if (studentSelect) {
    studentSelect.addEventListener("change", (e) => {
      const newStudentId = e.target.value;
      loadStudentData(newStudentId);
      const isAr = currentLang === "ar";
      const s = STUDENTS_DATA[newStudentId] || STUDENTS_DATA["225033"];
      const studentName = isAr ? s.name_ar : s.name_en;
      const t = i18n[currentLang] || i18n.ar;
      appendBotMessage(`${t.switchedTo} **${studentName} (${newStudentId})**.\n${t.howAssist}`);
    });
  }

  // Nav Model Select change
  if (navModelSelect) {
    navModelSelect.addEventListener("change", (e) => {
      selectAiModel(e.target.value, true);
    });
  }

  // Filter Tabs
  if (modelsFilterTabs) {
    modelsFilterTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      document.querySelectorAll(".filter-tab").forEach(tab => tab.classList.remove("active"));
      btn.classList.add("active");
      activeModelFilter = btn.dataset.filter || "all";
      renderModelsCards();
    });
  }

  // View toggle: List view vs Grid view
  const btnViewList = document.getElementById("btnViewList");
  const btnViewGrid = document.getElementById("btnViewGrid");
  if (btnViewList && btnViewGrid) {
    btnViewList.addEventListener("click", () => {
      currentModelsView = "list";
      btnViewList.classList.add("active");
      btnViewGrid.classList.remove("active");
      renderModelsCards();
    });
    btnViewGrid.addEventListener("click", () => {
      currentModelsView = "grid";
      btnViewGrid.classList.add("active");
      btnViewList.classList.remove("active");
      renderModelsCards();
    });
  }

  // Models Search Filter Input
  const modelsSearchInput = document.getElementById("modelsSearchInput");
  if (modelsSearchInput) {
    modelsSearchInput.addEventListener("input", (e) => {
      modelsSearchQuery = e.target.value.trim();
      renderModelsCards();
    });
  }

  // Chat Model Banner Click -> Scroll to Models List
  if (chatModelBanner) {
    chatModelBanner.addEventListener("click", () => {
      const hub = document.getElementById("modelsHubSection");
      if (hub) {
        hub.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // Chat submit
  if (chatForm) {
    chatForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const query = chatInput.value.trim();
      if (!query) return;
      chatInput.value = "";
      await sendChatMessage(query);
    });
  }

  // Clear chat
  if (clearChatBtn) {
    clearChatBtn.addEventListener("click", () => {
      const t = i18n[currentLang] || i18n.ar;
      chatMessages.innerHTML = `
        <div class="message bot-message">
          <div class="bubble"><p>${t.resetMsg}</p></div>
          <div class="message-meta">UniBot • <span>${t.justNow}</span></div>
        </div>
      `;
    });
  }
});

// ─── Fetch Models from Backend ────────────────────────────────────────────────
async function fetchModelsCatalog() {
  try {
    const res = await fetch(`${API_BASE}/api/models`);
    if (res.ok) {
      modelsCatalog = await res.json();
    } else {
      modelsCatalog = FALLBACK_MODELS;
    }
  } catch (err) {
    modelsCatalog = FALLBACK_MODELS;
  }
}

// ─── Render Models in Navbar Dropdown (Grouped by Category) ───────────────────
function renderModelsNavDropdown() {
  if (!navModelSelect) return;
  const isAr = currentLang === "ar";
  navModelSelect.innerHTML = "";

  const groups = [
    { key: "reasoning", labelAr: "🧠 نماذج الاستدلال والتفكير العميق", labelEn: "Reasoning & STEM Models" },
    { key: "fast",      labelAr: "⚡ نماذج فائقة السرعة والاستجابة", labelEn: "Ultra Fast Models" },
    { key: "code",      labelAr: "💻 نماذج البرمجة والأكواد الهندسية", labelEn: "Coding & Software Eng" },
    { key: "general",   labelAr: "🌐 نماذج شاملة وثنائية اللغة", labelEn: "General & Multilingual" },
    { key: "webhook",   labelAr: "🏛️ Dialogflow Webhook الرسمي", labelEn: "Official University Webhook" }
  ];

  groups.forEach(g => {
    const inGroup = modelsCatalog.filter(m => m.category === g.key);
    if (inGroup.length === 0) return;

    const optgroup = document.createElement("optgroup");
    optgroup.label = isAr ? g.labelAr : g.labelEn;

    inGroup.forEach(m => {
      const opt = document.createElement("option");
      opt.value = m.id;
      const name = isAr && m.name_ar ? m.name_ar : m.name;
      const badge = isAr && m.badge_ar ? m.badge_ar : m.badge;
      opt.textContent = `${m.icon} ${name} (${badge})`;
      if (m.id === currentModelId) opt.selected = true;
      optgroup.appendChild(opt);
    });

    navModelSelect.appendChild(optgroup);
  });
}

// ─── Render Models (List View as Default / Grid View) ─────────────────────────
function renderModelsCards() {
  if (!modelsGrid) return;
  const isAr = currentLang === "ar";
  const t = i18n[currentLang] || i18n.ar;
  modelsGrid.innerHTML = "";

  // Apply list-view class to container if list view active
  if (currentModelsView === "list") {
    modelsGrid.classList.add("list-view");
  } else {
    modelsGrid.classList.remove("list-view");
  }

  // Filter by category and search keyword
  const filtered = modelsCatalog.filter(m => {
    const matchesCategory = activeModelFilter === "all" || m.category === activeModelFilter;
    if (!matchesCategory) return false;
    if (!modelsSearchQuery) return true;
    const q = modelsSearchQuery.toLowerCase();
    const nameAr = (m.name_ar || "").toLowerCase();
    const nameEn = (m.name || "").toLowerCase();
    const provAr = (m.provider_ar || "").toLowerCase();
    const provEn = (m.provider || "").toLowerCase();
    const descAr = (m.description_ar || "").toLowerCase();
    const descEn = (m.description_en || "").toLowerCase();
    const tagsStr = (m.tags || []).join(" ").toLowerCase();
    return nameAr.includes(q) || nameEn.includes(q) || provAr.includes(q) || provEn.includes(q) || descAr.includes(q) || descEn.includes(q) || tagsStr.includes(q);
  });

  if (filtered.length === 0) {
    modelsGrid.innerHTML = `
      <div style="text-align: center; padding: 2.5rem; color: #64748b; font-size: 0.95rem;">
        🔍 ${isAr ? "لم يتم العثور على محرك يطابق بحثك." : "No AI models match your search query."}
      </div>
    `;
    return;
  }

  filtered.forEach((m, idx) => {
    const isActive = m.id === currentModelId;
    const name = isAr && m.name_ar ? m.name_ar : m.name;
    const provider = isAr && m.provider_ar ? m.provider_ar : m.provider;
    const badge = isAr && m.badge_ar ? m.badge_ar : m.badge;
    const desc = isAr && m.description_ar ? m.description_ar : m.description_en;

    const tagsMapAr = {
      "Official": "رسمي", "NLU": "استيعاب لغوي", "Direct DB": "ربط مباشر بقاعدة البيانات", "Webhook": "ويب هوك معتمد",
      "Fast": "فائق السرعة", "Multimodal": "متعدد الوسائط", "Google": "جوجل كلاود", "1M Context": "سياق مليون رمز",
      "2M Context": "سياق 2 مليون رمز", "DeepMind": "ديب مايند", "Hybrid Thinking": "تفكير هجين", "Ultra Low Latency": "استجابة فورية",
      "1M Tokens": "مليون رمز", "Azure OpenAI": "أزور أوبن إيه آي", "Lightweight": "خفيف واقتصادي", "High Speed": "سرعة فائقة",
      "Cost Efficient": "عالي الكفاءة", "Ultra Fast": "فائق السرعة", "Sub-second": "لحظي أقل من ثانية", "Anthropic": "أنثروبيك",
      "AWS Bedrock": "أمازون بدروك", "Groq LPU": "معالجات Groq LPU", "320 t/s": "320 رمز/ثانية", "Meta": "ميتا",
      "UAE Falcon": "فالكون الإماراتي", "Fast Inference": "استدلال فائق", "Middle East": "الشرق الأوسط", "Compact": "مدمج",
      "Reasoning": "استدلال منطقي", "STEM": "علوم وهندسة", "Deep Research": "بحث علمي متقدم", "Deep Reasoning": "تفكير عميق",
      "Math Olympiad": "رياضيات متقدمة", "Chain-of-Thought": "تفكير متسلسل", "Complex STEM": "هندسة معقدة", "Math": "رياضيات",
      "Logic": "منطق وتحليل", "Hybrid Reasoning": "استدلال هجين", "State-of-the-Art": "أحدث تقنية رائدة", "Open Reasoning": "استدلال مفتوح",
      "Math/Logic": "رياضيات ومنطق", "Open Source": "مفتوح المصدر", "Self-Trained": "تدريب ذاتي متقدم", "Qwen Math": "كيوين للرياضيات",
      "Alibaba Cloud": "علي بابا كلاود", "Mistral Large": "ميسترال لارج", "France/EU": "سحابة أوروبية", "Frontier": "نموذج رائد عالمياً",
      "Bilingual": "ثنائي اللغة فصيح", "Arabic NLU": "ذكاء عربي فائق", "Top Multilingual": "متعدد اللغات", "Flagship": "النموذج الرائد",
      "Azure": "مايكروسوفت أزور", "Smart": "ذكي وشامل", "Writing": "صياغة أكاديمية", "Coding": "برمجة وأكواد",
      "High Nuance": "دقة استثنائية", "Command R": "كوماند R للبحث", "Cohere": "كوهير كلاود", "Enterprise Search": "بحث مؤسسي ذكي",
      "Privacy": "خصوصية عالية للبيانات", "Europe": "أوروبي آمن", "128K": "128 ألف رمز", "Code": "أكواد برمجية",
      "Full Stack": "تطوير شامل", "200K Context": "سياق 200 ألف رمز", "Code Automation": "أتمتة برمجية", "Speed": "سرعة معالجة عالية",
      "Qwen Coder": "كيوين للمبرمجين", "Refactoring": "إعادة هيكلة الكود", "Software Eng": "هندسة برمجيات"
    };

    const tagsHtml = (m.tags || [])
      .map(tag => {
        const localized = isAr ? (tagsMapAr[tag] || tag) : tag;
        return `<span class="model-spec-pill">${localized}</span>`;
      })
      .join("");

    const speedDisplay = isAr && m.speed
      ? m.speed.replace(/ms/g, " ملي ثانية").replace(/t\/s/g, " رمز/ثانية")
      : m.speed;

    const ctxDisplay = isAr && m.context_window
      ? m.context_window.replace(/Tokens/g, "رمز").replace(/Intent NLU/g, "استيعاب النية NLU").replace(/1M/g, "1 مليون").replace(/2M/g, "2 مليون").replace(/128K/g, "128 ألف").replace(/200K/g, "200 ألف").replace(/32K/g, "32 ألف")
      : m.context_window;

    if (currentModelsView === "list") {
      // ─── 📋 List View Mode (قائمة منسقة ومنظمة) ───
      const row = document.createElement("div");
      row.className = `model-list-row ${isActive ? "active" : ""}`;
      row.id = `model-card-${m.id}`;
      row.onclick = () => selectAiModel(m.id);

      row.innerHTML = `
        <div class="model-row-left">
          <div class="model-row-icon-box">
            <span class="model-row-icon">${m.icon}</span>
            <span class="model-row-index">#${idx + 1}</span>
          </div>
          <div class="model-row-info">
            <div class="model-row-title-line">
              <span class="model-row-name">${name}</span>
              <span class="model-row-badge">${badge}</span>
              ${isActive ? `<span class="model-active-tag">✅ ${isAr ? "المحرك النشط حالياً" : "Currently Active"}</span>` : ""}
            </div>
            <div class="model-row-meta-line">
              <span class="model-row-cloud">☁️ ${provider}</span>
              ${speedDisplay ? `<span class="model-row-stat">⚡ ${speedDisplay}</span>` : ""}
              ${ctxDisplay ? `<span class="model-row-stat">🧠 ${ctxDisplay}</span>` : ""}
            </div>
            <p class="model-row-desc">${desc}</p>
            <div class="model-row-tags">${tagsHtml}</div>
          </div>
        </div>
        <div class="model-row-action">
          <button class="model-select-btn ${isActive ? 'active-btn' : ''}" onclick="event.stopPropagation(); selectAiModel('${m.id}')">
            <span>${isActive ? (isAr ? "✓ مفعّل الآن" : "✓ Active") : `${m.icon} ${isAr ? "تفعيل المحرك" : "Activate"}`}</span>
          </button>
        </div>
      `;
      modelsGrid.appendChild(row);

    } else {
      // ─── 🔲 Grid View Mode (كروت شبكية) ───
      const card = document.createElement("div");
      card.className = `model-card ${isActive ? "active" : ""}`;
      card.id = `model-card-${m.id}`;

      card.innerHTML = `
        <div>
          <div class="model-card-top">
            <div class="model-card-icon">${m.icon}</div>
            <div class="model-card-info">
              <div class="model-card-title-row">
                <span class="model-card-title" title="${name}">${name}</span>
                ${isActive ? `<span class="model-active-badge">${isAr ? "النشط حالياً" : "Active"}</span>` : ""}
              </div>
              <div class="model-card-provider">☁️ ${provider}</div>
            </div>
            <span class="model-badge-chip">${badge}</span>
          </div>
          <p class="model-card-desc">${desc}</p>
          <div class="model-card-specs">
            ${speedDisplay ? `<span class="model-spec-pill">⚡ ${speedDisplay}</span>` : ""}
            ${ctxDisplay ? `<span class="model-spec-pill">🧠 ${ctxDisplay}</span>` : ""}
            ${tagsHtml}
          </div>
        </div>
        <div class="model-card-action">
          <button class="model-select-btn" onclick="selectAiModel('${m.id}')">
            <span>${isActive ? t.selectedModelBtn : `${m.icon} ${t.selectModelBtn}`}</span>
          </button>
        </div>
      `;
      modelsGrid.appendChild(card);
    }
  });
}

// ─── Select AI Model ──────────────────────────────────────────────────────────
window.selectAiModel = function(modelId, fromDropdown = false) {
  currentModelId = modelId;
  if (!fromDropdown && navModelSelect) {
    navModelSelect.value = modelId;
  }
  renderModelsCards();
  updateChatModelBanner();

  const selectedModel = modelsCatalog.find(m => m.id === modelId);
  if (selectedModel) {
    const isAr = currentLang === "ar";
    const name = isAr && selectedModel.name_ar ? selectedModel.name_ar : selectedModel.name;
    const provider = isAr && selectedModel.provider_ar ? selectedModel.provider_ar : selectedModel.provider;
    const switchMsg = isAr
      ? `⚡ تم تفعيل محرك الذكاء الاصطناعي **${selectedModel.icon} ${name}** عبر سحابة **${provider}** بنجاح!`
      : `⚡ Switched active AI model to **${selectedModel.icon} ${name}** via **${provider}**!`;
    appendBotMessage(switchMsg);
  }
};

// ─── Update Chat Banner ───────────────────────────────────────────────────────
function updateChatModelBanner() {
  const selectedModel = modelsCatalog.find(m => m.id === currentModelId) || modelsCatalog[0];
  if (!selectedModel) return;

  const isAr = currentLang === "ar";
  const name = isAr && selectedModel.name_ar ? selectedModel.name_ar : selectedModel.name;
  const provider = isAr && selectedModel.provider_ar ? selectedModel.provider_ar : selectedModel.provider;
  const badge = isAr && selectedModel.badge_ar ? selectedModel.badge_ar : selectedModel.badge;

  if (chatModelName)   chatModelName.textContent   = name;
  if (chatModelCloud)  chatModelCloud.textContent  = provider;
  if (chatModelBadge)  chatModelBadge.textContent  = badge;
  if (chatModelIcon)   chatModelIcon.textContent   = selectedModel.icon;
  if (chatAgentAvatar) chatAgentAvatar.textContent = selectedModel.icon;
}

// ─── Quick Prompt with i18n key ───────────────────────────────────────────────
window.sendQuickPromptI18n = function(key) {
  const t = i18n[currentLang] || i18n.ar;
  const prompts = {
    gpa:        t.promptGpa,
    sunday:     t.promptSunday,
    monday:     t.promptSunday,
    tuition:    t.promptTuition,
    curriculum: t.promptCurriculum,
    prereqs:    t.promptPrereqs,
    library:    t.promptLibrary,
    schedule:   t.promptSchedule,
    admissions: t.promptAdmissions,
  };
  const prompt = prompts[key] || key;
  chatInput.value = prompt;
  chatForm.dispatchEvent(new Event("submit"));
};

// ─── Send Chat Message ────────────────────────────────────────────────────────
async function sendChatMessage(text) {
  appendUserMessage(text);
  const typingId = appendTypingIndicator();

  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: text,
        student_id: currentStudentId,
        model_id: currentModelId
      })
    });

    removeTypingIndicator(typingId);

    if (!res.ok) {
      appendBotMessage(i18n[currentLang].errorBackend);
      return;
    }

    const data = await res.json();
    appendBotMessage(data.reply, data.model || data, data.thinking);
  } catch (error) {
    removeTypingIndicator(typingId);
    appendBotMessage(`⚠️ ${error.message}`);
  }
}

// ─── Message Helpers ──────────────────────────────────────────────────────────
function appendUserMessage(text) {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const isAr = currentLang === "ar";
  const youLabel = isAr ? "أنت (طالب الهندسة)" : "You";
  const msgEl = document.createElement("div");
  msgEl.className = "message user-message";
  msgEl.innerHTML = `
    <div class="bubble">${escapeHtml(text)}</div>
    <div class="message-meta">${time} • ${youLabel}</div>
  `;
  chatMessages.appendChild(msgEl);
  scrollToBottom();
}

function appendBotMessage(text, modelMeta = null, thinkingContent = null) {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const isAr = currentLang === "ar";
  const t = i18n[currentLang] || i18n.ar;

  let modelName = t.botName;
  let modelIcon = "🤖";

  if (modelMeta) {
    modelName = isAr ? (modelMeta.name_ar || modelMeta.name || modelMeta.model_name_ar || modelMeta.model_name) : (modelMeta.name || modelMeta.model_name);
    modelIcon = modelMeta.icon || "🤖";
  } else {
    const curModel = modelsCatalog.find(m => m.id === currentModelId);
    if (curModel) {
      modelName = isAr ? curModel.name_ar : curModel.name;
      modelIcon = curModel.icon;
    }
  }

  let thinkingHtml = "";
  if (thinkingContent) {
    thinkingHtml = `
      <details class="thinking-box" open>
        <summary>${t.thinkingTitle}</summary>
        <div class="thinking-content">${escapeHtml(thinkingContent)}</div>
      </details>
    `;
  }

  const msgEl = document.createElement("div");
  msgEl.className = "message bot-message";
  msgEl.innerHTML = `
    <div class="bubble">
      ${thinkingHtml}
      ${formatBotReply(text)}
    </div>
    <div class="message-meta">${modelIcon} ${modelName} • ${time}</div>
  `;
  chatMessages.appendChild(msgEl);
  scrollToBottom();
}

function appendTypingIndicator() {
  const id = "typing-" + Date.now();
  const t = i18n[currentLang] || i18n.ar;
  const curModel = modelsCatalog.find(m => m.id === currentModelId);
  const isAr = currentLang === "ar";
  const mName = curModel ? (isAr ? curModel.name_ar : curModel.name) : "";
  const mIcon = curModel ? curModel.icon : "🤖";

  const el = document.createElement("div");
  el.id = id;
  el.className = "message bot-message";
  el.innerHTML = `
    <div class="bubble" style="color:#64748b;font-style:italic;">
      ${mIcon} ${mName} ${t.thinking}
    </div>
  `;
  chatMessages.appendChild(el);
  scrollToBottom();
  return id;
}

function removeTypingIndicator(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str).replace(/[&<>'"]/g,
    tag => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[tag] || tag)
  );
}

function formatBotReply(str) {
  if (!str) return "";
  return escapeHtml(str)
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br>")
    .replace(/• /g, "<strong>•</strong> ");
}

// ─── Student Search by ID ─────────────────────────────────────────────────────
function gpaColor(gpa) {
  if (gpa >= 3.7) return "#16a34a";
  if (gpa >= 3.0) return "#d97706";
  return "#dc2626";
}

function gpaAvatar(gpa) {
  if (gpa >= 3.7) return "🌟";
  if (gpa >= 3.0) return "👤";
  return "📚";
}

async function searchStudent() {
  if (!studentSearchInput) return;
  const raw = studentSearchInput.value.trim();
  if (!raw) return;

  let sid = raw.trim();
  if (sid.toUpperCase().startsWith("STU")) sid = sid.substring(3);

  if (searchResultCard) searchResultCard.style.display = "none";
  if (searchError) searchError.style.display = "none";

  const isAr = currentLang === "ar";
  const t = i18n[currentLang] || i18n.ar;

  const populateCard = (studentObj) => {
    const sName = isAr ? studentObj.name_ar : studentObj.name_en;
    const sDept = isAr ? studentObj.dept_ar : studentObj.dept_en;
    const sYear = isAr ? studentObj.year_ar : studentObj.year_en;
    const sStatus = isAr ? studentObj.status_ar : studentObj.status_en;
    const sDeadline = isAr ? (studentObj.tuition_deadline_ar || studentObj.tuition_deadline) : (studentObj.tuition_deadline_en || studentObj.tuition_deadline);

    document.getElementById("srAvatar").textContent   = gpaAvatar(studentObj.gpa);
    document.getElementById("srName").textContent     = sName;
    document.getElementById("srId").textContent       = studentObj.student_id;
    document.getElementById("srEmail").textContent    = studentObj.email || "—";
    document.getElementById("srDept").textContent     = sDept;
    document.getElementById("srYear").textContent     = sYear;
    document.getElementById("srGpa").textContent      = `${parseFloat(studentObj.gpa).toFixed(2)} / 4.00`;
    document.getElementById("srGpa").style.color      = gpaColor(studentObj.gpa);
    
    const formattedTuition = parseFloat(studentObj.tuition_due).toLocaleString();
    document.getElementById("srTuition").textContent  = `${formattedTuition} ${t.currency}`;
    document.getElementById("srDeadline").textContent = sDeadline || "—";

    const badge = document.getElementById("srStatusBadge");
    if (badge) {
      badge.textContent = sStatus;
      badge.className = "sr-status-badge " + (studentObj.gpa >= 3.7 ? "badge-gold" : studentObj.gpa >= 3.0 ? "badge-blue" : "badge-gray");
    }

    const chatWithStudentBtn = document.getElementById("srChatBtn");
    if (chatWithStudentBtn) {
      chatWithStudentBtn.onclick = () => {
        currentStudentId = studentObj.student_id;
        if (studentSelect) {
          studentSelect.value = studentObj.student_id;
        }
        loadStudentData(studentObj.student_id);
        sendQuickPromptI18n("gpa");
      };
    }

    if (searchResultCard) {
      searchResultCard.style.display = "block";
      searchResultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  try {
    const res = await fetch(`${API_BASE}/api/students/${sid}`);
    if (res.ok) {
      const d = await res.json();
      const local = STUDENTS_DATA[sid] || {};
      const merged = {
        ...local,
        student_id: d.student_id,
        name_ar: d.full_name || local.name_ar,
        name_en: local.name_en || d.full_name,
        dept_ar: d.department || local.dept_ar,
        dept_en: local.dept_en || d.department,
        year_ar: d.academic_year || local.year_ar,
        year_en: local.year_en || d.academic_year,
        status_ar: d.academic_status || local.status_ar,
        status_en: local.status_en || d.academic_status,
        gpa: d.gpa,
        tuition_due: d.tuition_due,
        tuition_deadline: d.tuition_deadline,
        email: d.email
      };
      populateCard(merged);
      return;
    }
  } catch (e) {
    // offline check
  }

  // Fallback to local data
  if (STUDENTS_DATA[sid]) {
    populateCard(STUDENTS_DATA[sid]);
  } else {
    if (searchErrorMsg) searchErrorMsg.textContent = t.searchNotFound;
    if (searchError) searchError.style.display = "flex";
  }
}

if (studentSearchBtn) {
  studentSearchBtn.addEventListener("click", searchStudent);
}
if (studentSearchInput) {
  studentSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchStudent();
  });
}
