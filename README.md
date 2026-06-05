# Safiri by Citrus

Safiri by Citrus is a modern school transport management SaaS platform developed by Citrus Labs Limited to help schools, parents, drivers, and platform administrators manage student transportation with better safety, transparency, billing control, route visibility, and communication.

The platform is designed to digitize the full school transport workflow: student enrollment, route assignment, live vehicle tracking, parent notifications, pickup and drop-off verification, transport billing, school administration, driver management, and platform-owner oversight.

---

## Table of Contents

- [About the Platform](#about-the-platform)
- [Problem Statement](#problem-statement)
- [Core Objective](#core-objective)
- [Key Users](#key-users)
- [Main Features](#main-features)
- [User Modules](#user-modules)
  - [Parent / Student Account](#parent--student-account)
  - [School Account](#school-account)
  - [Driver Account](#driver-account)
  - [Citrus Labs Platform Owner Account](#citrus-labs-platform-owner-account)
- [Recommended Tech Stack](#recommended-tech-stack)
- [System Architecture Overview](#system-architecture-overview)
- [MVP Scope](#mvp-scope)
- [Security and Privacy](#security-and-privacy)
- [Payment and Billing Model](#payment-and-billing-model)
- [Notifications and Messaging](#notifications-and-messaging)
- [Ride Verification and Safety](#ride-verification-and-safety)
- [Development Principles](#development-principles)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [Recommended Folder Structure](#recommended-folder-structure)
- [GitHub Push Checklist](#github-push-checklist)
- [Roadmap](#roadmap)
- [License](#license)
- [Author](#author)

---

## About the Platform

Safiri by Citrus is built for schools that operate student transport services and need a structured way to manage:

- Students using school transport
- Parents and guardians
- Drivers
- Vehicles
- Routes
- Pickup and drop-off points
- Transport subscriptions
- Transport payments
- Live bus tracking
- Attendance and ride logs
- Emergency alerts
- School-to-parent communication
- Platform-level billing and administration

The platform improves visibility and accountability by allowing parents and school administrators to track school transport activity in real time while giving drivers the tools needed to manage daily trips safely and efficiently.

---

## Problem Statement

Many school transport operations still rely on manual registers, phone calls, WhatsApp groups, paper invoices, and delayed communication. This creates several operational risks:

- Parents do not always know where the school bus is.
- Schools struggle to verify whether a child was picked up or dropped off.
- Drivers lack a centralized system for route updates, attendance, and incident reporting.
- Transport fee records are difficult to reconcile manually.
- Emergency communication is often delayed.
- Route performance, punctuality, and driver accountability are hard to measure.
- Schools lack a centralized transport dashboard.

Safiri by Citrus solves this by bringing student transport management into one digital SaaS platform.

---

## Core Objective

The objective of Safiri by Citrus is to provide schools with a secure, efficient, transparent, and scalable transport management platform that improves student safety, simplifies billing, enables live tracking, and strengthens communication between schools, parents, and drivers.

---

## Key Users

Safiri by Citrus supports four main user categories:

| User Type | Description |
|---|---|
| Parent / Student | Manages student transport subscriptions, payments, tracking, alerts, ride history, and communication. |
| School Account | Manages transport operations, students, parents, drivers, vehicles, routes, billing, and reports. |
| Driver Account | Manages assigned trips, student pickup/drop-off verification, route updates, incident reports, and live location sharing. |
| Citrus Labs Platform Owner | Manages the entire SaaS platform, school onboarding, revenue, compliance, support, billing, analytics, and system-wide settings. |

---

## Main Features

### Transport Management

- Student profile management
- Parent and guardian linking
- School approval workflows
- Route creation and assignment
- Pickup and drop-off point management
- Driver assignment
- Vehicle assignment
- Daily trip management
- Student attendance tracking
- Absence marking by parents
- Pickup and drop-off history

### Real-Time Tracking

- Live bus location tracking
- Driver location sharing during active trips
- Estimated Time of Arrival updates
- Route progress tracking
- Geofencing alerts
- Delay notifications
- Emergency location visibility

### Billing and Payments

- Transport fee setup by schools
- Full-term and monthly payment options
- M-Pesa payment support
- Card payment support
- Bank transfer support
- External payment confirmation
- Automated invoicing
- Receipt generation
- 10% platform service fee handling
- School subscription billing for external payments
- Transaction history
- Exportable financial reports

### Communication

- Parent-to-school messaging
- Parent-to-driver messaging where permitted
- School-to-driver messaging
- Route-based group communication
- Threaded conversations
- Read receipts
- Typing indicators
- Offline SMS fallback
- Emergency alerts
- School-wide announcements
- Platform-wide announcements

### Safety and Verification

- QR code pickup verification
- PIN-based pickup verification
- Student check-in and check-out logs
- Authorized guardian management
- Unauthorized pickup attempt alerts
- Incident reporting
- Driver identity verification
- Emergency contact management
- Audit logs
- Security reports

### Reporting and Analytics

- Parent transport history
- Student ride logs
- Driver punctuality reports
- Driver ratings
- School transport performance reports
- Payment reports
- Outstanding balance reports
- Platform revenue reports
- Usage analytics
- Trip completion reports
- Safety compliance reports

---

## User Modules

## Parent / Student Account

The Parent / Student account allows parents to manage their child’s school transport activity from one centralized account.

### Parent / Student Features

- Create parent account manually
- Link student to a partnered school
- Wait for school approval
- Manage multiple students under one parent account
- Verify email and phone number
- Enable two-factor authentication
- Update profile details
- Manage payment methods
- Select or update pickup and drop-off points
- View school transport fee structure
- Choose monthly or full-term payment
- Pay via supported payment options
- View invoices and receipts
- Track school bus location in real time
- Receive ETA notifications
- Receive pickup and drop-off alerts
- Mark child absent
- Request schedule adjustments where allowed
- Message school administrators
- Message assigned driver where permitted
- Receive SMS fallback messages when offline
- Add authorized guardians
- Report safety concerns
- View ride history
- View attendance records
- Rate and review drivers
- Access support and help center

### Parent / Student Restrictions

- Parents cannot message unrelated drivers.
- Parents cannot message other parents.
- Students have limited access and mostly view schedules, alerts, and transport information.
- Payment and profile control remains with the parent or guardian.

---

## School Account

The School Account is used by school administrators, transport managers, and finance staff to manage transport operations.

### School Account Features

- Register a school account
- Submit school verification details
- Add school contact person
- Configure school profile
- Add transport administrators
- Assign role-based permissions
- Configure transport pricing
- Configure routes
- Configure pickup and drop-off points
- Configure schedules
- Add students manually
- Bulk import students via Excel or CSV
- Approve or reject parent-student linking requests
- Manage parent records
- Track student transport attendance
- Receive absence notifications
- Add drivers
- Assign drivers to routes
- Add vehicles
- Assign vehicles to routes
- Monitor live vehicle location
- View arrival and departure logs
- Send route updates to parents
- Send delay notifications
- Send emergency alerts
- Manage transport invoices
- Track pending payments
- Export financial reports
- View driver performance
- View driver ratings
- Manage incidents
- Generate safety reports
- Manage school-level support tickets

### School Role Examples

| Role | Responsibility |
|---|---|
| School Admin | Manages the school account, settings, users, routes, and transport configuration. |
| Transport Manager | Manages drivers, vehicles, routes, trips, attendance, and transport operations. |
| Finance User | Manages invoices, payments, outstanding balances, and financial exports. |
| Support User | Handles parent issues, transport complaints, and support tickets. |

---

## Driver Account

The Driver Account is used by school transport drivers to manage daily trips and verify student movement.

### Driver Account Features

- Receive school-created login credentials
- Complete first-time profile setup
- View assigned vehicle
- View assigned route
- View student list
- View daily transport schedule
- Start trip
- Complete trip
- Access route updates
- Use live GPS navigation
- Confirm student pickup
- Confirm student drop-off
- Scan QR codes
- Enter student PINs
- Mark students present
- Report absentees
- Send delay alerts
- Send route-specific updates
- Message school transport admin
- Message parents where permitted
- Submit incident reports
- Use SOS / emergency support
- Submit vehicle condition reports
- Log fuel and maintenance concerns
- View trip history
- View feedback and ratings
- Access support center

### Driver Restrictions

- Drivers cannot message unrelated parents.
- Drivers cannot message other drivers unless the school enables route-based coordination.
- Drivers only access assigned routes, vehicles, and students.
- Drivers must verify pickup and drop-off activity through approved verification methods.

---

## Citrus Labs Platform Owner Account

The Platform Owner Account is used by Citrus Labs Limited to manage the SaaS platform at system level.

### Platform Owner Features

- Master admin dashboard
- View all schools
- View all registered parents
- View all drivers
- Monitor live transport activities
- Manage school onboarding
- Approve or reject school accounts
- Suspend or deactivate schools
- Manage platform-wide settings
- Manage communication rules
- Monitor revenue
- Track service fees
- Generate school invoices
- Monitor outstanding school balances
- Manage platform subscription billing
- Track M-Pesa and bank payment confirmations
- Generate platform reports
- Monitor system usage
- Monitor transaction activity
- Detect suspicious payment patterns
- Manage platform-wide announcements
- Manage support tickets
- Handle escalations
- Handle disputes
- Manage data privacy workflows
- Manage user consent and compliance
- Manage audit logs
- Manage role-based access control
- Monitor security incidents
- Manage SMS billing recovery
- Review flagged messages or disputes
- Manage school acquisition leads
- Manage referral and incentive programs
- Manage advertising and promotions
- Manage automated campaigns
- Manage AI-powered support features

---

## Recommended Tech Stack

The recommended stack for Safiri by Citrus is:

| Layer | Technology |
|---|---|
| Backend | Laravel / PHP |
| Frontend | Vue.js or React.js |
| Frontend Language | Modern JavaScript / TypeScript |
| Styling | Tailwind CSS or Bootstrap 5 |
| Database | MySQL or PostgreSQL |
| Authentication | Laravel Sanctum or Laravel Passport |
| API Style | REST or GraphQL |
| Payments | M-Pesa, card payments, bank transfer integrations |
| Maps / GPS | Google Maps API or equivalent mapping provider |
| Notifications | Firebase Cloud Messaging, SMS provider, email provider |
| Queues | Laravel Queues |
| Mail | SMTP, Mailgun, Postmark, SES, or equivalent |
| Storage | Local storage during development, cloud object storage in production |
| Testing | PHPUnit, Pest, frontend testing tools where applicable |

### Important Technical Direction

- Use modern JavaScript.
- Use TypeScript where possible.
- Avoid jQuery for new development.
- Use a component-based frontend architecture.
- Use secure API authentication.
- Keep frontend and backend concerns cleanly separated.
- Use queues for notifications, emails, SMS, payment processing, and GPS-related background tasks.

---

## System Architecture Overview

Safiri by Citrus can be structured as a modular SaaS application.

```text
Safiri by Citrus
│
├── Authentication & Access Control
│   ├── Parent login
│   ├── School login
│   ├── Driver login
│   ├── Platform owner login
│   ├── Two-factor authentication
│   └── Role-based access control
│
├── School Transport Operations
│   ├── Students
│   ├── Parents
│   ├── Drivers
│   ├── Vehicles
│   ├── Routes
│   ├── Pickup points
│   ├── Drop-off points
│   └── Trip schedules
│
├── Live Tracking
│   ├── GPS updates
│   ├── Live bus location
│   ├── ETA calculation
│   ├── Geofencing
│   └── Route deviation alerts
│
├── Ride Verification
│   ├── QR code verification
│   ├── PIN verification
│   ├── Check-in logs
│   ├── Check-out logs
│   └── Authorized guardian verification
│
├── Billing & Payments
│   ├── Transport fees
│   ├── Platform service fees
│   ├── School subscription invoices
│   ├── M-Pesa payments
│   ├── External payment confirmation
│   ├── Receipts
│   └── Financial reports
│
├── Communication
│   ├── Parent-school messaging
│   ├── Parent-driver messaging
│   ├── School-driver messaging
│   ├── Route group chats
│   ├── Push notifications
│   ├── SMS fallback
│   └── Emergency alerts
│
├── Reporting & Analytics
│   ├── Transport reports
│   ├── Attendance reports
│   ├── Payment reports
│   ├── Driver performance reports
│   ├── Safety reports
│   └── Platform revenue reports
│
└── Platform Administration
    ├── School onboarding
    ├── User management
    ├── Compliance
    ├── Audit logs
    ├── Support tickets
    ├── Dispute resolution
    └── Platform settings
