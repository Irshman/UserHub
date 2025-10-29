# Test Assignment: User List App

## Overview
Create a small single-page application using **HTML, CSS, and JavaScript or TypeScript(preferred)** that displays a list of users and allows basic interaction with them. 

## Requirements
Design as in exapmle.

### 1. Fetch and Display Users
- Load user data from:  
  [`https://jsonplaceholder.typicode.com/users`](https://jsonplaceholder.typicode.com/users)
- Display users as **cards** containing at least:
  - Full name  
  - Email  
  - City

---

### 2. Filter Users
- Add a text input to **filter users by name** (case-insensitive).
- Filtering should work dynamically as the user types (no need for a "Search" button).

---

### 3. Sort Users
- Add a button **"Sort by Name Length"** which sorts users by the number of characters in their name (ascending/descending toggle).

---

### 4. Favorite Users
- Each user card should have a **star icon**.  
  Clicking the star:
  - Marks/unmarks a user as a favorite.
  - Saves the state in `localStorage`, so favorites persist after reload.

---

### 6. Responsive Design & Styling
**The design should be similar to the one shown in the attached image.**
The application should:
- Use **semantic HTML5** elements (`header`, `main`, `section`, `article`, etc.)
- Have a **responsive layout** using Flexbox or CSS Grid

---

## Technical Requirements
- Use **Fetch API** with `async/await` to retrieve data.
- Use **Git** — submit your solution via a **public GitHub repository**

---

## Optional Enhancements (bonus points)
- Filter highlight the matched text portion in the user’s name (e.g., typing “al” → “**Al**ice”, “Ch**al**lie”).
- Show a loading spinner while fetching users

---

## Deliverables
Submit a **GitHub repository** containing:
- `/index.html`  
- `/src/` folder with your TypeScript and CSS files  
- A short `README.md` describing how to run the project
