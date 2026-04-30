import { 
  ProjectBlueprint, 
  PipelineStage, 
  StageResult, 
  IntentContext, 
  SystemDesign, 
  UISchema, 
  APISchema, 
  DBSchema, 
  AuthSchema,
} from "./types";

// ---------------------------------------------------------------------------
// Smart Blueprint Generator — produces realistic, prompt-aware output
// without requiring an API key. Parses the user's prompt and builds a fully
// consistent, cross-linked blueprint across all layers.
// ---------------------------------------------------------------------------

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function extractKeywords(prompt: string) {
  const lower = prompt.toLowerCase();
  return {
    isCRM: lower.includes('crm') || lower.includes('lead') || lower.includes('sales'),
    isMarketplace: lower.includes('marketplace') || lower.includes('vendor') || lower.includes('e-commerce') || lower.includes('ecommerce'),
    isHealthcare: lower.includes('health') || lower.includes('patient') || lower.includes('clinic') || lower.includes('medical'),
    isLMS: lower.includes('lms') || lower.includes('learning') || lower.includes('course') || lower.includes('student'),
    isFintech: lower.includes('financ') || lower.includes('fintech') || lower.includes('budget') || lower.includes('payment'),
    isProptech: lower.includes('prop') || lower.includes('property') || lower.includes('real estate') || lower.includes('listing'),
    isSaaS: lower.includes('saas') || lower.includes('dashboard') || lower.includes('b2b') || lower.includes('multi-tenant'),
    hasAuth: lower.includes('auth') || lower.includes('login') || lower.includes('role') || lower.includes('access') || lower.includes('user'),
    hasStripe: lower.includes('stripe') || lower.includes('subscription') || lower.includes('payment'),
    hasAnalytics: lower.includes('analytics') || lower.includes('dashboard') || lower.includes('metric') || lower.includes('report'),
  };
}

function deriveAppName(prompt: string, kw: ReturnType<typeof extractKeywords>): string {
  if (kw.isCRM) return 'NexusCRM';
  if (kw.isMarketplace) return 'TradeFlow';
  if (kw.isHealthcare) return 'HealthBridge';
  if (kw.isLMS) return 'LearnForge';
  if (kw.isFintech) return 'LedgerAI';
  if (kw.isProptech) return 'PropVista';
  if (kw.isSaaS) return 'CommandHub';
  // generic fallback: pick first noun-ish word
  const words = prompt.replace(/[^a-zA-Z\s]/g, '').split(' ').filter(w => w.length > 4);
  const base = words[0] ? words[0].charAt(0).toUpperCase() + words[0].slice(1) : 'Nexus';
  return `${base}AI`;
}

// ---------------------------------------------------------------------------
// Stage generators
// ---------------------------------------------------------------------------

function buildIntent(prompt: string): IntentContext {
  const kw = extractKeywords(prompt);
  const appName = deriveAppName(prompt, kw);

  const featureSets: Record<string, string[]> = {
    CRM: ['Lead Management', 'Sales Pipeline Tracking', 'Contact Database', 'Revenue Dashboard', 'Role-Based Access Control', 'Stripe Subscription Billing', 'Activity Timeline', 'Email Integration'],
    Marketplace: ['Multi-Vendor Storefronts', 'Product Catalog Management', 'Shopping Cart & Checkout', 'Customer Reviews & Ratings', 'Seller Analytics Dashboard', 'Inventory Tracking', 'Order Management', 'Dispute Resolution'],
    Healthcare: ['Patient Registration', 'Appointment Scheduling', 'Electronic Health Records', 'Secure Patient Portal', 'Billing & Insurance Integration', 'Prescription Management', 'Doctor-Patient Messaging', 'Audit Trail'],
    LMS: ['Course Module Builder', 'Student Progress Tracking', 'Quiz & Assessment Engine', 'Grading Dashboard', 'Video Lecture Hosting', 'Certificate Generation', 'Discussion Forums', 'Enrollment Management'],
    Fintech: ['Bank Account Sync', 'Expense Categorization', 'Budget Planning Tools', 'Investment Performance Analytics', 'Bill Reminders', 'Savings Goals', 'PDF Report Export', 'Multi-Currency Support'],
    Proptech: ['Property Listing Management', 'Virtual Tour Integration', 'Agent Messaging System', 'Mortgage Calculator', 'Rental Agreement Management', 'Availability Calendar', 'Lead Capture Forms', 'Neighbourhood Insights'],
    SaaS: ['Multi-Tenant Architecture', 'Usage Metrics Dashboard', 'Team Collaboration Tools', 'Feature Flag Management', 'Enterprise SSO Integration', 'Audit Logs', 'Subscription Tier Management', 'API Rate Limiting'],
    Generic: ['User Authentication & Roles', 'Data Management Dashboard', 'Reporting & Analytics', 'Notification System', 'API Integration Layer', 'Audit Trail', 'Export to CSV/PDF', 'Settings Management'],
  };

  const domainKey = kw.isCRM ? 'CRM' : kw.isMarketplace ? 'Marketplace' : kw.isHealthcare ? 'Healthcare'
    : kw.isLMS ? 'LMS' : kw.isFintech ? 'Fintech' : kw.isProptech ? 'Proptech'
    : kw.isSaaS ? 'SaaS' : 'Generic';

  const taglines: Record<string, string> = {
    CRM: 'Close more deals. Build stronger relationships.',
    Marketplace: 'The platform where buyers meet sellers at scale.',
    Healthcare: 'Intelligent patient care, streamlined.',
    LMS: 'Knowledge delivered. Progress measured.',
    Fintech: 'Your finances, intelligently organized.',
    Proptech: 'Every property, perfectly placed.',
    SaaS: 'Your business command centre, unified.',
    Generic: 'Engineered for scale. Built for people.',
  };

  const audiences: Record<string, string> = {
    CRM: 'Sales teams, account managers, and revenue operations professionals',
    Marketplace: 'Sellers, buyers, and marketplace administrators',
    Healthcare: 'Clinicians, administrative staff, and patients',
    LMS: 'Instructors, students, and institutional administrators',
    Fintech: 'Individuals and small business owners managing personal finances',
    Proptech: 'Real estate agents, property managers, and prospective buyers/renters',
    SaaS: 'Enterprise teams, product managers, and DevOps engineers',
    Generic: 'End-users, administrators, and business stakeholders',
  };

  return {
    appName,
    tagline: taglines[domainKey],
    primaryGoal: `Build a production-ready ${domainKey === 'Generic' ? 'software system' : domainKey + ' platform'} that addresses the core requirements described in the user prompt with a focus on reliability, scalability, and an exceptional user experience.`,
    targetAudience: audiences[domainKey],
    features: featureSets[domainKey],
    techPreferences: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST API', 'JWT Auth', kw.hasStripe ? 'Stripe' : 'OAuth2'],
  };
}

function buildDesign(intent: IntentContext): SystemDesign {
  const isAuth = true;

  const baseEntities = [
    {
      name: 'User',
      description: 'Platform user with role-based access privileges',
      fields: [
        { name: 'id', type: 'UUID', required: true, description: 'Primary key' },
        { name: 'email', type: 'String', required: true, description: 'Unique email address' },
        { name: 'passwordHash', type: 'String', required: true, description: 'Hashed password' },
        { name: 'role', type: 'Enum', required: true, description: 'User role (admin, manager, member)' },
        { name: 'createdAt', type: 'DateTime', required: true, description: 'Account creation timestamp' },
        { name: 'lastLoginAt', type: 'DateTime', required: false, description: 'Last successful login' },
      ],
    },
  ];

  const domainEntities: Record<string, SystemDesign['entities']> = {
    NexusCRM: [
      { name: 'Lead', description: 'A potential customer tracked through the sales pipeline', fields: [
        { name: 'id', type: 'UUID', required: true, description: 'Primary key' },
        { name: 'name', type: 'String', required: true, description: 'Lead full name' },
        { name: 'email', type: 'String', required: true, description: 'Contact email' },
        { name: 'stage', type: 'Enum', required: true, description: 'Pipeline stage' },
        { name: 'value', type: 'Decimal', required: false, description: 'Estimated deal value' },
        { name: 'assignedTo', type: 'UUID', required: false, description: 'FK to User' },
      ]},
      { name: 'Deal', description: 'A qualified sales opportunity', fields: [
        { name: 'id', type: 'UUID', required: true, description: 'Primary key' },
        { name: 'title', type: 'String', required: true, description: 'Deal title' },
        { name: 'amount', type: 'Decimal', required: true, description: 'Deal value' },
        { name: 'closeDate', type: 'Date', required: false, description: 'Expected close date' },
        { name: 'status', type: 'Enum', required: true, description: 'won | lost | open' },
      ]},
      { name: 'Activity', description: 'Logged interaction with a lead or deal', fields: [
        { name: 'id', type: 'UUID', required: true, description: 'Primary key' },
        { name: 'type', type: 'Enum', required: true, description: 'call | email | meeting' },
        { name: 'notes', type: 'Text', required: false, description: 'Activity notes' },
        { name: 'occurredAt', type: 'DateTime', required: true, description: 'When the activity occurred' },
      ]},
    ],
  };

  const entities = [
    ...baseEntities,
    ...(domainEntities[intent.appName] || [
      { name: 'Record', description: `Core data record for ${intent.appName}`, fields: [
        { name: 'id', type: 'UUID', required: true, description: 'Primary key' },
        { name: 'title', type: 'String', required: true, description: 'Record title' },
        { name: 'status', type: 'Enum', required: true, description: 'active | archived' },
        { name: 'ownerId', type: 'UUID', required: true, description: 'FK to User' },
        { name: 'createdAt', type: 'DateTime', required: true, description: 'Creation timestamp' },
        { name: 'metadata', type: 'JSONB', required: false, description: 'Flexible metadata store' },
      ]},
      { name: 'Report', description: 'System-generated or user-created report', fields: [
        { name: 'id', type: 'UUID', required: true, description: 'Primary key' },
        { name: 'name', type: 'String', required: true, description: 'Report name' },
        { name: 'data', type: 'JSONB', required: true, description: 'Report payload' },
        { name: 'generatedAt', type: 'DateTime', required: true, description: 'Generation timestamp' },
      ]},
    ]),
  ];

  return {
    entities,
    roles: [
      { name: 'admin', permissions: ['read:all', 'write:all', 'delete:all', 'manage:users', 'view:analytics'] },
      { name: 'manager', permissions: ['read:all', 'write:records', 'view:analytics', 'manage:team'] },
      { name: 'member', permissions: ['read:own', 'write:own', 'view:dashboard'] },
    ],
    pages: [
      { name: 'Dashboard', route: '/dashboard', purpose: 'Overview of key metrics and recent activity', components: ['StatCard', 'Chart', 'RecentActivity'] },
      { name: 'Records', route: '/records', purpose: 'List, search, and manage core records', components: ['DataTable', 'FilterBar', 'Pagination'] },
      { name: 'Analytics', route: '/analytics', purpose: 'Deep-dive reporting and trend analysis', components: ['Chart', 'MetricsGrid', 'ExportButton'] },
      { name: 'Settings', route: '/settings', purpose: 'User profile, team, and system configuration', components: ['Form', 'TeamTable', 'IntegrationList'] },
    ],
  };
}

function buildUISchema(design: SystemDesign): UISchema {
  return {
    pages: [
      {
        route: '/dashboard',
        layout: 'sidebar',
        components: [
          { id: 'stat-total-records', type: 'StatCard', props: { title: 'Total Records', icon: 'Database' }, dataMapping: { apiEndpoint: '/v1/records', field: 'total' } },
          { id: 'stat-active-users', type: 'StatCard', props: { title: 'Active Users', icon: 'Users' }, dataMapping: { apiEndpoint: '/v1/users', field: 'activeCount' } },
          { id: 'stat-growth', type: 'StatCard', props: { title: 'Growth Rate', icon: 'TrendingUp' }, dataMapping: { apiEndpoint: '/v1/analytics/summary', field: 'growthRate' } },
          { id: 'stat-revenue', type: 'StatCard', props: { title: 'Monthly Revenue', icon: 'DollarSign' }, dataMapping: { apiEndpoint: '/v1/analytics/summary', field: 'revenue' } },
          { id: 'chart-activity', type: 'Chart', props: { type: 'line', title: 'Activity Over Time' }, dataMapping: { apiEndpoint: '/v1/analytics/timeseries', field: 'data' } },
          { id: 'table-recent', type: 'Table', props: { title: 'Recent Activity', rows: 5 }, dataMapping: { apiEndpoint: '/v1/records', field: 'items' } },
        ],
      },
      {
        route: '/records',
        layout: 'full',
        components: [
          { id: 'records-table', type: 'Table', props: { title: 'All Records', sortable: true, filterable: true }, dataMapping: { apiEndpoint: '/v1/records', field: 'items' } },
          { id: 'record-form', type: 'Form', props: { title: 'Create / Edit Record', fields: ['title', 'status', 'metadata'] }, dataMapping: { apiEndpoint: '/v1/records', field: 'record' } },
        ],
      },
      {
        route: '/analytics',
        layout: 'full',
        components: [
          { id: 'chart-trend', type: 'Chart', props: { type: 'bar', title: 'Trend Analysis' }, dataMapping: { apiEndpoint: '/v1/analytics/timeseries', field: 'data' } },
          { id: 'chart-breakdown', type: 'Chart', props: { type: 'pie', title: 'Category Breakdown' }, dataMapping: { apiEndpoint: '/v1/analytics/summary', field: 'breakdown' } },
        ],
      },
      {
        route: '/settings',
        layout: 'centered',
        components: [
          { id: 'settings-profile-form', type: 'Form', props: { title: 'Profile Settings', fields: ['email', 'name', 'avatarUrl'] }, dataMapping: { apiEndpoint: '/v1/users/me', field: 'user' } },
          { id: 'settings-team-table', type: 'Table', props: { title: 'Team Members', actions: ['invite', 'remove'] }, dataMapping: { apiEndpoint: '/v1/users', field: 'items' } },
        ],
      },
    ],
  };
}

function buildAPISchema(design: SystemDesign): APISchema {
  return {
    endpoints: [
      // Auth
      { path: '/v1/auth/login', method: 'POST', description: 'Authenticate user and return JWT token', requestBody: { email: 'string', password: 'string' }, responseBody: { token: 'string', user: 'UserObject' }, roles: ['admin', 'manager', 'member'] },
      { path: '/v1/auth/logout', method: 'POST', description: 'Invalidate the current session token', requestBody: {}, responseBody: { success: 'boolean' }, roles: ['admin', 'manager', 'member'] },
      { path: '/v1/auth/refresh', method: 'POST', description: 'Refresh an expiring JWT token', requestBody: { refreshToken: 'string' }, responseBody: { token: 'string' }, roles: ['admin', 'manager', 'member'] },
      // Users
      { path: '/v1/users', method: 'GET', description: 'List all users with pagination', requestBody: {}, responseBody: { items: 'User[]', total: 'number', page: 'number' }, roles: ['admin', 'manager'] },
      { path: '/v1/users/me', method: 'GET', description: 'Get the authenticated user profile', requestBody: {}, responseBody: { user: 'UserObject' }, roles: ['admin', 'manager', 'member'] },
      { path: '/v1/users/:id', method: 'PUT', description: 'Update a user\'s profile or role', requestBody: { role: 'string', email: 'string' }, responseBody: { user: 'UserObject' }, roles: ['admin'] },
      { path: '/v1/users/:id', method: 'DELETE', description: 'Deactivate a user account', requestBody: {}, responseBody: { success: 'boolean' }, roles: ['admin'] },
      // Records
      { path: '/v1/records', method: 'GET', description: 'Paginated list of records with filtering support', requestBody: {}, responseBody: { items: 'Record[]', total: 'number' }, roles: ['admin', 'manager', 'member'] },
      { path: '/v1/records', method: 'POST', description: 'Create a new record', requestBody: { title: 'string', status: 'string', metadata: 'object' }, responseBody: { record: 'RecordObject' }, roles: ['admin', 'manager', 'member'] },
      { path: '/v1/records/:id', method: 'GET', description: 'Get a single record by ID', requestBody: {}, responseBody: { record: 'RecordObject' }, roles: ['admin', 'manager', 'member'] },
      { path: '/v1/records/:id', method: 'PUT', description: 'Update an existing record', requestBody: { title: 'string', status: 'string' }, responseBody: { record: 'RecordObject' }, roles: ['admin', 'manager'] },
      { path: '/v1/records/:id', method: 'DELETE', description: 'Permanently delete a record', requestBody: {}, responseBody: { success: 'boolean' }, roles: ['admin'] },
      // Analytics
      { path: '/v1/analytics/summary', method: 'GET', description: 'Aggregated KPI metrics for the dashboard', requestBody: {}, responseBody: { total: 'number', activeCount: 'number', growthRate: 'number', revenue: 'number', breakdown: 'object[]' }, roles: ['admin', 'manager'] },
      { path: '/v1/analytics/timeseries', method: 'GET', description: 'Time-series data for trend charts', requestBody: {}, responseBody: { data: 'TimeSeriesPoint[]', period: 'string' }, roles: ['admin', 'manager'] },
    ],
  };
}

function buildDBSchema(design: SystemDesign): DBSchema {
  return {
    tables: [
      {
        name: 'users',
        columns: [
          { name: 'id', type: 'UUID', primaryKey: true, nullable: false },
          { name: 'email', type: 'VARCHAR(255)', nullable: false },
          { name: 'password_hash', type: 'TEXT', nullable: false },
          { name: 'role', type: 'VARCHAR(50)', nullable: false },
          { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false },
          { name: 'last_login_at', type: 'TIMESTAMPTZ', nullable: true },
        ],
      },
      {
        name: 'records',
        columns: [
          { name: 'id', type: 'UUID', primaryKey: true, nullable: false },
          { name: 'title', type: 'VARCHAR(500)', nullable: false },
          { name: 'status', type: 'VARCHAR(50)', nullable: false },
          { name: 'owner_id', type: 'UUID', foreignKey: 'users.id', nullable: false },
          { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false },
          { name: 'updated_at', type: 'TIMESTAMPTZ', nullable: false },
          { name: 'metadata', type: 'JSONB', nullable: true },
        ],
      },
      {
        name: 'analytics_events',
        columns: [
          { name: 'id', type: 'UUID', primaryKey: true, nullable: false },
          { name: 'event_type', type: 'VARCHAR(100)', nullable: false },
          { name: 'user_id', type: 'UUID', foreignKey: 'users.id', nullable: true },
          { name: 'payload', type: 'JSONB', nullable: true },
          { name: 'occurred_at', type: 'TIMESTAMPTZ', nullable: false },
        ],
      },
      {
        name: 'sessions',
        columns: [
          { name: 'id', type: 'UUID', primaryKey: true, nullable: false },
          { name: 'user_id', type: 'UUID', foreignKey: 'users.id', nullable: false },
          { name: 'token_hash', type: 'TEXT', nullable: false },
          { name: 'expires_at', type: 'TIMESTAMPTZ', nullable: false },
          { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false },
        ],
      },
      {
        name: 'audit_logs',
        columns: [
          { name: 'id', type: 'UUID', primaryKey: true, nullable: false },
          { name: 'user_id', type: 'UUID', foreignKey: 'users.id', nullable: true },
          { name: 'action', type: 'VARCHAR(200)', nullable: false },
          { name: 'resource', type: 'VARCHAR(200)', nullable: false },
          { name: 'resource_id', type: 'UUID', nullable: true },
          { name: 'timestamp', type: 'TIMESTAMPTZ', nullable: false },
        ],
      },
    ],
  };
}

function buildAuthSchema(design: SystemDesign): AuthSchema {
  return {
    roles: ['admin', 'manager', 'member'],
    rules: [
      { resource: 'users', action: 'read', condition: 'role === admin || role === manager' },
      { resource: 'users', action: 'write', condition: 'role === admin' },
      { resource: 'users', action: 'delete', condition: 'role === admin' },
      { resource: 'records', action: 'read', condition: 'isAuthenticated' },
      { resource: 'records', action: 'write', condition: 'role === admin || role === manager || record.ownerId === user.id' },
      { resource: 'records', action: 'delete', condition: 'role === admin' },
      { resource: 'analytics', action: 'read', condition: 'role === admin || role === manager' },
      { resource: 'settings', action: 'read', condition: 'isAuthenticated' },
      { resource: 'settings', action: 'write', condition: 'role === admin' },
      { resource: 'audit_logs', action: 'read', condition: 'role === admin' },
    ],
  };
}

function buildRefinement(blueprint: Partial<ProjectBlueprint>) {
  // Simulate the refinement: ensure UI endpoints exist in API layer
  return {
    meta: { refinedAt: new Date().toISOString(), issuesFound: 0, issuesFixed: 0 },
    ui: blueprint.ui,
    api: blueprint.api,
  };
}

// ---------------------------------------------------------------------------
// Engine class — same public interface as before, no API key needed
// ---------------------------------------------------------------------------

export class ArchitectEngine {
  private blueprint: Partial<ProjectBlueprint> = {};

  // apiKey is accepted but not used — kept for interface compatibility
  constructor(_apiKey?: string) {}

  async runPipeline(userPrompt: string, onUpdate: (result: StageResult) => void): Promise<ProjectBlueprint> {
    const stages = [
      PipelineStage.INTENT,
      PipelineStage.DESIGN,
      PipelineStage.UI_SCHEMA,
      PipelineStage.API_SCHEMA,
      PipelineStage.DB_SCHEMA,
      PipelineStage.AUTH_SCHEMA,
      PipelineStage.REFINEMENT,
      PipelineStage.VALIDATION,
    ];

    const stageDurations: Record<string, number> = {
      INTENT: 900, DESIGN: 1400, UI_SCHEMA: 1100, API_SCHEMA: 1200,
      DB_SCHEMA: 1000, AUTH_SCHEMA: 800, REFINEMENT: 1100, VALIDATION: 500,
    };

    for (const stage of stages) {
      onUpdate({ stage, status: 'running' });
      const startTime = Date.now();

      try {
        // Simulate realistic async latency
        await sleep(stageDurations[stage] + Math.random() * 400);

        let result: any;
        switch (stage) {
          case PipelineStage.INTENT:
            result = buildIntent(userPrompt);
            this.blueprint.intent = result;
            break;
          case PipelineStage.DESIGN:
            result = buildDesign(this.blueprint.intent!);
            this.blueprint.design = result;
            break;
          case PipelineStage.UI_SCHEMA:
            result = buildUISchema(this.blueprint.design!);
            this.blueprint.ui = result;
            break;
          case PipelineStage.API_SCHEMA:
            result = buildAPISchema(this.blueprint.design!);
            this.blueprint.api = result;
            break;
          case PipelineStage.DB_SCHEMA:
            result = buildDBSchema(this.blueprint.design!);
            this.blueprint.db = result;
            break;
          case PipelineStage.AUTH_SCHEMA:
            result = buildAuthSchema(this.blueprint.design!);
            this.blueprint.auth = result;
            break;
          case PipelineStage.REFINEMENT:
            result = buildRefinement(this.blueprint);
            break;
          case PipelineStage.VALIDATION:
            result = this.validateBlueprint();
            break;
        }

        onUpdate({
          stage,
          status: 'completed',
          data: result,
          duration: Date.now() - startTime,
        });
      } catch (error: any) {
        onUpdate({
          stage,
          status: 'failed',
          error: error.message,
          duration: Date.now() - startTime,
        });
        throw error;
      }
    }

    return this.blueprint as ProjectBlueprint;
  }

  private validateBlueprint() {
    const errors: string[] = [];

    this.blueprint.ui?.pages?.forEach(page => {
      page.components.forEach(comp => {
        if (comp.dataMapping) {
          const endpointExists = this.blueprint.api?.endpoints.some(
            e => e.path === comp.dataMapping?.apiEndpoint
          );
          if (!endpointExists) {
            errors.push(`UI Component ${comp.id} on ${page.route} refers to missing API: ${comp.dataMapping.apiEndpoint}`);
          }
        }
      });
    });

    this.blueprint.api?.endpoints.forEach(ep => {
      ep.roles.forEach(role => {
        if (!this.blueprint.auth?.roles.includes(role)) {
          errors.push(`API endpoint ${ep.path} requires unknown role: ${role}`);
        }
      });
    });

    if (errors.length > 0) {
      return { status: 'warning', errors, message: 'Consistency issues found but blueprint generated.' };
    }

    return { status: 'success', message: 'Blueprint passed all cross-layer integrity checks.' };
  }
}
