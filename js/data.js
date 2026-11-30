/* ============================================================
   ABHMS v2.0 — Project Data
   Structured separately from the UI.
   ============================================================ */

function createTask(id, title, opts = {}) {
    return {
        id,
        title,
        status: opts.status || 'Not Started',
        priority: opts.priority || 'Medium',
        classification: opts.classification || 'CONFIRMED',
        dependencies: opts.dependencies || [],
        notes: opts.notes || '',
        evidence: opts.evidence || '',
        completedDate: opts.completedDate || ''
    };
}

const DEFAULT_DATA = {
    projectMeta: {
        name: "ABHMS v2.0",
        fullName: "Apartment & Boarding House Management System",
        lastUpdated: new Date().toISOString()
    },

    phases: [
        {
            id: "P0",
            name: "Project Discovery, Requirements & UI/UX Design",
            exitCondition: "All three interfaces have approved mockups, all major workflows are documented, and the approved feature inventory is complete.",
            milestones: [
                { id: "P0-M1", name: "A. Project Definition", tasks: [
                    createTask("P0-M1-T1", "Define business objectives and project scope"),
                    createTask("P0-M1-T2", "Identify stakeholders, users, and roles"),
                    createTask("P0-M1-T3", "Define functional requirements"),
                    createTask("P0-M1-T4", "Define non-functional requirements"),
                    createTask("P0-M1-T5", "Define permissions and constraints"),
                    createTask("P0-M1-T6", "Identify project risks and assumptions")
                ]},
                { id: "P0-M2", name: "B. Existing Owner Dashboard Review", tasks: [
                    createTask("P0-M2-T1", "Review existing frontend mockup"),
                    createTask("P0-M2-T2", "Inventory existing pages and modules"),
                    createTask("P0-M2-T3", "Identify missing requirements and incomplete workflows"),
                    createTask("P0-M2-T4", "Identify design inconsistencies"),
                    createTask("P0-M2-T5", "Approve required improvements", { priority: "High" })
                ]},
                { id: "P0-M3", name: "C. Public Client Portal Design", tasks: [
                    createTask("P0-M3-T1", "Design landing page and room listings"),
                    createTask("P0-M3-T2", "Design room details view"),
                    createTask("P0-M3-T3", "Design applicant registration and login"),
                    createTask("P0-M3-T4", "Design applicant profile"),
                    createTask("P0-M3-T5", "Design rental application and document submission"),
                    createTask("P0-M3-T6", "Design reservation request and tracking"),
                    createTask("P0-M3-T7", "Design applicant notifications")
                ]},
                { id: "P0-M4", name: "D. Tenant Portal Design", tasks: [
                    createTask("P0-M4-T1", "Design tenant dashboard"),
                    createTask("P0-M4-T2", "Design rent and bills view"),
                    createTask("P0-M4-T3", "Design payment submission and history"),
                    createTask("P0-M4-T4", "Design receipts and rental agreement view"),
                    createTask("P0-M4-T5", "Design maintenance requests"),
                    createTask("P0-M4-T6", "Design announcements and notifications"),
                    createTask("P0-M4-T7", "Design documents and account settings")
                ]},
                { id: "P0-M5", name: "E. Workflow Documentation", tasks: [
                    createTask("P0-M5-T1", "Document applicant lifecycle"),
                    createTask("P0-M5-T2", "Document reservation lifecycle"),
                    createTask("P0-M5-T3", "Document room lifecycle"),
                    createTask("P0-M5-T4", "Document lease lifecycle"),
                    createTask("P0-M5-T5", "Document payment lifecycle"),
                    createTask("P0-M5-T6", "Document cash collection lifecycle"),
                    createTask("P0-M5-T7", "Document utility billing lifecycle"),
                    createTask("P0-M5-T8", "Document maintenance lifecycle"),
                    createTask("P0-M5-T9", "Document document lifecycle"),
                    createTask("P0-M5-T10", "Document financial reporting lifecycle")
                ]},
                { id: "P0-M6", name: "F. Final Design Approval", tasks: [
                    createTask("P0-M6-T1", "Responsive design review"),
                    createTask("P0-M6-T2", "Navigation and cross-interface consistency review"),
                    createTask("P0-M6-T3", "Business workflow review"),
                    createTask("P0-M6-T4", "Requirement-to-screen mapping"),
                    createTask("P0-M6-T5", "Final scope approval", { priority: "High" })
                ]}
            ]
        },
        {
            id: "P1",
            name: "System Architecture & Database Design",
            exitCondition: "Architecture, ERD, schema, API contracts, security model, and business rules are documented and approved.",
            milestones: [
                { id: "P1-M1", name: "A. System Architecture", tasks: [
                    createTask("P1-M1-T1", "Define overall system architecture"),
                    createTask("P1-M1-T2", "Define frontend architecture"),
                    createTask("P1-M1-T3", "Define backend architecture"),
                    createTask("P1-M1-T4", "Define API communication patterns"),
                    createTask("P1-M1-T5", "Define cloud architecture", { classification: "PROPOSED" }),
                    createTask("P1-M1-T6", "Define file storage architecture", { classification: "PROPOSED" }),
                    createTask("P1-M1-T7", "Define external integration requirements", { classification: "TBD" })
                ]},
                { id: "P1-M2", name: "B. Database Design", tasks: [
                    createTask("P1-M2-T1", "Identify entities and relationships"),
                    createTask("P1-M2-T2", "Create ERD"),
                    createTask("P1-M2-T3", "Create database schema"),
                    createTask("P1-M2-T4", "Create data dictionary"),
                    createTask("P1-M2-T5", "Define primary and foreign keys"),
                    createTask("P1-M2-T6", "Define unique constraints and indexes"),
                    createTask("P1-M2-T7", "Define validation constraints"),
                    createTask("P1-M2-T8", "Define data retention rules")
                ]},
                { id: "P1-M3", name: "C. Business Data Models", tasks: [
                    createTask("P1-M3-T1", "Model users and roles"),
                    createTask("P1-M3-T2", "Model properties and rooms"),
                    createTask("P1-M3-T3", "Model applicants and applications"),
                    createTask("P1-M3-T4", "Model reservations"),
                    createTask("P1-M3-T5", "Model tenants"),
                    createTask("P1-M3-T6", "Model leases"),
                    createTask("P1-M3-T7", "Model rent charges and utility bills"),
                    createTask("P1-M3-T8", "Model meter readings"),
                    createTask("P1-M3-T9", "Model payments, allocations, and receipts"),
                    createTask("P1-M3-T10", "Model payment proofs"),
                    createTask("P1-M3-T11", "Model expenses and financial adjustments"),
                    createTask("P1-M3-T12", "Model maintenance requests"),
                    createTask("P1-M3-T13", "Model documents, notifications, announcements"),
                    createTask("P1-M3-T14", "Model audit logs")
                ]},
                { id: "P1-M4", name: "D. Financial Architecture", tasks: [
                    createTask("P1-M4-T1", "Design payment transaction model"),
                    createTask("P1-M4-T2", "Design payment allocation model"),
                    createTask("P1-M4-T3", "Design partial and advance payment handling"),
                    createTask("P1-M4-T4", "Design reversal and adjustment handling"),
                    createTask("P1-M4-T5", "Design cash collection reporting"),
                    createTask("P1-M4-T6", "Design utility allocation calculations"),
                    createTask("P1-M4-T7", "Design financial reconciliation")
                ]},
                { id: "P1-M5", name: "E. Security Architecture", tasks: [
                    createTask("P1-M5-T1", "Define authentication"),
                    createTask("P1-M5-T2", "Define authorization and RBAC"),
                    createTask("P1-M5-T3", "Define password security"),
                    createTask("P1-M5-T4", "Define session management"),
                    createTask("P1-M5-T5", "Define file access permissions"),
                    createTask("P1-M5-T6", "Define audit logging"),
                    createTask("P1-M5-T7", "Conduct threat and risk assessment")
                ]},
                { id: "P1-M6", name: "F. API Design", tasks: [
                    createTask("P1-M6-T1", "Create endpoint inventory"),
                    createTask("P1-M6-T2", "Define request and response structures"),
                    createTask("P1-M6-T3", "Define validation rules"),
                    createTask("P1-M6-T4", "Define error handling"),
                    createTask("P1-M6-T5", "Define API versioning strategy"),
                    createTask("P1-M6-T6", "Define authorization requirements")
                ]}
            ]
        },
        {
            id: "P2",
            name: "Development Environment & Engineering Foundation",
            exitCondition: "The development environment is reproducible, version-controlled, configured, and ready for feature development.",
            milestones: [
                { id: "P2-M1", name: "Repository & Project Setup", tasks: [
                    createTask("P2-M1-T1", "Repository setup"),
                    createTask("P2-M1-T2", "Git configuration and branching strategy"),
                    createTask("P2-M1-T3", "Project directory structure"),
                    createTask("P2-M1-T4", "Backend project setup (Spring Boot)"),
                    createTask("P2-M1-T5", "Frontend project setup (React + TypeScript)")
                ]},
                { id: "P2-M2", name: "Environment & Infrastructure", tasks: [
                    createTask("P2-M2-T1", "PostgreSQL configuration"),
                    createTask("P2-M2-T2", "Development environment setup"),
                    createTask("P2-M2-T3", "Staging environment setup"),
                    createTask("P2-M2-T4", "Production environment planning"),
                    createTask("P2-M2-T5", "Environment variable management"),
                    createTask("P2-M2-T6", "Secrets management"),
                    createTask("P2-M2-T7", "Database migration tooling")
                ]},
                { id: "P2-M3", name: "Engineering Standards", tasks: [
                    createTask("P2-M3-T1", "Logging foundation"),
                    createTask("P2-M3-T2", "Error handling foundation"),
                    createTask("P2-M3-T3", "Code quality standards"),
                    createTask("P2-M3-T4", "CI/CD foundation"),
                    createTask("P2-M3-T5", "Developer documentation")
                ]}
            ]
        },
        {
            id: "P3",
            name: "Core Platform, Authentication & Interface Foundation",
            exitCondition: "All account types can securely authenticate and access only their authorized resources. Shared frontend and backend foundations are operational.",
            milestones: [
                { id: "P3-M1", name: "A. Backend Foundation", tasks: [
                    createTask("P3-M1-T1", "REST API foundation"),
                    createTask("P3-M1-T2", "Database connection"),
                    createTask("P3-M1-T3", "API validation"),
                    createTask("P3-M1-T4", "Global exception handling"),
                    createTask("P3-M1-T5", "Security configuration"),
                    createTask("P3-M1-T6", "Audit logging")
                ]},
                { id: "P3-M2", name: "B. Authentication", tasks: [
                    createTask("P3-M2-T1", "Owner login"),
                    createTask("P3-M2-T2", "Applicant registration"),
                    createTask("P3-M2-T3", "Tenant account activation"),
                    createTask("P3-M2-T4", "Login and logout"),
                    createTask("P3-M2-T5", "Password hashing"),
                    createTask("P3-M2-T6", "Password recovery"),
                    createTask("P3-M2-T7", "Account verification"),
                    createTask("P3-M2-T8", "Session management")
                ]},
                { id: "P3-M3", name: "C. Authorization", tasks: [
                    createTask("P3-M3-T1", "Role-based access control"),
                    createTask("P3-M3-T2", "Owner permissions"),
                    createTask("P3-M3-T3", "Applicant permissions"),
                    createTask("P3-M3-T4", "Tenant permissions"),
                    createTask("P3-M3-T5", "Protected API endpoints"),
                    createTask("P3-M3-T6", "Protected documents and resources")
                ]},
                { id: "P3-M4", name: "D. Frontend Foundation", tasks: [
                    createTask("P3-M4-T1", "Shared design system"),
                    createTask("P3-M4-T2", "Typography and spacing"),
                    createTask("P3-M4-T3", "Colors and reusable components"),
                    createTask("P3-M4-T4", "Responsive layouts"),
                    createTask("P3-M4-T5", "Navigation systems"),
                    createTask("P3-M4-T6", "Form components"),
                    createTask("P3-M4-T7", "Table components"),
                    createTask("P3-M4-T8", "Notifications"),
                    createTask("P3-M4-T9", "Loading and error states"),
                    createTask("P3-M4-T10", "API integration layer")
                ]}
            ]
        },
        {
            id: "P4",
            name: "Property, Applicant, Reservation & Lease Operations",
            exitCondition: "The complete applicant-to-tenant lifecycle works and room availability remains consistent with reservations and active leases.",
            milestones: [
                { id: "P4-M1", name: "Property & Room Management", tasks: [
                    createTask("P4-M1-T1", "Property management"),
                    createTask("P4-M1-T2", "Room management"),
                    createTask("P4-M1-T3", "Room photos and amenities"),
                    createTask("P4-M1-T4", "Room availability logic"),
                    createTask("P4-M1-T5", "Public listings")
                ]},
                { id: "P4-M2", name: "Applicant & Application Management", tasks: [
                    createTask("P4-M2-T1", "Applicant profiles"),
                    createTask("P4-M2-T2", "Rental applications"),
                    createTask("P4-M2-T3", "Application documents"),
                    createTask("P4-M2-T4", "Application review"),
                    createTask("P4-M2-T5", "Approval and rejection")
                ]},
                { id: "P4-M3", name: "Reservation & Lease Management", tasks: [
                    createTask("P4-M3-T1", "Reservation requests"),
                    createTask("P4-M3-T2", "Reservation expiration"),
                    createTask("P4-M3-T3", "Reservation confirmation"),
                    createTask("P4-M3-T4", "Tenant account activation"),
                    createTask("P4-M3-T5", "Room assignment"),
                    createTask("P4-M3-T6", "Contract generation"),
                    createTask("P4-M3-T7", "Contract storage"),
                    createTask("P4-M3-T8", "Lease commencement"),
                    createTask("P4-M3-T9", "Lease renewal"),
                    createTask("P4-M3-T10", "Lease termination"),
                    createTask("P4-M3-T11", "Tenant history"),
                    createTask("P4-M3-T12", "Room vacancy and turnover")
                ]}
            ]
        },
        {
            id: "P5",
            name: "Billing, Payments & Financial Management",
            exitCondition: "All financial workflows produce accurate, traceable, auditable records and pass financial validation tests.",
            milestones: [
                { id: "P5-M1", name: "A. Rent Billing", tasks: [
                    createTask("P5-M1-T1", "Rent charge generation"),
                    createTask("P5-M1-T2", "Billing periods"),
                    createTask("P5-M1-T3", "Outstanding balances"),
                    createTask("P5-M1-T4", "Due dates"),
                    createTask("P5-M1-T5", "Late payment rules (if approved)", { classification: "TBD" }),
                    createTask("P5-M1-T6", "Partial payments"),
                    createTask("P5-M1-T7", "Advance payments")
                ]},
                { id: "P5-M2", name: "B. Electronic Payments", tasks: [
                    createTask("P5-M2-T1", "Payment submission"),
                    createTask("P5-M2-T2", "Proof upload"),
                    createTask("P5-M2-T3", "Reference number recording"),
                    createTask("P5-M2-T4", "Owner verification"),
                    createTask("P5-M2-T5", "Approval and rejection"),
                    createTask("P5-M2-T6", "Duplicate payment prevention")
                ]},
                { id: "P5-M3", name: "C. Cash Payments", tasks: [
                    createTask("P5-M3-T1", "Owner records cash received"),
                    createTask("P5-M3-T2", "Record tenant and amount"),
                    createTask("P5-M3-T3", "Record date and receiver"),
                    createTask("P5-M3-T4", "Generate unique receipt"),
                    createTask("P5-M3-T5", "Update tenant ledger"),
                    createTask("P5-M3-T6", "Include in cash collection register"),
                    createTask("P5-M3-T7", "Support reconciliation")
                ]},
                { id: "P5-M4", name: "D. Payment Accounting", tasks: [
                    createTask("P5-M4-T1", "Payment allocations"),
                    createTask("P5-M4-T2", "Multiple charge settlement"),
                    createTask("P5-M4-T3", "Unallocated balances"),
                    createTask("P5-M4-T4", "Reversals"),
                    createTask("P5-M4-T5", "Adjustments"),
                    createTask("P5-M4-T6", "Transaction audit history")
                ]},
                { id: "P5-M5", name: "E. Receipts", tasks: [
                    createTask("P5-M5-T1", "PDF receipt generation"),
                    createTask("P5-M5-T2", "Receipt numbering"),
                    createTask("P5-M5-T3", "Receipt history"),
                    createTask("P5-M5-T4", "Tenant receipt access")
                ]},
                { id: "P5-M6", name: "F. Utility Billing", tasks: [
                    createTask("P5-M6-T1", "Water meter readings"),
                    createTask("P5-M6-T2", "Electricity meter readings"),
                    createTask("P5-M6-T3", "Consumption calculations"),
                    createTask("P5-M6-T4", "Equal allocation"),
                    createTask("P5-M6-T5", "Individual allocation"),
                    createTask("P5-M6-T6", "Custom allocation"),
                    createTask("P5-M6-T7", "Owner review"),
                    createTask("P5-M6-T8", "Bill generation"),
                    createTask("P5-M6-T9", "Tenant notifications")
                ]},
                { id: "P5-M7", name: "G. Expenses and Reports", tasks: [
                    createTask("P5-M7-T1", "Expense recording"),
                    createTask("P5-M7-T2", "Expense categories"),
                    createTask("P5-M7-T3", "Income reporting"),
                    createTask("P5-M7-T4", "Utility collection reporting"),
                    createTask("P5-M7-T5", "Expense reporting"),
                    createTask("P5-M7-T6", "Cash collection reports"),
                    createTask("P5-M7-T7", "Outstanding balance reports"),
                    createTask("P5-M7-T8", "Occupancy reports"),
                    createTask("P5-M7-T9", "Financial reconciliation"),
                    createTask("P5-M7-T10", "Profit and loss reporting")
                ]}
            ]
        },
        {
            id: "P6",
            name: "Tenant Services, Documents & Communication",
            exitCondition: "Tenants can access authorized information and complete their supported self-service workflows.",
            milestones: [
                { id: "P6-M1", name: "Tenant Dashboard & Account", tasks: [
                    createTask("P6-M1-T1", "Tenant dashboard"),
                    createTask("P6-M1-T2", "Tenant account details"),
                    createTask("P6-M1-T3", "Bill viewing"),
                    createTask("P6-M1-T4", "Payment history"),
                    createTask("P6-M1-T5", "Receipt downloads"),
                    createTask("P6-M1-T6", "Contract access"),
                    createTask("P6-M1-T7", "Tenant profile management")
                ]},
                { id: "P6-M2", name: "Maintenance & Communication", tasks: [
                    createTask("P6-M2-T1", "Maintenance submission"),
                    createTask("P6-M2-T2", "Maintenance status tracking"),
                    createTask("P6-M2-T3", "Maintenance assignment"),
                    createTask("P6-M2-T4", "Maintenance resolution"),
                    createTask("P6-M2-T5", "Announcements"),
                    createTask("P6-M2-T6", "Notifications"),
                    createTask("P6-M2-T7", "Tenant-specific communication")
                ]},
                { id: "P6-M3", name: "Document Management", tasks: [
                    createTask("P6-M3-T1", "Document upload"),
                    createTask("P6-M3-T2", "Document review"),
                    createTask("P6-M3-T3", "Document access control")
                ]}
            ]
        },
        {
            id: "P7",
            name: "System Integration & Quality Assurance",
            exitCondition: "All critical workflows pass their acceptance tests, major defects are resolved, and release approval is granted.",
            milestones: [
                { id: "P7-M1", name: "A. Integration", tasks: [
                    createTask("P7-M1-T1", "Public Portal and Owner Dashboard integration"),
                    createTask("P7-M1-T2", "Tenant Portal and Owner Dashboard integration"),
                    createTask("P7-M1-T3", "Shared authentication"),
                    createTask("P7-M1-T4", "Shared room data"),
                    createTask("P7-M1-T5", "Shared tenant data"),
                    createTask("P7-M1-T6", "Shared billing data"),
                    createTask("P7-M1-T7", "Shared payment data"),
                    createTask("P7-M1-T8", "Shared document data"),
                    createTask("P7-M1-T9", "Shared notification data")
                ]},
                { id: "P7-M2", name: "B. Testing", tasks: [
                    createTask("P7-M2-T1", "Unit testing"),
                    createTask("P7-M2-T2", "API testing"),
                    createTask("P7-M2-T3", "Integration testing"),
                    createTask("P7-M2-T4", "Database testing"),
                    createTask("P7-M2-T5", "Authentication testing"),
                    createTask("P7-M2-T6", "Authorization testing"),
                    createTask("P7-M2-T7", "Application lifecycle testing"),
                    createTask("P7-M2-T8", "Reservation testing"),
                    createTask("P7-M2-T9", "Lease testing"),
                    createTask("P7-M2-T10", "Payment verification testing"),
                    createTask("P7-M2-T11", "Cash reconciliation testing"),
                    createTask("P7-M2-T12", "Partial and advance payment testing"),
                    createTask("P7-M2-T13", "Utility calculation testing"),
                    createTask("P7-M2-T14", "Financial report accuracy testing"),
                    createTask("P7-M2-T15", "Document access testing"),
                    createTask("P7-M2-T16", "Maintenance workflow testing"),
                    createTask("P7-M2-T17", "Notification testing"),
                    createTask("P7-M2-T18", "End-to-end testing")
                ]},
                { id: "P7-M3", name: "C. Quality and Security", tasks: [
                    createTask("P7-M3-T1", "Input validation"),
                    createTask("P7-M3-T2", "Access control review"),
                    createTask("P7-M3-T3", "Vulnerability review"),
                    createTask("P7-M3-T4", "Performance testing"),
                    createTask("P7-M3-T5", "Load testing"),
                    createTask("P7-M3-T6", "Browser compatibility"),
                    createTask("P7-M3-T7", "Mobile responsiveness"),
                    createTask("P7-M3-T8", "Error handling"),
                    createTask("P7-M3-T9", "Backup restoration testing"),
                    createTask("P7-M3-T10", "Regression testing"),
                    createTask("P7-M3-T11", "User acceptance testing")
                ]}
            ]
        },
        {
            id: "P8",
            name: "Production Deployment & Launch",
            exitCondition: "The production application is accessible, secure, operational, backed up, and accepted by the owner.",
            milestones: [
                { id: "P8-M1", name: "Infrastructure & Configuration", tasks: [
                    createTask("P8-M1-T1", "Cloud provider selection", { classification: "TBD" }),
                    createTask("P8-M1-T2", "Hosting configuration"),
                    createTask("P8-M1-T3", "Domain registration and DNS"),
                    createTask("P8-M1-T4", "HTTPS configuration"),
                    createTask("P8-M1-T5", "Production database setup"),
                    createTask("P8-M1-T6", "Production file storage"),
                    createTask("P8-M1-T7", "Environment secrets"),
                    createTask("P8-M1-T8", "Production configuration"),
                    createTask("P8-M1-T9", "Automated deployment"),
                    createTask("P8-M1-T10", "Database backup configuration"),
                    createTask("P8-M1-T11", "Recovery procedure")
                ]},
                { id: "P8-M2", name: "Launch & Onboarding", tasks: [
                    createTask("P8-M2-T1", "Monitoring"),
                    createTask("P8-M2-T2", "Logging"),
                    createTask("P8-M2-T3", "Alerting"),
                    createTask("P8-M2-T4", "Production smoke testing"),
                    createTask("P8-M2-T5", "Owner onboarding"),
                    createTask("P8-M2-T6", "User acceptance in production"),
                    createTask("P8-M2-T7", "Launch approval", { priority: "High" }),
                    createTask("P8-M2-T8", "Production release")
                ]}
            ]
        },
        {
            id: "P9",
            name: "Operations, Maintenance & Future Development",
            exitCondition: "The system has an established maintenance and operational process. This phase is ongoing.",
            milestones: [
                { id: "P9-M1", name: "Monitoring & Maintenance", tasks: [
                    createTask("P9-M1-T1", "Application monitoring"),
                    createTask("P9-M1-T2", "Database monitoring"),
                    createTask("P9-M1-T3", "Backup monitoring"),
                    createTask("P9-M1-T4", "Security patching"),
                    createTask("P9-M1-T5", "Dependency updates"),
                    createTask("P9-M1-T6", "Bug fixing"),
                    createTask("P9-M1-T7", "Incident management")
                ]},
                { id: "P9-M2", name: "Optimization & Evolution", tasks: [
                    createTask("P9-M2-T1", "Performance optimization"),
                    createTask("P9-M2-T2", "User support"),
                    createTask("P9-M2-T3", "Data integrity reviews"),
                    createTask("P9-M2-T4", "Recovery drills"),
                    createTask("P9-M2-T5", "Change requests"),
                    createTask("P9-M2-T6", "Feature enhancements"),
                    createTask("P9-M2-T7", "Version management"),
                    createTask("P9-M2-T8", "Technical documentation updates")
                ]}
            ]
        }
    ],

    workflows: [
        { id: "WF01", name: "Visitor → Applicant → Tenant Lifecycle",
          diagram: `flowchart TD
    A[Visitor views listing] --> B{Logged in?}
    B -- No --> C[Register as Applicant]
    B -- Yes --> D[Submit rental application]
    C --> D
    D --> E{Owner reviews}
    E -- Rejected --> F[Notify applicant]
    E -- Request info --> G[Applicant updates docs] --> E
    E -- Approved --> H[Create reservation]
    H --> I{Signed before expiry?}
    I -- No --> J[Reservation expires] --> K[Release room] --> F
    I -- Yes --> L[Tenant signs lease]
    L --> M[Activate tenant account]
    M --> N[Active tenant]` },
        { id: "WF02", name: "Rental Application Review",
          diagram: `flowchart TD
    A[Applicant submits] --> B[Owner notified]
    B --> C[Owner reviews details and docs]
    C --> D{Decision}
    D -- Reject --> E[Send rejection notice]
    D -- Request info --> F[Applicant updates] --> C
    D -- Approve --> G[Generate reservation request]` },
        { id: "WF03", name: "Reservation & Expiration",
          diagram: `flowchart TD
    A[Approved application] --> B[Create reservation]
    B --> C[Set expiration]
    C --> D{Signed before expiry?}
    D -- Yes --> E[Convert to active lease]
    D -- No --> F[Mark expired]
    F --> G[Release room availability]
    G --> H[Notify applicant]` },
        { id: "WF04", name: "Room Availability & Occupancy",
          diagram: `flowchart TD
    A[Room created] --> B{Status}
    B -- Available --> C[Shown in public listing]
    C --> D[Reservation made]
    D --> E[Status: Reserved]
    E --> F[Lease signed]
    F --> G[Status: Occupied]
    G --> H[Lease terminated]
    H --> I[Status: Vacant / Turnover]
    I --> B` },
        { id: "WF05", name: "Contract & Lease Lifecycle",
          diagram: `flowchart TD
    A[Reservation confirmed] --> B[Generate contract PDF]
    B --> C[Tenant and owner sign]
    C --> D[Store in cloud]
    D --> E[Lease commences]
    E --> F{Lease end approaching}
    F -- Renew --> G[Generate renewal contract] --> E
    F -- Terminate --> H[Process move-out]
    H --> I[Lease terminated]` },
        { id: "WF06", name: "Rent Billing & Payment",
          diagram: `flowchart TD
    A[Billing cycle trigger] --> B[Generate rent charges]
    B --> C[Tenant views bill]
    C --> D{Payment method}
    D -- E-payment --> E[Upload proof]
    E --> F[Owner verifies]
    F -- Approved --> H[Generate receipt]
    F -- Rejected --> I[Notify tenant]
    D -- Cash --> G[Owner records cash]
    G --> H
    H --> J[Allocate to charges]
    J --> K[Update ledger]` },
        { id: "WF07", name: "QR / Bank Transfer Verification",
          diagram: `flowchart TD
    A[Tenant uploads proof] --> B[Status: Pending verification]
    B --> C[Owner checks bank / QR]
    C --> D{Funds received?}
    D -- Yes --> E[Approve payment]
    E --> F[Generate receipt]
    D -- No / Invalid --> G[Reject payment]
    G --> H[Notify tenant to resubmit]` },
        { id: "WF08", name: "Cash Payment Recording",
          diagram: `flowchart TD
    A[Tenant pays cash] --> B[Owner receives cash]
    B --> C[Owner logs into dashboard]
    C --> D[Select tenant and enter amount]
    D --> E[Generate unique receipt]
    E --> F[Update tenant ledger]
    F --> G[Add to cash collection register]` },
        { id: "WF09", name: "Partial & Advance Payment Allocation",
          diagram: `flowchart TD
    A[Payment received] --> B{Amount vs outstanding}
    B -- Partial --> C[Allocate to oldest due charge]
    C --> D[Remainder unallocated or next charge]
    B -- Advance --> E[Allocate to current charge]
    E --> F[Remainder marked as advance / credit]
    D --> G[Update ledger]
    F --> G` },
        { id: "WF10", name: "Payment Reversal & Adjustment",
          diagram: `flowchart TD
    A[Error or bounced payment] --> B[Owner initiates reversal]
    B --> C[System creates reversal transaction]
    C --> D[Original payment marked reversed]
    D --> E[Restore outstanding balance]
    E --> F[Audit log updated]
    F --> G[Historical records preserved]` },
        { id: "WF11", name: "Cash Collection Reconciliation",
          diagram: `flowchart TD
    A[End of period] --> B[Owner reviews cash register]
    B --> C[Compare physical cash vs system]
    C --> D{Matches?}
    D -- Yes --> E[Mark reconciled]
    D -- No --> F[Investigate discrepancy]
    F --> G[Create adjustment entry]
    G --> E` },
        { id: "WF12", name: "Water & Electricity Billing",
          diagram: `flowchart TD
    A[Owner reads meters] --> B[Enter readings]
    B --> C[System calculates consumption]
    C --> D{Allocation method}
    D -- Individual --> E[Assign to specific tenant]
    D -- Equal / Custom --> F[Distribute among tenants]
    E --> G[Generate utility bills]
    F --> G
    G --> H[Notify tenants]` },
        { id: "WF13", name: "Maintenance Request Lifecycle",
          diagram: `flowchart TD
    A[Tenant submits request] --> B[Status: Open]
    B --> C[Owner reviews and assigns]
    C --> D[Status: In progress]
    D --> E[Work completed]
    E --> F[Tenant confirms resolution]
    F --> G[Status: Closed]` },
        { id: "WF14", name: "Document Management & Authorization",
          diagram: `flowchart TD
    A[User uploads document] --> B[Store in cloud object storage]
    B --> C[Save metadata in DB]
    C --> D{Access request}
    D -- Owner --> E[Full access]
    D -- Tenant --> F{Authorized?}
    F -- Yes --> G[Allow view / download]
    F -- No --> H[Deny access]` },
        { id: "WF15", name: "Financial Reporting",
          diagram: `flowchart TD
    A[User selects report type] --> B[System queries ledger]
    B --> C{Report type}
    C -- Income --> D[Sum approved payments]
    C -- Expenses --> E[Sum expense records]
    C -- Cash collection --> F[Sum cash transactions]
    D --> G[Generate financial report]
    E --> G
    F --> G` }
    ],

    features: [
        { id: "F01", module: "Owner Dashboard", name: "Property & Room Management", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F02", module: "Owner Dashboard", name: "Applicant & Application Management", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F03", module: "Owner Dashboard", name: "Reservation & Lease Management", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F04", module: "Owner Dashboard", name: "Rent Billing & Payment Verification", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F05", module: "Owner Dashboard", name: "Cash Collection Recording", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F06", module: "Owner Dashboard", name: "Utility Billing", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F07", module: "Owner Dashboard", name: "Expense & Financial Reporting", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F08", module: "Owner Dashboard", name: "Maintenance Management", priority: "Medium", classification: "CONFIRMED", status: "Not Started" },
        { id: "F09", module: "Owner Dashboard", name: "Document Management", priority: "Medium", classification: "CONFIRMED", status: "Not Started" },
        { id: "F10", module: "Owner Dashboard", name: "Announcements & Notifications", priority: "Medium", classification: "CONFIRMED", status: "Not Started" },
        { id: "F11", module: "Public Portal", name: "Landing Page & Room Listings", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F12", module: "Public Portal", name: "Applicant Registration & Login", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F13", module: "Public Portal", name: "Rental Application Submission", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F14", module: "Public Portal", name: "Application & Reservation Tracking", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F15", module: "Tenant Portal", name: "Tenant Dashboard", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F16", module: "Tenant Portal", name: "Bill Viewing & Payment Submission", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F17", module: "Tenant Portal", name: "Receipt & Contract Access", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F18", module: "Tenant Portal", name: "Maintenance Requests", priority: "Medium", classification: "CONFIRMED", status: "Not Started" },
        { id: "F19", module: "Tenant Portal", name: "Announcements & Notifications", priority: "Medium", classification: "CONFIRMED", status: "Not Started" },
        { id: "F20", module: "Tenant Portal", name: "Account Settings", priority: "Low", classification: "CONFIRMED", status: "Not Started" },
        { id: "F21", module: "Backend", name: "Authentication & Authorization", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F22", module: "Backend", name: "Audit Logging", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F23", module: "Backend", name: "PDF Generation (Receipts & Contracts)", priority: "High", classification: "CONFIRMED", status: "Not Started" },
        { id: "F24", module: "Infrastructure", name: "Cloud Object Storage", priority: "High", classification: "PROPOSED", status: "Not Started" },
        { id: "F25", module: "Infrastructure", name: "Automated Database Backups", priority: "High", classification: "PROPOSED", status: "Not Started" },
        { id: "F26", module: "Infrastructure", name: "Transactional Email Service", priority: "Medium", classification: "TBD", status: "Not Started" }
    ],

    architecture: {
        overview: `flowchart TD
    subgraph Clients
        A[Owner Dashboard]
        B[Public Portal]
        C[Tenant Portal]
    end
    subgraph Backend
        D[Spring Boot REST API]
        E[Spring Security]
    end
    subgraph Data
        F[(PostgreSQL)]
        G[Cloud Object Storage]
    end
    A & B & C -- HTTPS / JSON --> D
    D -- Auth --> E
    D --> F
    D --> G`,
        security: `flowchart TD
    A[Client request] --> B[Spring Security filter]
    B --> C{Valid session / token?}
    C -- No --> D[401 Unauthorized]
    C -- Yes --> E[Check RBAC permissions]
    E -- Denied --> F[403 Forbidden]
    E -- Allowed --> G[Controller execution]
    G --> H[Audit log entry]`
    },

    decisions: [
        { id: "D01", title: "Cloud provider selection", description: "Select a cloud provider for hosting and object storage.", alternatives: "AWS, Google Cloud, DigitalOcean, Azure", status: "TBD", reasoning: "Pending cost analysis and owner preference.", date: "2026-11-30", modules: "Infrastructure, File Storage" },
        { id: "D02", title: "Transactional email service", description: "Select a transactional email service for notifications.", alternatives: "SendGrid, AWS SES, Mailgun, Resend", status: "PROPOSED", reasoning: "SendGrid proposed for ease of integration and free tier.", date: "2026-11-30", modules: "Notifications" },
        { id: "D03", title: "Late payment rules", description: "Define whether late fees should be enforced automatically.", alternatives: "No late fees, fixed late fee, percentage-based", status: "TBD", reasoning: "Requires owner confirmation before implementation.", date: "2026-11-30", modules: "Billing" }
    ],

    risks: [
        { id: "R01", description: "Scope creep in financial reporting requirements", impact: "High", likelihood: "Medium", severity: "High", mitigation: "Strictly adhere to Phase 0 approved feature inventory. Route all changes through Change Log.", owner: "Project Manager", status: "Open" },
        { id: "R02", description: "Data loss during manual cash reconciliation", impact: "High", likelihood: "Low", severity: "High", mitigation: "Implement strict audit logging and require dual-entry verification for reversals.", owner: "Systems Engineer", status: "Open" },
        { id: "R03", description: "Third-party email service availability", impact: "Medium", likelihood: "Low", severity: "Medium", mitigation: "Implement local fallback logging for notifications until email service is confirmed.", owner: "Systems Engineer", status: "Open" }
    ],

    changes: []
};  
