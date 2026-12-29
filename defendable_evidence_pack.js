/* DefendAble — evidence pack order aligned with module4-evidence-workspace MATRIX */
var DefendAbleEvidencePack = (function () {

  /* Mirrors module4-evidence-workspace.html LIB + MATRIX — ATC Restrictions first */
  var LIB = {
    ops_log: { name: 'Operational delay records — Flight Details & Legislation', system: 'ops_delay_records', tier: 'K' },
    disruption_log: { name: 'Disruption data system — Disruption Record', system: 'Disruption data system', tier: 'K' },
    crew_log: { name: 'Crew scheduling system — Crew Route & FDP', system: 'Crew scheduling system', tier: 'K' },
    safety_log: { name: 'Safety reporting system — Event Records', system: 'safety_reports', tier: 'K' },
    eurocontrol: { name: 'Eurocontrol — Oplogs, Flight Data & Regulations', system: 'EUROCONTROL', tier: 'K' },
    notam: { name: 'NOTAM Records', system: 'NOTAM', tier: 'K' },
    flight_portal: { name: 'Flight planning portal — Flight Plans', system: 'flight_planning_portal', tier: 'S' },
    network_out: { name: 'Network Outlook Brief', system: 'Eurocontrol NOP', tier: 'S' },
    lido: { name: 'Flight planning system — Flight Plans & Fuel Figures', system: 'Flight planning system', tier: 'S' },
    acars_msgs: { name: 'ACARS / aircraft–ops correspondence log', system: 'acars_log', tier: 'S' },
    pax_log: { name: 'Passenger communications log (SMS / email)', system: 'pax_comms', tier: 'S' },
    duty_log: { name: 'Duty manager operational notes', system: 'duty_manager_notes', tier: 'S' },
    internal_email: { name: 'Internal Emails — Operations / Crewing', system: 'Internal mailboxes', tier: 'S' },
    flightradar: { name: 'Flightradar24 — Flight Track', system: 'Flightradar24', tier: 'S' },
    flightstats: { name: 'FlightStats — Airport Delay Data', system: 'FlightStats', tier: 'S' },
    ops_review: { name: 'Daily Ops Review', system: 'Operations', tier: 'S' },
    case_studies: { name: 'Case Studies', system: 'Reference', tier: 'W' },
    eurocontrol_w: { name: 'Eurocontrol Reference Documents', system: 'Reference', tier: 'W' },
    caa_docs: { name: 'CAA Documentation', system: 'Reference', tier: 'W' },
    ac_ops: { name: 'Aircraft Operations & Procedures', system: 'Reference', tier: 'W' },
    airport_info: { name: 'Airport Information', system: 'Reference', tier: 'W' },
    ogimet: { name: 'Ogimet — METAR & TAF Reports', system: 'Ogimet', tier: 'K' },
    met_office: { name: 'Met Office — Daily Impact Hazard Forecast', system: 'Met Office', tier: 'K' },
    airport_web: { name: 'Airport Statement / Travel Advisory', system: 'Affected airport website', tier: 'S' },
    weather_briefs: { name: 'Weather Briefs & Phenomena Guides', system: 'Reference', tier: 'W' },
    montreal_conv: { name: 'Montreal Convention — Consequential Loss Evidence', system: 'Internal legal file', tier: 'W' },
    lightning: { name: 'Lightning Maps — Strike Records', system: 'Lightning Maps', tier: 'K' },
    maint_log: { name: 'Maintenance records system — Technical Event Record', system: 'Maintenance records', tier: 'K' },
    wildfire: { name: 'EFFIS — Wildfire Map', system: 'Copernicus EFFIS', tier: 'K' },
    policies: { name: 'Airline Policies & Terms & Conditions', system: 'Reference', tier: 'W' },
    tech_docs: { name: 'Technical Reference Documents', system: 'Reference', tier: 'W' },
    witness_cases: { name: 'Witness Cases & Judgements', system: 'Reference', tier: 'W' },
    welfare_docs: { name: 'Welfare & Passenger Care Documentation', system: 'Reference', tier: 'W' },
    crew_docs: { name: 'Crew Regulatory Documents', system: 'Reference', tier: 'W' },
    overnight_docs: { name: 'Overnight Delay Documentation', system: 'Reference', tier: 'W' },
    flight_plan: { name: 'Flight Planning Documentation', system: 'Reference', tier: 'W' }
  };

  var MATRIX = {
    'ATC Restrictions': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol', 'notam'],
      S: ['flight_portal', 'network_out', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'flightradar', 'flightstats', 'ops_review'],
      W: ['case_studies', 'eurocontrol_w', 'caa_docs', 'ac_ops', 'airport_info']
    },
    'Weather': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol', 'ogimet', 'met_office', 'notam'],
      S: ['flight_portal', 'network_out', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'flightradar', 'flightstats', 'ops_review', 'airport_web'],
      W: ['case_studies', 'weather_briefs', 'eurocontrol_w', 'caa_docs', 'ac_ops', 'airport_info', 'montreal_conv']
    },
    'Airport/Runway Closure': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol', 'notam'],
      S: ['flight_portal', 'network_out', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'flightradar', 'flightstats', 'airport_web', 'ops_review'],
      W: ['case_studies', 'caa_docs', 'ac_ops', 'airport_info', 'flight_plan']
    },
    'Airport System Failure': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol'],
      S: ['flight_portal', 'network_out', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'flightradar', 'flightstats', 'airport_web', 'ops_review'],
      W: ['case_studies', 'caa_docs', 'ac_ops', 'airport_info']
    },
    'Industrial Action': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol', 'notam'],
      S: ['flight_portal', 'network_out', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'flightradar', 'airport_web', 'ops_review'],
      W: ['case_studies', 'caa_docs', 'policies', 'eurocontrol_w', 'airport_info']
    },
    'Technical Issues': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'maint_log'],
      S: ['flight_portal', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'ops_review'],
      W: ['case_studies', 'tech_docs', 'ac_ops', 'caa_docs', 'witness_cases']
    },
    'Birdstrike': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'maint_log', 'eurocontrol'],
      S: ['flight_portal', 'lido', 'acars_msgs', 'duty_log', 'internal_email', 'flightradar', 'ops_review'],
      W: ['case_studies', 'tech_docs', 'ac_ops', 'caa_docs']
    },
    'Lightning Strike': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'maint_log', 'ogimet', 'met_office', 'lightning'],
      S: ['flight_portal', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'flightradar', 'ops_review'],
      W: ['case_studies', 'weather_briefs', 'tech_docs', 'ac_ops', 'caa_docs']
    },
    'Ground Damage': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'maint_log', 'eurocontrol'],
      S: ['flight_portal', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'notam', 'internal_email', 'flightradar', 'ops_review'],
      W: ['case_studies', 'tech_docs', 'ac_ops', 'airport_info', 'caa_docs']
    },
    'Medical Emergency': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol'],
      S: ['flight_portal', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'flightradar', 'ops_review'],
      W: ['case_studies', 'caa_docs', 'ac_ops', 'welfare_docs', 'witness_cases']
    },
    'Disruptive Passenger': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol'],
      S: ['flight_portal', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'flightradar', 'ops_review'],
      W: ['case_studies', 'policies', 'caa_docs', 'welfare_docs', 'witness_cases']
    },
    'Natural Disaster': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol', 'notam', 'wildfire'],
      S: ['flight_portal', 'network_out', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'flightradar', 'ops_review'],
      W: ['case_studies', 'weather_briefs', 'caa_docs', 'ac_ops', 'airport_info']
    },
    'Security Alert': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol', 'notam'],
      S: ['flight_portal', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'flightradar', 'ops_review'],
      W: ['case_studies', 'caa_docs', 'policies', 'ac_ops', 'airport_info']
    },
    'Passenger Welfare': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol'],
      S: ['flight_portal', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'ops_review'],
      W: ['case_studies', 'welfare_docs', 'policies', 'caa_docs', 'witness_cases']
    },
    'Political Unrest': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log', 'eurocontrol', 'notam'],
      S: ['flight_portal', 'network_out', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'ops_review'],
      W: ['case_studies', 'caa_docs', 'policies', 'eurocontrol_w', 'airport_info']
    },
    'Crew Hours / Overnight Delay': {
      K: ['ops_log', 'disruption_log', 'crew_log', 'safety_log'],
      S: ['flight_portal', 'lido', 'acars_msgs', 'pax_log', 'duty_log', 'internal_email', 'ops_review'],
      W: ['overnight_docs', 'crew_docs', 'caa_docs', 'ac_ops', 'case_studies']
    }
  };

  /* Map pack libKey → legacy evidence manager id where established */
  var LIBKEY_TO_LEGACY_ID = {
    ops_log: 'OPSREC_DELAY_RECORD',
    eurocontrol: 'EUROCONTROL_CTOT',
    ogimet: 'METAR_DESTINATION',
    met_office: 'EV_MET_OFFICE',
    duty_log: 'DUTYMGR_NOTES',
    crew_log: 'CREWREC_FDP_RECORD',
    maint_log: 'MAINTREC_DEFECT_LOG',
    flightstats: 'FLIGHTSTATS_CROSSCARRIER',
    acars_msgs: 'CORRESP_ART8_OFFER',
    pax_log: 'EV_PAXCOMMS'
  };

  var LIBKEY_FINDINGS = {
    ops_log: [{ type: 'OPSREC_DELAY_CODE_81_89', description: 'Ops records delay codes 81-89' }],
    eurocontrol: [{ type: 'OPSREC_CTOT_CONFIRMED', description: 'CTOT/ATFM restriction confirmed' }],
    flightstats: [{ type: 'FLIGHTSTATS_MULTI_CARRIER_IMPACT', description: 'Cross-carrier systemic delay' }],
    disruption_log: [{ type: 'EVIDENCE_RECEIVED', description: 'Disruption record confirms ATC narrative' }],
    crew_log: [{ type: 'CREWREC_FDP_ELEVATED_BEFORE_DISRUPTION', description: 'Crew FDP context' }],
    notam: [{ type: 'EVIDENCE_RECEIVED', description: 'NOTAM corroborates airspace restriction' }],
    duty_log: [{ type: 'EVIDENCE_RECEIVED', description: 'Duty manager notes on recovery attempts' }],
    ogimet: [{ type: 'METAR_BELOW_ILS_MINIMA', description: 'Destination METAR below operating minima' }],
    met_office: [{ type: 'EVIDENCE_RECEIVED', description: 'Met Office hazard forecast corroboration' }],
    flightradar: [{ type: 'OPSREC_DIVERSION', description: 'Flight track confirms diversion path' }],
    maint_log: [{ type: 'MAINTREC_NO_PRIOR_DEFECT', description: 'Technical event record on file' }],
    safety_log: [{ type: 'EVIDENCE_RECEIVED', description: 'Safety reporting system event record' }]
  };

  var TIER_ORDER = ['K', 'S', 'W'];
  var TIER_LABEL = { K: 'Key', S: 'Secondary', W: 'Wider' };

  function libKeyToEvidenceId(libKey) {
    return LIBKEY_TO_LEGACY_ID[libKey] || ('EV_' + libKey.toUpperCase());
  }

  function getLibMeta(libKey) {
    return LIB[libKey] || { name: libKey, system: 'Unknown', tier: 'S' };
  }

  function getMatrix(disruptionType) {
    return MATRIX[disruptionType] || null;
  }

  function getOrderedLibKeys(disruptionType, tier) {
    var m = MATRIX[disruptionType];
    if (!m) return [];
    if (tier) return (m[tier] || []).slice();
    var out = [];
    TIER_ORDER.forEach(function (t) {
      (m[t] || []).forEach(function (k) { out.push(k); });
    });
    return out;
  }

  function getPackItems(disruptionType) {
    var items = [];
    var m = MATRIX[disruptionType];
    if (!m) return items;
    TIER_ORDER.forEach(function (tier) {
      (m[tier] || []).forEach(function (libKey) {
        var meta = getLibMeta(libKey);
        items.push({
          libKey: libKey,
          evidenceId: libKeyToEvidenceId(libKey),
          tier: tier,
          tierLabel: TIER_LABEL[tier],
          name: meta.name,
          system: meta.system,
          findings: LIBKEY_FINDINGS[libKey] || [{ type: 'EVIDENCE_RECEIVED', description: meta.name }]
        });
      });
    });
    return items;
  }

  function seedPackToEvidenceManager(evidenceManager, disruptionType) {
    if (!evidenceManager || !disruptionType) return [];
    var added = [];
    getPackItems(disruptionType).forEach(function (item) {
      var deps = [];
      if (item.libKey === 'eurocontrol' || item.libKey === 'crew_log' || item.libKey === 'maint_log') {
        deps = ['OPSREC_DELAY_RECORD'];
      }
      if (!evidenceManager.has(item.evidenceId)) {
        evidenceManager.addEvidence(item.evidenceId, item.name, item.system, deps, []);
        added.push(item);
      }
    });
    return added;
  }

  function isWeatherDestination(text) {
    var t = text || '';
    if (/\blvp\b|\bsnowtam|\brunway closure|\bde-ic\b/i.test(t)
      && !/\bdiversion\b|\bbelow minima\b|\bthunderstorms?\b|\barrival destination\b|\bdestination\b/i.test(t)) {
      return false;
    }
    return /\bthunderstorms?\b|\bweather\b|\bbelow minima\b|\bdiversion\b|\bsigmet\b|\bmetar\b|\bmandatory atc diversion\b/i.test(t);
  }

  function isAtcPrimary(text) {
    return /\bctot\b|\batfm\b|\beurocontrol\b|\batc restriction|\batc delay|\bnetwork.wide\b|\ball carriers\b/i.test(text || '');
  }

  function isApplicableDisruptionType(text, type) {
    if (type === 'Weather') return isWeatherDestination(text);
    if (type === 'ATC Restrictions') {
      return isAtcPrimary(text) && !isWeatherDestination(text);
    }
    return false;
  }

  function detectDisruptionType(text) {
    if (typeof DefendAbleTrees !== 'undefined') {
      return DefendAbleTrees.getDisruptionTypeForIcc(text);
    }
    if (isWeatherDestination(text)) return 'Weather';
    if (isAtcPrimary(text)) return 'ATC Restrictions';
    return null;
  }

  return {
    LIB: LIB,
    MATRIX: MATRIX,
    TIER_ORDER: TIER_ORDER,
    TIER_LABEL: TIER_LABEL,
    libKeyToEvidenceId: libKeyToEvidenceId,
    getLibMeta: getLibMeta,
    getMatrix: getMatrix,
    getOrderedLibKeys: getOrderedLibKeys,
    getPackItems: getPackItems,
    seedPackToEvidenceManager: seedPackToEvidenceManager,
    detectDisruptionType: detectDisruptionType,
    isApplicableDisruptionType: isApplicableDisruptionType,
    isWeatherDestination: isWeatherDestination,
    isAtcPrimary: isAtcPrimary
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DefendAbleEvidencePack;
}
