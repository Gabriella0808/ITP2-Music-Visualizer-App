//begin own code
function WavePattern(){
    // Visualization name
    this.name = "wavepattern";
	var particles = [];
    
    // Circular waveform with a circle moving to the treble of the song
    this.draw = function()
    {
        push();
        translate(width / 2, height / 2);
        beginShape();

		fourier.analyze();
		amp = fourier.getEnergy(20, 200);
//end own code

		push();
		if(amp > 230)
		{
			rotate(random(-0.01, 0.01));
		}

		image(img, 0, 0, width, height);
		pop();

//begin own code
        noFill();
        stroke(137, 207, 240);
        strokeWeight(1);

        var wave = fourier.waveform();
        for (var i = 0; i < wave.length; i++)
        {
            var angle = map(i, 0, wave.length, 0, TWO_PI); 
            var radius = map(wave[i], -1, 1, height / 4, height / 2); 

            var x = radius * cos(angle);
            var y = radius * sin(angle);

            vertex(x, y);
        }

        endShape();

		beginShape();
        noFill();
        stroke(137, 207, 240);
        strokeWeight(5);

        var wave = fourier.waveform();
        for(var i = 0; i < wave.length; i++)
        {
            var angle = map(i, 0, wave.length, 0, TWO_PI); 
            var radius = map(wave[i], -1, 1, height / 4, height / 2); 

            var x = radius * cos(angle);
            var y = radius * -sin(angle);

            vertex(x, y);
        }

        endShape();
//end own code

		var p = new Particle();
		particles.push(p);

   		for(var i = particles.length - 1; i >= 0; i--) 
		{
			if(!particles[i].edges())
			{
				particles[i].update(amp > 130);
        		particles[i].show();
			} else 
			{
				particles.splice(i, 1);
			}
    	}

        pop();

// begin own code 
		// Get bass energy
        var bassEnergy = fourier.getEnergy("bass");
		
        // Move the ellipse according to the bass of the song
        push();

        stroke(255);
        noFill();
        var ellipseSize = map(bassEnergy, 0, 255, 500, 500); 
        ellipse(width / 2, height / 2, ellipseSize, ellipseSize); 
       
		pop();
    };
}
//end own code

class Particle {
    constructor() 
    {
        this.pos = p5.Vector.random2D().mult(250);
		this.vel = createVector(0,0);
		this.acc = this.pos.copy().mult(random(0.0001, 0.00001));

		this.w = random(3, 5);

		this.color = [random(0, 255), random(0, 255), random(0, 255)]
    }
	update(cond) 
	{
        // Check if the music is playing (cond is true)
        if(cond)
		{
            this.vel.add(this.acc);
            this.pos.add(this.vel);
        }
    }
	edges()
	{
		if(this.pos.x < -width / 2 || this.pos.x > width / 2 || this.pos.y < -height / 2 || this.pos.y > height / 2)
		{
			return true;
		} else
		{
			return false;
		}
	}
    show() 
	{
        noStroke();
        fill(this.color);
        ellipse(this.pos.x, this.pos.y, this.w);
    }
}


