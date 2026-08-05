# Context-Aware Smart Home Orchestration Platform

A comprehensive software platform designed to simulate a smart home environment and intelligently coordinate devices using context-aware automation and robust software engineering design patterns.

## 🚀 Overview

This project is a full-stack web application functioning as the "brain" of a simulated smart home. It demonstrates strong object-oriented design, modular architecture, and the practical implementation of several Gang of Four (GoF) Design Patterns. 

**Key Capabilities:**
*   **Device Simulation**: Manage and toggle software-simulated smart devices (Lights, Thermostats, Motion Sensors).
*   **Context Engine**: A sensory layer that maintains real-time environmental context.
*   **Automation Engine**: Dynamic rule evaluation based on context (e.g., "If motion detected and night mode active -> Turn on lights").
*   **Digital Twin**: A visual representation of the current state of all simulated rooms and devices via the React Dashboard.
*   **Decision Logging**: Explainability module that logs exactly *why* an automated decision was executed.

---

## 🛠️ Technology Stack

*   **Frontend**: React, Vite, TypeScript, Tailwind CSS v4, Lucide React
*   **Backend**: Java 21, Spring Boot, Spring Security (JWT), Spring Data MongoDB
*   **Database**: MongoDB
*   **Architecture Pattern**: Layered (Controller -> Facade -> Service -> Repository)

---

## 🧩 Implemented Design Patterns

The backend extensively leverages design patterns to ensure a clean, maintainable, and scalable architecture.

1.  **Factory Method (Creational)** - `DeviceFactory.java`
    *   Used to decouple the creation of specific device types (`Light`, `Thermostat`) from the core logic.
2.  **Builder Pattern (Creational)** - `AutomationRuleBuilder.java`
    *   Used to construct complex automation rules step-by-step without relying on massive, confusing constructors.
3.  **Facade Pattern (Structural)** - `SmartHomeFacade.java`
    *   Provides a simplified, unified interface for the controllers to orchestrate calls across the Context Engine, Decision Engine, and Device Services simultaneously.
4.  **Adapter Pattern (Structural)** - `SmartDevice.java`
    *   Standardizes external or disparate device simulated hardware interfaces into a unified format the Orchestrator can understand.
5.  **Observer Pattern (Behavioral)** - `SensorObserver.java` / `ContextEngine.java`
    *   Creates an event-driven system where the Context Engine automatically notifies all registered observers (like the Decision Engine) the moment a sensor detects a state change, rather than constantly polling for updates.
6.  **Strategy Pattern (Behavioral)** - `NormalStrategy.java` / `AutomationStrategy.java`
    *   Allows the decision engine to dynamically swap between different evaluation algorithms (e.g., Eco Mode vs. Standard Mode) at runtime without modifying the core orchestrator logic.

---

## 📂 Project Structure

```text
/
├── backend/                  # Spring Boot Java Backend
│   ├── src/main/java/com/smarthome/
│   │   ├── auth/             # JWT Authentication, User Management
│   │   ├── automation/       # Automation Rules & Builder Pattern
│   │   ├── context/          # Context Engine & Observer Pattern
│   │   ├── decision/         # Logic Evaluation & Strategy Pattern
│   │   ├── device/           # Device Mgmt, Factory & Adapter Patterns
│   │   ├── facade/           # System Orchestration Facade
│   │   └── room/             # Physical layout and room mapping
│   └── pom.xml
│
└── frontend/                 # Vite React Frontend
    ├── src/
    │   ├── layouts/          # Main navigation and sidebar wrappers
    │   ├── pages/            # Dashboard, Devices, Rooms, Automations
    │   ├── services/         # Axios API communication
    │   └── App.tsx           # Protected Routing
    ├── tailwind.config.js
    └── package.json
```

---

## ⚙️ How to Run Locally

### Prerequisites
*   Node.js (v18+)
*   Java Development Kit (JDK 21)
*   MongoDB running locally on default port (27017)

### 1. Start the Backend
```bash
cd backend
./mvnw spring-boot:run
```
*The backend runs on `http://localhost:8080`*

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
*The frontend runs on `http://localhost:5173` (or `5174` depending on availability)*

---

## 🔒 Security
The application uses **JWT (JSON Web Tokens)** for authentication. Users must register an account and log in. The frontend interceptor automatically attaches the `Bearer` token to all subsequent requests to the backend.

## 🤝 Contribution
This project is currently maintained for academic/portfolio evaluation. Direct push access is restricted.
