export const FIELD_MAPPINGS = {
    // --- 1. Basic Personal Details ---
    fullName: { labelKeywords: ['full name', 'candidate name', 'applicant name', 'name of applicant'], placeholderKeywords: ['full name'], regex: /name|full.*name/i },
    firstName: { labelKeywords: ['first name', 'given name'], regex: /first.*name|fname/i },
    middleName: { labelKeywords: ['middle name'], regex: /middle.*name|mname/i },
    lastName: { labelKeywords: ['last name', 'surname', 'family name'], regex: /last.*name|lname|surname/i },
    fatherName: { labelKeywords: ['father', 'guardian'], regex: /father|guardian/i },
    motherName: { labelKeywords: ['mother'], regex: /mother/i },
    dob: { labelKeywords: ['date of birth', 'dob', 'birth date'], regex: /dob|birth|date/i, type: 'date' },
    age: { labelKeywords: ['age'], regex: /age/i },
    gender: { labelKeywords: ['gender', 'sex'], regex: /gender|sex/i },
    maritalStatus: { labelKeywords: ['marital status', 'marriage'], regex: /marital|marriage/i },
    nationality: { labelKeywords: ['nationality', 'citizen'], regex: /nation|citizen/i },
    birthPlace: { labelKeywords: ['place of birth', 'birth place'], regex: /birth.*place/i },
    domicile: { labelKeywords: ['domicile'], regex: /domicile/i },
    religion: { labelKeywords: ['religion'], regex: /religion/i },
    caste: { labelKeywords: ['caste'], regex: /caste/i },
    category: { labelKeywords: ['category', 'community'], regex: /category|community/i }, // General/OBC/etc
    subCaste: { labelKeywords: ['sub caste'], regex: /sub.*caste/i },
    minority: { labelKeywords: ['minority'], regex: /minority/i },
    handicapped: { labelKeywords: ['handicapped', 'disability', 'pwd'], regex: /handicap|disab|pwd/i },
    disabilityType: { labelKeywords: ['disability type'], regex: /disab.*type/i },
    disabilityPercent: { labelKeywords: ['disability percent'], regex: /disab.*percent/i },
    exServiceman: { labelKeywords: ['ex-serviceman'], regex: /serviceman/i },

    // --- 2. Contact Details ---
    email: { labelKeywords: ['email', 'mail'], regex: /email|mail/i, type: 'email' },
    altEmail: { labelKeywords: ['alternate email'], regex: /alt.*email/i },
    mobile: { labelKeywords: ['mobile', 'phone', 'cell'], regex: /mobile|phone|cell/i, type: 'tel' },
    altMobile: { labelKeywords: ['alternate mobile'], regex: /alt.*mobile|alt.*phone/i },
    landline: { labelKeywords: ['landline', 'telephone'], regex: /landline|phone/i },
    whatsapp: { labelKeywords: ['whatsapp'], regex: /whatsapp/i },

    // --- 3. Address Details ---
    address: { labelKeywords: ['address', 'street', 'location'], regex: /addr|street/i },
    houseNo: { labelKeywords: ['house no', 'flat no', 'door no'], regex: /house|flat|door/i },
    city: { labelKeywords: ['city', 'town', 'district'], regex: /city|town|dist/i },
    state: { labelKeywords: ['state', 'province'], regex: /state|prov/i },
    country: { labelKeywords: ['country'], regex: /country/i },
    pincode: { labelKeywords: ['pincode', 'zip', 'postal code'], regex: /pin|zip|postal/i },
    policeStation: { labelKeywords: ['police station'], regex: /police/i },
    postOffice: { labelKeywords: ['post office'], regex: /post.*off/i },

    // --- 4. Identification ---
    aadhaar: { labelKeywords: ['aadhaar', 'uid'], regex: /aadhaar|uid/i },
    aadhaarEnroll: { labelKeywords: ['enrollment'], regex: /enroll/i },
    pan: { labelKeywords: ['pan'], regex: /pan/i },
    passport: { labelKeywords: ['passport'], regex: /passport/i },
    voterId: { labelKeywords: ['voter'], regex: /voter|epic/i },
    drivingLicense: { labelKeywords: ['driving license', 'dl'], regex: /driving|license|dl/i },
    rationCard: { labelKeywords: ['ration'], regex: /ration/i },

    // --- 5. Education ---
    board10: { labelKeywords: ['10th board', 'ssc board', 'matriculation'], regex: /10.*board|ssc.*board/i },
    school10: { labelKeywords: ['10th school', 'ssc school'], regex: /10.*school/i },
    year10: { labelKeywords: ['10th year', 'ssc year'], regex: /10.*year|ssc.*year/i },
    marks10: { labelKeywords: ['10th marks', 'ssc marks'], regex: /10.*marks|ssc.*marks/i },
    percent10: { labelKeywords: ['10th percent', 'ssc percent'], regex: /10.*percent|ssc.*percent/i },

    board12: { labelKeywords: ['12th board', 'hsc board'], regex: /12.*board|hsc.*board/i },
    stream12: { labelKeywords: ['stream'], regex: /stream/i },
    year12: { labelKeywords: ['12th year', 'hsc year'], regex: /12.*year|hsc.*year/i },
    marks12: { labelKeywords: ['12th marks', 'hsc marks'], regex: /12.*marks|hsc.*marks/i },

    degreeName: { labelKeywords: ['degree', 'graduation'], regex: /degree|graduation/i },
    university: { labelKeywords: ['university', 'college'], regex: /university|college/i },

    // --- 6. Exam / Application ---
    examCity1: { labelKeywords: ['exam city 1', 'choice 1'], regex: /city.*1|choice.*1/i },
    examCity2: { labelKeywords: ['exam city 2', 'choice 2'], regex: /city.*2|choice.*2/i },

    // --- 7. Work ---
    organization: { labelKeywords: ['organization', 'company'], regex: /organization|company/i },
    designation: { labelKeywords: ['designation', 'role'], regex: /designation|role/i },
    salary: { labelKeywords: ['salary', 'ctc'], regex: /salary|ctc/i },
    totalExp: { labelKeywords: ['total experience'], regex: /total.*exp/i },

    // --- 10. Bank ---
    bankName: { labelKeywords: ['bank name'], regex: /bank.*name/i },
    accountNo: { labelKeywords: ['account no'], regex: /account.*no/i },
    ifsc: { labelKeywords: ['ifsc'], regex: /ifsc/i },
    accountHolder: { labelKeywords: ['holder name'], regex: /holder/i },

    // --- 12. Others ---
    bloodGroup: { labelKeywords: ['blood'], regex: /blood/i },
    identificationMark: { labelKeywords: ['identification mark'], regex: /mark/i }
};

export const STORAGE_KEY = 'encrypted_user_data';
