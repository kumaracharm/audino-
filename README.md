# 🛡️ HEALTHGUARD

> **Personalized Post-Discharge Deterioration Surveillance & Clinical Intelligence Platform**  
> *Closing the critical 30-day post-discharge monitoring blind spot with Hybrid Physics-Informed ML, real-time biometrics, and zero-trust telemetry.*

---

[![Next.js 16](https://img.shields.io/badge/Next.js-16.4.6%20Turbopack-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS%20v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Python Engine](https://img.shields.io/badge/Python-3.11%2B-3776AB?style=for-the-badge&logo=python)](https://www.python.org/)
[![HL7 FHIR](https://img.shields.io/badge/HL7-FHIR%20R4%20Compliant-E04E39?style=for-the-badge)](https://hl7.org/fhir/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#)

---

## ⚡ The Clinical Problem & Solution Approach

```
                    THE 30-DAY POST-DISCHARGE CLIFF
  Hospital Discharge ───► [ 30-Day Critical Blind Spot ] ───► Emergency Readmission
  (Continuous ICU)         • Intermittent manual calls         (Heart failure, sepsis,
                           • Static non-personalized thresholds  respiratory collapse)
                           • Patient delay in symptom reporting
```

### 💡 The HealthGuard Approach
Traditional remote patient monitoring relies on **crude static thresholds** (e.g. HR > 100), triggering excessive false alarms and failing to account for the patient's personalized baseline.

**HEALTHGUARD** introduces a **Multi-Modal Hybrid Intelligence Architecture**:
1. **Context-Conditioned Baselines:** Calibrates risk against individual hospital discharge context, pre-existing comorbidities (CHF, COPD, NSTEMI), and tailored SpO₂ target bands.
2. **Hybrid Physics-Informed ML (PINN + Neural Residual):** Combines analytical differential equations (cardiac output & blood gas transport) with deep neural residuals to forecast decompensation **4–6 hours in advance**.
3. **Multi-Portal Decoupled Architecture:** Dedicated workflows for Clinicians, Patients, and Adversarial Security Testing.

---

## 🏛️ End-to-End System Architecture

```mermaid
flowchart TD
    subgraph DataSources["1. Real-Time Telemetry & Ingestion"]
        W["Wearable IoT Sensors<br/>(Smartwatch / Pulse-Ox / ECG)"]
        P["PhysioNet / BIDMC Waveforms<br/>(Real-Time Arterial & PPG)"]
        C["Patient Daily Check-in<br/>(Voice, Symptoms, Med Adherence)"]
    end

    subgraph SecurityShield["2. Zero-Trust Security Gateway"]
        AUTH["HMAC & JWT Verification"]
        RATE["Replay & Drift Protection"]
        CHAOS["Chaos Monkey Defense<br/>(MITM, Spoofing, Replay)"]
    end

    subgraph MLEngine["3. Hybrid Clinical ML Pipeline (PINN + MoE)"]
        ENC["Context Graph Encoder<br/>(16-D EHR & Baseline Tensor)"]
        PINN["Physics-Informed ODE Solver<br/>(Runge-Kutta 4th Order Cardiac/Oxygen)"]
        RES["Deep Neural Residual MLP<br/>(Non-linear Physiological Drift)"]
        MOE["Mixture of Clinical Experts<br/>(Cardio • Pulm • Sepsis • Meds)"]
        CONF["Conformal Uncertainty & SHAP<br/>(Calibrated Prediction Intervals)"]
        SAFE["Safety Supervisor & OOD Gate<br/>(Physiological Boundary Clamp)"]
    end

    subgraph Portals["4. Tri-Portal Presentation Layer"]
        P1["Portal 1: Clinician Intelligence Hub<br/>(Port 3000 • Priority Triage P0-P3)"]
        P2["Portal 2: Patient Check-In Portal<br/>(Port 3001 • Voice & Quick Check-in)"]
        P3["Portal 3: Chaos Monkey Simulator<br/>(Port 3002 • Adversarial Sensor Attacks)"]
    end

    DataSources --> SecurityShield
    SecurityShield --> MLEngine
    ENC --> PINN & RES
    PINN & RES --> MOE
    MOE --> CONF
    CONF --> SAFE
    SAFE --> Portals
```

---

## 🔬 Machine Learning Pipeline Deep-Dive

```
   EHR Discharge Context ──┐
   Demographics & Age    ──┼──► [ 16-D Context Encoder ] ──┐
   Real-Time Biometrics  ──┘                                │
                                                            ▼
                      ┌────────────────────────────────────────────────────────────┐
                      │                 HYBRID PREDICTIVE CORE                     │
                      │                                                            │
                      │  ┌─────────────────────────┐  ┌─────────────────────────┐  │
                      │  │   Physics ODE Solver    │  │   Neural Residual MLP   │  │
                      │  │  (Cardiac Output / O₂)  │  │  (Multi-Vital Drift)    │  │
                      │  └───────────┬─────────────┘  └────────────┬────────────┘  │
                      │              └──────────────┬──────────────┘               │
                      │                             ▼                              │
                      │             [ Mixture of Clinical Experts ]                │
                      │         Cardiovascular • Pulmonary • Sepsis                │
                      │                             │                              │
                      │                             ▼                              │
                      │        [ Conformal Prediction & SHAP Engine ]              │
                      │                (Uncertainty Intervals)                     │
                      │                             │                              │
                      │                             ▼                              │
                      │         [ Clinical Boundary Safety Gate ]                  │
                      │           (Out-of-Distribution Rejection)                  │
                      └─────────────────────────────┬──────────────────────────────┘
                                                    │
                                                    ▼
                                    Calibrated 6-Hour Forecast
                                     + P0-P3 Priority Triage
```

- **Physics-Informed ODE Solver (`src/lib/ml/pinn-ode-solver.ts`):** Employs explicit 4th-order Runge-Kutta integration to compute biophysical states (arterial pressure, heart rate, oxygen affinity).
- **Neural Residual Model (`src/lib/ml/neural-residual-model.ts`):** 3-layer deep MLP with LeakyReLU activations learning higher-order interaction residuals.
- **Mixture of Experts (`src/lib/ml/experts.ts`):** Softmax router dispatching physiological features to domain experts (Cardiovascular, Pulmonary, Sepsis, Drug Interactions).
- **Conformal Uncertainty & Explainability (`src/lib/ml/trustworthy-intelligence.ts`):** Calibrates bounds with non-conformity scores and generates clinical SHAP attribution tags.
- **Safety Supervisor (`src/lib/ml/safety-supervisor.ts`):** Rejects sensor disconnects and clamps predictions within verified biological viability envelopes.

---

## 🌐 The 3 Independent Portals

| Portal | URL / Port | Intended User | Key Capabilities |
| :--- | :--- | :--- | :--- |
| **Clinician Intelligence Hub** | `http://localhost:3000` | Attending Physicians & Triage Nurses | Live cohort surveillance, Minecraft biometric avatars, continuous PhysioNet waveforms, Digital Twin 6h projection, HL7 FHIR export. |
| **Patient Check-in Portal** | `http://localhost:3001` | Discharged Patients & Family Caregivers | 30-second daily check-in, voice-note transcription, automated symptom risk categorization, immediate clinician escalation. |
| **Chaos Monkey Security Simulator** | `http://localhost:3002` | SecOps & Biomedical Engineers | Real-time attack injection: MITM payload tampering, sensor noise dropouts, replay attacks, zero-trust JWT spoofing detection. |

---

## 🚀 Quickstart & Execution

### 1-Click Launchers (Windows)
Double-click or run from command line:

```cmd
# Launch all 3 portals simultaneously
.\run_all_portals.bat

# Or launch independently:
.\run_portal_1_clinician.bat   # Port 3000
.\run_portal_2_patient.bat     # Port 3001
.\run_portal_3_chaos.bat       # Port 3002
```

### Manual CLI Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Build Tailwind CSS and verify compilation
pnpm build

# 3. Start Clinician Portal
pnpm start -p 3000

# 4. Start Python Telemetry Streaming Background Daemon (Optional)
python stream_service.py
```

---

## 📊 Tech Stack & Standards

- **Frontend & App Shell:** Next.js 16.4.6 (Turbopack), React 19, TypeScript 5, Tailwind CSS v4, Lucide Icons, Recharts
- **ML & Mathematics:** Physics-Informed ODEs, Deep Neural Residuals, Conformal Prediction, Mixture of Experts
- **Interoperability:** HL7 FHIR R4 JSON Export (Patient, Observation, Condition, CarePlan, Bundle)
- **Backend Services:** Next.js Server Components / API Routes + Python multi-threaded microservices
- **Security:** HMAC-SHA256 signature validation, JWT role-based access control (RBAC), Replay attack filters

---

## 📄 License
This project is open-source under the [MIT License](LICENSE).
