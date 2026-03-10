// ============================================================================
// DREAMTEQ INFLUENCER OUTREACH LAUNCHER
// ============================================================================

const fs = require('fs');
const path = require('path');

// Configuration
const config = {
    budget: 1500,
    niches: ['landscaping', 'gardening', 'tech', 'gadgets', 'farming'],
    platforms: ['instagram', 'tiktok', 'youtube'],
    targetCountries: ['Kenya', 'Uganda', 'Tanzania', 'South Africa', 'Nigeria'],
    minFollowers: 10000,
    maxFollowers: 500000
};

// Influencer database (simulated)
const influencers = {
    landscaping: [
        {
            name: 'Green Thumb Kenya',
            platform: 'instagram',
            followers: 45000,
            niche: 'landscaping',
            location: 'Kenya',
            rate: 300,
            email: 'greenthumb@example.com'
        },
        {
            name: 'Garden Guru Uganda',
            platform: 'youtube',
            followers: 120000,
            niche: 'gardening',
            location: 'Uganda',
            rate: 500,
            email: 'gardenguru@example.com'
        },
        {
            name: 'Tanzania Landscapes',
            platform: 'tiktok',
            followers: 85000,
            niche: 'landscaping',
            location: 'Tanzania',
            rate: 250,
            email: 'tzlandscapes@example.com'
        }
    ],
    tech: [
        {
            name: 'Tech With Dave',
            platform: 'youtube',
            followers: 250000,
            niche: 'tech',
            location: 'Kenya',
            rate: 800,
            email: 'davetech@example.com'
        },
        {
            name: 'Gadget Girl Africa',
            platform: 'instagram',
            followers: 95000,
            niche: 'gadgets',
            location: 'South Africa',
            rate: 400,
            email: 'gadgetgirl@example.com'
        },
        {
            name: 'Digital Den SA',
            platform: 'tiktok',
            followers: 150000,
            niche: 'tech',
            location: 'South Africa',
            rate: 350,
            email: 'digitalden@example.com'
        }
    ]
};

// Email templates
const templates = {
    landscaping: {
        subject: '🌿 Partner with Urban Edge - Africa\'s Largest Landscaping Launch',
        body: `Hello {name},

We're launching Urban Edge, the biggest landscaping and gardening platform in East Africa, and we'd love to partner with you!

✨ WHAT WE OFFER:
• 20% commission on all sales
• Free products for reviews
• Exclusive discount codes for your followers
• $300-800 per sponsored post

🚀 LAUNCH DETAILS:
• Date: {launchDate}
• 20% OFF for your followers
• FREE shipping across Africa
• AI-powered gardening tools

We'd love to send you our premium products for review and create exclusive content together.

Let's connect!

Best regards,
Sande Allan
CTO, Urban Edge
dtc@dreamteamconsult.net
+254 718 554 383`
    },
    tech: {
        subject: '⚡ Digital Den Launch - Partner with Africa\'s Biggest Tech Store',
        body: `Hello {name},

Digital Den is launching the largest tech and gadget dropshipping platform in Africa, and we want YOU as our launch partner!

✨ WHAT WE OFFER:
• 20% commission on all sales
• Latest gadgets for reviews
• Exclusive discount codes
• $400-1000 per sponsored post

🚀 LAUNCH DETAILS:
• Date: {launchDate}
• 20% OFF for your followers
• FREE shipping across Africa
• 3,000+ premium products

Let's create amazing tech content together!

Best regards,
Sande Allan
CTO, Digital Den
dtc@dreamteamconsult.net
+254 718 554 383`
    }
};

// Create directories
function createDirectories() {
    const dirs = [
        'C:/DreamTeqSovereign/influencer_outreach',
        'C:/DreamTeqSovereign/influencer_logs',
        'C:/DreamTeqSovereign/influencer_contracts'
    ];
    
    dirs.forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
            console.log(`✅ Created directory: ${dir}`);
        }
    });
}

// Find matching influencers
function findInfluencers() {
    console.log('\n🔍 Finding matching influencers...');
    
    let matches = [];
    
    config.niches.forEach(niche => {
        if (influencers[niche]) {
            matches = matches.concat(influencers[niche]);
        }
    });
    
    // Filter by followers
    matches = matches.filter(inf => 
        inf.followers >= config.minFollowers && 
        inf.followers <= config.maxFollowers
    );
    
    console.log(`✅ Found ${matches.length} matching influencers`);
    return matches;
}

// Generate outreach emails
function generateOutreach(matches) {
    console.log('\n📧 Generating outreach emails...');
    
    const launchDate = new Date(Date.now() + 48 * 60 * 60 * 1000);
    const formattedDate = launchDate.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    matches.forEach((influencer, index) => {
        const template = influencer.niche.includes('tech') || influencer.niche.includes('gadgets') 
            ? templates.tech 
            : templates.landscaping;
        
        const emailContent = template.body
            .replace('{name}', influencer.name)
            .replace('{launchDate}', formattedDate);
        
        const outreach = {
            to: influencer.email,
            subject: template.subject,
            body: emailContent,
            platform: influencer.platform,
            followers: influencer.followers,
            rate: influencer.rate,
            status: 'pending',
            sentAt: null
        };
        
        const filename = `C:/DreamTeqSovereign/influencer_outreach/${influencer.name.replace(/\s+/g, '_')}_${Date.now()}.json`;
        fs.writeFileSync(filename, JSON.stringify(outreach, null, 2));
        
        console.log(`✅ Generated: ${filename}`);
    });
}

// Calculate budget allocation
function calculateBudget(matches) {
    console.log('\n💰 Calculating budget allocation...');
    
    const totalRate = matches.reduce((sum, inf) => sum + inf.rate, 0);
    const availableBudget = config.budget;
    
    let allocation = [];
    let remainingBudget = availableBudget;
    
    // Sort by followers (highest first)
    const sorted = [...matches].sort((a, b) => b.followers - a.followers);
    
    sorted.forEach(influencer => {
        const proposedRate = Math.min(influencer.rate, remainingBudget * 0.3);
        if (proposedRate >= 100) {
            allocation.push({
                name: influencer.name,
                platform: influencer.platform,
                followers: influencer.followers,
                proposedRate: Math.round(proposedRate),
                status: 'proposed'
            });
            remainingBudget -= proposedRate;
        }
    });
    
    console.log('\n📊 Budget Allocation:');
    allocation.forEach(inf => {
        console.log(`   ${inf.name}: $${inf.proposedRate} (${inf.followers.toLocaleString()} followers)`);
    });
    console.log(`\n   Total Allocated: $${config.budget - remainingBudget}`);
    console.log(`   Remaining Budget: $${remainingBudget}`);
    
    // Save allocation
    fs.writeFileSync(
        `C:/DreamTeqSovereign/influencer_logs/budget_allocation_${Date.now()}.json`,
        JSON.stringify({
            timestamp: new Date().toISOString(),
            totalBudget: config.budget,
            allocated: config.budget - remainingBudget,
            remaining: remainingBudget,
            allocation
        }, null, 2)
    );
    
    return allocation;
}

// Main execution
function main() {
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║     🤝 DREAMTEQ INFLUENCER OUTREACH LAUNCHER               ║');
    console.log('╚════════════════════════════════════════════════════════════╝\n');
    
    console.log(`💰 Budget: $${config.budget}`);
    console.log(`🎯 Niches: ${config.niches.join(', ')}`);
    console.log(`📱 Platforms: ${config.platforms.join(', ')}`);
    console.log(`🌍 Countries: ${config.targetCountries.join(', ')}`);
    
    createDirectories();
    const matches = findInfluencers();
    generateOutreach(matches);
    const allocation = calculateBudget(matches);
    
    console.log('\n✅ Influencer outreach ready!');
    console.log('📁 Check C:/DreamTeqSovereign/influencer_outreach/ for emails');
    console.log('📊 Budget saved to C:/DreamTeqSovereign/influencer_logs/');
}

main();
