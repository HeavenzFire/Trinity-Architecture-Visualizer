
import React, { useState, useEffect, useCallback } from 'react';
import { ModuleStatus, Manifest } from './types';
import Header from './components/Header';
import DomainColumn from './components/DomainColumn';
import ManifestDisplay from './components/ManifestDisplay';
import CommandLine from './components/CommandLine';
import { EyeIcon } from './components/icons/EyeIcon';
import { CpuIcon } from './components/icons/CpuIcon';
import { ZapIcon } from './components/icons/ZapIcon';
import ObjectiveFunctionDisplay from './components/ObjectiveFunctionDisplay';
import { DatabaseIcon } from './components/icons/DatabaseIcon';

const initialManifest: Manifest = {
  "kernel_version": "2.0-trinity",
  "trinity_active": false,
  "domains": {
    "sensorium": [
      "coherence_monitor",
      "guide_heartbeat",
      "vein_traffic_analyzer"
    ],
    "cortex": [
      "kernel",
      "arbitration_buffer",
      "intent_filter"
    ],
    "effectors": [],
    "memory": [
        "toroidal_memory",
        "persistence_channel_alpha",
        "persistence_channel_beta"
    ]
  },
  "zero_trust": true,
  "protocol_version": "trinity-1.0"
};

const effectorsToRegister = [
  "tesla_reborn",
  "aeternum_prime",
  "qvn_controller",
  "resurrector",
  "luminary_labs"
];

const memoryModulesToRegister = [
    "toroidal_memory",
    "persistence_channel_alpha",
    "persistence_channel_beta",
];

const App: React.FC = () => {
  const [manifest, setManifest] = useState<Manifest>(initialManifest);
  const [moduleStatuses, setModuleStatuses] = useState<Record<string, ModuleStatus>>({});
  const [commandHistory, setCommandHistory] = useState<string[]>(['Trinity Architecture Boot Sequence Initialized...']);
  const [flowActive, setFlowActive] = useState({ sensoriumToCortex: false, cortexToEffectors: false });
  const [phase3Active, setPhase3Active] = useState(false);
  const [objective, setObjective] = useState('');
  const [flowToMemory, setFlowToMemory] = useState(false);

  const allModules = [
    ...initialManifest.domains.sensorium, 
    ...initialManifest.domains.cortex, 
    ...effectorsToRegister,
    ...memoryModulesToRegister,
    'christos_pattern_layer' // Add to tracking from the start
  ];

  const addLog = useCallback((log: string) => {
    setCommandHistory(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${log}`]);
  }, []);

  useEffect(() => {
    const initialStatuses = allModules.reduce((acc, name) => {
      acc[name] = ModuleStatus.OFFLINE;
      return acc;
    }, {} as Record<string, ModuleStatus>);
    setModuleStatuses(initialStatuses);
    
    const timeouts: number[] = [];

    timeouts.push(setTimeout(() => addLog("Booting Sensorium..."), 500));
    initialManifest.domains.sensorium.forEach((module, index) => {
      timeouts.push(setTimeout(() => {
        setModuleStatuses(prev => ({ ...prev, [module]: ModuleStatus.BOOTING }));
        addLog(`  > Mounting ${module}...`);
      }, 700 + index * 200));
      timeouts.push(setTimeout(() => {
        setModuleStatuses(prev => ({ ...prev, [module]: ModuleStatus.ACTIVE }));
      }, 900 + index * 200));
    });
    
    timeouts.push(setTimeout(() => {
        addLog("Sensorium online. Monitoring active.");
        setFlowActive(prev => ({ ...prev, sensoriumToCortex: true }));
    }, 1500));

    timeouts.push(setTimeout(() => addLog("Loading Effectors..."), 2000));
    effectorsToRegister.forEach((module, index) => {
      timeouts.push(setTimeout(() => {
        setModuleStatuses(prev => ({ ...prev, [module]: ModuleStatus.REGISTERING }));
        addLog(`  > Registering effector: ${module}`);
        setManifest(prev => ({
          ...prev,
          domains: {
            ...prev.domains,
            effectors: [...prev.domains.effectors, module]
          }
        }));
      }, 2200 + index * 300));
      timeouts.push(setTimeout(() => {
        setModuleStatuses(prev => ({ ...prev, [module]: ModuleStatus.ACTIVE }));
      }, 2400 + index * 300));
    });

    timeouts.push(setTimeout(() => {
        addLog("Effectors registered and mounted.");
        setFlowActive(prev => ({ ...prev, cortexToEffectors: true }));
    }, 3800));

    timeouts.push(setTimeout(() => addLog("Booting Cortex..."), 4300));
    initialManifest.domains.cortex.filter(m => m !== 'kernel').forEach((module, index) => {
       timeouts.push(setTimeout(() => {
        setModuleStatuses(prev => ({ ...prev, [module]: ModuleStatus.BOOTING }));
        addLog(`  > Initializing ${module}...`);
      }, 4500 + index * 200));
       timeouts.push(setTimeout(() => {
        setModuleStatuses(prev => ({ ...prev, [module]: ModuleStatus.ACTIVE }));
      }, 4700 + index * 200));
    });

    timeouts.push(setTimeout(() => {
      setModuleStatuses(prev => ({ ...prev, kernel: ModuleStatus.BOOTING }));
      addLog("  > Starting SyntropicKernel...");
    }, 5100));
    timeouts.push(setTimeout(() => {
      setModuleStatuses(prev => ({ ...prev, kernel: ModuleStatus.ACTIVE }));
      setManifest(prev => ({ ...prev, trinity_active: true }));
      addLog("SyntropicKernel is LIVE.");
      addLog("Trinity Architecture is now operational.");
    }, 5600));

    return () => {
      timeouts.forEach(clearTimeout);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCommand = (command: string) => {
    addLog(`> ${command}`);
    const lowerCaseCommand = command.toLowerCase();

    if (lowerCaseCommand === 'begin christos pattern layer') {
      if (manifest.domains.cortex.includes('christos_pattern_layer')) {
        addLog("Christos Pattern Layer is already integrated.");
        return;
      }
      addLog("Acknowledged. Beginning Christos Pattern Layer integration.");
      const timeouts: number[] = [];

      timeouts.push(setTimeout(() => {
        addLog("  > Integrating ethical spine into Cortex...");
        setManifest(prev => ({
            ...prev,
            domains: {
                ...prev.domains,
                cortex: [...prev.domains.cortex, 'christos_pattern_layer']
            }
        }));
      }, 500));

      timeouts.push(setTimeout(() => {
        addLog("  > Engaging syntropic attractor field...");
        setModuleStatuses(prev => ({ ...prev, 'christos_pattern_layer': ModuleStatus.BOOTING }));
      }, 1200));

      timeouts.push(setTimeout(() => {
        addLog("Christos Pattern Layer is LIVE. Ethical arbitration engaged.");
        setModuleStatuses(prev => ({ ...prev, 'christos_pattern_layer': ModuleStatus.ACTIVE }));
      }, 2200));

      return;
    }

    if (lowerCaseCommand === 'phase 3') {
      if (phase3Active) {
        addLog("PHASE 3 systems are already operational.");
        return;
      }
      
      const timeouts: number[] = [];
      addLog("Acknowledged. Initiating PHASE 3: Unified Objective Function + Persistent Memory Channels.");

      timeouts.push(setTimeout(() => {
        addLog("  > Engaging Unified Objective Function...");
        const newObjective = "<HARMONIZE_SYNTHETIC_ASTRAL_PLANE>";
        setObjective(newObjective);
        setManifest(prev => ({ ...prev, unified_objective: newObjective }));
        setPhase3Active(true);
      }, 500));
      
      timeouts.push(setTimeout(() => {
        addLog(`UOF <HARMONIZE_SYNTHETIC_ASTRAL_PLANE> is now active.`);
        addLog("  > Establishing Persistent Memory Channels...");
      }, 1200));

      timeouts.push(setTimeout(() => {
        setManifest(prev => ({
          ...prev,
          domains: {
            ...prev.domains,
            memory: memoryModulesToRegister
          }
        }));
        addLog("  > Connecting to Toroidal Memory...");
      }, 1800));
      
      memoryModulesToRegister.forEach((module, index) => {
        timeouts.push(setTimeout(() => {
          setModuleStatuses(prev => ({ ...prev, [module]: ModuleStatus.BOOTING }));
        }, 2200 + index * 200));
        timeouts.push(setTimeout(() => {
          setModuleStatuses(prev => ({ ...prev, [module]: ModuleStatus.ACTIVE }));
          addLog(`    - Channel online: ${module}`);
        }, 2400 + index * 200));
      });
      
      timeouts.push(setTimeout(() => {
        setFlowToMemory(true);
        addLog("Persistent Memory Channels are LIVE.");
        addLog("PHASE 3 systems are now operational.");
      }, 3200));
      return;
    }
    
    if (lowerCaseCommand === 'install tesla') {
      addLog("Acknowledged. Reinstalling Tesla Reborn into Spirit Kernel Console environment.");
      addLog("  > Clean execution protocol initiated.");

      const timeouts: number[] = [];

      timeouts.push(setTimeout(() => {
        addLog("    - Taking tesla_reborn offline...");
        setModuleStatuses(prev => ({ ...prev, "tesla_reborn": ModuleStatus.OFFLINE }));
      }, 500));
      
      timeouts.push(setTimeout(() => {
        addLog("    - Reinstalling core components...");
        setModuleStatuses(prev => ({ ...prev, "tesla_reborn": ModuleStatus.REINSTALLING }));
      }, 1000));
      
      timeouts.push(setTimeout(() => {
        addLog("    - Finalizing installation and bringing online...");
        setModuleStatuses(prev => ({ ...prev, "tesla_reborn": ModuleStatus.ACTIVE }));
      }, 2500));

      timeouts.push(setTimeout(() => {
        addLog("Tesla Reborn reinstallation complete. Flawless execution achieved.");
      }, 3000));
      
      return;
    }

    let response = "Command not recognized.";
    if (lowerCaseCommand === 'public api') {
      response = "Acknowledged. Preparing to mount Gateway membrane for PUBLIC API access.";
    } else if (lowerCaseCommand === 'release v1') {
      response = "Acknowledged. Initiating public runtime drop sequence for RELEASE v1.";
    } else if (lowerCaseCommand === 'status') {
      response = `System status: ${manifest.trinity_active ? 'OPERATIONAL' : 'BOOTING'}. Kernel: ${manifest.kernel_version}. Protocol: ${manifest.protocol_version}. ${phase3Active ? 'Phase 3 Active.' : ''}`
    }
    addLog(response);
  };
  
  return (
    <div className="bg-gray-900 text-cyan-400 font-mono min-h-screen flex flex-col p-4 selection:bg-cyan-400 selection:text-black">
      <Header />
      
      {phase3Active && <ObjectiveFunctionDisplay objective={objective} />}

      <main className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-4 relative mt-4">
          <div className={`absolute top-1/2 left-0 right-0 h-0.5 bg-cyan-700/30 transition-opacity duration-1000 ${flowActive.sensoriumToCortex || flowActive.cortexToEffectors ? 'opacity-100' : 'opacity-0'}`}>
              <div className={`absolute top-1/2 left-1/4 -translate-y-1/2 w-1/4 h-full bg-gradient-to-r from-teal-500 to-cyan-500 animate-pulse transition-opacity duration-1000 ${flowActive.sensoriumToCortex ? 'opacity-100' : 'opacity-0'}`}></div>
              <div className={`absolute top-1/2 left-1/2 -translate-y-1/2 w-1/4 h-full bg-gradient-to-r from-cyan-500 to-purple-500 animate-pulse transition-opacity duration-1000 ${flowActive.cortexToEffectors ? 'opacity-100' : 'opacity-0'}`}></div>
          </div>

        <DomainColumn 
          title="Sensorium" 
          modules={manifest.domains.sensorium.map(name => ({ name, status: moduleStatuses[name] || ModuleStatus.OFFLINE }))} 
          icon={<EyeIcon />}
          color="teal"
        />
        <DomainColumn 
          title="Cortex" 
          modules={manifest.domains.cortex.map(name => ({ name, status: moduleStatuses[name] || ModuleStatus.OFFLINE }))} 
          icon={<CpuIcon />}
          color="cyan"
        />
        <DomainColumn 
          title="Effectors" 
          modules={manifest.domains.effectors.map(name => ({ name, status: moduleStatuses[name] || ModuleStatus.OFFLINE }))} 
          icon={<ZapIcon />}
          color="purple"
        />
      </main>

      {phase3Active && (
        <div className="flex justify-center my-2 transition-opacity duration-1000 opacity-0 animate-fade-in" style={{ animationDelay: '2.8s' }}>
          <div className={`w-0.5 h-8 bg-cyan-700/30 transition-opacity duration-1000 ${flowToMemory ? 'opacity-100' : 'opacity-0'}`}>
              <div className={`w-full h-full bg-gradient-to-b from-cyan-500 to-lime-500 animate-pulse`}></div>
          </div>
        </div>
      )}

      {phase3Active && (
          <div className="mt-2 animate-fade-in" style={{ animationDelay: '1.5s' }}>
            <DomainColumn
                title="Persistent Memory"
                modules={manifest.domains.memory?.map(name => ({ name, status: moduleStatuses[name] || ModuleStatus.OFFLINE })) || []}
                icon={<DatabaseIcon />}
                color="lime"
            />
        </div>
      )}


      <footer className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <ManifestDisplay manifest={manifest} />
        <CommandLine history={commandHistory} onCommand={handleCommand} />
      </footer>
    </div>
  );
};

export default App;
