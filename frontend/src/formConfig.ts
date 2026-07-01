// src/formConfig.ts
import type { FormStep} from './type';

// Global, named option dictionaries extracted from inline definitions.
export const SEVERITY_SCALE = ["Very Severe", "High", "Moderate", "Low", "Not Severe"];
export const GEO_FREQUENCY_SCALE = ["Very frequent", "High", "Moderate", "Low", "Not frequent"];
export const HYDRO_FREQUENCY_SCALE = ["Very High", "High", "Moderate", "Low", "Not frequently"];
export const SOCIAL_FREQUENCY_SCALE = ["Very High", "High", "Moderate", "Low", "Not Happened"];
export const PROXIMITY_SCALE = [">15 km", "10-15 km", "5-10 km", "1-5 km", "<1 km"];

// Generic numeric 1..5 scale used in many repeated places.
export const NUMERIC_1_TO_5 = ["1", "2", "3", "4", "5"];

// Building / infrastructure specific scales
export const BUILDING_AGE_SCALE = ["1 (>50 years)", "2 (40-50 yrs)", "3 (20-40 yrs)", "4 (10-20 yrs)", "5 (<10 yrs)"];
export const BUILDING_QUALITY_SCALE = ["1 (Thatch)", "2 (CI sheet)", "3 (Mix)", "4 (Confined masonry)", "5 (RCC)"];
export const BUILDING_MAINTENANCE_SCALE = ["1 (Never)", "2 (Once in 2 yrs)", "3 (Annually)", "4 (6-monthly)", "5 (Quarterly)"];
export const BUILDING_PAST_DAMAGE_SCALE = ["1 (Complete)", "2 (Severe)", "3 (Moderate)", "4 (Slight)", "5 (None)"];
export const BUILDING_REPAIR_QUALITY_SCALE = ["1 (Not repaired)", "2 (Poor)", "3 (Moderate)", "4 (Good)", "5 (Best)"];

// Evacuation / signage scales
export const D2_EVAC_ROUTES_SCALE = ["1 (Absent)", "2 (Not marked)", "3 (Incorrectly marked)", "4 (Partially marked)", "5 (Clearly demarcated)"];
export const D2_ASSEMBLY_POINTS_SCALE = ["1 (None)", "2 (Identified)", "3 (Partially marked)", "4 (Marked)", "5 (Marked & sheltered)"];
export const D2_SIGNAGE_SCALE = ["1 (None)", "2 (Poor)", "3 (Moderate)", "4 (Good)", "5 (Comprehensive)"];
export const D2_TRIAGE_AREA_SCALE = ["1 (Not designated)", "2 (Inadequate)", "3 (Adequate)", "4 (Well-designed)", "5 (Multi-purpose & functional)"];

// Facility inspection scales
export const E1_INSPECTION_FREQ_SCALE = ["1 (Never)", "2 (Annually)", "3 (6-monthly)", "4 (Quarterly)", "5 (Monthly)"];
export const E1_EQUIP_MAINT_SCALE = ["1 (Ad-hoc)", "2 (Annual)", "3 (6-monthly)", "4 (Quarterly)", "5 (Monthly)"];
export const E1_SYSTEM_TEST_SCALE = ["1 (Not done)", "2 (Annual)", "3 (Biannual)", "4 (Quarterly)", "5 (Monthly)"];

// Environmental & hygiene scales
export const E3_WASH_SCALE = ["1 (Inadequate)", "2 (Poorly managed)", "3 (Moderately managed)", "4 (Well-managed, disrupted in disaster)", "5 (Resilient)"];
export const E3_WASTE_SCALE = ["1 (No system)", "2 (Poor - no segregation)", "3 (Moderate - partial segregation)", "4 (Good - segregation & pits)", "5 (Functional & resilient)"];
export const E3_HAZMAT_SCALE = ["1 (No checks)", "2 (Rare)", "3 (Monthly)", "4 (Weekly)", "5 (Daily)"];
export const E3_VECTOR_SCALE = ["1 (None)", "2 (Minimal)", "3 (Seasonal)", "4 (Regular)", "5 (Integrated program)"];
export const E3_ENV_SCALE = ["1 (None)", "2 (Low)", "3 (Moderate)", "4 (High)", "5 (Comprehensive)"];
export const E3_FOOD_SAFETY_SCALE = ["1 (Very low)", "2 (Low)", "3 (Moderate)", "4 (High)", "5 (Well-executed plan)"];

// Training / drills scales
export const F2_KNOWLEDGE_LEVEL_SCALE = ["1 (20% Staff Aware)", "2 (40% Staff Aware)", "3 (50% Staff Aware)", "4 (80% Staff Aware)", "5 (100% Staff Aware)"];
export const F2_DRILL_FREQ_SCALE = ["None", "Rare", "Annual", "Biannual", "Quarterly"];
export const F2_DEBRIEFING_STATUS_SCALE = ["1 (Not done)", "2 (Informal review)", "3 (Documented outputs)", "4 (Action plan drafted)", "5 (Action plan implemented & monitored)"];

// Staff incentives scales
export const F4_INCENTIVES_SCALE = ["1 (None)", "2 (<10% salary adjustment)", "3 (10-20% compensation)", "4 (21-40% compensation)", "5 (>40% incentive structure)"];
export const F4_LEAVE_PROVISIONS_SCALE = ["1 (Rigid framework)", "2 (Limited options)", "3 (Moderate accommodations)", "4 (Adequate rest blocks)", "5 (Flexible & highly supportive)"];
export const F4_PSYCHO_SUPPORT_SCALE = ["1 (None)", "2 (Ad-hoc options)", "3 (Some formal counseling windows)", "4 (Regular professional support)", "5 (Fully integrated institutional program)"];

// Governance & plans scales
export const G3_SOPS_PROTOCOLS_SCALE = ["1 (None)", "2 (Basic framework)", "3 (Comprehensive text)", "4 (Detailed & tested updates)", "5 (Dynamic & regularly updated via reviews)"];
export const G3_DISASTER_CODES_SCALE = ["1 (Not defined)", "2 (Defined only on document)", "3 (Defined & staff trained)", "4 (Displayed openly in wards)", "5 (Fully operational with validation drills)"];
export const G3_ACTION_CARDS_SCALE = ["1 (Absent)", "2 (Few cadres mapped)", "3 (Partial structural distribution)", "4 (Distributed to all staff)", "5 (All staff updated + routine performance reviews)"];
export const G3_TRIAGE_PROTOCOL_SCALE = ["1 (Absent)", "2 (Basic setup parameters)", "3 (Established baseline)", "4 (Tested through simulation formats)", "5 (Functional & routinely exercised)"];

// Mass casualty / surge planning
export const G5_SURGE_PLANNING_SCALE = ["1 (Not planned)", "2 (Basic ideas)", "3 (Outlined protocols)", "4 (Detailed expansion maps)", "5 (Tested through validation drills)"];
export const G5_TRIAGE_SETUP_SCALE = ["1 (Not designated)", "2 (Identified location)", "3 (Partially prepared space)", "4 (Well-designed layout layout)", "5 (Functional & completely stocked)"];
export const G5_CASUALTY_FLOW_SCALE = ["1 (Undefined paths)", "2 (Basic direction rules)", "3 (Documented workflows)", "4 (Trained team parameters)", "5 (Practiced & monitored through simulations)"];
export const G5_MORGUE_FACILITIES_SCALE = ["1 (Inadequate)", "2 (Minimal baseline)", "3 (Moderate options)", "4 (Good standard layouts)", "5 (Adequate space with scaling contingency options)"];
export const G5_PFA_VICTIMS_SCALE = ["1 (Not available)", "2 (Ad-hoc deployment)", "3 (Some minimal provisions)", "4 (Trained personnel assigned)", "5 (Fully integrated deployment support)"];
export const G5_FAMILY_SUPPORT_SCALE = ["1 (Not planned)", "2 (Basic helpline baseline)", "3 (Outlined communications)", "4 (Detailed setup plans)", "5 (Tested, functional & multi-channel)"];

// Community engagement scales
export const I1_MEETING_FREQ_SCALE = ["1 (Not conducted)", "2 (Once/year)", "3 (6-monthly)", "4 (Quarterly)", "5 (Monthly)"];
export const I1_TRAINING_QUALITY_SCALE = ["1 (Not conducted)", "2 (Informal)", "3 (Hands-on)", "4 (Lectures + hands-on)", "5 (IEC materials + drills)"];
export const I1_PARTICIPATION_LEVEL_SCALE = ["1 (No participation)", "2 (Low)", "3 (Moderate)", "4 (High)", "5 (Very high)"];
export const I1_PLAN_SHARING_SCALE = ["1 (No sharing)", "2 (Low)", "3 (Medium)", "4 (High)", "5 (Very high - IEC materials available)"];
export const I1_CBO_SUPPORT_SCALE = ["1 (No support)", "2 (Poor)", "3 (Moderate)", "4 (High)", "5 (Best possible coordination)"];

// Early warning system scales
export const I2_EWS_RECEPTION_SCALE = ["1 (Absent)", "2 (Poor - <24 hrs)", "3 (Moderate - 3 days notice)", "4 (Good - 5 days notice)", "5 (Best - 7+ days advanced notice)"];
export const I2_EWS_DISSEMINATION_SCALE = ["1 (Not equipped)", "2 (Low capacity)", "3 (Moderate infrastructure)", "4 (High reach)", "5 (Very well equipped internally)"];
export const I2_COMMUNITY_NOTIFICATION_SCALE = ["1 (Absent)", "2 (Poor / Fragmented)", "3 (Moderate channels)", "4 (High accuracy)", "5 (Best - timely, clear, actionable)"];

export const I2_EWS_TESTING_SCALE = NUMERIC_1_TO_5;

export const formSteps: FormStep[] = [
  {
    id: 1,
    title: "Basic Info",
    description: "Let's start with the basics.",
    fields: [
      {
        id: "Healthcare_Facility",
        label: "Name of Healthcare Facility",
        type: "text",
        placeholder: "",
        required: true,
      },
      {
        id: "Address_Facility",
        label: "Address of Facility",
        type: "text",
        required: true,
      },
      {
        id: "Facility_Type",
        label: "Facility Type",
        type: "option",
        options: ["Hospital","Primary Health Center","Community Health Center Other"],
        required: true,
      }
    ]
  },
  {
    id: 2,
    title: "1.1 Geological Hazards",
    description: "Assessment of earth-based hazards, their severity, and frequency.",
    fields: [
      { id: "c1_earthquake_severity", label: "Earthquakes - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c1_landslides_severity", label: "Land Slides - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c1_other_severity", label: "Other Geological Hazards - Severity Level", type: "option", options: SEVERITY_SCALE, required: false },
      { id: "c1_other_specify", label: "If Other, specify (e.g., rockfalls, subsidence, debris/mudflows)", type: "text", placeholder: "Specify hazard details..." },
      
      { id: "c1_earthquake_frequency", label: "Earthquakes - Frequency", type: "option", options: GEO_FREQUENCY_SCALE, required: true },
      { id: "c1_landslides_frequency", label: "Land Slides - Frequency", type: "option", options: GEO_FREQUENCY_SCALE, required: true },
      { id: "c1_other_frequency", label: "Other Geological Hazards - Frequency", type: "option", options: GEO_FREQUENCY_SCALE, required: false },
      
      { id: "c1_observations", label: "Observations (e.g., past events, distance to epicenter)", type: "textarea", placeholder: "Enter details here..." },
      { id: "c1_details_tremors", label: "Details: Recent tremors", type: "text", placeholder: "Describe any recent activity..." },
      { id: "c1_proximity_slopes", label: "Proximity to unstable slopes", type: "text", placeholder: "Describe proximity to slopes..." }
    ]
  },
  {
    id: 3,
    title: "1.2 Hydro-Meteorological Hazards",
    description: "Assessment of weather and water-based hazard metrics.",
    fields: [
      { id: "c2_floods_severity", label: "Floods (Riverine/Urban) - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c2_rainfall_severity", label: "Heavy Rainfall/Storm Surge - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c2_erosion_severity", label: "River Erosion - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c2_heatwave_severity", label: "Heat Wave - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c2_cyclone_severity", label: "Cyclone/Storm - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c2_other_severity", label: "Other Hydro-Meteorological Hazards - Severity Level", type: "option", options: SEVERITY_SCALE, required: false },
      { id: "c2_other_specify", label: "If Hydro Other, specify (e.g., Avalanches, Cloud Burst)", type: "text", placeholder: "Specify hazard details..." },
      
      { id: "c2_floods_frequency", label: "Floods - Frequency", type: "option", options: HYDRO_FREQUENCY_SCALE, required: true },
      { id: "c2_rainfall_frequency", label: "Heavy Rainfall/Storm Surge - Frequency", type: "option", options: HYDRO_FREQUENCY_SCALE, required: true },
      { id: "c2_erosion_frequency", label: "River Erosion - Frequency", type: "option", options: HYDRO_FREQUENCY_SCALE, required: true },
      { id: "c2_heatwave_frequency", label: "Heat Wave - Frequency", type: "option", options: HYDRO_FREQUENCY_SCALE, required: true },
      { id: "c2_cyclone_frequency", label: "Cyclone/Storm - Frequency", type: "option", options: HYDRO_FREQUENCY_SCALE, required: true },
      { id: "c2_other_frequency", label: "Other Hydro-Meteorological Hazards - Frequency", type: "option", options: HYDRO_FREQUENCY_SCALE, required: false },
      
      { id: "c2_last_flood_date", label: "Last Flood Occurrence", type: "text", placeholder: "DD-MM-YYYY", required: false },
      { id: "c2_inundation_details", label: "Inundation depth/duration", type: "text", placeholder: "e.g., 2 meters / 3 days" },
      { id: "c2_distance_river", label: "Distance to river", type: "text", placeholder: "e.g., 500 meters" },
      { id: "c2_erosion_risk", label: "Erosion Risk Present?", type: "option", options: ["Yes", "No"], required: true },
      { id: "c2_heatwave_duration", label: "Heat Wave Duration", type: "text", placeholder: "Average length of occurrence..." },
      { id: "c2_cyclone_seasonal", label: "Cyclone Seasonal Occurrence?", type: "option", options: ["Yes", "No"], required: true }
    ]
  },
  {
    id: 4,
    title: "1.3 Environmental & Biological Hazards",
    description: "Assessment of contagion, vector risks, contamination, and pollution.",
    fields: [
      { id: "c3_epidemic_severity", label: "Epidemic/Pandemic Risk - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c3_vector_severity", label: "Vector-Borne Diseases (malaria, dengue, etc.) - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c3_water_severity", label: "Water Contamination - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c3_air_severity", label: "Air Pollution - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c3_bites_severity", label: "Snake/Animal Bite Incidents - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c3_other_severity", label: "Other Environmental Hazards - Severity Level", type: "option", options: SEVERITY_SCALE, required: false },
      { id: "c3_other_specify", label: "If Other, specify Environmental & Biological Hazard", type: "text", placeholder: "Specify here..." },
      
      { id: "c3_risk_type", label: "Type of Risk / Affected Endemic Species", type: "text", placeholder: "Detail endemic vulnerability..." },
      { id: "c3_water_source", label: "Water Contamination Source", type: "text", placeholder: "e.g., agricultural runoff, industrial sewage" },
      { id: "c3_air_source", label: "Air Pollution Sources", type: "text", placeholder: "e.g., vehicular traffic, local factories" },
      { id: "c3_bites_frequency", label: "Animal Bites Frequency Details", type: "text", placeholder: "e.g., high during monsoon seasons" }
    ]
  },
  {
    id: 5,
    title: "1.4 Technological & Chemical Hazards",
    description: "Infrastructure safety, proximity to hazardous production, and structural exposures.",
    fields: [
      { id: "c4_accidents_severity", label: "Industrial Accidents/Spills - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c4_hazmat_severity", label: "Hazardous Material Transportation - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c4_fire_severity", label: "Fire Risk (external) - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c4_explosions_severity", label: "Explosions - Severity Level", type: "option", options: SEVERITY_SCALE, required: true },
      { id: "c4_other_severity", label: "Other Industrial Hazards - Severity Level", type: "option", options: SEVERITY_SCALE, required: false },
      { id: "c4_other_specify", label: "If Other, specify Industrial Hazard", type: "text", placeholder: "Describe risk..." },
      
      { id: "c4_refinery_proximity", label: "Proximity to refineries/industries (in KM)", type: "text", placeholder: "e.g., 4.5 km" },
      { id: "c4_facility_routes", label: "Routes to Facility / Surrounding Structures", type: "text", placeholder: "Describe layout access paths..." },
      { id: "c4_haz_site_proximity", label: "Proximity to Hazardous Site (in KM)", type: "text", placeholder: "Distance directly to site core..." }
    ]
  },
  {
    id: 6,
    title: "1.5 Social & Anthropogenic Hazards",
    description: "Demographic risk profiling, civil security items, and structural events.",
    fields: [
      { id: "c5_civil_unrest_freq", label: "Civil Unrests / Armed Conflict - Frequency", type: "option", options: SOCIAL_FREQUENCY_SCALE, required: true },
      { id: "c5_displacement_freq", label: "Displaced Population - Frequency", type: "option", options: SOCIAL_FREQUENCY_SCALE, required: true },
      { id: "c5_gatherings_freq", label: "Mass Gatherings - Frequency", type: "option", options: SOCIAL_FREQUENCY_SCALE, required: true },
      { id: "c5_other_freq", label: "Others - Frequency", type: "option", options: SOCIAL_FREQUENCY_SCALE, required: false },
      { id: "c5_other_specify", label: "If Other, specify Anthropogenic Hazard", type: "text", placeholder: "Specify here..." },
      
      { id: "c5_unrest_history", label: "History of Civil Unrest", type: "text", placeholder: "Note notable timeline dates or actions..." },
      { id: "c5_displacement_impact", label: "Displacement cause & impact on Facility", type: "textarea", placeholder: "Describe potential security or facility logistical strain..." },
      { id: "c5_gathering_proximity", label: "Proximity of Gathering (in KM)", type: "text", placeholder: "e.g., 2 km" },
      { id: "c5_gathering_pattern", label: "Frequency Pattern of Gathering Events", type: "option", options: ["Frequent", "Occasional", "Once a while"], required: true }
    ]
  },
  {
    id: 7,
    title: "1.6 Proximity Matrix & Demographics",
    description: "Rate proximity scales to critical community features or vulnerable zones.",
    fields: [
      { id: "c6_village_dist", label: "Proximity to Village / Settlement", type: "option", options: PROXIMITY_SCALE, required: true },
      { id: "c6_pop_density", label: "Population Density details", type: "text", placeholder: "e.g., High, sparse, numbers per sq km..." },
      
      { id: "c6_school_dist", label: "Proximity to School / Community Center (Potential Shelter)", type: "option", options: PROXIMITY_SCALE, required: true },
      { id: "c6_school_capacity", label: "Shelter / Center Capacity", type: "text", placeholder: "Estimated occupants..." },
      
      { id: "c6_emergency_dist", label: "Proximity to Police / Fire Station", type: "option", options: PROXIMITY_SCALE, required: true },
      { id: "c6_response_time", label: "Estimated First Responder Response Time", type: "text", placeholder: "e.g., 15 mins" },
      
      { id: "c6_hub_dist", label: "Proximity to Major Transportation Hub", type: "option", options: PROXIMITY_SCALE, required: true },
      { id: "c6_hub_mode", label: "Primary Mode of Hub Transportation", type: "text", placeholder: "e.g., Rail, Highway, Bus Depot" },
      
      { id: "c6_haz_facility_dist", label: "Proximity to Hazardous Facility (Landfill/Refinery/Factory)", type: "option", options: PROXIMITY_SCALE, required: true },
      { id: "c6_haz_facility_type", label: "Hazardous Facility Risk Type", type: "text", placeholder: "Chemical storage, heavy manufacturing..." },
      
      { id: "c6_water_body_dist", label: "Proximity to River / Water Body", type: "option", options: PROXIMITY_SCALE, required: true },
      { id: "c6_flood_risk_rating", label: "Evaluated Risk of Flooding text details", type: "text", placeholder: "Summarize water containment vulnerabilities..." }
    ]
  },
  {
    id: 8,
    title: "2.1 Physical Infrastructure & Building Safety",
    description: "Assessment of building characteristics, construction metrics, structural safety, and risk scores.",
    fields: [
      { id: "d1_year_of_construction", label: "Year of Construction", type: "text", placeholder: "e.g., 1998" },
      { id: "d1_structural_assessment", label: "Structural Assessment Notes", type: "textarea", placeholder: "Summary of foundation, load-bearing walls, structural integrity..." },
      { id: "d1_last_maintenance", label: "Last Maintenance Date", type: "text", placeholder: "DD-MM-YYYY", required: true },
      { id: "d1_type_of_damage", label: "Type of Damage (if any visible)", type: "text", placeholder: "e.g., Cracks in masonry, water seepage..." },
      { id: "d1_duration_of_repair", label: "Duration of Repair (if applicable)", type: "text", placeholder: "e.g., 3 months" },
      
      // Building Scores (Mapped directly to your 1-5 keys)
      { id: "d1_age_score", label: "Age of Building Score", type: "option", options: BUILDING_AGE_SCALE, required: true },
      { id: "d1_quality_score", label: "Construction Quality Score", type: "option", options: BUILDING_QUALITY_SCALE, required: true },
      { id: "d1_maintenance_score", label: "Maintenance & Retrofitting Frequency Score", type: "option", options: BUILDING_MAINTENANCE_SCALE, required: true },
      { id: "d1_past_damage_score", label: "Past Damage from Disasters Score", type: "option", options: BUILDING_PAST_DAMAGE_SCALE, required: true },
      { id: "d1_repair_quality_score", label: "Post-Disaster Repair Quality Score", type: "option", options: BUILDING_REPAIR_QUALITY_SCALE, required: true }
    ]
  },
  {
    id: 9,
    title: "2.2 Evacuation & Safety Routes",
    description: "Assessment of safety pathways, accessibility infrastructure, and logistical points.",
    fields: [
      { id: "d2_evac_routes_score", label: "Evacuation Routes Indicators", type: "option", options: D2_EVAC_ROUTES_SCALE, required: true },
      { id: "d2_assembly_points_score", label: "Evacuation Assembly Points Status", type: "option", options: D2_ASSEMBLY_POINTS_SCALE, required: true },
      { id: "d2_signage_score", label: "Exit Signage & Lighting Quality", type: "option", options: D2_SIGNAGE_SCALE, required: true },
      { id: "d2_triage_area_score", label: "Triage/Decontamination Areas Designation", type: "option", options: D2_TRIAGE_AREA_SCALE, required: true },
      
      { id: "d2_places_assembly", label: "Location of Places of Assembly points", type: "text", placeholder: "e.g., Open courtyard North, main parking lot" },
      { id: "d2_num_exits", label: "Number of emergency exits", type: "text", placeholder: "e.g., 4 structural exits" },
      { id: "d2_capacity", label: "Total Capacity (in Numbers)", type: "text", placeholder: "Max occupancy total..." },
      
      // Accessibility Logistics Checklist Options (Add 'checkbox' rendering to MultiStepForm.tsx if desired)
      { id: "d2_emergency_lighting", label: "Emergency Infrastructure Present (Select All That Apply)", type: "option", options: ["Emergency Lighting", "Lift Integration", "Access Ramp", "Tactile Path Available"] },
      { id: "d2_triage_location", label: "Location of Safe Area for Triage Development", type: "text", placeholder: "Specify exact layout location..." }
    ]
  },
  {
    id: 10,
    title: "2.3 Hospital Capacity & Surge Capacity",
    description: "Mapping of emergency contingency layouts and structural backup space parameters.",
    fields: [
      { id: "d3_isolation_capacity", label: "Isolation/Quarantine Capacity Parameters", type: "text", placeholder: "Available surge beds or specialized room allocations..." },
      
      // Contingency Space 1
      { id: "d3_space1_name", label: "Additional Space 1 for Emergency Use", type: "text", placeholder: "e.g., Conference Room, Gymnasium, Abandoned Ward" },
      { id: "d3_space1_area", label: "Space 1 Area (in m²)", type: "text", placeholder: "e.g., 150" },
      { id: "d3_space1_utilities", label: "Space 1 Active Utilities (Select All That Apply)", type: "option", options: ["Water Access", "Backup Power", "Phone/Comm Lines"] },
      
      // Contingency Space 2
      { id: "d3_space2_name", label: "Additional Space 2 for Emergency Use", type: "text", placeholder: "e.g., Secondary cafeteria, training hall" },
      { id: "d3_space2_area", label: "Space 2 Area (in m²)", type: "text", placeholder: "e.g., 85" },
      { id: "d3_space2_utilities", label: "Space 2 Active Utilities (Select All That Apply)", type: "option", options: ["Water Access", "Backup Power", "Phone/Comm Lines"] }
    ]
  },
  {
    id: 11,
    title: "3.1 Facility Inspection & Maintenance",
    description: "Assessment of maintenance scheduling, recent testing pipelines, and historical validation records.",
    fields: [
      { id: "e1_inspection_freq_score", label: "Facility Inspection Frequency Score", type: "option", options: E1_INSPECTION_FREQ_SCALE, required: true },
      { id: "e1_equipment_maint_score", label: "Equipment Maintenance Schedule Score", type: "option", options: E1_EQUIP_MAINT_SCALE, required: true },
      { id: "e1_system_testing_score", label: "Critical System Testing Score", type: "option", options: E1_SYSTEM_TEST_SCALE, required: true },
      { id: "e1_last_inspection_date", label: "Last Inspection Date", type: "text", placeholder: "DD-MM-YYYY", required: true },
      { id: "e1_maintenance_record_notes", label: "Maintenance Record Details", type: "textarea", placeholder: "Log notes, omissions, structural errors..." },
      { id: "e1_systems_tested", label: "Systems Tested & Operational (Select All That Apply)", type: "option", options: ["Water Infrastructure", "Fuel Systems", "Comms Arrays"] }
    ]
  },
  {
    id: 12,
    title: "3.2 Emergency Supplies & Resources (72-Hour Requirement) - Part 1",
    description: "Rate availability of 72-hour emergency baseline stockpiles (1=Not available, 2=Critically low, 3=Limited, 4=Adequate, 5=Available & fully stocked).",
    fields: [
      { id: "e2_water_stock_score", label: "Water Availability Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "e2_fuel_stock_score", label: "Fuel / Diesel Availability Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "e2_electricity_stock_score", label: "Electricity / Generator Backup Availability Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "e2_med_gases_stock_score", label: "Medical Gases (O2, Vacuum) Availability Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "e2_medicines_stock_score", label: "Essential Medicine Stock Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      
      { id: "e2_water_quantity", label: "Water Quantity (Liters)", type: "text", placeholder: "e.g., 5000" },
      { id: "e2_water_expiry_management", label: "Water Expiry Management / Rotation Protocol", type: "text", placeholder: "Describe testing or tank cycle..." },
      { id: "e2_water_location", label: "Water Storage Structural Location", type: "text", placeholder: "e.g., Underground main cistern, North tower" },
      
      { id: "e2_fuel_quantity", label: "Fuel/Diesel Quantity (Liters)", type: "text", placeholder: "e.g., 1200" },
      { id: "e2_fuel_expiry_management", label: "Fuel Expiry Management / Treatment", type: "text", placeholder: "Stabilizer dates or filtering rules..." },
      { id: "e2_generator_functional", label: "Is the Backup Generator fully functional?", type: "option", options: ["Yes", "No"], required: true },
      { id: "e2_generator_capacity", label: "Generator Electric Building Capacity (kW)", type: "text", placeholder: "e.g., 250 kW" },
      { id: "e2_fuel_duration_hrs", label: "Fuel Duration under load (Hours)", type: "text", placeholder: "e.g., 48" },
      { id: "e2_generator_maintenance", label: "Generator Maintenance Details", type: "text", placeholder: "Recent load banking or oil logs..." }
    ]
  },
  {
    id: 13,
    title: "3.2 Emergency Supplies & Resources (72-Hour Requirement) - Part 2",
    description: "Assessment of medical gases, core consumables, vehicles, and critical response infrastructure.",
    fields: [
      { id: "e2_food_stock_score", label: "Food and Nutrition Availability Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "e2_equipment_stock_score", label: "Medical Equipment Stock Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "e2_ambulances_stock_score", label: "Ambulances Readiness Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "e2_comms_stock_score", label: "Communication Equipment Availability Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "e2_fire_stock_score", label: "Fire Safety Equipment Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },

      { id: "e2_med_gases_duration", label: "Medical Gases (O₂, Vacuum) Duration in Hours", type: "text", placeholder: "Operational duration..." },
      { id: "e2_med_gases_expiry", label: "Medical Gases Expiry Management", type: "text", placeholder: "Inspection standards..." },
      { id: "e2_med_gases_backup", label: "Number of Backup Cylinders available", type: "text", placeholder: "e.g., 15 cylinders" },

      { id: "e2_medicines_72hr", label: "Essential Medicines 72-hr stock verified?", type: "option", options: ["Yes", "No"] },
      { id: "e2_medicines_expiry", label: "Medicines Expiry Management Process", type: "text", placeholder: "FEFO protocol implementation..." },
      { id: "e2_medicines_procurement", label: "Emergency Procurement Plan Summary", type: "text", placeholder: "Supplier agreements..." },

      { id: "e2_food_72hr", label: "Food & Nutrition 72-hr stock present?", type: "option", options: ["Yes", "No"] },
      { id: "e2_food_expiry", label: "Food Expiry Management / Rotation details", type: "text", placeholder: "Dry ration shelf-life tracks..." },
      { id: "e2_food_rations", label: "Emergency Rations Description", type: "text", placeholder: "e.g., MREs, non-perishables" },

      { id: "e2_med_equipment_key", label: "Key Medical Equipment Items Stocked", type: "textarea", placeholder: "List vital active equipment on site..." },
      { id: "e2_backup_ventilators", label: "Backup Ventilators (Count)", type: "text", placeholder: "e.g., 4" },

      { id: "e2_ambulances_functional", label: "Functional Ambulances (Count)", type: "text", placeholder: "e.g., 2" },
      { id: "e2_ambulances_fuel", label: "Fuel Reserve for Ambulance (L)", type: "text", placeholder: "e.g., 100 Liters" },
      { id: "e2_ambulances_maint", label: "Ambulance Maintenance logs status", type: "text", placeholder: "Service updates..." },

      { id: "e2_comms_channels", label: "Active Communication Equipment (Select All)", type: "option", options: ["Telephone lines", "2-way radio", "Internet connection", "Backup Power Source Dedicated"] },
      { id: "e2_fire_equipment", label: "Fire Safety Equipment Installed (Select All)", type: "option", options: ["Extinguishers", "Hydrants System", "Alarm Array"] },
      { id: "e2_fire_last_inspection", label: "Fire Equipment Last Inspection Date", type: "text", placeholder: "DD-MM-YYYY" }
    ]
  },
  {
    id: 14,
    title: "3.3 Environmental Health & Hygiene Systems",
    description: "Evaluating metrics regarding structural waste safety, contamination containment, and hygiene management.",
    fields: [
      { id: "e3_wash_score", label: "Water, Sanitation & Hygiene (WASH) Status", type: "option", options: E3_WASH_SCALE, required: true },
      { id: "e3_waste_score", label: "Medical Waste Management Status", type: "option", options: E3_WASTE_SCALE, required: true },
      { id: "e3_hazmat_score", label: "Hazardous Material Handling Frequency Status", type: "option", options: E3_HAZMAT_SCALE, required: true },
      { id: "e3_vector_score", label: "Vector Control Status", type: "option", options: E3_VECTOR_SCALE, required: true },
      { id: "e3_environmental_score", label: "Environmental Protection Practices Rating", type: "option", options: E3_ENV_SCALE, required: true },
      { 
        id: "e3_food_safety_score", 
        label: "Food Safety Strategy Rating", 
        type: "option", 
        options: ["1 (Very low)", "2 (Low)", "3 (Moderate)", "4 (High)", "5 (Well-executed plan)"], 
        required: true 
      },
      
      { id: "e3_wash_toilet_capacity", label: "WASH: Toilet Capacity Parameters", type: "text", placeholder: "e.g., 1 toilet per 15 beds" },
      { id: "e3_wash_handwashing", label: "WASH: Handwashing Stations Count / Description", type: "text", placeholder: "Functional units count..." },
      { id: "e3_wash_water_testing", label: "WASH: Water Quality Testing Frequency", type: "text", placeholder: "e.g., Monthly laboratory tests" },
      
      { id: "e3_waste_3bucket", label: "Medical Waste: Is the 3-bucket system used?", type: "option", options: ["Yes", "No"], required: true },
      { id: "e3_waste_treatment", label: "Medical Waste: Waste Treatment methods", type: "text", placeholder: "e.g., Incineration, deep burial pit" },
      
      { id: "e3_hazmat_chemical_storage", label: "Hazardous Material: Chemical Storage Safety Description", type: "text", placeholder: "Ventilation, structural lock specs..." },
      { id: "e3_vector_fogging_freq", label: "Vector Control: Fogging/IRS Frequency", type: "text", placeholder: "e.g., Twice every monsoon cycle" },
      { id: "e3_env_awareness_programs", label: "Environmental Practices: Awareness Programs (Times/Year)", type: "text", placeholder: "e.g., 4" },
      { id: "e3_food_poisoning_incidents", label: "Food Safety: Food Poisoning Incidents (Past 12 Months)", type: "text", placeholder: "e.g., 0" }
    ]
  },
  {
    id: 15,
    title: "4.1 Staffing & Demographics",
    description: "Facility human resource baseline capacities and normal vs. emergency absenteeism parameters.",
    fields: [
      { id: "f1_total_staff_count", label: "Total number of staff in the facility", type: "text", placeholder: "e.g., 150", required: true },
      
      { id: "f1_doctors_count", label: "Doctors (Headcount)", type: "text", placeholder: "e.g., 20" },
      { id: "f1_doctors_percent", label: "Doctors (% of Total Staff)", type: "text", placeholder: "e.g., 13%" },
      
      { id: "f1_nurses_count", label: "Nurses (Headcount)", type: "text", placeholder: "e.g., 60" },
      { id: "f1_nurses_percent", label: "Nurses (% of Total Staff)", type: "text", placeholder: "e.g., 40%" },
      
      { id: "f1_paramedics_count", label: "Paramedics/Technicians (Headcount)", type: "text", placeholder: "e.g., 30" },
      { id: "f1_paramedics_percent", label: "Paramedics/Technicians (% of Total Staff)", type: "text", placeholder: "e.g., 20%" },
      
      { id: "f1_support_count", label: "Support Staff (Headcount)", type: "text", placeholder: "e.g., 25" },
      { id: "f1_support_percent", label: "Support Staff (% of Total Staff)", type: "text", placeholder: "e.g., 17%" },
      
      { id: "f1_admin_count", label: "Administrative Staff (Headcount)", type: "text", placeholder: "e.g., 15" },
      { id: "f1_admin_percent", label: "Administrative Staff (% of Total Staff)", type: "text", placeholder: "e.g., 10%" },
      
      { id: "f1_absenteeism_normal", label: "Absenteeism during normal days (%)", type: "text", placeholder: "e.g., 5%" },
      { id: "f1_absenteeism_disaster", label: "Anticipated absenteeism during disaster (%)", type: "text", placeholder: "e.g., 25%" }
    ]
  },
  {
    id: 16,
    title: "4.2 Disaster Awareness, Training & Drills - Setup",
    description: "Assessment of staff institutional knowledge pipeline, drill timelines, and plan dissemination.",
    fields: [
      { id: "f2_knowledge_level_score", label: "Disaster Knowledge Level Staff Awareness Score", type: "option", options: F2_KNOWLEDGE_LEVEL_SCALE, required: true },
      { id: "f2_assessment_method", label: "Knowledge Assessment Method Description", type: "text", placeholder: "e.g., Annual written test, verbal pop-quiz" },
      { id: "f2_training_frequency", label: "Training Frequency", type: "text", placeholder: "e.g., Semi-annually" },
      { id: "f2_last_training_date", label: "Last Training Date", type: "text", placeholder: "DD-MM-YYYY" },
      { id: "f2_training_content", label: "Training Content Summary", type: "textarea", placeholder: "Core curriculum items covered..." },
      { id: "f2_training_participation", label: "Training Participation / Regular Participants Details", type: "text", placeholder: "Which cadres attend regularly..." },
      
      { id: "f2_last_drill_date", label: "Last Emergency Preparedness Drill Date", type: "text", placeholder: "DD-MM-YYYY" },
      { id: "f2_plan_dissemination_types", label: "Disaster Plan Dissemination Categories (Select All)", type: "option", options: ["Earthquake Protocol", "Flood Plan", "Fire Evacuation", "Mass Casualty Incident (MCI)", "Other Disseminations"] },
      { id: "f2_plan_format", label: "Dissemination Format Structure", type: "text", placeholder: "e.g., Printed booklets, intranet portal docs" },
      
      { id: "f2_drill_frequency", label: "Drill Execution Frequency Pattern", type: "option", options: F2_DRILL_FREQ_SCALE, required: true },
      { id: "f2_planned_schedule", label: "Next Planned Drill Schedule Date/Notes", type: "text", placeholder: "e.g., Q3 October Exercise" },
      { id: "f2_drill_duration", label: "Average Drill Duration", type: "text", placeholder: "e.g., 2 hours" },
      { id: "f2_real_time_participants", label: "Real Time Exercise Active Participants (Select All)", type: "option", options: ["Internal Staff", "Local Community Members", "External Agencies (Fire/Police)", "Media Reps"] },
      { id: "f2_drill_attendance_percent", label: "Average Drill Attendance Rate (%)", type: "text", placeholder: "e.g., 85%" }
    ]
  },
  {
    id: 17,
    title: "4.2 Drills Evaluation & Debriefing Metrics",
    description: "Rate the volume or severity of issues found during structural facility drills (1=Critical Issues, 5=Zero Issues / Flawless Process).",
    fields: [
      { id: "f2_issue_manpower", label: "Manpower / Staffing Issues Level", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f2_issue_materials", label: "Materials / Emergency Supplies Omissions Level", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f2_issue_training_gaps", label: "Identified Employee Training Gaps Severity", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f2_issue_process", label: "Process / Operational Procedure Structural Logjams", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f2_issue_procurement", label: "Procurement / Pipeline Restock Snags Level", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      
      { id: "f2_debriefing_status", label: "Debriefing & Post-Drill Improvement Operational Level", type: "option", options: F2_DEBRIEFING_STATUS_SCALE, required: true },
      { id: "f2_debriefing_documentation", label: "Active Debriefing Records Available (Select All)", type: "option", options: ["Minutes of Meeting Available", "Post-Drill Report Issued"] }
    ]
  },
  {
    id: 18,
    title: "4.3 Disaster Preparedness Skills Assessment - Core Skills",
    description: "Indicate proportion of staff effectively trained (Scale: 1=<20%, 2=21-40%, 3=41-60%, 4=61-80%, 5=>80%).",
    fields: [
      // CPR / BLS
      { id: "f3_cpr_trained_score", label: "CPR / BLS - Trained Staff Ratio Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f3_cpr_last_training", label: "CPR / BLS: Last Training Date", type: "text", placeholder: "DD-MM-YYYY" },
      { id: "f3_cpr_certified", label: "CPR / BLS: Valid Certification Standard Active?", type: "option", options: ["Yes", "No"] },
      { id: "f3_cpr_course_details", label: "CPR / BLS: Registered Course Type", type: "text", placeholder: "e.g., AHA Certified BLS Provider" },

      // First Aid
      { id: "f3_first_aid_trained_score", label: "First Aid - Trained Staff Ratio Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f3_first_aid_last_training", label: "First Aid: Last Training Date", type: "text", placeholder: "DD-MM-YYYY" },
      { id: "f3_first_aid_certified", label: "First Aid: Valid Certification Active?", type: "option", options: ["Yes", "No"] },
      { id: "f3_first_aid_course_details", label: "First Aid: Registered Course Type", type: "text", placeholder: "e.g., Red Cross Standard First Aid" },

      // Fire Safety
      { id: "f3_fire_safety_trained_score", label: "Fire Safety & Extinguisher Use - Trained Staff Ratio Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f3_fire_safety_last_training", label: "Fire Safety: Last Training Date", type: "text", placeholder: "DD-MM-YYYY" },
      { id: "f3_fire_safety_certified", label: "Fire Safety: Valid Certification Active?", type: "option", options: ["Yes", "No"] },
      { id: "f3_fire_safety_drills_per_year", label: "Fire Safety: Live Drills Executed (Times / Year)", type: "text", placeholder: "e.g., 2" },

      // Triage & Mass Casualty
      { id: "f3_triage_trained_score", label: "Triage & Mass Casualty Management - Trained Staff Ratio Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f3_triage_last_training", label: "Triage Management: Last Training Date", type: "text", placeholder: "DD-MM-YYYY" },
      { id: "f3_triage_certified", label: "Triage Management: Valid Certification Active?", type: "option", options: ["Yes", "No"] },
      { id: "f3_triage_protocol_used", label: "Triage Management: Specific Protocol Enforced", type: "text", placeholder: "e.g., START / JumpSTART System" }
    ]
  },
  {
    id: 19,
    title: "4.3 Disaster Preparedness Skills Assessment - Specialized Containment",
    description: "Indicate proportion of staff effectively trained (Scale: 1=<20%, 2=21-40%, 3=41-60%, 4=61-80%, 5=>80%).",
    fields: [
      // Isolation & Infection Control
      { id: "f3_isolation_trained_score", label: "Isolation & Infection Control - Trained Staff Ratio Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f3_isolation_last_training", label: "Infection Control: Last Training Date", type: "text", placeholder: "DD-MM-YYYY" },
      { id: "f3_isolation_certified", label: "Infection Control: Valid Certification Active?", type: "option", options: ["Yes", "No"] },
      { id: "f3_isolation_ppe_status", label: "Infection Control: General PPE Availability status", type: "text", placeholder: "Full containment stockpile notes..." },

      // Hazmat Decontamination
      { id: "f3_hazmat_trained_score", label: "Hazmat / Chemical Decontamination - Trained Staff Ratio Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f3_hazmat_last_training", label: "Hazmat Decon: Last Training Date", type: "text", placeholder: "DD-MM-YYYY" },
      { id: "f3_hazmat_certified", label: "Hazmat Decon: Valid Certification Active?", type: "option", options: ["Yes", "No"] },
      { id: "f3_hazmat_equipment_status", label: "Hazmat Decon: Operational Equipment Notes", type: "text", placeholder: "Decon showers, neutralizer supplies status..." },

      // Psychosocial Support
      { id: "f3_psycho_trained_score", label: "Psychosocial Support - Trained Staff Ratio Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f3_psycho_last_training", label: "Psychosocial Support: Last Training Date", type: "text", placeholder: "DD-MM-YYYY" },
      { id: "f3_psycho_certified", label: "Psychosocial Support: Valid Certification Active?", type: "option", options: ["Yes", "No"] },
      { id: "f3_psycho_scope", label: "Psychosocial Support: General Training Scope Boundaries", type: "text", placeholder: "Crisis counseling, psychological first aid bounds..." },

      // Swimming / Water Safety
      { id: "f3_swimming_trained_score", label: "Swimming / Water Safety - Trained Staff Ratio Score", type: "option", options: ["1", "2", "3", "4", "5"], required: true },
      { id: "f3_swimming_last_training", label: "Water Safety: Last Training Date", type: "text", placeholder: "DD-MM-YYYY" },
      { id: "f3_swimming_certified", label: "Water Safety: Valid Certification Active?", type: "option", options: ["Yes", "No"] },
      { id: "f3_swimming_relevance", label: "Water Safety: Is this skill high relevance? (Facility is flood-prone)", type: "option", options: ["Yes", "No"] }
    ]
  },
  {
    id: 20,
    title: "4.4 Staff Incentives & Motivation During Disasters",
    description: "Assessment of organizational workforce support policy parameters during active hazard events.",
    fields: [
      { id: "f4_incentives_score", label: "Disaster Duty Incentives Scale", type: "option", options: F4_INCENTIVES_SCALE, required: true },
      { id: "f4_leave_provisions_score", label: "Leave & Rest Provisions Structural Flexibility", type: "option", options: F4_LEAVE_PROVISIONS_SCALE, required: true },
      { id: "f4_psychological_support_score", label: "Psychological Support availability metrics for staff", type: "option", options: F4_PSYCHO_SUPPORT_SCALE, required: true },
      { id: "f4_policy_notes", label: "Summary of Written Incentive/Support Policies", type: "textarea", placeholder: "Reference active HR manual codes or updates..." },
      { id: "f4_rotation_planned", label: "Is a formal shift rotation protocol planned for emergencies?", type: "option", options: ["Yes, structured rotations defined", "No, schedule is ad-hoc"] },
      { id: "f4_counselor_availability", label: "On-site or On-call Professional Counselor availability status", type: "option", options: ["Immediate Access (On-site)", "On-Call / Referral Network", "Unavailable"] }
    ]
  },{
    id: 21,
    title: "5.1 Hospital Disaster Committee & Governance",
    description: "Assessment of administrative establishment frameworks, role tracking, and stakeholder coordination pipelines.",
    fields: [
      { id: "g1_formal_establishment", label: "Is the Hospital Disaster Committee formally established?", type: "option", options: ["Yes, formal active committee", "No active formal committee"], required: true },
      { id: "g1_tor_document", label: "Terms of Reference (ToR) document available?", type: "option", options: ["Yes, signed and published", "Draft phase", "No document available"] },
      
      { 
        id: "g1_committee_composition", 
        label: "Active Committee Composition Representatives (Select All)", 
        type: "option", 
        options: [
          "Medical Superintendent", 
          "Safety Officer", 
          "Matron / Nursing Head", 
          "Pharmacist Rep", 
          "Radiologist Rep", 
          "Administration Head", 
          "General Staff Representative", 
          "Local Community Representative"
        ] 
      },
      
      { id: "g1_designated_coordinator", label: "Designated Disaster Coordinator Name/Role", type: "text", placeholder: "e.g., Dr. Jane Smith (Safety Officer)" },
      { id: "g1_job_profile", label: "Coordinator Job Profile Integration Notes", type: "text", placeholder: "Summary of structural emergency tasks..." },
      { id: "g1_district_dm_coordination", label: "Coordination protocol with District DM Authority", type: "text", placeholder: "Describe liaison or channel system..." },
      { id: "g1_committee_meeting_freq", label: "Committee Regular Meeting Frequency", type: "text", placeholder: "e.g., Bi-monthly, quarterly" },
      
      { id: "g1_stakeholder_engagement", label: "Active Stakeholder Engagement Regular Contact (Select All)", type: "option", options: ["Health Officials", "NGOs / Civil Society", "Local Government Units", "Police / Fire Services", "Community Leaders"] },
      { id: "g1_stakeholder_meeting_freq", label: "Joint Stakeholder Coordination Meeting Frequency", type: "text", placeholder: "e.g., Semi-annually" }
    ]
  },
  {
    id: 22,
    title: "5.2 Incident Command Centre (ICC) Capabilities",
    description: "Rate the structural and technical infrastructure items dedicated to the command post (Scale: 1 = Minimal/Absent, 5 = Flawless/Fully Integrated).",
    fields: [
      { 
        id: "g2_space_designation_score", 
        label: "Space Designation Status", 
        type: "option", 
        options: ["1 (Not assigned)", "2 (Assigned but not equipped)", "3 (Equipped)", "4 (Functional)", "5 (Fully operational with alternatives)"], 
        required: true 
      },
      { 
        id: "g2_physical_security_score", 
        label: "Physical Security Protection Rating", 
        type: "option", 
        options: ["1 (Not safe)", "2 (Minimal security)", "3 (Moderate controls)", "4 (Well-protected)", "5 (Safe, accessible, protected)"], 
        required: true 
      },
      { 
        id: "g2_comms_equipment_score", 
        label: "Communications Equipment Readiness", 
        type: "option", 
        options: ["1 (Absent)", "2 (Incomplete toolsets)", "3 (Present)", "4 (Tested recently)", "5 (All alternative systems functional)"], 
        required: true 
      },
      { 
        id: "g2_backup_power_score", 
        label: "Backup Power & Lighting Reliability", 
        type: "option", 
        options: ["1 (None)", "2 (Limited backup)", "3 (Partial coverage)", "4 (Good local load options)", "5 (24-Hour continuous backup)"], 
        required: true 
      },
      { 
        id: "g2_computer_systems_score", 
        label: "Computer Systems & Software Capacity", 
        type: "option", 
        options: ["1 (None)", "2 (Basic standalone workstations)", "3 (Moderate networking)", "4 (Advanced systems)", "5 (Fully integrated command system)"], 
        required: true 
      },
      { 
        id: "g2_telephone_directory_score", 
        label: "Emergency Telephone Directory Integrity", 
        type: "option", 
        options: ["1 (Absent)", "2 (Outdated directories)", "3 (Partial lists)", "4 (Complete lists)", "5 (Complete, current, verified routinely)"], 
        required: true 
      },
      { 
        id: "g2_supplies_furniture_score", 
        label: "Supplies & Furniture Stocking", 
        type: "option", 
        options: ["1 (Minimal)", "2 (Partial layout)", "3 (Adequate)", "4 (Good standard)", "5 (Complete: desks, chairs, water, dedicated toilets)"], 
        required: true 
      },
      
      { id: "g2_icc_location", label: "Space Designation Room / Structural Location", type: "text", placeholder: "e.g., Block B, 2nd Floor Conference Room" },
      { id: "g2_icc_distance_main", label: "Distance from main clinical building", type: "text", placeholder: "e.g., Adjacent / 50 meters" },
      { id: "g2_active_comms_channels", label: "Active Comms Infrastructure Present (Select All)", type: "option", options: ["Dedicated Telephone lines", "Functional 2-way Radios", "Independent Internet lines"] },
      { id: "g2_ups_backup_hours", label: "UPS Battery Backup Duration (Hours)", type: "text", placeholder: "e.g., 4 Hours" },
      { id: "g2_database_backup", label: "Is the patient database securely backed up off-site / cloud?", type: "option", options: ["Yes, automated live/daily sync", "No backup system present"] },
      { id: "g2_emergency_number", label: "Primary ICC Emergency Contact Line", type: "text", placeholder: "e.g., +1-555-0199" }
    ]
  },
  {
    id: 23,
    title: "5.3 Disaster Management Plans & SOPs",
    description: "Evaluating standard guidelines, response playbooks, operational colors, and field deployment logistics.",
    fields: [
      { id: "g3_sops_protocols_score", label: "SOPs & Emergency Protocols Maturity", type: "option", options: G3_SOPS_PROTOCOLS_SCALE, required: true },
      { id: "g3_disaster_codes_score", label: "Disaster Codes Execution (Color/Number System)", type: "option", options: G3_DISASTER_CODES_SCALE, required: true },
      { id: "g3_action_cards_score", label: "Staff Action Cards Deployment", type: "option", options: G3_ACTION_CARDS_SCALE, required: true },
      { id: "g3_triage_protocol_score", label: "Triage Protocol Standardization", type: "option", options: G3_TRIAGE_PROTOCOL_SCALE, required: true },
      
      { id: "g3_hdmp_version_date", label: "Hospital Disaster Management Plan (HDMP) Version Date", type: "text", placeholder: "DD-MM-YYYY", required: true },
      { id: "g3_district_alignment", label: "HDMP Integration Alignment with District/State Plans", type: "textarea", placeholder: "Describe alignment check or inter-agency hooks..." },
      { id: "g3_sops_areas_covered", label: "SOPs and Protocols Areas Covered Summary", type: "text", placeholder: "e.g., Evacuation, Decontamination, Supply Surge" },
      { id: "g3_code_definitions", label: "Disaster Codes Configuration Definitions", type: "text", placeholder: "e.g., Code Red = Fire, Code Blue = Medical Surge" },
      { id: "g3_action_cards_distribution_method", label: "Staff Action Cards Distribution Logistics", type: "text", placeholder: "e.g., Lanyards, locker inserts, mobile app view" },
      { id: "g3_prepositioned_supplies_location", label: "Pre-positioned Supplies Inventory Log Location", type: "text", placeholder: "e.g., Annex warehouse closet A" },
      { id: "g3_triage_categories_desc", label: "Triage Classifications Configuration Info", type: "text", placeholder: "Confirming standard tracks: Red, Yellow, Green, Black" }
    ]
  },
  {
    id: 24,
    title: "5.5 Mass Casualty Management Readiness",
    description: "Evaluating surge parameters, workflow control layout rules, and immediate victim documentation infrastructure.",
    fields: [
      { id: "g5_surge_planning_score", label: "Surge Capacity Planning Depth", type: "option", options: G5_SURGE_PLANNING_SCALE, required: true },
      { id: "g5_triage_setup_score", label: "Triage Physical Area Setup", type: "option", options: G5_TRIAGE_SETUP_SCALE, required: true },
      { id: "g5_casualty_flow_score", label: "Casualty Management Operational Flow", type: "option", options: G5_CASUALTY_FLOW_SCALE, required: true },
      { id: "g5_morgue_facilities_score", label: "Morgue / Mortuary Facilities Capacity Rating", type: "option", options: G5_MORGUE_FACILITIES_SCALE, required: true },
      { id: "g5_pfa_victims_score", label: "Psychological First Aid (PFA) for Victims Status", type: "option", options: G5_PFA_VICTIMS_SCALE, required: true },
      { id: "g5_family_support_score", label: "Family Support / Information System Capacity", type: "option", options: G5_FAMILY_SUPPORT_SCALE, required: true },
      
      { id: "g5_assumed_casualty_numbers", label: "Assumed Maximum Casualty Planning Numbers", type: "text", placeholder: "e.g., 50 concurrent incoming" },
      { id: "g5_triage_area_size", label: "Triage Area Setup Space Size (in m²)", type: "text", placeholder: "e.g., 120" },
      { id: "g5_morgue_capacity", label: "Morgue/Mortuary Baseline Body Capacity", type: "text", placeholder: "e.g., 10 bodies standard, 20 contingency" },
      { id: "g5_pfa_trained_count", label: "Number of Personnel actively trained in Psychological First Aid", type: "text", placeholder: "e.g., 12 staff members" },
      { id: "g5_family_comms_method", label: "Family Support/Information System Primary Communication Methods", type: "text", placeholder: "e.g., Digital display boards, dedicated SMS gateway, physical information desk" }
    ]
  },
  {
    id: 25,
    title: "6.1 Disaster Management Budget & Funds Allocation",
    description: "Tracking facility budget proportions and active financial utilization pipeline statuses.",
    fields: [
      { id: "h1_budget_preparedness", label: "Preparedness Planning Allocation (% of Total Budget)", type: "text", placeholder: "e.g., 5%" },
      { id: "h1_budget_maintenance", label: "Infrastructure Maintenance Allocation (% of Total Budget)", type: "text", placeholder: "e.g., 10%" },
      { id: "h1_budget_supplies", label: "Equipment & Supplies Stockpile Allocation (% of Total Budget)", type: "text", placeholder: "e.g., 15%" },
      { id: "h1_budget_recovery", label: "Recovery & Rehabilitation Allocation (% of Total Budget)", type: "text", placeholder: "e.g., 5%" },
      { id: "h1_budget_other", label: "Other Contingency Allocation (% of Total Budget)", type: "text", placeholder: "e.g., 2%" },
      
      { 
        id: "h1_fund_status", 
        label: "Current Status of Allocated Disaster Funds", 
        type: "option", 
        options: [
          "Fully Spent / Utilized", 
          "Partially Spent (Active Operations)", 
          "Unspent - Formal Allocation Plans Drafted", 
          "Unspent - No Immediate Deployment Plans", 
          "No Dedicated Fund Pool Available"
        ], 
        required: true 
      },
      { id: "h1_fund_status_details", label: "Detailed Fund Status Observations", type: "textarea", placeholder: "Elaborate on procurement timelines, delays, or unspent balance logic..." }
    ]
  },
  {
    id: 26,
    title: "6.2 Resource Mobilization & Historical Support",
    description: "Assessment of institutional channels and historical external provisions received during hazard events.",
    fields: [
      { 
        id: "h2_support_sources", 
        label: "Established External Mobilization Sources (Select All)", 
        type: "option", 
        options: ["National/State Government Schemes", "Non-Governmental Organizations (NGOs)", "Private Sector / Corporate CSR", "Local Community Resources"] 
      },
      { id: "h2_support_mechanisms_desc", label: "Support Mobilization Strategy Summary (Before, During, After)", type: "textarea", placeholder: "Describe standing SLAs, standard protocols, or community agreements..." },
      
      { 
        id: "h2_previous_event_support_types", 
        label: "Support Types Formally Received During Previous Hazard Events (Select All)", 
        type: "option", 
        options: ["Direct Funding / Capital Relief", "Technical Expertise / Advisory Support", "Material Donations (Supplies/Food)", "Volunteer Deployments", "Dedicated Emergency Grants"] 
      },
      { id: "h2_previous_support_details", label: "Specific Quantities or Parameters of Past Event Support", type: "textarea", placeholder: "e.g., NGO X deployed 40 volunteers; State scheme provided $10k emergency grant..." }
    ]
  },
  {
    id: 27,
    title: "6.3 Inter-Agency Collaboration Framework",
    description: "Evaluating interface metrics, communication loops, and operational outputs with cross-functional stakeholders.",
    fields: [
      { 
        id: "h3_collaboration_frequency", 
        label: "Inter-Agency Joint Session Frequency Pattern", 
        type: "option", 
        options: ["Weekly / Monitored Operations", "Monthly Routine Checks", "Quarterly Briefings", "Semi-Annually / Infrequent", "Ad-hoc / Only Post-Disaster"], 
        required: true 
      },
      { 
        id: "h3_collaboration_quality", 
        label: "Evaluated Operational Quality of Inter-Agency Channels", 
        type: "option", 
        options: [
          "5 - Flawless (Automated data pipelines & direct radio networks)", 
          "4 - Good (Regular communication loops and tested tabletop joint plans)", 
          "3 - Moderate (Functional contacts but siloed administrative operations)", 
          "2 - Poor (Ad-hoc interaction with significant coordination bottlenecks)", 
          "1 - Critical (Zero active operational links across external agencies)"
        ], 
        required: true 
      },
      { 
        id: "h3_active_liaisons", 
        label: "Active Liaison Interfaces Managed (Select All)", 
        type: "option", 
        options: ["Health Ministry / Local Public Health Officials", "Disaster Management (DM) Authority Core Team", "Local Police / Traffic Infrastructure Teams", "Fire Department Command Structures", "Civil Society / NGO Operational Working Groups"] 
      },
      { id: "h3_collaboration_notes", label: "Strategic Collaboration Bottlenecks or Observations", type: "textarea", placeholder: "Detail historical failures, radio network incompatibilities, or joint training notes..." }
    ]
  },
  {
    id: 28,
    title: "7.1 Community Disaster Awareness & Participation",
    description: "Evaluating the integration, training, and strategic plan sharing with local neighborhood community networks.",
    fields: [
      { id: "i1_meeting_frequency_score", label: "Awareness Meeting Frequency", type: "option", options: I1_MEETING_FREQ_SCALE, required: true },
      { id: "i1_meeting_attendance", label: "Average Meeting Attendance Notes", type: "text", placeholder: "e.g., ~50 community members per session" },
      
      { id: "i1_training_quality_score", label: "Training Quality for Community", type: "option", options: I1_TRAINING_QUALITY_SCALE, required: true },
      { id: "i1_training_participants", label: "Target Training Participants Cadres", type: "text", placeholder: "e.g., Youth clubs, local teachers, volunteers" },
      
      { id: "i1_participation_level_score", label: "Community Participation in DM Activities", type: "option", options: I1_PARTICIPATION_LEVEL_SCALE, required: true },
      { id: "i1_participation_activities_desc", label: "Specific Shared Activities Conducted", type: "text", placeholder: "e.g., Cleanliness drives, mock evacuation paths" },
      
      { id: "i1_plan_sharing_score", label: "Plan Sharing with Community", type: "option", options: I1_PLAN_SHARING_SCALE, required: true },
      { 
        id: "i1_sharing_formats", 
        label: "Plan Sharing Formats Distributed (Select All)", 
        type: "option", 
        options: ["Posters Displayed", "Flyers Distributed", "Videos Shared", "Townhall Meetings"] 
      },
      
      { id: "i1_cbo_support_score", label: "Support from CBOs / NGOs", type: "option", options: I1_CBO_SUPPORT_SCALE, required: true },
      { id: "i1_cbo_organizations_list", label: "Names of Supporting Organizations / CBOs", type: "text", placeholder: "List active NGOs or community clubs..." }
    ]
  },
  {
    id: 29,
    title: "7.2 Early Warning System & Notification",
    description: "Assessment of hazard information ingestion pipelines, alerts distribution speed, and testing validation routines.",
    fields: [
      { id: "i2_ews_reception_score", label: "Early Warning Reception System Buffer", type: "option", options: I2_EWS_RECEPTION_SCALE, required: true },
      { id: "i2_ews_source", label: "Primary Warning Ingestion Source", type: "text", placeholder: "e.g., National Meteorological Department, IMD alerts" },
      
      { id: "i2_ews_dissemination_score", label: "Early Warning Dissemination Infrastructure", type: "option", options: I2_EWS_DISSEMINATION_SCALE, required: true },
      
      { id: "i2_community_notification_score", label: "Community Notification System Execution", type: "option", options: I2_COMMUNITY_NOTIFICATION_SCALE, required: true },
      { id: "i2_community_notification_method", label: "Community Notification Primary Method Description", type: "text", placeholder: "e.g., Loudspeakers, WhatsApp group broadcast, local sirens" },
      
      { id: "i2_ews_testing_score", label: "EWS Testing & Drills Frequency Rating", type: "option", options: I2_EWS_TESTING_SCALE, required: true },
      { id: "i2_ews_last_test_date", label: "If Tested, Last EWS Test Date", type: "text", placeholder: "DD-MM-YYYY" }
    ]
  },
  {
    id: 30,
    title: "SECTION 8.1: STRENGTHS, GAPS & RECOMMENDATIONS",
    description: "High-level qualitative summaries and infrastructure contingency scoring.",
    fields: [
      { id: "k1_strengths_summary", label: "List 3-5 Major Strengths Identified in the Facility's Disaster Preparedness", type: "textarea", placeholder: "1. ...\n2. ...\n3. ..." },
      
      { 
        id: "k1_alternate_facilities_provision", 
        label: "Is there a provision for operating alternate facilities if the main healthcare building is damaged?", 
        type: "option", 
        options: ["Yes, formal backup location designated", "MOU in place with nearby facility", "No alternative space planned"], 
        required: true 
      },
      { id: "k1_staff_relief_camp_deployment", label: "What % of staff is typically deployed to relief camps during floods/disasters?", type: "text", placeholder: "e.g., 15%" },
      
      { 
        id: "k1_award_funding_status", 
        label: "Does your facility receive external award funding (e.g., Kayakalp, Swachh Swasthya, etc.)?", 
        type: "option", 
        options: ["Yes, regular recipient", "Received in past years", "No, never awarded"], 
        required: true 
      },
      { id: "k1_award_funding_details", label: "Details regarding Award Funding allocations (if applicable)", type: "textarea", placeholder: "Specify award type, timeline, or utilization targets..." }
    ]
  },
  {
    id: 31,
    title: "SECTION 9.1: ASSESSOR NOTES & OBSERVATIONS",
    description: "Qualitative narrative summaries, field challenges, and immediate administrative action items.",
    fields: [
      { 
        id: "l1_general_observations", 
        label: "General Observations (Narrative summary of key insights during the assessment)", 
        type: "textarea", 
        placeholder: "Enter an overall summary of the facility's disaster readiness posture..." 
      },
      { 
        id: "l1_challenges_encountered", 
        label: "Challenges Encountered During Assessment", 
        type: "textarea", 
        placeholder: "Detail any logistical blocks, data access limitations, or environmental constraints..." 
      },
      { 
        id: "l1_followup_actions", 
        label: "Follow-up Actions Required", 
        type: "textarea", 
        placeholder: "List immediate remediation checks or validation items required next..." 
      },
      { 
        id: "l1_representative_comments", 
        label: "Facility Representative Comments / Clarifications", 
        type: "textarea", 
        placeholder: "Record formal counter-notes, justifications, or explanations provided by local staff..." 
      }
    ]
  }
];

