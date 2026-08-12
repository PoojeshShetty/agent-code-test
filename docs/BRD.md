--- File: ABI/brd-sdlc.txt ---
# Business Requirements Document (BRD)

## Project
**Project name:** TaskFlow
**Application type:** Web-based task and project management application
**Version:** 1.0
**Date:** July 17, 2026

## 1. Purpose

TaskFlow will provide teams with a centralized web application to create, assign, track, and report on work items. It will replace fragmented task tracking through spreadsheets, email, and chat messages.

## 2. Business Objectives

- **Improve visibility:** Give team members and managers a single real-time view of project progress.
- **Increase accountability:** Clearly assign ownership and due dates for every task.
- **Reduce manual reporting:** Automatically provide dashboards and exportable progress reports.
- **Support collaboration:** Allow users to comment on tasks and receive relevant notifications.

## 3. Scope

### In Scope

- User registration, login, logout, and password reset.
- Role-based access control for administrators, project managers, and team members.
- Project, task, and subtask management.
- Task assignment, priorities, status, due dates, and labels.
- Comments and file attachments on tasks.
- Dashboard with project and task summaries.
- Email and in-app notifications.
- Search, filters, and sorting.
- CSV/PDF report export.
- Responsive user interface for desktop, tablet, and mobile browsers.

### Out of Scope

- Native mobile applications.
- Payroll, timesheet billing, or invoicing.
- Third-party calendar synchronization in the initial release.
- Advanced AI task recommendations.
- Offline usage.

## 4. Stakeholders

| Stakeholder | Role | Responsibility |
|---|---|---|
| Product Owner | Business sponsor | Defines priorities and approves requirements |
| Project Manager | Primary user | Creates projects, monitors delivery, manages work |
| Team Member | Primary user | Updates assigned tasks and collaborates |
| System Administrator | Application administrator | Manages users, roles, and configuration |
| Engineering Team | Delivery team | Designs, develops, tests, and deploys the application |

## 5. User Roles

| Role | Permissions |
|---|---|
| Administrator | Manage users, roles, application settings, and all projects |
| Project Manager | Create and manage assigned projects, tasks, members, and reports |
| Team Member | View accessible projects, update assigned tasks, add comments, and upload attachments |
| Viewer | View assigned projects and reports without editing permissions |

## 6. Functional Requirements

### FR-01: User Authentication

- Users must be able to sign up using name, email address, and password.
- Users must be able to sign in and sign out securely.
- Users must be able to reset forgotten passwords through email verification.
- The system must prevent unauthorized access to protected application pages.

### FR-02: User Management

- Administrators must be able to create, edit, deactivate, and reactivate user accounts.
- Administrators must be able to assign a role to each user.
- Deactivated users must not be able to access the application.

### FR-03: Project Management

- Project Managers must be able to create projects with:
  - Project name
  - Description
  - Start date
  - End date
  - Project status
  - Team members
- Project Managers must be able to edit, archive, and restore projects.
- Users must only access projects for which they have permission.

### FR-04: Task Management

- Authorized users must be able to create tasks within a project.
- Each task must support:
  - Title
  - Description
  - Assignee
  - Priority
  - Status
  - Due date
  - Labels
  - Attachments
  - Subtasks
- Users must be able to update task status as `To Do`, `In Progress`, `Blocked`, or `Completed`.
- The system must retain a history of significant task changes.

### FR-05: Collaboration

- Users must be able to add comments to tasks.
- Users must be able to mention other users in comments.
- Mentioned users must receive a notification.
- Users must be able to upload and download permitted task attachments.

### FR-06: Dashboard and Reporting

- The dashboard must show:
  - Open tasks assigned to the logged-in user
  - Overdue tasks
  - Tasks grouped by status
  - Project progress summary
- Project Managers must be able to export project task data in CSV and PDF formats.
- Reports must support filtering by project, assignee, status, priority, and date range.

### FR-07: Notifications

- The system must notify users when:
  - A task is assigned to them
  - A task’s status changes
  - A task is approaching or past its due date
  - They are mentioned in a comment
- Users must be able to configure email and in-app notification preferences.

### FR-08: Search and Filters

- Users must be able to search projects and tasks by keyword.
- Users must be able to filter tasks by assignee, status, priority, due date, and labels.
- Users must be able to sort task lists by due date, priority, creation date, and last update date.

## 7. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-01 | The application must support the latest two versions of Chrome, Edge, Firefox, and Safari. |
| NFR-02 | Standard pages should load within 3 seconds under normal operating conditions. |
| NFR-03 | Passwords must be stored using industry-standard salted hashing. |
| NFR-04 | All client-server communication must use HTTPS. |
| NFR-05 | The application must enforce role-based authorization for all protected actions. |
| NFR-06 | The application must provide responsive layouts for screen widths from 320px upward. |
| NFR-07 | The application must maintain an audit log for user, project, and task changes. |
| NFR-08 | The system must perform daily automated backups of application data. |
| NFR-09 | The target production availability is 99.5% monthly uptime. |
| NFR-10 | The interface should meet WCAG 2.1 AA accessibility guidelines where practical. |

## 8. Key Business Rules

- A task must belong to exactly one project.
- A task must have one assigned owner, although it may have multiple watchers.
- Only Project Managers and Administrators may create or archive projects.
- A task cannot be marked `Completed` until all mandatory subtasks are complete.
- Due dates cannot be earlier than the project start date.
- Archived projects are read-only.
- Users may only view files attached to projects they are authorized to access.

## 9. Assumptions

- Users have an active corporate email address.
- Email infrastructure is available for account verification and notifications.
- Initial deployment will support one organization/tenant.
- The organization will provide branding assets and user-role definitions.
- Users will have reliable internet access through supported browsers.

## 10. Success Metrics

- At least 80% of active projects are tracked in TaskFlow within three months of launch.
- Manual weekly status-report preparation time is reduced by 50%.
- At least 90% of tasks have an assigned owner and due date.
- User satisfaction score reaches 4 out of 5 or higher after the first quarter.
- Fewer than 2% of task updates result in support requests.

## 11. Acceptance Criteria

- Users can authenticate and access only authorized data.
- Project Managers can create projects and assign users.
- Team members can create, update, comment on, and complete permitted tasks.
- Dashboard counts and project-progress indicators reflect current task data.
- Notifications are generated for task assignments, mentions, and due-date events.
- Reports can be filtered and exported successfully.
- The application operates correctly on supported desktop and mobile browsers.

## 12. Approval

| Name | Role | Approval | Date |
|---|---|---|---|
|  | Product Owner |  |  |
|  | Project Manager |  |  |
|  | Technical Lead |  |  |
|  | Business Sponsor |  |  |

**Status:** Sample BRD completed.