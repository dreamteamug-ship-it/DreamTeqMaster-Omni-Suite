// ============================================================================
// MASTER BUDGET SYSTEM - CONSOLIDATED ACROSS ALL PLATFORMS
// Daily, Monthly, Yearly, 5-Year Projections
// CAPEX, OPEX, Statutory Deductions, Legal Compliance
// Amanda AI Guided through Titanium ERP
// ============================================================================

class MasterBudgetSystem {
    constructor(userSystem) {
        this.userSystem = userSystem;
        this.budgetCategories = this.initializeBudgetCategories();
        this.budgetData = new Map();
        this.consolidatedBudgets = new Map();
        this.forecasts = new Map();
        this.statutoryRates = this.initializeStatutoryRates();
        
        this.initializeBaseBudgets();
    }

    initializeBudgetCategories() {
        return {
            personnel: {
                salaries: { category: 'OPEX', percentage: 0 },
                bonuses: { category: 'OPEX', percentage: 0 },
                benefits: { category: 'OPEX', percentage: 0 },
                training: { category: 'OPEX', percentage: 0 },
                recruitment: { category: 'OPEX', percentage: 0 }
            },
            equipment: {
                purchase: { category: 'CAPEX', percentage: 0 },
                lease: { category: 'OPEX', percentage: 0 },
                maintenance: { category: 'OPEX', percentage: 0 },
                depreciation: { category: 'OPEX', percentage: 0 },
                insurance: { category: 'OPEX', percentage: 0 }
            },
            software: {
                licenses: { category: 'OPEX', percentage: 0 },
                subscriptions: { category: 'OPEX', percentage: 0 },
                development: { category: 'CAPEX', percentage: 0 },
                maintenance: { category: 'OPEX', percentage: 0 },
                cloud_services: { category: 'OPEX', percentage: 0 }
            },
            facilities: {
                rent: { category: 'OPEX', percentage: 0 },
                utilities: { category: 'OPEX', percentage: 0 },
                maintenance: { category: 'OPEX', percentage: 0 },
                security: { category: 'OPEX', percentage: 0 },
                renovations: { category: 'CAPEX', percentage: 0 }
            },
            operations: {
                transport: { category: 'OPEX', percentage: 0 },
                fuel: { category: 'OPEX', percentage: 0 },
                supplies: { category: 'OPEX', percentage: 0 },
                communications: { category: 'OPEX', percentage: 0 },
                marketing: { category: 'OPEX', percentage: 0 }
            },
            legal_compliance: {
                statutory_deductions: { category: 'OPEX', percentage: 0 },
                taxes: { category: 'OPEX', percentage: 0 },
                licenses: { category: 'OPEX', percentage: 0 },
                permits: { category: 'OPEX', percentage: 0 },
                legal_fees: { category: 'OPEX', percentage: 0 }
            },
            finance: {
                interest: { category: 'OPEX', percentage: 0 },
                bank_charges: { category: 'OPEX', percentage: 0 },
                audit_fees: { category: 'OPEX', percentage: 0 },
                insurance_premiums: { category: 'OPEX', percentage: 0 },
                loan_repayments: { category: 'CAPEX', percentage: 0 }
            },
            research_development: {
                rnd_projects: { category: 'CAPEX', percentage: 0 },
                prototyping: { category: 'CAPEX', percentage: 0 },
                testing: { category: 'OPEX', percentage: 0 },
                certifications: { category: 'OPEX', percentage: 0 },
                patents: { category: 'CAPEX', percentage: 0 }
            }
        };
    }

    initializeStatutoryRates() {
        return {
            kenya: {
                paye: 0.30, // 30% income tax
                nssf: 0.06, // 6% pension
                nhif: 0.025, // 2.5% health insurance
                housing_levy: 0.015, // 1.5% housing levy
                vat: 0.16, // 16% VAT
                corporation_tax: 0.30, // 30% corporate tax
                withholding_tax: 0.05 // 5% withholding
            },
            uganda: {
                paye: 0.30,
                nssf: 0.10,
                nhif: 0.05,
                vat: 0.18,
                corporation_tax: 0.30
            },
            tanzania: {
                paye: 0.30,
                nssf: 0.10,
                nhif: 0.06,
                vat: 0.18,
                corporation_tax: 0.30
            }
        };
    }

    initializeBaseBudgets() {
        const companies = ['DTQ', 'ALV', 'SAF', 'SPK', 'UED', 'DGD'];
        
        companies.forEach(company => {
            const companyBudget = this.createCompanyBudget(company);
            this.budgetData.set(company, companyBudget);
        });

        // Create consolidated budget
        this.consolidateBudgets();
    }

    createCompanyBudget(company) {
        const users = this.userSystem.getUsersByCompany(company);
        
        return {
            company: company,
            personnel: this.calculatePersonnelBudget(users),
            equipment: this.calculateEquipmentBudget(users),
            software: this.calculateSoftwareBudget(users),
            facilities: this.calculateFacilitiesBudget(company),
            operations: this.calculateOperationsBudget(company, users),
            legal_compliance: this.calculateLegalCompliance(users),
            finance: this.calculateFinanceBudget(company),
            research_development: this.calculateRDBudget(company),
            capex: {},
            opex: {},
            totals: {
                daily: 0,
                monthly: 0,
                annual: 0,
                fiveYear: 0
            }
        };
    }

    calculatePersonnelBudget(users) {
        let totalSalaries = 0;
        let totalBenefits = 0;
        
        users.forEach(user => {
            totalSalaries += user.baseSalary || 0;
            totalBenefits += (user.baseSalary || 0) * 0.25; // 25% benefits
        });

        return {
            salaries: totalSalaries,
            bonuses: totalSalaries * 0.10,
            benefits: totalBenefits,
            training: users.length * 2000,
            recruitment: users.length * 500,
            monthly: (totalSalaries + totalBenefits) / 12,
            annual: totalSalaries + totalBenefits
        };
    }

    calculateEquipmentBudget(users) {
        let totalEquipmentCost = 0;
        let totalMaintenance = 0;
        
        users.forEach(user => {
            const equipment = this.userSystem.getUserEquipment(user.id);
            equipment.forEach(eq => {
                totalEquipmentCost += eq.cost || 0;
                totalMaintenance += (eq.cost || 0) * 0.05; // 5% maintenance
            });
        });

        return {
            purchase: totalEquipmentCost,
            lease: 0,
            maintenance: totalMaintenance,
            depreciation: totalEquipmentCost * 0.20,
            insurance: totalEquipmentCost * 0.02,
            monthly: (totalEquipmentCost / 36) + (totalMaintenance / 12),
            annual: (totalEquipmentCost / 3) + totalMaintenance
        };
    }

    calculateSoftwareBudget(users) {
        let totalLicenses = 0;
        
        users.forEach(user => {
            const software = this.userSystem.getUserSoftware(user.id);
            software.forEach(sw => {
                totalLicenses += sw.costPerUser || 0;
            });
        });

        return {
            licenses: totalLicenses,
            subscriptions: totalLicenses * 0.2,
            development: 50000,
            maintenance: totalLicenses * 0.15,
            cloud_services: 24000,
            monthly: totalLicenses / 12,
            annual: totalLicenses
        };
    }

    calculateFacilitiesBudget(company) {
        const baseRent = {
            'DTQ': 8000,
            'ALV': 12000,
            'SAF': 6000,
            'SPK': 4000,
            'UED': 5000,
            'DGD': 7000
        };

        const rent = baseRent[company] || 5000;

        return {
            rent: rent * 12,
            utilities: rent * 0.3 * 12,
            maintenance: rent * 0.1 * 12,
            security: rent * 0.05 * 12,
            renovations: rent * 2,
            monthly: rent * 1.45,
            annual: rent * 12 * 1.45
        };
    }

    calculateOperationsBudget(company, users) {
        const userCount = users.length;
        
        return {
            transport: userCount * 1200,
            fuel: company === 'ALV' ? 24000 : 6000,
            supplies: userCount * 600,
            communications: userCount * 480,
            marketing: company === 'DTQ' ? 24000 : 12000,
            monthly: userCount * 1200 + 6000,
            annual: (userCount * 1200 * 12) + (company === 'ALV' ? 24000 : 6000) * 12
        };
    }

    calculateLegalCompliance(users) {
        const totalSalaries = users.reduce((sum, user) => sum + (user.baseSalary || 0), 0);
        
        return {
            statutory_deductions: totalSalaries * 0.40, // 40% total statutory
            taxes: totalSalaries * 0.30,
            licenses: 5000,
            permits: 3000,
            legal_fees: 24000,
            monthly: (totalSalaries * 0.40) / 12,
            annual: totalSalaries * 0.40
        };
    }

    calculateFinanceBudget(company) {
        return {
            interest: 12000,
            bank_charges: 2400,
            audit_fees: 15000,
            insurance_premiums: 18000,
            loan_repayments: 60000,
            monthly: 12000 + 2400 + 15000 + 18000 + 60000 / 12,
            annual: 12000 * 12 + 2400 * 12 + 15000 + 18000 + 60000
        };
    }

    calculateRDBudget(company) {
        const rdAllocation = {
            'DTQ': 60000,
            'ALV': 40000,
            'SAF': 80000,
            'SPK': 20000,
            'UED': 30000,
            'DGD': 50000
        };

        const rd = rdAllocation[company] || 30000;

        return {
            rnd_projects: rd,
            prototyping: rd * 0.3,
            testing: rd * 0.2,
            certifications: 10000,
            patents: 15000,
            monthly: rd / 12,
            annual: rd
        };
    }

    consolidateBudgets() {
        const consolidated = {
            totalPersonnel: 0,
            totalEquipment: 0,
            totalSoftware: 0,
            totalFacilities: 0,
            totalOperations: 0,
            totalLegal: 0,
            totalFinance: 0,
            totalRD: 0,
            totalCAPEX: 0,
            totalOPEX: 0,
            byCompany: {},
            byDepartment: {},
            byCategory: {},
            daily: {},
            monthly: {},
            annual: {},
            fiveYear: {},
            statutory: this.calculateTotalStatutory()
        };

        this.budgetData.forEach((budget, company) => {
            consolidated.byCompany[company] = {
                personnel: budget.personnel.annual,
                equipment: budget.equipment.annual,
                software: budget.software.annual,
                facilities: budget.facilities.annual,
                operations: budget.operations.annual,
                legal: budget.legal_compliance.annual,
                finance: budget.finance.annual,
                rd: budget.research_development.annual,
                total: budget.personnel.annual + budget.equipment.annual + 
                       budget.software.annual + budget.facilities.annual + 
                       budget.operations.annual + budget.legal_compliance.annual + 
                       budget.finance.annual + budget.research_development.annual
            };

            consolidated.totalPersonnel += budget.personnel.annual;
            consolidated.totalEquipment += budget.equipment.annual;
            consolidated.totalSoftware += budget.software.annual;
            consolidated.totalFacilities += budget.facilities.annual;
            consolidated.totalOperations += budget.operations.annual;
            consolidated.totalLegal += budget.legal_compliance.annual;
            consolidated.totalFinance += budget.finance.annual;
            consolidated.totalRD += budget.research_development.annual;
        });

        // Calculate CAPEX vs OPEX
        consolidated.totalCAPEX = consolidated.totalEquipment * 0.3 + consolidated.totalRD * 0.5;
        consolidated.totalOPEX = consolidated.totalPersonnel + consolidated.totalSoftware + 
                                 consolidated.totalFacilities + consolidated.totalOperations + 
                                 consolidated.totalLegal + consolidated.totalFinance + 
                                 consolidated.totalEquipment * 0.7 + consolidated.totalRD * 0.5;

        // Calculate time-based budgets
        consolidated.annual.total = consolidated.totalPersonnel + consolidated.totalEquipment + 
                                    consolidated.totalSoftware + consolidated.totalFacilities + 
                                    consolidated.totalOperations + consolidated.totalLegal + 
                                    consolidated.totalFinance + consolidated.totalRD;

        consolidated.monthly.total = consolidated.annual.total / 12;
        consolidated.daily.total = consolidated.monthly.total / 22;
        consolidated.fiveYear.total = consolidated.annual.total * 5;

        // Add growth projections
        consolidated.fiveYear.withGrowth = this.projectFiveYearGrowth(consolidated.annual.total);

        this.consolidatedBudgets.set('master', consolidated);
        return consolidated;
    }

    projectFiveYearGrowth(baseAmount) {
        const growth = [1.0, 1.15, 1.32, 1.52, 1.75]; // 15% CAGR
        const projections = [];
        
        for (let year = 1; year <= 5; year++) {
            projections.push({
                year: year,
                amount: baseAmount * growth[year - 1],
                growth: ((growth[year - 1] - 1) * 100).toFixed(1) + '%'
            });
        }
        
        return projections;
    }

    calculateTotalStatutory() {
        const totalSalaries = Array.from(this.userSystem.users.values())
            .reduce((sum, user) => sum + (user.baseSalary || 0), 0);

        return {
            paye: totalSalaries * 0.30,
            nssf: totalSalaries * 0.06,
            nhif: totalSalaries * 0.025,
            housing_levy: totalSalaries * 0.015,
            vat: (totalSalaries * 3) * 0.16, // Assuming 3x salaries in revenue
            corporation_tax: (totalSalaries * 0.5) * 0.30, // Assuming 50% profit margin
            total: totalSalaries * (0.30 + 0.06 + 0.025 + 0.015) + (totalSalaries * 3 * 0.16) + (totalSalaries * 0.5 * 0.30)
        };
    }

    generateBudgetReport(format = 'detailed') {
        const consolidated = this.consolidatedBudgets.get('master');
        
        const report = {
            generatedAt: new Date().toISOString(),
            generatedBy: 'Amanda AI - Master Budget System',
            consolidated: consolidated,
            byCompany: consolidated.byCompany,
            summary: {
                totalAnnualBudget: consolidated.annual.total,
                totalMonthlyBudget: consolidated.monthly.total,
                totalDailyBudget: consolidated.daily.total,
                totalFiveYearBudget: consolidated.fiveYear.total,
                capex: consolidated.totalCAPEX,
                opex: consolidated.totalOPEX,
                capexRatio: (consolidated.totalCAPEX / consolidated.annual.total * 100).toFixed(1) + '%',
                opexRatio: (consolidated.totalOPEX / consolidated.annual.total * 100).toFixed(1) + '%'
            },
            statutory: consolidated.statutory,
            fiveYearProjection: consolidated.fiveYear.withGrowth
        };

        return report;
    }

    generateSpreadsheet() {
        const consolidated = this.consolidatedBudgets.get('master');
        let csv = 'Category,Company,Annual,Monthly,Daily,5-Year\n';
        
        // Add company breakdowns
        Object.entries(consolidated.byCompany).forEach(([company, data]) => {
            csv += `${company},Total,${data.total},${(data.total/12).toFixed(2)},${(data.total/12/22).toFixed(2)},${(data.total*5).toFixed(2)}\n`;
            
            // Add subcategories
            Object.entries(data).forEach(([category, amount]) => {
                if (category !== 'total') {
                    csv += `,${category},${amount},${(amount/12).toFixed(2)},${(amount/12/22).toFixed(2)},${(amount*5).toFixed(2)}\n`;
                }
            });
        });
        
        // Add totals
        csv += `TOTAL,All,${consolidated.annual.total},${consolidated.monthly.total},${consolidated.daily.total},${consolidated.fiveYear.total}\n`;
        csv += `CAPEX,All,${consolidated.totalCAPEX},${(consolidated.totalCAPEX/12).toFixed(2)},${(consolidated.totalCAPEX/12/22).toFixed(2)},${(consolidated.totalCAPEX*5).toFixed(2)}\n`;
        csv += `OPEX,All,${consolidated.totalOPEX},${(consolidated.totalOPEX/12).toFixed(2)},${(consolidated.totalOPEX/12/22).toFixed(2)},${(consolidated.totalOPEX*5).toFixed(2)}\n`;
        
        return csv;
    }

    async sendBudgetReports() {
        const report = this.generateBudgetReport();
        const spreadsheet = this.generateSpreadsheet();
        
        // Create attachments
        const attachments = [
            {
                filename: 'master_budget_report.json',
                content: JSON.stringify(report, null, 2)
            },
            {
                filename: 'master_budget_spreadsheet.csv',
                content: spreadsheet
            }
        ];

        // Send via email system
        if (window.emailSystem) {
            await window.emailSystem.sendEmail(
                ['sande@dreamteamconsult.net', 'dtc@dreamteamconsult.net'],
                ['cfo@dreamteamconsult.net'],
                [],
                '📊 Master Budget Report - Generated by Amanda AI',
                `Dear CTO,

Amanda AI has completed the master budget consolidation across all 6 subsidiaries and departments.

Key Findings:
- Total Annual Budget: $${(report.summary.totalAnnualBudget/1000000).toFixed(2)}M
- CAPEX Ratio: ${report.summary.capexRatio}
- OPEX Ratio: ${report.summary.opexRatio}
- 5-Year Projection: $${(report.summary.totalFiveYearBudget/1000000).toFixed(2)}M

Statutory Deductions (Annual):
- PAYE: $${(report.statutory.paye/1000000).toFixed(2)}M
- NSSF: $${(report.statutory.nssf/1000000).toFixed(2)}M
- NHIF: $${(report.statutory.nhif/1000000).toFixed(2)}M
- VAT: $${(report.statutory.vat/1000000).toFixed(2)}M
- Corporation Tax: $${(report.statutory.corporation_tax/1000000).toFixed(2)}M

Please find attached the detailed report and spreadsheet.

Best regards,
Amanda AI
Chief of Staff - DreamTeam Consulting`,
                attachments
            );

            // Send WhatsApp alert
            await window.emailSystem.sendWhatsApp(
                `📊 Master Budget Report Ready\nAnnual: $${(report.summary.totalAnnualBudget/1000000).toFixed(2)}M\n5-Year: $${(report.summary.totalFiveYearBudget/1000000).toFixed(2)}M`
            );
        }

        return { report, spreadsheet };
    }
}

// Initialize budget system
window.budgetSystem = new MasterBudgetSystem(window.userSystem);

console.log('💰 Master Budget System initialized');
console.log('   Categories: Personnel, Equipment, Software, Facilities, Operations, Legal, Finance, R&D');
console.log('   Timeframes: Daily, Monthly, Annual, 5-Year');
console.log('   Statutory: PAYE, NSSF, NHIF, Housing Levy, VAT, Corporation Tax');