export interface WizardData {
    // Contact
    name: string
    company: string
    email: string
    phone: string

    // Step 1: Profile
    fleetSize: string
    region: string

    // Step 2: Pain Points
    painPoints: string[] // e.g. "manual_dispatch", "cash_control"

    // Step 3: Automation Interest
    primaryGoal: string

    // Step 4: Digital Maturity
    currentSoftware: string // "excel", "legacy_erp", "none"

    // Step 5: Budget
    budgetRange: string
    timeline: string
}

export type WizardStep =
    | "contact"
    | "profile"
    | "pain-points"
    | "goals"
    | "maturity"
    | "budget"

export const STEPS: WizardStep[] = [
    "contact",
    "profile",
    "pain-points",
    "goals",
    "maturity",
    "budget"
]
