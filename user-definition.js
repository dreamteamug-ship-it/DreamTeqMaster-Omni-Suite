// ============================================================================
// COMPLETE USER DEFINITION SYSTEM
// Roles, Access Rights, Equipment, Software, Resources, Budget Allocation
// ============================================================================

class UserDefinitionSystem {
    constructor() {
        this.companies = [
            { code: 'DTQ', name: 'DreamTeQ 360', type: 'Agriculture' },
            { code: 'ALV', name: 'Altovex Global', type: 'Logistics' },
            { code: 'SAF', name: 'SinoAfriq EV', type: 'Electric Vehicles' },
            { code: 'SPK', name: 'Smart Park Ltd', type: 'Parking Solutions' },
            { code: 'UED', name: 'Urban Edge', type: 'Landscaping' },
            { code: 'DGD', name: 'Digital Den', type: 'Creative/Tech' }
        ];

        this.departments = [
            'Executive', 'Finance', 'HR', 'Legal', 'IT', 'Operations', 
            'Logistics', 'Technical', 'Creative', 'Field Operations', 
            'Maintenance', 'Sales', 'Marketing', 'Procurement'
        ];

        this.roles = this.initializeRoles();
        this.users = new Map();
        this.equipment = new Map();
        this.software = new Map();
        this.resources = new Map();
        this.budgetAllocations = new Map();
        
        this.initializeDefaultUsers();
        this.initializeEquipment();
        this.initializeSoftware();
        this.initializeResources();
    }

    initializeRoles() {
        return {
            CTO: {
                level: 1000,
                companies: 'all',
                departments: 'all',
                description: 'Chief Technology Officer - Full system access',
                sop: 'CTO-SOP-001',
                budgetMultiplier: 1.0
            },
            CEO: {
                level: 950,
                companies: 'all',
                departments: ['Executive'],
                description: 'Chief Executive Officer - Strategic access',
                sop: 'CEO-SOP-001',
                budgetMultiplier: 0.9
            },
            CFO: {
                level: 900,
                companies: 'all',
                departments: ['Finance', 'Executive'],
                description: 'Chief Financial Officer - Financial oversight',
                sop: 'CFO-SOP-001',
                budgetMultiplier: 0.85
            },
            COO: {
                level: 900,
                companies: 'all',
                departments: ['Operations', 'Executive'],
                description: 'Chief Operations Officer - Operational oversight',
                sop: 'COO-SOP-001',
                budgetMultiplier: 0.85
            },
            Admin: {
                level: 850,
                companies: 'all',
                departments: ['IT'],
                description: 'System Administrator - Technical operations',
                sop: 'ADMIN-SOP-001',
                budgetMultiplier: 0.8
            },
            'Finance Manager': {
                level: 800,
                companies: 'all',
                departments: ['Finance'],
                description: 'Financial operations manager',
                sop: 'FIN-MGR-SOP-001',
                budgetMultiplier: 0.75
            },
            'Legal Officer': {
                level: 750,
                companies: 'all',
                departments: ['Legal'],
                description: 'Legal document management',
                sop: 'LEGAL-OFF-SOP-001',
                budgetMultiplier: 0.7
            },
            'HR Manager': {
                level: 700,
                companies: 'all',
                departments: ['HR'],
                description: 'Human resources management',
                sop: 'HR-MGR-SOP-001',
                budgetMultiplier: 0.7
            },
            'Subsidiary MD': {
                level: 700,
                companies: 'single',
                departments: ['Executive'],
                description: 'Managing Director of subsidiary',
                sop: 'MD-SOP-001',
                budgetMultiplier: 0.75
            },
            'Project Manager': {
                level: 600,
                companies: 'multiple',
                departments: ['Operations', 'Projects'],
                description: 'Project execution oversight',
                sop: 'PM-SOP-001',
                budgetMultiplier: 0.65
            },
            Agronomist: {
                level: 550,
                companies: ['DTQ'],
                departments: ['Technical'],
                description: 'Agricultural specialist',
                sop: 'AGRO-SOP-001',
                budgetMultiplier: 0.6
            },
            'Fleet Manager': {
                level: 550,
                companies: ['ALV'],
                departments: ['Logistics'],
                description: 'Fleet operations manager',
                sop: 'FLEET-SOP-001',
                budgetMultiplier: 0.6
            },
            'EV Specialist': {
                level: 550,
                companies: ['SAF'],
                departments: ['Technical'],
                description: 'Electric vehicle specialist',
                sop: 'EV-SOP-001',
                budgetMultiplier: 0.6
            },
            'Parking Manager': {
                level: 550,
                companies: ['SPK'],
                departments: ['Operations'],
                description: 'Parking facility manager',
                sop: 'PARK-SOP-001',
                budgetMultiplier: 0.6
            },
            'Landscaping Manager': {
                level: 550,
                companies: ['UED'],
                departments: ['Technical'],
                description: 'Landscaping project manager',
                sop: 'LAND-SOP-001',
                budgetMultiplier: 0.6
            },
            'Creative Director': {
                level: 550,
                companies: ['DGD'],
                departments: ['Creative'],
                description: 'Creative and design director',
                sop: 'CREATIVE-SOP-001',
                budgetMultiplier: 0.6
            },
            'Field Officer': {
                level: 400,
                companies: 'multiple',
                departments: ['Field Operations'],
                description: 'Field operations officer',
                sop: 'FO-SOP-001',
                budgetMultiplier: 0.5
            },
            Accountant: {
                level: 400,
                companies: 'all',
                departments: ['Finance'],
                description: 'Financial accountant',
                sop: 'ACC-SOP-001',
                budgetMultiplier: 0.5
            },
            'Logistics Coordinator': {
                level: 400,
                companies: ['ALV'],
                departments: ['Logistics'],
                description: 'Logistics coordination',
                sop: 'LOG-SOP-001',
                budgetMultiplier: 0.5
            },
            'Lead Farmer': {
                level: 300,
                companies: ['DTQ'],
                departments: ['Field Operations'],
                description: 'Lead farmer coordinator',
                sop: 'LEAD-FARMER-SOP-001',
                budgetMultiplier: 0.3
            },
            Farmer: {
                level: 200,
                companies: ['DTQ'],
                departments: ['Field Operations'],
                description: 'Registered farmer',
                sop: 'FARMER-SOP-001',
                budgetMultiplier: 0.2
            },
            Driver: {
                level: 200,
                companies: ['ALV'],
                departments: ['Logistics'],
                description: 'Vehicle driver',
                sop: 'DRIVER-SOP-001',
                budgetMultiplier: 0.2
            },
            Mechanic: {
                level: 200,
                companies: 'all',
                departments: ['Maintenance'],
                description: 'Equipment mechanic',
                sop: 'MECH-SOP-001',
                budgetMultiplier: 0.2
            },
            Guest: {
                level: 100,
                companies: 'none',
                departments: [],
                description: 'External visitor',
                sop: 'GUEST-SOP-001',
                budgetMultiplier: 0
            }
        };
    }

    initializeEquipment() {
        // Executive Equipment
        this.equipment.set('EQ-EXEC-001', {
            name: 'MacBook Pro M3 Max',
            category: 'Laptop',
            cost: 4500,
            lifespan: 3,
            monthlyCost: 125,
            assignedTo: ['CTO', 'CEO', 'CFO', 'COO']
        });

        this.equipment.set('EQ-EXEC-002', {
            name: 'iPhone 15 Pro Max',
            category: 'Phone',
            cost: 1500,
            lifespan: 2,
            monthlyCost: 62.5,
            assignedTo: ['CTO', 'CEO', 'CFO', 'COO', 'Admin']
        });

        this.equipment.set('EQ-EXEC-003', {
            name: 'iPad Pro 12.9"',
            category: 'Tablet',
            cost: 1200,
            lifespan: 3,
            monthlyCost: 33.33,
            assignedTo: ['CTO', 'CEO', 'CFO', 'COO']
        });

        // Professional Equipment
        this.equipment.set('EQ-PRO-001', {
            name: 'Dell Precision 5000',
            category: 'Workstation',
            cost: 3200,
            lifespan: 3,
            monthlyCost: 88.89,
            assignedTo: ['Finance Manager', 'Legal Officer', 'HR Manager', 'Project Manager']
        });

        this.equipment.set('EQ-PRO-002', {
            name: 'HP EliteBook',
            category: 'Laptop',
            cost: 1800,
            lifespan: 3,
            monthlyCost: 50,
            assignedTo: ['Accountant', 'Logistics Coordinator', 'Field Officer']
        });

        // Field Equipment
        this.equipment.set('EQ-FIELD-001', {
            name: 'Rugged Tablet (Panasonic)',
            category: 'Field Tablet',
            cost: 2500,
            lifespan: 4,
            monthlyCost: 52.08,
            assignedTo: ['Field Officer', 'Agronomist', 'Fleet Manager', 'Parking Manager']
        });

        this.equipment.set('EQ-FIELD-002', {
            name: 'Soil Testing Kit',
            category: 'Lab Equipment',
            cost: 850,
            lifespan: 2,
            monthlyCost: 35.42,
            assignedTo: ['Agronomist', 'Field Officer']
        });

        this.equipment.set('EQ-FIELD-003', {
            name: 'GPS Handheld',
            category: 'Navigation',
            cost: 450,
            lifespan: 3,
            monthlyCost: 12.5,
            assignedTo: ['Field Officer', 'Agronomist', 'Landscaping Manager']
        });

        this.equipment.set('EQ-FIELD-004', {
            name: 'Drone (DJI Matrice)',
            category: 'Drone',
            cost: 8500,
            lifespan: 3,
            monthlyCost: 236.11,
            assignedTo: ['Agronomist', 'Landscaping Manager', 'Creative Director']
        });

        // Logistics Equipment
        this.equipment.set('EQ-LOG-001', {
            name: 'GPS Tracker (Fleet)',
            category: 'Telematics',
            cost: 350,
            lifespan: 3,
            monthlyCost: 9.72,
            assignedTo: ['Fleet Manager', 'Driver']
        });

        this.equipment.set('EQ-LOG-002', {
            name: 'Two-Way Radio',
            category: 'Communication',
            cost: 180,
            lifespan: 5,
            monthlyCost: 3,
            assignedTo: ['Fleet Manager', 'Logistics Coordinator', 'Driver']
        });

        // Creative Equipment
        this.equipment.set('EQ-CRE-001', {
            name: 'Mac Studio M2 Ultra',
            category: 'Workstation',
            cost: 6800,
            lifespan: 3,
            monthlyCost: 188.89,
            assignedTo: ['Creative Director']
        });

        this.equipment.set('EQ-CRE-002', {
            name: 'Wacom Cintiq Pro',
            category: 'Graphics Tablet',
            cost: 2200,
            lifespan: 4,
            monthlyCost: 45.83,
            assignedTo: ['Creative Director']
        });

        this.equipment.set('EQ-CRE-003', {
            name: 'Sony A7 IV Camera',
            category: 'Camera',
            cost: 2800,
            lifespan: 3,
            monthlyCost: 77.78,
            assignedTo: ['Creative Director']
        });

        // Infrastructure
        this.equipment.set('EQ-INF-001', {
            name: 'Server Rack',
            category: 'Infrastructure',
            cost: 15000,
            lifespan: 5,
            monthlyCost: 250,
            assignedTo: ['Admin', 'CTO']
        });

        this.equipment.set('EQ-INF-002', {
            name: 'Network Switch',
            category: 'Infrastructure',
            cost: 1200,
            lifespan: 5,
            monthlyCost: 20,
            assignedTo: ['Admin', 'CTO']
        });
    }

    initializeSoftware() {
        // ERP & Core Systems
        this.software.set('SW-CORE-001', {
            name: 'Titanium ERP',
            category: 'Core System',
            licenseType: 'Enterprise',
            costPerUser: 1500,
            annualMaintenance: 300,
            users: 'all'
        });

        this.software.set('SW-CORE-002', {
            name: 'Amanda AI Suite',
            category: 'AI Platform',
            licenseType: 'Enterprise',
            costPerUser: 2000,
            annualMaintenance: 400,
            users: ['CTO', 'CEO', 'Admin', 'Project Manager']
        });

        this.software.set('SW-CORE-003', {
            name: 'Microsoft 365 E5',
            category: 'Productivity',
            licenseType: 'Subscription',
            costPerUser: 57,
            annualMaintenance: 0,
            users: 'all'
        });

        // Finance Software
        this.software.set('SW-FIN-001', {
            name: 'QuickBooks Enterprise',
            category: 'Accounting',
            licenseType: 'Subscription',
            costPerUser: 1200,
            annualMaintenance: 240,
            users: ['CFO', 'Finance Manager', 'Accountant']
        });

        this.software.set('SW-FIN-002', {
            name: 'Bloomberg Terminal',
            category: 'Financial Data',
            licenseType: 'Subscription',
            costPerUser: 24000,
            annualMaintenance: 0,
            users: ['CFO', 'Finance Manager']
        });

        // Project Management
        this.software.set('SW-PM-001', {
            name: 'Jira Enterprise',
            category: 'Project Management',
            licenseType: 'Subscription',
            costPerUser: 210,
            annualMaintenance: 0,
            users: ['Project Manager', 'Admin', 'Creative Director']
        });

        this.software.set('SW-PM-002', {
            name: 'Confluence',
            category: 'Documentation',
            licenseType: 'Subscription',
            costPerUser: 105,
            annualMaintenance: 0,
            users: 'all'
        });

        // Design Software
        this.software.set('SW-DES-001', {
            name: 'Adobe Creative Cloud',
            category: 'Design',
            licenseType: 'Subscription',
            costPerUser: 600,
            annualMaintenance: 0,
            users: ['Creative Director']
        });

        this.software.set('SW-DES-002', {
            name: 'AutoCAD',
            category: 'Design',
            licenseType: 'Subscription',
            costPerUser: 1850,
            annualMaintenance: 370,
            users: ['Landscaping Manager', 'Project Manager']
        });

        // Field Software
        this.software.set('SW-FLD-001', {
            name: 'Farm Management Pro',
            category: 'Agriculture',
            licenseType: 'Subscription',
            costPerUser: 480,
            annualMaintenance: 96,
            users: ['Agronomist', 'Field Officer', 'Lead Farmer']
        });

        this.software.set('SW-FLD-002', {
            name: 'Fleet Management System',
            category: 'Logistics',
            licenseType: 'Subscription',
            costPerUser: 600,
            annualMaintenance: 120,
            users: ['Fleet Manager', 'Logistics Coordinator', 'Driver']
        });

        // Legal Software
        this.software.set('SW-LEG-001', {
            name: 'Legal Tracker',
            category: 'Legal',
            licenseType: 'Subscription',
            costPerUser: 1200,
            annualMaintenance: 240,
            users: ['Legal Officer']
        });

        // HR Software
        this.software.set('SW-HR-001', {
            name: 'HRIS Pro',
            category: 'HR',
            licenseType: 'Subscription',
            costPerUser: 360,
            annualMaintenance: 72,
            users: ['HR Manager']
        });
    }

    initializeResources() {
        // Digital Resources
        this.resources.set('RES-DIG-001', {
            name: 'Cloud Storage (GCP)',
            category: 'Infrastructure',
            monthlyCost: 1500,
            annualCost: 18000,
            allocatedTo: 'all'
        });

        this.resources.set('RES-DIG-002', {
            name: 'API Credits',
            category: 'Services',
            monthlyCost: 800,
            annualCost: 9600,
            allocatedTo: ['CTO', 'Admin', 'Project Manager']
        });

        // Physical Resources
        this.resources.set('RES-PHY-001', {
            name: 'Office Space - Nairobi',
            category: 'Facilities',
            monthlyCost: 5000,
            annualCost: 60000,
            allocatedTo: 'all'
        });

        this.resources.set('RES-PHY-002', {
            name: 'Office Space - Kampala',
            category: 'Facilities',
            monthlyCost: 3500,
            annualCost: 42000,
            allocatedTo: 'all'
        });

        this.resources.set('RES-PHY-003', {
            name: 'Warehouse - Mombasa',
            category: 'Facilities',
            monthlyCost: 8000,
            annualCost: 96000,
            allocatedTo: ['ALV', 'Logistics']
        });

        // Utilities
        this.resources.set('RES-UTL-001', {
            name: 'Electricity & Water',
            category: 'Utilities',
            monthlyCost: 2500,
            annualCost: 30000,
            allocatedTo: 'all'
        });

        this.resources.set('RES-UTL-002', {
            name: 'Internet & Communications',
            category: 'Utilities',
            monthlyCost: 1200,
            annualCost: 14400,
            allocatedTo: 'all'
        });

        // Training & Development
        this.resources.set('RES-TRN-001', {
            name: 'Staff Training Budget',
            category: 'Development',
            monthlyCost: 2000,
            annualCost: 24000,
            allocatedTo: 'all'
        });

        // Legal & Compliance
        this.resources.set('RES-LEG-001', {
            name: 'Legal Retainers',
            category: 'Compliance',
            monthlyCost: 3000,
            annualCost: 36000,
            allocatedTo: ['Legal']
        });

        this.resources.set('RES-LEG-002', {
            name: 'Compliance Fees',
            category: 'Compliance',
            monthlyCost: 1500,
            annualCost: 18000,
            allocatedTo: ['Legal', 'Finance']
        });

        // Insurance
        this.resources.set('RES-INS-001', {
            name: 'General Liability Insurance',
            category: 'Insurance',
            monthlyCost: 2500,
            annualCost: 30000,
            allocatedTo: 'all'
        });

        this.resources.set('RES-INS-002', {
            name: 'Health Insurance',
            category: 'Insurance',
            monthlyCost: 15000,
            annualCost: 180000,
            allocatedTo: 'all'
        });

        this.resources.set('RES-INS-003', {
            name: 'Equipment Insurance',
            category: 'Insurance',
            monthlyCost: 1800,
            annualCost: 21600,
            allocatedTo: 'all'
        });
    }

    initializeDefaultUsers() {
        // Executive Team
        this.addUser({
            id: 'USR-CTO-001',
            name: 'Sande Allan',
            role: 'CTO',
            company: 'all',
            department: 'Executive',
            baseSalary: 180000,
            startDate: '2024-01-01',
            email: 'sande@dreamteamconsult.net',
            phone: '+254718554383',
            equipment: ['EQ-EXEC-001', 'EQ-EXEC-002', 'EQ-EXEC-003'],
            software: ['SW-CORE-001', 'SW-CORE-002', 'SW-CORE-003']
        });

        this.addUser({
            id: 'USR-CEO-001',
            name: 'CEO Name',
            role: 'CEO',
            company: 'all',
            department: 'Executive',
            baseSalary: 200000,
            startDate: '2024-01-01',
            email: 'ceo@dreamteamconsult.net',
            phone: '+254700000001',
            equipment: ['EQ-EXEC-001', 'EQ-EXEC-002'],
            software: ['SW-CORE-001', 'SW-CORE-003']
        });

        this.addUser({
            id: 'USR-CFO-001',
            name: 'CFO Name',
            role: 'CFO',
            company: 'all',
            department: 'Finance',
            baseSalary: 170000,
            startDate: '2024-01-01',
            email: 'cfo@dreamteamconsult.net',
            phone: '+254700000002',
            equipment: ['EQ-EXEC-001', 'EQ-EXEC-002'],
            software: ['SW-CORE-001', 'SW-FIN-001', 'SW-FIN-002']
        });

        this.addUser({
            id: 'USR-COO-001',
            name: 'COO Name',
            role: 'COO',
            company: 'all',
            department: 'Operations',
            baseSalary: 170000,
            startDate: '2024-01-01',
            email: 'coo@dreamteamconsult.net',
            phone: '+254700000003',
            equipment: ['EQ-EXEC-001', 'EQ-EXEC-002', 'EQ-FIELD-001'],
            software: ['SW-CORE-001', 'SW-PM-001']
        });

        // Add more users for each role...
        this.addSubsidiaryUsers();
    }

    addSubsidiaryUsers() {
        // DreamTeQ 360
        this.addUser({
            id: 'USR-DTQ-001',
            name: 'DTQ MD',
            role: 'Subsidiary MD',
            company: 'DTQ',
            department: 'Executive',
            baseSalary: 120000,
            startDate: '2024-01-01',
            email: 'md@dreamteq360.com',
            phone: '+254700000010',
            equipment: ['EQ-PRO-001', 'EQ-EXEC-002'],
            software: ['SW-CORE-001', 'SW-PM-001']
        });

        this.addUser({
            id: 'USR-DTQ-002',
            name: 'Head Agronomist',
            role: 'Agronomist',
            company: 'DTQ',
            department: 'Technical',
            baseSalary: 75000,
            startDate: '2024-01-01',
            email: 'agronomist@dreamteq360.com',
            phone: '+254700000011',
            equipment: ['EQ-PRO-002', 'EQ-FIELD-001', 'EQ-FIELD-002', 'EQ-FIELD-003', 'EQ-FIELD-004'],
            software: ['SW-CORE-003', 'SW-FLD-001']
        });

        // Altovex Global
        this.addUser({
            id: 'USR-ALV-001',
            name: 'ALV MD',
            role: 'Subsidiary MD',
            company: 'ALV',
            department: 'Executive',
            baseSalary: 120000,
            startDate: '2024-01-01',
            email: 'md@altovex.com',
            phone: '+254700000020',
            equipment: ['EQ-PRO-001', 'EQ-EXEC-002'],
            software: ['SW-CORE-001', 'SW-FLD-002']
        });

        this.addUser({
            id: 'USR-ALV-002',
            name: 'Fleet Manager',
            role: 'Fleet Manager',
            company: 'ALV',
            department: 'Logistics',
            baseSalary: 70000,
            startDate: '2024-01-01',
            email: 'fleet@altovex.com',
            phone: '+254700000021',
            equipment: ['EQ-PRO-002', 'EQ-FIELD-001', 'EQ-LOG-001', 'EQ-LOG-002'],
            software: ['SW-CORE-003', 'SW-FLD-002']
        });

        // Add more users for each subsidiary...
    }

    addUser(userData) {
        const user = {
            ...userData,
            id: userData.id || `USR-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            status: 'active'
        };
        this.users.set(user.id, user);
        return user;
    }

    getUser(id) {
        return this.users.get(id);
    }

    getUsersByRole(role) {
        return Array.from(this.users.values()).filter(u => u.role === role);
    }

    getUsersByCompany(company) {
        return Array.from(this.users.values()).filter(u => u.company === company || u.company === 'all');
    }

    getUsersByDepartment(department) {
        return Array.from(this.users.values()).filter(u => u.department === department);
    }

    getUserEquipment(userId) {
        const user = this.users.get(userId);
        if (!user) return [];
        
        return user.equipment.map(eqId => {
            const equipment = this.equipment.get(eqId);
            return { id: eqId, ...equipment };
        });
    }

    getUserSoftware(userId) {
        const user = this.users.get(userId);
        if (!user) return [];
        
        return user.software.map(swId => {
            const software = this.software.get(swId);
            return { id: swId, ...software };
        });
    }

    generateUserReport() {
        const report = {
            totalUsers: this.users.size,
            byRole: {},
            byCompany: {},
            byDepartment: {},
            users: Array.from(this.users.values())
        };

        this.users.forEach(user => {
            // Count by role
            report.byRole[user.role] = (report.byRole[user.role] || 0) + 1;
            
            // Count by company
            report.byCompany[user.company] = (report.byCompany[user.company] || 0) + 1;
            
            // Count by department
            report.byDepartment[user.department] = (report.byDepartment[user.department] || 0) + 1;
        });

        return report;
    }
}

// Initialize the user definition system
window.userSystem = new UserDefinitionSystem();

console.log('👥 User Definition System initialized');
console.log(`   Total Users: ${window.userSystem.users.size}`);
console.log(`   Roles: ${Object.keys(window.userSystem.roles).length}`);
console.log(`   Equipment Types: ${window.userSystem.equipment.size}`);
console.log(`   Software Types: ${window.userSystem.software.size}`);