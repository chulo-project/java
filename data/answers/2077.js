// data/answers/2077.js
// Professional, comprehensive answers for 2077 Board Exam

ANSWERS['2077-q1'] = `<h4>Significance of Stub and Skeleton in RMI</h4>
<p>In Java RMI (Remote Method Invocation), the <strong>Stub</strong> and <strong>Skeleton</strong> act as proxy objects that handle the complex network communication between a distributed client and server.</p>
<ul>
    <li><strong>Stub (Client-Side Proxy):</strong> It resides on the client machine. When a client invokes a remote method, the stub intercepts the call, <em>marshals</em> (serializes) the method name and parameters into a network packet, and transmits it to the server.</li>
    <li><strong>Skeleton (Server-Side Proxy):</strong> It resides on the server machine. It receives the packet from the stub, <em>unmarshals</em> (deserializes) the data, invokes the actual method on the physical remote object, marshals the returned result, and sends it back across the network to the stub.</li>
</ul>

<h4>RMI Application for Factorial Computation</h4>
<p>Below is the complete, step-by-step implementation for the described problem.</p>

<pre>// ── Step 1: Define the Remote Interface ──
// The interface MUST extend java.rmi.Remote and all methods must throw RemoteException
import java.rmi.Remote;
import java.rmi.RemoteException;

public interface FactorialService extends Remote {
    long calculateFactorial(int number) throws RemoteException;
}

// ── Step 2: Implement the Remote Interface ──
// The class MUST extend UnicastRemoteObject to be exported correctly
import java.rmi.server.UnicastRemoteObject;
import java.rmi.RemoteException;

public class FactorialServiceImpl extends UnicastRemoteObject implements FactorialService {
    
    // Required constructor throwing RemoteException
    protected FactorialServiceImpl() throws RemoteException {
        super();
    }
    
    @Override
    public long calculateFactorial(int n) throws RemoteException {
        long result = 1;
        for (int i = 1; i <= n; i++) {
            result *= i;
        }
        return result;
    }
}

// ── Step 3: Create the Server Application ──
import java.rmi.registry.LocateRegistry;
import java.rmi.registry.Registry;

public class RMIServer {
    public static void main(String[] args) {
        try {
            // Instantiate the implementation object
            FactorialService service = new FactorialServiceImpl();
            
            // Create the RMI registry locally on standard port 1099
            Registry registry = LocateRegistry.createRegistry(1099);
            
            // Bind the remote object to the registry with a registered name
            registry.rebind("MathEngine", service);
            
            System.out.println("Factorial Server is active and awaiting requests...");
            
        } catch (Exception e) {
            System.err.println("Server exception: " + e.getMessage());
        }
    }
}

// ── Step 4: Create the Client Application ──
import java.rmi.registry.LocateRegistry;
import java.rmi.registry.Registry;

public class RMIClient {
    public static void main(String[] args) {
        try {
            // Locate the registry running on localhost at port 1099
            Registry registry = LocateRegistry.getRegistry("localhost", 1099);
            
            // Look up the remote object by its registered name and cast it
            FactorialService service = (FactorialService) registry.lookup("MathEngine");
            
            // Invoke the method exactly like a local object call
            int sendValue = 5;
            long response = service.calculateFactorial(sendValue);
            
            System.out.println("The factorial of " + sendValue + " is: " + response);
            
        } catch (Exception e) {
            System.err.println("Client exception: " + e.getMessage());
        }
    }
}</pre>`;

ANSWERS['2077-q2'] = `<h4>Movie Rental System Input Architecture</h4>
<p>This implementation provides a clean Java Swing GUI application connected to a JDBC backend. It safely extracts user input and executes an SQL <code>PreparedStatement</code> to insert the data into the <strong>MRS</strong> schema.</p>

<pre>import javax.swing.*;
import java.awt.*;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

public class MovieRegistrationForm extends JFrame {
    
    // UI Field Declarations
    private JTextField txtId, txtTitle, txtGenre, txtLanguage, txtLength;
    private JButton btnSubmit;
    
    public MovieRegistrationForm() {
        super("MRS - Movie Entry Module");
        
        // Setting up a standard 5-row, 2-column grid structure
        setLayout(new GridLayout(6, 2, 10, 10));
        
        // Initializing input fields
        txtId = new JTextField();
        txtTitle = new JTextField();
        txtGenre = new JTextField();
        txtLanguage = new JTextField();
        txtLength = new JTextField();
        btnSubmit = new JButton("OK");
        
        // Adding labels and components to the form
        add(new JLabel("  Movie ID:")); add(txtId);
        add(new JLabel("  Movie Title:")); add(txtTitle);
        add(new JLabel("  Genre:")); add(txtGenre);
        add(new JLabel("  Language:")); add(txtLanguage);
        add(new JLabel("  Length (Minutes):")); add(txtLength);
        add(new JLabel("")); // Empty placeholder cell
        add(btnSubmit);
        
        // Action Event for Database Insertion
        btnSubmit.addActionListener(e -> insertMovieRecord());
        
        // Frame Configurations
        setSize(400, 300);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
    }
    
    /**
     * Extracts text fields and triggers an SQL INSERT block securely.
     */
    private void insertMovieRecord() {
        String dbUrl = "jdbc:mysql://localhost:3306/MRS";
        String usr = "root", pwd = "admin";
        
        String sqlQuery = "INSERT INTO Movie (id, Title, Genre, Language, Length) VALUES (?, ?, ?, ?, ?)";
        
        // Secure Try-With-Resources block handles connection termination automatically
        try (Connection con = DriverManager.getConnection(dbUrl, usr, pwd);
             PreparedStatement pst = con.prepareStatement(sqlQuery)) {
            
            // Parsing strings securely avoiding SQL injection vectors
            pst.setInt(1, Integer.parseInt(txtId.getText()));
            pst.setString(2, txtTitle.getText());
            pst.setString(3, txtGenre.getText());
            pst.setString(4, txtLanguage.getText());
            pst.setInt(5, Integer.parseInt(txtLength.getText()));
            
            int status = pst.executeUpdate();
            
            if (status > 0) {
                JOptionPane.showMessageDialog(this, "Movie Saved Successfully into MRS Schema.");
                // Clearing inputs
                txtId.setText(""); txtTitle.setText(""); txtGenre.setText("");
                txtLanguage.setText(""); txtLength.setText("");
            }
            
        } catch (Exception ex) {
            JOptionPane.showMessageDialog(this, "Database Error: " + ex.getMessage(), "Error", JOptionPane.ERROR_MESSAGE);
        }
    }
    
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new MovieRegistrationForm().setVisible(true));
    }
}</pre>`;

ANSWERS['2077-q3'] = `<h4>The Serializable Interface</h4>
<p>The <code>java.io.Serializable</code> interface is a fundamental <strong>marker interface</strong> (meaning it contains absolutely zero methods or fields). Its exclusive purpose is to flag a class for the Java Virtual Machine. When a class implements this interface, it grants the JVM the permission to accurately convert instances of that class into a byte stream. This stream can then be saved persistently onto a hard drive or sent across network sockets (crucial for File IO and RMI).</p>

<h4>Character Extraction and File Streaming Program</h4>
<pre>import java.io.*;
import java.util.Scanner;

public class StringExtractor {
    public static void main(String[] args) {
        Scanner userInput = new Scanner(System.in);
        
        System.out.print("Provide a string to analyze: ");
        String text = userInput.nextLine();
        
        // Safely initiating IO Streams
        try (FileWriter vowelStream = new FileWriter("VOWEL.TXT");
             FileWriter consStream = new FileWriter("CONSONANT.TXT")) {
             
            for (int i = 0; i < text.length(); i++) {
                char ch = text.charAt(i);
                
                // Ignoring spaces and digits
                if (Character.isLetter(ch)) {
                    char lc = Character.toLowerCase(ch);
                    
                    // Route vowels and consonants appropriately
                    if (lc == 'a' || lc == 'e' || lc == 'i' || lc == 'o' || lc == 'u') {
                        vowelStream.write(ch);
                    } else {
                        consStream.write(ch);
                    }
                }
            }
            
            System.out.println("Extraction completely successful. Data archived locally.");
            
        } catch (IOException e) {
            System.err.println("Critical File Failure: " + e.getMessage());
        }
    }
}</pre>`;

ANSWERS['2077-q4'] = `<h4>Mathematical Array Analysis: 'All Possibilities'</h4>
<p>An array is an "array of all possibilities" if it strictly contains all integers from <code style="color:var(--accent);">0</code> up to <code style="color:var(--accent);">A.length - 1</code> without any omissions.</p>

<pre>/**
 * Method determining the All-Possibility status of a dimensional matrix.
 * @param array The numerical array mapped.
 * @return 1 (True status) or 0 (False status).
 */
public static int isAllPossibilities(int[] array) {
    // A null array or completely empty array cannot contain all bounds correctly
    if (array == null || array.length == 0) {
        return 0;
    }
    
    int len = array.length;
    
    // We must verify that EVERY number from 0 to (len - 1) exists in the array
    for (int targetValue = 0; targetValue < len; targetValue++) {
        boolean matchFound = false;
        
        // Scan the entire array searching for the targetValue
        for (int i = 0; i < len; i++) {
            if (array[i] == targetValue) {
                matchFound = true;
                break; // Target acquired, stop searching for this specific value
            }
        }
        
        // If an iteration completes and the targetValue was never found,
        // it violates the primary condition. Decline entirely.
        if (!matchFound) {
            return 0; 
        }
    }
    
    return 1; // Array has mathematically satisfied all metrics gracefully.
}

/* 
 * Example Execution Sets:
 * {1, 2, 0, 3} -> len = 4. Contains 0, 1, 2, 3. RETURN 1.
 * {3, 2, 1, 0} -> len = 4. Contains 0, 1, 2, 3. RETURN 1.
 * {1, 2, 4, 3} -> len = 4. Missing 0. RETURN 0.
 */</pre>`;

ANSWERS['2077-q5'] = `<h4>The Event Delegation Model</h4>
<p>The <strong>Event Delegation Model</strong> is standard architecture defining how Java handles GUI interactions. It explicitly segregates event generation logic from event handling logic. The model relies strictly on three internal actors:</p>
<ol>
    <li><strong>Event Source:</strong> The physical UI component (like a JButton) that detects user action and generates an Event Object.</li>
    <li><strong>Event Object:</strong> A package describing context (e.g., coordinates, timestamps, triggering component).</li>
    <li><strong>Event Listener:</strong> A secondary receiver module strictly registered to the Source that catches the Event Object and executes developer code.</li>
</ol>
<p><em>In summary: The button "delegates" the processing responsibility exactly to an external listener class rather than handling it itself.</em></p>

<h4>The Utilitarian Need for Adapter Classes</h4>
<p>Often, Listener interfaces define multiple abstract methods (e.g., <code>MouseListener</code> forces you to override 5 distinct methods: mouseClicked, mouseEntered, mouseExited, mousePressed, mouseReleased). If a developer only needs to capture a "Click", they are still fundamentally forced to implement the other four methods as empty bodies just to satisfy the compiler.</p>
<p><strong>Adapter Classes</strong> (like <code>MouseAdapter</code> or <code>KeyAdapter</code>) solve this limitation. They are pre-defined abstract classes that provide empty implementations for all methods in a particular interface. A developer can extend the convenient Adapter class and selectively override <em>only</em> the single specific method they desire, creating much cleaner and heavily optimized source code.</p>`;

ANSWERS['2077-q6'] = `<h4>The Critical Task of Layout Managers</h4>
<p>When engineering graphical interfaces, a <strong>Layout Manager</strong> governs the architectural placement and dimensional sizing of UI components inside containers seamlessly. Instead of manually predicting pixel (X/Y) boundaries—which shatter heavily when users alter monitor resolutions or physically resize the frame window—a Layout Manager performs automatic geometric calculations. It computes gaps, stretching constraints, and alignments dynamically globally.</p>

<h4>Default Layout Managers in Java Swing</h4>
<table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Container Type</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Assigned Default Layout Engine</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Behavior Abstract</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><code>JFrame</code> & <code>JDialog</code></td>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>BorderLayout</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Shatters the container natively into five strict directional zones (North, South, East, West, Center). Appending without a designated region drops the element securely into Center.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><code>JPanel</code> & <code>Applet</code></td>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>FlowLayout</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Aligns elements fluidly left-to-right (similar to a standard text document). When bounds are struck, it correctly wraps contents entirely down to the next logical row.</td>
  </tr>
</table>`;

ANSWERS['2077-q7'] = `<h4>Mandatory Resource Finalization (` + '`' + `finally` + '`' + ` block)</h4>
<p>The <code>finally</code> block within a try-catch architecture represents the absolute "guaranteed execution zone." It is essentially <strong>mandatory</strong> to deploy when a program allocates limited and precious external system resources like Network Sockets, Database Connection Handlers, or File Data Streams.</p>

<p>Because external I/O hardware throws exceptions unpredictably natively cleanly (such as a database crashing mid-query), if an error happens, execution abruptly halts and skips standard code below it. Utilizing <code>finally</code> ensures that regardless of whether a perfect success occurred, an error triggered, or a <code>return</code> statement was encountered mid-block, the required hardware cleanup routines strictly execute.</p>

<h4>Execution Target Scenario: Database Deallocation</h4>
<pre>import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class ResourceProtector {
    public void fetchData() {
        Connection systemLink = null;
        
        try {
            // Initiating expensive external resource
            systemLink = DriverManager.getConnection("jdbc:mysql://localhost/DB", "root", "dev");
            
            // Critical Exception triggered midway! 
            // Control completely aborts here immediately and routes heavily to catch block.
            int numericFailure = 100 / 0; 
            
        } catch (Exception ex) {
            System.err.println("Database Process Failed: " + ex.getMessage());
            
        } finally {
            // Execution strictly arrives here regardless of the previous arithmetic disaster.
            // This is mandatory to prevent massive memory leaks.
            try {
                if (systemLink != null) {
                    systemLink.close();
                    System.out.println("Hardware resources safely shut down.");
                }
            } catch (SQLException e) { 
                /* Handle shutdown error */ 
            }
        }
    }
}</pre>`;

ANSWERS['2077-q8'] = `<h4>The Java Servlet Lifecycle</h4>
<p>A Web Container (like Apache Tomcat) comprehensively manages the exact lifecycle bounding standard Servlets through three heavily defined interfaces.</p>

<div class="code-comment" style="padding:15px; background:var(--bg-tertiary); border-left:4px solid var(--accent); margin-bottom:15px;">
    <strong>1. Initialization (<code>init</code>)</strong><br>
    The server creates exactly one instance of the servlet and fires the <code>init(ServletConfig config)</code> method one single time throughout the entirety of the program's lifetime. Here, the developer boots up database connection pools or loads configuration XMLs.
</div>

<div class="code-comment" style="padding:15px; background:var(--bg-tertiary); border-left:4px solid var(--accent-secondary, #10b981); margin-bottom:15px;">
    <strong>2. Request Processing (<code>service</code>)</strong><br>
    For every single unique HTTP request received natively by the Tomcat server, it automatically routes the payload directly to the <code>service(HttpServletRequest, HttpServletResponse)</code> method. This method usually parses HTTP context heavily and explicitly routes execution identically to <code>doGet</code> or <code>doPost</code> where the actual business logic sits correctly.
</div>

<div class="code-comment" style="padding:15px; background:var(--bg-tertiary); border-left:4px solid var(--accent); margin-bottom:15px;">
    <strong>3. Destruction (<code>destroy</code>)</strong><br>
    Triggered once strictly directly before the server is forcefully shutdown or the Servlet instances are dropped. Used cleanly to terminate residual TCP streams gracefully completely natively.
</div>`;

ANSWERS['2077-q9'] = `<h4>Task of the Manifest File</h4>
<p>In Java, a JAR (Java Archive) file is essentially a ZIP bundle packaging multiple <code>.class</code> files and assets. However, without a Manifest File (<code>META-INF/MANIFEST.MF</code>), the operating system cannot know which class is the correct starting point (the one containing the <code>main</code> method). The primary task of a manifest is providing <strong>execution metadata</strong> to the JVM so it can launch the <code>.jar</code> natively via double-click or the <code>java -jar</code> terminal command dynamically. It also manages class path extensions.</p>

<h4>Procedure for Creation & Binding</h4>
<p><strong>Step 1: Write the Manifest</strong><br>
Create a plaintext document named exactly <code>manifest.txt</code> inside your source directory containing the execution pointer securely. <em>(Note: It MUST contain a raw empty newline at the terminal end of the text file)</em>.</p>
<pre>Main-Class: com.school.MainApp
</pre>

<p><strong>Step 2: Compile the Project Source</strong></p>
<pre>$ javac com/school/*.java</pre>

<p><strong>Step 3: Execute the Core Archiver</strong><br>
Construct the JAR file binding the custom manifest explicit coordinates natively.</p>
<pre>$ jar cfm Application.jar manifest.txt com/school/*.class</pre>
<p><em>(Syntax definition: <strong>c</strong>=create, <strong>f</strong>=file output, <strong>m</strong>=manifest input natively).</em> The resulting archive will comfortably execute successfully.</p>`;

ANSWERS['2077-q10'] = `<h4>The Diamond Problem: Banning Class-Based Multiple Inheritance</h4>
<p>Java absolutely prohibits standard classes from inheriting from more than one parent class physically (e.g., <code>class Child extends ParentA, ParentB</code> is banned). This architectural blockade prevents the deadly <strong>Diamond Problem</strong> of ambiguity natively securely.</p>
<p>If ParentA and ParentB both implement a method structurally named <code>printHello()</code>, and the Child inherits both blindly, the JVM's compiler fundamentally crashes because it possesses absolutely no algorithmic way to determine which parent's exact logical variation to run when <code>child.printHello()</code> is triggered.</p>

<pre>// Hypothetical Invalid Java Scenario

class EngineA {
    void displayPower() { System.out.println("Engine A: V6"); }
}

class EngineB {
    void displayPower() { System.out.println("Engine B: V8"); }
}

// BANNED: If this were legal, which string prints when execute() runs?
// class SuperCar extends EngineA, EngineB {
//     void execute() {
//        this.displayPower(); // CRITICAL AMBIGUITY ERROR!
//     }
// }</pre>

<p><em>Note: Java explicitly permits Multiple Inheritance entirely relying upon <strong>Interfaces</strong> because standard interfaces contain empty abstract methods gracefully lacking clashing body blocks.</em></p>`;

ANSWERS['2077-q11'] = `<h4>Processing Forms Architecture utilizing JSP</h4>
<p>To acquire user login authentication credentials securely utilizing JSP technology, developers must program a basic static HTML input form and set the <code>action</code> target directly to a backend analytical JSP document for processing.</p>

<p><strong>1. Form Generation Form (index.html)</strong></p>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;body&gt;
    &lt;h3&gt;System Authentication Node&lt;/h3&gt;
    &lt;form action="validate.jsp" method="POST"&gt;
        
        &lt;label&gt;Server Identity:&lt;/label&gt; 
        &lt;input type="text" name="txt_username" required&gt;&lt;br&gt;&lt;br&gt;
        
        &lt;label&gt;Secret Key:&lt;/label&gt; 
        &lt;input type="password" name="txt_password" required&gt;&lt;br&gt;&lt;br&gt;
        
        &lt;input type="submit" value="Initiate Link"&gt;
    &lt;/form&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>

<p><strong>2. Server-Side JSP Parsing Engine (validate.jsp)</strong></p>
<p>The JSP container provides the implicit <code>request</code> object. Utilizing <code>getParameter("nameField")</code> maps user inputs seamlessly onto backend variables safely.</p>
<pre>&lt;%@ page language="java" contentType="text/html; charset=UTF-8" %&gt;
&lt;html&gt;
  &lt;body&gt;
    &lt;h2&gt;Authorization Evaluation Phase&lt;/h2&gt;
    &lt;%
        // Mapping HTTP strings to backend string safely dynamically 
        String identity = request.getParameter("txt_username");
        String passHash = request.getParameter("txt_password");

        // Basic verification processing block
        if (identity.equals("admin") && passHash.equals("root123")) {
            out.print("&lt;p style='color:green'&gt;Permission Granted.&lt;/p&gt;");
        } else {
            out.print("&lt;p style='color:red'&gt;Permission Strictly Denied. Invalid Matrix.&lt;/p&gt;");
        }
    %&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>`;

ANSWERS['2077-q12'] = `<h4>The Absolute Necessity of Thread Synchronization</h4>
<p>In multithreaded architecture, synchronization is essential because threads sharing process limits concurrently modify raw memory locations uncoordinated. Without synchronization, parallel threads accessing a shared variable (like the balance inside a virtual Bank Account object) intersect overriding computations, causing devastating memory inaccuracies known specifically as <strong>Race Conditions</strong>.</p>

<p><strong>Core Descriptions:</strong></p>
<ul style="line-height: 1.6;">
    <li><strong>Data Integrity:</strong> Synchronization safely implements "monitor locks" across specific shared instance objects.</li>
    <li><strong>Atomic Control Limits:</strong> It ensures <em>Atomicity</em>, meaning when one thread initiates updating a shared variable, all other threads are queued in a suspended block-state until the exact operation completely finishes safely.</li>
</ul>

<pre>class SharedCounter {
    private int counterState = 0;
    
    // Explicit Synchronization
    // Only EXACTLY one parallel thread may functionally occupy this method 
    public synchronized void incrementSecurely() {
        counterState++;
    }
}</pre>`;

ANSWERS['2077-q13'] = `<h4>Short Notes</h4>

<h5>a) Java Beans and JAR file</h5>
<p>A <strong>Java Bean</strong> is a strictly standardized regular Java core module programmed natively enabling reusability. It is constructed bounded perfectly to strict conventions:</p>
<ol style="margin-top: 5px; margin-bottom: 10px;">
    <li>It must fully implement the <code>Serializable</code> interface.</li>
    <li>It strictly requires a purely empty <em>no-argument</em> logical constructor.</li>
    <li>All core class variables must be explicitly declared <code>private</code>.</li>
    <li>It allows data reads strictly via fully public <code>get()</code> and <code>set()</code> accessor methods.</li>
</ol>
<p>A <strong>JAR file</strong> (Java Archive format) is a ZIP-compatible file standard utilized exclusively for distributing and securely bundling hundreds of compiled <code>.class</code> files and metadata resources into one single executable file.</p>

<h5>b) MVC Design Pattern</h5>
<p>The <strong>Model-View-Controller (MVC)</strong> software design pattern isolates application structural code into distinctly parallel operational realms:</p>
<ul style="line-height: 1.6;">
    <li><strong>Model:</strong> Represents the backend logic, data processing entities, states, and database interactions.</li>
    <li><strong>View:</strong> Completely manages the physical visual interaction GUI effectively (e.g. Swing panels, JavaFX, or Web JSP frontends).</li>
    <li><strong>Controller:</strong> The middleman that coordinates actions. It receives the user input from the View, analyzes it securely, modifies the Model, and dictates what updated View to respond with.</li>
</ul>`;
