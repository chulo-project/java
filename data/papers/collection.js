// papers/collection.js
PAPERS.push({
  id: 'collection', label: 'Collection', type: 'collection', year: null,
  groups: [
    {
      name: 'Unit 1 — Programming in Java', instruction: 'Practice questions', marks: 5,
      questions: [
        { qn: 1, text: 'What are the uses of final modifier? Explain each use of the modifier with suitable example.' },
        { qn: 2, text: 'What is the difference between final, finally, and finalize keywords in Java?' },
        { qn: 3, text: 'How is exception different from error? Differentiate throws and throw keywords. When is the block finally important?' },
        { qn: 4, text: 'What is package? How can you create your own package in Java? Explain with example.' },
        { qn: 5, text: 'Explain feature of object-oriented programming. Create a class Distance with private variables feet and inches. Use suitable constructor, and methods for adding and comparing two distance objects.' },
        { qn: 6, text: 'Why is multithreading important? Explain thread life cycle with proper state diagram.' },
        { qn: 7, text: 'When thread synchronization is necessary? Explain with suitable example.' },
        { qn: 8, text: 'What is multithreading? How can you create multithreaded program in Java? Explain.' },
        { qn: 9, text: 'Write a java program that writes objects of Employee class in the file named emp.doc. Create Employee class as of your interest.' },
        { qn: 10, text: 'Describe the responsibility of Serializable interface. Write a program to read an input string from the user and write the vowels in VOWEL.TXT and consonants in CONSONANT.TXT.' },
        { qn: 11, text: 'A non-empty array A of length n is called an array of all possibilities if it contains all numbers between 0 and A.length-1 inclusive. Write a method named isAllPossibilities that accepts an integer array and returns 1 if valid, otherwise 0.' },
        { qn: 12, text: 'An array with an odd number of elements is said to be centered if all elements (except the middle one) are strictly greater than the value of the middle element. Write a function isCentered that accepts an integer array and returns 1 if centered, otherwise 0.' }
      ]
    },
    {
      name: 'Unit 2 — Swing GUI', instruction: 'Practice questions', marks: 5,
      questions: [
        { qn: 13, text: 'What are the tasks of sliders and scroll pane? Explain any four types of layout manager.' },
        { qn: 14, text: 'What are layout managers? Explain GridBag layout with suitable example.' },
        { qn: 15, text: 'Explain flow layout manager with suitable constructors and demonstrate it by using suitable java code.' },
        { qn: 16, text: 'What is grid layout? Compare grid layout with grid bag layout.' },
        { qn: 17, text: 'Why do we need swing components? Explain the uses of check boxes and radio buttons in GUI programming.' },
        { qn: 18, text: 'Write a program to create a form with employee id, name, salary fields and two buttons add and cancel using appropriate components.' },
        { qn: 19, text: 'Design a simple form that takes name, password, hobbies and gender as input.' },
        { qn: 20, text: 'Write a program to create a menu named "File" with menu items "New," "Save," and "Exit".' },
        { qn: 21, text: 'When do we need an internal frame? How do you create a table using Swing?' },
        { qn: 22, text: 'Compare AWT with Swing. Write a GUI program to find sum and difference of two numbers using mouse press and release events.' },
        { qn: 23, text: 'Using swing components, design a form with three buttons RED, BLUE, GREEN and handle the event such that clicking changes button color to match its caption.' }
      ]
    },
    {
      name: 'Unit 3 — Event Handling', instruction: 'Practice questions', marks: 5,
      questions: [
        { qn: 24, text: 'Define event delegation model. Why do we need adapter class in event handling?' },
        { qn: 25, text: 'What is an adapter class? Explain advantages of adapter classes over listener interfaces with suitable examples.' },
        { qn: 26, text: 'Why do we need event handling? Explain the use of action event with example.' },
        { qn: 27, text: 'What is the use of action command in event handling? Explain with example.' },
        { qn: 28, text: 'How can we use listener interface to handle events? Compare listener interface with adapter class.' },
        { qn: 29, text: 'Write a java program to create login form with user id, password, ok and cancel button. Handle key events such that pressing l performs login and pressing c clears text boxes.' },
        { qn: 30, text: 'What is the task of the Listener interface? Describe any two types of events.' }
      ]
    },
    {
      name: 'Unit 4 — Database Connectivity', instruction: 'Practice questions', marks: 5,
      questions: [
        { qn: 31, text: 'Explain JDBC driver types. What is scrollable result set?' },
        { qn: 32, text: 'What is a prepared statement? When is it useful? Explain its use with suitable java code.' },
        { qn: 33, text: 'What is row set? Explain cached row set in detail.' },
        { qn: 34, text: 'What do you mean by SQL escape? Describe about scrollable and updateable result sets.' },
        { qn: 35, text: 'What causes SQL exception? How it can be handled? Explain with example.' },
        { qn: 36, text: 'Describe the role of Result Sets. Assume a table MOVIE(id, title, genre). Using JDBC, add records and update using prepared statement.' },
        { qn: 37, text: 'Suppose 9 integers are written in a file named "magic.txt" in 3×3 arrangement. Write a program to check whether it forms a magic square.' }
      ]
    },
    {
      name: 'Unit 5 — Network Programming', instruction: 'Practice questions', marks: 5,
      questions: [
        { qn: 38, text: 'Write the steps for writing client and server programs using TCP with a suitable example.' },
        { qn: 39, text: 'Write a TCP client-server system where client sends two integers and server returns the greatest among them.' },
        { qn: 40, text: 'Write a java program using TCP such that client sends a number to server and displays its factorial.' },
        { qn: 41, text: 'Write a socket program for a file server that makes a collection of files available for transmission to clients using GET command.' },
        { qn: 42, text: 'What is Java Mail API? How can you use this API to send email messages?' }
      ]
    },
    {
      name: 'Unit 6 — JavaFX', instruction: 'Practice questions', marks: 5,
      questions: [
        { qn: 43, text: 'What is JavaFX? How it is different from Swing. Write a JavaFX program to create a form to read two numbers and display their sum on button click.' },
        { qn: 44, text: 'Compare JavaFX with Swing. Explain HBox and VBox layouts of JavaFX.' },
        { qn: 45, text: 'What is JavaFX? Compare it with Swing. Explain FlowPane layout of JavaFX.' },
        { qn: 46, text: 'Write a JavaFX application with components arranged in VBox or HBox layout.' },
        { qn: 47, text: 'How JavaFX differs from Swing? Explain steps of creating GUI using JavaFX.' },
        { qn: 48, text: 'How does JavaFX hyperlink control format text that functions as button? Illustrate with an example.' }
      ]
    },
    {
      name: 'Unit 7 — Servlets & JSP', instruction: 'Practice questions', marks: 5,
      questions: [
        { qn: 49, text: 'Explain life-cycle of servlet in detail. Create a simple servlet that reads and displays data from HTML form.' },
        { qn: 50, text: 'What is Servlet? Create an application where an HTML form saves company records to database.' },
        { qn: 51, text: 'How does JSP differ from Servlet? How do you create and read cookies and sessions using JSP?' },
        { qn: 52, text: 'Compare JSP with servlet. What are different implicit objects in JSP?' },
        { qn: 53, text: 'Discuss various scopes of JSP objects. Create a JSP file that calculates simple interest from HTML form.' },
        { qn: 54, text: 'Define JSP. Create a HTML file with two text fields for first name and last name. Create a JSP file that reads and displays full name.' },
        { qn: 55, text: 'What is servlet? Write a simple JSP file to display "Tribhuvan University" five times.' },
        { qn: 56, text: 'What are different ways of writing servlet programs? Write a sample Servlet program.' },
        { qn: 57, text: 'Write a program in JSP to display the string taken in one page in another page.' }
      ]
    },
    {
      name: 'Unit 8 — RMI & CORBA', instruction: 'Practice questions', marks: 5,
      questions: [
        { qn: 58, text: 'What is RMI? Discuss stub and skeleton. Explain its role in creating distributed applications.' },
        { qn: 59, text: 'What is the significance of stub and skeleton in RMI? Create a RMI application for factorial calculation.' },
        { qn: 60, text: 'Explain RMI architecture layers in detail. Write a Java program using RMI to find product of two numbers.' },
        { qn: 61, text: 'List the steps to create an RMI application. Differentiate between RMI and CORBA.' },
        { qn: 62, text: 'Why CORBA is important? Compare CORBA with RMI.' },
        { qn: 63, text: 'How do you write an IDL file and generate the stub and skeleton code for CORBA implementation?' }
      ]
    }
  ]
});
