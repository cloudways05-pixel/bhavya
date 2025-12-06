import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import { locations } from "../data/locations";
import Navbar from "../components/Navbar";
import { API_URL } from "../lib/api";

type AccountStep = { profileFor: string; gender: string; day: string; month: string; year: string; email?: string; phone?: string; password?: string };
type BasicStep = {
  fullName: string;
  caste: string;
  casteNoBar: boolean;
  manglik: string;
  horoscope: string;
  maritalStatus: string;
  height: string;
  religion: string;
  motherTongue: string;
};
type LocationStep = { country: string; state: string; city: string; address?: string; zip?: string };
type EducationStep = { education: string; occupation: string; employmentType: string; income: string; company?: string; title?: string; aboutMe?: string };
type FamilyStep = { fatherOccupation: string; motherOccupation: string; familyType: string; familyStatus: string; siblings?: string };
type LifestyleStep = { diet: string; drinking: string; smoking: string; hobbies?: string[] };
type PartnerStep = { prefMaritalStatus: string[]; prefReligion: string; prefMotherTongue: string; prefCountry: string; prefEducation: string; prefOccupation: string; prefIncome: string };
type PhotoStep = { url: string; visibility: "public" | "contacts_only" };
type VerificationStep = { docType: string; status?: string };
type FamilyLifestyleStep = {
  familyType: string;
  fatherOccupation: string;
  motherOccupation: string;
  brothers: string;
  sisters: string;
  familyLivingIn: string;
  nativeCity: string;
  contactAddress: string;
  aboutFamily: string;
};

const profileForOptions = ["Self","Son","Daughter","Brother","Sister","Relative","Friend"];
const genderOptions = ["Male","Female","Other"];
const dayOptions = Array.from({ length: 31 }, (_, i) => String(i + 1));
const monthOptions = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const yearOptions = Array.from({ length: 2006 - 1970 + 1 }, (_, i) => String(1970 + i));
const maritalStatusOptions = ["Never Married","Divorced","Widowed","Awaiting Divorce"];
const heightOptions = [
  "4'5\"","4'6\"","4'7\"","4'8\"","4'9\"","4'10\"","4'11\"",
  "5'0\"","5'1\"","5'2\"","5'3\"","5'4\"","5'5\"","5'6\"","5'7\"","5'8\"","5'9\"","5'10\"","5'11\"",
  "6'0\"","6'1\"","6'2\"","6'3\""
];
const religionOptions = ["Hindu","Muslim","Christian","Sikh","Jain","Buddhist","Parsi","Jewish","No Religion","Other"];
const motherTongueOptions = ["Hindi","English","Marathi","Gujarati","Bengali","Punjabi","Tamil","Telugu","Kannada","Malayalam","Odia","Assamese","Urdu","Other"];
const countryOptions = ["India","USA","Canada","UK","Australia","UAE","Other"];
const INDIA_STATES_CITIES: Record<string, string[]> = {
  "Uttar Pradesh": ["Lucknow","Kanpur","Varanasi","Agra","Noida","Ghaziabad","Bareilly","Prayagraj","Meerut","Gorakhpur"],
  "Maharashtra": ["Mumbai","Pune","Nagpur","Nashik","Thane"],
  "Delhi": ["Delhi"],
  "Haryana": ["Gurugram","Faridabad","Panipat","Hisar"],
  "Rajasthan": ["Jaipur","Udaipur","Jodhpur","Kota","Ajmer"],
  "Punjab": ["Ludhiana","Amritsar","Patiala","Jalandhar","Mohali"],
  "Gujarat": ["Ahmedabad","Surat","Vadodara","Rajkot"],
  "Karnataka": ["Bengaluru","Mysuru","Mangaluru","Hubballi-Dharwad"],
  "Tamil Nadu": ["Chennai","Coimbatore","Madurai","Tiruchirappalli","Salem"],
  "Kerala": ["Kochi","Thiruvananthapuram","Kozhikode","Thrissur"],
};
const stateIndiaOptions = Object.keys(INDIA_STATES_CITIES);
const cityOptionsGeneric = ["Mumbai","Delhi","Bangalore","Hyderabad","Chennai","Pune","Ahmedabad","Lucknow","Jaipur","Chandigarh","Other"];
const educationOptions = ["High School","Diploma","Graduate (BA/BCOM/BSc)","Post Graduate (MA/MCOM/MSc)","MBA","Engineering (BE/BTech)","Medicine (MBBS/MD)","Doctorate (PhD)","Professional Degree (CA/CS/CFA)","Other"];
const occupationOptions = ["Software Professional","Engineer","Doctor","Teacher","Government Job","Business","Banking","Lawyer","Media","Sales/Marketing","Student","Not Working","Other"];
const employmentTypeOptions = ["Private","Government","Self-employed","Business","Defense","NGO"];
const incomeOptions = ["< 2 Lakh","2–4 Lakh","4–7 Lakh","7–10 Lakh","10–15 Lakh","15–20 Lakh","20–30 Lakh","30–50 Lakh","50 Lakh – 1 Cr","1 Cr+"];
const fatherOccupationOptions = ["Service","Business","Retired","Passed Away"];
const motherOccupationOptions = ["Homemaker","Service","Business","Retired","Passed Away"];

const familyStatusOptions = ["Middle Class","Upper Middle Class","Rich","Affluent"];
const dietOptions = ["Vegetarian","Non-Vegetarian","Eggetarian","Vegan"];
const drinkingOptions = ["No","Occasionally","Yes"];
const smokingOptions = ["No","Occasionally","Yes"];
const visibilityOptions = ["public","contacts_only"] as const;
const docTypeOptions = ["Aadhaar","PAN","Passport","Driving License"];
const familyTypeOptions = ["Joint Family","Nuclear Family"];
const parentOccupationOptions = ["Service","Business/Entrepreneur","Retired","Passed Away","Homemaker"];
const siblingCountOptions = ["0","1","2","3","4","5+"];

export default function Signup() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [account, setAccount] = useState<AccountStep>({ profileFor: "", gender: "", day: "", month: "", year: "", email: "", phone: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [basic, setBasic] = useState<BasicStep>({ fullName: "", caste: "", casteNoBar: false, manglik: "", horoscope: "", maritalStatus: "", height: "", religion: "", motherTongue: "" });
  const [location, setLocation] = useState<LocationStep>({ country: "", state: "", city: "", address: "", zip: "" });
  const [education, setEducation] = useState<EducationStep>({ education: "", occupation: "", employmentType: "", income: "", company: "", title: "", aboutMe: "" });
  const [family, setFamily] = useState<FamilyStep>({ fatherOccupation: "", motherOccupation: "", familyType: "", familyStatus: "", siblings: "" });
  const [lifestyle, setLifestyle] = useState<LifestyleStep>({ diet: "", drinking: "", smoking: "", hobbies: [] });
  const [partner, setPartner] = useState<PartnerStep>({ prefMaritalStatus: [], prefReligion: "", prefMotherTongue: "", prefCountry: "", prefEducation: "", prefOccupation: "", prefIncome: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [photo, setPhoto] = useState<PhotoStep>({ url: "", visibility: "public" });
  const [verification, setVerification] = useState<VerificationStep>({ docType: "" });
  const [stateFilter, setStateFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [familyLS, setFamilyLS] = useState<FamilyLifestyleStep>({
    familyType: "",
    fatherOccupation: "",
    motherOccupation: "",
    brothers: "",
    sisters: "",
    familyLivingIn: "",
    nativeCity: "",
    contactAddress: "",
    aboutFamily: "",
  });

  const age = useMemo(() => {
    if (!account.year) return 0;
    const y = parseInt(account.year, 10);
    const now = new Date();
    let a = now.getFullYear() - y;
    return a;
  }, [account.year]);

  function fetchWithTimeout(url: string, options: any, ms = 5000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), ms);
    return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(id));
  }

  const stateOptions = useMemo(() => {
    if (location.country === "India") return Object.keys(locations.India);
    return [];
  }, [location.country]);

  const cityOptions = useMemo(() => {
    if (location.country === "India" && location.state) return locations.India[location.state as keyof typeof locations.India] as string[];
    if (location.country && location.country !== "India") return cityOptionsGeneric;
    return [];
  }, [location.country, location.state]);

  const filteredStateOptions = useMemo(() => {
    if (!stateFilter) return stateOptions;
    const f = stateFilter.toLowerCase();
    return stateOptions.filter((s) => s.toLowerCase().includes(f));
  }, [stateOptions, stateFilter]);

  const filteredCityOptions = useMemo(() => {
    if (!cityFilter) return cityOptions;
    const f = cityFilter.toLowerCase();
    return cityOptions.filter((c) => c.toLowerCase().includes(f));
  }, [cityOptions, cityFilter]);

  const initialized = useRef(false);
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    try {
      const raw = localStorage.getItem("saathiya_signup");
      if (raw) {
        const data = JSON.parse(raw);
        setAccount(data.account ?? account);
        setBasic(data.basic ?? basic);
        setLocation(data.location ?? location);
        setEducation(data.education ?? education);
        setFamily(data.family ?? family);
        setLifestyle(data.lifestyle ?? lifestyle);
        setPartner(data.partner ?? partner);
        setPhoto(data.photo ?? photo);
        setVerification(data.verification ?? verification);
        setUserId(data.userId ?? userId);
        setProfileId(data.profileId ?? profileId);
        setStep(data.step ?? 0);
        setFamilyLS(data.familyLS ?? familyLS);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const snapshot = { account, basic, location, education, family, lifestyle, partner, photo, verification, familyLS, userId, profileId, step };
    try { localStorage.setItem("saathiya_signup", JSON.stringify(snapshot)); } catch {}
  }, [account, basic, location, education, family, lifestyle, partner, photo, verification, familyLS, userId, profileId, step]);

  function validateStep(s: number) {
    setError(null);
    if (s === 0) {
      if (!account.profileFor || !account.gender) return "Please select profile for and gender";
      if (!account.email || !account.phone) return "Email and mobile are required";
      if (!account.password || account.password.length < 8) return "Password must be at least 8 characters";
    }
    if (s === 1) {
      if (!basic.fullName || !basic.motherTongue || !basic.religion || !basic.maritalStatus || !basic.height) return "Please complete profile details";
      if (!account.day || !account.month || !account.year) return "Please provide DOB";
      if (!basic.casteNoBar && !basic.caste) return "Please provide a caste or select caste no bar";
      if (!basic.manglik || !basic.horoscope) return "Please select manglik and horoscope requirement";
    }
    if (s === 2) {
      if (!location.country) return "Select country";
      if (location.country === "India" && !location.state) return "Select state";
      if (!location.city) return "Select city";
      if (!education.education) return "Please select highest degree";
    }
    if (s === 3) {
      if (!familyLS.familyType || !familyLS.fatherOccupation || !familyLS.motherOccupation || !familyLS.brothers || !familyLS.sisters || !familyLS.familyLivingIn || !familyLS.nativeCity) return "Please complete lifestyle & family details";
    }
    return null;
  }

  async function handleNext() {
    const err = validateStep(step);
    if (err) { setError(err); return; }
    setLoading(true);
    try {
      if (step === 0) {
        const res = await fetchWithTimeout(`${API_URL}/auth/signup`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: account.email, phone: account.phone, password: account.password }) });
        const data = await res.json();
        setUserId(data.user?.id || null);
        if (data.token) { localStorage.setItem("saathiya_token", data.token); localStorage.setItem("saathiya_user", JSON.stringify(data.user)); }
      }
      if (step === 1) {
        const payload = { displayName: basic.fullName || "Member", age, religion: basic.religion, community: "", caste: basic.caste || (basic.casteNoBar ? "caste_no_bar" : ""), location: location.city || "" };
        const res = await fetchWithTimeout(`${API_URL}/profiles`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        const data = await res.json();
        setProfileId(data.profile?.id || null);
      }
      // Steps 2 and 3 are client-side only in this flow
      setStep(step + 1);
    } catch (e: any) {
      setError(e?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handleBack() {
    setError(null);
    if (step > 0) setStep(step - 1);
  }

  function toggleMulti(setter: (v: string[]) => void, current: string[], value: string) {
    const next = current.includes(value) ? current.filter((x) => x !== value) : [...current, value];
    setter(next);
  }

  return (
    <div>
      <Navbar />
      <main className="container">
        <h1 className="section-title">Register</h1>
        <p className="section-sub">Step {step + 1} of 4</p>
        {error ? <div style={{ background: "#fff0f0", border: "1px solid #eaded1", padding: 10, borderRadius: 10 }}>{error}</div> : null}

        {step === 0 && (
          <div className="card">
            <div className="form-row">
              <input className="input" placeholder="Your Email" value={account.email || ""} onChange={(e) => setAccount({ ...account, email: e.target.value })} />
              <input className="input" placeholder="Mobile No." value={account.phone || ""} onChange={(e) => setAccount({ ...account, phone: e.target.value })} />
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}>
                <input className="input" type={showPass ? "text" : "password"} placeholder="Create New Password" value={account.password || ""} onChange={(e) => setAccount({ ...account, password: e.target.value })} />
                <button type="button" className="btn small" onClick={() => setShowPass(!showPass)}>{showPass ? "Hide" : "Show"}</button>
              </div>
              <select className="select" value={account.profileFor} onChange={(e) => setAccount({ ...account, profileFor: e.target.value })}>
                <option value="">Profile For</option>
                {profileForOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <select className="select" value={account.gender} onChange={(e) => setAccount({ ...account, gender: e.target.value })}>
                <option value="">Gender</option>
                {genderOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="card">
            <div className="form-row">
              <input className="input" placeholder={account.gender === "Female" ? "Bride’s Name" : "Groom’s Name"} value={basic.fullName} onChange={(e) => setBasic({ ...basic, fullName: e.target.value })} />
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <select className="select" value={account.day} onChange={(e) => setAccount({ ...account, day: e.target.value })}>
                <option value="">Day</option>
                {dayOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
              <select className="select" value={account.month} onChange={(e) => setAccount({ ...account, month: e.target.value })}>
                <option value="">Month</option>
                {monthOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
              <select className="select" value={account.year} onChange={(e) => setAccount({ ...account, year: e.target.value })}>
                <option value="">Year</option>
                {yearOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <select className="select" value={basic.motherTongue} onChange={(e) => setBasic({ ...basic, motherTongue: e.target.value })}>
                <option value="">Mother tongue</option>
                {motherTongueOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
              <select className="select" value={basic.religion} onChange={(e) => setBasic({ ...basic, religion: e.target.value })}>
                <option value="">Religion</option>
                {religionOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <input className="input" placeholder="Caste (Select or type)" value={basic.caste} onChange={(e) => setBasic({ ...basic, caste: e.target.value })} />
              <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input type="checkbox" checked={basic.casteNoBar} onChange={(e) => setBasic({ ...basic, casteNoBar: e.target.checked })} />
                Caste no bar
              </label>
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <select className="select" value={basic.manglik} onChange={(e) => setBasic({ ...basic, manglik: e.target.value })}>
                <option value="">Are you manglik?</option>
                { ["Manglik","Non-manglik"].map((o) => (<option key={o} value={o}>{o}</option>)) }
              </select>
              <select className="select" value={basic.horoscope} onChange={(e) => setBasic({ ...basic, horoscope: e.target.value })}>
                <option value="">Horoscope match is necessary?</option>
                { ["Must","Not necessary"].map((o) => (<option key={o} value={o}>{o}</option>)) }
              </select>
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <select className="select" value={basic.maritalStatus} onChange={(e) => setBasic({ ...basic, maritalStatus: e.target.value })}>
                <option value="">Marital status</option>
                {maritalStatusOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
              <select className="select" value={basic.height} onChange={(e) => setBasic({ ...basic, height: e.target.value })}>
                <option value="">Height</option>
                {heightOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="card">
            <div className="form-row">
              <select className="select" value={location.country} onChange={(e) => setLocation({ ...location, country: e.target.value, state: "", city: "" })}>
                <option value="">Select Country</option>
                {countryOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
              <select className="select" value={location.city} onChange={(e) => setLocation({ ...location, city: e.target.value })} disabled={!cityOptions.length}>
                <option value="">Select City</option>
                {cityOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
            </div>
            {location.country === "India" && (
              <div className="form-row" style={{ marginTop: 12 }}>
                <select className="select" value={location.state} onChange={(e) => setLocation({ ...location, state: e.target.value, city: "" })}>
                  <option value="">Select State</option>
                  {stateOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
                </select>
                <input className="input" placeholder="Pincode/ZIP (optional)" value={location.zip || ""} onChange={(e) => setLocation({ ...location, zip: e.target.value })} />
              </div>
            )}
            <div className="form-row" style={{ marginTop: 12 }}>
              <select className="select" value={education.education} onChange={(e) => setEducation({ ...education, education: e.target.value })}>
                <option value="">Highest Degree</option>
                {educationOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
              <select className="select" value={education.occupation} onChange={(e) => setEducation({ ...education, occupation: e.target.value })}>
                <option value="">Employed In</option>
                {occupationOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <select className="select" value={education.employmentType} onChange={(e) => setEducation({ ...education, employmentType: e.target.value })}>
                <option value="">Employed In</option>
                {employmentTypeOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
              <select className="select" value={education.income} onChange={(e) => setEducation({ ...education, income: e.target.value })}>
                <option value="">Annual Income</option>
                {incomeOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <textarea className="input" placeholder="Express Yourself" value={education.aboutMe || ""} onChange={(e) => setEducation({ ...education, aboutMe: e.target.value })} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="card">
            <div className="form-row">
              <select className="select" value={familyLS.familyType} onChange={(e) => setFamilyLS({ ...familyLS, familyType: e.target.value })}>
                <option value="">Family type</option>
                {familyTypeOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
              <select className="select" value={familyLS.fatherOccupation} onChange={(e) => setFamilyLS({ ...familyLS, fatherOccupation: e.target.value })}>
                <option value="">Father’s Occupation</option>
                {parentOccupationOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <select className="select" value={familyLS.motherOccupation} onChange={(e) => setFamilyLS({ ...familyLS, motherOccupation: e.target.value })}>
                <option value="">Mother’s Occupation</option>
                {parentOccupationOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
              </select>
              <select className="select" value={familyLS.brothers} onChange={(e) => setFamilyLS({ ...familyLS, brothers: e.target.value })}>
                <option value="">Brother</option>
                {siblingCountOptions.map((o) => (<option key={o} value={o}>{o} brother(s)</option>))}
              </select>
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <select className="select" value={familyLS.sisters} onChange={(e) => setFamilyLS({ ...familyLS, sisters: e.target.value })}>
                <option value="">Sister</option>
                {siblingCountOptions.map((o) => (<option key={o} value={o}>{o} sister(s)</option>))}
              </select>
              <input className="input" placeholder="Family living in" value={familyLS.familyLivingIn} onChange={(e) => setFamilyLS({ ...familyLS, familyLivingIn: e.target.value })} />
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <input className="input" placeholder="Native City" value={familyLS.nativeCity} onChange={(e) => setFamilyLS({ ...familyLS, nativeCity: e.target.value })} />
              <input className="input" placeholder="Contact address" value={familyLS.contactAddress} onChange={(e) => setFamilyLS({ ...familyLS, contactAddress: e.target.value })} />
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <textarea className="input" placeholder="Write about your family" value={familyLS.aboutFamily} onChange={(e) => setFamilyLS({ ...familyLS, aboutFamily: e.target.value })} />
            </div>
          </div>
        )}

        

        

        

        

        

        

        <div className="cta-row" style={{ marginTop: 16 }}>
          <button className="btn ghost" onClick={handleBack} disabled={loading || step === 0}>Back</button>
          <button className="btn" onClick={async () => {
            await handleNext();
            if (step === 3) {
              router.replace("/dashboard");
            }
          }} disabled={loading}>{step === 3 ? "Finish" : "Next"}</button>
        </div>
      </main>
    </div>
  );
}
