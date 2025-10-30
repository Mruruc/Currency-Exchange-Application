# 🪙 Hybrid Mobile Currency Exchange Application

This project is a full-stack, hybrid mobile application that enables users to perform simulated currency exchange operations. It integrates a **React Native (Expo)** frontend with a **Spring Boot** backend, secured by **Keycloak** for authentication. All exchange rate data is sourced in real-time from the **National Bank of Poland (NBP) API**.

The core objectives of this application are to:
* **Secure Authentication:** Implement robust user registration and login using OAuth 2.0 / OIDC with Keycloak.
* **Virtual Wallet:** Provide users with a virtual PLN account for simulated funding and the ability to manage multiple foreign currency accounts (e.g., USD, EUR).
* **Real-Time Data:** Fetch and display live exchange rates and daily changes directly from the NBP API.
* **Core Functionality:** Enable instant buy/sell transactions between PLN and foreign currencies using the virtual balances.
* **Data & Analytics:** Offer users a clear view of their total portfolio value (in PLN), a detailed transaction history, and interactive charts for historical exchange rates (weekly, monthly, annually).

---

## 🛠️ Tech Stack

The application is built with a modern, decoupled architecture:

* **📱 Mobile Client:** **React Native (with Expo)**
* **⚙️ Backend:** **Spring Boot (Java)**
* **🔐 Authentication:** **Keycloak** (OAuth 2.0 / OIDC with Authorization Code Flow + PKCE)
* **🗃️ Database:** **PostgreSQL**
* **📈 External API:** **National Bank of Poland (NBP)**

---

## 🌟 Key Features

* 🔐 **Secure Authentication:** Full user registration and login flow managed by a dedicated Keycloak instance.
* 💸 **Virtual Wallet & Balances:** "Top up" a virtual PLN balance and see all currency accounts (PLN, USD, EUR, etc.) at a glance.
* 📊 **Live Exchange Rates:** View real-time currency rates fetched and cached from the NBP API.
* 🔄 **Currency Exchange:** Instantly perform simulated "buy" and "sell" transactions between your virtual currency accounts.
* 📜 **Transaction History:** Browse a complete, paginated history of all past exchanges.
* 📈 **Historical Data Visualization:** Analyze historical exchange rate trends with interactive charts for various date ranges (weekly, monthly, etc.).

---

## 🎬 Application Demo

<video width="640" height="360" controls>
  <source src="https://github.com/Mruruc/Currency-Exchange-Application/blob/master/media/demo.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 🚀 Getting Started

To get this project running locally, you'll need to set up the three main components: Keycloak, the Spring Boot Backend, and the React Native client.

### Prerequisites

* **Java 17+** (or the version specified in your `build.gradle`)
* **Node.js & npm/yarn**
* **Docker & Docker Compose**
* **PostgreSQL** (You can run this via Docker or install it locally)
* **Expo CLI** (`npm install -g expo-cli`)

---

### 1. Authentication (Keycloak)

The application uses a Keycloak instance for user management, which is easiest to run via Docker.

1.  **Navigate to the Docker directory:**
    ```bash
    cd docker/
    ```

2.  **Create an environment file:**
    Create a `.env` file in this directory. It will supply the necessary credentials for both Keycloak and its underlying Postgres database.

    ```env
    # .env
    
    # Keycloak Admin Credentials
    KC_BOOTSTRAP_ADMIN_USERNAME=admin
    KC_BOOTSTRAP_ADMIN_PASSWORD=admin
    
    # Keycloak Database Credentials (Keycloak will use this to connect to its DB)
    KC_DB=postgres
    KC_DB_URL=jdbc:postgresql://postgres-keycloak:5432/keycloak_db
    KC_DB_USERNAME=keycloak_user
    KC_DB_PASSWORD=keycloak_password
    
    # PostgreSQL Credentials (For the Keycloak DB container itself)
    POSTGRES_DB=keycloak_db
    POSTGRES_USER=keycloak_user
    POSTGRES_PASSWORD=keycloak_password
    ```

3.  **Start the containers:**
    ```bash
    docker-compose up -d
    ```

4.  **Configure Keycloak:**
    * Access the Keycloak admin console at `http://localhost:9090`.
    * Log in with the admin credentials you defined (e.g., `admin`/`admin`).
    * You **must** manually create a new realm (e.g., `currency-exchange-realm`).
    * Inside this realm, configure a new client, user roles, and at least one user for the application to work. The Spring Boot backend will be configured to validate tokens from this realm.

---

### 2. Backend (Spring Boot)

The backend API connects to its own database and validates tokens against your Keycloak instance.

1.  **Configure the Application:**
    Navigate to the Spring Boot project's `src/main/resources/` directory and update `application.yaml` (or `application.properties`).

    ```yaml
    # application.yaml
    
    server:
      servlet:
        context-path: /api/v1
    
    spring:
      application:
        name: currency-exchange-api
    
      # --- Database Configuration ---
      # Configure this to point to your main application database
      # (This is separate from the Keycloak database)
      datasource:
        url: jdbc:postgresql://localhost:5432/your_app_db
        username: your_app_db_user
        password: your_app_db_password
        driver-class-name: org.postgresql.Driver
      jpa:
        database: postgresql
        show-sql: true
        open-in-view: false
        hibernate:
          ddl-auto: update # Use 'update' for development, 'validate' for production
    
      # --- Security Configuration ---
      # Point this to the Keycloak realm you created
      security:
        oauth2:
          resourceserver:
            jwt:
              issuer-uri: http://localhost:9090/realms/currency-exchange-realm
    ```

2.  **Run the application:**
    From the root of the Spring Boot project, run:
    ```bash
    ./gradlew clean bootRun
    ```
    The API server should now be running, typically on `http://localhost:8080`.

---

### 3. Mobile Client (React Native)

The final step is to configure and run the mobile application.

1.  **Navigate to the client directory:**
    ```bash
    cd currency-exchange-ui/ # Or your equivalent folder name
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the application:**
    ```bash
    npx expo start
    ```
    This will open the Expo development server. You can scan the QR code using the **Expo Go** app on your iOS or Android device to run the application.
