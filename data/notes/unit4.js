// notes/unit4.js
NOTES[4] = `
<h2>🗄️ Unit 4: Database Connectivity (JDBC)</h2>

<h3>4.1 JDBC Architecture</h3>
<pre>Java Application → JDBC API → JDBC Driver Manager → JDBC Driver → Database</pre>

<h4>JDBC Driver Types</h4>
<table>
<tr><th>Type</th><th>Name</th><th>Description</th><th>Performance</th></tr>
<tr><td>Type 1</td><td>JDBC-ODBC Bridge</td><td>Uses ODBC driver</td><td>Slow</td></tr>
<tr><td>Type 2</td><td>Native-API</td><td>Uses native DB library</td><td>Better</td></tr>
<tr><td>Type 3</td><td>Network Protocol</td><td>Uses middleware server</td><td>Good</td></tr>
<tr><td>Type 4</td><td>Thin/Pure Java</td><td>Direct to DB protocol</td><td>Best</td></tr>
</table>

<h4>Basic JDBC Steps</h4>
<pre>// 1. Load driver
Class.forName("com.mysql.cj.jdbc.Driver");

// 2. Establish connection
Connection conn = DriverManager.getConnection(
    "jdbc:mysql://localhost:3306/mydb", "root", "password");

// 3. Create statement
Statement stmt = conn.createStatement();

// 4. Execute query
ResultSet rs = stmt.executeQuery("SELECT * FROM students");

// 5. Process results
while (rs.next()) {
    System.out.println(rs.getInt("id") + " " + rs.getString("name"));
}

// 6. Close resources
rs.close(); stmt.close(); conn.close();</pre>

<h3>4.2 Prepared Statements</h3>
<p>Prevents SQL injection, better performance for repeated queries.</p>
<pre>String sql = "INSERT INTO Movie(id, title, genre) VALUES (?, ?, ?)";
PreparedStatement ps = conn.prepareStatement(sql);
ps.setInt(1, 101);
ps.setString(2, "Jatra");
ps.setString(3, "Comedy");
ps.executeUpdate();

// Update example (2080 question)
String updateSql = "UPDATE Movie SET genre = ? WHERE title = ?";
PreparedStatement ups = conn.prepareStatement(updateSql);
ups.setString(1, "Comedy");
ups.setString(2, "Jatra");
ups.executeUpdate();</pre>
<div class="exam-tip"><strong>📌 EXAM TIP:</strong> Prepared statement asked in 2080, Model II!</div>

<h3>4.3 Result Sets</h3>
<h4>Scrollable Result Set</h4>
<pre>Statement stmt = conn.createStatement(
    ResultSet.TYPE_SCROLL_INSENSITIVE,
    ResultSet.CONCUR_READ_ONLY
);
ResultSet rs = stmt.executeQuery("SELECT * FROM students");
rs.last();      // Move to last row
rs.first();     // Move to first row
rs.absolute(5); // Move to 5th row
rs.previous();  // Move back</pre>

<h4>Updatable Result Set</h4>
<pre>Statement stmt = conn.createStatement(
    ResultSet.TYPE_SCROLL_SENSITIVE,
    ResultSet.CONCUR_UPDATABLE
);
ResultSet rs = stmt.executeQuery("SELECT * FROM students");
rs.next();
rs.updateString("name", "Updated Name");
rs.updateRow(); // Save changes</pre>

<h4>Row Set &amp; Cached Row Set</h4>
<pre>// CachedRowSet - disconnected, serializable
CachedRowSet crs = RowSetProvider.newFactory().createCachedRowSet();
crs.setUrl("jdbc:mysql://localhost/mydb");
crs.setCommand("SELECT * FROM students");
crs.execute(); // fetches data, then disconnects

while (crs.next()) {
    System.out.println(crs.getString("name"));
}</pre>

<h4>SQL Escapes</h4>
<p>SQL escapes provide database-independent syntax for features that vary between databases:</p>
<pre>// Date escape
rs = stmt.executeQuery("SELECT * FROM orders WHERE date = {d '2024-01-15'}");
// Function escape
rs = stmt.executeQuery("SELECT {fn UCASE(name)} FROM students");
// Outer join escape
rs = stmt.executeQuery("SELECT * FROM {oj t1 LEFT OUTER JOIN t2 ON t1.id = t2.id}");</pre>

<h4>SQL Exception Handling</h4>
<pre>try {
    // JDBC operations
} catch (SQLException e) {
    System.out.println("Error: " + e.getMessage());
    System.out.println("SQL State: " + e.getSQLState());
    System.out.println("Error Code: " + e.getErrorCode());
}</pre>
`;
