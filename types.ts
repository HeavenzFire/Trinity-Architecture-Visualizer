export enum ModuleStatus {
  OFFLINE = 'OFFLINE',
  BOOTING = 'BOOTING',
  ACTIVE = 'ACTIVE',
  REGISTERING = 'REGISTERING',
  REINSTALLING = 'REINSTALLING',
}

export interface Module {
  name: string;
  status: ModuleStatus;
}

export interface Domain {
  name: string;
  modules: string[];
}

export interface Manifest {
  kernel_version: string;
  trinity_active: boolean;
  domains: {
    sensorium: string[];
    cortex: string[];
    effectors: string[];
    memory?: string[];
  };
  zero_trust: boolean;
  protocol_version: string;
  unified_objective?: string;
}