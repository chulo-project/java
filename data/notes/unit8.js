// notes/unit8.js
NOTES[8] = `
<h2>🔗 Unit 8: RMI and CORBA</h2>

<h3>8.1 Remote Method Invocation (RMI)</h3>
<h4>RMI Architecture</h4>
<pre>Client → Stub → [Network] → Skeleton → Remote Object (Server)</pre>
<p>Three layers:</p>
<ul>
<li><strong>Stub/Skeleton Layer</strong> — Proxies for client/server communication</li>
<li><strong>Remote Reference Layer</strong> — Handles references to remote objects</li>
<li><strong>Transport Layer</strong> — TCP/IP connection management</li>
</ul>

<h4>Stub and Skeleton</h4>
<table>
<tr><th>Stub (Client-side)</th><th>Skeleton (Server-side)</th></tr>
<tr><td>Proxy for remote object</td><td>Dispatches calls to actual object</td></tr>
<tr><td>Marshals parameters</td><td>Unmarshals parameters</td></tr>
<tr><td>Sends request over network</td><td>Receives request</td></tr>
<tr><td>Receives return value</td><td>Sends return value back</td></tr>
</table>

<h4>Steps to Create RMI Application</h4>
<pre>// Step 1: Define Remote Interface
import java.rmi.*;
public interface Calculator extends Remote {
    int factorial(int n) throws RemoteException;
}

// Step 2: Implement Remote Interface
import java.rmi.server.*;
public class CalculatorImpl extends UnicastRemoteObject
        implements Calculator {
    public CalculatorImpl() throws RemoteException { super(); }

    public int factorial(int n) throws RemoteException {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
}

// Step 3: Create Server
import java.rmi.registry.*;
public class Server {
    public static void main(String[] args) throws Exception {
        CalculatorImpl calc = new CalculatorImpl();
        LocateRegistry.createRegistry(1099);
        Naming.rebind("rmi://localhost/Calculator", calc);
        System.out.println("Server ready!");
    }
}

// Step 4: Create Client
public class Client {
    public static void main(String[] args) throws Exception {
        Calculator calc = (Calculator)
            Naming.lookup("rmi://localhost/Calculator");
        int result = calc.factorial(5);
        System.out.println("Factorial: " + result); // 120
    }
}</pre>

<div class="exam-tip"><strong>📌 EXAM TIP:</strong> RMI application with factorial is literally the 2077 question! Also asked in 2078, 2080, Model I, Model II.</div>

<h3>8.2 CORBA</h3>
<h4>RMI vs CORBA</h4>
<table>
<tr><th>Feature</th><th>RMI</th><th>CORBA</th></tr>
<tr><td>Language</td><td>Java only</td><td>Language independent</td></tr>
<tr><td>Protocol</td><td>JRMP</td><td>IIOP (Internet Inter-ORB Protocol)</td></tr>
<tr><td>Interface</td><td>Java interface</td><td>IDL (Interface Definition Language)</td></tr>
<tr><td>Complexity</td><td>Simpler</td><td>More complex</td></tr>
<tr><td>Object Passing</td><td>Pass by value/reference</td><td>Pass by reference only</td></tr>
<tr><td>Platform</td><td>Java platform</td><td>Any platform</td></tr>
</table>

<h4>CORBA Architecture</h4>
<pre>Client → IDL Stub → ORB → [Network] → ORB → IDL Skeleton → Server Object</pre>

<h4>IDL (Interface Definition Language)</h4>
<pre>// Calculator.idl
module CalculatorModule {
    interface Calculator {
        long add(in long a, in long b);
        long subtract(in long a, in long b);
    };
};

// Compile IDL to generate stub/skeleton:
// idlj -fall Calculator.idl</pre>

<div class="exam-tip"><strong>📌 EXAM TIP:</strong> RMI vs CORBA asked in 2078, 2080, Model I! IDL asked in 2081!</div>

<h4>Simple CORBA Steps</h4>
<ol>
<li>Write IDL file defining interfaces</li>
<li>Compile IDL with <code>idlj</code> to generate Java stubs/skeletons</li>
<li>Implement the server (servant) class</li>
<li>Create server program (register with ORB and naming service)</li>
<li>Create client program (lookup remote object, invoke methods)</li>
<li>Start naming service: <code>orbd -ORBInitialPort 1050</code></li>
<li>Run server, then client</li>
</ol>
`;
