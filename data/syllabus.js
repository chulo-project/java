// ============================================================
// SYLLABUS.JS — Course info + Syllabus structure
// ============================================================

const COURSE = {
  code: 'CSC409',
  title: 'Advanced Java Programming',
  semester: 'VII',
  university: 'Tribhuvan University',
  institute: 'Institute of Science and Technology',
  program: 'BSc CSIT',
  fullMarks: '60 + 20 + 20',
  passMarks: '24 + 8 + 8',
  creditHours: 3,
  nature: 'Theory + Lab'
};

const SYLLABUS = [
  {
    id: 1, title: 'Programming in Java', hours: 8, icon: '☕',
    sections: [
      { id: '1.1', title: 'Java Architecture & Basics', topics: ['Java Architecture', 'Java Buzzwords', 'Path and ClassPath variables', 'Sample Java Program', 'Compiling and Running Java Programs'] },
      { id: '1.2', title: 'OOP Concepts', topics: ['Arrays', 'for each loop', 'Class and Object', 'Overloading', 'Access Privileges', 'Interface', 'Inner Class', 'Final and Static Modifiers', 'Packages', 'Inheritance', 'Overriding'] },
      { id: '1.3', title: 'Handling Exceptions', topics: ['Try', 'Catch', 'Finally', 'Throws and Throw keywords', 'Creating Exception Class'] },
      { id: '1.4', title: 'Concurrency', topics: ['Introduction to Threads', 'Thread States', 'Writing Multithreaded Programs', 'Thread Properties', 'Thread Synchronization', 'Thread Priorities'] },
      { id: '1.5', title: 'Working with Files', topics: ['Byte Stream Classes', 'Character Stream Classes', 'Random Access File', 'Reading and Writing Objects', 'Serializable Interface'] }
    ]
  },
  {
    id: 2, title: 'User Interface Components with Swing', hours: 10, icon: '🖼️',
    sections: [
      { id: '2.1', title: 'Introduction to Swing', topics: ['Concept of AWT', 'AWT vs Swing', 'Java Applets', 'Applet Life Cycle', 'Swing Class Hierarchy', 'Component and Containers'] },
      { id: '2.2', title: 'Layout Management', topics: ['No Layout', 'Flow Layout', 'Border Layout', 'Grid Layout', 'GridBag Layout', 'Group Layout'] },
      { id: '2.3', title: 'GUI Controls', topics: ['Text Fields', 'Password Fields', 'Text Areas', 'Scroll Pane', 'Labels', 'Check Boxes', 'Radio Buttons', 'Borders', 'Combo Boxes', 'Sliders'] },
      { id: '2.4', title: 'Menus & Toolbars', topics: ['Menu', 'Menu Item', 'Icons in Menu Items', 'Check Box and Radio Buttons in Menu Items', 'Pop-up Menus', 'Keyboard Mnemonics and Accelerators', 'Enabling and Disabling Menu Items', 'Toolbars', 'Tooltips'] },
      { id: '2.5', title: 'Dialogs & Advanced', topics: ['Option Dialogs', 'Creating Dialogs', 'File Choosers', 'Color Choosers', 'Internal Frames', 'Frames', 'Tables', 'Trees'] }
    ]
  },
  {
    id: 3, title: 'Event Handling', hours: 4, icon: '🎯',
    sections: [
      { id: '3.1', title: 'Event Handling Concepts', topics: ['Event Handling Concept', 'Event Delegation Model', 'Listener Interfaces', 'Using Action Commands', 'Adapter Classes'] },
      { id: '3.2', title: 'Handling Events', topics: ['Action Events', 'Key Events', 'Focus Events', 'Mouse Events', 'Window Events', 'Item Events'] }
    ]
  },
  {
    id: 4, title: 'Database Connectivity', hours: 4, icon: '🗄️',
    sections: [
      { id: '4.1', title: 'JDBC Fundamentals', topics: ['JDBC Architecture', 'JDBC Driver Types', 'JDBC Configuration', 'Managing Connections', 'Statements', 'Result Set', 'SQL Exceptions'] },
      { id: '4.2', title: 'Advanced JDBC', topics: ['DDL and DML Operations', 'Prepared Statements', 'Multiple Results', 'Scrollable Result Sets', 'Updateable Result Sets', 'Row Sets and Cached Row Sets', 'Transactions', 'SQL Escapes'] }
    ]
  },
  {
    id: 5, title: 'Network Programming', hours: 5, icon: '🌐',
    sections: [
      { id: '5.1', title: 'Network Basics', topics: ['TCP Protocol', 'UDP Protocol', 'Ports', 'IP Address', 'Network Classes in JDK'] },
      { id: '5.2', title: 'Socket Programming', topics: ['Socket programming using TCP', 'Socket programming using UDP', 'Working with URLs', 'Working with URL Connection Class'] },
      { id: '5.3', title: 'Java Mail API', topics: ['Java Mail API', 'Sending Email', 'Receiving Email'] }
    ]
  },
  {
    id: 6, title: 'GUI with JavaFX', hours: 3, icon: '🎨',
    sections: [
      { id: '6.1', title: 'JavaFX Fundamentals', topics: ['Introduction to JavaFX', 'JavaFX vs Swing', 'FlowPane', 'BorderPane', 'HBox', 'VBox', 'GridPane'] },
      { id: '6.2', title: 'JavaFX UI Controls', topics: ['Label', 'TextField', 'Button', 'RadioButton', 'CheckBox', 'Hyperlink', 'Menu', 'Tooltip', 'FileChooser'] }
    ]
  },
  {
    id: 7, title: 'Servlets and Java Server Pages', hours: 8, icon: '🌍',
    sections: [
      { id: '7.1', title: 'Servlets', topics: ['Web Container', 'Introduction to Servlets', 'Life cycle of Servlets', 'Servlet APIs', 'Writing Servlet Programs', 'Reading Form Parameters', 'Processing Forms', 'GET / POST Request', 'Database Access with Servlets', 'Handling Cookies and Session'] },
      { id: '7.2', title: 'Java Server Pages', topics: ['Servlet vs JSP', 'JSP Access Model', 'JSP Syntax (Directives, Declarations, Expressions, Scriptlets, Comments)', 'JSP Implicit Objects', 'Object Scope', 'Processing Forms with JSP', 'Database Access with JSP'] },
      { id: '7.3', title: 'Web Frameworks', topics: ['Introduction to Java Web Frameworks'] }
    ]
  },
  {
    id: 8, title: 'RMI and CORBA', hours: 3, icon: '🔗',
    sections: [
      { id: '8.1', title: 'Remote Method Invocation', topics: ['Introduction to RMI', 'Architecture of RMI', 'Stub and Skeleton', 'Creating RMI Applications', 'Executing RMI Applications'] },
      { id: '8.2', title: 'CORBA', topics: ['Introduction to CORBA', 'RMI vs CORBA', 'Architecture of CORBA', 'IDL (Interface Definition Language)', 'Simple CORBA Program'] }
    ]
  }
];

// ── Papers array — populated by papers/*.js modules ───────
const PAPERS = [];
