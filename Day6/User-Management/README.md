# User Management Dashboard

A responsive dashboard built with HTML, CSS and vanilla JavaScript, using the Fetch API with the [DummyJSON Users API](https://dummyjson.com/users).

## Features
- User cards created dynamically with DOM methods
- Search by first name or last name
- Filters for gender, age and company department
- Sorting by first name and age
- Pagination with 10 users per page
- Loading, "no users found" and error messages
- View Details modal, Refresh button, total, gender and department counts

## How to run
Open `index.html` in a browser, or use the Live Server extension in VS Code. An internet connection is required.

## How data is loaded
- Normal browsing uses `?limit=10&skip=N`, one page at a time.
- Search, filters, sorting and counts need every record, so all users are fetched once with `?limit=0` and then processed in the browser.

## Project structure
```
User-Management/
├── index.html
├── css/style.css
└── js/script.js
```
