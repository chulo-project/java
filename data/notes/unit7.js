// notes/unit7.js
NOTES[7] = `
<h2>🌍 Unit 7: Servlets and JSP</h2>

<h3>7.1 Servlet Life Cycle</h3>
<pre>1. Loading → Container loads servlet class
2. init()  → Called once, initialization
3. service() → Called for each request (doGet/doPost)
4. destroy() → Called once, cleanup</pre>

<h4>Writing a Servlet</h4>
<pre>import javax.servlet.*;
import javax.servlet.http.*;
import java.io.*;

public class HelloServlet extends HttpServlet {
    public void init() { System.out.println("Servlet initialized"); }

    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        res.setContentType("text/html");
        PrintWriter out = res.getWriter();
        out.println("&lt;h1&gt;Hello from Servlet!&lt;/h1&gt;");
    }

    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        String user = req.getParameter("username");
        String pass = req.getParameter("password");
        res.setContentType("text/html");
        PrintWriter out = res.getWriter();
        out.println("Welcome, " + user);
    }

    public void destroy() { System.out.println("Servlet destroyed"); }
}</pre>

<h4>GET vs POST</h4>
<table>
<tr><th>GET</th><th>POST</th></tr>
<tr><td>Data in URL query string</td><td>Data in request body</td></tr>
<tr><td>Limited data size</td><td>No size limit</td></tr>
<tr><td>Bookmarkable</td><td>Not bookmarkable</td></tr>
<tr><td>Less secure (visible)</td><td>More secure (hidden)</td></tr>
<tr><td>Idempotent</td><td>Non-idempotent</td></tr>
</table>

<div class="exam-tip"><strong>📌 EXAM TIP:</strong> Servlet life cycle asked in 2077, 2078, 2080, 2081! Most important topic.</div>

<h3>7.2 Cookies &amp; Sessions</h3>
<pre>// Creating cookie
Cookie cookie = new Cookie("username", "Ram");
cookie.setMaxAge(3600); // 1 hour
response.addCookie(cookie);

// Reading cookies
Cookie[] cookies = request.getCookies();
for (Cookie c : cookies) {
    if (c.getName().equals("username"))
        System.out.println("User: " + c.getValue());
}

// Session
HttpSession session = request.getSession();
session.setAttribute("user", "Ram");
String user = (String) session.getAttribute("user");
session.invalidate(); // destroy session</pre>

<h3>7.3 Java Server Pages (JSP)</h3>

<h4>JSP vs Servlet</h4>
<table>
<tr><th>JSP</th><th>Servlet</th></tr>
<tr><td>HTML with embedded Java</td><td>Java with embedded HTML</td></tr>
<tr><td>Easier for presentation</td><td>Better for logic</td></tr>
<tr><td>Translated to servlet</td><td>Already a servlet</td></tr>
<tr><td>.jsp extension</td><td>.java extension</td></tr>
</table>

<h4>JSP Syntax Elements</h4>
<pre><%@ page language="java" contentType="text/html" %>  <%-- Directive --%>
<%@ include file="header.jsp" %>                      <%-- Include --%>

<%! int count = 0; %>                                 <%-- Declaration --%>

<% String name = request.getParameter("name"); %>     <%-- Scriptlet --%>

<p>Hello, <%= name %>!</p>                            <%-- Expression --%>

<%-- This is a JSP comment --%></pre>

<h4>JSP Implicit Objects</h4>
<table>
<tr><th>Object</th><th>Type</th><th>Scope</th></tr>
<tr><td>request</td><td>HttpServletRequest</td><td>Request</td></tr>
<tr><td>response</td><td>HttpServletResponse</td><td>Page</td></tr>
<tr><td>out</td><td>JspWriter</td><td>Page</td></tr>
<tr><td>session</td><td>HttpSession</td><td>Session</td></tr>
<tr><td>application</td><td>ServletContext</td><td>Application</td></tr>
<tr><td>pageContext</td><td>PageContext</td><td>Page</td></tr>
<tr><td>config</td><td>ServletConfig</td><td>Page</td></tr>
<tr><td>page</td><td>Object (this)</td><td>Page</td></tr>
<tr><td>exception</td><td>Throwable</td><td>Page (error page only)</td></tr>
</table>

<h4>JSP Object Scopes</h4>
<table>
<tr><th>Scope</th><th>Description</th><th>Lifetime</th></tr>
<tr><td>page</td><td>Current JSP page only</td><td>Single request</td></tr>
<tr><td>request</td><td>Within the request</td><td>Until response sent</td></tr>
<tr><td>session</td><td>User's session</td><td>Until session expires</td></tr>
<tr><td>application</td><td>Entire web app</td><td>Until app stops</td></tr>
</table>

<h4>Form Processing with JSP</h4>
<pre>// form.html
&lt;form action="process.jsp" method="post"&gt;
  First Name: &lt;input type="text" name="fname"&gt;
  Last Name: &lt;input type="text" name="lname"&gt;
  &lt;input type="submit" value="Submit"&gt;
&lt;/form&gt;

// process.jsp
<%
  String fname = request.getParameter("fname");
  String lname = request.getParameter("lname");
%>
<p>Full Name: &lt;%= fname + " " + lname %&gt;</p></pre>

<div class="exam-tip"><strong>📌 EXAM TIP:</strong> JSP implicit objects asked in 2079, 2080! JSP scopes in Model I! Form processing in 2079!</div>

<h4>Database Access with Servlet/JSP</h4>
<pre>// In Servlet doPost method
String company = req.getParameter("company");
String city = req.getParameter("city");
String estd = req.getParameter("estd");

Class.forName("com.mysql.cj.jdbc.Driver");
Connection conn = DriverManager.getConnection(url, user, pass);
PreparedStatement ps = conn.prepareStatement(
    "INSERT INTO companies(name, city, estd) VALUES(?,?,?)");
ps.setString(1, company);
ps.setString(2, city);
ps.setString(3, estd);
ps.executeUpdate();
conn.close();</pre>
`;
