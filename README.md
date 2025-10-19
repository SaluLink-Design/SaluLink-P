# SaluLink Chronic Treatment App

A comprehensive medical application designed to assist medical specialists in documenting, coding, and managing chronic cardiovascular and endocrine conditions. The app integrates ClinicalBERT for analyzing clinical notes and Authi 1.0 for ICD-10 code matching, PMB treatment protocol mapping, and plan-specific medicine recommendations.

## Features

### Core Functionality

- **7-Step Workflow**: Complete patient documentation process from clinical notes to claim compilation
- **ClinicalBERT Integration**: AI-powered analysis of free-text clinical notes to detect chronic conditions
- **Authi 1.0 System**: Intelligent ICD-10 code mapping and treatment protocol generation
- **Medical Aid Plan Support**: Filter medications by plan type (Core, Priority, Saver, Executive, Comprehensive)
- **Evidence Management**: Upload and manage supporting documentation
- **Claim Compilation**: Generate structured, compliant claim files

### Supported Conditions

#### Cardiovascular Conditions

- Cardiac Failure
- Cardiomyopathy
- Coronary Artery Disease
- Dysrhythmias
- Haemophilia
- Hyperlipidaemia
- Hypertension

#### Endocrine Conditions

- Diabetes Insipidus
- Diabetes Mellitus Type 1
- Diabetes Mellitus Type 2

## Technology Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Data Processing**: Papa Parse for CSV handling
- **File Upload**: React Dropzone
- **PDF Generation**: jsPDF and html2canvas

## Project Structure

```
salulink-chronic-app/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main application page
├── components/            # React components
│   ├── steps/             # Step-specific components
│   ├── MainLayout.tsx     # Main application layout
│   ├── Sidebar.tsx        # Sidebar navigation
│   ├── ActionButtons.tsx  # Action buttons
│   ├── AuthiLogo.tsx      # Authi branding
│   └── StepContainer.tsx  # Step wrapper component
├── lib/                   # Utility libraries
│   ├── data-parser.ts     # CSV data parsing utilities
│   └── services.ts        # ClinicalBERT and Authi services
├── types/                 # TypeScript type definitions
│   └── index.ts          # Core interfaces
├── public/               # Static assets
│   └── data/            # CSV data files
└── data/                # Original CSV files
```

## Installation

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Run Development Server**

   ```bash
   npm run dev
   ```

3. **Open Application**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Step-by-Step Workflow

1. **Patient Input**: Enter clinical notes and analyze with ClinicalBERT
2. **Condition Confirmation**: Confirm detected condition and view ICD-10 mapping
3. **Treatment Protocol**: Select diagnostic and management procedures
4. **Evidence Upload**: Upload supporting documentation
5. **Medication Recommendations**: View medications filtered by medical aid plan
6. **Medication Selection**: Select medications and provide motivations for exclusions
7. **Claim Compilation**: Generate final claim summary and export/save

### Key Features

- **Intelligent Analysis**: ClinicalBERT analyzes clinical notes to suggest conditions
- **ICD-10 Mapping**: Authi 1.0 provides accurate ICD-10 code mapping
- **Plan-Specific Filtering**: Medications filtered by medical aid plan coverage
- **Evidence Management**: Upload and organize supporting documentation
- **Motivation Handling**: Provide clinical justification for plan exclusions
- **Claim Generation**: Compile complete, compliant claim files

## Data Sources

The application uses CSV data files containing:

- **Conditions**: ICD-10 codes and descriptions for supported conditions
- **Medicines**: Medication lists with CDA values and plan restrictions
- **Treatments**: Diagnostic and management protocol procedures

## Development

### Adding New Conditions

1. Update CSV files in `public/data/`
2. Modify condition detection logic in `lib/services.ts`
3. Update TypeScript interfaces in `types/index.ts`

### Customizing UI

- Modify Tailwind configuration in `tailwind.config.js`
- Update component styles in individual component files
- Customize global styles in `app/globals.css`

### Extending Functionality

- Add new step components in `components/steps/`
- Implement additional services in `lib/services.ts`
- Update data models in `types/index.ts`

## Disclaimer

This application is designed for medical professionals and should be used in accordance with medical practice guidelines. All AI-generated suggestions should be reviewed and confirmed by qualified medical practitioners before implementation.

## License

This project is proprietary software developed for SaluLink medical applications.

## Support

For technical support or feature requests, please contact the development team.
