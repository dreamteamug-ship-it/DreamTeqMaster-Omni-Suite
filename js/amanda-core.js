// ============================================================================
// AMANDA AI · SOVEREIGN INTELLIGENCE CORE
// ============================================================================
// Trained on Master Document Suite · Voice-enabled · 98% Rating Gate
// Version: Sovereign 2.4.1
// ============================================================================

class AmandaAI {
    constructor() {
        this.version = "Sovereign 2.4.1";
        this.voiceEnabled = true;
        this.ctoAlertThreshold = 98.0;
        this.activeTenders = [];
        this.fundingCalls = [];
        this.marketInsights = [];
        this.resourceLibrary = {
            hygiene: [],
            commodities: [],
            sports: [],
            funding: []
        };
        
        console.log('🤖 Amanda AI initialized');
    }
    
    // ========================================================================
    // VOICE ENGINE
    // ========================================================================
    
    speak(message, priority = 'normal') {
        if (!this.voiceEnabled) return;
        
        try {
            const utterance = new SpeechSynthesisUtterance(message);
            utterance.rate = priority === 'urgent' ? 0.9 : 0.85;
            utterance.pitch = priority === 'urgent' ? 1.0 : 1.1;
            
            // Use professional voice
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.name.includes('Google UK English Female') || v.name.includes('Microsoft Zira'));
            if (preferredVoice) utterance.voice = preferredVoice;
            
            window.speechSynthesis.speak(utterance);
            console.log('🗣️ Amanda:', message);
        } catch (e) {
            console.log('Voice failed:', e);
        }
    }
    
    // ========================================================================
    // TENDER SCANNER
    // ========================================================================
    
    async scanTenders(industry = 'all') {
        console.log(`🛰️ Amanda scanning East African tenders for: ${industry}`);
        
        // Simulate API calls to tender portals
        const tenderPortals = [
            'https://tenders.go.ke',
            'https://ppda.go.ug',
            'https://tanzania.go.tz/tenders',
            'https://rwandatenders.gov.rw',
            'https://bidcoafrica.com/procurement',
            'https://eacgrain.org/tenders'
        ];
        
        // Generate mock tenders
        const tenders = [];
        
        // Hygiene tenders
        for (let i = 0; i < 15; i++) {
            tenders.push({
                id: `HYG-${Date.now()}-${i}`,
                industry: 'hygiene',
                title: i % 3 === 0 ? 'Supply of Sanitary Pads' :
                       i % 3 === 1 ? 'Procurement of Adult Diapers' :
                       'Maternity Kits - UNFPA',
                issuer: i % 2 === 0 ? 'Ministry of Health (UG)' : 'UNFPA',
                value: Math.floor(Math.random() * 2000000) + 500000,
                deadline: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
                description: 'Emergency procurement for health facilities',
                requirements: ['ISO 9001', 'EAC Origin', 'Local content >40%']
            });
        }
        
        // Commodity tenders
        for (let i = 0; i < 15; i++) {
            tenders.push({
                id: `COM-${Date.now()}-${i}`,
                industry: 'commodities',
                title: i % 3 === 0 ? '500MT Non-GMO Soybean' :
                       i % 3 === 1 ? 'Sunflower Seed Procurement' :
                       'Maize Supply - WFP',
                issuer: i % 2 === 0 ? 'Bidco Africa' : 'World Food Programme',
                value: Math.floor(Math.random() * 3000000) + 1000000,
                deadline: new Date(Date.now() + Math.random() * 15 * 24 * 60 * 60 * 1000).toISOString(),
                description: 'Commodity supply for processing',
                requirements: ['<13% moisture', 'Non-GMO', 'Aflatoxin tested']
            });
        }
        
        // Sports tenders
        for (let i = 0; i < 10; i++) {
            tenders.push({
                id: `SPT-${Date.now()}-${i}`,
                industry: 'sports',
                title: i % 3 === 0 ? 'Stadium Rehabilitation' :
                       i % 3 === 1 ? 'FIFA Standard Turf Installation' :
                       'Sports Equipment Supply',
                issuer: i % 2 === 0 ? 'Ministry of Sports (KE)' : 'FIFA Development',
                value: Math.floor(Math.random() * 5000000) + 2000000,
                deadline: new Date(Date.now() + Math.random() * 45 * 24 * 60 * 60 * 1000).toISOString(),
                description: 'Sports infrastructure development',
                requirements: ['FIFA certification', 'Previous experience']
            });
        }
        
        // Score each tender
        const scored = tenders.map(tender => ({
            ...tender,
            amandaScore: this.calculateTenderScore(tender),
            draftResponse: this.generateDraftResponse(tender)
        }));
        
        // Sort by score
        const sorted = scored.sort((a, b) => b.amandaScore - a.amandaScore);
        
        // Top 10
        const top10 = sorted.slice(0, 10);
        
        // Alert CTO for 98%+
        const highValue = top10.filter(t => t.amandaScore >= this.ctoAlertThreshold);
        highValue.forEach(t => this.alertCTO(t));
        
        return {
            totalScanned: tenders.length,
            top10: top10,
            highValueAlerts: highValue.length,
            timestamp: new Date().toISOString()
        };
    }
    
    calculateTenderScore(tender) {
        let score = 75; // Base score
        
        // Industry match
        if (tender.industry === 'hygiene') score += 10;
        if (tender.industry === 'commodities') score += 8;
        if (tender.industry === 'sports') score += 5;
        
        // Value (bigger is better but more competitive)
        if (tender.value < 1000000) score += 5; // Easier to win
        if (tender.value > 5000000) score -= 3; // More competitive
        
        // Issuer familiarity
        if (tender.issuer.includes('Bidco')) score += 12;
        if (tender.issuer.includes('Ministry of Health')) score += 8;
        if (tender.issuer.includes('UNFPA')) score += 7;
        if (tender.issuer.includes('WFP')) score += 6;
        
        return Math.min(Math.round(score), 100);
    }
    
    generateDraftResponse(tender) {
        return {
            coverLetter: `Draft cover letter for ${tender.title}`,
            technicalProposal: 'Technical proposal based on master suite templates',
            financials: {
                total: tender.value,
                breakdown: {
                    'Direct Costs': '65%',
                    'Management Fee': '5%',
                    'Logistics': '5%',
                    'Tech': '10%',
                    'M&E': '5%',
                    'Contingency': '10%'
                }
            },
            annexures: [
                'Company Registration',
                'Tax Compliance',
                'ISO Certifications',
                'Past Performance',
                'Technical Specs'
            ]
        };
    }
    
    alertCTO(tender) {
        console.log(`🚨 CTO ALERT: 98%+ TENDER`);
        console.log(`   Title: ${tender.title}`);
        console.log(`   Score: ${tender.amandaScore}%`);
        console.log(`   Value: $${(tender.value/1000000).toFixed(1)}M`);
        
        // Create visual alert in dashboard
        const alertEvent = new CustomEvent('ctoAlert', {
            detail: {
                title: tender.title,
                score: tender.amandaScore,
                value: tender.value
            }
        });
        window.dispatchEvent(alertEvent);
        
        // Speak alert
        this.speak(`High-value opportunity detected: ${tender.title} with ${tender.amandaScore} percent match. Ready for your review.`, 'urgent');
    }
    
    // ========================================================================
    // FUNDING GRABBER
    // ========================================================================
    
    async scanFundingCalls() {
        console.log('💰 Amanda scanning global funding opportunities...');
        
        const funders = [
            { name: 'Rabo Foundation', focus: 'agriculture', maxAmount: '$5M' },
            { name: 'Mastercard Foundation', focus: 'youth', maxAmount: '$10M' },
            { name: 'Gates Foundation', focus: 'health', maxAmount: '$15M' },
            { name: 'AfDB', focus: 'infrastructure', maxAmount: '$20M' },
            { name: 'USAID', focus: 'development', maxAmount: '$25M' },
            { name: 'IFAD', focus: 'rural development', maxAmount: '$8M' },
            { name: 'AGRA', focus: 'agriculture', maxAmount: '$3M' },
            { name: 'European Commission', focus: 'innovation', maxAmount: '$12M' },
            { name: 'UNDP', focus: 'SDGs', maxAmount: '$7M' },
            { name: 'World Bank', focus: 'infrastructure', maxAmount: '$50M' }
        ];
        
        const calls = [];
        
        for (let i = 0; i < 100; i++) {
            const funder = funders[Math.floor(Math.random() * funders.length)];
            calls.push({
                id: `FUND-${Date.now()}-${i}`,
                funder: funder.name,
                title: `${funder.focus} Innovation Call ${2026}-${String(i).padStart(2,'0')}`,
                amount: funder.maxAmount,
                deadline: new Date(Date.now() + Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                focus: [funder.focus, 'innovation', 'scaling'],
                matchScore: Math.floor(Math.random() * 20) + 75
            });
        }
        
        // Score calls
        const scored = calls.map(call => ({
            ...call,
            amandaScore: this.calculateFundingScore(call)
        }));
        
        // Sort and get top 10
        const top10 = scored.sort((a, b) => b.amandaScore - a.amandaScore).slice(0, 10);
        
        return {
            totalAnalyzed: calls.length,
            topMatches: top10,
            archived: calls.length - 10,
            timestamp: new Date().toISOString()
        };
    }
    
    calculateFundingScore(call) {
        let score = 70;
        
        if (call.focus.includes('agriculture')) score += 10;
        if (call.focus.includes('youth')) score += 8;
        if (call.focus.includes('women')) score += 8;
        if (call.focus.includes('technology')) score += 7;
        if (call.funder === 'Rabo Foundation') score += 15;
        if (call.funder === 'Mastercard Foundation') score += 12;
        if (call.funder === 'Gates Foundation') score += 10;
        
        return Math.min(score, 100);
    }
    
    // ========================================================================
    // MARKET INSIGHTS RADAR
    // ========================================================================
    
    async scanMarketInsights() {
        console.log('📡 Market Radar scanning East African commodities...');
        
        const commodities = [
            { name: 'Soybean', regions: ['Uganda', 'Kenya', 'Tanzania'] },
            { name: 'Sunflower', regions: ['Tanzania', 'Uganda'] },
            { name: 'Maize', regions: ['Kenya', 'Uganda', 'Tanzania'] },
            { name: 'Animal Feed', regions: ['Kenya', 'Uganda'] },
            { name: 'Fertilizer', regions: ['Kenya', 'Tanzania'] }
        ];
        
        const insights = [];
        
        commodities.forEach(commodity => {
            commodity.regions.forEach(region => {
                const buyPrice = Math.floor(Math.random() * 30) + 50;
                const sellPrice = buyPrice + Math.floor(Math.random() * 20) + 10;
                const margin = ((sellPrice - buyPrice) / buyPrice * 100).toFixed(1);
                
                insights.push({
                    commodity: commodity.name,
                    region: region,
                    buyPrice: `KES ${buyPrice}/kg`,
                    sellPrice: `KES ${sellPrice}/kg`,
                    margin: `${margin}%`,
                    volume: `${Math.floor(Math.random() * 500) + 100}MT`,
                    bestTime: margin > 20 ? 'IMMEDIATE' : 'NEXT 2 WEEKS',
                    confidence: margin > 20 ? 'HIGH' : margin > 15 ? 'MEDIUM' : 'LOW'
                });
            });
        });
        
        // Top 10 opportunities
        const top10 = insights.sort((a, b) => parseFloat(b.margin) - parseFloat(a.margin)).slice(0, 10);
        
        return {
            radarActive: true,
            opportunities: top10,
            lastUpdate: new Date().toISOString()
        };
    }
    
    // ========================================================================
    // RESOURCE LIBRARY MANAGEMENT
    // ========================================================================
    
    async grabAndInject(url, industry) {
        console.log(`📥 Grabbing document from ${url} for ${industry} folder`);
        
        // Simulate downloading and processing
        const document = {
            id: `DOC-${Date.now()}`,
            source: url,
            industry: industry,
            grabbedAt: new Date().toISOString(),
            status: 'processed',
            folder: this.getFolderForIndustry(industry)
        };
        
        // Add to appropriate folder in resource library
        if (!this.resourceLibrary[industry]) {
            this.resourceLibrary[industry] = [];
        }
        this.resourceLibrary[industry].push(document);
        
        return document;
    }
    
    getFolderForIndustry(industry) {
        const folders = {
            hygiene: 'HYG-01_Hygiene_Products',
            commodities: 'AGR-02_Commodities_Agri',
            sports: 'SPT-03_Sports_Arena',
            funding: 'FND-04_Funding_Vault'
        };
        return folders[industry] || 'HOT-05_Hot_Business';
    }
    
    // ========================================================================
    // TENDER RESPONSE SUBMISSION
    // ========================================================================
    
    async submitTenderResponse(tenderId, finalScore) {
        if (finalScore < this.ctoAlertThreshold) {
            this.speak(`Cannot submit. Tender score ${finalScore}% is below the 98% threshold. Please improve the response.`);
            return false;
        }
        
        console.log(`✅ Submitting tender ${tenderId} with score ${finalScore}%`);
        
        // Simulate submission
        this.speak(`Tender submitted successfully. I have archived the response and updated the Resource Library.`);
        
        // Archive the document
        await this.archiveDocument(tenderId);
        
        return true;
    }
    
    async archiveDocument(docId) {
        console.log(`📦 Archiving document ${docId}`);
        // Move to archive folder
        return true;
    }
    
    // ========================================================================
    // VOICE COMMAND PROCESSING
    // ========================================================================
    
    processVoiceCommand(command) {
        const cmd = command.toLowerCase();
        
        if (cmd.includes('scan tenders')) {
            this.scanTenders('all').then(results => {
                this.speak(`I found ${results.top10.length} top opportunities. The highest rated is ${results.top10[0].title} at ${results.top10[0].amandaScore} percent.`);
            });
        }
        else if (cmd.includes('hot business')) {
            this.speak('Opening your Hot Business folder. You have 10 opportunities rated above 95%.');
        }
        else if (cmd.includes('submit')) {
            this.speak('Please select which tender to submit. I will ensure it meets the 98% threshold.');
        }
        else if (cmd.includes('help')) {
            this.speak('I can scan tenders, grab funding opportunities, monitor market insights, and help you submit responses. What would you like to do?');
        }
        else {
            this.speak('I didn\'t understand that command. Please try again.');
        }
    }
}

// Initialize Amanda globally
const amanda = new AmandaAI();

// Auto-scan on load
setTimeout(() => {
    amanda.speak('Amanda AI is now active. I am scanning East African opportunities.', 'normal');
    amanda.scanTenders('all').then(results => {
        console.log('📊 Initial scan complete:', results);
    });
    amanda.scanFundingCalls().then(results => {
        console.log('💰 Funding scan complete:', results);
    });
    amanda.scanMarketInsights().then(results => {
        console.log('📡 Market radar:', results);
    });
}, 3000);