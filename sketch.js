//global for the controls and input 
var controls = null;
//store visualisations in a container
var vis = null;
//variable for the p5 sound object
var sound = null;
//variable for p5 fast fourier transform
var fourier;
//variable for background image
var img;
//variable for bar pattern visualizer 
var barPattern;
//variable for sound wave
var soundWave;

function preload()
{
	sound = loadSound('assets/OSVISS - Oxygen.mp3', success, error);
	img = loadImage('assets/bg.jpg');
}

function success()
{
	duration = sound.duration();
	isReady = true;
}

function error()
{
	alert("error");
}

//setup function
function setup(){
	 createCanvas(windowWidth, windowHeight);
	 background(0);
	 controls = new ControlsAndInput();

	 //calling the fft object
	 fourier = new p5.FFT();
	 frameRate(60);
	 
	 //center background image
	 imageMode(CENTER);

	 img.filter(BLUR, 12);

	 //create a new visualisation container and add visualisations
	 //begin own code
	 vis = new Visualisations();
	 vis.add(new Spectrum());
	 vis.add(new WavePattern());
	 vis.add(new Needles());
	 vis.add(new BarPattern());
	 vis.add(new SoundWave());
	 //end own code
}

function draw(){ 
	background(0);

	var spectrum = fourier.analyze();

	//draw the selected visualisation
	vis.selectedVisual.draw();
	//draw the controls on top.
	controls.draw();
}

function mouseClicked(){
	controls.mousePressed();
}

function keyPressed(){
	controls.keyPressed(keyCode);
}

//when the window has been resized. Resize canvas to fit 
//if the visualisation needs to be resized call its onResize method
function windowResized(){
	resizeCanvas(windowWidth, windowHeight);
	if(vis.selectedVisual.hasOwnProperty('onResize')){
		vis.selectedVisual.onResize();
	}
}
