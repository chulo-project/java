// notes/unit1.js
NOTES[1] = `
<h2>☕ Unit 1: Programming in Java</h2>

<h3>1.1 Java Architecture &amp; Basics</h3>
<h4>Java Architecture</h4>
<p>Java follows <strong>Write Once, Run Anywhere (WORA)</strong> principle. The architecture consists of:</p>
<ul>
<li><strong>JDK (Java Development Kit)</strong> — Complete development environment (JRE + tools like javac, jar, javadoc)</li>
<li><strong>JRE (Java Runtime Environment)</strong> — Runtime libraries + JVM</li>
<li><strong>JVM (Java Virtual Machine)</strong> — Executes bytecode, platform-specific</li>
</ul>
<pre>Source (.java) → javac → Bytecode (.class) → JVM → Native Code</pre>

<h4>Java Buzzwords</h4>
<table>
<tr><th>Buzzword</th><th>Meaning</th></tr>
<tr><td>Simple</td><td>No pointers, no operator overloading, automatic GC</td></tr>
<tr><td>Object-Oriented</td><td>Everything is object (except primitives)</td></tr>
<tr><td>Platform Independent</td><td>Bytecode runs on any JVM</td></tr>
<tr><td>Secure</td><td>No explicit pointers, bytecode verifier, security manager</td></tr>
<tr><td>Robust</td><td>Strong type checking, exception handling, GC</td></tr>
<tr><td>Multithreaded</td><td>Built-in thread support</td></tr>
<tr><td>Distributed</td><td>RMI, socket programming support</td></tr>
</table>

<h4>Path and ClassPath</h4>
<ul>
<li><strong>PATH</strong> — OS environment variable pointing to JDK's <code>bin/</code> directory (for javac, java commands)</li>
<li><strong>CLASSPATH</strong> — Tells JVM where to find <code>.class</code> files and libraries</li>
</ul>
<pre>// Setting PATH (Windows)
set PATH=%PATH%;C:\\Program Files\\Java\\jdk\\bin

// Setting CLASSPATH
set CLASSPATH=.;C:\\mylibs\\mylib.jar</pre>

<div class="exam-tip"><strong>📌 EXAM TIP:</strong> Path vs ClassPath difference is asked in 2081!</div>

<h3>1.2 OOP Concepts</h3>
<h4>Arrays</h4>
<pre>// Declaration and initialization
int[] arr = new int[5];
int[] arr2 = {1, 2, 3, 4, 5};
String[][] matrix = new String[3][4]; // 2D array</pre>

<h4>For-each Loop</h4>
<pre>int[] nums = {10, 20, 30};
for (int n : nums) {
    System.out.println(n);
}</pre>

<h4>Class and Object</h4>
<pre>class Student {
    private String name;
    private int roll;

    public Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    public void display() {
        System.out.println(name + " - " + roll);
    }
}

Student s = new Student("Ram", 1);
s.display();</pre>

<h4>Method Overloading</h4>
<p>Same method name, different parameters (compile-time polymorphism):</p>
<pre>class Calculator {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }
}</pre>

<h4>Access Modifiers</h4>
<table>
<tr><th>Modifier</th><th>Class</th><th>Package</th><th>Subclass</th><th>World</th></tr>
<tr><td>public</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
<tr><td>protected</td><td>✅</td><td>✅</td><td>✅</td><td>❌</td></tr>
<tr><td>default</td><td>✅</td><td>✅</td><td>❌</td><td>❌</td></tr>
<tr><td>private</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td></tr>
</table>

<h4>Interface</h4>
<pre>interface Drawable {
    void draw(); // abstract by default
    default void info() { System.out.println("Drawable"); }
}

class Circle implements Drawable {
    public void draw() { System.out.println("Drawing circle"); }
}</pre>

<h4>Inner Class</h4>
<pre>class Outer {
    class Inner {
        void display() { System.out.println("Inner class"); }
    }
}
// Creates: Outer.class and Outer$Inner.class</pre>
<div class="exam-tip"><strong>📌 EXAM TIP:</strong> Inner class and class file naming asked in 2081!</div>

<h4>Final and Static Modifiers</h4>
<table>
<tr><th>Keyword</th><th>With Variable</th><th>With Method</th><th>With Class</th></tr>
<tr><td>final</td><td>Constant</td><td>Cannot override</td><td>Cannot extend</td></tr>
<tr><td>static</td><td>Shared across instances</td><td>Belongs to class</td><td>Only for inner class</td></tr>
</table>

<h4>Packages</h4>
<pre>// Creating package
package com.myapp.utils;

public class MathHelper {
    public static int square(int n) { return n * n; }
}

// Using package
import com.myapp.utils.MathHelper;
System.out.println(MathHelper.square(5));</pre>

<h4>Inheritance &amp; Overriding</h4>
<pre>class Animal {
    void sound() { System.out.println("Some sound"); }
}

class Dog extends Animal {
    @Override
    void sound() { System.out.println("Bark!"); }
}
// Java does NOT support multiple inheritance with classes
// Use interfaces instead</pre>
<div class="exam-tip"><strong>📌 EXAM TIP:</strong> Why no multiple inheritance with classes? Asked in 2077!</div>

<h3>1.3 Exception Handling</h3>
<pre>try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
} catch (Exception e) {
    System.out.println("General error: " + e.getMessage());
} finally {
    System.out.println("Always executes!");
}</pre>

<h4>throw vs throws</h4>
<table>
<tr><th>throw</th><th>throws</th></tr>
<tr><td>Used inside method body</td><td>Used in method signature</td></tr>
<tr><td>Throws one exception</td><td>Declares multiple exceptions</td></tr>
<tr><td><code>throw new IOException("err")</code></td><td><code>void read() throws IOException</code></td></tr>
</table>

<h4>Custom Exception</h4>
<pre>class AgeException extends Exception {
    public AgeException(String msg) { super(msg); }
}

void checkAge(int age) throws AgeException {
    if (age < 18) throw new AgeException("Under 18!");
}</pre>

<h4>final vs finally vs finalize</h4>
<table>
<tr><th>final</th><th>finally</th><th>finalize</th></tr>
<tr><td>Keyword (constant/no-override/no-extend)</td><td>Block after try-catch, always runs</td><td>Method called by GC before object destruction</td></tr>
</table>
<div class="exam-tip"><strong>📌 EXAM TIP:</strong> final/finally/finalize difference asked in Model II!</div>

<h3>1.4 Multithreading</h3>
<h4>Thread Life Cycle</h4>
<pre>New → start() → Runnable → run() → Running → Dead
                    ↕ (sleep/wait/blocked)
                 Waiting/Blocked</pre>

<h4>Creating Threads</h4>
<pre>// Method 1: Extending Thread
class MyThread extends Thread {
    public void run() {
        System.out.println("Thread running: " + getName());
    }
}

// Method 2: Implementing Runnable
class MyRunnable implements Runnable {
    public void run() {
        System.out.println("Runnable running");
    }
}

new MyThread().start();
new Thread(new MyRunnable()).start();</pre>

<h4>Thread Synchronization</h4>
<p>Without synchronization, multiple threads accessing shared data causes <strong>race conditions</strong>.</p>
<pre>class Counter {
    private int count = 0;

    // Synchronized method
    public synchronized void increment() {
        count++;
    }

    // Synchronized block
    public void incrementBlock() {
        synchronized(this) {
            count++;
        }
    }
}</pre>
<div class="exam-tip"><strong>📌 EXAM TIP:</strong> Thread synchronization is asked in 2077, 2080, Model I, Model II!</div>

<h3>1.5 File I/O &amp; Serialization</h3>
<h4>Byte vs Character Streams</h4>
<table>
<tr><th>Byte Streams</th><th>Character Streams</th></tr>
<tr><td>InputStream / OutputStream</td><td>Reader / Writer</td></tr>
<tr><td>8-bit data (binary)</td><td>16-bit Unicode (text)</td></tr>
<tr><td>FileInputStream, BufferedInputStream</td><td>FileReader, BufferedReader</td></tr>
</table>

<h4>File Read/Write Example</h4>
<pre>// Writing to file
try (BufferedWriter bw = new BufferedWriter(new FileWriter("output.txt"))) {
    bw.write("Hello World");
}

// Reading from file
try (BufferedReader br = new BufferedReader(new FileReader("input.txt"))) {
    String line;
    while ((line = br.readLine()) != null) {
        System.out.println(line);
    }
}</pre>

<h4>Serialization</h4>
<pre>class Employee implements Serializable {
    private static final long serialVersionUID = 1L;
    String name;
    transient String password; // won't be serialized

    Employee(String n, String p) { name = n; password = p; }
}

// Write object
ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("emp.doc"));
oos.writeObject(new Employee("Ram", "pass123"));
oos.close();

// Read object
ObjectInputStream ois = new ObjectInputStream(new FileInputStream("emp.doc"));
Employee e = (Employee) ois.readObject();
ois.close();</pre>
<div class="exam-tip"><strong>📌 EXAM TIP:</strong> Serializable interface asked in 2077! Object read/write in Model I!</div>
`;
