// notes/unit2.js
NOTES[2] = `
<h2>🖼️ Unit 2: User Interface with Swing</h2>

<h3>2.1 AWT vs Swing</h3>
<table>
<tr><th>Feature</th><th>AWT</th><th>Swing</th></tr>
<tr><td>Components</td><td>Heavyweight (OS-native)</td><td>Lightweight (Java-drawn)</td></tr>
<tr><td>Look &amp; Feel</td><td>Platform dependent</td><td>Pluggable, consistent</td></tr>
<tr><td>Package</td><td>java.awt</td><td>javax.swing</td></tr>
<tr><td>Performance</td><td>Faster (native)</td><td>Slightly slower</td></tr>
<tr><td>Features</td><td>Basic</td><td>Rich (tables, trees, tabbed panes)</td></tr>
<tr><td>MVC</td><td>No</td><td>Yes (Model-View-Controller)</td></tr>
</table>
<div class="exam-tip"><strong>📌 EXAM TIP:</strong> AWT vs Swing comparison asked in 2078!</div>

<h4>Swing Class Hierarchy</h4>
<pre>java.awt.Component
  └── java.awt.Container
       ├── java.awt.Window
       │    └── java.awt.Frame
       │         └── javax.swing.JFrame
       └── javax.swing.JComponent
            ├── JPanel, JButton, JLabel
            ├── JTextField, JTextArea
            ├── JCheckBox, JRadioButton
            └── JComboBox, JSlider, JTable</pre>

<h3>2.2 Layout Managers</h3>

<h4>FlowLayout (Default for JPanel)</h4>
<p>Places components left to right, wraps to next line.</p>
<pre>JPanel panel = new JPanel(new FlowLayout(FlowLayout.CENTER, 10, 10));
panel.add(new JButton("A"));
panel.add(new JButton("B"));</pre>

<h4>BorderLayout (Default for JFrame)</h4>
<p>Divides container into 5 regions: NORTH, SOUTH, EAST, WEST, CENTER.</p>
<pre>JFrame f = new JFrame();
f.setLayout(new BorderLayout());
f.add(new JButton("Top"), BorderLayout.NORTH);
f.add(new JButton("Bottom"), BorderLayout.SOUTH);
f.add(new JButton("Left"), BorderLayout.WEST);
f.add(new JButton("Right"), BorderLayout.EAST);
f.add(new JButton("Center"), BorderLayout.CENTER);</pre>

<h4>GridLayout</h4>
<p>Equal-sized grid cells.</p>
<pre>JPanel p = new JPanel(new GridLayout(3, 2, 5, 5)); // 3 rows, 2 cols
for (int i = 1; i <= 6; i++) p.add(new JButton("Btn " + i));</pre>

<h4>GridBagLayout</h4>
<p>Most flexible — components can span rows/columns with different weights.</p>
<pre>JPanel p = new JPanel(new GridBagLayout());
GridBagConstraints gbc = new GridBagConstraints();
gbc.gridx = 0; gbc.gridy = 0;
gbc.gridwidth = 2; // spans 2 columns
gbc.fill = GridBagConstraints.HORIZONTAL;
p.add(new JTextField(), gbc);</pre>

<table>
<tr><th>Layout</th><th>Best For</th><th>Default In</th></tr>
<tr><td>FlowLayout</td><td>Simple toolbars, button rows</td><td>JPanel</td></tr>
<tr><td>BorderLayout</td><td>Main window structure</td><td>JFrame</td></tr>
<tr><td>GridLayout</td><td>Calculator-style grids</td><td>—</td></tr>
<tr><td>GridBagLayout</td><td>Complex forms</td><td>—</td></tr>
</table>
<div class="exam-tip"><strong>📌 EXAM TIP:</strong> Layout managers asked in 2077, 2079, 2080, 2081, Model II! Very important topic.</div>

<h3>2.3 GUI Controls</h3>
<pre>// Text components
JTextField tf = new JTextField(20);
JPasswordField pf = new JPasswordField(20);
JTextArea ta = new JTextArea(5, 30);
JScrollPane sp = new JScrollPane(ta);

// Selection components
JCheckBox cb = new JCheckBox("Java");
JRadioButton rb1 = new JRadioButton("Male");
JRadioButton rb2 = new JRadioButton("Female");
ButtonGroup bg = new ButtonGroup();
bg.add(rb1); bg.add(rb2);

// Other
JComboBox&lt;String&gt; combo = new JComboBox&lt;&gt;(new String[]{"A","B","C"});
JSlider slider = new JSlider(0, 100, 50);
JLabel label = new JLabel("Hello");</pre>

<h3>2.4 Menus</h3>
<pre>JMenuBar menuBar = new JMenuBar();
JMenu fileMenu = new JMenu("File");
fileMenu.add(new JMenuItem("New"));
fileMenu.add(new JMenuItem("Save"));
fileMenu.addSeparator();
fileMenu.add(new JMenuItem("Exit"));
menuBar.add(fileMenu);
frame.setJMenuBar(menuBar);

// Pop-up menu
JPopupMenu popup = new JPopupMenu();
popup.add(new JMenuItem("Cut"));
popup.add(new JMenuItem("Copy"));
component.setComponentPopupMenu(popup);</pre>
<div class="exam-tip"><strong>📌 EXAM TIP:</strong> Menu creation asked in 2080! Pop-up menu in 2081!</div>

<h3>2.5 JTable &amp; Internal Frames</h3>
<pre>// JTable
String[] cols = {"ID", "Name", "Grade"};
Object[][] data = {{1,"Ram","A"},{2,"Sita","B"}};
JTable table = new JTable(data, cols);
JScrollPane sp = new JScrollPane(table);

// Internal Frame (MDI)
JDesktopPane desktop = new JDesktopPane();
JInternalFrame iFrame = new JInternalFrame("Doc 1", true, true, true, true);
iFrame.setSize(300, 200);
iFrame.setVisible(true);
desktop.add(iFrame);</pre>
`;
