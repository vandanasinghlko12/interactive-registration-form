# About this Project
JavaScript

## Author
Vandana Singh

# How to Run the Project:
* Clone this repository to your local machine.
* git clone <https://github.com/vandanasinghlko12/interactive-registration-form.git>
* Open the project folder in Visual Studio Code.
* Use live server it will open the page in the default browser.

# Reflection Questions
## How did event.preventDefault() help in handling form submission?

event.preventDefault() helped me stop the browser's default form submission behavior and prevented the page from automatically refreshing. This allowed me to validate the user's input using JavaScript, check whether the passwords matched, and save the username to localStorage only when all validation conditions were satisfied.

## What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?
HTML5 validation uses built-in attributes such as required, minlength, type, and pattern to validate user input. JavaScript-based validation provides more flexibility by allowing custom error messages, real-time validation, and complex checks such as comparing passwords. I used both because HTML5 handles basic validation while JavaScript provides additional control and improves the user experience.

## Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?
I used localStorage.setItem() to save the username after successful form validation and localStorage.getItem() to retrieve it when the page loads. I used the DOMContentLoaded event to automatically prefill the username input when the user refreshes the page.One limitation of localStorage is that data is stored in the browser without automatic encryption. It can also be accessed by JavaScript running on the same website, making it vulnerable to attacks such as XSS. Therefore, sensitive information such as passwords should never be stored in localStorage.

## Describe a challenge you faced in implementing the real-time validation and how you solved it.
Challenge I faced was understanding how to use the Constraint Validation API to check user input and display appropriate error messages. I had to understand how properties like valueMissing, tooShort, and typeMismatch work. I solved this by checking each validation condition using JavaScript if/else statements and displaying the corresponding error messages. 

## How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?
I used JavaScript blur event listeners to display custom error messages when the user moved away from an input field. I used if/else conditions and the Constraint Validation API properties, such as valueMissing, typeMismatch, and tooShort, to identify errors. I displayed specific messages in the corresponding error message spans and cleared them when the input was valid. For the confirm password field, I also compared the password values to check whether they matched.