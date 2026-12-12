# Daily Crumb — Practice Viva Questions

These answers describe the current implementation in this repository.

1. **What is this project?**  
   A four-page static website for a fictional artisan bakery.

2. **Which technologies are used?**  
   HTML5, CSS3 and vanilla JavaScript. There is no framework or backend.

3. **Why use external CSS?**  
   One shared stylesheet keeps the design consistent and avoids repeating style rules in every HTML page.

4. **What is semantic HTML?**  
   Using elements according to their meaning, such as header, nav, main, section, article and footer.

5. **What is the purpose of alt text?**  
   It provides a text alternative for images, particularly for screen-reader users and when an image cannot be viewed.

6. **Where is Flexbox used?**  
   In the header, navigation, hero and split sections, values, product-card internals and contact layout.

7. **Where is CSS Grid used?**  
   In the product-card layouts and footer columns.

8. **What does 1fr mean in CSS Grid?**  
   It represents a fraction of the available space. For example, repeat(3, 1fr) creates three equal columns.

9. **What is a media query?**  
   A CSS rule that applies only when a condition, such as viewport width, is met.

10. **Which responsive breakpoints are used?**  
    960px and 600px, plus a preference query for reduced motion.

11. **How does the hamburger menu work?**  
    JavaScript toggles the open class on the navigation and updates aria-expanded. CSS displays the menu when the class is present.

12. **What does addEventListener do?**  
    It registers a function to run when an event such as click, keydown or submit occurs.

13. **How does the menu filter work?**  
    JavaScript compares each button's data-filter value with each menu section's data-group value, then applies or removes the hidden class.

14. **What is dataset?**  
    It is a JavaScript interface for reading custom data-* attributes from an HTML element.

15. **What does preventDefault do in the contact form?**  
    It stops the browser's default form submission so the page can show a demonstration message instead.

16. **Does the contact form send a real message?**  
    No. It is a front-end demonstration and has no server-side form handler.

17. **What are CSS variables?**  
    Reusable values, such as brand colours, defined in one place and referenced elsewhere in the stylesheet.

18. **What does object-fit: cover do?**  
    It fills the image box while cropping excess image area.

19. **What is the difference between class and id?**  
    A class can be reused on multiple elements; an id should identify one unique element on a page.

20. **How is the website hosted?**  
    It is a static site hosted from the repository using GitHub Pages.

21. **What is the difference between frontend and backend?**  
    The frontend runs in the browser and presents the interface. A backend runs on a server and can process data, store information or send messages. This project has no backend.

22. **Why are relative paths useful?**  
    Paths such as style.css and images/sourdough.jpg refer to files inside the project, avoiding a hardcoded domain.

23. **What happens if a remote image fails?**  
    The JavaScript error handler switches its source to the local path in the data-fallback attribute.

24. **What would make the contact form functional?**  
    A backend or trusted form service, server-side validation and a secure process for handling submissions.

25. **What would you improve before using this as a real business website?**  
    Replace fictional contact details, verify image licences and credits, connect a real form handler, confirm business information and test across devices and browsers.

## Practical demonstration checklist

- Open each page and identify its header, main content and footer.
- Resize the browser and demonstrate the responsive layout.
- Open and close the mobile menu, including with Escape.
- Demonstrate each menu filter.
- Submit the contact form and explain why it is a demo.
- Open style.css and identify variables, Flexbox, Grid and media queries.
- Open script.js and explain the event listeners and class changes.
