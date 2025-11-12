# Food Ordering Web App (Biteclub)

## Table of Contents
- [Introduction](#introduction)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)


## Introduction
This is a full-stack food ordering web application built using the MERN stack (MongoDB, Express, React, Node.js). The application consists of a customer-facing app for ordering food and an admin app for managing orders, menu items, and more.

## Features
- User authentication and authorization
- Browse food items
- Add items to the cart and place orders
- Stripe Payment Integration: Secure and reliable payment processing using Stripe.
- Order tracking
- Admin panel to manage menu items, orders

## Technologies Used
- **Frontend:** React.js, React Context API, React Router
- **Backend:** Node.js, Express.js
- **Payment Gateway:** Stripe
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Styling:** CSS

## Installation

### Prerequisites
- Node.js
- MongoDB

### Setup the Application
Clone the repository and navigate to the project directory.

```sh
git clone <your-repository-url>
cd <project-directory>
```

### Backend Setup
Navigate to the backend directory:

```sh
cd backend
```

Install dependencies:

```sh
npm install
```

Create a `.env` file in the backend directory and add the following:

```sh
JWT_SECRET="random#secret"
DATABASE_KEY="<your-database-key>"
STRIPE_SECRET_KEY="<your-stripe-secret-key>"
```

Start the backend server:

```sh
npm run server
```

### Frontend Setup
Navigate to the frontend directory:

```sh
cd frontend
```

Install dependencies:

```sh
npm install
```

Start the frontend server:

```sh
npm run dev
```

### Admin App Setup
Navigate to the admin directory:

```sh
cd admin
```

Install dependencies:

```sh
npm install
```

Start the admin app:

```sh
npm run dev
```

## Usage
- Access the customer-facing app at `http://localhost:5173`.
- Access the admin app at `http://localhost:5174`.
- Register as a new user or log in with existing credentials.
- Browse the menu, add items to the cart, and place an order.
- Pay using a dummy visa card.
- Use the admin panel to manage orders and menu items.

## API Documentation
The API endpoints for the backend can be documented using tools like Postman or Swagger. Include endpoints for user authentication, menu items, orders, and more.
