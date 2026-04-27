let pOperator;

let background;
let sans;
let papyrus;
let undyne;
let toriel;
let gaster;

let sansT;
let papyrusT;
let undyneT;
let torielT;
let gasterT;

let sansV;
let papyrusV;
let undyneV;
let torielV;
let gasterV;

let press1 = true;
let y;
let size;


function preload() {
	
	pOperator = loadFont("assets/PixelOperator.otf");
	background = loadImage("assets/background.png");
	toriel = loadImage("assets/toriel.png");
	sans = loadImage("assets/sans.png");
	gaster = loadImage("assets/gaster.png");
	papyrus = loadImage("assets/papyrus.png");
	undyne = loadImage("assets/undyne.png");

	torielT = loadSound("assets/music/toriel.mp3");
	sansT = loadSound("assets/music/sans.mp3");
	gasterT = loadSound("assets/music/gaster.mp3");
	papyrusT = loadSound("assets/music/papyrus.mp3");
	undyneT = loadSound("assets/music/undyne.mp3");

	

}

function setup() {
	createCanvas(windowWidth, windowHeight);
	torielV = createVideo("assets/video/chairiel.webm");
	sansV = createVideo("assets/video/sansie.webm");
	gasterV = createVideo("assets/video/gagone.webm");
	papyrusV = createVideo("assets/video/pacape.webm");
	undyneV = createVideo("assets/video/unpolite.webm");

	torielV.hide();
	sansV.hide();
	gasterV.hide();
	papyrusV.hide();
	undyneV.hide();

}

function draw() {
	y = height / 2 - 100;
	size = 1.5;

	image(background, 0, -150, width, height + 400);

	textFont(pOperator);
	textSize(50);
	fill(255);
	text('*  Try holding 1, 2, 3, 4 or 5.', 600, 80);
	
	

//Keydowns
//Toriel

	if(keyIsDown(49)) {
		if (!torielT.isPlaying()) {
			torielT.loop();
		} 	

		if (torielV.elt.paused) {
			torielV.loop();
		} 	
		
		image(torielV, 50, y - 150, toriel.width * size + 200, toriel.height * size + 150);

	} else {
			image(toriel, 150, y - 50, toriel.width * size, toriel.height * size);
			torielT.stop();
			torielV.stop();
		}

//Sans

	if(keyIsDown(50)) {
		if (!sansT.isPlaying()) {
			sansT.loop();
		} 	

		if (sansV.elt.paused) {
			sansV.loop();
		} 	
		
		image(sansV, 400, y + 90, sans.width * size + 200, sans.height * size);

	} else {
			image(sans, 500, y + 90, sans.width * size, sans.height * size);
			sansT.stop();
			sansV.stop();
		}

//Mystery Man

	
	if(keyIsDown(51)) {
		if (!gasterT.isPlaying()) {
			gasterT.loop();
		} 

		if (gasterV.elt.paused) {
			gasterV.loop();
		} 	
		
		image(gasterV, 725, y - 30, gaster.width * size + 250, gaster.height * size);

	} else {
			image(gaster, 850, y - 30, gaster.width * size, gaster.height * size);
			gasterT.stop();
			gasterV.stop();
		}

//Papyrus

	if(keyIsDown(52)) {
		if (!papyrusT.isPlaying()) {
			papyrusT.loop();
		} 	

		if (papyrusV.elt.paused) {
			papyrusV.loop();
		} 	
		
		image(papyrusV, 1075, y - 25, papyrus.width * size + 250, papyrus.height * size + 50);

	} else {
			image(papyrus, 1200, y + 20, papyrus.width * size, papyrus.height * size);
			papyrusT.stop();
			papyrusV.stop();
		}
	
	
//Undyne
	

	if(keyIsDown(53)) {
		if (!undyneT.isPlaying()) {
			undyneT.loop();
		} 	

		if (undyneV.elt.paused) {
			undyneV.loop();
		} 	
		
		image(undyneV, 1350, y - 40, undyne.width * size + 400, undyne.height * size);

	} else {
			image(undyne, 1550, y - 40, undyne.width * size, undyne.height * size);
			undyneT.stop();
			undyneV.stop();
		}}
	
