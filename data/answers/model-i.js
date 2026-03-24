// data/answers/model-i.js
// Professional answers for Model Set I

ANSWERS['model-i-q1'] = `<h4>The Final Modifier</h4>
<p>The <code>final</code> keyword rigidly locks Java entities prohibiting modification globally.</p>
<ul style="line-height: 1.6;">
  <li><strong>Final Variables:</strong> Creates static constants. Once assigned, memory strictly rejects reassignment.</li>
  <li><strong>Final Methods:</strong> Explicitly blocks inherited child classes from overriding or altering the original algorithm.</li>
  <li><strong>Final Classes:</strong> Entirely prohibits inheritance. No class can <code>extend</code> a final class (e.g. <code>java.lang.String</code>).</li>
</ul>

<pre>final class UltimateEngine {
    // 1. Final Variable
    final double MAX_SPEED = 320.5;

    // 2. Final Method
    final void igniteSequence() {
        // MAX_SPEED = 400.0; // ERROR: Cannot assign a value to final variable
        System.out.println("Ignition locked at " + MAX_SPEED);
    }
}
// class SubEngine extends UltimateEngine {} // ERROR: Cannot inherit from final class</pre>`;

ANSWERS['model-i-q2'] = `<h4>Swing Login Module with Key Bindings</h4>
<p>This program processes hardware key presses (<code>l</code> to Login, <code>c</code> to Clear) seamlessly.</p>

<pre>import javax.swing.*;
import java.awt.*;
import java.awt.event.KeyAdapter;
import java.awt.event.KeyEvent;
import java.sql.*;

public class AuthModule extends JFrame {
    private JTextField txtId;
    private JPasswordField txtPass;
    
    public AuthModule() {
        super("System Login");
        setLayout(new GridLayout(3, 2, 10, 10));
        
        add(new JLabel("  User ID:")); txtId = new JTextField(); add(txtId);
        add(new JLabel("  Password:")); txtPass = new JPasswordField(); add(txtPass);
        
        JButton btnOk = new JButton("OK (Press L)");
        JButton btnCancel = new JButton("Cancel (Press C)");
        add(btnOk); add(btnCancel);
        
        // Universal Key Adapter logic gracefully
        KeyAdapter hardwareEngine = new KeyAdapter() {
            @Override
            public void keyPressed(KeyEvent e) {
                if(e.getKeyChar() == 'l' || e.getKeyChar() == 'L') checkDB();
                else if(e.getKeyChar() == 'c' || e.getKeyChar() == 'C') clearFields();
            }
        };
        
        // Attaching the listener across all focusable components
        txtId.addKeyListener(hardwareEngine);
        txtPass.addKeyListener(hardwareEngine);
        btnOk.addKeyListener(hardwareEngine);
        
        btnOk.addActionListener(e -> checkDB());
        btnCancel.addActionListener(e -> clearFields());
        
        setSize(300, 150);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }
    
    private void clearFields() {
        txtId.setText("");
        txtPass.setText("");
        txtId.requestFocus();
    }
    
    private void checkDB() {
        try (Connection con = DriverManager.getConnection("jdbc:mysql://localhost/account", "root", "dev");
             PreparedStatement pst = con.prepareStatement("SELECT * FROM user WHERE Uid=? AND Password=?")) {
            pst.setString(1, txtId.getText());
            pst.setString(2, new String(txtPass.getPassword()));
            if(pst.executeQuery().next()) JOptionPane.showMessageDialog(this, "Success!");
            else JOptionPane.showMessageDialog(this, "Access Denied.");
        } catch (SQLException ex) { ex.printStackTrace(); }
    }
    
    public static void main(String[] args) {
        new AuthModule().setVisible(true);
    }
}</pre>`;

ANSWERS['model-i-q3'] = `<h4>JSP Implicit Object Scopes</h4>
<ul style="line-height: 1.6;">
    <li><strong>Page Scope:</strong> Variables strictly exist solely within the executing JSP page. Destroyed upon rendering.</li>
    <li><strong>Request Scope:</strong> Data persists exclusively during the single HTTP request lifecycle exactly securely.</li>
    <li><strong>Session Scope:</strong> Stores specific private client data universally across multiple page navigations smoothly.</li>
    <li><strong>Application Scope:</strong> Global memory space shared parallel across all users within the entire servlet context stably.</li>
</ul>

<h4>Simple Interest Evaluation Engine</h4>
<p><strong>HTML Form (input.html)</strong></p>
<pre>&lt;form action="interest.jsp" method="POST"&gt;
    Principal: &lt;input name="p"&gt;&lt;br&gt;
    Time: &lt;input name="t"&gt;&lt;br&gt;
    Rate: &lt;input name="r"&gt;&lt;br&gt;
    &lt;input type="submit" value="Calculate"&gt;
&lt;/form&gt;</pre>

<p><strong>JSP Processor (interest.jsp)</strong></p>
<pre>&lt;%@ page language="java" %&gt;
&lt;h3&gt;Interest Output:&lt;/h3&gt;
&lt;%
    double p = Double.parseDouble(request.getParameter("p"));
    double t = Double.parseDouble(request.getParameter("t"));
    double r = Double.parseDouble(request.getParameter("r"));
    double interest = (p * t * r) / 100.0;
    out.print("Net SI: " + interest);
%&gt;</pre>`;

ANSWERS['model-i-q4'] = `<h4>Object Serialization Engine</h4>
<p>Seamlessly flushing Java Object memory payloads directly onto physical hard drives utilizing <code>ObjectOutputStream</code>.</p>
<pre>import java.io.*;

// The class MUST explicitly implement Serializable marking it safe 
class Employee implements Serializable {
    String empId;
    String name;
    
    public Employee(String id, String n) {
        this.empId = id;
        this.name = n;
    }
}

public class ArchiverNode {
    public static void main(String[] args) {
        Employee worker = new Employee("E-99", "Asmin");
        
        try (ObjectOutputStream archiver = new ObjectOutputStream(new FileOutputStream("emp.doc"))) {
            // Marshalling memory structure exactly onto disk binary bounds
            archiver.writeObject(worker);
            System.out.println("Employee fully successfully serialized.");
        } catch (IOException ex) {
            ex.printStackTrace();
        }
    }
}</pre>`;

ANSWERS['model-i-q5'] = `<h4>Layout Managers</h4>
<p><strong>Layout Managers</strong> are algorithms governing the architectural placement, scaling, and rigid alignment of visual components inside Swing containers natively across diverse hardware resolutions.</p>

<h4>GridBagLayout Engine</h4>
<p>The most advanced and highly flexible layout natively. It places UI components within grids strictly allowing arbitrary heights, lengths, and stretching coefficients natively mapped via <code>GridBagConstraints</code>.</p>
<pre>import javax.swing.*;
import java.awt.*;

public class GridBagDemo extends JFrame {
    public GridBagDemo() {
        setLayout(new GridBagLayout());
        GridBagConstraints gbc = new GridBagConstraints();
        
        gbc.gridx = 0; gbc.gridy = 0; 
        add(new JButton("Node 1"), gbc);
        
        gbc.gridx = 1; gbc.gridy = 0; 
        add(new JButton("Node 2"), gbc);
        
        // Stretching across exactly two column coordinates 
        gbc.gridx = 0; gbc.gridy = 1; 
        gbc.gridwidth = 2; 
        gbc.fill = GridBagConstraints.HORIZONTAL;
        add(new JButton("Wide Node 3"), gbc);
        
        setSize(300, 200);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }
}</pre>`;

ANSWERS['model-i-q6'] = `<h4>The Action Command Property</h4>
<p>An <strong>Action Command</strong> natively attaches a hidden logical string explicitly inside a generic UI component (like a JButton). During an <code>ActionEvent</code> trigger, this exact string is retrieved directly utilizing <code>e.getActionCommand()</code> cleanly securely avoiding tightly evaluating superficial Button UI text physically.</p>
<pre>import javax.swing.*;
import java.awt.event.*;

public class CmdEngine extends JFrame {
    public CmdEngine() {
        JButton btnDelete = new JButton("Remove Profile");
        
        // Attaching a permanent structural logic string safely 
        btnDelete.setActionCommand("CMD_DEL_USER");
        
        btnDelete.addActionListener(e -> {
            // Evaluating internal semantic payload smoothly 
            if (e.getActionCommand().equals("CMD_DEL_USER")) {
                System.out.println("Executing explicit deletion perfectly.");
            }
        });
        
        add(btnDelete);
        setSize(200, 100);
    }
}</pre>`;

ANSWERS['model-i-q7'] = `<h4>Understanding SQL Exceptions</h4>
<p>An <code>SQLException</code> perfectly halts JDBC operations signaling catastrophic backend routing failures.</p>
<ul style="line-height: 1.6;">
    <li><strong>Causes:</strong> Syntax errors, severe database downtime, invalid table structures, authorization bounds natively.</li>
    <li><strong>Handling:</strong> Bound directly utilizing explicit try-catch infrastructure extracting <code>getErrorCode()</code> smoothly.</li>
</ul>
<pre>try {
    Connection link = DriverManager.getConnection("jdbc:mysql://localhost/db", "admin", "pass");
    link.createStatement().execute("SELECT * FROM invalid_table");
} catch (SQLException e) {
    System.err.println("DB Crash State: " + e.getMessage());
    System.err.println("Vendor Code: " + e.getErrorCode());
}</pre>`;

ANSWERS['model-i-q8'] = `<h4>TCP Factorial Communication Engine</h4>
<pre>// Server Node
import java.io.*;
import java.net.*;

public class FactorialServer {
    public static void main(String[] args) throws Exception {
        ServerSocket srv = new ServerSocket(5050);
        Socket link = srv.accept();
        
        DataInputStream in = new DataInputStream(link.getInputStream());
        DataOutputStream out = new DataOutputStream(link.getOutputStream());
        
        int payload = in.readInt();
        long result = 1;
        for(int i=1; i<=payload; i++) result *= i;
        
        out.writeLong(result);
        link.close();
        srv.close();
    }
}

// Client Node
import java.io.*;
import java.net.*;

public class FactorialClient {
    public static void main(String[] args) throws Exception {
        Socket link = new Socket("localhost", 5050);
        
        DataOutputStream out = new DataOutputStream(link.getOutputStream());
        DataInputStream in = new DataInputStream(link.getInputStream());
        
        out.writeInt(6); // Transmit 6 natively
        System.out.println("Processing Output: " + in.readLong());
        
        link.close();
    }
}</pre>`;

ANSWERS['model-i-q9'] = `<h4>JavaFX Contrast vs Swing</h4>
<ul style="line-height: 1.6;">
    <li><strong>Rendering Engine:</strong> FX utilizes robust hardware accelerating graphic pipelines cleanly natively; Swing relies upon older sluggish pure Java pipelines.</li>
    <li><strong>UI Structuring:</strong> FX strictly uses elegant modular XML (FXML) and CSS files natively. Swing requires purely Java hardcoding securely.</li>
</ul>
<h4>Steps to Build a JavaFX UI</h4>
<ol>
    <li>Extend <code>javafx.application.Application</code> explicitly efficiently.</li>
    <li>Override the core <code>start(Stage primaryStage)</code> framework natively.</li>
    <li>Design UI controls linearly dropping them within Layout Panes seamlessly.</li>
    <li>Embed exactly into a new <code>Scene</code>.</li>
    <li>Set the Scene tightly natively rendering using cleanly <code>primaryStage.show()</code>.</li>
</ol>`;

ANSWERS['model-i-q10'] = `<h4>Architectural Java Servlet Programming Mechanisms</h4>
<p>Servlets are inherently built natively extending exactly three rigid structural bounds safely:</p>
<ol>
    <li>Implementing the raw <code>javax.servlet.Servlet</code> interface directly safely.</li>
    <li>Extending <code>javax.servlet.GenericServlet</code> (Protocol independent explicitly).</li>
    <li>Extending <code>javax.servlet.http.HttpServlet</code> (Heavy HTTP explicit parsing correctly smoothly).</li>
</ol>
<pre>import javax.servlet.*;
import javax.servlet.http.*;
import java.io.IOException;

public class BasicWebExecute extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest rq, HttpServletResponse rs) throws IOException {
        rs.setContentType("text/plain");
        rs.getWriter().println("Routing Execute Cleanly.");
    }
}</pre>`;

ANSWERS['model-i-q11'] = `<h4>CORBA vs RMI Architectural Contrast</h4>
<table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background: var(--bg-tertiary); text-align: left;">
    <th style="padding: 10px; border: 1px solid var(--border);">Distinction Layer</th>
    <th style="padding: 10px; border: 1px solid var(--border);">Java Remote Method Invocation (RMI)</th>
    <th style="padding: 10px; border: 1px solid var(--border);">CORBA</th>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Programming Language</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Restricted exclusively to Java ecosystem.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Language independent (e.g., C++ servers, Python clients).</td>
  </tr>
  <tr>
    <td style="padding: 10px; border: 1px solid var(--border);"><strong>Network Protocol Payload</strong></td>
    <td style="padding: 10px; border: 1px solid var(--border);">Uses internal JRMP standard.</td>
    <td style="padding: 10px; border: 1px solid var(--border);">Uses universal IIOP standard.</td>
  </tr>
</table>

<h4>Interface Definition Language (IDL)</h4>
<p>To bridge language gaps between completely different architectures (like C++ and Java), CORBA uses IDL. IDL acts as a platform-agnostic architectural contract that defines object interfaces independently of any programming language. It allows specialized compilers to automatically generate precise networking stubs and skeletons for the specific languages being used by the client and server, ensuring interoperability.</p>`;

ANSWERS['model-i-q12'] = `<h4>Thread Synchronization Priority</h4>
<p>In multithreaded environments, synchronization is essential precisely because identical hardware threads sharing process limits can concurrently modify shared memory locations simultaneously in an uncoordinated manner. Whenever concurrent threads edit shared variables concurrently without locks, data collisions known as Race Conditions manifest.</p>
<pre>class Account {
    int cache = 100;
    
    // Explicit synchronization lock safely avoids Race Conditions 
    public synchronized void adjustLogic() {
        cache = cache + 50; 
    }
}</pre>`;
