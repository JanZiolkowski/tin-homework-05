# Internet Technologies Homework 5
This repository was made as a part of the TIN (Technologie internetu / Internet Technologie) course at [PJATK](https://pja.edu.pl).
It covers 5th Task, which is third Task from the JavaScript and covers creating a backend JavaScript server using Node.js and Express framework.

Tutor site: [Emil Wcisło, Msc.](https://users.pja.edu.pl/~ewcislo/)

## Internet Technologies – Lab #5: JavaScript on the backend

Assignment A – 10 points
Implement the requirements below. You can use pure Node.js or Express.js (recommended for requirement a). Use your own creativity to complete the "missing" elements of the requirements. Implementations of all requirements can be presented within a single application.
- a.	An application serving static resources (HTML, CSS and possibly graphic files) placed in a selected folder. Use files that are solutions to exercises from classes 1, 2 and 4 as the served resources (2 points)
- b.	An server-side application accepting data from a form on a static HTML page or in a template and presenting the received data (templates can be used, but do not have to be). The form should contain at least 3 fields of different types. The form should make sense (2 points)
- c.	Extend requirement b. with data validation on the server side; if the data does not pass validation, an appropriate message should be displayed instead of displaying the data. At least one field should have validation rules that go beyond checking for presence (e.g. using regexp or another validation function). The form and validation rules should make sense (3 points)
- d.	A server-side application that accepts data from a form on a static HTML page and performs some operations on it. The form should contain at least 3 fields. All of them should be used in the operation being performed. At least one field should have validation rules that go beyond checking for presence (e.g. using regexp or another validation function). The form, validation rules and the operation itself should make sense. (3 points)

## Notes from tutorial
Single-view which is dynamic is sufficient for this task. 
Solutions Hints:
- a.	Whenever you have a backend you have HTTP server, first of all we want to provide some static resources on this server, images, static html pages, some java script run on client side and stylesheets. 
We have to disable client side validation, but we can reuse form done in previous task.
- c. Form, a static, we should send data from the form to the server and then validate there.
We can render some other page, where 
It is recommended to have form not as a static view but also dynamic view. We can add some variables , code . MIX OF HTML ELEMENT WITH SOME CODE. THIS IS CALLED TEMPLATES. We can dynamically show data and errors.
- d.	Show the proper errors in the form as a dynamic template.
We can show list of entities which 
When you sned the task, delete node_module folder., which carries all modules which is pretty big. That is why sending it is not good for Github nor Gakko

For the static resources: public -> /

app.js – main file

Difference between ejs and html.
We can dynamically create pages 

## Useful links:
1. [EJS framework site](https://ejs.co/)
2. [Express framework site](https://expressjs.com/)
3. [What is nmp?](https://www.w3schools.com/nodejs/nodejs_npm.asp)
4. [What express uses to match path urls to regexes](https://www.npmjs.com/package/path-to-regexp)
5. [Youtube tutorial about EJS](https://youtu.be/VM-2xSaDxJc?si=DmHyghYTrFTzn9Nw)
6. [Whole tutorial playlist about Node.js/Express for begginers](https://youtube.com/playlist?list=PLvTjg4siRgU0Ckbwz-cQsvybFY-ODoKeG&si=8toAXlZQBa99s_iH)
7. [EJS only tutorial playlist](https://youtube.com/playlist?list=PL7sCSgsRZ-slYARh3YJIqPGZqtGVqZRGt&si=dREB7t_wOIWV5pOg)

## CSS elements links:
1. [Customize Scrollbars](https://www.w3schools.com/howto/howto_css_custom_scrollbar.asp)


