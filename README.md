# Assignment 1: BMI Calculator with Routing in Node.js

## Student Information

- **Name:** [Aitemir Nazimov]
- **Group:** [SE-2508]
- **Course:** Server-Side Programming Fundamentals with Node.js
- **Assignment:** Assignment 1

---

## 1. Introduction

The purpose of this assignment is to develop a simple BMI (Body Mass Index) Calculator using Node.js and Express.js.

The application allows users to enter their weight and height, calculates their BMI, and displays the corresponding weight category.

## 2. Technologies Used

- Node.js
- Express.js
- HTML5
- CSS3
- JavaScript
- Visual Studio Code

## 3. Project Setup

First, I created a new project folder called `BMI-Calculator` and opened it in Visual Studio Code.

Then, I initialized the Node.js project and installed Express.js.

Commands used:

```bash
npm init -y
npm install express
```

**Screenshot: Project Setup**



## 4. Project Structure

The project contains the following files and folders:

```text
BMI-Calculator/
│
├── public/
│   ├── index.html
│   └── style.css
│
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

**Screenshot: Project Structure**



## 5. Express Server and Middleware

I created an Express server in `server.js` that listens on port 3000.

I used the following middleware:

```javascript
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
```

The first middleware allows the server to receive data submitted through HTML forms.

The second middleware makes the HTML and CSS files available to the browser.

**Screenshot: Express Server**



## 6. HTML Form and Routing

I created an HTML form in `public/index.html`.

The form contains two input fields:

- Weight (kg)
- Height (m)

The form sends data to the `/calculate-bmi` endpoint using the POST method.

The application uses:

- GET `/` to display the calculator form.
- POST `/calculate-bmi` to process the submitted data.

**Screenshot: BMI Calculator Form**



## 7. BMI Calculation and Validation

The server receives the user's input through `req.body`.

Before calculating BMI, the application checks that both values are finite numbers and strictly greater than zero.

The BMI formula is:

```javascript
const bmi = weight / (height * height);
```

The application determines the BMI category using conditional statements.

The categories are:

| BMI                    | Category      |
| ---------------------- | ------------- |
| Less than 18.5         | Underweight   |
| 18.5 to less than 24.9 | Normal weight |
| 25 to less than 29.9   | Overweight    |
| 30 or higher           | Obese         |

**Screenshot: BMI Calculation Code**



## 8. User Interface and CSS Styling

I created a separate CSS file to improve the appearance of the application.

The design includes:

- A dark gradient background.
- A white calculator card.
- Styled input fields.
- A blue calculation button.
- Responsive layout for mobile devices.
- Different colors for BMI categories.

**Screenshot: CSS Styling**



## 9. Testing the Application

I tested the application using different weight and height values.

| Weight | Height |   BMI | Expected Category |
| -----: | -----: | ----: | ----------------- |
|  50 kg | 1.75 m | 16.33 | Underweight       |
|  70 kg | 1.75 m | 22.86 | Normal weight     |
|  85 kg | 1.75 m | 27.76 | Overweight        |
| 100 kg | 1.75 m | 32.65 | Obese             |

I also tested invalid input values, including zero and negative numbers.

**Screenshot: Normal Weight Result**



**Screenshot: Overweight Result**



**Screenshot: Obese Result**



## 10. How to Run the Project

To run the application locally:

1. Open the project folder in Visual Studio Code.
2. Open the terminal.
3. Install the dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

5. Open the browser and visit:

```text
http://localhost:3000
```

## 11. Conclusion

During this assignment, I learned how to create a basic web server using Node.js and Express.js.

I practiced working with HTTP GET and POST requests, middleware, HTML forms, server-side validation, and BMI calculations.

I also learned how to style a web application using CSS and organize a Node.js project.

This assignment helped me understand the fundamentals of server-side programming and how a client communicates with a server.

---

**Repository:** [(https://github.com/AitemirTheCreator/BMI-Calculator.git)]
