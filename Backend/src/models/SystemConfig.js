const mongoose = require('mongoose');

const systemConfigSchema = new mongoose.Schema({
  configId: { type: String, default: 'global_config', unique: true },
  lastUpdated: { type: Date, default: Date.now },
  updatedBy: { type: String, default: 'Admin' },

  // ============================================================
  // MODULE 1: BRAKE SYSTEM
  // ============================================================
  brakeSystem: {
    
    // 1.1 DISC BRAKE CONFIG (Refers to models/DiscBrake.js)
    discBrake: {
      // Numeric Thresholds
      minDiscThickness: { type: Number, default: 25.0 }, 
      minPadThickness: { type: Number, default: 10.0 },  
      // Note: Actuator & Slack Adjuster are functional/visual in schema, but we can store limits if needed
      
      // Actions (Failure Messages)
      actionDisc: { type: String, default: "Replace brake disc" },
      actionPad: { type: String, default: "Replace brake pad" },
      actionActuator: { type: String, default: "Replace actuator" },
      actionSlack: { type: String, default: "Adjust or replace slack adjuster" },
      actionCylinder: { type: String, default: "Repair leakage or replace seals" },
      
      // Success Messages (Optional overrides)
      successDisc: { type: String, default: "Tested" },
      successPad: { type: String, default: "Tested" }
    },

    // 1.2 PNEUMATIC SYSTEM CONFIG (Refers to models/PneumaticSystem.js)
    pneumatic: {
      // 1. Brake Pipe (BP)
      bpMin: { type: Number, default: 4.9 }, 
      bpMax: { type: Number, default: 5.1 },
      actionBp: { type: String, default: "Check regulator, hoses, end cocks" },
      successBp: { type: String, default: "Pressure 5.0 ± 0.1 kg/cm² ✅" },

      // 2. Feed Pipe (FP)
      fpMin: { type: Number, default: 5.9 }, 
      fpMax: { type: Number, default: 6.1 },
      actionFp: { type: String, default: "Check compressor and settings" },
      successFp: { type: String, default: "Pressure 6.0 ± 0.1 kg/cm² ✅" },

      // 3. BP Leakage
      maxBpLeakage: { type: Number, default: 0.1 }, 
      actionBpLeak: { type: String, default: "Inspect BP joints and hoses" },
      
      // 4. BC Leakage
      maxBcLeakage: { type: Number, default: 0.1 },
      actionBcLeak: { type: String, default: "Check seals and cylinder" },

      // 5. Relay Valve
      relayMin: { type: Number, default: 3.0 },
      relayMax: { type: Number, default: 5.0 },
      actionRelay: { type: String, default: "Service or replace relay valve" },

      // 6. Distributor Valve
      actionDistributor: { type: String, default: "Overhaul or replace" },
      
      // 7. Control Reservoir
      maxCrTime: { type: Number, default: 180 },
      actionCr: { type: String, default: "Check feed pipes and valves" },

      // 8. Emergency Brake Test
      emAppTimeMin: { type: Number, default: 3.0 },
      emAppTimeMax: { type: Number, default: 5.0 },
      actionEmApp: { type: String, default: "Check BP venting" },

      // 9. Air Reservoir
      arMin: { type: Number, default: 6.0 },
      arMax: { type: Number, default: 7.0 },
      actionAr: { type: String, default: "Check compressor, drain moisture" },

      // 10. Air Dryer
      maxDewPoint: { type: Number, default: -20 },
      actionDryer: { type: String, default: "Service dryer, replace filters" }
    },

    // 1.3 EMERGENCY BRAKE CONFIG (Refers to models/EmergencyBrake.js)
    emergency: {
      actionEbv: { type: String, default: "Service or replace EBV" },
      actionHandBrake: { type: String, default: "Adjust mechanism / replace parts" },
      actionIsoValve: { type: String, default: "Fix leaks, free handle, replace label" },
      actionCutOut: { type: String, default: "Service seals / replace components" },
      actionCoupler: { type: String, default: "Replace hoses / renew gaskets" },
      actionCable: { type: String, default: "Repair or replace cable" }
    }
  },

  // ============================================================
  // MODULE 2: BOGIE & FRAME SYSTEM
  // ============================================================
  bogieSystem: {

    // 2.1 WHEELSET (Refers to models/wheelset.js)
    wheelset: {
      minWheelDia: { type: Number, default: 857.0 },
      actionWheelDia: { type: String, default: "Replace complete wheelset" },

      maxTreadWear: { type: Number, default: 6.0 },
      actionTreadWear: { type: String, default: "Re-profile wheel" },

      minFlangeThick: { type: Number, default: 22.0 },
      maxFlangeThick: { type: Number, default: 28.0 },
      actionFlangeThick: { type: String, default: "Re-profile or replace wheel" },

      maxFlangeHeight: { type: Number, default: 30.5 },
      actionFlangeHeight: { type: String, default: "Re-profile or replace wheel" },

      minAxleJournal: { type: Number, default: 129.0 },
      maxAxleJournal: { type: Number, default: 131.0 },
      actionAxleJournal: { type: String, default: "Replace axle" },

      // Visual Checks
      actionWheelProfile: { type: String, default: "Re-profile wheel" },
      actionWheelCrack: { type: String, default: "Immediate wheelset replacement" },
      actionWheelSeat: { type: String, default: "Replace axle or wheelset" },
      actionTyreMarks: { type: String, default: "Clean / monitor / maintain" }
    },

    // 2.2 CTRB (Refers to models/CTRBSystem.js)
    ctrb: {
      minEndPlay: { type: Number, default: 0.10 },
      maxEndPlay: { type: Number, default: 0.20 },
      
      actionNoise: { type: String, default: "Replace CTRB" },
      actionEndPlay: { type: String, default: "Replace bearing" },
      actionSeal: { type: String, default: "Replace seals or complete CTRB" },
      actionRace: { type: String, default: "Replace CTRB due to pitting/flaking" },
      actionFitment: { type: String, default: "Replace bearing or axle" }
    },

    // 2.3 AXLE BOX (Refers to models/AxleBoxSystem.js)
    axleBox: {
      maxGuideClearance: { type: Number, default: 2.0 },
      actionGuideClearance: { type: String, default: "Replace bushes or axle box guides" },
      
      actionHousing: { type: String, default: "Replace axle box housing" },
      actionPads: { type: String, default: "Replace axle box pads" }
    },

    // 2.4 PRIMARY SUSPENSION (Refers to models/PrimarySuspension.js)
    primarySusp: {
      maxChevronDiff: { type: Number, default: 2.0 }, // ±2.0 mm
      actionChevron: { type: String, default: "Replace chevron spring (height out of tolerance)" },

      minWearPlate: { type: Number, default: 6.0 },
      actionWearPlate: { type: String, default: "Replace wear plate (thickness below limit)" },

      maxBushClearance: { type: Number, default: 0.0 },
      actionBush: { type: String, default: "Replace guide bush (excess clearance)" },

      actionPad: { type: String, default: "Replace cracked / worn / degraded spring pad" }
    },

    // 2.5 SECONDARY SUSPENSION (Refers to models/SecondarySuspension.js)
    secondarySusp: {
      minAirPressure: { type: Number, default: 5.5 },
      maxAirPressure: { type: Number, default: 6.5 },
      actionAirSpring: { type: String, default: "Recharge air or replace air spring" },

      minBogieHeight: { type: Number, default: 970.0 }, // 980 ± 10
      maxBogieHeight: { type: Number, default: 990.0 },
      actionHeight: { type: String, default: "Adjust air pressure or levelling valve" },

      actionBellow: { type: String, default: "Replace rubber bellow" },
      actionLevelValve: { type: String, default: "Adjust or replace levelling valve" }
    },

    // 2.6 BOGIE FRAME (Refers to models/BogieFrame.js)
    frame: {
      actionFrame: { type: String, default: "Weld cracks or replace bogie frame" },
      actionCrossMember: { type: String, default: "Repair or replace cross member" },
      actionSideFrame: { type: String, default: "Replace side frame" }
    }
  },

  // ============================================================
  // MODULE 3: GENERAL SAFETY SYSTEM
  // ============================================================
  safetySystem: {
    // Note: Most specific safety items (EBV, Handbrake, etc.) are in 'emergency'.
    // This section mirrors 'models/SafetySystem.js' if used separately.
    
    actionEbv: { type: String, default: "Service or replace EBV" },
    actionHandBrake: { type: String, default: "Adjust mechanism / replace parts" },
    actionIsoValve: { type: String, default: "Fix leaks, free handle, replace label" },
    actionCutOut: { type: String, default: "Service seals / replace components" },
    actionCoupler: { type: String, default: "Replace hoses / renew gaskets" },
    actionCable: { type: String, default: "Repair or replace cable" }
  }
});

module.exports = mongoose.model('SystemConfig', systemConfigSchema);