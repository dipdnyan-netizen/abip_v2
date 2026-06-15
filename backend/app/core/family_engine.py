# ABIP V2 - Family Intelligence Engine
# कौटुंबिक क्लस्टरिंग इंजिन (Family Clustering Algorithm)

import uuid
from typing import List, Dict, Any

class CitizenData:
    def __init__(self, id: str, first_name: str, middle_name: str, last_name: str, 
                 house_no: str, address: str, mobile_no: str, gender: str, age: int):
        self.id = id
        self.first_name = first_name
        self.middle_name = middle_name
        self.last_name = last_name
        self.house_no = house_no.strip() if house_no else ""
        self.address = address.strip().lower() if address else ""
        self.mobile_no = mobile_no.strip() if mobile_no else ""
        self.gender = gender
        self.age = age

class FamilyEngine:
    @staticmethod
    def clean_text(text: str) -> str:
        if not text:
            return ""
        # सामान्य विरामचिन्हे काढून टाकणे
        for char in [".", ",", "-", "/", "\\"]:
            text = text.replace(char, " ")
        return " ".join(text.split())

    @staticmethod
    def cluster_families(citizens: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        घर क्रमांक, आडनाव, पत्ता आणि मोबाईल क्रमांक यांच्या आधारे कुटुंबांचे वर्गीकरण करते.
        """
        citizen_objects = []
        for c in citizens:
            citizen_objects.append(
                CitizenData(
                    id=c.get("id", str(uuid.uuid4())),
                    first_name=c.get("first_name_mr", ""),
                    middle_name=c.get("middle_name_mr", ""),
                    last_name=c.get("last_name_mr", ""),
                    house_no=c.get("house_no", ""),
                    address=c.get("address", ""),
                    mobile_no=c.get("mobile_no", ""),
                    gender=c.get("gender", ""),
                    age=c.get("age", 0)
                )
            )

        families: Dict[str, List[CitizenData]] = {}
        
        for citizen in citizen_objects:
            matched_family_id = None
            
            # १. विद्यमान कुटुंबांमध्ये शोधणे
            for fam_id, members in families.items():
                ref_member = members[0]
                
                # अ. घर क्रमांक आणि आडनाव जुळते का?
                house_match = (citizen.house_no and ref_member.house_no and citizen.house_no == ref_member.house_no)
                surname_match = (citizen.last_name and ref_member.last_name and citizen.last_name == ref_member.last_name)
                
                # ब. मोबाईल नंबर जुळतो का?
                mobile_match = (citizen.mobile_no and ref_member.mobile_no and citizen.mobile_no == ref_member.mobile_no)
                
                # क. पत्त्याची समानता
                addr_match = False
                if citizen.address and ref_member.address:
                    c_addr = FamilyEngine.clean_text(citizen.address)
                    r_addr = FamilyEngine.clean_text(ref_member.address)
                    if c_addr == r_addr or c_addr in r_addr or r_addr in c_addr:
                        addr_match = True
                
                # निकष: (घर क्रमांक आणि आडनाव जुळल्यास) किंवा (मोबाईल नंबर आणि आडनाव जुळल्यास) किंवा (पत्ता आणि आडनाव जुळल्यास)
                if surname_match and (house_match or mobile_match or addr_match):
                    matched_family_id = fam_id
                    break
            
            # २. जर कुटुंब सापडले नाही, तर नवीन बनवा
            if not matched_family_id:
                matched_family_id = f"FAM-{uuid.uuid4().hex[:8].upper()}"
                families[matched_family_id] = []
            
            families[matched_family_id].append(citizen)

        # ३. अंतिम परिणाम तयार करणे आणि सांख्यिकी मोजणे
        output_families = []
        for fam_id, members in families.items():
            # कुटुंब प्रमुखाची निवड (सर्वात जास्त वयाची व्यक्ती)
            sorted_members = sorted(members, key=lambda x: x.age, reverse=True)
            head = sorted_members[0]
            
            total_members = len(members)
            gender_counts = {"पुरुष": 0, "महिला": 0, "इतर": 0}
            for m in members:
                gender_counts[m.gender] = gender_counts.get(m.gender, 0) + 1
            
            # कुटुंबाचा प्रकार
            family_status = "Joint" if total_members > 4 else ("Split" if total_members > 1 else "Single")
            
            # नातेसंबंध झाड (Family Tree Simulation)
            family_tree = []
            for m in members:
                relation = "कुटुंब प्रमुख" if m.id == head.id else ("पत्नी" if m.gender == "महिला" and head.gender == "पुरुष" and (head.age - m.age) < 15 and (head.age - m.age) > -15 else "अपत्य/इतर")
                family_tree.append({
                    "citizen_id": m.id,
                    "name": f"{m.first_name} {m.last_name}",
                    "relation": relation,
                    "age": m.age,
                    "gender": m.gender
                })

            output_families.append({
                "family_id": fam_id,
                "family_head_name": f"{head.first_name} {head.middle_name} {head.last_name}",
                "house_no": head.house_no,
                "address": head.address,
                "total_members": total_members,
                "family_status": family_status,
                "gender_distribution": gender_counts,
                "family_tree": family_tree,
                "influence_score": total_members * 2 # सदस्यांच्या संख्येवर आधारित प्रभाव स्कोअर
            })
            
        return output_families

# =========================================================================
# चाचणीसाठी (Local Test Block)
# =========================================================================
if __name__ == "__main__":
    demo_citizens = [
        {"id": "1", "first_name_mr": "रामचंद्र", "middle_name_mr": "गोपाळ", "last_name_mr": "पाटील", "house_no": "45", "address": "मेहकर वॉर्ड १", "mobile_no": "9876543210", "gender": "पुरुष", "age": 62},
        {"id": "2", "first_name_mr": "संगीता", "middle_name_mr": "रामचंद्र", "last_name_mr": "पाटील", "house_no": "45", "address": "मेहकर वॉर्ड १", "mobile_no": "9876543210", "gender": "महिला", "age": 58},
        {"id": "3", "first_name_mr": "अमित", "middle_name_mr": "रामचंद्र", "last_name_mr": "पाटील", "house_no": "45", "address": "मेहकर वॉर्ड १", "mobile_no": "9876543211", "gender": "पुरुष", "age": 28},
        {"id": "4", "first_name_mr": "सतीश", "middle_name_mr": "हरी", "last_name_mr": "देशमुख", "house_no": "12", "address": "मेहकर वॉर्ड १", "mobile_no": "9000000001", "gender": "पुरुष", "age": 45}
    ]
    results = FamilyEngine.cluster_families(demo_citizens)
    import json
    print(json.dumps(results, indent=2, ensure_ascii=False))
