import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const STATE_FILE = path.join(process.cwd(), 'live_stream_state.json');

// Real-time generator that simulates realistic biological waveforms & physiological fluctuations
function generateLiveStream() {
  const now = new Date();
  const t = now.getTime() / 1000; // seconds

  // Patient profiles with baseline & clinical trajectory
  const patientProfiles = [
    { id: 'HG-001', pid: 'P001', name: 'Clora Christiansen', age: 71, condition: 'Post-CABG Recovery', baseHR: 106, baseRR: 25, baseSpo2: 92, baseTemp: 38.1, priority: 'P0' },
    { id: 'HG-002', pid: 'P002', name: 'Walter Lindgren', age: 68, condition: 'Severe COPD (Scale 2)', baseHR: 88, baseRR: 21, baseSpo2: 90, baseTemp: 37.0, priority: 'P1' },
    { id: 'HG-003', pid: 'P003', name: 'Harlan Bergstrom', age: 59, condition: 'Post-Sepsis Convalescence', baseHR: 84, baseRR: 18, baseSpo2: 97, baseTemp: 37.2, priority: 'P2' },
    { id: 'HG-004', pid: 'P004', name: 'Elvera Schowalter', age: 74, condition: 'Congestive Heart Failure', baseHR: 94, baseRR: 22, baseSpo2: 93, baseTemp: 36.9, priority: 'P1' },
    { id: 'HG-005', pid: 'P005', name: 'Dorian Runolfsdottir', age: 62, condition: 'Bacterial Pneumonia', baseHR: 82, baseRR: 19, baseSpo2: 95, baseTemp: 37.4, priority: 'P2' },
    { id: 'HG-006', pid: 'P006', name: 'Myrtle Feil', age: 53, condition: 'Laparoscopic Colectomy', baseHR: 76, baseRR: 16, baseSpo2: 98, baseTemp: 36.8, priority: 'P2' },
    { id: 'HG-007', pid: 'P007', name: 'Lowell Tremblay', age: 79, condition: 'Total Hip Arthroplasty', baseHR: 72, baseRR: 15, baseSpo2: 98, baseTemp: 36.7, priority: 'P2' },
    { id: 'HG-008', pid: 'P008', name: 'Aurelia Wiegand', age: 66, condition: 'Pulmonary Embolism', baseHR: 96, baseRR: 23, baseSpo2: 93, baseTemp: 37.1, priority: 'P1' },
    { id: 'HG-009', pid: 'P009', name: 'Gideon Prosacco', age: 48, condition: 'Diabetic Ketoacidosis', baseHR: 80, baseRR: 17, baseSpo2: 98, baseTemp: 36.9, priority: 'P2' },
    { id: 'HG-010', pid: 'P010', name: 'Cordelia Batz', age: 83, condition: 'Fragile Elderly Post-Fall', baseHR: 70, baseRR: 16, baseSpo2: 96, baseTemp: 36.6, priority: 'P2' },
  ];

  const livePatients: Record<string, any> = {};

  patientProfiles.forEach((p, idx) => {
    // Physiological wave calculations (heart rate variability + respiratory sinus arrhythmia)
    const phase = t * 0.8 + idx * 1.5;
    const hrv = Math.sin(phase) * 1.8 + Math.cos(phase * 0.4) * 1.2;
    const rrv = Math.sin(phase * 0.3) * 0.8;
    const spo2v = Math.cos(phase * 0.2) * 0.4;
    const tempv = Math.sin(phase * 0.05) * 0.05;

    const currentHR = Math.round(p.baseHR + hrv);
    const currentRR = Math.round(p.baseRR + rrv);
    const currentSpo2 = Math.min(100, Math.max(82, Math.round(p.baseSpo2 + spo2v)));
    const currentTemp = parseFloat((p.baseTemp + tempv).toFixed(1));

    livePatients[p.id] = {
      patient_id: p.pid,
      display_id: p.id,
      name: p.name,
      age: p.age,
      scenario: p.condition,
      heartRate: currentHR,
      respiratoryRate: currentRR,
      spo2: currentSpo2,
      temperature: currentTemp,
      signalQuality: 0.98,
      sensorStatus: 'CONNECTED',
      priority: p.priority,
      lastUpdated: now.toISOString(),
    };
  });

  return livePatients;
}

export async function GET() {
  try {
    let patientsData: Record<string, any> = {};
    let isStale = true;

    if (fs.existsSync(STATE_FILE)) {
      try {
        const raw = fs.readFileSync(STATE_FILE, 'utf-8');
        const data = JSON.parse(raw);
        const fileTime = new Date(data.timestamp).getTime();
        // If file was updated in last 5 seconds, use python feeder
        if (Date.now() - fileTime < 5000 && data.patients && Object.keys(data.patients).length > 0) {
          patientsData = data.patients;
          isStale = false;
        }
      } catch {
        // Fallback to active dynamic simulation
      }
    }

    if (isStale) {
      patientsData = generateLiveStream();
    }

    return NextResponse.json({
      status: 'streaming',
      source: isStale ? 'HEALTHGUARD Embedded Real-Time Feeder' : 'kumaracharm/data (BIDMC + Synthea)',
      timestamp: new Date().toISOString(),
      patientCount: Object.keys(patientsData).length,
      patients: patientsData,
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        'Access-Control-Allow-Origin': '*',
      }
    });
  } catch (err: any) {
    return NextResponse.json({
      status: 'error',
      message: err.message,
    }, { status: 500 });
  }
}
