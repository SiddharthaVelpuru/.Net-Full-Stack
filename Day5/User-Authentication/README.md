# User Authentication (Registration, Login and Home Page)

A frontend learning project built with HTML, CSS and vanilla JavaScript (no frameworks).

## How to run
Open `register.html` in a browser (or use the VS Code "Live Server" extension).

## Flow
1. **register.html**: validates the form and saves the user in `localStorage`, then goes to `login.html`.
2. **login.html**: checks the credentials against `localStorage` and saves the login session in `sessionStorage`, then goes to `home.html`.
3. **home.html**: shows a personalised welcome. Without a session it redirects to `login.html`. Logout clears the session.

## Concepts covered
- DOM selectors, `innerHTML` / `textContent`, dynamic styles, creating and removing elements, form validation
- Events in all three ways (attribute, property, `addEventListener`) with click, keyboard, mouse and form events
- `localStorage`: `setItem`, `getItem`, `removeItem`, `clear`
- `sessionStorage`: `setItem`, `getItem`, `removeItem`, `clear`

## Security note
Storing passwords in Local Storage is not secure. This is a learning exercise only. Real applications must use a backend with hashed passwords and server-side sessions or tokens.
