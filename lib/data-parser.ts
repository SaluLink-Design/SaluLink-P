import Papa from 'papaparse';
import { Condition, Medicine, TreatmentProtocol, DiagnosticItem, ManagementItem } from '@/types';

// Parse CSV data into TypeScript interfaces
export const parseConditionsData = (csvData: string): Condition[] => {
  const parsed = Papa.parse(csvData, { header: true });
  return parsed.data
    .filter((row: any) => row['CHRONIC CONDITIONS'] && row['ICD-Code'])
    .map((row: any) => ({
      name: row['CHRONIC CONDITIONS'],
      icdCode: row['ICD-Code'],
      icdDescription: row['ICD-CODE DESCRIPTION'],
      category: row['CHRONIC CONDITIONS'].toLowerCase().includes('diabetes') || 
                row['CHRONIC CONDITIONS'].toLowerCase().includes('insipidus') ? 'endocrine' : 'cardiovascular'
    }));
};

export const parseMedicinesData = (csvData: string): Medicine[] => {
  const parsed = Papa.parse(csvData, { header: true });
  return parsed.data
    .filter((row: any) => row['CHRONIC DISEASE LIST CONDITION'] && row['MEDICINE NAME AND STRENGTH'])
    .map((row: any) => ({
      condition: row['CHRONIC DISEASE LIST CONDITION'],
      cdaCorePrioritySaver: row['CDA FOR CORE, PRIORITY AND SAVER PLANS'],
      cdaExecutiveComprehensive: row['CDA FOR EXECUTIVE AND COMPREHENSIVE PLANS'],
      medicineClass: row['MEDICINE CLASS'],
      activeIngredient: row['ACTIVE INGREDIENT'],
      medicineName: row['MEDICINE NAME AND STRENGTH'],
      strength: extractStrength(row['MEDICINE NAME AND STRENGTH']),
      planRestrictions: extractPlanRestrictions(row['MEDICINE NAME AND STRENGTH'])
    }));
};

export const parseTreatmentData = (csvData: string): TreatmentProtocol[] => {
  const parsed = Papa.parse(csvData, { header: true });
  const conditionGroups: { [key: string]: TreatmentProtocol } = {};

  parsed.data
    .filter((row: any) => row['CONDITION'])
    .forEach((row: any) => {
      const condition = row['CONDITION'];
      
      if (!conditionGroups[condition]) {
        conditionGroups[condition] = {
          condition,
          diagnosticBasket: [],
          ongoingManagementBasket: [],
          specialistsPerYear: parseInt(row['NUMBER OF SPECIALISTS WE COVER EACH YEAR']) || 0
        };
      }

      // Add diagnostic item if present
      if (row['DIAGNOSTIC BASKET'] && row['PROCEDURE OR TEST DESCRIPTION']) {
        conditionGroups[condition].diagnosticBasket.push({
          procedureDescription: row['PROCEDURE OR TEST DESCRIPTION'],
          procedureCode: row['PROCEDURE OR TEST CODE'] || '',
          numberOfTestsCovered: parseInt(row['NUMBER OF PROCEDURES OR TESTS WE COVER']) || 0
        });
      }

      // Add management item if present
      if (row['ONGOING MANAGEMENT BASKET'] && row['ONGOING MANAGEMENT BASKET']) {
        conditionGroups[condition].ongoingManagementBasket.push({
          procedureDescription: row['ONGOING MANAGEMENT BASKET'],
          procedureCode: row['ONGOING MANAGEMENT BASKET'] || '',
          numberOfProceduresCovered: parseInt(row['NUMBER OF PROCEDURES OR TESTS WE COVER']) || 0
        });
      }
    });

  return Object.values(conditionGroups);
};

// Helper functions
const extractStrength = (medicineName: string): string => {
  const match = medicineName.match(/(\d+(?:\.\d+)?(?:mg|mcg|ml|U))/i);
  return match ? match[1] : '';
};

const extractPlanRestrictions = (medicineName: string): string | undefined => {
  const restrictions = [
    'Not available on KeyCare plans',
    'Only Executive and Comprehensive plans'
  ];
  
  for (const restriction of restrictions) {
    if (medicineName.includes(restriction)) {
      return restriction;
    }
  }
  
  return undefined;
};

// Data loading functions
export const loadConditionsData = async (): Promise<Condition[]> => {
  try {
    const response = await fetch('/data/cardiovascular-conditions.csv');
    const cardiovascularData = await response.text();
    const cardiovascularConditions = parseConditionsData(cardiovascularData);

    const endocrineResponse = await fetch('/data/endocrine-conditions.csv');
    const endocrineData = await endocrineResponse.text();
    const endocrineConditions = parseConditionsData(endocrineData);

    return [...cardiovascularConditions, ...endocrineConditions];
  } catch (error) {
    console.error('Error loading conditions data:', error);
    return [];
  }
};

export const loadMedicinesData = async (): Promise<Medicine[]> => {
  try {
    const cardiovascularResponse = await fetch('/data/cardiovascular-medicine.csv');
    const cardiovascularData = await cardiovascularResponse.text();
    const cardiovascularMedicines = parseMedicinesData(cardiovascularData);

    const endocrineResponse = await fetch('/data/endocrine-medicine.csv');
    const endocrineData = await endocrineResponse.text();
    const endocrineMedicines = parseMedicinesData(endocrineData);

    return [...cardiovascularMedicines, ...endocrineMedicines];
  } catch (error) {
    console.error('Error loading medicines data:', error);
    return [];
  }
};

export const loadTreatmentData = async (): Promise<TreatmentProtocol[]> => {
  try {
    const cardiovascularResponse = await fetch('/data/cardiovascular-treatment.csv');
    const cardiovascularData = await cardiovascularResponse.text();
    const cardiovascularTreatments = parseTreatmentData(cardiovascularData);

    const endocrineResponse = await fetch('/data/endocrine-treatment.csv');
    const endocrineData = await endocrineResponse.text();
    const endocrineTreatments = parseTreatmentData(endocrineData);

    return [...cardiovascularTreatments, ...endocrineTreatments];
  } catch (error) {
    console.error('Error loading treatment data:', error);
    return [];
  }
};
