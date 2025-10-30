function BarPattern() {
    // Visualization name
    this.name = "barPattern";

    // Draw function for BarPattern
    this.draw = function() 
    {
        // Set gradient background colors
        var gradientColors = 
        [
            color(255, 127, 127, 80),
            color(0, 0, 255, 10)
        ];

        // Set gradient background
        gradient(gradientColors);

        // Analyze the audio spectrum
        var spectrum = fourier.analyze();

        // Get treble energy
        var trebleEnergy = fourier.getEnergy("treble");

        // Get bass energy
        var bassEnergy = fourier.getEnergy("bass");

        // Map bass energy to circle size 2
        var circleSizeTwo = map(bassEnergy, 0, 255, 280, 500);

        // Array to store circle sizes
        var circleSizes = 
        [
            map(trebleEnergy, 0, 555, 480, 800),
            map(trebleEnergy, 0, 755, 580, 1100),
            map(trebleEnergy, 0, 955, 680, 1400),
            map(trebleEnergy, 0, 1155, 780, 1700),
            map(trebleEnergy, 0, 1355, 880, 2000),
            map(trebleEnergy, 0, 1555, 980, 2300)
        ];

        // Number of lines for the circular waveform
        var numLines = spectrum.length;

        for(var i = 0; i < numLines; i++) 
        {
            var angle = map(i, 0, numLines, 0, TWO_PI);
            var radius = circleSizeTwo / 2 + map(spectrum[i], 0, 455, 0, circleSizeTwo / 2);
            var lineColor = color(map(trebleEnergy, 0, 255, 150, 255), 100, 255);
            stroke(lineColor);
            strokeWeight(2);

            // Gap between each line
            if(i % 2 === 0) 
            {
                var gap = 20; 
                angle += gap * PI / 180; 
            }

            var x1 = width / 2 + cos(angle) * (circleSizeTwo / 2);
            var y1 = height / 2 + sin(angle) * (circleSizeTwo / 2);
            var x2 = width / 2 + cos(angle) * radius;
            var y2 = height / 2 + sin(angle) * radius;

            // Main line
            line(x1, y1, x2, y2);
        }
            stroke(203, 195, 227, 150); 
            strokeWeight(2); 

            //second waveform or set of lines
            for(var i = 0; i < numLines; i++) 
            {
                var angle = map(i, 30, numLines, 30, TWO_PI);
                var radius = circleSizeTwo / 2 + map(spectrum[i], 0, 455, 0, circleSizeTwo / 2);
                var x1 = width / 2 + cos(angle) * (circleSizeTwo / 2);
                var y1 = height / 2 + sin(angle) * (circleSizeTwo / 2);
                var x2 = width / 2 + cos(angle) * radius;
                var y2 = height / 2 + sin(angle) * radius;
                line(x1, y1, x2, y2);
            }

        //Circles around the waveform
        for(var i = 0; i < circleSizes.length; i++) 
        {
            drawCircle(width / 2, height / 2, circleSizes[i] * 2);
        }

        //Function to draw circles around the waveform
        function drawCircle(x, y, size) 
        {
            noFill();
            stroke(255, 40);
            strokeWeight(3);
            ellipse(x, y, size, size);
        }

        //Ellipse in the middle of the screen based on circleSizeTwo
        noFill(); 
        noStroke(); 
        ellipse(width / 2, height / 2, circleSizeTwo, circleSizeTwo);

        // Function to set a gradient background
        function gradient(colors) 
        {
            for(var i = 0; i < height; i++) 
            {
                var inter = map(i, 0, height, 0, 1);
                var c = lerpColor(colors[0], colors[1], inter);
                stroke(c);
                line(0, i, width, i);
            }
        }
    }
}