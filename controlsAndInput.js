// Constructor function to handle the onscreen menu, keyboard and mouse controls
function ControlsAndInput() {
    this.menuDisplayed = false;

    // Playback button displayed in the top left of the screen
    this.playbackButton = new PlaybackButton();

    this.mousePressed = function() {
        if (this.playbackButton.hitCheck()) {
            // Click is on the playback button, no further action needed
            // as the hitCheck method in PlaybackButton handles play/pause
        } else {
            let fs = fullscreen();
            fullscreen(!fs);
        }
    };

    this.keyPressed = function(keycode) {
        console.log(keycode);
        if (keycode == 32) {
            this.menuDisplayed = !this.menuDisplayed;
        }

        if (keycode > 48 && keycode < 58) {
            var visNumber = keycode - 49;
            vis.selectVisual(vis.visuals[visNumber].name);
        }
    };

    this.draw = function() {
        push();
        noFill(); // Blue color
        stroke("#2980b9"); // Slightly darker blue for stroke
        strokeWeight(2);
        textSize(24);

        // Draw a rounded rectangle as the background for the control bar
        rect(10, 10, 280, 210, 10);

        // Playback button
        this.playbackButton.draw();

        // Only draw the menu if menuDisplayed is set to true.
        if (this.menuDisplayed) {
            this.menu();
        }
        pop();
    };

    this.menu = function() {
        // Display "Select a visualisation:"
        fill("#ecf0f1"); 
        textSize(18);
        text("Select a visualization:", 80, 40);

        // Iterate through the visuals array of the vis object
        for (let i = 0; i < vis.visuals.length; i++) {
            let visualName = vis.visuals[i].constructor.name; 
            text(`${i + 1}: ${visualName}`, 80, 80 + i * 30); 
        }
    };
}
