var circles = [];

function SoundWave() {
    this.name = "soundWave";

    //Opaque circles in the background
    this.opaqueCircles = function() 
    {
        for (var i = 0; i < 200; i++) 
        {
            var circleX = random(width);
            var circleY = random(height);
            var circleSize = random(50, 150); 
            var circleColor = color(random(155), random(105), random(255), 22); 

            circles.push({
                x: circleX,
                y: circleY,
                size: circleSize,
                color: circleColor
            });
        }
    };

    // Draw background circles
    this.drawCircles = function() 
    {
        for (var i = 0; i < circles.length; i++) 
        {
            fill(circles[i].color);
            noStroke();
            ellipse(circles[i].x, circles[i].y, circles[i].size, circles[i].size);
        }
    };

    this.draw = function() 
    {
        // Draw background circles only once 
        if (circles.length === 0) 
        {
            this.opaqueCircles();
        }

        // Draw the background circles to the screen
        this.drawCircles();

        // First sound wave 
        push();
        noFill();
        stroke(255, 182, 193);
        strokeWeight(5);

        beginShape();

        // Draw the first sound wave to the screen
        var wave = fourier.waveform();
        for (var i = 0; i < wave.length; i++) 
        {
            var x = map(i, 50, wave.length, 0, width);
            var y = map(wave[i], -1, 1, 0, height);

            vertex(x, y);
        }

        endShape();
        pop();

        // Second sound wave 
        push();
        noFill();
        stroke(173, 216, 230); 
        strokeWeight(2);

        beginShape();

        // Draw the sound wave to the screen
        for(var i = 0; i < wave.length; i++) 
        {
            var x = map(i, 0, wave.length, 0, width);
            var y = map(wave[i], -1.1, 1, 0, height); 

            vertex(x, y);
        }

        endShape();
        pop();
    };
}
