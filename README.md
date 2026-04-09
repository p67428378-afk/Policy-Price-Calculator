# Policy-Price-Calculator

This project is a vehicle insurance premium calculator with a tiered NCB and vehicle multipliers.

## Application Architecture

- **Tech stack**: FastAPI, React, PostgreSQL
- **High-level component diagram**:

```mermaid
graph TD
    A[Client] --> B{API Gateway};
    B --> C[Premium Calculation Service];
    C --> D[Policy Management Service];
    D --> E[Database];
```

- **Frontend and backend communication**: The frontend communicates with the backend via a RESTful API. The API is documented using OpenAPI/Swagger.
- **Database schema overview**: The database schema consists of three tables: `Customers`, `Vehicles`, and `Policies`.

## Project Structure

```
.
├── backend
│   ├── app
│   ├── tests
│   └── requirements.txt
├── frontend
│   ├── public
│   ├── src
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   └── tailwind.config.js
└── .gitignore
```

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm
- git

## Setup Instructions

### Backend

1.  Create a virtual environment: `python -m venv venv`
2.  Activate the virtual environment: `source venv/bin/activate`
3.  Install the dependencies: `pip install -r backend/requirements.txt`
4.  Run the application: `uvicorn app.main:app --reload`

### Frontend

1.  Install the dependencies: `npm install`
2.  Run the application: `npm run dev`

## API Documentation

The API documentation is available at `/docs` when the backend application is running.

## Running Tests

### Backend

`pytest`

### Frontend

`npm test`
