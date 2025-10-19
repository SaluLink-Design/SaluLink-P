import { Condition, Medicine, TreatmentProtocol, ClinicalBERTResponse, AuthiResponse } from '@/types';

// ClinicalBERT Integration
export class ClinicalBERTService {
  private static instance: ClinicalBERTService;
  
  static getInstance(): ClinicalBERTService {
    if (!ClinicalBERTService.instance) {
      ClinicalBERTService.instance = new ClinicalBERTService();
    }
    return ClinicalBERTService.instance;
  }

  async analyzeClinicalNotes(notes: string): Promise<ClinicalBERTResponse> {
    // Simulate ClinicalBERT analysis
    // In a real implementation, this would call the actual ClinicalBERT API
    
    const supportedConditions = [
      'Cardiac Failure', 'Cardiomyopathy', 'Coronary Artery Disease', 'Dysrhythmias',
      'Haemophilia', 'Hyperlipidaemia', 'Hypertension',
      'Diabetes Insipidus', 'Diabetes Mellitus Type 1', 'Diabetes Mellitus Type 2'
    ];

    const detectedConditions: string[] = [];
    const notesLower = notes.toLowerCase();

    // Simple keyword matching for demonstration
    // In production, this would use the actual ClinicalBERT model
    if (notesLower.includes('heart failure') || notesLower.includes('cardiac failure')) {
      detectedConditions.push('Cardiac Failure');
    }
    if (notesLower.includes('cardiomyopathy')) {
      detectedConditions.push('Cardiomyopathy');
    }
    if (notesLower.includes('coronary') || notesLower.includes('angina')) {
      detectedConditions.push('Coronary Artery Disease');
    }
    if (notesLower.includes('arrhythmia') || notesLower.includes('dysrhythmia')) {
      detectedConditions.push('Dysrhythmias');
    }
    if (notesLower.includes('haemophilia') || notesLower.includes('hemophilia')) {
      detectedConditions.push('Haemophilia');
    }
    if (notesLower.includes('hyperlipid') || notesLower.includes('cholesterol')) {
      detectedConditions.push('Hyperlipidaemia');
    }
    if (notesLower.includes('hypertension') || notesLower.includes('high blood pressure')) {
      detectedConditions.push('Hypertension');
    }
    if (notesLower.includes('diabetes insipidus')) {
      detectedConditions.push('Diabetes Insipidus');
    }
    if (notesLower.includes('type 1 diabetes') || notesLower.includes('insulin dependent')) {
      detectedConditions.push('Diabetes Mellitus Type 1');
    }
    if (notesLower.includes('type 2 diabetes') || notesLower.includes('non-insulin dependent')) {
      detectedConditions.push('Diabetes Mellitus Type 2');
    }

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    return {
      conditions: detectedConditions,
      confidence: detectedConditions.length > 0 ? 0.85 : 0.1,
      processingTime: 2000
    };
  }
}

// Authi 1.0 Integration
export class AuthiService {
  private static instance: AuthiService;
  private conditions: Condition[] = [];
  private medicines: Medicine[] = [];
  private treatments: TreatmentProtocol[] = [];

  static getInstance(): AuthiService {
    if (!AuthiService.instance) {
      AuthiService.instance = new AuthiService();
    }
    return AuthiService.instance;
  }

  async initializeData(conditions: Condition[], medicines: Medicine[], treatments: TreatmentProtocol[]) {
    this.conditions = conditions;
    this.medicines = medicines;
    this.treatments = treatments;
  }

  async mapConditionToICD10(conditionName: string): Promise<AuthiResponse> {
    const condition = this.conditions.find(c => 
      c.name.toLowerCase() === conditionName.toLowerCase()
    );

    if (!condition) {
      throw new Error(`Condition "${conditionName}" not found`);
    }

    const treatmentProtocol = this.treatments.find(t => 
      t.condition.toLowerCase() === conditionName.toLowerCase()
    );

    const medicationRecommendations = this.medicines.filter(m => 
      m.condition.toLowerCase() === conditionName.toLowerCase()
    );

    return {
      icdMapping: {
        condition: condition.name,
        icdCode: condition.icdCode,
        icdDescription: condition.icdDescription
      },
      treatmentProtocols: treatmentProtocol || {
        condition: conditionName,
        diagnosticBasket: [],
        ongoingManagementBasket: [],
        specialistsPerYear: 0
      },
      medicationRecommendations
    };
  }

  async getMedicinesForCondition(conditionName: string, planType: string): Promise<Medicine[]> {
    return this.medicines.filter(medicine => {
      if (medicine.condition.toLowerCase() !== conditionName.toLowerCase()) {
        return false;
      }

      // Filter by plan restrictions
      if (medicine.planRestrictions) {
        if (medicine.planRestrictions.includes('Not available on KeyCare plans') && 
            ['CORE', 'PRIORITY', 'SAVER'].includes(planType)) {
          return false;
        }
        if (medicine.planRestrictions.includes('Only Executive and Comprehensive plans') && 
            !['EXECUTIVE', 'COMPREHENSIVE'].includes(planType)) {
          return false;
        }
      }

      return true;
    });
  }

  async validateTreatmentSelection(
    conditionName: string, 
    selectedDiagnostic: any[], 
    selectedManagement: any[]
  ): Promise<{ isValid: boolean; errors: string[] }> {
    const treatmentProtocol = this.treatments.find(t => 
      t.condition.toLowerCase() === conditionName.toLowerCase()
    );

    if (!treatmentProtocol) {
      return { isValid: false, errors: ['Treatment protocol not found for condition'] };
    }

    const errors: string[] = [];

    // Validate diagnostic selections
    for (const selected of selectedDiagnostic) {
      const protocolItem = treatmentProtocol.diagnosticBasket.find(item => 
        item.procedureCode === selected.procedureCode
      );
      
      if (!protocolItem) {
        errors.push(`Diagnostic procedure ${selected.procedureDescription} not found in protocol`);
      } else if (selected.numberOfTestsCovered > protocolItem.numberOfTestsCovered) {
        errors.push(`Exceeds maximum tests covered for ${selected.procedureDescription}`);
      }
    }

    // Validate management selections
    for (const selected of selectedManagement) {
      const protocolItem = treatmentProtocol.ongoingManagementBasket.find(item => 
        item.procedureCode === selected.procedureCode
      );
      
      if (!protocolItem) {
        errors.push(`Management procedure ${selected.procedureDescription} not found in protocol`);
      } else if (selected.numberOfProceduresCovered > protocolItem.numberOfProceduresCovered) {
        errors.push(`Exceeds maximum procedures covered for ${selected.procedureDescription}`);
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

// Export singleton instances
export const clinicalBERTService = ClinicalBERTService.getInstance();
export const authiService = AuthiService.getInstance();
