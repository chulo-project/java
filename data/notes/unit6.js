// notes/unit6.js
NOTES[6] = `
<h2>🎨 Unit 6: GUI with JavaFX</h2>

<h3>6.1 JavaFX vs Swing</h3>
<table>
<tr><th>Feature</th><th>Swing</th><th>JavaFX</th></tr>
<tr><td>Architecture</td><td>MVC</td><td>Scene Graph based</td></tr>
<tr><td>Rendering</td><td>Software</td><td>Hardware (GPU) accelerated</td></tr>
<tr><td>Styling</td><td>Look &amp; Feel</td><td>CSS-based styling</td></tr>
<tr><td>FXML</td><td>Not available</td><td>XML-based UI definition</td></tr>
<tr><td>Multimedia</td><td>Limited</td><td>Rich media support</td></tr>
<tr><td>Effects</td><td>Basic</td><td>Built-in (blur, shadow, reflection)</td></tr>
</table>

<h4>JavaFX Application Structure</h4>
<pre>import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.*;
import javafx.stage.Stage;

public class MyApp extends Application {
    @Override
    public void start(Stage primaryStage) {
        // Create UI components
        Label label = new Label("Hello JavaFX!");
        Button btn = new Button("Click Me");

        VBox root = new VBox(10, label, btn);
        root.setStyle("-fx-padding: 20;");

        Scene scene = new Scene(root, 300, 200);
        primaryStage.setTitle("JavaFX App");
        primaryStage.setScene(scene);
        primaryStage.show();
    }
    public static void main(String[] args) { launch(args); }
}</pre>

<h3>6.2 JavaFX Layouts</h3>
<table>
<tr><th>Layout</th><th>Description</th><th>Constructor</th></tr>
<tr><td>HBox</td><td>Horizontal row</td><td><code>new HBox(spacing, children...)</code></td></tr>
<tr><td>VBox</td><td>Vertical column</td><td><code>new VBox(spacing, children...)</code></td></tr>
<tr><td>FlowPane</td><td>Wrapping flow</td><td><code>new FlowPane(hgap, vgap)</code></td></tr>
<tr><td>GridPane</td><td>Row/column grid</td><td><code>gridPane.add(node, col, row)</code></td></tr>
<tr><td>BorderPane</td><td>5-region layout</td><td><code>borderPane.setTop/Bottom/Left/Right/Center(node)</code></td></tr>
</table>

<h4>Sum on Button Click (Model II)</h4>
<pre>TextField tf1 = new TextField();
TextField tf2 = new TextField();
Label result = new Label();
Button addBtn = new Button("Add");

addBtn.setOnAction(e -> {
    int a = Integer.parseInt(tf1.getText());
    int b = Integer.parseInt(tf2.getText());
    result.setText("Sum: " + (a + b));
});

GridPane grid = new GridPane();
grid.setHgap(10); grid.setVgap(10);
grid.add(new Label("Num 1:"), 0, 0); grid.add(tf1, 1, 0);
grid.add(new Label("Num 2:"), 0, 1); grid.add(tf2, 1, 1);
grid.add(addBtn, 0, 2); grid.add(result, 1, 2);</pre>

<h4>JavaFX Hyperlink Control</h4>
<pre>Hyperlink link = new Hyperlink("Visit Google");
link.setOnAction(e -> {
    getHostServices().showDocument("https://google.com");
});</pre>
<div class="exam-tip"><strong>📌 EXAM TIP:</strong> JavaFX vs Swing comparison asked in 2078, 2079, Model I, Model II!</div>
`;
