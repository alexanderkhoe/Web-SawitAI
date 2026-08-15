export interface SensorData {
  soilMoisture30cm: number; // %
  soilMoisture60cm: number; // %
  soilTemp: number; // °C
  soilPh: number;
  nitrogenLevel: number; // mg/kg
  phosphorusLevel: number; // mg/kg
  potassiumLevel: number; // mg/kg
  leafCanopyNdvi: number; // 0.0 - 1.0
  ambientTemp: number; // °C
  ambientHumidity: number; // %
  rainfallToday: number; // mm
  batteryLevel: number; // %
  lastUpdated: string;
}

export interface PlantationBlock {
  id: string;
  code: string;
  name: string;
  location: string;
  areaHa: number;
  plantedYear: number;
  treeCount: number;
  treeVariety: string;
  soilType: string;
  status: "Siap Panen" | "Fase Vegetatif" | "Perlu Perhatian" | "Baru Dipupuk";
  ripenessPercentage: number; // 0-100%
  estimatedYieldTons: number;
  lastHarvestDate: string;
  nextScheduledHarvest: string;
  assignedMandor: string;
  sensor: SensorData;
  alerts: string[];
}

export interface HarvestLogistics {
  date: string;
  targetBlockId: string;
  harvestersCount: number;
  trucksAssigned: number;
  estimatedBunches: number;
  estimatedTonnage: number;
  expectedOER: number;
  estimatedFFA: number;
  status: "Terjadwal" | "Sedang Berlangsung" | "Selesai" | "Ditunda (Cuaca)";
}

export interface AIDiagnosisResponse {
  title: string;
  summary: string;
  issuesDetected: Array<{
    issue: string;
    severity: "Rendah" | "Sedang" | "Tinggi";
    cause: string;
    action: string;
  }>;
  efficiencyMetrics: {
    potentialYieldGain: string;
    fertilizerSavings: string;
    cpoQualityScore: string;
  };
  actionPlan: string[];
}
