import { PERMISSIONS, type Permission } from '@varnarc/auth';

export type AdminNavItem = {
  href: string;
  label: string;
  permission: Permission | null;
};

export type AdminNavSection = {
  id: string;
  label: string;
  items: AdminNavItem[];
};

export type AdminNavGroup = {
  id: string;
  label: string;
  items: AdminNavItem[];
  sections?: AdminNavSection[];
};

export const ADMIN_NAV_GROUPS: AdminNavGroup[] = [
  {
    id: 'overview',
    label: 'Overview',
    items: [{ href: '/', label: 'Dashboard', permission: null }],
  },
  {
    id: 'elections',
    label: 'Elections',
    items: [
      {
        href: '/elections/affidavits',
        label: 'Candidate affidavits',
        permission: PERMISSIONS.PAGE_VIEW,
      },
    ],
  },
  {
    id: 'content',
    label: 'Content',
    items: [
      { href: '/cms', label: 'CMS', permission: PERMISSIONS.PAGE_VIEW },
      { href: '/pages', label: 'Pages', permission: PERMISSIONS.PAGE_VIEW },
      { href: '/articles', label: 'Articles', permission: PERMISSIONS.ARTICLE_EDIT },
      { href: '/articles/comments', label: 'Comments', permission: PERMISSIONS.ARTICLE_EDIT },
      { href: '/categories', label: 'Categories', permission: PERMISSIONS.ARTICLE_EDIT },
      { href: '/tags', label: 'Tags', permission: PERMISSIONS.ARTICLE_EDIT },
      { href: '/media', label: 'Media', permission: PERMISSIONS.MEDIA_VIEW },
      { href: '/media/storage', label: 'Cloud storage', permission: PERMISSIONS.MEDIA_VIEW },
      { href: '/menus', label: 'Menus', permission: PERMISSIONS.MENU_MANAGE },
      { href: '/homepage', label: 'Homepage', permission: PERMISSIONS.HOMEPAGE_MANAGE },
    ],
  },
  {
    id: 'apps',
    label: 'Apps',
    items: [{ href: '/apps', label: 'Mobile apps', permission: PERMISSIONS.MOBILE_APP_VIEW }],
    sections: [
      {
        id: 'apps-documents',
        label: 'Documents',
        items: [
          { href: '/documents', label: 'Dashboard', permission: PERMISSIONS.DOCUMENT_VIEW },
          {
            href: '/documents/templates',
            label: 'Templates',
            permission: PERMISSIONS.DOCUMENT_VIEW,
          },
          {
            href: '/documents/categories',
            label: 'Categories',
            permission: PERMISSIONS.DOCUMENT_VIEW,
          },
        ],
      },
      {
        id: 'apps-calculators',
        label: 'Calculators',
        items: [
          {
            href: '/calculators',
            label: 'All calculators',
            permission: PERMISSIONS.CALCULATOR_VIEW,
          },
          {
            href: '/calculators/solar',
            label: 'Solar data',
            permission: PERMISSIONS.CALCULATOR_VIEW,
          },
          {
            href: '/calculators/new',
            label: 'New calculator',
            permission: PERMISSIONS.CALCULATOR_CREATE,
          },
          {
            href: '/calculators/categories',
            label: 'Categories',
            permission: PERMISSIONS.CALCULATOR_VIEW,
          },
          {
            href: '/calculators/analytics',
            label: 'Analytics',
            permission: PERMISSIONS.CALCULATOR_VIEW,
          },
        ],
      },
      {
        id: 'apps-finance',
        label: 'Finance',
        items: [
          { href: '/finance', label: 'Overview', permission: PERMISSIONS.FINANCE_VIEW },
          { href: '/finance/seo', label: 'Page SEO', permission: PERMISSIONS.FINANCE_EDIT },
          {
            href: '/finance/categories',
            label: 'Categories',
            permission: PERMISSIONS.FINANCE_VIEW,
          },
          { href: '/finance/banks', label: 'Banks', permission: PERMISSIONS.FINANCE_VIEW },
          { href: '/finance/loans', label: 'Loans', permission: PERMISSIONS.FINANCE_VIEW },
          {
            href: '/finance/credit-cards',
            label: 'Credit cards',
            permission: PERMISSIONS.FINANCE_VIEW,
          },
          { href: '/finance/insurance', label: 'Insurance', permission: PERMISSIONS.FINANCE_VIEW },
          {
            href: '/finance/investments',
            label: 'Investments',
            permission: PERMISSIONS.FINANCE_VIEW,
          },
          { href: '/finance/rates', label: 'Interest rates', permission: PERMISSIONS.FINANCE_VIEW },
          { href: '/finance/guides', label: 'Guides', permission: PERMISSIONS.FINANCE_VIEW },
          {
            href: '/finance/affiliates',
            label: 'Affiliates',
            permission: PERMISSIONS.FINANCE_VIEW,
          },
          {
            href: '/finance/comparisons',
            label: 'Comparisons',
            permission: PERMISSIONS.FINANCE_VIEW,
          },
          { href: '/finance/faqs', label: 'FAQs', permission: PERMISSIONS.FINANCE_VIEW },
          { href: '/finance/glossary', label: 'Glossary', permission: PERMISSIONS.FINANCE_VIEW },
          { href: '/finance/feeds', label: 'Rate feeds', permission: PERMISSIONS.FINANCE_VIEW },
        ],
      },
      {
        id: 'apps-construction',
        label: 'Construction',
        items: [
          { href: '/construction', label: 'Overview', permission: PERMISSIONS.CONSTRUCTION_VIEW },
          {
            href: '/construction/intelligence',
            label: 'Intelligence',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
          {
            href: '/construction/categories',
            label: 'Categories',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
          {
            href: '/construction/brands',
            label: 'Brands',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
          {
            href: '/construction/materials',
            label: 'Materials',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
          {
            href: '/construction/cost-templates',
            label: 'Cost templates',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
          {
            href: '/construction/projects',
            label: 'Projects',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
          {
            href: '/construction/comparisons',
            label: 'Comparisons',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
          {
            href: '/construction/checklists',
            label: 'Checklists',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
          {
            href: '/construction/suppliers',
            label: 'Suppliers',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
          {
            href: '/construction/reports',
            label: 'Reports',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
          {
            href: '/construction/seo-audit',
            label: 'SEO Audit',
            permission: PERMISSIONS.SEO_AUDIT,
          },
          {
            href: '/construction/search-opportunities',
            label: 'Search Opportunities',
            permission: PERMISSIONS.SEARCH_ANALYTICS,
          },
          { href: '/construction/faqs', label: 'FAQs', permission: PERMISSIONS.CONSTRUCTION_VIEW },
          {
            href: '/construction/guides',
            label: 'Guides',
            permission: PERMISSIONS.CONSTRUCTION_VIEW,
          },
        ],
      },
      {
        id: 'apps-automobile',
        label: 'Automobile',
        items: [
          { href: '/automobile', label: 'Overview', permission: PERMISSIONS.AUTOMOBILE_VIEW },
          {
            href: '/automobile/manufacturers',
            label: 'Manufacturers',
            permission: PERMISSIONS.AUTOMOBILE_VIEW,
          },
          {
            href: '/automobile/vehicles',
            label: 'Vehicles',
            permission: PERMISSIONS.AUTOMOBILE_VIEW,
          },
          { href: '/automobile/colors', label: 'Colors', permission: PERMISSIONS.AUTOMOBILE_VIEW },
          {
            href: '/automobile/comparisons',
            label: 'Comparisons',
            permission: PERMISSIONS.AUTOMOBILE_VIEW,
          },
          {
            href: '/automobile/import',
            label: 'CSV import',
            permission: PERMISSIONS.AUTOMOBILE_CREATE,
          },
          {
            href: '/automobile/reports',
            label: 'Reports',
            permission: PERMISSIONS.AUTOMOBILE_VIEW,
          },
          {
            href: '/automobile/maintenance',
            label: 'Maintenance',
            permission: PERMISSIONS.AUTOMOBILE_VIEW,
          },
          {
            href: '/automobile/dealers',
            label: 'Dealers',
            permission: PERMISSIONS.AUTOMOBILE_VIEW,
          },
          { href: '/automobile/faqs', label: 'FAQs', permission: PERMISSIONS.AUTOMOBILE_VIEW },
          { href: '/automobile/guides', label: 'Guides', permission: PERMISSIONS.AUTOMOBILE_VIEW },
        ],
      },
      {
        id: 'apps-reviews',
        label: 'Reviews',
        items: [
          { href: '/reviews', label: 'Overview', permission: PERMISSIONS.REVIEW_VIEW },
          { href: '/reviews/list', label: 'Editor', permission: PERMISSIONS.REVIEW_VIEW },
          {
            href: '/reviews/moderation',
            label: 'Moderation',
            permission: PERMISSIONS.REVIEW_MODERATE,
          },
          { href: '/reviews/analytics', label: 'Analytics', permission: PERMISSIONS.REVIEW_VIEW },
        ],
      },
      {
        id: 'apps-comparisons',
        label: 'Comparisons',
        items: [
          { href: '/comparisons', label: 'Overview', permission: PERMISSIONS.COMPARISON_VIEW },
          { href: '/comparisons/list', label: 'Editor', permission: PERMISSIONS.COMPARISON_VIEW },
          {
            href: '/comparisons/templates',
            label: 'Templates',
            permission: PERMISSIONS.COMPARISON_VIEW,
          },
          {
            href: '/comparisons/analytics',
            label: 'Analytics',
            permission: PERMISSIONS.COMPARISON_VIEW,
          },
        ],
      },
      {
        id: 'apps-directory',
        label: 'Directory',
        items: [
          { href: '/directory', label: 'Overview', permission: PERMISSIONS.DIRECTORY_VIEW },
          {
            href: '/directory/listings',
            label: 'Listings',
            permission: PERMISSIONS.DIRECTORY_VIEW,
          },
          {
            href: '/directory/verification',
            label: 'Verification',
            permission: PERMISSIONS.DIRECTORY_VERIFY,
          },
          {
            href: '/directory/categories',
            label: 'Categories',
            permission: PERMISSIONS.DIRECTORY_VIEW,
          },
          { href: '/directory/leads', label: 'Leads', permission: PERMISSIONS.DIRECTORY_VIEW },
          {
            href: '/directory/analytics',
            label: 'Analytics',
            permission: PERMISSIONS.DIRECTORY_VIEW,
          },
        ],
      },
      {
        id: 'apps-ai-tools',
        label: 'AI Tools',
        items: [
          { href: '/ai-tools', label: 'Overview', permission: PERMISSIONS.AI_TOOLS_VIEW },
          { href: '/ai-tools/tools', label: 'Catalog', permission: PERMISSIONS.AI_TOOLS_VIEW },
          {
            href: '/ai-tools/categories',
            label: 'Categories',
            permission: PERMISSIONS.AI_TOOLS_VIEW,
          },
          { href: '/ai-tools/features', label: 'Features', permission: PERMISSIONS.AI_TOOLS_VIEW },
          {
            href: '/ai-tools/bookmarks',
            label: 'Bookmarks',
            permission: PERMISSIONS.AI_TOOLS_VIEW,
          },
          {
            href: '/ai-tools/analytics',
            label: 'Analytics',
            permission: PERMISSIONS.AI_TOOLS_VIEW,
          },
        ],
      },
    ],
  },
  {
    id: 'users',
    label: 'Users & access',
    items: [
      { href: '/users', label: 'Users', permission: PERMISSIONS.USER_VIEW },
      { href: '/users/activity', label: 'User activity', permission: PERMISSIONS.USER_VIEW },
      { href: '/users/subscriptions', label: 'Subscriptions', permission: PERMISSIONS.USER_VIEW },
      { href: '/roles', label: 'Roles', permission: PERMISSIONS.ROLE_VIEW },
      { href: '/permissions', label: 'Permissions', permission: PERMISSIONS.ROLE_VIEW },
      { href: '/security', label: 'Security', permission: PERMISSIONS.SECURITY_VIEW },
      { href: '/audit', label: 'Audit logs', permission: PERMISSIONS.AUDIT_VIEW },
    ],
  },
  {
    id: 'crm',
    label: 'CRM',
    items: [
      { href: '/crm', label: 'Dashboard', permission: PERMISSIONS.CRM_VIEW },
      { href: '/crm/companies', label: 'Companies', permission: PERMISSIONS.CRM_VIEW },
      { href: '/crm/contacts', label: 'Contacts', permission: PERMISSIONS.CRM_VIEW },
      { href: '/crm/laptops', label: 'Laptops', permission: PERMISSIONS.CRM_VIEW },
      { href: '/crm/discounts', label: 'Discounts', permission: PERMISSIONS.CRM_VIEW },
      { href: '/crm/proposals', label: 'Proposals', permission: PERMISSIONS.CRM_VIEW },
      { href: '/crm/rentals', label: 'Rentals', permission: PERMISSIONS.CRM_VIEW },
    ],
  },
  {
    id: 'hr',
    label: 'Human Resources',
    items: [],
    sections: [
      {
        id: 'hr-overview',
        label: 'Overview',
        items: [
          { href: '/hr', label: 'HRMS Dashboard', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/reports', label: 'HR Reports', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/notifications', label: 'Notifications', permission: PERMISSIONS.HR_VIEW },
        ],
      },
      {
        id: 'hr-people',
        label: 'People',
        items: [
          { href: '/hr/employees', label: 'Employees', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/organization', label: 'Organization', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/leave', label: 'Leave', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/exits', label: 'Exit Management', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/profile', label: 'My Profile', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/roles', label: 'Roles', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/clients', label: 'Assign Client', permission: PERMISSIONS.HR_VIEW },
        ],
      },
      {
        id: 'hr-recruitment',
        label: 'Recruitment',
        items: [
          { href: '/hr/recruitment', label: 'Recruitment', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/openings', label: 'Job Openings', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/candidates', label: 'Candidates', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/interviews', label: 'Interviews', permission: PERMISSIONS.HR_VIEW },
        ],
      },
      {
        id: 'hr-assets',
        label: 'Assets',
        items: [
          { href: '/hr/assets', label: 'Assets', permission: PERMISSIONS.HR_VIEW },
          {
            href: '/hr/assets/inventory',
            label: 'Asset Inventory',
            permission: PERMISSIONS.HR_VIEW,
          },
          { href: '/hr/assets/masters', label: 'Asset Masters', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/assets/reports', label: 'Asset Reports', permission: PERMISSIONS.HR_VIEW },
        ],
      },
      {
        id: 'hr-documents',
        label: 'Documents',
        items: [
          { href: '/hr/documents', label: 'Documents', permission: PERMISSIONS.HR_VIEW },
          {
            href: '/hr/documents/browse',
            label: 'Browse Documents',
            permission: PERMISSIONS.HR_VIEW,
          },
          {
            href: '/hr/documents/folders',
            label: 'Document Folders',
            permission: PERMISSIONS.HR_VIEW,
          },
          { href: '/hr/documents/types', label: 'Document Types', permission: PERMISSIONS.HR_VIEW },
        ],
      },
      {
        id: 'hr-self-service',
        label: 'Self service',
        items: [
          { href: '/hr/accounts', label: 'User Accounts', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/sessions', label: 'Login Sessions', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/ess/requests', label: 'ESS Requests', permission: PERMISSIONS.HR_VIEW },
          {
            href: '/hr/ess/announcements',
            label: 'ESS Announcements',
            permission: PERMISSIONS.HR_VIEW,
          },
        ],
      },
      {
        id: 'hr-payroll',
        label: 'Payroll',
        items: [
          { href: '/hr/payroll', label: 'Payroll', permission: PERMISSIONS.HR_VIEW },
          { href: '/hr/payroll/payslips', label: 'Payslips', permission: PERMISSIONS.HR_VIEW },
        ],
      },
    ],
  },
  {
    id: 'ai-ops',
    label: 'AI Operations',
    items: [
      { href: '/ai-ops', label: 'Overview', permission: PERMISSIONS.AI_OPS_VIEW },
      { href: '/ai-ops/settings', label: 'Settings', permission: PERMISSIONS.AI_OPS_VIEW },
      { href: '/ai-ops/models', label: 'Models', permission: PERMISSIONS.AI_OPS_VIEW },
      { href: '/ai-ops/prompts', label: 'Prompts', permission: PERMISSIONS.AI_OPS_VIEW },
      { href: '/ai-ops/jobs', label: 'Jobs', permission: PERMISSIONS.AI_OPS_VIEW },
      { href: '/ai-ops/summarizer', label: 'Summarizer', permission: PERMISSIONS.AI_OPS_VIEW },
      { href: '/ai-ops/test', label: 'Test console', permission: PERMISSIONS.AI_OPS_MANAGE },
    ],
  },
  {
    id: 'search',
    label: 'Search',
    items: [
      { href: '/search', label: 'Overview', permission: PERMISSIONS.SEARCH_VIEW },
      { href: '/search/index', label: 'Index', permission: PERMISSIONS.SEARCH_VIEW },
      { href: '/search/analytics', label: 'Analytics', permission: PERMISSIONS.SEARCH_ANALYTICS },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics',
    items: [
      { href: '/analytics', label: 'Overview', permission: PERMISSIONS.ANALYTICS_VIEW },
      { href: '/analytics/content', label: 'Content', permission: PERMISSIONS.ANALYTICS_VIEW },
      { href: '/analytics/ads', label: 'Ads', permission: PERMISSIONS.ANALYTICS_VIEW },
      { href: '/analytics/search', label: 'Search', permission: PERMISSIONS.ANALYTICS_VIEW },
      { href: '/analytics/users', label: 'Users', permission: PERMISSIONS.ANALYTICS_VIEW },
      { href: '/analytics/system', label: 'System', permission: PERMISSIONS.ANALYTICS_VIEW },
      { href: '/analytics/reports', label: 'Reports', permission: PERMISSIONS.ANALYTICS_VIEW },
      {
        href: '/analytics/integrations',
        label: 'Integrations',
        permission: PERMISSIONS.ANALYTICS_ADMIN,
      },
    ],
  },
  {
    id: 'seo',
    label: 'SEO',
    items: [
      { href: '/seo', label: 'Overview', permission: PERMISSIONS.SEO_VIEW },
      { href: '/seo/metadata', label: 'Metadata', permission: PERMISSIONS.SEO_VIEW },
      { href: '/seo/ai', label: 'AI assistant', permission: PERMISSIONS.SEO_VIEW },
      { href: '/seo/redirects', label: 'Redirects', permission: PERMISSIONS.SEO_REDIRECTS },
      { href: '/seo/sitemaps', label: 'Sitemaps', permission: PERMISSIONS.SEO_VIEW },
      { href: '/seo/audit', label: 'Audit', permission: PERMISSIONS.SEO_AUDIT },
      { href: '/seo/analytics', label: 'Analytics', permission: PERMISSIONS.SEO_VIEW },
      { href: '/seo/integrations', label: 'Integrations', permission: PERMISSIONS.SEO_EDIT },
      { href: '/seo/robots', label: 'Robots', permission: PERMISSIONS.SEO_EDIT },
    ],
  },
  {
    id: 'notifications',
    label: 'Notifications',
    items: [
      { href: '/notifications', label: 'Overview', permission: PERMISSIONS.NOTIFICATIONS_VIEW },
      {
        href: '/notifications/subscribers',
        label: 'Subscribers',
        permission: PERMISSIONS.NOTIFICATIONS_VIEW,
      },
      {
        href: '/notifications/templates',
        label: 'Templates',
        permission: PERMISSIONS.NOTIFICATIONS_VIEW,
      },
      {
        href: '/notifications/broadcast',
        label: 'Broadcast',
        permission: PERMISSIONS.NOTIFICATIONS_MANAGE,
      },
    ],
  },
  {
    id: 'ads',
    label: 'Advertisements',
    items: [
      { href: '/advertisements', label: 'Overview', permission: PERMISSIONS.ADVERTISEMENT_VIEW },
      {
        href: '/advertisements/campaigns',
        label: 'Campaigns',
        permission: PERMISSIONS.ADVERTISEMENT_VIEW,
      },
      {
        href: '/advertisements/placements',
        label: 'Placements',
        permission: PERMISSIONS.ADVERTISEMENT_VIEW,
      },
      {
        href: '/advertisements/analytics',
        label: 'Analytics',
        permission: PERMISSIONS.ADVERTISEMENT_VIEW,
      },
      {
        href: '/settings/adsense',
        label: 'AdSense',
        permission: PERMISSIONS.SETTINGS_MANAGE,
      },
    ],
  },
  {
    id: 'themes',
    label: 'Themes',
    items: [
      { href: '/themes', label: 'Overview', permission: PERMISSIONS.THEME_VIEW },
      { href: '/themes/presets', label: 'Presets', permission: PERMISSIONS.THEME_VIEW },
      { href: '/themes/assets', label: 'Assets', permission: PERMISSIONS.THEME_VIEW },
      { href: '/themes/marketplace', label: 'Marketplace', permission: PERMISSIONS.THEME_VIEW },
    ],
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    items: [
      { href: '/system', label: 'Overview', permission: PERMISSIONS.API_VIEW },
      { href: '/system/status', label: 'Status', permission: PERMISSIONS.API_VIEW },
      { href: '/system/health', label: 'Health', permission: PERMISSIONS.API_VIEW },
      { href: '/system/version', label: 'Version', permission: PERMISSIONS.API_VIEW },
      { href: '/system/performance', label: 'Performance', permission: PERMISSIONS.API_VIEW },
      { href: '/system/cache', label: 'Cache', permission: PERMISSIONS.API_VIEW },
      { href: '/system/metrics', label: 'Metrics', permission: PERMISSIONS.API_VIEW },
      { href: '/system/queues', label: 'Queues', permission: PERMISSIONS.API_VIEW },
      { href: '/system/tests', label: 'Tests', permission: PERMISSIONS.API_VIEW },
    ],
  },
  {
    id: 'platform',
    label: 'Platform',
    items: [
      { href: '/settings', label: 'Settings', permission: PERMISSIONS.SETTINGS_MANAGE },
      {
        href: '/settings/company',
        label: 'Company profile',
        permission: PERMISSIONS.SETTINGS_MANAGE,
      },
      { href: '/premium', label: 'Premium billing', permission: PERMISSIONS.PREMIUM_VIEW },
      { href: '/catalog-ops', label: 'Catalog ops', permission: PERMISSIONS.FINANCE_VIEW },
      { href: '/api', label: 'API console', permission: PERMISSIONS.API_VIEW },
      { href: '/roadmap', label: 'Roadmap', permission: PERMISSIONS.API_VIEW },
    ],
  },
];
