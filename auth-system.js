// ============================================================================
// AUTHENTICATION & RIGHTS MANAGEMENT SYSTEM
// Who, What, Where, When, How, With Whom, For What - SOPs and Rights
// ============================================================================

class AuthSystem {
    constructor() {
        this.users = new Map();
        this.roles = new Map();
        this.permissions = new Map();
        this.sessions = new Map();
        this.auditLog = [];
        
        this.initializeRoles();
        this.initializePermissions();
        this.initializeDefaultUsers();
    }

    initializeRoles() {
        this.roles.set('CTO', {
            level: 1000,
            description: 'Chief Technology Officer - Full system access',
            sop: 'CTO-SOP-001: Strategic oversight, emergency shutdown authority, vault access'
        });

        this.roles.set('CEO', {
            level: 950,
            description: 'Chief Executive Officer - Strategic access',
            sop: 'CEO-SOP-001: Board reports, partner communications, strategic decisions'
        });

        this.roles.set('Admin', {
            level: 900,
            description: 'System Administrator - Technical operations',
            sop: 'ADMIN-SOP-001: User management, system configuration, backups'
        });

        this.roles.set('Finance Manager', {
            level: 800,
            description: 'Financial operations',
            sop: 'FIN-SOP-001: Financial documents, trade finance, funding applications'
        });

        this.roles.set('Legal Officer', {
            level: 750,
            description: 'Legal document management',
            sop: 'LEGAL-SOP-001: Contracts, NDAs, compliance documents'
        });

        this.roles.set('Subsidiary MD', {
            level: 700,
            description: 'Managing Director of subsidiary',
            sop: 'MD-SOP-001: Company-specific operations, reports, personnel'
        });

        this.roles.set('Project Manager', {
            level: 600,
            description: 'Project execution oversight',
            sop: 'PM-SOP-001: Project documents, timelines, team management'
        });

        this.roles.set('Field Officer', {
            level: 400,
            description: 'Field operations',
            sop: 'FO-SOP-001: Farmer data collection, training delivery, reports'
        });

        this.roles.set('Farmer', {
            level: 200,
            description: 'End user - limited access',
            sop: 'FARMER-SOP-001: Own farm data, basic reports, market prices'
        });

        this.roles.set('Guest', {
            level: 100,
            description: 'External visitor',
            sop: 'GUEST-SOP-001: Public information only'
        });
    }

    initializePermissions() {
        this.permissions.set('vault_access', {
            description: 'Access CTO Vault',
            allowedRoles: ['CTO']
        });

        this.permissions.set('user_management', {
            description: 'Create, edit, delete users',
            allowedRoles: ['CTO', 'Admin']
        });

        this.permissions.set('financial_docs', {
            description: 'View and edit financial documents',
            allowedRoles: ['CTO', 'CEO', 'Finance Manager']
        });

        this.permissions.set('legal_docs', {
            description: 'View and edit legal documents',
            allowedRoles: ['CTO', 'Legal Officer']
        });

        this.permissions.set('tender_submission', {
            description: 'Submit tenders',
            allowedRoles: ['CTO', 'CEO', 'Project Manager', 'Finance Manager']
        });

        this.permissions.set('funding_application', {
            description: 'Apply for funding',
            allowedRoles: ['CTO', 'CEO', 'Finance Manager']
        });

        this.permissions.set('subsidiary_data', {
            description: 'Access subsidiary-specific data',
            allowedRoles: ['CTO', 'Subsidiary MD', 'Project Manager']
        });

        this.permissions.set('farmer_data', {
            description: 'Access farmer data',
            allowedRoles: ['CTO', 'Field Officer', 'Project Manager', 'Farmer']
        });

        this.permissions.set('system_config', {
            description: 'Modify system configuration',
            allowedRoles: ['CTO', 'Admin']
        });

        this.permissions.set('audit_logs', {
            description: 'View audit logs',
            allowedRoles: ['CTO', 'Admin']
        });

        this.permissions.set('emergency_shutdown', {
            description: 'Emergency system shutdown',
            allowedRoles: ['CTO']
        });

        this.permissions.set('partner_communications', {
            description: 'Communicate with partners',
            allowedRoles: ['CTO', 'CEO', 'Subsidiary MD']
        });

        this.permissions.set('report_generation', {
            description: 'Generate reports',
            allowedRoles: ['CTO', 'CEO', 'Finance Manager', 'Project Manager']
        });
    }

    initializeDefaultUsers() {
        // CTO
        this.createUser({
            id: 'user_cto_001',
            username: 'sande.cto',
            password: this.hashPassword('2026'), // In production, use proper hashing
            role: 'CTO',
            name: 'Sande Allan',
            email: 'sande@dreamteamconsult.net',
            phone: '+254718554383',
            subsidiaries: ['all'],
            mfaEnabled: true,
            created: new Date().toISOString()
        });

        // Admin
        this.createUser({
            id: 'user_admin_001',
            username: 'admin',
            password: this.hashPassword('admin2026'),
            role: 'Admin',
            name: 'System Administrator',
            email: 'admin@dreamteamconsult.net',
            phone: '+254700000000',
            subsidiaries: ['all'],
            mfaEnabled: true,
            created: new Date().toISOString()
        });

        // CEO
        this.createUser({
            id: 'user_ceo_001',
            username: 'ceo',
            password: this.hashPassword('ceo2026'),
            role: 'CEO',
            name: 'CEO Name',
            email: 'ceo@dreamteamconsult.net',
            phone: '+254711111111',
            subsidiaries: ['all'],
            mfaEnabled: true,
            created: new Date().toISOString()
        });

        // Subsidiary MDs
        const subsidiaries = ['dreamteq360', 'altovex', 'sinoafriq', 'smartpark', 'urbanedge', 'digitalden'];
        subsidiaries.forEach((sub, index) => {
            this.createUser({
                id: `user_md_${sub}`,
                username: `md.${sub}`,
                password: this.hashPassword(`${sub}2026`),
                role: 'Subsidiary MD',
                name: `MD ${sub}`,
                email: `md@${sub}.com`,
                phone: `+25472${index}00000`,
                subsidiaries: [sub],
                mfaEnabled: true,
                created: new Date().toISOString()
            });
        });
    }

    hashPassword(password) {
        // In production, use bcrypt or similar
        return btoa(password); // Simple base64 for demo only
    }

    createUser(userData) {
        this.users.set(userData.id, userData);
        this.logAction('USER_CREATED', userData.id, { username: userData.username, role: userData.role });
        return userData;
    }

    async authenticate(username, password, mfaToken = null) {
        const user = Array.from(this.users.values()).find(u => u.username === username);
        
        if (!user) {
            this.logAction('AUTH_FAILED', null, { username, reason: 'User not found' });
            return { success: false, message: 'Invalid credentials' };
        }

        if (user.password !== this.hashPassword(password)) {
            this.logAction('AUTH_FAILED', user.id, { username, reason: 'Invalid password' });
            return { success: false, message: 'Invalid credentials' };
        }

        if (user.mfaEnabled && !mfaToken) {
            return { success: false, mfaRequired: true, userId: user.id };
        }

        // Create session
        const sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        const session = {
            id: sessionId,
            userId: user.id,
            username: user.username,
            role: user.role,
            subsidiaries: user.subsidiaries,
            createdAt: new Date().toISOString(),
            expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(), // 8 hours
            lastActivity: new Date().toISOString()
        };

        this.sessions.set(sessionId, session);
        this.logAction('AUTH_SUCCESS', user.id, { sessionId });

        return {
            success: true,
            sessionId: sessionId,
            user: {
                id: user.id,
                name: user.name,
                role: user.role,
                subsidiaries: user.subsidiaries
            },
            expiresAt: session.expiresAt
        };
    }

    authorize(sessionId, permission, context = {}) {
        const session = this.sessions.get(sessionId);
        
        if (!session) {
            this.logAction('AUTH_DENIED', null, { permission, reason: 'Invalid session' });
            return false;
        }

        if (new Date(session.expiresAt) < new Date()) {
            this.logAction('AUTH_DENIED', session.userId, { permission, reason: 'Session expired' });
            return false;
        }

        const user = this.users.get(session.userId);
        const permissionDef = this.permissions.get(permission);

        if (!permissionDef) {
            this.logAction('AUTH_DENIED', user.id, { permission, reason: 'Permission not defined' });
            return false;
        }

        // Check role-based access
        if (!permissionDef.allowedRoles.includes(user.role)) {
            this.logAction('AUTH_DENIED', user.id, { permission, reason: 'Role not authorized' });
            return false;
        }

        // Context-specific checks
        if (context.subsidiary && !user.subsidiaries.includes('all') && !user.subsidiaries.includes(context.subsidiary)) {
            this.logAction('AUTH_DENIED', user.id, { permission, reason: 'Subsidiary not authorized' });
            return false;
        }

        if (context.farmerId && user.role === 'Farmer') {
            // Farmers can only access their own data
            if (context.farmerId !== user.id) {
                this.logAction('AUTH_DENIED', user.id, { permission, reason: 'Can only access own data' });
                return false;
            }
        }

        session.lastActivity = new Date().toISOString();
        this.logAction('AUTH_GRANTED', user.id, { permission, context });

        return true;
    }

    logout(sessionId) {
        const session = this.sessions.get(sessionId);
        if (session) {
            this.logAction('LOGOUT', session.userId, { sessionId });
            this.sessions.delete(sessionId);
        }
        return true;
    }

    logAction(action, userId, details = {}) {
        const logEntry = {
            id: 'log_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            timestamp: new Date().toISOString(),
            action: action,
            userId: userId,
            details: details,
            ipAddress: '192.168.1.' + Math.floor(Math.random() * 255), // In production, get from request
            userAgent: navigator.userAgent
        };

        this.auditLog.push(logEntry);

        // Check for security events
        if (action === 'AUTH_FAILED') {
            const recentFailures = this.auditLog.filter(log => 
                log.action === 'AUTH_FAILED' && 
                log.timestamp > new Date(Date.now() - 15 * 60 * 1000).toISOString()
            ).length;

            if (recentFailures > 5) {
                this.triggerSecurityAlert('Multiple failed login attempts', recentFailures);
            }
        }

        // Keep last 10000 logs in memory
        if (this.auditLog.length > 10000) {
            this.auditLog = this.auditLog.slice(-10000);
        }

        return logEntry;
    }

    triggerSecurityAlert(message, details) {
        console.error('🚨 SECURITY ALERT:', message, details);
        if (window.emailSystem) {
            window.emailSystem.notifyCTO(`Security Alert: ${message} - ${JSON.stringify(details)}`, 'CRITICAL');
        }
    }

    getAuditLog(filters = {}) {
        let logs = this.auditLog;

        if (filters.userId) {
            logs = logs.filter(log => log.userId === filters.userId);
        }
        if (filters.action) {
            logs = logs.filter(log => log.action === filters.action);
        }
        if (filters.startDate) {
            logs = logs.filter(log => log.timestamp >= filters.startDate);
        }
        if (filters.endDate) {
            logs = logs.filter(log => log.timestamp <= filters.endDate);
        }

        return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }

    getUserPermissions(userId) {
        const user = this.users.get(userId);
        if (!user) return [];

        const permissions = [];
        for (let [permName, permDef] of this.permissions) {
            if (permDef.allowedRoles.includes(user.role)) {
                permissions.push(permName);
            }
        }
        return permissions;
    }

    validateSOP(sopCode, userId, context = {}) {
        const user = this.users.get(userId);
        if (!user) return false;

        const role = this.roles.get(user.role);
        if (!role) return false;

        // SOP validation logic based on role and context
        switch(sopCode) {
            case 'CTO-SOP-001':
                return user.role === 'CTO';
            case 'FIN-SOP-001':
                return ['CTO', 'Finance Manager'].includes(user.role);
            case 'LEGAL-SOP-001':
                return ['CTO', 'Legal Officer'].includes(user.role);
            case 'FARMER-SOP-001':
                return user.role === 'Farmer' && context.farmerId === user.id;
            default:
                return false;
        }
    }

    getActiveSessions() {
        const active = [];
        for (let [id, session] of this.sessions) {
            if (new Date(session.expiresAt) > new Date()) {
                active.push({
                    id: id,
                    username: session.username,
                    role: session.role,
                    createdAt: session.createdAt,
                    lastActivity: session.lastActivity
                });
            }
        }
        return active;
    }

    terminateSession(sessionId, adminUserId) {
        if (!this.authorize(adminUserId, 'user_management')) {
            return { success: false, message: 'Not authorized' };
        }

        const session = this.sessions.get(sessionId);
        if (session) {
            this.logAction('SESSION_TERMINATED', adminUserId, { terminatedSession: sessionId });
            this.sessions.delete(sessionId);
            return { success: true };
        }
        return { success: false, message: 'Session not found' };
    }
}

// Initialize auth system
window.authSystem = new AuthSystem();

// Auto-login for demo (remove in production)
window.addEventListener('load', function() {
    console.log('🔐 Authentication system initialized');
    console.log('   Roles: CTO, CEO, Admin, Finance Manager, Legal Officer, Subsidiary MD, Project Manager, Field Officer, Farmer, Guest');
    console.log('   Default CTO login: sande.cto / 2026 (MFA enabled)');
});