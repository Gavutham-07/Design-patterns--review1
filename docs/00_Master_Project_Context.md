# Context-Aware Smart Home Orchestration Platform

## Master Project Context (Version 1.0)

# PROJECT OVERVIEW

## Project Name
**Context-Aware Smart Home Orchestration Platform**

## Project Type
* Software Engineering Project
* Design Patterns Project
* Full Stack Web Application
* Smart Home Simulation Platform

## Primary Goal
Develop a complete software-based smart home orchestration platform that intelligently manages multiple smart home devices through context-aware automation.

The system should demonstrate strong software engineering principles, object-oriented design, modular architecture, and meaningful implementation of GoF Design Patterns.

The project is intended for academic evaluation and should be implemented as a complete, production-style software prototype.

# IMPORTANT OBJECTIVE
This project is NOT a simple IoT dashboard.
This project is NOT an ESP32 hardware project.
This project is NOT just a CRUD application.
The project is a software platform that acts as the "brain" of a smart home.
The focus is on architecture, maintainability, scalability, and intelligent orchestration.

# DEVELOPMENT PHILOSOPHY
While generating code, always follow these principles:
* SOLID Principles
* DRY
* KISS
* Clean Architecture
* Layered Architecture
* High Cohesion
* Low Coupling
* Modular Design
* Reusable Components
* Readable Code
* Proper Package Structure
* Object-Oriented Programming

Never generate monolithic code.

# TECHNOLOGY STACK
## Frontend
* React
* Vite
* TypeScript
* Tailwind CSS
* React Router
* Axios
* React Context API

## Backend
* Java 21
* Spring Boot
* Spring Security
* Spring Data JPA
* Hibernate
* Maven

## Database
MongoDB

## Authentication
JWT Authentication
Role-Based Authorization
Roles: ADMIN, HOME_OWNER

## Development Tools
IDE: Cursor
AI Assistant: Antigravity
Version Control: Git

# SYSTEM ARCHITECTURE
Use Layered Architecture.
Presentation Layer
↓
Controller Layer
↓
Service Layer
↓
Business Logic Layer
↓
Repository Layer
↓
Database

Keep business logic inside services. Controllers should remain lightweight.

# PROJECT MODULES
## Authentication
Responsibilities: Login, Logout, JWT, User Registration, Password Encryption, Session Validation

## Dashboard
Responsibilities: Home Overview, Device Summary, Automation Summary, Alerts, Context Overview, Recent Decisions

## Device Management
Responsibilities: Register Devices, Edit Devices, Delete Devices, Activate Device, Deactivate Device, Device Status
Supported Devices:
- Lighting: Living Room Light, Bedroom Light, Kitchen Light
- Climate: Fan, Air Conditioner
- Security: Smart Lock, Motion Sensor, Door Sensor
- Environment: Temperature Sensor, Smoke Sensor, Humidity Sensor
- Appliances: Television, Coffee Machine

## Room Management
Rooms: Living Room, Bedroom, Kitchen, Bathroom, Garage
Each room contains multiple devices.

## Context Engine
The Context Engine continuously collects contextual information.
Supported Contexts: Motion, Temperature, Humidity, Smoke, Time, Occupancy, Door Status, User Mode, Energy Mode
The Context Engine publishes updated context whenever any sensor changes.

## Automation Engine
Responsibilities: Evaluate automation rules.
Example: IF Motion detected AND Night Mode THEN Turn Living Room Light ON at 40%.
Automation rules should be configurable and extensible.

## Decision Engine
Responsibilities: Receive context. Evaluate applicable automation rules. Determine final action. Generate decision log. Return execution plan.

## Explainability Module
Every automatic action must generate an explanation.
Example:
Action: Living Room Light ON
Reason: Motion detected, Night Mode active, Occupancy detected, Time after 10 PM
This explanation should be visible on the dashboard.

## Device Simulator
No physical IoT hardware is required. Every smart device should be simulated in software.
Examples: Motion Sensor, Door Sensor, Smoke Sensor, Temperature Sensor
The simulator should allow changing sensor values from the UI.

## Decision Logs
Store: Timestamp, Device, Context, Triggered Rule, Action, Explanation, Status

## Digital Twin (Basic)
Maintain a virtual representation of Rooms, Devices, States, Context, Automation Status
Version 1 only requires visualization.

# INITIAL AUTOMATION SCENARIOS
Scenario 1: Motion detected ↓ Occupancy TRUE ↓ Turn Living Room Light ON ↓ Generate Explanation
Scenario 2: Temperature > Threshold ↓ Turn Fan ON ↓ Update Dashboard
Scenario 3: Smoke detected ↓ Emergency Alert ↓ Unlock Smart Lock ↓ Turn Lights ON ↓ Create Decision Log
Scenario 4: Night Mode * Motion ↓ Living Room Light ON ↓ Brightness 40%
Scenario 5: No Occupancy ↓ Turn OFF unnecessary devices ↓ Log Action

# DESIGN PATTERN REQUIREMENTS
The project must naturally demonstrate GoF Design Patterns.
Mandatory Requirement Minimum: 2 Creational, 2 Structural, 2 Behavioral
Never force patterns. Use patterns only where they solve real software design problems.

## Planned Pattern Usage
Factory Method: Create smart device objects.
Builder: Build complex automation rules.
Adapter: Provide a common interface for heterogeneous smart devices.
Facade: Expose a simplified interface to the orchestration subsystem.
Observer: Notify interested components whenever sensor state changes.
Strategy: Allow multiple automation evaluation strategies.

# FRONTEND PAGES
Login, Dashboard, Rooms, Devices, Automation, Decision Logs, Digital Twin, Settings, Profile, 404 Page

# BACKEND PACKAGE STRUCTURE
auth, common, config, controller, dto, entity, repository, service, simulation, device, automation, context, decision, digitalTwin, notification, security, user, util

# DATABASE ENTITIES (INITIAL)
User, Role, Room, Device, DeviceType, SensorReading, AutomationRule, DecisionLog, Notification, ContextSnapshot, DigitalTwinState

# FIRST REVIEW DELIVERABLE
The application must demonstrate: Login, Dashboard, Simulated Rooms, Simulated Devices, Sensor Simulation, Context Updates, Basic Automation, Decision Explanation, Decision Log, Initial Digital Twin View

# WHAT SHOULD NOT BE IMPLEMENTED YET
Do NOT implement: Machine Learning, Large Language Models, Voice Assistant, Cloud Synchronization, Mobile Application, Multi-Agent System, Predictive Analytics, Advanced Digital Twin Simulation
