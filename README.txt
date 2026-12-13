LIFELINK - BLOOD DONATION CAMP WEBSITE
======================================

TECHNOLOGIES
- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage

PAGES
- index.html       Home page
- camps.html       Sample donation camp listings
- register.html    Donor registration form
- donors.html      Donor directory with search and blood-group filter
- contact.html     Contact form demonstration
- style.css        Shared responsive styling
- script.js        Navigation, validation, LocalStorage and directory logic

HOW TO RUN
1. Extract LifeLink.zip.
2. Open the LifeLink folder.
3. Double-click index.html to open it in Chrome, Edge or Firefox.
4. Navigate using the menu.
5. Register a donor at Become a Donor.
6. Open Find Donors to see the saved entry and test search/filter.

OPTIONAL (RECOMMENDED)
Open the folder in Visual Studio Code and use the Live Server extension:
1. Open VS Code.
2. Select File > Open Folder and choose LifeLink.
3. Install the "Live Server" extension if it is not already installed.
4. Right-click index.html and select "Open with Live Server".

HOW DATA WORKS
- Donor registrations are saved in LocalStorage in the current browser.
- Data is not uploaded to a server and is not shared across devices or browsers.
- Clearing browser site data may delete saved donor records.
- The contact form only validates input; it does not send messages.
- Camp entries are sample demonstration content, not confirmed events.

IMPORTANT PROJECT LIMITATIONS
This is a frontend-only educational demonstration. It is not a verified donor registry,
medical service, emergency service, or real blood-bank management system. Do not use
the sample camp dates or directory for real medical decisions. Real deployment would
require a secure backend, consent and privacy controls, verified donor data, and
coordination with authorized medical professionals/blood banks.

CUSTOMIZATION
- Change colors and layout in style.css.
- Change sample camp details in camps.html.
- Change page text directly in each HTML file.
- Change browser storage key or validation logic in script.js.
