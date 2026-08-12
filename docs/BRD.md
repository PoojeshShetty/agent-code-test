# Business Requirements Document (BRD)

## TaskFlow — Web-Based Task and Project Management Application

| Field | Details |
|---|---|
| **Project Name** | TaskFlow |
| **Application Type** | Web-based Task and Project Management Application |
| **Document Version** | 1.0 |
| **Date** | July 17, 2026 |
| **Status** | Approved for Engineering |
| **Prepared By** | Senior Software Architect / Project Planner |

---

## Table of Contents

1. [Executive Summary and Project Overview](#1-executive-summary-and-project-overview)
2. [Business Objectives and Goals](#2-business-objectives-and-goals)
3. [Project Scope](#3-project-scope)
4. [Stakeholders and User Roles](#4-stakeholders-and-user-roles)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Business Rules and Constraints](#7-business-rules-and-constraints)
8. [Data Requirements and Key Entities](#8-data-requirements-and-key-entities)

---

## 1. Executive Summary and Project Overview

### 1.1 Background

Organisations today rely on a fragmented mix of spreadsheets, email threads, and chat messages to coordinate work. This approach creates information silos, makes it difficult to track progress in real time, and forces managers to spend significant time compiling manual status reports.

### 1.2 Project Purpose

TaskFlow is a centralised, web-based task and project management application designed to give teams a single source of truth for all work items.

### 1.3 Solution Overview

TaskFlow will deliver the following core capabilities at version 1.0 launch:

- **Secure user authentication** with role-based access control across four distinct roles: Administrator, Project Manager, Team Member, and Viewer.
- **Project and task management** supporting full lifecycle tracking from creation through completion.
- **Collaboration tools** including threaded comments, @mention notifications, and file sharing.
- **Dashboard and reporting** providing real-time summaries of task status and project progress.
- **Notification engine** delivering both email and in-app alerts.
- **Search, filter, and sort** capabilities.
- **Responsive interface** supporting desktop, tablet, and mobile browsers.

### 1.4 Strategic Fit

TaskFlow directly supports the organisation's goal of improving operational efficiency.

### 1.5 Success Metrics

| Metric | Target | Timeframe |
|---|---|---|
| Active projects tracked in TaskFlow | >= 80% of all active projects | 3 months post-launch |
| Reduction in manual status-report preparation time | >= 50% reduction | 3 months post-launch |
| Tasks with an assigned owner and due date | >= 90% of all tasks | Ongoing |
| User satisfaction score | >= 4.0 out of 5.0 | End of first quarter |
| Task updates resulting in support requests | < 2% | Ongoing |

---

## 2. Business Objectives and Goals

| ID | Objective | Description |
|---|---|---|
| BO-001 | Improve Visibility | Provide team members and managers with a single, real-time view of project and task progress. |
| BO-002 | Increase Accountability | Ensure every task has a clearly identified owner and a defined due date. |
| BO-003 | Reduce Manual Reporting | Automatically generate dashboards and exportable progress reports. |
| BO-004 | Support Collaboration | Enable users to communicate directly within the context of tasks. |

---

## 3. Project Scope

### 3.1 In-Scope Items

| # | In-Scope Item | Related Objective |
|---|---|---|
| IS-001 | User registration, login, logout, and password reset | BO-001, BO-002 |
| IS-002 | Role-based access control | BO-001, BO-002 |
| IS-003 | Project creation, editing, archiving, and restoration | BO-001, BO-002 |
| IS-004 | Task and subtask creation, editing, assignment, and deletion | BO-001, BO-002 |
| IS-005 | Task attributes: title, description, assignee, priority, status, due date, labels, attachments, subtasks | BO-001, BO-002 |
| IS-006 | Task status workflow: To Do, In Progress, Blocked, Completed | BO-001, BO-002 |
| IS-007 | Task change history and audit log | BO-002, BO-003 |
| IS-008 | Comments and @mention functionality on tasks | BO-004 |
| IS-009 | File attachment upload and download on tasks | BO-004 |
| IS-010 | Dashboard showing open tasks, overdue tasks, tasks by status, and project progress | BO-001, BO-003 |
| IS-011 | CSV and PDF report export | BO-003 |
| IS-012 | Email and in-app notifications | BO-004 |
| IS-013 | User-configurable notification preferences | BO-004 |
| IS-014 | Keyword search across projects and tasks | BO-001 |
| IS-015 | Task filtering by assignee, status, priority, due date, and labels | BO-001 |
| IS-016 | Task list sorting | BO-001 |
| IS-017 | Responsive web interface | BO-001, BO-004 |

### 3.2 Out-of-Scope Items

| # | Out-of-Scope Item | Rationale |
|---|---|---|
| OS-001 | Native mobile applications (iOS / Android) | Web-responsive interface satisfies mobile access requirements for v1.0 |
| OS-002 | Payroll, timesheet billing, or invoicing | Outside the core task management domain |
| OS-003 | Third-party calendar synchronisation | Deferred to a future release |
| OS-004 | Advanced AI-driven task recommendations | Deferred to a future release |
| OS-005 | Offline usage / progressive web app offline mode | Deferred to a future release |
| OS-006 | Multi-tenant / multi-organisation support | Initial deployment is single-tenant |

---

## 4. Stakeholders and User Roles

### 4.1 Stakeholders

| Stakeholder | Role | Responsibilities |
|---|---|---|
| Product Owner | Business Sponsor | Defines feature priorities, approves requirements, and signs off on deliverables. |
| Project Manager | Primary User | Creates and manages projects, monitors delivery progress, assigns tasks, and generates reports. |
| Team Member | Primary User | Updates assigned tasks, adds comments, uploads attachments, and collaborates with peers. |
| System Administrator | Application Administrator | Manages user accounts, assigns roles, configures application settings. |
| Engineering Team | Delivery Team | Designs, develops, tests, and deploys the application. |

### 4.2 User Roles and Permissions

| Role | Description | Key Permissions |
|---|---|---|
| Administrator | Full system access. Responsible for platform governance. | Manage all user accounts and roles; configure application settings; access and manage all projects; view audit logs. |
| Project Manager | Manages one or more assigned projects. | Create, edit, archive, and restore projects; create and manage tasks; assign team members; generate and export reports. |
| Team Member | Participates in assigned projects by executing tasks and collaborating. | View accessible projects; create and update assigned tasks; add comments; upload and download attachments. |
| Viewer | Read-only access to assigned projects and reports. | View assigned projects, tasks, and reports; no create, edit, or delete permissions. |

---

## 5. Functional Requirements

### 5.1 User Authentication (FR-01x)

| ID | Requirement | Priority | Traces To |
|---|---|---|---|
| FR-011 | The system shall allow a new user to register an account by providing their full name, a valid corporate email address, and a password that meets the defined complexity policy. | Must Have | BO-001, BO-002 |
| FR-012 | The system shall authenticate registered users via email address and password, establishing a secure session upon successful login. | Must Have | BO-001, BO-002 |
| FR-013 | The system shall allow authenticated users to log out, immediately invalidating their active session. | Must Have | BO-002 |
| FR-014 | The system shall provide a password-reset workflow that sends a time-limited, single-use reset link to the user's registered email address. | Must Have | BO-002 |
| FR-015 | The system shall prevent unauthenticated users from accessing any protected application page or API endpoint. | Must Have | BO-002 |

### 5.2 User Management (FR-02x)

| ID | Requirement | Priority | Traces To |
|---|---|---|---|
| FR-021 | Administrators shall be able to create new user accounts by specifying the user's name, email address, and assigned role. | Must Have | BO-002 |
| FR-022 | Administrators shall be able to edit the profile information and role assignment of any existing user account. | Must Have | BO-002 |
| FR-023 | Administrators shall be able to deactivate a user account, immediately preventing that user from logging in. | Must Have | BO-002 |
| FR-024 | Administrators shall be able to reactivate a previously deactivated user account. | Must Have | BO-002 |
| FR-025 | The system shall enforce that deactivated users cannot authenticate or access any application resource. | Must Have | BO-002 |
| FR-026 | Administrators shall be able to assign exactly one role to each user account. | Must Have | BO-002 |

### 5.3 Project Management (FR-03x)

| ID | Requirement | Priority | Traces To |
|---|---|---|---|
| FR-031 | Project Managers and Administrators shall be able to create a new project. | Must Have | BO-001, BO-002 |
| FR-032 | Project Managers and Administrators shall be able to edit any attribute of a project they are authorised to manage. | Must Have | BO-001, BO-002 |
| FR-033 | Project Managers and Administrators shall be able to archive a project, rendering it read-only. | Must Have | BO-001 |
| FR-034 | Project Managers and Administrators shall be able to restore an archived project to active status. | Must Have | BO-001 |
| FR-035 | The system shall enforce that users can only view, access, or modify projects to which they have been explicitly granted access. | Must Have | BO-002 |
| FR-036 | The system shall display a project's current status at all times. | Must Have | BO-001 |

### 5.4 Task Management (FR-04x)

| ID | Requirement | Priority | Traces To |
|---|---|---|---|
| FR-041 | Authorised users shall be able to create a new task within a project they can access. | Must Have | BO-001, BO-002 |
| FR-042 | Each task shall support the following attributes: title, description, assignee, priority, status, due date, labels, file attachments, and subtasks. | Must Have | BO-001, BO-002 |
| FR-043 | Users shall be able to update the status of a task to one of: To Do, In Progress, Blocked, or Completed. | Must Have | BO-001, BO-002 |
| FR-044 | The system shall prevent a task from being marked Completed if any of its mandatory subtasks remain incomplete. | Must Have | BO-002 |
| FR-045 | The system shall automatically record a timestamped history entry whenever a significant task attribute is changed. | Must Have | BO-002, BO-003 |
| FR-046 | Users shall be able to create subtasks within a parent task. | Must Have | BO-001, BO-002 |
| FR-047 | Users shall be able to assign one or more labels to a task. | Should Have | BO-001 |
| FR-048 | Authorised users shall be able to delete a task, subject to role-based permission checks. | Must Have | BO-002 |

### 5.5 Collaboration (FR-05x)

| ID | Requirement | Priority | Traces To |
|---|---|---|---|
| FR-051 | Users with access to a task shall be able to add text comments to that task. | Must Have | BO-004 |
| FR-052 | Users shall be able to mention other application users within a comment using the @ symbol. | Must Have | BO-004 |
| FR-053 | The system shall automatically trigger a notification to any user mentioned in a comment. | Must Have | BO-004 |
| FR-054 | Users shall be able to upload file attachments to a task. | Must Have | BO-004 |
| FR-055 | Users shall be able to download file attachments from tasks belonging to projects they are authorised to access. | Must Have | BO-004 |
| FR-056 | The system shall prevent users from accessing file attachments on projects for which they do not have authorised access. | Must Have | BO-002, BO-004 |

### 5.6 Dashboard and Reporting (FR-06x)

| ID | Requirement | Priority | Traces To |
|---|---|---|---|
| FR-061 | The dashboard shall display open tasks, overdue tasks, tasks grouped by status, and a project progress summary. | Must Have | BO-001, BO-003 |
| FR-062 | The dashboard data shall reflect the current state of all tasks and projects in real time. | Must Have | BO-001, BO-003 |
| FR-063 | Project Managers and Administrators shall be able to export project task data as a CSV file. | Must Have | BO-003 |
| FR-064 | Project Managers and Administrators shall be able to export project task data as a PDF file. | Must Have | BO-003 |
| FR-065 | Report generation shall support filtering by project, assignee, task status, task priority, and date range. | Must Have | BO-003 |
| FR-066 | The dashboard shall display a visual progress indicator for each project. | Should Have | BO-001, BO-003 |

### 5.7 Notifications (FR-07x)

| ID | Requirement | Priority | Traces To |
|---|---|---|---|
| FR-071 | The system shall send a notification to a user when a task is assigned to them. | Must Have | BO-002, BO-004 |
| FR-072 | The system shall send a notification to the task assignee and any task watchers when a task's status changes. | Must Have | BO-001, BO-004 |
| FR-073 | The system shall send a notification to the task assignee when a task's due date is approaching (default 24 hours before due date). | Must Have | BO-002, BO-004 |
| FR-074 | The system shall send a notification to the task assignee when a task's due date has passed without the task being marked Completed. | Must Have | BO-002, BO-004 |
| FR-075 | The system shall send a notification to any user mentioned in a task comment. | Must Have | BO-004 |
| FR-076 | Users shall be able to configure their notification preferences independently for each notification event type. | Must Have | BO-004 |
| FR-077 | In-app notifications shall be displayed in a persistent notification centre accessible from the application header. | Should Have | BO-004 |

### 5.8 Search and Filters (FR-08x)

| ID | Requirement | Priority | Traces To |
|---|---|---|---|
| FR-081 | Users shall be able to perform a keyword search across all projects and tasks accessible to them. | Must Have | BO-001 |
| FR-082 | Users shall be able to filter the task list within a project by assignee, status, priority, due date range, and labels. | Must Have | BO-001 |
| FR-083 | Users shall be able to sort the task list by due date, priority, creation date, and last update date. | Must Have | BO-001 |
| FR-084 | Applied filters and sort orders shall persist within a user's session. | Should Have | BO-001 |

---

## 6. Non-Functional Requirements

### 6.1 Performance

| ID | Requirement | Traces To |
|---|---|---|
| NFR-001 | Standard application pages shall load and render within 3 seconds under normal operating conditions. | BO-001 |
| NFR-002 | Search queries shall return results within 2 seconds. | BO-001 |
| NFR-003 | Report generation for datasets up to 10,000 tasks shall complete within 30 seconds. | BO-003 |

### 6.2 Security

| ID | Requirement | Traces To |
|---|---|---|
| NFR-004 | All user passwords shall be stored using an industry-standard, salted hashing algorithm (e.g., bcrypt, Argon2). | BO-002 |
| NFR-005 | All client-to-server communication shall be encrypted using HTTPS (TLS 1.2 or higher). | BO-002 |
| NFR-006 | The application shall enforce role-based authorisation checks on every protected API endpoint and UI action. | BO-002 |
| NFR-007 | Password-reset tokens shall be single-use, time-limited (expiry <= 1 hour), and invalidated immediately upon use. | BO-002 |
| NFR-008 | The application shall implement protection against SQL injection, XSS, CSRF, and IDOR vulnerabilities. | BO-002 |

### 6.3 Scalability and Capacity

| ID | Requirement | Traces To |
|---|---|---|
| NFR-009 | The application architecture shall support horizontal scaling of application-tier components. | BO-001 |
| NFR-010 | The system shall support the initial single-tenant deployment with capacity to serve the full user base concurrently. | BO-001 |

### 6.4 Availability and Reliability

| ID | Requirement | Traces To |
|---|---|---|
| NFR-011 | The production environment shall target a monthly uptime of 99.5%. | BO-001 |
| NFR-012 | The system shall perform automated daily backups retained for a minimum of 30 days. | BO-001, BO-002 |
| NFR-013 | Recovery Time Objective (RTO) of no more than 4 hours and Recovery Point Objective (RPO) of no more than 24 hours. | BO-001 |

### 6.5 Compatibility and Accessibility

| ID | Requirement | Traces To |
|---|---|---|
| NFR-014 | The application shall function correctly on the latest two major versions of Chrome, Edge, Firefox, and Safari. | BO-001 |
| NFR-015 | The application shall provide a fully responsive layout usable on screen widths from 320 px upward. | BO-001, BO-004 |
| NFR-016 | The user interface shall conform to WCAG 2.1 Level AA accessibility guidelines. | BO-001, BO-004 |

### 6.6 Auditability and Compliance

| ID | Requirement | Traces To |
|---|---|---|
| NFR-017 | The system shall maintain a tamper-evident audit log recording all significant changes to user accounts, projects, and tasks. | BO-002, BO-003 |
| NFR-018 | Audit log entries shall be retained for a minimum of 12 months and shall be accessible to Administrators. | BO-002, BO-003 |

---

## 7. Business Rules and Constraints

| ID | Business Rule | Traces To |
|---|---|---|
| BR-001 | A task must belong to exactly one project and cannot be reassigned to a different project after creation without explicit administrative action. | BO-001, BO-002 |
| BR-002 | A task must have exactly one assigned owner. A task may additionally have zero or more watchers. | BO-002 |
| BR-003 | Only users with the Project Manager or Administrator role may create new projects or archive existing projects. | BO-002 |
| BR-004 | A task may not be transitioned to the Completed status while any of its mandatory subtasks remain in a non-completed state. | BO-002 |
| BR-005 | A task's due date must be equal to or later than the start date of the project to which the task belongs. | BO-002 |
| BR-006 | An archived project is read-only. No user may create, edit, or delete tasks, comments, or attachments within an archived project. | BO-001, BO-002 |
| BR-007 | Users may only view, download, or interact with file attachments that belong to tasks within projects they are authorised to access. | BO-002, BO-004 |
| BR-008 | A deactivated user account must be denied access to all application resources immediately upon deactivation. | BO-002 |
| BR-009 | Role assignment is exclusive: each user account holds exactly one role at any given time. | BO-002 |
| BR-010 | Project Managers may only manage projects to which they have been explicitly assigned. | BO-002 |

---

## 8. Data Requirements and Key Entities

### 8.1 Entity: User

| Attribute | Type | Description |
|---|---|---|
| user_id | UUID | Unique system identifier |
| full_name | String | User's full display name |
| email_address | String (unique) | Corporate email address used for login and notifications |
| password_hash | String | Salted hash of the user's password |
| role | Enum | One of: Administrator, Project Manager, Team Member, Viewer |
| status | Enum | One of: Active, Deactivated |
| notification_preferences | JSON | Per-event email and in-app notification toggle settings |
| created_at | Timestamp | Account creation date and time |
| updated_at | Timestamp | Last modification date and time |

### 8.2 Entity: Project

| Attribute | Type | Description |
|---|---|---|
| project_id | UUID | Unique system identifier |
| name | String | Human-readable project name |
| description | Text | Detailed description of the project's purpose and scope |
| start_date | Date | Official project start date |
| end_date | Date | Official project end date |
| status | Enum | One of: Planning, Active, On Hold, Completed, Archived |
| created_by | UUID (FK to User) | The user who created the project |
| created_at | Timestamp | Project creation date and time |
| updated_at | Timestamp | Last modification date and time |

### 8.3 Entity: ProjectMembership

| Attribute | Type | Description |
|---|---|---|
| membership_id | UUID | Unique system identifier |
| project_id | UUID (FK to Project) | The project |
| user_id | UUID (FK to User) | The user |
| added_at | Timestamp | Date and time the user was added to the project |

### 8.4 Entity: Task

| Attribute | Type | Description |
|---|---|---|
| task_id | UUID | Unique system identifier |
| project_id | UUID (FK to Project) | The project this task belongs to (mandatory) |
| parent_task_id | UUID (FK to Task, nullable) | If set, this task is a subtask of the referenced parent task |
| title | String | Short, descriptive task title |
| description | Text | Detailed description of the work to be done |
| assignee_id | UUID (FK to User) | The single user responsible for completing this task |
| priority | Enum | One of: Low, Medium, High, Critical |
| status | Enum | One of: To Do, In Progress, Blocked, Completed |
| due_date | Date | Date by which the task must be completed |
| labels | Array of String | Zero or more label tags for categorisation |
| created_by | UUID (FK to User) | The user who created the task |
| created_at | Timestamp | Task creation date and time |
| updated_at | Timestamp | Last modification date and time |

### 8.5 Entity: TaskWatcher

| Attribute | Type | Description |
|---|---|---|
| watcher_id | UUID | Unique system identifier |
| task_id | UUID (FK to Task) | The task being watched |
| user_id | UUID (FK to User) | The user watching the task |
| added_at | Timestamp | Date and time the user began watching the task |

### 8.6 Entity: Comment

| Attribute | Type | Description |
|---|---|---|
| comment_id | UUID | Unique system identifier |
| task_id | UUID (FK to Task) | The task this comment belongs to |
| author_id | UUID (FK to User) | The user who wrote the comment |
| body | Text | The full text content of the comment, including @mention markers |
| mentioned_user_ids | Array of UUID | List of users mentioned in this comment |
| created_at | Timestamp | Comment creation date and time |
| updated_at | Timestamp | Last edit date and time |

### 8.7 Entity: Attachment

| Attribute | Type | Description |
|---|---|---|
| attachment_id | UUID | Unique system identifier |
| task_id | UUID (FK to Task) | The task this attachment belongs to |
| uploaded_by | UUID (FK to User) | The user who uploaded the file |
| file_name | String | Original file name |
| file_size_bytes | Integer | Size of the file in bytes |
| mime_type | String | MIME type of the file |
| storage_path | String | Internal storage reference |
| uploaded_at | Timestamp | Upload date and time |

### 8.8 Entity: TaskHistoryEntry

| Attribute | Type | Description |
|---|---|---|
| history_id | UUID | Unique system identifier |
| task_id | UUID (FK to Task) | The task this history entry belongs to |
| changed_by | UUID (FK to User) | The user who made the change |
| field_name | String | The name of the attribute that was changed |
| old_value | Text | The previous value of the attribute |
| new_value | Text | The new value of the attribute |
| changed_at | Timestamp | Date and time the change was made |
