function Spectrum(){
    this.name = "spectrum";

    this.draw = function(){
        var spectrum = fourier.analyze();
        noStroke();

        for (var i = 0; i < spectrum.length; i++){
            var x = map(i, 0, spectrum.length, 0, width);
            var w = map(spectrum[i], 0, 255, 0, width / spectrum.length); // Determine width based on amplitude
            var h = map(spectrum[i], 0, 255, 0, height); // Map amplitude to height

            var r = map(spectrum[i], 0, 255, 0, 255); // Map amplitude to red color value
            var g = map(spectrum[i], 0, 255, 255, 0); // Map amplitude to green color value
            var b = 0; // Blue remains constant

            fill(r, g, b);
            rect(x, height - h, w, h); // Adjust the positioning of the rectangles
        }
    };
}
