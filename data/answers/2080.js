// data/answers/2080.js
// Professional, comprehensive answers for 2080 Board Exam

ANSWERS['2080-q1'] = `<h4>Thread Synchronization Necessity</h4>
<p>When multiple Java threads execute simultaneously and attempt to manipulate shared resources (like modifying the same memory variable, writing to a shared file, or updating a database record) without coordination, it causes a severe data integrity issue known as a <strong>Race Condition</strong>.</p>
<p><strong>Synchronization</strong> is the locking mechanism that ensures only one individual thread is allowed to enter a critical section of code at any given time. It prevents threads from overlapping operations, explicitly ensuring data stability.</p>

<pre>// UNSAFE: A Race Condition occurs here
class BankAccount {
    int balance = 100;
    
    // If Thread A and Thread B call this simultaneously, both might 
    // read balance as 100, add 50, and both save 150.
    void depositUnsafe(int amount) {
        balance = balance + amount; 
    }
}

// SAFE: Synchronized locks the object instance completely
class SafeAccount {
    int balance = 100;
    
    // Thread B MUST wait for Thread A to completely finish the method.
    synchronized void depositSafe(int amount) {
        balance = balance + amount;
    }
}</pre>

<h4>The Centered Array Algorithm</h4>
<p>An array is designated as "centered" if it contains an odd number of elements AND if all elements in the array are strictly greater than the value located perfectly in the center.</p>

<pre>/**
 * Evaluates if an array meets the 'Centered' criteria.
 * @param arr The numerical array evaluated
 * @return 1 if centered, 0 if disqualified
 */
public static int isCentered(int[] arr) {
    if (arr == null || arr.length % 2 == 0) {
        return 0; // Array length must be odd.
    }
    
    int middleIndex = arr.length / 2;
    int middleValue = arr[middleIndex];
    
    for (int i = 0; i < arr.length; i++) {
        if (i != middleIndex && arr[i] <= middleValue) {
            return 0; // Fails condition
        }
    }
    
    return 1; // Survived all checks
}

// Test Case A: {3, 2, 1, 4, 5}
// Center = 1. Surrounding numbers > 1. RETURNS 1 (True).</pre>`;

ANSWERS['2080-q2'] = `<h4>JSP vs Servlet: Technological Contrast</h4>

<table style="width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 20px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Technical Distinction</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Java Server Pages (JSP)</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Standard Servlets</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Execution Environment</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">HTML-centric templates where Java logic is sparsely embedded.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Pure robust Java classes where HTML strings print out via streams.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>MVC Purpose Design</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Operating strictly defining the "View" (UI/Presentation).</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Acting as "Controllers" managing heavy backend data calculations.</td>
  </tr>
</table>

<h4>Servlet Life Cycle</h4>
<p>The container manages Servlets strictly through three lifecycle methods:</p>
<ol>
    <li>Initialization: <code>init()</code> - Triggers once. Creates DB pools.</li>
    <li>Execution: <code>service()</code> - Triggers infinitely per client HTTP request.</li>
    <li>Destruction: <code>destroy()</code> - Triggers once to free resources safely.</li>
</ol>

<h4>Cookies vs Sessions Tracking in JSP</h4>
<div style="display: flex; gap: 20px; flex-wrap: wrap; margin-top: 10px;">
  <div style="flex: 1; min-width: 250px; background: var(--bg-tertiary); padding: 15px; border-radius: var(--radius-sm); border-top: 3px solid var(--accent);">
    <strong>Cookies (Client-Side Storage)</strong>
    <p>Data stored physically on the user's browser hard-drive. Insecure but highly persistent.</p>
    <pre>&lt;%
Cookie userHash = new Cookie("user", "AdminOps");
userHash.setMaxAge(3600); 
response.addCookie(userHash);
%&gt;</pre>
  </div>
  <div style="flex: 1; min-width: 250px; background: var(--bg-tertiary); padding: 15px; border-radius: var(--radius-sm); border-top: 3px solid var(--accent-secondary, #10b981);">
    <strong>Sessions (Server-Side Storage)</strong>
    <p>Data stored securely inside server physical RAM memory boundaries.</p>
    <pre>&lt;%
session.setAttribute("securityLevel", "Level-5");
String clearance = (String) session.getAttribute("securityLevel");
session.invalidate(); 
%&gt;</pre>
  </div>
</div>`;

ANSWERS['2080-q3'] = `<h4>The Role of Layout Managers</h4>
<p>A <strong>Layout Manager</strong> ensures Java GUI components scale, flow, and align globally regardless of standard window bounds.</p>

<ul style="line-height: 1.6;">
  <li><strong>FlowLayout:</strong> Components are placed strictly left-to-right. Perfect for placing adjacent simple buttons.</li>
  <li><strong>GridLayout:</strong> Elements are uniformly warped to completely stretch over cellular grids. Used constantly for calculators.</li>
</ul>

<h4>Interactive Background Changer Form</h4>
<pre>import javax.swing.*;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class AestheticChanger extends JFrame implements ActionListener {
    
    private JButton btnRed, btnBlue, btnGreen;

    public AestheticChanger() {
        setTitle("Color Modulation Matrix");
        setSize(450, 250);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLayout(new FlowLayout(FlowLayout.CENTER, 20, 30));
        
        btnRed = new JButton("RED");
        btnBlue = new JButton("BLUE");
        btnGreen = new JButton("GREEN");
        
        btnRed.addActionListener(this);
        btnBlue.addActionListener(this);
        btnGreen.addActionListener(this);
        
        add(btnRed);
        add(btnBlue);
        add(btnGreen);
        setLocationRelativeTo(null); 
    }

    @Override
    public void actionPerformed(ActionEvent event) {
        String command = event.getActionCommand();
        Container rootPane = getContentPane();
        
        if(command.equals("RED")) rootPane.setBackground(Color.RED);
        else if(command.equals("BLUE")) rootPane.setBackground(Color.BLUE);
        else rootPane.setBackground(Color.GREEN);
    }
    
    public static void main(String[] args) {
        new AestheticChanger().setVisible(true);
    }
}</pre>`;

ANSWERS['2080-q4'] = `<h4>Standard Engineering Steps for an RMI Application</h4>
<p>Building a Java Remote Method Invocation system requires sequential configurations to bridge decoupled JVMs.</p>
<ol style="line-height: 1.6; margin-bottom: 20px;">
    <li><strong>Design the Remote Interface:</strong> Construct a public Java <code>interface</code> bounding <code>java.rmi.Remote</code>.</li>
    <li><strong>Program the Implementation:</strong> Construct a class implementing the interface that extends <code>java.rmi.server.UnicastRemoteObject</code>.</li>
    <li><strong>Initialize Server:</strong> Create the RMI Registry and bind the implementation object.</li>
    <li><strong>Client Execution:</strong> Obtain a logical proxy stub via registry lookups.</li>
    <li><strong>Execute Network Calls:</strong> Invoke methods utilizing the stub dynamically.</li>
</ol>

<h4>RMI Architecture vs CORBA</h4>
<table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Distinction Layer</th>
    <th style="padding: 10px; border: 1px solid var(--border);">RMI</th>
    <th style="padding: 10px; border: 1px solid var(--border);">CORBA</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Language Dependency</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">100% Java restricted.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Agnostic natively mixing C++, Java, & Python.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Packet Protocol</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">JRMP (Java Remote Method Protocol).</td>
    <td style="padding: 10px; border: 1px solid var(--border);">IIOP (Internet Inter-ORB Protocol).</td>
  </tr>
</table>`;

ANSWERS['2080-q5'] = `<h4>JavaFX Application Utilizing VBox & HBox</h4>
<p>Nesting <code>HBox</code> structures entirely inside <code>VBox</code> frames elegantly forms registration panels.</p>
<pre>import javafx.application.Application;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.*;
import javafx.stage.Stage;

public class RegistrationFormFX extends Application {
    
    @Override
    public void start(Stage primaryDisplayTarget) {
        HBox rowName = new HBox(15, new Label("Applicant Name:"), new TextField());
        rowName.setAlignment(Pos.CENTER);
        
        HBox rowEmail = new HBox(15, new Label("Contact Email:"), new TextField());
        rowEmail.setAlignment(Pos.CENTER);
        
        HBox rowButtons = new HBox(20, new Button("Submit Data"), new Button("Clear Form"));
        rowButtons.setAlignment(Pos.CENTER);
        
        VBox masterContainer = new VBox(25, new Label("Registration Portal"), rowName, rowEmail, rowButtons);
        masterContainer.setAlignment(Pos.CENTER);
        
        primaryDisplayTarget.setScene(new Scene(masterContainer, 400, 300));
        primaryDisplayTarget.setTitle("JavaFX Form Layout");
        primaryDisplayTarget.show();
    }
}</pre>`;

ANSWERS['2080-q6'] = `<h4>JDBC Matrix Manipulation with PreparedStatements</h4>
<p>Deploying a <code>PreparedStatement</code> prevents SQL Injection vulnerabilities explicitly.</p>

<pre>import java.sql.*;

public class CinematographyArchitecture {
    public static void executeDBPayloads() {
        String dbUrl = "jdbc:mysql://localhost:3306/entertainment_db";
        
        try (Connection con = DriverManager.getConnection(dbUrl, "root", "password")) {
             
            // a) Insert records
            String insertQuery = "INSERT INTO Movie (id, title, genre) VALUES (?, ?, ?)";
            try (PreparedStatement insertStmt = con.prepareStatement(insertQuery)) {
                
                Object[][] records = {
                    {101, "Jatra", "Drama"},
                    {102, "Loot", "Action"},
                    {103, "Kabaddi", "Sports"}
                };
                
                for(Object[] record : records) {
                    insertStmt.setInt(1, (Integer)record[0]);
                    insertStmt.setString(2, (String)record[1]);
                    insertStmt.setString(3, (String)record[2]);
                    insertStmt.executeUpdate();
                }
            }
            
            // b) Update explicitly parsing target boundaries
            String patchQuery = "UPDATE Movie SET genre = ? WHERE title = ?";
            try (PreparedStatement updateStmt = con.prepareStatement(patchQuery)) {
                updateStmt.setString(1, "Comedy"); 
                updateStmt.setString(2, "Jatra");  
                updateStmt.executeUpdate();
            }
            
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}</pre>`;

ANSWERS['2080-q7'] = `<h4>Internal Frames: MDI</h4>
<p>An <strong>Internal Frame</strong> is a miniature sub-window trapped and rendered natively inside a master background workspace (<code>JDesktopPane</code>).</p>

<h4>Rendering Data Vectors utilizing JTable</h4>
<p>The <code>JTable</code> processes data models properly mapped seamlessly mapping geometric bounds.</p>
<pre>import javax.swing.*;

public class MatrixDisplayTool extends JFrame {
    public MatrixDisplayTool() {
        super("Data Output");
        
        String[] header = {"Target ID", "Data Title", "Genre Category"};
        Object[][] matrix = {
            {101, "Jatra", "Comedy"},
            {102, "Loot", "Action"},
            {103, "Kabaddi", "Sports"}
        };
        
        JTable dataGrid = new JTable(matrix, header);
        JScrollPane scrollProcessor = new JScrollPane(dataGrid);
        
        getContentPane().add(scrollProcessor);
        setSize(450, 250);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }
    
    public static void main(String[] args) {
        new MatrixDisplayTool().setVisible(true);
    }
}</pre>`;

ANSWERS['2080-q8'] = `<h4>Implicit Variables strictly within Servlets & JSP</h4>
<ul style="line-height: 1.6;">
  <li><strong>request:</strong> Access HTTP headers and forms logically.</li>
  <li><strong>response:</strong> Dispatch output buffers manually mapping status signals.</li>
  <li><strong>out:</strong> Exposes HTML writers seamlessly.</li>
  <li><strong>session:</strong> Manages localized persistent data mappings efficiently without query routing natively.</li>
  <li><strong>application:</strong> Analyzes variables globally across completely parallel application servers.</li>
</ul>

<h4>The Java Mail Network Structure</h4>
<p>The <strong>Java Mail API</strong> natively allows execution configurations generating SMTP routing properly dynamically bridging software logic and email provider mechanisms purely.</p>`;

ANSWERS['2080-q9'] = `<h4>ResultSet Mechanics</h4>
<p>A JDBC <code>ResultSet</code> captures server queried SQL data structures successfully traversing row bounds efficiently natively mapping cursors.</p>

<h4>Bug Correction accurately explicitly flawlessly</h4>
<pre>public class PointCoordinate {
    private int p;
    
    // Bug fix: The parameter masks the current field variable.
    // Ensure accurate assignment using the generic 'this' parameter.
    public void setP(int p) {
        this.p = p; 
    }
}</pre>`;

ANSWERS['2080-q10'] = `<h4>Secure TCP Server and Client processing Logic</h4>
<pre>// ── 1. The Processing Server ──
import java.io.*;
import java.net.*;

public class TCPCalculatorServer {
    public static void main(String[] args) throws Exception {
        ServerSocket srv = new ServerSocket(9050);
        Socket userLink = srv.accept(); 
        
        DataInputStream input = new DataInputStream(userLink.getInputStream());
        DataOutputStream output = new DataOutputStream(userLink.getOutputStream());
        
        int n1 = input.readInt();
        int n2 = input.readInt();
        
        output.writeInt(Math.max(n1, n2));
        
        userLink.close();
        srv.close();
    }
}

// ── 2. The Client Node ──
import java.io.*;
import java.net.*;

public class TCPClientNode {
    public static void main(String[] args) throws Exception {
        Socket link = new Socket("127.0.0.1", 9050);
        
        DataOutputStream output = new DataOutputStream(link.getOutputStream());
        DataInputStream input = new DataInputStream(link.getInputStream());
        
        output.writeInt(55);
        output.writeInt(93);
        
        System.out.println("Max Integer Retrieved: " + input.readInt());
        
        link.close();
    }
}</pre>`;

ANSWERS['2080-q11'] = `<h4>Magic Square Computation</h4>
<p>Evaluates identical row bounds correctly.</p>
<pre>import java.io.File;
import java.util.Scanner;

public class MagicSquareEvaluator {
    public static void main(String[] args) throws Exception {
        int[][] m = new int[3][3];
        Scanner sc = new Scanner(new File("magic.txt"));
        
        for (int r=0; r<3; r++)
            for (int c=0; c<3; c++)
                m[r][c] = sc.nextInt();
                
        int target = m[0][0] + m[0][1] + m[0][2];
        boolean ok = true;

        for (int r=0; r<3; r++) 
            if (m[r][0]+m[r][1]+m[r][2] != target) ok = false;

        for (int c=0; c<3; c++) 
            if (m[0][c]+m[1][c]+m[2][c] != target) ok = false;

        if (m[0][0]+m[1][1]+m[2][2] != target) ok = false;
        if (m[0][2]+m[1][1]+m[2][0] != target) ok = false;

        System.out.println(ok ? "Valid Magic Square" : "Invalid Matrix");
    }
}</pre>`;

ANSWERS['2080-q12'] = `<h4>Swing Menu Engineering efficiently natively</h4>
<pre>import javax.swing.*;

public class StandardMenu extends JFrame {
    public StandardMenu() {
        super("Swing Menu Node");
        JMenuBar rootBar = new JMenuBar();
        JMenu menuFile = new JMenu("File");
        
        JMenuItem itmNew = new JMenuItem("New Form");
        JMenuItem itmSave = new JMenuItem("Save State");
        JMenuItem itmExit = new JMenuItem("Exit");
        
        itmExit.addActionListener(e -> System.exit(0));
        
        menuFile.add(itmNew);
        menuFile.add(itmSave);
        menuFile.addSeparator();
        menuFile.add(itmExit);
        
        rootBar.add(menuFile);
        setJMenuBar(rootBar);
        
        setSize(400, 250);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }

    public static void main(String[] args) {
        new StandardMenu().setVisible(true);
    }
}</pre>`;
