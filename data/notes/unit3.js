// notes/unit3.js
NOTES[3] = `
<h2>🎯 Unit 3: Event Handling</h2>

<h3>3.1 Event Delegation Model</h3>
<p>Java uses the <strong>Delegation Event Model</strong> with three components:</p>
<ul>
<li><strong>Event Source</strong> — The component generating the event (button, text field)</li>
<li><strong>Event Object</strong> — Contains info about the event (ActionEvent, MouseEvent)</li>
<li><strong>Event Listener</strong> — Interface that handles the event</li>
</ul>
<pre>// Source generates event → Listener handles it
button.addActionListener(listener); // Register listener
// When button clicked → actionPerformed() is called</pre>

<h3>3.2 Listener Interfaces</h3>
<table>
<tr><th>Listener</th><th>Methods</th><th>Event</th></tr>
<tr><td>ActionListener</td><td>actionPerformed()</td><td>Button click, Enter in text field</td></tr>
<tr><td>KeyListener</td><td>keyPressed(), keyReleased(), keyTyped()</td><td>Keyboard events</td></tr>
<tr><td>MouseListener</td><td>mouseClicked(), mousePressed(), mouseReleased(), mouseEntered(), mouseExited()</td><td>Mouse events</td></tr>
<tr><td>WindowListener</td><td>windowOpened(), windowClosing(), etc. (7 methods)</td><td>Window events</td></tr>
<tr><td>ItemListener</td><td>itemStateChanged()</td><td>Checkbox, radio button selection</td></tr>
<tr><td>FocusListener</td><td>focusGained(), focusLost()</td><td>Component focus</td></tr>
</table>

<h4>Action Event Example</h4>
<pre>JButton btn = new JButton("Click");
btn.addActionListener(new ActionListener() {
    public void actionPerformed(ActionEvent e) {
        System.out.println("Button clicked!");
    }
});

// Using Action Command
btn.setActionCommand("SUBMIT");
// In handler:
String cmd = e.getActionCommand(); // "SUBMIT"</pre>

<h3>3.3 Adapter Classes</h3>
<p>Adapter classes provide <strong>empty implementations</strong> of listener interfaces so you only override methods you need.</p>

<table>
<tr><th>Listener Interface</th><th>Adapter Class</th><th>Methods Needed</th></tr>
<tr><td>MouseListener (5 methods)</td><td>MouseAdapter</td><td>Override only needed ones</td></tr>
<tr><td>KeyListener (3 methods)</td><td>KeyAdapter</td><td>Override only needed ones</td></tr>
<tr><td>WindowListener (7 methods)</td><td>WindowAdapter</td><td>Override only needed ones</td></tr>
</table>

<pre>// Without adapter - must implement ALL 5 methods
class MyListener implements MouseListener {
    public void mouseClicked(MouseEvent e) { /* handle */ }
    public void mousePressed(MouseEvent e) { }  // empty
    public void mouseReleased(MouseEvent e) { } // empty
    public void mouseEntered(MouseEvent e) { }  // empty
    public void mouseExited(MouseEvent e) { }   // empty
}

// With adapter - only override what you need
class MyAdapter extends MouseAdapter {
    public void mouseClicked(MouseEvent e) {
        System.out.println("Clicked at: " + e.getX() + "," + e.getY());
    }
}</pre>

<div class="exam-tip"><strong>📌 EXAM TIP:</strong> Adapter vs Listener comparison asked in 2078, Model II! Event delegation model in 2077!</div>

<h3>3.4 Key and Mouse Events</h3>
<pre>// Key Events
textField.addKeyListener(new KeyAdapter() {
    public void keyPressed(KeyEvent e) {
        if (e.getKeyChar() == 'l') performLogin();
        if (e.getKeyChar() == 'c') clearFields();
        if (e.getKeyCode() == KeyEvent.VK_ENTER) submit();
    }
});

// Mouse Events for sum/difference (2078 question)
label.addMouseListener(new MouseAdapter() {
    public void mousePressed(MouseEvent e) {
        label.setText("Sum: " + (a + b));
    }
    public void mouseReleased(MouseEvent e) {
        label.setText("Diff: " + (a - b));
    }
});</pre>
`;
