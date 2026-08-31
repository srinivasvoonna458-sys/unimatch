import { AcademicCourse, Skill } from '../types';

export const ALL_ACADEMIC_COURSES: AcademicCourse[] = [
  {
    id: 'course-cse',
    name: 'Computer Science & Engineering / IT',
    code: 'CSE / IT',
    category: 'Computing & Software',
    degrees: ['B.Tech', 'B.E.', 'M.Tech', 'BCA', 'MCA'],
    icon: 'Terminal',
    description: 'Core software engineering, algorithms, system architecture, distributed computing, and full-stack cloud applications.',
    coreBranches: ['CSE', 'Information Technology', 'CSBS', 'Software Engineering'],
    inDemandRoles: ['Full-Stack Software Engineer', 'Backend Developer', 'Cloud & DevOps Architect', 'System Engineer'],
    recommendedSkills: [
      { skillName: 'DSA', category: 'Software Engineering', priority: 'High', level: 'Foundation', description: 'Data structures & algorithmic problem solving for tech interviews' },
      { skillName: 'Python', category: 'Programming', priority: 'High', level: 'Foundation', description: 'Scripting, backend development, and data automation' },
      { skillName: 'Java', category: 'Programming', priority: 'High', level: 'Foundation', description: 'Object-oriented programming, Spring Boot enterprise systems' },
      { skillName: 'C++', category: 'Programming', priority: 'High', level: 'Foundation', description: 'Low-latency systems, competitive coding, core OS fundamentals' },
      { skillName: 'JavaScript', category: 'Programming', priority: 'High', level: 'Core Domain', description: 'Asynchronous frontend and Node.js backend runtimes' },
      { skillName: 'TypeScript', category: 'Programming', priority: 'High', level: 'Core Domain', description: 'Strictly typed full-stack modern web engineering' },
      { skillName: 'React', category: 'Web', priority: 'High', level: 'Core Domain', description: 'Component-driven reactive frontend UI architecture' },
      { skillName: 'Node.js', category: 'Web', priority: 'High', level: 'Core Domain', description: 'Event-driven scalable microservice backend APIs' },
      { skillName: 'SQL', category: 'Data', priority: 'High', level: 'Core Domain', description: 'Relational data query optimization, indexing, and modeling' },
      { skillName: 'PostgreSQL', category: 'Data', priority: 'High', level: 'Core Domain', description: 'Advanced relational database with JSONB and concurrency support' },
      { skillName: 'Docker', category: 'Cloud/DevOps', priority: 'High', level: 'Industry/Production', description: 'Containerizing services for reproducible cloud deployments' },
      { skillName: 'Kubernetes', category: 'Cloud/DevOps', priority: 'Medium', level: 'Industry/Production', description: 'Container orchestration, pod autoscaling, and service mesh' },
      { skillName: 'AWS', category: 'Cloud/DevOps', priority: 'High', level: 'Industry/Production', description: 'Deploying scalable architectures on EC2, S3, RDS, Lambda' },
      { skillName: 'System Design', category: 'Software Engineering', priority: 'High', level: 'Specialized', description: 'High-level and low-level scalable distributed system architecture' },
      { skillName: 'Git', category: 'Software Engineering', priority: 'High', level: 'Foundation', description: 'Version control workflows, PR reviews, and CI/CD pipelines' }
    ],
    roadmap: [
      { stage: 'Semester 1-2: Fundamentals', semesterRange: 'Sem 1-2', focus: 'Programming syntax, discrete math, basic logic and Git', keySkills: ['C', 'C++', 'Python', 'Git'] },
      { stage: 'Semester 3-4: Core Computer Science', semesterRange: 'Sem 3-4', focus: 'Data structures, algorithms, DBMS, and operating systems', keySkills: ['DSA', 'OOP', 'SQL', 'DBMS', 'OS Concepts'] },
      { stage: 'Semester 5-6: Full Stack & Cloud Mastery', semesterRange: 'Sem 5-6', focus: 'Full-stack application building, REST APIs, Docker, and AWS', keySkills: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'] },
      { stage: 'Semester 7-8: Production & System Design', semesterRange: 'Sem 7-8', focus: 'High-concurrency system design, distributed systems, capstones', keySkills: ['System Design', 'Kubernetes', 'Redis', 'CI/CD'] }
    ]
  },
  {
    id: 'course-aiml',
    name: 'Artificial Intelligence & Data Science',
    code: 'AI & Data Science',
    category: 'Computing & Software',
    degrees: ['B.Tech (AI/ML)', 'B.Tech (Data Science)', 'M.Tech AI', 'M.Sc Data Science'],
    icon: 'BrainCircuit',
    description: 'Statistical modeling, deep learning architectures, Generative AI & LLMs, computer vision, NLP, and end-to-end MLOps pipelines.',
    coreBranches: ['AIML', 'Data Science', 'Artificial Intelligence', 'Machine Learning'],
    inDemandRoles: ['AI/ML Engineer', 'Data Scientist', 'LLM / GenAI Engineer', 'Computer Vision Specialist', 'MLOps Engineer'],
    recommendedSkills: [
      { skillName: 'Python', category: 'Programming', priority: 'High', level: 'Foundation', description: 'De-facto ecosystem language for NumPy, Pandas, and PyTorch' },
      { skillName: 'Statistics', category: 'Data', priority: 'High', level: 'Foundation', description: 'Probability, hypothesis testing, distributions, calculus for gradient descent' },
      { skillName: 'Pandas', category: 'Data', priority: 'High', level: 'Foundation', description: 'Data wrangling, cleaning, exploratory data analysis' },
      { skillName: 'NumPy', category: 'Data', priority: 'High', level: 'Foundation', description: 'High-performance multidimensional vector & matrix math' },
      { skillName: 'Machine Learning', category: 'AI/ML', priority: 'High', level: 'Core Domain', description: 'Supervised/unsupervised algorithms: regression, trees, clustering, ensembles' },
      { skillName: 'Scikit-learn', category: 'AI/ML', priority: 'High', level: 'Core Domain', description: 'Classical ML model training, feature engineering, and cross-validation' },
      { skillName: 'Deep Learning', category: 'AI/ML', priority: 'High', level: 'Core Domain', description: 'Feedforward networks, backpropagation, CNNs, RNNs, transformers' },
      { skillName: 'PyTorch', category: 'AI/ML', priority: 'High', level: 'Core Domain', description: 'Dynamic neural network construction, autograd, and GPU acceleration' },
      { skillName: 'TensorFlow', category: 'AI/ML', priority: 'Medium', level: 'Core Domain', description: 'Model training and production inference with Keras' },
      { skillName: 'Natural Language Processing', category: 'AI/ML', priority: 'High', level: 'Industry/Production', description: 'Tokenization, embeddings, sentiment analysis, attention mechanisms' },
      { skillName: 'Computer Vision', category: 'AI/ML', priority: 'High', level: 'Industry/Production', description: 'Image filtering, object detection (YOLO), OpenCV image processing' },
      { skillName: 'Generative AI', category: 'AI/ML', priority: 'High', level: 'Specialized', description: 'LLMs, prompt engineering, RAG pipelines, fine-tuning, embeddings' },
      { skillName: 'LangChain', category: 'AI/ML', priority: 'High', level: 'Specialized', description: 'Chaining LLM agents, tools, memory, and vector databases' },
      { skillName: 'MLOps', category: 'AI/ML', priority: 'High', level: 'Specialized', description: 'Model versioning (MLflow), tracking, containerized model serving' }
    ],
    roadmap: [
      { stage: 'Semester 1-2: Math & Python Foundations', semesterRange: 'Sem 1-2', focus: 'Linear algebra, multivariate calculus, Python fundamentals', keySkills: ['Python', 'NumPy', 'Pandas', 'Statistics'] },
      { stage: 'Semester 3-4: Classical ML & Feature Engineering', semesterRange: 'Sem 3-4', focus: 'Supervised/unsupervised algorithms, data preprocessing, SQL', keySkills: ['Machine Learning', 'Scikit-learn', 'SQL', 'Data Analysis'] },
      { stage: 'Semester 5-6: Deep Learning, NLP & CV', semesterRange: 'Sem 5-6', focus: 'PyTorch models, convolutional networks, transformers, embeddings', keySkills: ['Deep Learning', 'PyTorch', 'Computer Vision', 'Natural Language Processing'] },
      { stage: 'Semester 7-8: GenAI, RAG & Production MLOps', semesterRange: 'Sem 7-8', focus: 'Building LLM applications, agentic workflows, MLOps deployment', keySkills: ['Generative AI', 'LangChain', 'MLOps', 'FastAPI', 'Docker'] }
    ]
  },
  {
    id: 'course-ece',
    name: 'Electronics & Communication (ECE)',
    code: 'ECE',
    category: 'Hardware & Systems',
    degrees: ['B.Tech', 'B.E.', 'M.Tech VLSI', 'M.Tech Embedded'],
    icon: 'Cpu',
    description: 'Digital electronics, VLSI semiconductor design, embedded firmware, IoT microcontrollers, signal processing, and RF communications.',
    coreBranches: ['ECE', 'Electronics & Telecommunication', 'Electronics & Instrumentation'],
    inDemandRoles: ['VLSI Design / Verification Engineer', 'Embedded Firmware Engineer', 'IoT Solutions Architect', 'Hardware Design Engineer'],
    recommendedSkills: [
      { skillName: 'C', category: 'Programming', priority: 'High', level: 'Foundation', description: 'Low-level hardware access, pointer memory arithmetic' },
      { skillName: 'Verilog', category: 'Electronics/Hardware', priority: 'High', level: 'Core Domain', description: 'Hardware description language for RTL synthesis and FPGA simulation' },
      { skillName: 'VLSI', category: 'Electronics/Hardware', priority: 'High', level: 'Core Domain', description: 'CMOS logic design, ASIC layout, static timing analysis (STA)' },
      { skillName: 'Embedded Systems', category: 'Electronics/Hardware', priority: 'High', level: 'Core Domain', description: 'Bare-metal programming, FreeRTOS, memory-constrained firmware' },
      { skillName: 'Microcontrollers', category: 'Electronics/Hardware', priority: 'High', level: 'Core Domain', description: 'STM32, ARM Cortex-M, PIC, ESP32 register-level peripheral drivers' },
      { skillName: 'Arduino', category: 'Electronics/Hardware', priority: 'Medium', level: 'Foundation', description: 'Rapid hardware prototyping and sensor interfacing' },
      { skillName: 'Raspberry Pi', category: 'Electronics/Hardware', priority: 'Medium', level: 'Core Domain', description: 'Single-board Linux computing, edge computer vision' },
      { skillName: 'IoT', category: 'Electronics/Hardware', priority: 'High', level: 'Industry/Production', description: 'MQTT, CoAP, BLE, Wi-Fi connected telemetry sensor networks' },
      { skillName: 'Sensors', category: 'Electronics/Hardware', priority: 'High', level: 'Foundation', description: 'I2C, SPI, UART bus protocol communication with analog/digital transducers' },
      { skillName: 'Python', category: 'Programming', priority: 'High', level: 'Foundation', description: 'Hardware test automation, signal plotting, PySerial control' },
      { skillName: 'Linux', category: 'Cloud/DevOps', priority: 'High', level: 'Industry/Production', description: 'Embedded Linux kernel building, Device Tree, shell scripting' }
    ],
    roadmap: [
      { stage: 'Semester 1-2: Circuit & Logic Fundamentals', semesterRange: 'Sem 1-2', focus: 'Electronic devices, network theory, digital logic design, C coding', keySkills: ['C', 'Digital Logic', 'Arduino', 'Circuit Theory'] },
      { stage: 'Semester 3-4: Microprocessors & RTL Design', semesterRange: 'Sem 3-4', focus: '8051/ARM architecture, Verilog HDL coding, signals & systems', keySkills: ['Verilog', 'Microcontrollers', 'Sensors', 'Python'] },
      { stage: 'Semester 5-6: Embedded Firmware & IoT', semesterRange: 'Sem 5-6', focus: 'STM32 bare-metal, RTOS, IoT telemetry, wireless protocols', keySkills: ['Embedded Systems', 'IoT', 'Raspberry Pi', 'Linux'] },
      { stage: 'Semester 7-8: Advanced VLSI & Edge AI', semesterRange: 'Sem 7-8', focus: 'FPGA implementation, ASIC physical design, TinyML on microcontrollers', keySkills: ['VLSI', 'SystemVerilog', 'Edge AI', 'Robotics'] }
    ]
  },
  {
    id: 'course-eee',
    name: 'Electrical & Electronics Engineering (EEE)',
    code: 'EEE',
    category: 'Hardware & Systems',
    degrees: ['B.Tech EEE', 'B.E. Electrical', 'M.Tech Power Systems'],
    icon: 'Zap',
    description: 'Power generation, high-voltage grids, electric vehicle powertrains, power electronics converters, battery management, and industrial PLC automation.',
    coreBranches: ['EEE', 'Electrical Engineering', 'Power Systems'],
    inDemandRoles: ['Power Systems Engineer', 'EV Powertrain / BMS Engineer', 'Power Electronics Specialist', 'Industrial Automation Engineer'],
    recommendedSkills: [
      { skillName: 'MATLAB / Simulink', category: 'Electrical & Power', priority: 'High', level: 'Foundation', description: 'Power grid simulation, motor control loops, inverter modeling' },
      { skillName: 'Power Systems', category: 'Electrical & Power', priority: 'High', level: 'Core Domain', description: 'Load flow analysis, fault calculation, grid synchronization' },
      { skillName: 'Power Electronics', category: 'Electrical & Power', priority: 'High', level: 'Core Domain', description: 'Buck-boost DC-DC converters, PWM inverters, IGBT gate drivers' },
      { skillName: 'Electric Vehicles & BMS', category: 'Electrical & Power', priority: 'High', level: 'Industry/Production', description: 'Lithium-ion battery state-of-charge (SoC), thermal management, motor drives' },
      { skillName: 'PLC & SCADA', category: 'Electrical & Power', priority: 'High', level: 'Industry/Production', description: 'Ladder logic programming, industrial HMIs, Siemens/Allen-Bradley controllers' },
      { skillName: 'Control Systems', category: 'Electrical & Power', priority: 'High', level: 'Core Domain', description: 'PID tuning, state-space representations, stability analysis' },
      { skillName: 'C', category: 'Programming', priority: 'Medium', level: 'Foundation', description: 'Digital signal controllers (DSP) and microcontroller firmware' },
      { skillName: 'Python', category: 'Programming', priority: 'High', level: 'Foundation', description: 'Renewable solar/wind forecasting, smart grid data analysis' }
    ],
    roadmap: [
      { stage: 'Semester 1-2: Electrical Circuits & Machines', semesterRange: 'Sem 1-2', focus: 'AC/DC circuits, magnetic circuits, transformers, DC machines', keySkills: ['Circuit Analysis', 'Transformers', 'C', 'MATLAB Basics'] },
      { stage: 'Semester 3-4: Power Systems & Electronics', semesterRange: 'Sem 3-4', focus: 'Transmission lines, induction motors, power semiconductors', keySkills: ['MATLAB / Simulink', 'Power Electronics', 'Control Systems'] },
      { stage: 'Semester 5-6: EV Technology & Smart Grid', semesterRange: 'Sem 5-6', focus: 'Battery management systems, EV motors, inverter controls', keySkills: ['Electric Vehicles & BMS', 'Microcontrollers', 'Python'] },
      { stage: 'Semester 7-8: Industrial Automation & Power Grid Capstone', semesterRange: 'Sem 7-8', focus: 'PLC/SCADA industrial controllers, renewable energy integration', keySkills: ['PLC & SCADA', 'Smart Grids', 'High Voltage Engineering'] }
    ]
  },
  {
    id: 'course-mech',
    name: 'Mechanical & Automation Engineering',
    code: 'MECH',
    category: 'Design & Manufacturing',
    degrees: ['B.Tech Mechanical', 'B.E. Automobile', 'M.Tech CAD/CAM', 'M.Tech Robotics'],
    icon: 'Cog',
    description: '3D Computer-Aided Design (CAD), finite element structural analysis (FEA), computational fluid dynamics (CFD), robotics, mechatronics, and smart manufacturing.',
    coreBranches: ['Mechanical', 'Automobile', 'Mechatronics', 'Production Engineering'],
    inDemandRoles: ['CAD / Product Design Engineer', 'FEA / Simulation Analyst', 'Robotics & Automation Engineer', 'Thermal & CFD Specialist', 'Manufacturing Engineer'],
    recommendedSkills: [
      { skillName: 'SolidWorks', category: 'Mechanical & CAD', priority: 'High', level: 'Foundation', description: '3D parametric solid modeling, sheet metal, assembly creation, 2D drafting' },
      { skillName: 'AutoCAD Mechanical', category: 'Mechanical & CAD', priority: 'High', level: 'Foundation', description: 'Geometric dimensioning & tolerancing (GD&T), orthographic drawings' },
      { skillName: 'ANSYS FEA', category: 'Mechanical & CAD', priority: 'High', level: 'Core Domain', description: 'Static structural, modal, harmonic stress, and deformation simulation' },
      { skillName: 'ANSYS Fluent (CFD)', category: 'Mechanical & CAD', priority: 'High', level: 'Core Domain', description: 'Aerodynamic drag, heat transfer, and fluid flow velocity modeling' },
      { skillName: 'CATIA / Siemens NX', category: 'Mechanical & CAD', priority: 'Medium', level: 'Industry/Production', description: 'Aerospace & automotive complex surfacing and master models' },
      { skillName: 'Robotics & ROS', category: 'Mechanical & CAD', priority: 'High', level: 'Industry/Production', description: 'Robot Operating System (ROS 2), inverse kinematics, Gazebo simulations' },
      { skillName: '3D Printing & Rapid Prototyping', category: 'Mechanical & CAD', priority: 'High', level: 'Foundation', description: 'FDM/SLA slicer software (Cura), DFM (Design for Manufacturing)' },
      { skillName: 'CNC Programming & G-Code', category: 'Mechanical & CAD', priority: 'Medium', level: 'Core Domain', description: 'Milling & lathe toolpath generation via Mastercam' },
      { skillName: 'Python', category: 'Programming', priority: 'High', level: 'Foundation', description: 'Parametric design scripting and automated engineering calculations' }
    ],
    roadmap: [
      { stage: 'Semester 1-2: Drafting & Engineering Mechanics', semesterRange: 'Sem 1-2', focus: 'Statics, dynamics, engineering drawing standards, workshop practice', keySkills: ['AutoCAD Mechanical', 'Engineering Mechanics', 'Workshop Tools'] },
      { stage: 'Semester 3-4: 3D CAD & Mechanics of Materials', semesterRange: 'Sem 3-4', focus: 'Stress-strain calculations, fluid mechanics, 3D parametric CAD modeling', keySkills: ['SolidWorks', '3D Printing & Rapid Prototyping', 'Thermodynamics'] },
      { stage: 'Semester 5-6: FEA, CFD & Thermal Analysis', semesterRange: 'Sem 5-6', focus: 'Finite element mesh generation, structural simulation, CFD aerodynamics', keySkills: ['ANSYS FEA', 'ANSYS Fluent (CFD)', 'Python for Engineering'] },
      { stage: 'Semester 7-8: Robotics, Autonomous Systems & DFM', semesterRange: 'Sem 7-8', focus: 'ROS-powered robotic arms, AGVs, automated manufacturing', keySkills: ['Robotics & ROS', 'CATIA / Siemens NX', 'CNC Programming & G-Code'] }
    ]
  },
  {
    id: 'course-civil',
    name: 'Civil & Structural Engineering',
    code: 'CIVIL',
    category: 'Infrastructure & Construction',
    degrees: ['B.Tech Civil', 'B.E. Structural', 'M.Tech Structural', 'M.Tech Geotech'],
    icon: 'Building2',
    description: 'Structural building information modeling (BIM), steel & concrete design, geotechnical analysis, GIS spatial mapping, and construction project management.',
    coreBranches: ['Civil', 'Structural Engineering', 'Construction Management'],
    inDemandRoles: ['Structural Design Engineer', 'BIM Coordinator', 'GIS & Remote Sensing Analyst', 'Site Construction Project Manager'],
    recommendedSkills: [
      { skillName: 'AutoCAD Civil', category: 'Civil & Structural', priority: 'High', level: 'Foundation', description: 'Architectural blueprints, site layout plans, elevation drafting' },
      { skillName: 'Revit (BIM)', category: 'Civil & Structural', priority: 'High', level: 'Core Domain', description: '3D Building Information Modeling, architectural & structural coordination' },
      { skillName: 'STAAD.Pro', category: 'Civil & Structural', priority: 'High', level: 'Core Domain', description: 'RCC & steel structure load analysis, wind & earthquake code design' },
      { skillName: 'ETABS', category: 'Civil & Structural', priority: 'High', level: 'Industry/Production', description: 'Multi-story commercial skyscraper seismic response analysis' },
      { skillName: 'ArcGIS / QGIS', category: 'Civil & Structural', priority: 'High', level: 'Core Domain', description: 'Geographical Information System (GIS) terrain mapping, hydrology surveys' },
      { skillName: 'Primavera P6 / MS Project', category: 'Civil & Structural', priority: 'Medium', level: 'Industry/Production', description: 'Construction project Gantt scheduling, resource allocation, cost budgeting' },
      { skillName: 'Total Station & Surveying', category: 'Civil & Structural', priority: 'High', level: 'Foundation', description: 'Land contouring, levelling, digital theodolite coordinates' }
    ],
    roadmap: [
      { stage: 'Semester 1-2: Surveying & Basic Drafting', semesterRange: 'Sem 1-2', focus: 'Plane surveying, strength of materials, AutoCAD 2D drafting', keySkills: ['AutoCAD Civil', 'Total Station & Surveying', 'Material Testing'] },
      { stage: 'Semester 3-4: Structural Analysis & Geotech', semesterRange: 'Sem 3-4', focus: 'Bending moment, shear force diagrams, soil mechanics, concrete technology', keySkills: ['STAAD.Pro', 'Geotechnical Analysis', 'Concrete Design'] },
      { stage: 'Semester 5-6: BIM & High-Rise Design', semesterRange: 'Sem 5-6', focus: '3D BIM modeling, earthquake seismic load engineering with ETABS', keySkills: ['Revit (BIM)', 'ETABS', 'ArcGIS / QGIS'] },
      { stage: 'Semester 7-8: Construction Project Management', semesterRange: 'Sem 7-8', focus: 'Cost estimation, green building LEED criteria, Primavera scheduling', keySkills: ['Primavera P6 / MS Project', 'Sustainable Construction', 'Bridge Design'] }
    ]
  },
  {
    id: 'course-biotech',
    name: 'Biotechnology & Biomedical Engineering',
    code: 'BIOTECH / BME',
    category: 'Life Sciences & Healthcare',
    degrees: ['B.Tech Biotech', 'B.Tech Biomedical', 'M.Tech Computational Biology'],
    icon: 'Dna',
    description: 'Computational bioinformatics, genomics analysis, bioprocess scale-up, molecular docking, and biomedical medical device signal instrumentation.',
    coreBranches: ['Biotechnology', 'Biomedical Engineering', 'Bioinformatics'],
    inDemandRoles: ['Bioinformatics Scientist', 'Bioprocess Engineer', 'Clinical Data Analyst', 'Biomedical Instrumentation Engineer'],
    recommendedSkills: [
      { skillName: 'Python for Bio', category: 'Biotech & Biomedical', priority: 'High', level: 'Foundation', description: 'Biopython sequence manipulation, FASTA/FASTQ parsing' },
      { skillName: 'Bioinformatics Tools (BLAST/NCBI)', category: 'Biotech & Biomedical', priority: 'High', level: 'Foundation', description: 'Multiple sequence alignment, phylogenetic tree building' },
      { skillName: 'Molecular Docking (AutoDock/PyMOL)', category: 'Biotech & Biomedical', priority: 'High', level: 'Core Domain', description: 'Protein-ligand binding affinity, 3D macromolecule visualization' },
      { skillName: 'Next-Gen Sequencing (NGS) Analysis', category: 'Biotech & Biomedical', priority: 'High', level: 'Industry/Production', description: 'RNA-Seq differential expression, variant calling pipelines' },
      { skillName: 'Bioprocess & Fermentation', category: 'Biotech & Biomedical', priority: 'High', level: 'Core Domain', description: 'Bioreactor scaling, downstream purification, chromatography' },
      { skillName: 'R for Biostatistics', category: 'Biotech & Biomedical', priority: 'High', level: 'Core Domain', description: 'Clinical trial statistical tests, ggplot survival curves' },
      { skillName: 'Biomedical Signals & Sensors', category: 'Biotech & Biomedical', priority: 'Medium', level: 'Industry/Production', description: 'ECG, EEG, PPG biomedical signal filtering and amplification' }
    ],
    roadmap: [
      { stage: 'Semester 1-2: Biochemistry & Molecular Biology', semesterRange: 'Sem 1-2', focus: 'Cell biology, organic chemistry, programming in Python/R', keySkills: ['Python for Bio', 'Biochemistry Basics', 'Cell Culture'] },
      { stage: 'Semester 3-4: Bioinformatics & Biostatistics', semesterRange: 'Sem 3-4', focus: 'Genome databases, sequence alignment, statistical significance testing', keySkills: ['Bioinformatics Tools (BLAST/NCBI)', 'R for Biostatistics', 'Genetics'] },
      { stage: 'Semester 5-6: Molecular Modeling & Bioprocess', semesterRange: 'Sem 5-6', focus: 'Drug design, protein docking, bioreactor automation, downstream processing', keySkills: ['Molecular Docking (AutoDock/PyMOL)', 'Bioprocess & Fermentation'] },
      { stage: 'Semester 7-8: NGS Pipelines & Medical Devices', semesterRange: 'Sem 7-8', focus: 'Genomic pipeline analysis, clinical AI diagnostics, medical instrumentation', keySkills: ['Next-Gen Sequencing (NGS) Analysis', 'Biomedical Signals & Sensors'] }
    ]
  },
  {
    id: 'course-chem',
    name: 'Chemical & Process Engineering',
    code: 'CHEM',
    category: 'Process & Material Sciences',
    degrees: ['B.Tech Chemical', 'B.E. Petroleum', 'M.Tech Chemical'],
    icon: 'FlaskConical',
    description: 'Chemical process thermodynamics, Aspen Plus plant flowsheet simulation, reactor engineering, heat and mass transfer operations, and safety protocols.',
    coreBranches: ['Chemical Engineering', 'Petroleum Engineering', 'Polymer Tech'],
    inDemandRoles: ['Process Simulation Engineer', 'Plant Operations Specialist', 'Petrochemical R&D Engineer', 'EHS & Process Safety Lead'],
    recommendedSkills: [
      { skillName: 'Aspen Plus / Aspen HYSYS', category: 'Chemical & Process', priority: 'High', level: 'Core Domain', description: 'Chemical plant flowsheet steady-state and dynamic simulation' },
      { skillName: 'Process Dynamics & Control', category: 'Chemical & Process', priority: 'High', level: 'Core Domain', description: 'Feedback/feedforward distillation column and reactor control' },
      { skillName: 'Fluid Mechanics & Piping (P&ID)', category: 'Chemical & Process', priority: 'High', level: 'Foundation', description: 'Piping and instrumentation diagrams, pump sizing, pressure drops' },
      { skillName: 'Heat & Mass Transfer', category: 'Chemical & Process', priority: 'High', level: 'Foundation', description: 'Heat exchanger network synthesis (Pinch analysis), separation towers' },
      { skillName: 'Chemical Reaction Engineering', category: 'Chemical & Process', priority: 'High', level: 'Core Domain', description: 'CSTR, PFR, packed-bed reactor kinetics and conversion yields' },
      { skillName: 'Python for Process Optimization', category: 'Chemical & Process', priority: 'High', level: 'Foundation', description: 'SciPy non-linear equation solvers, regression for thermodynamic data' },
      { skillName: 'Process Safety & HAZOP', category: 'Chemical & Process', priority: 'Medium', level: 'Industry/Production', description: 'Hazard and Operability studies, safety relief valve calculations' }
    ],
    roadmap: [
      { stage: 'Semester 1-2: Material & Energy Balances', semesterRange: 'Sem 1-2', focus: 'Stoichiometry, mass balances with/without reaction, fluid properties', keySkills: ['Material Balances', 'Fluid Mechanics & Piping (P&ID)', 'Python Basics'] },
      { stage: 'Semester 3-4: Thermodynamics & Unit Operations', semesterRange: 'Sem 3-4', focus: 'VLE phase equilibrium, heat exchangers, distillation, absorption', keySkills: ['Heat & Mass Transfer', 'Chemical Reaction Engineering'] },
      { stage: 'Semester 5-6: Process Modeling & Simulation', semesterRange: 'Sem 5-6', focus: 'Aspen Plus flowsheet simulation, dynamic reactor control', keySkills: ['Aspen Plus / Aspen HYSYS', 'Process Dynamics & Control'] },
      { stage: 'Semester 7-8: Plant Design & Process Safety (HAZOP)', semesterRange: 'Sem 7-8', focus: 'Complete chemical plant techno-economic feasibility, HAZOP safety review', keySkills: ['Process Safety & HAZOP', 'Pinch Technology', 'Plant Design'] }
    ]
  },
  {
    id: 'course-business',
    name: 'Business, Management & MBA / Finance',
    code: 'MBA / BBA / FIN',
    category: 'Business & Management',
    degrees: ['MBA', 'BBA', 'B.Com', 'MMS', 'PGDM'],
    icon: 'Briefcase',
    description: 'Financial modeling, valuation analysis, product management, market strategy, agile operations, business intelligence, and growth analytics.',
    coreBranches: ['Finance', 'Marketing', 'Operations & SCM', 'Business Analytics', 'HR'],
    inDemandRoles: ['Product Manager', 'Financial Analyst', 'Management Consultant', 'Business Analyst', 'Growth Marketing Strategist'],
    recommendedSkills: [
      { skillName: 'Financial Modeling & DCF', category: 'Business & Management', priority: 'High', level: 'Core Domain', description: '3-statement financial models, discounted cash flow (DCF), LBO models' },
      { skillName: 'Advanced Excel & VBA', category: 'Business & Management', priority: 'High', level: 'Foundation', description: 'XLOOKUP, pivot tables, Monte Carlo simulation, automation macros' },
      { skillName: 'Product Management', category: 'Business & Management', priority: 'High', level: 'Core Domain', description: 'PRDs, user story writing, OKRs, customer journey mapping' },
      { skillName: 'Agile & Scrum', category: 'Business & Management', priority: 'High', level: 'Foundation', description: 'Sprint planning, backlog grooming, Jira board coordination' },
      { skillName: 'Power BI & Tableau', category: 'Business & Management', priority: 'High', level: 'Core Domain', description: 'Executive KPI dashboards, revenue cohort breakdown' },
      { skillName: 'SQL for Business Analytics', category: 'Business & Management', priority: 'High', level: 'Core Domain', description: 'Customer segmentation, churn analysis, conversion funnels' },
      { skillName: 'Market Research & Strategy', category: 'Business & Management', priority: 'High', level: 'Foundation', description: 'Porter 5 Forces, TAM/SAM/SOM estimation, competitor benchmarking' }
    ],
    roadmap: [
      { stage: 'Semester 1: Business Fundamentals & Excel', semesterRange: 'Sem 1', focus: 'Corporate finance, managerial accounting, Advanced Excel, business statistics', keySkills: ['Advanced Excel & VBA', 'Market Research & Strategy', 'Business Stats'] },
      { stage: 'Semester 2: Core Strategy & Analytics', semesterRange: 'Sem 2', focus: 'Financial statement analysis, marketing frameworks, SQL database queries', keySkills: ['SQL for Business Analytics', 'Financial Modeling & DCF', 'Agile & Scrum'] },
      { stage: 'Semester 3: Specialization & Product Tools', semesterRange: 'Sem 3', focus: 'Product roadmaps, business intelligence dashboards, digital marketing funnels', keySkills: ['Product Management', 'Power BI & Tableau', 'Valuation Models'] },
      { stage: 'Semester 4: Consulting Projects & Leadership', semesterRange: 'Sem 4', focus: 'Corporate live case studies, M&A pitch decks, executive negotiation', keySkills: ['Consulting Frameworks', 'Leadership & Negotiation'] }
    ]
  },
  {
    id: 'course-design',
    name: 'Design, UI/UX & Creative Tech',
    code: 'DES / UX',
    category: 'Creative Tech & Experience',
    degrees: ['B.Des', 'M.Des', 'B.Tech UI/UX', 'Interaction Design Diploma'],
    icon: 'Palette',
    description: 'Human-computer interaction (HCI), user research, wireframing, high-fidelity Figma prototyping, design systems, and micro-interaction animations.',
    coreBranches: ['UI/UX Design', 'Interaction Design', 'Product Design', 'Visual Communication'],
    inDemandRoles: ['Product Designer (UI/UX)', 'UX Researcher', 'Design Systems Engineer', 'Interaction / Motion Designer'],
    recommendedSkills: [
      { skillName: 'Figma & FigJam', category: 'Design & UI/UX', priority: 'High', level: 'Foundation', description: 'Auto-layout, responsive constraints, component variants, collaborative whiteboarding' },
      { skillName: 'User Research & Usability Testing', category: 'Design & UI/UX', priority: 'High', level: 'Foundation', description: 'User interviews, card sorting, persona synthesis, heuristic evaluations' },
      { skillName: 'Wireframing & Prototyping', category: 'Design & UI/UX', priority: 'High', level: 'Core Domain', description: 'Low/High-fidelity wireframes, interactive transitions and flows' },
      { skillName: 'Design Systems', category: 'Design & UI/UX', priority: 'High', level: 'Industry/Production', description: 'Design tokens, accessible color palettes, typography scales, atomic design' },
      { skillName: 'Information Architecture', category: 'Design & UI/UX', priority: 'High', level: 'Core Domain', description: 'User flow diagrams, sitemaps, navigation hierarchies' },
      { skillName: 'HTML & CSS Basics', category: 'Web', priority: 'Medium', level: 'Foundation', description: 'Understanding flexbox, grid, and CSS properties for developer handoff' },
      { skillName: 'Motion & Micro-interactions', category: 'Design & UI/UX', priority: 'Medium', level: 'Specialized', description: 'Principle / Lottie / Framer micro-interaction animations' }
    ],
    roadmap: [
      { stage: 'Semester 1-2: Visual Design & Color Theory', semesterRange: 'Sem 1-2', focus: 'Typography rules, visual hierarchy, grid systems, introduction to Figma', keySkills: ['Figma & FigJam', 'Visual Hierarchy', 'Typography'] },
      { stage: 'Semester 3-4: User Research & Wireframing', semesterRange: 'Sem 3-4', focus: 'Empathy maps, user journeys, low-fidelity wireframing, usability tests', keySkills: ['User Research & Usability Testing', 'Wireframing & Prototyping', 'Information Architecture'] },
      { stage: 'Semester 5-6: Design Systems & Advanced Prototyping', semesterRange: 'Sem 5-6', focus: 'Building scalable multi-platform design systems, micro-interactions', keySkills: ['Design Systems', 'Motion & Micro-interactions', 'HTML & CSS Basics'] },
      { stage: 'Semester 7-8: Capstone Product Portfolio & Handoff', semesterRange: 'Sem 7-8', focus: 'End-to-end case study documentation, dev handoff with design tokens', keySkills: ['UX Case Studies', 'Design Ops', 'Framer'] }
    ]
  }
];

export const PRESET_STUDENT_ACCOUNTS = [
  {
    id: 'stud-demo',
    userId: 'user-stud-demo',
    name: 'Student Learner',
    email: 'student@apex.edu',
    phone: '+91 9876543210',
    college: 'Apex Institute of Engineering & Technology',
    branch: 'CSE',
    courseId: 'course-cse',
    semester: 4,
    cgpa: 0,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    targetRoles: ['AI/ML Engineer', 'Full-Stack Developer'],
    bio: 'Undergraduate exploring machine learning, computer vision, and full-stack engineering.'
  },
  {
    id: 'stud-ece-ananya',
    userId: 'user-ece-ananya',
    name: 'Ananya Sharma',
    email: 'ananya.ece@apex.edu',
    phone: '+91 9811223344',
    college: 'Apex Institute of Engineering & Technology',
    branch: 'ECE',
    courseId: 'course-ece',
    semester: 6,
    cgpa: 8.7,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    targetRoles: ['VLSI Design Engineer', 'Embedded Systems Firmware Specialist'],
    bio: '3rd-year ECE student passionate about Verilog RTL design, RISC-V architectures, and IoT sensor integration.'
  },
  {
    id: 'stud-mech-rahul',
    userId: 'user-mech-rahul',
    name: 'Rahul Verma',
    email: 'rahul.mech@apex.edu',
    phone: '+91 9723456789',
    college: 'Apex Institute of Engineering & Technology',
    branch: 'Mechanical',
    courseId: 'course-mech',
    semester: 4,
    cgpa: 7.9,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    targetRoles: ['CAD / Product Design Engineer', 'Robotics & Automation Specialist'],
    bio: 'Mechanical engineering sophomore certified in SolidWorks and ANSYS structural simulation, active in university Formula Student team.'
  },
  {
    id: 'stud-ds-priya',
    userId: 'user-ds-priya',
    name: 'Priya Patel',
    email: 'priya.ds@apex.edu',
    phone: '+91 9988776655',
    college: 'Apex Institute of Engineering & Technology',
    branch: 'Data Science',
    courseId: 'course-aiml',
    semester: 6,
    cgpa: 9.1,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    targetRoles: ['Data Scientist', 'Generative AI & LLM Engineer'],
    bio: 'Kaggle Master and pre-final year Data Science student working on transformer model quantization and predictive health analytics.'
  },
  {
    id: 'stud-civil-aditya',
    userId: 'user-civil-aditya',
    name: 'Aditya Roy',
    email: 'aditya.civil@apex.edu',
    phone: '+91 9845012345',
    college: 'Apex Institute of Engineering & Technology',
    branch: 'Civil',
    courseId: 'course-civil',
    semester: 6,
    cgpa: 8.1,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    targetRoles: ['Structural Design Engineer', 'BIM Coordinator'],
    bio: 'Specializing in STAAD.Pro structural RCC modeling, Revit BIM coordination, and earthquake-resistant building design.'
  },
  {
    id: 'stud-biotech-kavya',
    userId: 'user-biotech-kavya',
    name: 'Kavya Reddy',
    email: 'kavya.biotech@apex.edu',
    phone: '+91 9123456780',
    college: 'Apex Institute of Engineering & Technology',
    branch: 'Biotechnology',
    courseId: 'course-biotech',
    semester: 4,
    cgpa: 8.5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    targetRoles: ['Bioinformatics Specialist', 'Bioprocess R&D Engineer'],
    bio: 'Exploring computational biology, molecular docking with AutoDock, and CRISPR genomics pipelines.'
  },
  {
    id: 'stud-mba-neha',
    userId: 'user-mba-neha',
    name: 'Neha Kapoor',
    email: 'neha.mba@apex.edu',
    phone: '+91 9789012345',
    college: 'Apex Institute of Management',
    branch: 'MBA Finance',
    courseId: 'course-business',
    semester: 2,
    cgpa: 8.8,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80',
    targetRoles: ['Product Manager', 'Financial Analyst'],
    bio: 'MBA student with expertise in DCF financial valuation, product backlog management in Jira, and Power BI executive analytics.'
  }
];
