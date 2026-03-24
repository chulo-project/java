// notes/unit5.js
NOTES[5] = `
<h2>🌐 Unit 5: Network Programming</h2>

<h3>5.1 TCP vs UDP</h3>
<table>
<tr><th>Feature</th><th>TCP</th><th>UDP</th></tr>
<tr><td>Connection</td><td>Connection-oriented</td><td>Connectionless</td></tr>
<tr><td>Reliability</td><td>Reliable (guaranteed delivery)</td><td>Unreliable (best effort)</td></tr>
<tr><td>Ordering</td><td>Ordered</td><td>No ordering</td></tr>
<tr><td>Speed</td><td>Slower</td><td>Faster</td></tr>
<tr><td>Use Case</td><td>Web, Email, File transfer</td><td>Streaming, DNS, Gaming</td></tr>
<tr><td>Java Classes</td><td>Socket, ServerSocket</td><td>DatagramSocket, DatagramPacket</td></tr>
</table>

<h3>5.2 TCP Socket Programming</h3>
<pre>// SERVER
ServerSocket server = new ServerSocket(5000);
System.out.println("Server waiting...");
Socket client = server.accept();

BufferedReader in = new BufferedReader(
    new InputStreamReader(client.getInputStream()));
PrintWriter out = new PrintWriter(client.getOutputStream(), true);

String msg = in.readLine();
System.out.println("Client says: " + msg);
out.println("Hello from server!");

client.close(); server.close();</pre>

<pre>// CLIENT
Socket socket = new Socket("localhost", 5000);
PrintWriter out = new PrintWriter(socket.getOutputStream(), true);
BufferedReader in = new BufferedReader(
    new InputStreamReader(socket.getInputStream()));

out.println("Hello Server!");
String response = in.readLine();
System.out.println("Server says: " + response);
socket.close();</pre>

<div class="exam-tip"><strong>📌 EXAM TIP:</strong> TCP socket programs asked in 2079, 2080, 2081, Model I! Most frequently asked in Unit 5.</div>

<h4>File Server Example (2081)</h4>
<pre>// SERVER - serves files to clients
ServerSocket ss = new ServerSocket(6000);
while (true) {
    Socket client = ss.accept();
    BufferedReader in = new BufferedReader(
        new InputStreamReader(client.getInputStream()));
    PrintWriter out = new PrintWriter(client.getOutputStream(), true);

    String command = in.readLine(); // "GET filename.txt"
    String filename = command.substring(4);
    File file = new File(filename);

    if (file.exists()) {
        out.println("OK");
        BufferedReader fr = new BufferedReader(new FileReader(file));
        String line;
        while ((line = fr.readLine()) != null) out.println(line);
        fr.close();
    } else {
        out.println("ERROR");
    }
    client.close();
}</pre>

<h3>5.3 Java Mail API</h3>
<pre>Properties props = new Properties();
props.put("mail.smtp.host", "smtp.gmail.com");
props.put("mail.smtp.port", "587");
props.put("mail.smtp.auth", "true");
props.put("mail.smtp.starttls.enable", "true");

Session session = Session.getInstance(props, new Authenticator() {
    protected PasswordAuthentication getPasswordAuthentication() {
        return new PasswordAuthentication("user@gmail.com", "password");
    }
});

Message msg = new MimeMessage(session);
msg.setFrom(new InternetAddress("from@gmail.com"));
msg.setRecipients(Message.RecipientType.TO,
    InternetAddress.parse("to@example.com"));
msg.setSubject("Test Email");
msg.setText("Hello from Java Mail API!");
Transport.send(msg);</pre>
`;
