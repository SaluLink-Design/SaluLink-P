// Core data interfaces for SaluLink Chronic Treatment App

export interface Condition {
  name: string;
  icdCode: string;
  icdDescription: string;
  category: 'cardiovascular' | 'endocrine';
}

export interface Medicine {
  condition: string;
  cdaCorePrioritySaver: string;
  cdaExecutiveComprehensive: string;
  medicineClass: string;
  activeIngredient: string;
  medicineName: string;
  strength: string;
  planRestrictions?: string;
}

export interface TreatmentProtocol {
  condition: string;
  diagnosticBasket: DiagnosticItem[];
  ongoingManagementBasket: ManagementItem[];
  specialistsPerYear: number;
}

export interface DiagnosticItem {
  procedureDescription: string;
  procedureCode: string;
  numberOfTestsCovered: number;
}

export interface ManagementItem {
  procedureDescription: string;
  procedureCode: string;
  numberOfProceduresCovered: number;
}

export interface PatientCase {
  id: string;
  patientName: string;
  patientId: string;
  dateCreated: Date;
  status: 'draft' | 'completed' | 'submitted';
  steps: CaseSteps;
}

export interface CaseSteps {
  step1: PatientInputStep;
  step2: ConditionConfirmationStep;
  step3: TreatmentProtocolStep;
  step4: EvidenceUploadStep;
  step5: MedicationRecommendationStep;
  step6: MedicationSelectionStep;
  step7: ClaimCompilationStep;
}

export interface PatientInputStep {
  clinicalNotes: string;
  analysisResult?: ConditionAnalysis;
  isCompleted: boolean;
}

export interface ConditionAnalysis {
  suggestedConditions: Condition[];
  confidence: number;
  analysisTimestamp: Date;
}

export interface ConditionConfirmationStep {
  confirmedCondition?: Condition;
  isCompleted: boolean;
}

export interface TreatmentProtocolStep {
  selectedDiagnosticItems: DiagnosticItem[];
  selectedManagementItems: ManagementItem[];
  isCompleted: boolean;
}

export interface EvidenceUploadStep {
  evidenceItems: EvidenceItem[];
  isCompleted: boolean;
}

export interface EvidenceItem {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: Date;
  description?: string;
}

export interface MedicationRecommendationStep {
  recommendedMedicines: Medicine[];
  selectedPlan: MedicalPlan;
  isCompleted: boolean;
}

export interface MedicalPlan {
  type: 'CORE' | 'PRIORITY' | 'SAVER' | 'EXECUTIVE' | 'COMPREHENSIVE';
  name: string;
}

export interface MedicationSelectionStep {
  selectedMedicines: SelectedMedicine[];
  motivations: MedicationMotivation[];
  isCompleted: boolean;
}

export interface SelectedMedicine {
  medicine: Medicine;
  isExcluded: boolean;
  requiresMotivation: boolean;
}

export interface MedicationMotivation {
  medicineId: string;
  motivationText: string;
  motivationFile?: EvidenceItem;
}

export interface ClaimCompilationStep {
  claimSummary: ClaimSummary;
  isCompleted: boolean;
}

export interface ClaimSummary {
  patientInfo: {
    name: string;
    id: string;
  };
  condition: Condition;
  treatments: {
    diagnostic: DiagnosticItem[];
    management: ManagementItem[];
  };
  medications: SelectedMedicine[];
  evidence: EvidenceItem[];
  motivations: MedicationMotivation[];
  generatedAt: Date;
}

// App state interfaces
export interface AppState {
  currentCase?: PatientCase;
  currentStep: number;
  isAnalyzing: boolean;
  sidebarCollapsed: boolean;
}

// API response interfaces
export interface ClinicalBERTResponse {
  conditions: string[];
  confidence: number;
  processingTime: number;
}

export interface AuthiResponse {
  icdMapping: {
    condition: string;
    icdCode: string;
    icdDescription: string;
  };
  treatmentProtocols: TreatmentProtocol;
  medicationRecommendations: Medicine[];
}

// File upload interfaces
export interface FileUploadResult {
  success: boolean;
  fileId?: string;
  error?: string;
}

// Export interfaces
export interface PDFExportOptions {
  includeEvidence: boolean;
  includeMotivations: boolean;
  format: 'detailed' | 'summary';
}

export interface ExportResult {
  success: boolean;
  fileUrl?: string;
  error?: string;
}
