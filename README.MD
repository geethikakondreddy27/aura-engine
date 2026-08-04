# Aura Engine

## Live Deployment :

Live Demo : https://aura-engine-h9vp.onrender.com 

### Enterprise Inventory Management Backend API

Aura Engine is a high-performance RESTful backend API built to efficiently manage enterprise-scale inventory systems. The application is designed to support large inventory datasets through optimized database queries, server-side pagination, real-time analytics, and strict business validation while maintaining consistent API performance.

---

## Project Overview

Large inventory systems often experience performance degradation as product catalogs grow. Loading thousands of records directly into the client results in excessive memory consumption, slow response times, and poor user experience.

Aura Engine addresses these challenges by moving data processing to the server, leveraging MongoDB indexing, aggregation pipelines, and optimized query execution to deliver scalable and responsive inventory operations.

---

## Key Objectives

| Objective | Implementation |
|-----------|----------------|
| Manage large inventory datasets | 50,000+ seeded inventory records |
| Improve response time | Server-side pagination |
| Fast inventory discovery | Indexed search and category filtering |
| Business intelligence | MongoDB aggregation pipelines |
| Data integrity | Joi validation and Mongoose schema validation |
| Production readiness | Modular architecture and RESTful APIs |

---

# Technology Stack

| Category | Technology |
|----------|------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Validation | Joi |
| Mock Data | Faker.js |
| Security | Helmet |
| Logging | Morgan |
| Compression | Compression |
| Cross-Origin Support | CORS |
| Environment Management | Dotenv |

---

# Core Features

| Module | Description |
|---------|-------------|
| Inventory Management | Create and update inventory records |
| Server-side Pagination | Efficient retrieval of large datasets |
| Search | Product name search using indexed queries |
| Category Filtering | Filter inventory by category |
| Sorting | Dynamic sorting across supported fields |
| Analytics Dashboard | Category-wise inventory insights |
| Request Validation | Business rule enforcement using Joi |
| Error Handling | Consistent REST API responses |

---

# Database Schema

| Field | Type | Description |
|--------|------|-------------|
| productName | String | Product name |
| sku | String | Unique Stock Keeping Unit |
| category | String | Product category |
| price | Number | Selling price |
| cost | Number | Procurement cost |
| stockQuantity | Number | Available inventory |
| reorderLevel | Number | Minimum stock threshold |
| lastUpdated | Date | Last modification timestamp |

---

# Performance Optimizations

| Optimization | Purpose |
|-------------|---------|
| MongoDB Indexes | Faster search and filtering |
| Lean Queries | Reduced memory consumption |
| Server-side Pagination | Prevents loading entire datasets |
| Aggregation Pipeline | Efficient analytical queries |
| Response Compression | Reduced network payload |
| Batch Database Seeding | Efficient insertion of 50,000 records |
| Safe Sorting | Controlled sorting on approved fields |
| Request Validation Middleware | Prevents invalid data from reaching the database |

---

# REST API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/inventory` | Retrieve inventory with pagination, filtering, searching, and sorting |
| POST | `/api/inventory` | Create a new product |
| PUT | `/api/inventory/:id` | Update an existing product |
| GET | `/api/analytics` | Retrieve inventory analytics |

---

## Supported Query Parameters

| Parameter | Description |
|-----------|-------------|
| `page` | Current page number |
| `limit` | Number of records per page |
| `search` | Product name search |
| `category` | Filter by category |
| `sort` | Sort results by supported fields |

---

# Analytics

The analytics endpoint provides aggregated inventory insights grouped by product category.

Returned metrics include:

- Total Products
- Total Stock
- Average Product Price
- Total Inventory Value

---

# Business Validation Rules

| Rule | Validation |
|------|------------|
| Product price | Cannot be lower than product cost |
| Stock quantity | Cannot be negative |
| Reorder level | Cannot be negative |
| SKU | Must be unique |
| Required fields | Mandatory for all create and update operations |

---

# HTTP Status Codes

| Status Code | Description |
|------------|-------------|
| 200 | Request completed successfully |
| 201 | Resource created successfully |
| 400 | Validation failed |
| 404 | Resource not found |
| 409 | Duplicate SKU detected |
| 500 | Internal server error |

---

# Security

The backend incorporates several production-oriented security practices.

| Feature | Purpose |
|---------|---------|
| Helmet | Secure HTTP headers |
| Joi Validation | Request validation |
| Mongoose Validation | Database-level validation |
| Duplicate Key Protection | Prevent duplicate SKUs |
| JSON Responses | Consistent API responses |
| ObjectId Validation | Reject malformed resource identifiers |
| Unknown Field Removal | Prevent unexpected request payloads |

---

# Future Enhancements

- Authentication & Authorization
- Role-Based Access Control (RBAC)
- Inventory Transaction History
- CSV Import & Export
- API Documentation (Swagger/OpenAPI)
- Automated Unit & Integration Testing
- Docker Support
- CI/CD Pipeline

---

# Author

**K. Geethika**

**Tech Stack:** Node.js • Express.js • MongoDB • REST APIs