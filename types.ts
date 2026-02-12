
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  ONBOARDING = 'ONBOARDING',
  ASSETS = 'ASSETS',
  ACTIVE_DRIVERS = 'ACTIVE_DRIVERS',
  INVENTORY = 'INVENTORY',
  SERVICE_TICKET = 'SERVICE_TICKET',
  IOT_MONITOR = 'IOT_MONITOR',
  PRD_VIEWER = 'PRD_VIEWER'
}

export enum AssetStatus {
  AVAILABLE = 'AVAILABLE',
  ASSIGNED = 'ASSIGNED',
  IN_TRANSIT = 'IN_TRANSIT',
  DAMAGED = 'DAMAGED',
  UNDER_REPAIR = 'UNDER_REPAIR'
}

export interface Asset {
  id: string;
  serialNumber: string;
  type: 'BATTERY' | 'CHARGER' | 'HARNESS' | 'STRAP';
  status: AssetStatus;
  health?: number;
  location?: string;
  isSerialized: boolean;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  area: string;
  onboardingStatus: 'PENDING' | 'BGV_DONE' | 'AGREEMENT_SIGNED' | 'ACTIVE';
  kaeId: string;
  assignedAssets?: string[];
}

export interface InventoryMovement {
  id: string;
  type: 'PR' | 'PO';
  assetType: string;
  quantity: number;
  status: 'PENDING' | 'PDI_IN_PROGRESS' | 'COMPLETED' | 'REJECTED';
  date: string;
}
