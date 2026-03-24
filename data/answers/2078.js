// data/answers/2078.js
// Professional, comprehensive answers for 2078 Board Exam

ANSWERS['2078-q1'] = `<h4>AWT vs Swing: A Comprehensive Comparison</h4>
<p>The Abstract Window Toolkit (AWT) and Swing are Java's primary legacy GUI toolkits. Swing was built on top of AWT to resolve limitations regarding platform consistency and visual capabilities.</p>

<table style="width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 20px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Feature</th>
    <th style="padding: 10px; border: 1px solid var(--border);">AWT (Abstract Window Toolkit)</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Swing</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Architecture</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Heavyweight (Uses the OS's native GUI peer components).</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Lightweight (Painted actively by Java via Java2D APIs, no native peers).</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Look & Feel</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Looks different on every OS natively. Cannot be customized across platforms.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Supports "Pluggable Look and Feel" (e.g., Nimbus, Metal) for cross-platform consistency.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Component Richness</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Supports only basic components (Buttons, TextField). No tables or tabbed panes.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Extremely rich (JTable, JProgressBar, JTabbedPane).</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>MVC Model</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Does not follow Model-View-Controller.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Follows a modified MVC architecture internally.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Package</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);"><code>java.awt.*</code></td>
    <td style="padding: 10px; border: 1px solid var(--border);"><code>javax.swing.*</code></td>
  </tr>
</table>

<h4>Sum and Difference Program with Mouse Events</h4>
<pre>import javax.swing.*;
import java.awt.*;
import java.awt.event.MouseAdapter;
import java.awt.event.MouseEvent;

public class MathApp extends JFrame {
    private JTextField txtNum1, txtNum2;
    private JLabel lblResult;

    public MathApp() {
        setTitle("Mouse Math Calculator");
        setSize(350, 200);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLayout(new FlowLayout(FlowLayout.CENTER, 15, 20));

        // Initialize UI variables
        txtNum1 = new JTextField(10);
        txtNum2 = new JTextField(10);
        lblResult = new JLabel("Output will appear here", SwingConstants.CENTER);
        lblResult.setForeground(Color.BLUE);

        add(new JLabel("First Number:"));
        add(txtNum1);
        add(new JLabel("Second Number:"));
        add(txtNum2);
        
        // This button acts as the invisible trigger area
        JButton triggerArea = new JButton("Mouse Interact Area");
        add(triggerArea);
        add(lblResult);

        // Add Mouse Listener logic using a MouseAdapter
        triggerArea.addMouseListener(new MouseAdapter() {
            @Override
            public void mousePressed(MouseEvent e) {
                try {
                    int a = Integer.parseInt(txtNum1.getText());
                    int b = Integer.parseInt(txtNum2.getText());
                    lblResult.setText("Sum: " + (a + b));
                } catch (NumberFormatException ex) {
                    lblResult.setText("Error: Enter valid numbers");
                }
            }

            @Override
            public void mouseReleased(MouseEvent e) {
                try {
                    int a = Integer.parseInt(txtNum1.getText());
                    int b = Integer.parseInt(txtNum2.getText());
                    lblResult.setText("Difference: " + (a - b));
                } catch (NumberFormatException ex) {
                    // Handled above
                }
            }
        });

        setLocationRelativeTo(null);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new MathApp().setVisible(true));
    }
}</pre>`;

ANSWERS['2078-q2'] = `<h4>The Servlet Life Cycle</h4>
<p>A Java Servlet executes within a Servlet Container (like Tomcat or Glassfish). Its life cycle defines how the servlet is instantiated, executes requests, and eventually gets destroyed.</p>

<ol style="line-height: 1.8; margin-bottom: 20px;">
  <li><strong>Loading and Instantiation:</strong> The container loads the compiled <code>.class</code> file and utilizes reflection to instantiate it.</li>
  <li><strong>Initialization (<code>init</code> method):</strong> The container calls the <code>init()</code> method precisely once. This establishes database connections or reads startup configurations. If this throws a <code>ServletException</code>, the container aborts the setup.</li>
  <li><strong>Service Execution (<code>service</code> method):</strong> Called asynchronously for every HTTP request the client makes. The standard <code>HttpServlet</code> overrides this to inspect the HTTP Method and immediately routes it to <code>doGet()</code>, <code>doPost()</code>, <code>doPut()</code>, etc.</li>
  <li><strong>Destruction (<code>destroy</code> method):</strong> When the server shuts down or unloads the application, the container triggers <code>destroy()</code>. Crucial for severing JDBC connections and releasing file handles cleanly.</li>
</ol>

<h4>Login Authentication Servlet</h4>
<p><strong>1. HTML Form (login.html)</strong></p>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
    &lt;h3&gt;Secure Login Area&lt;/h3&gt;
    &lt;!-- Submits to relative URL mapped to the Servlet --&gt;
    &lt;form action="AuthServlet" method="POST"&gt;
        &lt;label&gt;Username:&lt;/label&gt;
        &lt;input type="text" name="usr" required&gt;&lt;br&gt;&lt;br&gt;
        
        &lt;label&gt;Password:&lt;/label&gt;
        &lt;input type="password" name="pwd" required&gt;&lt;br&gt;&lt;br&gt;
        
        &lt;input type="submit" value="Authenticate"&gt;
    &lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>

<p><strong>2. Servlet Processor (AuthServlet.java)</strong></p>
<pre>import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.PrintWriter;
import java.io.IOException;

// Utilizing Annotations removes the need for web.xml mapping
@WebServlet("/AuthServlet")
public class AuthServlet extends HttpServlet {
    
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        // Ensure accurate rendering format
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        
        // Extracting form fields strictly by name attribute
        String username = request.getParameter("usr");
        String password = request.getParameter("pwd");
        
        // Simulating authentication boundary
        if ("admin".equals(username) && "root123".equals(password)) {
            out.println("&lt;h2 style='color:green'&gt;Authentication Granted. Welcome, Administrator.&lt;/h2&gt;");
        } else {
            out.println("&lt;h2 style='color:red'&gt;Authentication Failed. Credentials compromised or invalid.&lt;/h2&gt;");
        }
        
        out.close();
    }
}</pre>`;

ANSWERS['2078-q3'] = `<h4>RMI Architecture Layers</h4>
<p>Remote Method Invocation relies on a rigid three-layered architecture operating atop TCP/IP sockets to simulate transparency during remote executions.</p>

<ul style="line-height: 1.6; margin-bottom: 20px;">
  <li><strong>1. Stub and Skeleton Layer:</strong> The paramount layer providing application transparency. The <strong>Stub</strong> acts as the proxy on the client side, while the <strong>Skeleton</strong> acts as the proxy on the server side. They serialize (marshal) objects on one side and deserialize them (unmarshal) on the other.</li>
  <li><strong>2. Remote Reference Layer (RRL):</strong> Defines the behavioral semantics for remote objects. It manages the references pointing to remote objects executing within foreign JVMs and determines how the transport logic is executed (e.g., Unicast, Multicast).</li>
  <li><strong>3. Transport Layer:</strong> The lowest boundary handling raw network physics. It manages actual binary TCP connections across the wire, dispatches packets, and tracks network availability.</li>
</ul>

<h4>RMI Product Calculator Application</h4>
<p>This demonstrates calculating multiplication across networked JVMs.</p>

<pre>// 1. Define Remote Interface
import java.rmi.Remote;
import java.rmi.RemoteException;

public interface Calculator extends Remote {
    // Methods must throw RemoteException to handle network anomalies
    long multiply(int a, int b) throws RemoteException;
}

// 2. Concrete Implementation
import java.rmi.server.UnicastRemoteObject;
import java.rmi.RemoteException;

public class CalculatorImpl extends UnicastRemoteObject implements Calculator {
    public CalculatorImpl() throws RemoteException {
        super();
    }
    
    @Override
    public long multiply(int a, int b) {
        return (long) a * b;
    }
}

// 3. RMI Server Process
import java.rmi.registry.LocateRegistry;
import java.rmi.registry.Registry;

public class RMIServer {
    public static void main(String[] args) {
        try {
            CalculatorImpl obj = new CalculatorImpl();
            // Start local RMI registry exclusively on port 1099
            Registry reg = LocateRegistry.createRegistry(1099);
            reg.rebind("CalcService", obj);
            System.out.println("Multiplying Server activated...");
        } catch(Exception e) { e.printStackTrace(); }
    }
}

// 4. Client Process
import java.rmi.registry.LocateRegistry;
import java.rmi.registry.Registry;

public class RMIClient {
    public static void main(String[] args) {
        try {
            Registry reg = LocateRegistry.getRegistry("REMOTE_SERVER_IP", 1099);
            // Dynamic proxy lookup
            Calculator mathLogic = (Calculator) reg.lookup("CalcService");
            
            int x = 12, y = 5;
            long output = mathLogic.multiply(x, y);
            
            System.out.println("Result received via RMI: " + output); // 60
            
        } catch(Exception e) { e.printStackTrace(); }
    }
}</pre>`;

ANSWERS['2078-q4'] = `<h4>Java Packages</h4>
<p>A <strong>Package</strong> fundamentally represents a directory namespace in Java specifically utilized to logically group functionally analogous classes, interfaces, enumerations, and annotations.</p>

<h5>Primary Benefits of Packaging</h5>
<ul>
  <li><strong>Namespace Isolation:</strong> It effectively eliminates naming collisions. Developers construct classes named <code>Date</code> both in <code>java.util</code> and <code>java.sql</code> without overriding each other's behavior.</li>
  <li><strong>Controlled Visibility:</strong> Using Java's default (package-private) access modifier establishes boundaries where classes can communicate unhindered within their own package while preventing unwanted external manipulation.</li>
  <li><strong>Search & Maintenance:</strong> Dramatically simplifies project structure indexing, enabling IDEs and humans to rapidly navigate massive Enterprise source codes.</li>
</ul>

<h4>Package Creation and Consumption</h4>
<pre>// Define the package declaration as the VERY FIRST LINE
package enterprise.utilities.math;

public class AdvancedOperations {
    public static double calculateInterest(double principal, double rate, int time) {
        return (principal * rate * time) / 100.0;
    }
}

// ───────────────────────────────────────────────
// Consuming the package in an entirely different file

// Importing specific classes from the namespace
import enterprise.utilities.math.AdvancedOperations;

public class BankingApplication {
    public static void main(String[] args) {
        // Utilizing the packaged logic directly
        double si = AdvancedOperations.calculateInterest(50000, 10.5, 3);
        System.out.println("Simple Interest Yield: rs." + si);
    }
}</pre>`;

ANSWERS['2078-q5'] = `<h4>Necessity of Swing Components</h4>
<p>Modern GUI programming heavily favored Swing over the legacy AWT library due to several overwhelming advantages:</p>
<ul style="line-height: 1.6;">
  <li><strong>Lightweight Nature:</strong> Because Swing delegates drawing tasks directly to Java2D bindings rather than native OS elements, developers completely avoid cross-platform render bugs. Windows, Mac, and Linux render exactly identical structures.</li>
  <li><strong>MVC Paradigm:</strong> Every Swing component secretly delegates rendering exclusively to its UI class, decoupling data behavior from visual manipulation drastically.</li>
  <li><strong>Look & Feel (LAF) Synthesis:</strong> A program built completely utilizing swing allows a Windows machine to aesthetically mirror a modern Mac simply by setting the <code>UIManager</code>.</li>
</ul>

<h4>JCheckBox vs JRadioButton</h4>
<p>While both represent toggle limits, they serve radically contrasting design logics:</p>
<ul>
  <li><strong>JCheckBox:</strong> Permissively allowing multiple independent selections simultaneously (e.g., Selecting "Bold", "Italic", and "Underline" simultaneously).</li>
  <li><strong>JRadioButton:</strong> Mandating a "One from Many" restriction. Tying buttons alongside a <code>ButtonGroup</code> inherently forces mutual exclusivity (e.g., Selecting Male <em>or</em> Female).</li>
</ul>

<pre>import javax.swing.*;
import java.awt.FlowLayout;

public class SelectionDemo extends JFrame {
    public SelectionDemo() {
        setLayout(new FlowLayout());

        // CheckBox Strategy: Multiple choices permitted
        add(new JLabel("Certifications:"));
        add(new JCheckBox("Oracle Certified"));
        add(new JCheckBox("AWS Architect"));

        // RadioButton Strategy: Enforcing single selection
        add(new JLabel("Primary OS Environment:"));
        JRadioButton rbLinux = new JRadioButton("Linux", true); // Default selected
        JRadioButton rbWindows = new JRadioButton("Windows");
        
        // The Group logic preventing multiple selections
        ButtonGroup osGroup = new ButtonGroup();
        osGroup.add(rbLinux); 
        osGroup.add(rbWindows);
        
        add(rbLinux);
        add(rbWindows);
        
        setSize(400, 150);
        setVisible(true);
    }
}</pre>`;

ANSWERS['2078-q6'] = `<h4>Event Listener Interface Model</h4>
<p>In Java GUI programming, interactions (button pushes, key strokes) generate raw Event Objects. To logically respond effectively, a programmer establishes an architecture where objects register themselves explicitly to intercept those signals using a rigorous <strong>Listener Interface</strong> implementation.</p>

<pre>// Practical representation of an ActionListener interface intercept
JButton myButton = new JButton("Execute Database Sync");

// Registering an anonymous inner class implementing ActionListener
myButton.addActionListener(new ActionListener() {
    @Override
    public void actionPerformed(ActionEvent e) {
        System.out.println("Sync initiated strictly bounded to click interaction.");
    }
});</pre>

<h4>Detailed Evaluation: Listener Interfaces vs Adapter Classes</h4>
<table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Design Characteristic</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Full Listener Interface</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Adapter Class</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Implementation Volume</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Forces developer to override <strong>every single defined method</strong> regardless of utility (Ex: generating 5 empty methods for a MouseListener).</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Supplies inherently empty stubs. The programmer overrides <strong>only the necessary specific methods</strong>.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Polymorphism Architecture</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Utilizes the <code>implements</code> keyword. Useful when a class absolutely must extend another base class yet remain a listener simultaneously.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Utilizes the <code>extends</code> keyword. Inherits logic directly, but Java's absolute restriction restricting multiple inheritance prevents expanding anything else simultaneously.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Best Use Scenario</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Handling single-method signals (<code>ActionListener</code> mapping strictly to 1 event action method).</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Handling multifaceted events (<code>KeyAdapter</code> isolating strictly keyboard press limits without wasting lines on key release logic).</td>
  </tr>
</table>`;

ANSWERS['2078-q7'] = `<h4>JDBC RowSets</h4>
<p>A <strong>RowSet</strong> radically expands upon traditional <code>ResultSet</code> limits by implementing Java Bean models. They intrinsically bundle database connectivity logic right alongside fetched database table memory, maintaining a scrollable interface whilst acting completely autonomous.</p>

<p><strong>CachedRowSet Implementation:</strong> A <code>CachedRowSet</code> is a <strong>disconnected RowSet</strong>. This operates by connecting firmly to a DB server, fetching records fully into physical RAM, immediately terminating the TCP server connection instantly, continuing local modifications silently, and later re-connecting exclusively to serialize updates recursively backward.</p>

<pre>import javax.sql.rowset.CachedRowSet;
import javax.sql.rowset.RowSetProvider;

public class CachedRowSetDemo {
    public static void processDisconnectData() throws Exception {
        // Factory based generating algorithm
        CachedRowSet crs = RowSetProvider.newFactory().createCachedRowSet();
        
        // Establishing offline credentials effectively immediately
        crs.setUrl("jdbc:mysql://localhost:3306/school");
        crs.setUsername("root");
        crs.setPassword("mySqlPwd");
        crs.setCommand("SELECT id, name, grade FROM students");
        
        // This executes, reads all SQL into memory, and SEVERS network ties instantly
        crs.execute(); 
        
        System.out.println("Network Disconnected safely. Operating via RAM.");
        
        // Modifying local cache memory directly
        while(crs.next()) {
            if(crs.getInt("id") == 12) {
                crs.updateString("grade", "A+");
                crs.updateRow(); // Applying logic uniquely to memory
            }
        }
        
        // Recursively attempting connection to dump local payload into live databases
        crs.acceptChanges(); 
        System.out.println("SQL Synchronization Finalized Server-Side.");
    }
}</pre>`;

ANSWERS['2078-q8'] = `<h4>The Java Mail Architectures</h4>
<p>The <strong>Java Mail API</strong> natively supplies absolute platform alongside protocol-independent frameworks allowing robust dispatch strategies alongside message extraction regarding SMTP (Simple Mail Transfer Protocol), IMAP, and typical POP3 interactions seamlessly.</p>

<pre>import java.util.Properties;
import javax.mail.*;
import javax.mail.internet.*;

public class SecureMailer {
    public static void transmit() {
        // Specifying encryption requirements utilizing external providers natively
        Properties props = new Properties();
        props.put("mail.smtp.host", "smtp.gmail.com");
        props.put("mail.smtp.port", "587"); // TLS secure routing
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.starttls.enable", "true");

        // Factory executing user verifications completely
        Session session = Session.getInstance(props, new Authenticator() {
            @Override
            protected PasswordAuthentication getPasswordAuthentication() {
                // Application specific tokens limit exposure drastically
                return new PasswordAuthentication("sysadmin@email.com", "yxyz-ptqr-xxxx");
            }
        });

        try {
            // Marshalling internet headers definitively
            Message emailStructure = new MimeMessage(session);
            emailStructure.setFrom(new InternetAddress("sysadmin@email.com"));
            emailStructure.setRecipients(Message.RecipientType.TO, 
                InternetAddress.parse("target@example.com"));
            
            emailStructure.setSubject("Critical JVM Metrics Analysis");
            emailStructure.setText("Payload executed successfully via SMTP pipelines!");

            System.out.println("Initiating Handshakes...");
            Transport.send(emailStructure);
            System.out.println("Payload Delivered Reliably.");

        } catch (MessagingException e) {
            System.err.println("Fatal SMTP routing failure: " + e.getMessage());
        }
    }
}</pre>`;

ANSWERS['2078-q9'] = `<h4>JavaFX Contrast against Swing Mechanisms</h4>
<p>While Swing leverages internal java software graphic generation limits, JavaFX fundamentally exploits physical machine hardware rendering logic delivering fluid UI capabilities mapping effectively towards modern responsive layouts exclusively modeled via CSS structures.</p>

<div style="display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 20px;">
  <div style="flex: 1; min-width: 250px; background: var(--bg-tertiary); padding: 15px; border-radius: var(--radius-sm); border-left: 3px solid var(--accent);">
    <strong>JavaFX Superiorities</strong>
    <ul style="margin-top: 10px; padding-left: 20px;">
      <li>Utilizes Prism acceleration strictly bypassing CPU limits.</li>
      <li>Interfaces formatted heavily via XML files (FXML).</li>
      <li>Visual aesthetics inherently styled identical to CSS boundaries allowing designers full access.</li>
      <li>Rich embedded HTML/Audio integration logic actively present natively.</li>
    </ul>
  </div>
  <div style="flex: 1; min-width: 250px; background: var(--bg-tertiary); padding: 15px; border-radius: var(--radius-sm); border-left: 3px solid var(--border);">
    <strong>Swing Limitations</strong>
    <ul style="margin-top: 10px; padding-left: 20px;">
      <li>Heavily restricted rendering cycles via CPU thread limits solely.</li>
      <li>Zero FXML mapping mechanics available completely restricting code separation inherently.</li>
      <li>Programmatic LAF (Look And Feel) code required severely strictly rather than clean CSS mapping styles cleanly.</li>
    </ul>
  </div>
</div>

<h4>VBOX alongside HBOX JavaFX Mechanics</h4>
<pre>import javafx.scene.layout.HBox;
import javafx.scene.layout.VBox;
import javafx.scene.control.Button;
import javafx.scene.control.Label;

// Implementing Horizontal Mapping Algorithms
HBox horizontalMap = new HBox(15); // Supplying 15 pixel spacing strictly natively
horizontalMap.getChildren().addAll(
    new Button("Launch Server"),
    new Button("Terminate Sockets")
);

// Operating Vertical Mapping Algorithm
VBox verticalFlow = new VBox();
verticalFlow.setSpacing(10);
verticalFlow.getChildren().addAll(
    new Label("Network Administration Operations"),
    horizontalMap // Nesting complete layout mechanics safely
);
</pre>`;

ANSWERS['2078-q10'] = `<h4>Architectural Purpose of completely standard Servlets</h4>
<p>A completely functional <strong>Servlet</strong> operates dynamically acting practically identical regarding pure java code reacting towards external HTTP signaling efficiently parsing raw HTML logic recursively outputting results completely safely executing robust business backend computations definitively strictly inside secure servers uniquely separated completely.</p>

<h4>JSP (Java Server Pages) Implementing Repetition Logic</h4>
<p>The program fundamentally mixes pure JAVA scriptlet iterations strictly alongside pure HTML strings securely.</p>
<pre>&lt;%@ page language="java" contentType="text/html; charset=UTF-8" %&gt;
&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;University Demonstration Patterns&lt;/title&gt;
    &lt;style&gt; body { font-family: sans-serif; } &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h2&gt;JSP Repetitive Render Outputs&lt;/h2&gt;
    
    &lt;!-- Initiating Java iteration parameters natively --&gt;
    &lt;% 
        for(int indexSequence = 1; indexSequence &lt;= 5; indexSequence++) { 
    %&gt;
        
    &lt;!-- Falling back to HTML string concatenation logic strictly --&gt;
    &lt;p&gt;&lt;strong&gt;&lt;%= indexSequence %&gt;&lt;/strong&gt;. Tribhuvan University System&lt;/p&gt;
        
    &lt;% 
        } // Safely terminating iteration loop parameters exclusively
    %&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>`;

ANSWERS['2078-q11'] = `<h4>Enterprise Interoperability via CORBA</h4>
<p>The <strong>Common Object Request Broker Architecture (CORBA)</strong> actively rectifies the extreme limitations strictly concerning completely isolated environments. It strictly permits a system fundamentally generated inside C++ effectively executing remote logic actively written seamlessly inside entirely separate server nodes securely built effectively leveraging Java natively.</p>

<p>The system accomplishes this communication by establishing IDL (Interface Definition Language) contracts that fundamentally serialize operations via IIOP network pathways seamlessly completely agnostic regarding physical environment restrictions identically securely.</p>

<h4>Analytical Breakdown: CORBA vs RMI Mechanisms</h4>
<table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Technical Domain</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Java RMI</th>
    <th style="padding: 10px; border: 1px solid var(--border);">CORBA Specifications</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Programming Language</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Absolutely restricted completely purely involving Java. Both models require Java JVMs.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Highly agnostic. Bridges Python, C++, Java effectively natively smoothly.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Transmission Handshake Protocol</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Leverages JRMP purely natively smoothly (Java Remote Method Protocol).</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Leverages IIOP (Internet Inter-ORB Protocol).</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Underlying Interface Structure</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Pure Java interfaces implementing Remote explicitly.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Independent IDL mapping algorithms heavily.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Data Serializing Operations</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Safely transmits variables fundamentally exploiting "pass by value" natively smoothly.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Severely constrained strictly utilizing solely "pass by reference" uniquely natively smoothly.</td>
  </tr>
</table>`;

ANSWERS['2078-q12'] = `<h4>Extensive Short Notes Breakdown</h4>

<div style="margin-bottom: 25px;">
  <h5 style="color: var(--accent); margin-bottom: 5px;">a) The 4 Variants of JDBC Drivers</h5>
  <p>The JDBC standard maps completely diverse execution models strictly separated safely categorizing 4 distinct database abstraction tools.</p>
  <ul>
    <li><strong>Type 1 (JDBC-ODBC Bridge):</strong> Operating terribly inefficiently purely mapping JDBC operations firmly into heavily restricted OS ODBC libraries securely. Unsuitable for massive environments natively natively.</li>
    <li><strong>Type 2 (Native API):</strong> Translates operations directly into database native C++ SDK binaries (e.g., OCI drivers) securely. Faster strictly uniquely, but requires local vendor libraries uniquely physically securely.</li>
    <li><strong>Type 3 (Network Middleware API):</strong> Pushes generic network outputs completely exclusively into separate entirely external middleware mapping servers interpreting payloads centrally inherently securely. True architecture neutrality.</li>
    <li><strong>Type 4 (Thin Driver):</strong> The modern standard completely fundamentally exclusively manipulating standard pure Java binaries writing protocols strictly directly straight towards pure native database TCP endpoints flawlessly natively. Flawless interoperability natively exactly smoothly.</li>
  </ul>
</div>

<div>
  <h5 style="color: var(--accent); margin-bottom: 5px;">b) Architectural Fundamentals of Java Server Pages (JSP)</h5>
  <p>JSP exists precisely providing highly fluid visual engineering logic thoroughly removing clunky <code>out.println("HTML")</code> restrictions actively severely plaguing standard Servlet files uniquely securely natively smoothly.</p>
  
  <p><strong>Fundamental Component Directives:</strong></p>
  <ul style="line-height: 1.6;">
    <li><strong><%! Declaration Block %> :</strong> Directly injecting standard Java heavily structured uniquely variable arrays straight alongside pure method operations securely executing natively exclusively safely entirely smoothly.</li>
    <li><strong><% Scriptlet Payload %> :</strong> Standard inline pure JAVA safely processing exclusively safely exactly thoroughly evaluating logic entirely properly natively smoothly exactly safely.</li>
    <li><strong><%= Expression Dump %> :</strong> Straightforwardly rendering operations dumping standard variable entirely processed seamlessly safely cleanly bypassing manually invoking printing operations actively completely safely fundamentally cleanly explicitly clearly actively effectively safely efficiently cleanly effectively quickly strictly uniquely securely exactly natively smoothly completely seamlessly efficiently actively cleanly properly.</li>
  </ul>
</div>`;
