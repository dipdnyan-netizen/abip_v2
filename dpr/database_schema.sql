-- ABIP V2 - PostgreSQL / Supabase Enterprise Database Schema
-- भाषा: मराठी टिप्पण्या आणि डेटा रचना (Marathi Comments & Data Structure)

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =========================================================================
-- १. भौगोलिक आणि प्रशासकीय विभाग (GEOGRAPHIC & ADMINISTRATIVE MODULE)
-- =========================================================================

-- १. जिल्हे (Districts)
CREATE TABLE districts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name_mr VARCHAR(100) NOT NULL UNIQUE, -- मराठी नाव (उदा. बुलढाणा)
    name_en VARCHAR(100) NOT NULL UNIQUE, -- इंग्रजी नाव
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- २. तालुके (Talukas)
CREATE TABLE talukas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    district_id UUID REFERENCES districts(id) ON DELETE CASCADE,
    name_mr VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(district_id, name_en)
);

-- ३. गावे / शहरे (Villages / Cities)
CREATE TABLE villages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    taluka_id UUID REFERENCES talukas(id) ON DELETE CASCADE,
    name_mr VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    pin_code VARCHAR(10) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ४. प्रभागात / वॉर्ड (Wards)
CREATE TABLE wards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    village_id UUID REFERENCES villages(id) ON DELETE CASCADE,
    ward_no VARCHAR(50) NOT NULL,
    name_mr VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ५. मतदान केंद्रे (Booths)
CREATE TABLE booths (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    village_id UUID REFERENCES villages(id) ON DELETE CASCADE,
    booth_no VARCHAR(50) NOT NULL, -- बूथ क्रमांक (उदा. १२४)
    name_mr VARCHAR(255) NOT NULL, -- बूथचे नाव (मराठीत)
    location_lat DECIMAL(9,6),
    location_lng DECIMAL(9,6),
    total_voters INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


-- =========================================================================
-- २. नागरिक आणि कौटुंबिक विभाग (CITIZEN & FAMILY MODULE)
-- =========================================================================

-- ६. कुटुंबे (Families)
CREATE TABLE families (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    village_id UUID REFERENCES villages(id) ON DELETE SET NULL,
    house_no VARCHAR(50), -- घर क्रमांक
    family_head_name VARCHAR(255), -- कुटुंब प्रमुखाचे नाव
    mobile_no VARCHAR(15), -- संपर्क क्रमांक
    influence_score INT DEFAULT 1, -- कौटुंबिक प्रभावाचा स्कोअर
    family_status VARCHAR(50) DEFAULT 'Joint', -- Joint, Split, Single
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ७. नागरिक / मतदार (Citizens / Voters)
CREATE TABLE citizens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    voter_id VARCHAR(50) UNIQUE, -- वोटर आयडी क्रमांक (EPIC)
    first_name_mr VARCHAR(100) NOT NULL,
    middle_name_mr VARCHAR(100),
    last_name_mr VARCHAR(100) NOT NULL,
    first_name_en VARCHAR(100),
    last_name_en VARCHAR(100),
    gender VARCHAR(10) CHECK (gender IN ('पुरुष', 'महिला', 'इतर')),
    age INT,
    dob DATE,
    mobile_no VARCHAR(15),
    whatsapp_no VARCHAR(15),
    address TEXT,
    booth_id UUID REFERENCES booths(id) ON DELETE SET NULL,
    ward_id UUID REFERENCES wards(id) ON DELETE SET NULL,
    family_id UUID REFERENCES families(id) ON DELETE SET NULL,
    family_relation VARCHAR(100), -- नाते (उदा. वडील, आई, पती, पत्नी)
    education VARCHAR(100), -- शिक्षण
    occupation VARCHAR(100), -- व्यवसाय (उदा. शेतकरी, नोकरदार)
    caste VARCHAR(100), -- जात/वर्ग
    voter_status VARCHAR(50) DEFAULT 'Active', -- Active, Migrated, Deceased
    is_influencer BOOLEAN DEFAULT FALSE, -- प्रभावी व्यक्ती आहे का?
    is_first_time_voter BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ८. कुटुंबातील नातेसंबंध वृक्ष (Family Tree / Relations)
CREATE TABLE family_relations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_id UUID REFERENCES families(id) ON DELETE CASCADE,
    citizen_id UUID REFERENCES citizens(id) ON DELETE CASCADE,
    relative_id UUID REFERENCES citizens(id) ON DELETE CASCADE,
    relationship_type VARCHAR(100) NOT NULL, -- पिता, माता, भाऊ, बहीण इ.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


-- =========================================================================
-- ३. सुरक्षा, युझर्स आणि परवानग्या (SECURITY & RBAC MODULE)
-- =========================================================================

-- ९. युझर रोल्स (Roles)
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role_name VARCHAR(50) UNIQUE NOT NULL, -- Admin, District Admin, Taluka Admin, Operator, Viewer
    role_description VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- १०. वापरकर्ते (User Accounts)
CREATE TABLE user_accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role_id UUID REFERENCES roles(id),
    district_id UUID REFERENCES districts(id) ON DELETE SET NULL,
    taluka_id UUID REFERENCES talukas(id) ON DELETE SET NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ११. ऑडिट लॉग्स (Audit Logs)
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES user_accounts(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL, -- CREATE, UPDATE, DELETE
    table_name VARCHAR(100) NOT NULL,
    record_id UUID,
    old_value JSONB,
    new_value JSONB,
    ip_address VARCHAR(45),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


-- =========================================================================
-- ४. सरकारी योजना (GOVERNMENT SCHEMES)
-- =========================================================================

-- १२. शासकीय योजना (Government Schemes)
CREATE TABLE government_schemes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name_mr VARCHAR(255) NOT NULL UNIQUE, -- उदा. संजय गांधी निराधार योजना
    name_en VARCHAR(255) NOT NULL UNIQUE,
    eligibility_criteria TEXT, -- पात्रता निकष
    benefit_details TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- १५. योजनांचे लाभार्थी (Scheme Benefits)
CREATE TABLE scheme_benefits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scheme_id UUID REFERENCES government_schemes(id) ON DELETE CASCADE,
    citizen_id UUID REFERENCES citizens(id) ON DELETE CASCADE,
    benefit_status VARCHAR(50) DEFAULT 'Applied' CHECK (benefit_status IN ('Applied', 'Approved', 'Rejected', 'Received')),
    disbursement_date DATE,
    amount_received DECIMAL(12,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


-- =========================================================================
-- ५. सर्वेक्षण आणि आयात लॉग्स (SURVEYS & IMPORT LOGS)
-- =========================================================================

-- १६. सर्वेक्षणे (Surveys)
CREATE TABLE surveys (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    created_by UUID REFERENCES user_accounts(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- १७. सर्वेक्षणाची उत्तरे (Survey Responses)
CREATE TABLE survey_responses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    survey_id UUID REFERENCES surveys(id) ON DELETE CASCADE,
    citizen_id UUID REFERENCES citizens(id) ON DELETE CASCADE,
    response_data JSONB NOT NULL, -- सर्व प्रश्नांची उत्तरे की-व्हॅल्यू रूपात
    sentiment_score DECIMAL(3,2), -- -1.0 ते 1.0 (भावना विश्लेषण स्कोअर)
    created_by UUID REFERENCES user_accounts(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- १८. आयात लॉग्स (Import Logs)
CREATE TABLE import_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(50) NOT NULL, -- CSV, Excel, PDF OCR
    status VARCHAR(50) DEFAULT 'Processing', -- Processing, Completed, Failed
    total_records INT DEFAULT 0,
    successful_records INT DEFAULT 0,
    failed_records INT DEFAULT 0,
    error_message TEXT,
    imported_by UUID REFERENCES user_accounts(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


-- =========================================================================
-- ६. कार्यप्रदर्शन निर्देशांक (INDEXES FOR HIGH PERFORMANCE)
-- =========================================================================
CREATE INDEX idx_citizens_names ON citizens (last_name_mr, first_name_mr);
CREATE INDEX idx_citizens_mobile ON citizens (mobile_no);
CREATE INDEX idx_citizens_family ON citizens (family_id);
CREATE INDEX idx_citizens_booth ON citizens (booth_id);
CREATE INDEX idx_families_house ON families (house_no);
CREATE INDEX idx_survey_responses_jsonb ON survey_responses USING gin (response_data);
