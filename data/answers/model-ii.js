// data/answers/model-ii.js
// Professional answers for Model Set II

ANSWERS['model-ii-q1'] = `<h4>Importance of Multithreading</h4>
<p>Multithreading allows concurrent execution of two or more parts of a program for maximum utilization of CPU. By doing so, it enhances system performance and makes heavy applications highly responsive (preventing GUI freezing while background tasks run).</p>

<h4>Thread Life Cycle</h4>
<ul style="line-height:1.6;">
    <li><strong>New:</strong> Thread created but <code>start()</code> not yet invoked.</li>
    <li><strong>Runnable:</strong> <code>start()</code> invoked. Thread eagerly waits for CPU allocation.</li>
    <li><strong>Running:</strong> Thread scheduler allocates CPU cycles and <code>run()</code> executes.</li>
    <li><strong>Blocked/Waiting:</strong> Thread paused waiting for a lock, sleep timer, or IO.</li>
    <li><strong>Dead:</strong> <code>run()</code> finishes.</li>
</ul>

<h4>Employee Data Program</h4>
<pre>import java.io.*;
import java.util.Scanner;

public class EmployeeArchiver {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.println("Enter Employee Details (ID/Name): ");
        String empData = in.nextLine();
        
        try (FileWriter writer = new FileWriter("emp.doc", true)) {
            writer.write(empData + "\\n");
            System.out.println("Written to Disk.");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}</pre>`;

ANSWERS['model-ii-q2'] = `<h4>Composite Calculator Form</h4>
<pre>import javax.swing.*;
import java.awt.*;

public class CompositeCalculator extends JFrame {
    
    private JTextField t1, t2, txtResult;
    
    public CompositeCalculator() {
        super("Enterprise Calculator");
        setLayout(new BorderLayout(10, 10)); 
        
        // --- NORTH PANEL ---
        JPanel pnlNorth = new JPanel();
        pnlNorth.setBackground(Color.DARK_GRAY);
        JLabel titleLabel = new JLabel("System Calculator");
        titleLabel.setForeground(Color.WHITE);
        pnlNorth.add(titleLabel);
        add(pnlNorth, BorderLayout.NORTH);
        
        // --- EAST PANEL ---
        JPanel pnlEast = new JPanel(new GridLayout(4, 1, 5, 5));
        JButton addBtn = new JButton("Add [+]");
        JButton subBtn = new JButton("Subtract [-]");
        JButton mulBtn = new JButton("Multiply [*]");
        JButton divBtn = new JButton("Divide [/]");
        pnlEast.add(addBtn); pnlEast.add(subBtn);
        pnlEast.add(mulBtn); pnlEast.add(divBtn);
        add(pnlEast, BorderLayout.EAST);
        
        // --- CENTER PANEL ---
        JPanel pnlCenter = new JPanel(new GridLayout(3, 2, 5, 5));
        t1 = new JTextField(); t2 = new JTextField();
        txtResult = new JTextField(); txtResult.setEditable(false);
        pnlCenter.add(new JLabel("First Number:")); pnlCenter.add(t1);
        pnlCenter.add(new JLabel("Second Number:")); pnlCenter.add(t2);
        pnlCenter.add(new JLabel("Result:")); pnlCenter.add(txtResult);
        add(pnlCenter, BorderLayout.CENTER);
        
        // --- EVENT HANDLING ---
        addBtn.addActionListener(e -> calculate((a,b) -> a+b));
        subBtn.addActionListener(e -> calculate((a,b) -> a-b));
        mulBtn.addActionListener(e -> calculate((a,b) -> a*b));
        divBtn.addActionListener(e -> calculate((a,b) -> a/b));
        
        setSize(400, 200);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
    }
    
    private void calculate(ArithmeticOperator op) {
        try {
            double num1 = Double.parseDouble(t1.getText());
            double num2 = Double.parseDouble(t2.getText());
            txtResult.setText(String.valueOf(op.execute(num1, num2)));
        } catch(Exception ex) {
            JOptionPane.showMessageDialog(this, "Numeric input fault.");
        }
    }
    
    interface ArithmeticOperator { 
        double execute(double a, double b); 
    }
    
    public static void main(String[] args) {
        new CompositeCalculator().setVisible(true);
    }
}</pre>`;

ANSWERS['model-ii-q3'] = `<h4>Java Servlets</h4>
<p>A <strong>Servlet</strong> is a core Java technology used to process client requests (HTTP), generate HTML web pages, and connect visual forms with background databases.</p>

<h4>1. Registration Frontend (index.html)</h4>
<pre>&lt;form action="regServlet" method="POST"&gt;
    Company Name: &lt;input type="text" name="cmp"&gt;&lt;br&gt;
    City: &lt;input type="text" name="city"&gt;&lt;br&gt;
    ESTD: &lt;input type="text" name="estd"&gt;&lt;br&gt;
    &lt;input type="submit" value="Save Record"&gt;
&lt;/form&gt;</pre>

<h4>2. Servlet DB Insertion Handling (SaveServlet.java)</h4>
<pre>import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import java.sql.*;

public class SaveServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res) throws IOException {
        res.setContentType("text/html");
        PrintWriter out = res.getWriter();
        
        String strCmp = req.getParameter("cmp");
        String strCity = req.getParameter("city");
        int estYear = Integer.parseInt(req.getParameter("estd"));
        
        try (Connection con = DriverManager.getConnection("jdbc:mysql://localhost/db", "root", "dev");
             PreparedStatement pst = con.prepareStatement("INSERT INTO companies VALUES(?,?,?)")) {
             
             pst.setString(1, strCmp);
             pst.setString(2, strCity);
             pst.setInt(3, estYear);
             pst.executeUpdate();
             out.print("&lt;h1&gt;Data Synced.&lt;/h1&gt;");
             
        } catch (SQLException e) {
             out.print("&lt;h1&gt;DB Error.&lt;/h1&gt;");
        }
    }
}</pre>`;

ANSWERS['model-ii-q4'] = `<h4>Keyword Distinctions: final, finally, and finalize</h4>
<table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Keyword</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Type</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Architectural Role</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>final</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Access Modifier</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Locks code mutations. Prevents inheritance of classes, prevents overriding of methods, and creates constants.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>finally</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Code Block</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Attached to try-catch structures. Executes unconditionally to close critical streams and DB hardware connections.</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>finalize()</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Method</td>
    <td style="padding: 10px; border: 1px solid var(--border);">A legacy object method invoked by the Java Garbage Collector immediately before an object drops out of memory.</td>
  </tr>
</table>`;

ANSWERS['model-ii-q5'] = `<h4>Exceptions vs Errors</h4>
<ul style="line-height:1.6;">
    <li><strong>Error:</strong> Represents unrecoverable system crashes (e.g. <code>OutOfMemoryError</code>). Developers should not attempt to catch them.</li>
    <li><strong>Exception:</strong> Represents reasonable programmatic issues (e.g. <code>FileNotFoundException</code>, <code>ArithmeticException</code>) from which the application can recover.</li>
</ul>

<h4>throw vs throws</h4>
<table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>throw</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">A command utilized inside a method to manually spawn a new exception object (e.g., <code>throw new Exception("Crash");</code>).</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>throws</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">A declaration keyword affixed to a method signature, warning that this method might fail, pushing handling duty to the caller.</td>
  </tr>
</table>

<h4>Required Finally Blocks</h4>
<p>The <code>finally</code> block operates importantly because without it, encountering code-level exceptions abruptly skips unexecuted code resulting in memory leaks and database congestion.</p>`;

ANSWERS['model-ii-q6'] = `<h4>FlowLayout Manager</h4>
<p>The <strong>FlowLayout</strong> maps components sequentially in a direct line, horizontally left-to-right. Once a boundary wall is struck, it wraps underneath forming a new row. It evaluates preferred size.</p>

<h4>Key Constructors</h4>
<ul>
   <li><code>new FlowLayout()</code> - Default center alignment, 5px gaps.</li>
   <li><code>new FlowLayout(FlowLayout.RIGHT)</code> - Right alignment, 5px gaps.</li>
   <li><code>new FlowLayout(FlowLayout.LEFT, 10, 20)</code> - Left alignment, 10px horizontal gap, 20px vertical gap.</li>
</ul>

<pre>import javax.swing.*;
import java.awt.*;

public class EngineFlow extends JFrame {
    public EngineFlow() {
        setLayout(new FlowLayout(FlowLayout.CENTER, 15, 15));
        
        add(new JButton("Node Alpha"));
        add(new JButton("Node Beta"));
        add(new JButton("Node Gamma"));
        
        setSize(250, 150);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
    }
}</pre>`;

ANSWERS['model-ii-q7'] = `<h4>Employee Form Creation</h4>
<pre>import javax.swing.*;
import java.awt.*;

public class EmpDashboard extends JFrame {
    public EmpDashboard() {
        super("Personnel Form");
        
        setLayout(new GridLayout(4, 2, 8, 8));
        
        // Core Inputs 
        add(new JLabel("  Registry ID:"));
        add(new JTextField(15));
        
        add(new JLabel("  Officer Name:"));
        add(new JTextField(15));
        
        add(new JLabel("  Salary Scale:"));
        add(new JTextField(15));
        
        // Controller Action Bounds 
        JPanel pnlBtns = new JPanel(new FlowLayout());
        pnlBtns.add(new JButton("Submit"));
        pnlBtns.add(new JButton("Cancel"));
        
        add(new JLabel("")); 
        add(pnlBtns);
        
        setSize(300, 180);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
    }
}</pre>`;

ANSWERS['model-ii-q8'] = `<h4>Adapter Classes</h4>
<p>An <strong>Adapter Class</strong> is an abstract built-in JVM class providing empty body implementations spanning across every mandatory method belonging to a complex Listener interface.</p>

<h4>Architectural Advantages</h4>
<p>Implementing pure listener interfaces forces developers to override all definitions blindly even when not needed. Rather than deploying empty confusing blocks, programmers extend adapters safely.</p>
<p>Listeners require implementing all methods (e.g., all 5 MouseListener methods). Adapters implement all methods with empty bodies for you. Using an adapter lets you override only the single specific event method you actually care about, eliminating boilerplate code.</p>

<pre>// Without Adapter (Listener Interface Forces heavy boilerplate)
panel.addMouseListener(new MouseListener() {
    public void mouseClicked(MouseEvent e) { /* Custom Logic */ }
    public void mouseEntered(MouseEvent e) {} // Useless Boilerplate
    public void mouseExited(MouseEvent e) {}  
    public void mousePressed(MouseEvent e) {} 
    public void mouseReleased(MouseEvent e) {}
});

// With Adapter (Clean design)
panel.addMouseListener(new MouseAdapter() {
    public void mouseClicked(MouseEvent e) {
        System.out.println("Handled.");
    }
});</pre>`;

ANSWERS['model-ii-q9'] = `<h4>Prepared Statements within JDBC</h4>
<p>A <code>PreparedStatement</code> represents a pre-compiled SQL query. Instead of the database parsing the SQL string on every execution, it parses it once. Variables are then bound dynamically using <code>?</code> placeholders.</p>

<h4>Why it is highly useful:</h4>
<ul>
   <li><strong>Security:</strong> Eliminates SQL Injection vulnerabilities.</li>
   <li><strong>Performance:</strong> Code executes much faster inside loops because caching accelerates performance.</li>
</ul>

<pre>String baseQuery = "UPDATE network_nodes SET status = ? WHERE ip_address = ?";
PreparedStatement pst = systemConnection.prepareStatement(baseQuery);

pst.setString(1, "OFFLINE");
pst.setString(2, "192.168.1.1");

int rowsModified = pst.executeUpdate();</pre>`;

ANSWERS['model-ii-q10'] = `<h4>Writing TCP Programs</h4>

<p><strong>Server Steps:</strong></p>
<ol>
   <li>Create a <code>ServerSocket(port)</code>.</li>
   <li>Call <code>accept()</code> to wait for client connections.</li>
   <li>Extract streams from the generated Socket.</li>
   <li>Process data, then close streams.</li>
</ol>

<p><strong>Client Steps:</strong></p>
<ol>
   <li>Create a <code>Socket(IP, port)</code>.</li>
   <li>Extract streams to read and write.</li>
   <li>Close the socket.</li>
</ol>

<pre>// 1. Server Application
ServerSocket hub = new ServerSocket(9000);
Socket peer = hub.accept();
PrintWriter dispatch = new PrintWriter(peer.getOutputStream(), true);
dispatch.println("Server Acknowledged.");

// 2. Client Application
Socket node = new Socket("localhost", 9000);
BufferedReader gateway = new BufferedReader(new InputStreamReader(node.getInputStream()));
System.out.println("Intercepted: " + gateway.readLine());</pre>`;

ANSWERS['model-ii-q11'] = `<h4>JavaFX vs Swing </h4>
<p>Unlike Swing, which draws components using raw older software rendering logic, JavaFX relies upon hardware-accelerated graphics pipelines. FX also separates visual styling into CSS stylesheets and layouts into XML documents.</p>

<h4>JavaFX Number Summation Dashboard</h4>
<pre>import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

public class BasicAdder extends Application {
    @Override
    public void start(Stage win) {
        TextField numX = new TextField();
        TextField numY = new TextField();
        Button execBtn = new Button("Summate Values");
        Label answerHub = new Label("Result: ");
        
        execBtn.setOnAction(e -> {
           int total = Integer.parseInt(numX.getText()) + Integer.parseInt(numY.getText());
           answerHub.setText("Result: " + total);
        });
        
        VBox layoutNode = new VBox(10, numX, numY, execBtn, answerHub);
        win.setScene(new Scene(layoutNode, 200, 200));
        win.show();
    }
}</pre>`;

ANSWERS['model-ii-q12'] = `<h4>RMI, Stub, and Skeleton</h4>
<p><strong>Remote Method Invocation (RMI)</strong> allows a Java object residing in one virtual machine to invoke methods on an object existing in another virtual machine (typically across a network).</p>

<h4>The Proxy Objects</h4>
<ul>
    <li><strong>Stub (Client Machine):</strong> Intercepts method calls, packs the parameters (Marshalling), and forwards the network packet over to the connected server.</li>
    <li><strong>Skeleton (Server Machine):</strong> Receives the packet, unpacks the data (Unmarshalling), invokes the method on the actual host object, and returns the computed result back downstream to the Stub.</li>
</ul>

<h4>Role in Distributed Systems</h4>
<p>By relying entirely on the Stub and Skeleton interface boundaries, RMI simplifies architectural coding. Developers write standard method calls as if the remote server object was situated right on their local hard drive, hiding extreme network complexity.</p>`;
