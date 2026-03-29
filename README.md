# Contact Pickle Ball v1

Simple static MVP site for GitHub Pages.

## What is included
- Plain HTML, CSS, and tiny JS only
- Florida landing page
- Florida city pages
- One intake form style across the site
- High-contrast, mobile-first layout
- Big buttons and big form fields
- Placeholder pricing set to `TBD`

## File structure
- `index.html` = Florida landing page
- `florida/<city>/index.html` = city pages
- `thanks/index.html` = thank-you page after form submit
- `assets/css/styles.css` = all styles
- `assets/js/site.js` = hidden form fields + year
- `assets/images/` = optimized images

## Email form
This site uses a simple form post to FormSubmit with the placeholder email:
- `adamqureshi@gmail.com`

### Important
After the site is live, submit the form once.
That first live submit should trigger the email confirmation for the form endpoint.

## Quick edits
### Change email later
Search for:
`adamqureshi@gmail.com`

Replace it everywhere with your real email.

### Change pricing later
Search for:
`TBD`

Update it everywhere you want.

## GitHub Pages steps
1. Create a new GitHub repo.
2. Upload all files from this folder.
3. Commit to `main`.
4. In GitHub repo settings, open **Pages**.
5. Set source to **Deploy from a branch**.
6. Choose `main` and `/root`.
7. Save and wait for the site URL.

## Notes
- The form thank-you URL is set in JS based on the live domain.
- Testing from a real web URL is better than opening the file directly on your computer.
