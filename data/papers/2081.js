// papers/2081.js
PAPERS.push({
  id: '2081', label: '2081', type: 'exam', year: 2081,
  groups: [
    {
      name: 'Group A', instruction: 'Attempt any TWO questions', marks: 10,
      questions: [
        { qn: 1, text: 'What is the task of the Listener interface? Write a socket program for a file server that makes a collection of files available for transmission to clients. When a client connects to the server, the server first reads a one-line command from the client. The command string can be of the form "GET <filename>". The server checks whether the requested file actually exists. If so, it first sends the word "OK" as a message to the client. Then it sends the contents of the file and closes the connection. Otherwise, it sends "ERROR" to the client and closes the connection.' },
        { qn: 2, text: 'Differentiate between path and class path in Java. When do you prefer anonymous inner class? Consider a program with inner class A containing class B with a test() method that prints even numbers from 0 to 100. Name the class files created after compiling. Rewrite the program using for loop.' },
        { qn: 3, text: 'What are the tasks of sliders and scroll pane? Explain any four types of layout manager.' }
      ]
    },
    {
      name: 'Group B', instruction: 'Attempt any EIGHT questions', marks: 5,
      questions: [
        { qn: 4, text: 'How does JavaFX hyperlink control format text that functions as button? Illustrate with an example.' },
        { qn: 5, text: 'Describe any two types of events.' },
        { qn: 6, text: 'How do you write an IDL file and generate the stub and skeleton code for CORBA implementation? Explain.' },
        { qn: 7, text: 'Design a simple form that takes name, password, hobbies and gender as input.' },
        { qn: 8, text: 'Assume that a text file named "ONE.TXT" contains a paragraph of text. Write a program to copy the word that starts with vowel from "ONE.TXT" to another file "TWO.TXT".' },
        { qn: 9, text: 'What do you mean by SQL escape? Describe about scrollable and updateable result sets.' },
        { qn: 10, text: 'Explain the life cycle of servlets.' },
        { qn: 11, text: 'Write a program in JSP to display the string taken in one page in another page.' },
        { qn: 12, text: 'How do you insert pop-up menu? Distinguish between GET and POST request.' }
      ]
    }
  ]
});
