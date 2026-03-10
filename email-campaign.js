// ============================================================================
// DREAMTEQ EMAIL CAMPAIGN LAUNCHER
// ============================================================================

const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// Configuration
const config = {
    smtp: {
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: 'dtc@dreamteamconsult.net',
            pass: 'YOUR_APP_PASSWORD' // Use app password, not regular password
        }
    },
    lists: {
        urbanEdge: 'C:/DreamTeqSovereign/email_lists/urban_edge_customers.csv',
        digitalDen: 'C:/DreamTeqSovereign/email_lists/digital_den_customers.csv',
        combined: 'C:/DreamTeqSovereign/email_lists/all_customers.csv'
    }
};

// Email templates
const templates = {
    urbanEdge: {
        subject: '🌿 URBAN EDGE LAUNCH - 20% OFF + FREE SHIPPING',
        html: `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; background: #0B2B26; color: white; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: #D4AF37; padding: 20px; text-align: center; }
                .content { padding: 30px; background: white; color: #333; }
                .button { background: #D4AF37; padding: 15px 30px; text-decoration: none; color: black; border-radius: 5px; }
                .footer { text-align: center; padding: 20px; color: #888; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1 style="color: #0B2B26;">🌿 URBAN EDGE LAUNCH</h1>
                </div>
                <div class="content">
                    <h2>48 Hours to Go!</h2>
                    <p>Get ready for the biggest landscaping equipment launch in East Africa!</p>
                    <h3>🔥 Launch Day Offers:</h3>
                    <ul>
                        <li>20% OFF everything</li>
                        <li>FREE shipping across Kenya</li>
                        <li>Free soil testing kit with orders >$100</li>
                        <li>24/7 AI support included</li>
                    </ul>
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="https://urbanedge.dreamteamconsult.net" class="button">SHOP NOW</a>
                    </div>
                </div>
                <div class="footer">
                    <p>© 2026 Urban Edge · A DreamTeam Consulting Company</p>
                    <p>P O Box 3515-00100, Nairobi, Kenya</p>
                </div>
            </div>
        </body>
        </html>
        `
    },
    digitalDen: {
        subject: '⚡ DIGITAL DEN LAUNCH - 20% OFF + FREE SHIPPING',
        html: `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; background: #050505; color: white; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: #00F3FF; padding: 20px; text-align: center; }
                .content { padding: 30px; background: white; color: #333; }
                .button { background: #00F3FF; padding: 15px 30px; text-decoration: none; color: black; border-radius: 5px; }
                .footer { text-align: center; padding: 20px; color: #888; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1 style="color: #050505;">⚡ DIGITAL DEN LAUNCH</h1>
                </div>
                <div class="content">
                    <h2>48 Hours to Go!</h2>
                    <p>The biggest tech and gadget dropshipping platform is coming!</p>
                    <h3>🔥 Launch Day Offers:</h3>
                    <ul>
                        <li>20% OFF everything</li>
                        <li>FREE shipping across Africa</li>
                        <li>Free smart gadget with orders >$200</li>
                        <li>24/7 AI tech support included</li>
                    </ul>
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="https://digitalden.dreamteamconsult.net" class="button">SHOP NOW</a>
                    </div>
                </div>
                <div class="footer">
                    <p>© 2026 Digital Den · A DreamTeam Consulting Company</p>
                    <p>P O Box 3515-00100, Nairobi, Kenya</p>
                </div>
            </div>
        </body>
        </html>
        `
    }
};

// Create email directories
function createDirectories() {
    const dirs = [
        'C:/DreamTeqSovereign/email_lists',
        'C:/DreamTeqSovereign/email_logs',
        'C:/DreamTeqSovereign/campaign_results'
    ];
    
    dirs.forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
            console.log(`✅ Created directory: ${dir}`);
        }
    });
}

// Generate sample email list
function generateSampleLists() {
    const urbanEdgeList = [
        { email: 'customer1@example.com', name: 'John Mwangi', country: 'Kenya' },
        { email: 'customer2@example.com', name: 'Sarah Akinyi', country: 'Uganda' },
        { email: 'customer3@example.com', name: 'Peter Otieno', country: 'Tanzania' },
        { email: 'customer4@example.com', name: 'Mary Wanjiku', country: 'Rwanda' },
        { email: 'customer5@example.com', name: 'James Kariuki', country: 'South Africa' }
    ];
    
    const digitalDenList = [
        { email: 'tech1@example.com', name: 'David Kimani', country: 'Kenya' },
        { email: 'tech2@example.com', name: 'Grace Muthoni', country: 'Uganda' },
        { email: 'tech3@example.com', name: 'Brian Odhiambo', country: 'Tanzania' },
        { email: 'tech4@example.com', name: 'Cynthia Achieng', country: 'Rwanda' },
        { email: 'tech5@example.com', name: 'Kevin Omondi', country: 'South Africa' }
    ];
    
    fs.writeFileSync(config.lists.urbanEdge, JSON.stringify(urbanEdgeList, null, 2));
    fs.writeFileSync(config.lists.digitalDen, JSON.stringify(digitalDenList, null, 2));
    
    // Combined list
    const combined = [...urbanEdgeList, ...digitalDenList];
    fs.writeFileSync(config.lists.combined, JSON.stringify(combined, null, 2));
    
    console.log('✅ Generated sample email lists');
}

// Send campaign
async function sendCampaign(listType, templateType) {
    console.log(`\n📧 Sending ${templateType} campaign to ${listType} list...`);
    
    // Read email list
    const listFile = config.lists[listType];
    if (!fs.existsSync(listFile)) {
        console.log(`❌ List file not found: ${listFile}`);
        return;
    }
    
    const recipients = JSON.parse(fs.readFileSync(listFile, 'utf8'));
    console.log(`📊 Found ${recipients.length} recipients`);
    
    // Create transporter
    const transporter = nodemailer.createTransport(config.smtp);
    
    // Send to each recipient
    let sent = 0;
    let failed = 0;
    
    for (const recipient of recipients) {
        try {
            const mailOptions = {
                from: '"DreamTeam Launch" <launch@dreamteamconsult.net>',
                to: recipient.email,
                subject: templates[templateType].subject,
                html: templates[templateType].html.replace('{name}', recipient.name)
            };
            
            // In production, uncomment this:
            // await transporter.sendMail(mailOptions);
            
            console.log(`✅ Would send to: ${recipient.email}`);
            sent++;
            
            // Log to file
            fs.appendFileSync(
                'C:/DreamTeqSovereign/email_logs/sent.log',
                `${new Date().toISOString()},${recipient.email},${templateType}\n`
            );
            
        } catch (error) {
            console.log(`❌ Failed: ${recipient.email} - ${error.message}`);
            failed++;
        }
    }
    
    console.log(`\n📊 Campaign Summary:`);
    console.log(`   Sent: ${sent}`);
    console.log(`   Failed: ${failed}`);
    console.log(`   Total: ${recipients.length}`);
    
    // Save results
    const results = {
        timestamp: new Date().toISOString(),
        campaign: templateType,
        list: listType,
        total: recipients.length,
        sent,
        failed
    };
    
    fs.writeFileSync(
        `C:/DreamTeqSovereign/campaign_results/${templateType}_${Date.now()}.json`,
        JSON.stringify(results, null, 2)
    );
}

// Main execution
async function main() {
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║     🚀 DREAMTEQ EMAIL CAMPAIGN LAUNCHER                    ║');
    console.log('╚════════════════════════════════════════════════════════════╝\n');
    
    createDirectories();
    generateSampleLists();
    
    // Send campaigns
    await sendCampaign('urbanEdge', 'urbanEdge');
    await sendCampaign('digitalDen', 'digitalDen');
    await sendCampaign('combined', 'urbanEdge');
    
    console.log('\n✅ All campaigns queued successfully!');
    console.log('📁 Check C:/DreamTeqSovereign/email_logs/ for details');
}

main().catch(console.error);
