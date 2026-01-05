Here is the updated Product Design Requirement (PDR) document, customized specifically for a Spring Boot + MySQL + React stack. This includes the exact folder structures and dependencies you will need.

Product Design Requirement (PDR)
Project Name: QuickLink & QR System Tech Stack: Java Spring Boot, React.js, MySQL Document Version: 2.0

1. Technical Stack Specifications
A. Backend (Java Spring Boot)
Framework: Spring Boot 3.x

Language: Java 17 or 21 (LTS)

Build Tool: Maven (recommended for dependency management)

Database: MySQL 8.0

Key Dependencies:

spring-boot-starter-web: For building REST APIs.

spring-boot-starter-data-jpa: For database interactions (Hibernate).

mysql-connector-j: The driver to talk to MySQL.

zxing-javase & zxing-core: The specific libraries for generating QR codes.

lombok: To reduce boilerplate code (getters/setters).

B. Frontend (React)
Library: React.js 18+

Build Tool: Vite (faster than Create React App)

Styling: CSS Modules or Tailwind CSS.

HTTP Client: Axios (for connecting to the Spring Boot backend).

2. Project Directory Structure
This structure ensures separation of concerns, making the project scalable and easy to maintain.

A. Backend Structure (Spring Boot)
Plaintext

src/main/java/com/yourname/urlshortener
│
├── config/              
│   └── WebConfig.java   # CORS configuration (Critical for React connection)
│
├── controller/          
│   └── UrlController.java # Handles API Endpoints (POST /shorten, GET /{id})
│
├── dto/                 
│   ├── UrlRequestDto.java  # Input format: { "longUrl": "..." }
│   └── UrlResponseDto.java # Output format: { "shortUrl": "...", "qrImage": "..." }
│
├── entity/              
│   └── UrlMapping.java    # Database Table Model (JPA Entity)
│
├── repository/          
│   └── UrlRepository.java # Interface for CRUD operations
│
├── service/             
│   └── UrlService.java    # Core Logic (Hashing URL, Saving to DB)
│
├── util/                
│   └── QrCodeGenerator.java # Utility to create QR images from text
│
└── UrlShortenerApplication.java (Main Class)
B. Frontend Structure (React)
Plaintext

src/
│
├── components/          
│   ├── InputForm.jsx     # The input field and "Shorten" button
│   ├── ResultCard.jsx    # Displays the Short Link & QR Image
│   └── DownloadBtn.jsx   # Logic for downloading the QR
│
├── services/            
│   └── api.js            # Axios configuration to hit localhost:8080
│
├── App.jsx               # Main layout
├── App.css               # Styling
└── main.jsx              # Entry point
3. Dependencies (pom.xml)
Copy these dependencies into your Spring Boot pom.xml file.

XML

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>

    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <scope>runtime</scope>
    </dependency>

    <dependency>
        <groupId>com.google.zxing</groupId>
        <artifactId>core</artifactId>
        <version>3.5.1</version>
    </dependency>

    <dependency>
        <groupId>com.google.zxing</groupId>
        <artifactId>javase</artifactId>
        <version>3.5.1</version>
    </dependency>

    <dependency>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
        <optional>true</optional>
    </dependency>
</dependencies>
4. Database Schema (MySQL)
You will need one primary table. Run this SQL in your MySQL Workbench.

SQL

CREATE DATABASE url_shortener_db;

USE url_shortener_db;

CREATE TABLE url_mapping (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    original_url TEXT NOT NULL,
    short_code VARCHAR(10) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    click_count INT DEFAULT 0
);
5. API Logic & Data Flow
A. The "Shorten" Endpoint Logic
Endpoint: POST /api/shorten

Input: JSON { "originalUrl": "https://google.com" }

Process:

Validate the URL.

Generate a unique 6-character string (e.g., a7Bc9D).

Save mapping to MySQL: INSERT INTO url_mapping ...

QR Generation: Generate a 250x250px QR image of the Short Link using the ZXing library.

Convert that image into a Base64 String.

Output: JSON { "shortUrl": "http://localhost:8080/a7Bc9D", "qrCodeBase64": "data:image/png;base64,..." }

B. The "Redirect" Endpoint Logic
Endpoint: GET /{shortCode} (e.g., http://localhost:8080/a7Bc9D)

Process:

Backend looks up a7Bc9D in MySQL.

If found, it returns an HTTP 302 Redirect to the original_url.

If not found, it returns a 404 Error.