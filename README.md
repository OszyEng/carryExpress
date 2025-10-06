# CarryExpress

CarryExpress is a web application for registering, updating, and tracking shipping packages. It allows users to create orders, update their status, and track package progress with a responsive design suitable for both desktop and mobile devices.

## Features
- **Create Order**: Register a new package with sender details, delivery address, email, and description.
- **Update Order**: Update the status of an existing order with comments and responsible person.
- **Track Package**: View the status and history of a package using a unique tracking ID.

## Prerequisites
- Node.js (v22.19.0 or higher)
- npm (v11.6.0 or higher)
- Angular CLI (installed globally)

## Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>

2. Navigate to the project directory:
bashcd carryExpress

3. Install dependencies:
   npm install

4. Start the development server:
   ng serve

5. Open your browser and visit http://localhost:4200

## Usage

-Navigate to the Create Order page to register a new package.
-Use the Update Order page to modify the status of an existing package.
-Access the Track Package page to view the status and history of a package by entering its tracking ID.

## Responsive Design
The application is designed to work on both desktop and mobile devices, with layouts optimized for at least two screen sizes (e.g., mobile and desktop).

## Technologies

-Angular (TypeScript, SCSS)
-Responsive Web Design (CSS media queries)

## Notes

This project does not use persistent storage, focusing on UI/UX and functionality.
Pop-up modals provide feedback after actions.