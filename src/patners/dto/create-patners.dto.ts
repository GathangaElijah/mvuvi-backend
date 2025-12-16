export class CreatePartnersDto {
  // Step 1: Owner / Operator Details
  fullName: string;
  phone: string;
  email: string;
  nationalId: string;
  role: string;
  paymentMethod: string;

  // Step 2: Facility Identity
  facilityName: string;
  facilityType: string;
  yearStarted: string;
  ownershipType: string;

  // Step 3: Location & Access
  county: string;
  town: string;
  physicalAddress: string;
  gpsCoordinates?: string;
  roadAccess: string;
  nearestMarket?: string;

  // Step 4: Storage Capacity & Technical Info
  totalCapacity: string;
  availableCapacity: string;
  temperatureRange?: string;
  powerSource: string;
  backupPower: string;
  productTypes?: string;

  // Step 5: Pricing & Billing
  pricingModel: string;
  storagePrice: string;
  minimumCharge?: string;
  longTermDiscount?: string;
  paymentTiming: string;

  // Step 6: Operations & Availability
  operatingDays: string;
  workingHours: string;
  nightAccess: string;
  peakHours?: string;
  dailyThroughput?: string;

  // Step 7: Compliance & Safety
  tradeLicense: string;
  healthCertificate?: string;
  insuranceCover?: string;
  fireSafety: string;

  // Step 8: Media Uploads
  exteriorPhoto?: any;
  interiorPhoto?: any;
  equipmentPhoto?: any;
  businessLicense?: any;

  // Step 9: Logistics & Agreement
  transportAvailability: string;
  logisticsPartners?: string;
  directPickup: string;
  termsAgreed: boolean;
  dataPrivacyAgreed: boolean;
}
