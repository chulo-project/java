// data/answers/2079.js
// Professional, comprehensive answers for 2079 Board Exam

ANSWERS['2079-q1'] = `<h4>Features of Object-Oriented Programming (OOP)</h4>
<p>OOP is a powerful programming paradigm organized around software "objects" rather than logic sequences. Its four primary features are:</p>
<ul style="line-height: 1.6;">
  <li><strong>Encapsulation:</strong> The mechanism of bundling variables (data) and the methods acting on that data into a single unit (a class). It heavily restricts direct data access utilizing private modifiers to prevent accidental corruption.</li>
  <li><strong>Inheritance:</strong> Allows a newly created child class to automatically acquire all properties and behaviors of an existing parent class. This completely eliminates code redundancy throughout large projects.</li>
  <li><strong>Polymorphism:</strong> Permits a single method signature to exhibit different behaviors based on the object invoking it. Common implementations include Method Overloading (compile-time) and Method Overriding (runtime).</li>
  <li><strong>Abstraction:</strong> The process of hiding complex internal implementation background details while exposing only the necessary, high-level functionality to the user (achieved via Abstract Classes and Interfaces).</li>
</ul>

<h4>The Distance Computing Application</h4>
<pre>class Distance {
    private int feet;
    private float inches;

    // Default Constructor
    public Distance() { 
        this.feet = 0; 
        this.inches = 0.0f; 
    }

    // Parameterized Constructor
    public Distance(int feet, float inches) { 
        this.feet = feet; 
        this.inches = inches; 
        normalize(); // Prevents having "1 foot, 15 inches"
    }

    // Internal helper adjusting overflow inches into strict feet bounds
    private void normalize() {
        if (this.inches >= 12.0f) {
            this.feet += (int)(this.inches / 12);
            this.inches = this.inches % 12;
        }
    }

    // Adds a secondary Distance object to the current instance
    public Distance add(Distance d) {
        float newInches = this.inches + d.inches;
        int newFeet = this.feet + d.feet;
        return new Distance(newFeet, newInches);
    }

    // Evaluates if the current distance physically exceeds the target distance
    public boolean isGreater(Distance d) {
        // Converting everything into standardized absolute inches for flawless comparison
        float total1 = (this.feet * 12) + this.inches;
        float total2 = (d.feet * 12) + d.inches;
        return total1 > total2;
    }

    public void display() { 
        System.out.println(feet + " feet, " + inches + " inches"); 
    }

    public static void main(String[] args) {
        Distance d1 = new Distance(5, 10.5f);
        Distance d2 = new Distance(3, 4.0f);
        
        System.out.println("Processing System Metrics:");
        Distance combined = d1.add(d2);
        combined.display(); // Yields 9 feet, 2.5 inches
        
        System.out.println("Is Distance-1 longer? " + d1.isGreater(d2));
    }
}</pre>`;

ANSWERS['2079-q2'] = `<h4>The Role of Layout Managers</h4>
<p>A <strong>Layout Manager</strong> is an underlying Java interface assigned to a GUI Container (like a <code>JFrame</code> or <code>JPanel</code>). Its sole responsibility is dynamically calculating the X/Y positions and physical sizes of all interface components embedded within it. This guarantees that standard buttons and text fields look mathematically perfect regardless of whether the user expands the window or runs the application on a completely different Operating System.</p>

<p><strong>Two Core Layout Managers:</strong></p>
<ul style="line-height: 1.6;">
  <li><strong>FlowLayout:</strong> The default manager for standard Panels. It arranges components sequentially from left to right. Once the horizontal window boundary is exhausted, it fluidly wraps the next component onto a brand new line visually.</li>
  <li><strong>GridLayout:</strong> Fractures the container logically into a rigid matrix comprised of equal-sized rows and columns. Added elements stretch aggressively to fill their entire designated grid cell.</li>
</ul>

<h4>Interactive Hello World GUI</h4>
<pre>import javax.swing.*;
import java.awt.FlowLayout;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class HelloApplication extends JFrame {
    
    public HelloApplication() {
        setTitle("System Greeter");
        setSize(320, 150);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        
        // Constructing FlowLayout to stack items side-by-side cleanly
        setLayout(new FlowLayout(FlowLayout.CENTER, 15, 25));
        
        JTextField displayBox = new JTextField(15);
        displayBox.setEditable(false);
        
        JButton executionButton = new JButton("Execute");
        
        // Implementing standard Event Handling mapping actions to the text field
        executionButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                displayBox.setText("Hello World");
            }
        });
        
        add(executionButton);
        add(displayBox);
        
        setLocationRelativeTo(null); 
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new HelloApplication().setVisible(true));
    }
}</pre>`;

ANSWERS['2079-q3'] = `<h4>Java Server Pages (JSP) Technology</h4>
<p><strong>JSP</strong> is a prominent server-side framework allowing software developers to engineer dynamic HTML web pages using embedded Java segments. While standard Servlets require manipulating heavy <code>PrintWriter</code> streams manually injecting HTML string literals, JSP completely reverses this model: it allows you to write natural HTML structure while effortlessly injecting targeted Java variables via distinct <code>&lt;% %&gt;</code> scriptlet tags.</p>

<h4>Full Name Extraction Form</h4>

<p><strong>1. HTML Frontend Interface (index.html)</strong></p>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
    &lt;h3&gt;Identity Processing Form&lt;/h3&gt;
    &lt;form action="processor.jsp" method="POST"&gt;
        &lt;label&gt;First Name:&lt;/label&gt;
        &lt;input type="text" name="txtFirst" required&gt;&lt;br&gt;&lt;br&gt;
        
        &lt;label&gt;Last Name:&lt;/label&gt;
        &lt;input type="text" name="txtLast" required&gt;&lt;br&gt;&lt;br&gt;
        
        &lt;input type="submit" value="Generate Identity"&gt;
    &lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>

<p><strong>2. JSP Backend Engine (processor.jsp)</strong></p>
<pre>&lt;%@ page language="java" contentType="text/html; charset=UTF-8" %&gt;
&lt;html&gt;
&lt;body&gt;
    &lt;h2&gt;Authorization Results&lt;/h2&gt;
    
    &lt;!-- Intercepting the HTTP payload dynamically --&gt;
    &lt;%
        // The 'request' object is natively accessible unconditionally inside JSP
        String firstName = request.getParameter("txtFirst");
        String lastName = request.getParameter("txtLast");
        
        String unifiedName = firstName + " " + lastName;
    %&gt;
    
    &lt;!-- Employing an Expression Tag perfectly rendering variables over DOM elements --&gt;
    &lt;p&gt;Recognized Account: &lt;strong&gt;&lt;%= unifiedName %&gt;&lt;/strong&gt;&lt;/p&gt;
    
&lt;/body&gt;
&lt;/html&gt;</pre>`;

ANSWERS['2079-q4'] = `<h4>Multithreading Overview</h4>
<p><strong>Multithreading</strong> represents a distinct processing architecture permitting a solitary application to execute multiple independent operation pathways (Threads) simultaneously. This enables complex graphical software to smoothly process massive background database queries precisely without physically locking or freezing the interactive user interface.</p>

<h4>Thread Initialization Methodologies</h4>

<div style="display: flex; gap: 20px; flex-wrap: wrap; margin-top: 10px;">
  <div style="flex: 1; min-width: 250px; background: var(--bg-tertiary); padding: 15px; border-radius: var(--radius-sm); border-top: 3px solid var(--accent);">
    <strong>Method 1: Extending the <code>Thread</code> Class</strong>
    <p>Provides a direct overriding mechanism. However, as Java explicitly forbids multiple inheritance, the class is permanently blocked from extending any other software component.</p>
    <pre>class AudioEngine extends Thread {
    @Override
    public void run() {
        System.out.println("Processing MP3 Audio asynchronously...");
    }
}

// Execution allocation
AudioEngine taskOne = new AudioEngine();
taskOne.start(); // Operating System physically provisions a new thread</pre>
  </div>
  <div style="flex: 1; min-width: 250px; background: var(--bg-tertiary); padding: 15px; border-radius: var(--radius-sm); border-top: 3px solid var(--accent-secondary, #10b981);">
    <strong>Method 2: Implementing the <code>Runnable</code> Interface</strong>
    <p>The structurally superior approach. Allows the class to retain total freedom to extend other base classes while adhering purely to the thread contract.</p>
    <pre>class VideoRenderer implements Runnable {
    @Override
    public void run() {
        System.out.println("Rendering 4K Graphics asynchronously...");
    }
}

// Execution allocation
VideoRenderer instance = new VideoRenderer();
Thread taskTwo = new Thread(instance);
taskTwo.start();</pre>
  </div>
</div>`;

ANSWERS['2079-q5'] = `<h4>Grid-Based Layout Managers: GridLayout vs GridBagLayout</h4>

<table style="width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 20px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Technical Characteristic</th>
    <th style="padding: 10px; border: 1px solid var(--border);">GridLayout Parameter</th>
    <th style="padding: 10px; border: 1px solid var(--border);">GridBagLayout Capability</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Component Uniformity</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Forces extreme rigidity. Every single defined cell guarantees mathematically identical height and width parameters.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Highly fluid capability. Grid rows and columns dynamically shrink depending precisely upon internal component specifications.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Positional Spanning</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Not applicable. Each component occupies exactly one matrix cell.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Fully supported explicitly utilizing <code>gridwidth</code> or <code>gridheight</code> integer parameters.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Architectural Complexity</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Extremely straightforward mapping mechanism. Ideal for Keypads.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">The most complex Swing manager. Mandates creating separate <code>GridBagConstraints</code> definitions for every single UI element.</td>
  </tr>
</table>

<pre>// ── GridLayout Demonstration ──
// Establishing a 3x3 numeric grid containing 5px margins
JPanel standardGrid = new JPanel(new GridLayout(3, 3, 5, 5)); 

// ── GridBagLayout Demonstration ──
JPanel advancedGrid = new JPanel(new GridBagLayout());
GridBagConstraints config = new GridBagConstraints();

config.gridx = 0; // Target Matrix Column
config.gridy = 0; // Target Matrix Row
config.gridwidth = 2; // Commands the button to stretch horizontally over 2 columns
config.fill = GridBagConstraints.HORIZONTAL; // Fills internal cell void boundaries

advancedGrid.add(new JButton("Stretched Form Submit"), config);</pre>`;

ANSWERS['2079-q6'] = `<h4>The Role of the ActionEvent Object</h4>
<p>Within Java's Event Delegation architecture, an <strong>ActionEvent</strong> represents a high-level UI semantic interaction. Unlike primitive <code>MouseEvents</code> documenting literal pixel clicks, an ActionEvent signifies that a primary component performed its intended core function (e.g., A button was successfully triggered, a menu target was selected, or a user hit the Enter key violently whilst inside a text box).</p>

<p>When the event physically executes, the underlying JVM packages critical interaction metadata tightly inside this <code>ActionEvent</code> object passing it to your listening interface.</p>

<pre>import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import javax.swing.JButton;

public class EventAnalyzer {
    public void registerLogic(JButton triggerButton) {
        
        triggerButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent event) {
                // 1. getActionCommand(): Extracts the exact String identifier bound to the target
                // Useful when one singular listener handles 10 different layout buttons.
                System.out.println("Command Payload Executed: " + event.getActionCommand());
                
                // 2. getSource(): Returns the absolute physical memory Object structure
                Object triggeringComponent = event.getSource();
                if (triggeringComponent == triggerButton) {
                    System.out.println("Verification successful. Source matched.");
                }
                
                // 3. getModifiers(): Evaluates if the user held keyboard modifiers (CTRL)
                System.out.println("System Modifier Flags Int: " + event.getModifiers());
            }
        });
    }
}</pre>`;

ANSWERS['2079-q7'] = `<h4>Defining JDBC Driver Classifications</h4>

<table style="width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 20px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Designation</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Underlying Engineering Mechanism</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Portability Level</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Type 1 (JDBC-ODBC)</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Converts queries into ODBC native engines.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Severely poor (Hardware dependent).</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Type 2 (Native API)</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Leverages client-side native database Vendor specific libraries (C/C++).</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Requires manual installation of native binaries.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Type 3 (Network Protocol)</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Routes standard Java packets to an external central middleware relay resolving protocols natively.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">100% Java pure architecture. High flexibility.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Type 4 (Thin Driver)</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Compiles pure Java queries directly to proprietary DB wire protocols seamlessly.</td>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Modern Standard.</strong> Supreme portability.</td>
  </tr>
</table>

<h4>Engineering a Scrollable ResultSet</h4>
<p>Standard SQL ResultSets construct exclusively forward-only data iterators. Initializing a scrollable variant breaks this limitation actively allowing multi-directional processing seamlessly.</p>
<pre>import java.sql.*;

public class DataTractor {
    public void processData(Connection conn) throws SQLException {
        // Dictating explicit scroll variables configuring statement generation
        Statement stmt = conn.createStatement(
            ResultSet.TYPE_SCROLL_INSENSITIVE, // Safe against background DB alterations natively
            ResultSet.CONCUR_READ_ONLY         // Prevents active modification strictly
        );
        
        ResultSet rs = stmt.executeQuery("SELECT user_profile FROM employees");
        
        // Dynamically jumping cursor positioning entirely arbitrarily
        rs.last(); 
        System.out.println("Final Document Row Indexed: " + rs.getRow());
        
        rs.absolute(4); 
        System.out.println("Extracting Record 4: " + rs.getString("user_profile"));
        
        rs.previous(); 
        System.out.println("Stepping backwards accurately achieved.");
    }
}</pre>`;

ANSWERS['2079-q8'] = `<h4>Synchronous Application Messaging Network</h4>
<p>TCP constructs reliable Connection-Oriented handshakes guaranteeing payload transit order correctly. The Server instance listens across isolated ports while the Client pushes input signals efficiently.</p>

<p><strong>1. Messaging Server System (Server.java)</strong></p>
<pre>import java.io.*;
import java.net.*;

public class ServerNode {
    public static void main(String[] args) throws Exception {
        // Exposing service mapping on secure port configuration
        ServerSocket masterSocket = new ServerSocket(5555);
        System.out.println("Server operating securely...");
        
        Socket userLink = masterSocket.accept(); // Executable thread freeze waiting for connection
        
        // Character streaming variables processing IO smoothly
        BufferedReader inboundData = new BufferedReader(new InputStreamReader(userLink.getInputStream()));
        PrintWriter outboundData = new PrintWriter(userLink.getOutputStream(), true);
        BufferedReader sysInput = new BufferedReader(new InputStreamReader(System.in));
        
        String receivedPayload;
        // Keep listening as long as standard payload arrives
        while ((receivedPayload = inboundData.readLine()) != null) {
            System.out.println("Remote Node: " + receivedPayload);
            
            System.out.print("Formulate Local Reply: ");
            String dispatchData = sysInput.readLine();
            outboundData.println(dispatchData);
        }
        
        userLink.close();
    }
}</pre>

<p><strong>2. Client Connectivity Point (Client.java)</strong></p>
<pre>import java.io.*;
import java.net.*;

public class ClientNode {
    public static void main(String[] args) throws Exception {
        // Establishing connection boundaries to local address safely
        Socket serverConnection = new Socket("localhost", 5555);
        
        BufferedReader inboundData = new BufferedReader(new InputStreamReader(serverConnection.getInputStream()));
        PrintWriter outboundData = new PrintWriter(serverConnection.getOutputStream(), true);
        BufferedReader sysInput = new BufferedReader(new InputStreamReader(System.in));
        
        while (true) {
            System.out.print("Send Payload: ");
            String messageString = sysInput.readLine();
            
            // Marshalling payload string directly across networks
            outboundData.println(messageString);
            
            // Suspending correctly anticipating server's response dynamically
            String responseData = inboundData.readLine();
            System.out.println("System Core: " + responseData);
        }
    }
}</pre>`;

ANSWERS['2079-q9'] = `<h4>Architectural Superiority of JavaFX over Legacy Swing</h4>
<ul style="line-height: 1.6; margin-bottom: 20px;">
  <li><strong>Hardware Optimization Strategy:</strong> Swing strictly maps visual operations rendering graphical pixels utilizing heavy CPU logic limits exclusively. JavaFX manipulates advanced Graphic Processing rendering algorithms (Prism pipeline) offloading UI workloads onto local system GPU architecture seamlessly natively.</li>
  <li><strong>Stylization Architectures:</strong> Swing custom styling mandated extensive java subclass extensions creating procedural <code>Look And Feel</code> configurations that are difficult to maintain. JavaFX isolates styling entirely utilizing the W3C standard <code>CSS</code> definitions.</li>
  <li><strong>Interface Logical Separation:</strong> Swing forcefully generates UI trees solely through complex nested core Java classes efficiently blocking graphic designers completely. JavaFX executes <code>FXML</code> structural configurations maintaining absolute Model/View isolation expertly correctly.</li>
</ul>

<h4>The FlowPane Wrapping Utility Structure</h4>
<p>Operates functionally equivalent mapping standard web HTML <code>flexbox</code> wrapping.</p>
<pre>import javafx.application.Application;
import javafx.geometry.Insets;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.layout.FlowPane;
import javafx.stage.Stage;

public class FlowStructureApp extends Application {
    @Override
    public void start(Stage applicationCanvas) {
        
        // Initializing fluid spacing layouts correctly mapping gaps safely
        FlowPane controlSurface = new FlowPane(12, 12);
        controlSurface.setPadding(new Insets(15));
        
        // Generating heavy dynamic payloads smoothly properly
        for(int index = 1; index <= 12; index++) {
            controlSurface.getChildren().add(new Button("Process Node " + index));
        }
        
        // Structure automatically reorients node rendering upon dimensional compressions dynamically
        Scene activeScene = new Scene(controlSurface, 300, 200);
        
        applicationCanvas.setTitle("Dynamic Web Wrappers Simulation");
        applicationCanvas.setScene(activeScene);
        applicationCanvas.show();
    }
}</pre>`;

ANSWERS['2079-q10'] = `<h4>Comparative Web Topologies: JSP strictly versus Servlets</h4>
<table style="width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 20px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Technical Domain</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Java Server Pages (JSP)</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Servlet Infrastructure</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Code Organization</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Primarily HTML containing occasional Java logic injections.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Standard Java classes executing print commands to export HTML.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Primary Functionality</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Designing dynamic interface views optimally natively seamlessly.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Managing database operations and business logic mapping stably securely.</td>
  </tr>
</table>

<h4>Implicit Available Objects within JSP Environments</h4>
<p>The Container evaluates JSP endpoints injecting functional logic directly without complex manual initialization natively cleanly properly executing operations effectively.</p>
<ul style="line-height: 1.6;">
  <li><strong>request:</strong> Processes parameters executing <code>HttpServletRequest</code> structures securely.</li>
  <li><strong>response:</strong> Responsible dictating outputs defining HTTP status codes resolving redirects cleanly.</li>
  <li><strong>out:</strong> Writes variables perfectly accurately replacing manual <code>PrintWriter</code> syntax overhead logically neatly.</li>
  <li><strong>session:</strong> Analyzes variables securely maintaining server authentication parameters tracking persistent client tokens flawlessly elegantly.</li>
  <li><strong>application:</strong> Grants global system execution contexts maintaining configuration details mapping natively properly identically.</li>
</ul>`;

ANSWERS['2079-q11'] = `<h4>Detailed Short Notes Framework Configuration</h4>

<div style="margin-bottom: 25px;">
  <h5 style="color: var(--accent); margin-bottom: 5px;">a) Security Restrictions: The <code>final</code> Class Keyword</h5>
  <p>Enclosing a Java class inside <code>final</code> bounds entirely physically halts subsequent child inheritance configurations. Extending the class executes an immediate JVM explicit compilation termination reliably and confidently.</p>
  <p><strong>Utility Implementation:</strong> Strictly secures primary software framework variables preventing hacking vulnerabilities altering crucial definitions distinctly. Base framework classes representing standard implementations explicitly deploy this (For instance, <code>java.lang.String</code> is final).</p>
  <pre>final class SecurityVault {
    public void calculateKeys() { ... }
}

// JVM evaluates errors blocking child overriding behaviors expertly dynamically.
// class HackerNode extends SecurityVault {} // ERROR - Cannot subclass</pre>
</div>

<div>
  <h5 style="color: var(--accent); margin-bottom: 5px;">b) Database Extracted Matrix Processing: <code>ResultSet</code> Mechanism</h5>
  <p>A JDBC <code>ResultSet</code> serves effectively mapping queried SQL elements capturing remote server payloads. It implements an embedded cursor object executing record traversing accurately pointing effectively directly toward independent database rows definitively reliably natively seamlessly.</p>
  <pre>ResultSet retrievedMatrix = stmt.executeQuery("SELECT user_id, hash FROM users");

// Iterator processing loop extracting dimensional rows correctly seamlessly reliably
while(retrievedMatrix.next()) {
    // Indexes start dynamically uniquely at exactly [1], not zero mapping standard java array syntax.
    System.out.println("Processing System ID: " + retrievedMatrix.getInt(1)); 
}</pre>
</div>`;
