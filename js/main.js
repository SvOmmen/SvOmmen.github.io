$(document).ready(function(){

//	default event

	defaultpage();	

	});	

// Arrays
	
const csvphot = [
{collection: "Leaf Bugs", title: ["Female Leaf Bug","Male Leaf Bug","The Egg"], filename: ["IMG_57A6067","IMG_57A6080","IMG_57A6120"]},
{collection:"Dragons and Damsels", title: ["Dragonfly Shadow","Dragonfly Wings","Dragonfly in the Sun","Dragonfly Face","Damselfly"], filename:["IMG_7007","IMG_7010","IMG_7031","IMG_7041","IMG_7128"]},
{collection: "Smokey Flowers", title: ["Smokey Flowers 1","Smokey Flowers 2","Smokey Flowers 3"], filename: ["IMG_57A6765","IMG_57A6767","IMG_57A6771"]},
{collection: "Flowy Foliage", title: ["Flowy Foliage 1","Flowy Foliage 2","Flowy Foliage 3","Flowy Foliage 4","Flowy Foliage 5","Flowy Foliage 6"], filename: ["IMG_6894","IMG_6898","IMG_6901","IMG_6902","IMG_6907","IMG_6909"]},
{collection: "Four Petals in the Sun", title: ["Pink Petals 1","Pink Petals 2", "White Petals 1","White Petals 2","White Petals 3","White Petals 4"], filename: ["IMG_57A6653","IMG_57A6655","IMG_57A6659","IMG_57A6669","IMG_57A6677","IMG_57A6684"]},
{collection: "Daisies", title: ["Daisies 1","Daisies 2","Daisies 3"], filename: ["IMG_57A6820","IMG_57A6828","IMG_57A6830"]},
{collection: "Dandelion", title: ["Looking up","Untangled"], filename: ["IMG_57A6712","IMG_57A6717"]},
{collection: "Butter and Eggs", title: ["Butter and Eggs 1","Butter and Eggs 2","Butter and Eggs 3"], filename: ["IMG_57A6735","IMG_57A6737","IMG_57A6745"]},
{collection: "Giants in the Fog", title: ["Giants 1","Giants 2","Giants 3","Giants 4"], filename: ["IMG_7310","IMG_7356","IMG_7385","IMG_7390"]},
{collection: "Scrumptious", title: ["Scrumptious 1","Scrumptious 2","Scrumptious 3","Scrumptious 4","Scrumptious 5","Scrumptious 6","Scrumptious 7","Scrumptious 8","Scrumptious 9","Scrumptious 10"], filename: ["IMG_8603","IMG_8611","IMG_8613","IMG_8626","IMG_8629","IMG_8631","IMG_8641","IMG_8652","IMG_8656","IMG_8658"]},
{collection: "Wind in my hair", title: ["Wind in my hair 1","Wind in my hair 2","Wind in my hair 3","Wind in my hair 4","Wind in my hair 5","Wind in my hair 6","Wind in my hair 7"], filename: ["IMG_8681","IMG_8685","IMG_8688","IMG_8690","IMG_8695","IMG_8700","IMG_8718"]},
]

const csvprint = [
{collection: "Tonal Layering", title: ["Mantis","Calathea Refracted 1","Calathea Refracted 2","Drinking Slug","Terrarium Spray","View on my Shadow 1"], size: ["A3","A3","A3","A3","A3","A3"], filename: ["IMG_7860","IMG_7878","IMG_7880","IMG_7864","IMG_7873","IMG_7855"]},
{collection: "Mirroring", title: ["Lovers","Plants 1","Plants 2","Sunrise"], size: ["A3","A3","A3","A3"], filename: ["IMG_7780","IMG_7783","IMG_7800","IMG_7846"]},
{collection: "Alignment", title: ["Bedroom","Phone Call","Standfast","View on my Shadow 2","Chair"], size: ["A3","A3","A3","A3","A4"], filename: ["IMG_7813","IMG_7812","IMG_7819","IMG_7835","IMG_7827"]},
{collection: "Faux Collages", title: ["Stairs","Bug in a Magazine"], size: ["A3","A3"], filename: ["IMG_7791","IMG_7799"]},
{collection: "Ziran", title: ["Ziran 1","Ziran 2","Ziran 3","Ziran 4"], size: ["A4","A4","A4","A4"], filename: ["IMG_7817","IMG_7816","IMG_7822","IMG_7825"]},
{collection: "Freedom Projected", title: ["Vincennes 1","Vincennes 2"], size: ["A3","A3"], filename: ["IMG_7884","IMG_7888"]},
{collection: "Bugs Galore", title: ["Hopper 1","Puddle","Shadow Work","Precious","Condensation","Hopper 2","Barfly","Walking the line","Feelers","Those who Work"], size: ["A3","A3","A3","A4","A4","A4","A4","A4","A4","A4","A3","A3"], filename: ["IMG_7891","IMG_7893","IMG_7895","IMG_7902","IMG_7907","IMG_7908","IMG_7914","IMG_7917","IMG_7923","IMG_7929"]},
{collection: "They See You", title: ["They See You 1","They See You 2"], size: ["A3","A4"], filename: ["IMG_7897","IMG_7900"]},
{collection: "The Curtain Falls", title: ["Curtain 1"], size: ["A4"], filename: ["IMG_7838"]}
]	


const lenphotcol = csvphot.length;
const lenprintcol = csvprint.length;
	
//FUNCTIONS		
document.addEventListener('contextmenu', event => event.preventDefault());

//	clear divs function
	function clearAllDivs(){
		$('#centerleft').empty();
		$('#centerleft').removeAttr("class");
		$('#centerright').empty();
		$('#centerright').removeAttr("class");
		$('#left').empty();
		$('#right').empty();
		$('#centernav').empty();
		$('#centernav').removeAttr("class");		
		$('#center').empty();
		$('#center').removeAttr("class");
	}
//	content function
	function addContent(){
		document.getElementById(pickdiv).setAttribute("class", newclass)
		document.getElementById(pickdiv).innerHTML = content	
	}	

//	defaultpage function
	function defaultpage(){
		$('#center').empty();
		pickdiv = 'centerleft'
			newclass = 'info'
			content=
			'<div class="cardleft">'+
			'<div class="card-inner">'+
			'<div class="card-front"><button type="button" class="button" id="photos"><img src="images/photographing.jpg", width=100%></img></button></div>'+
			'<div class="card-back">Photography</div>'+
			'</div>'+
			'</div>'
			addContent();
		pickdiv = 'centerright'
			newclass = 'info'
			content=
			'<div class="cardright">'+
			'<div class="card-inner">'+
			'<div class="card-front"><button type="button" class="button" id="prints"><img src="images/printing.JPG", width=100%></img></button></div>'+
			'<div class="card-back">Monoprinting</div>'+
			'</div>'+
			'</div>'
			addContent();
		pickdiv = "centernav"
			newclass = "links"
			content = '<button type="title" class="titlebutton" id="titlebutton">Sandrien van Ommen</button>'+
						'<p> Geneva, Switzerland</p>'
			addContent();
		pickdiv = 'left'
			content =  '<div id="lefttext"><h3> Photography </h3></div>'+
		   '<div id="leftbuttons">'+
		   '<button type="button" class="menuleft" id="galleryphot">Gallery</button>'+
		   '<button type="button" class="menuleft" id="orderphot">Order Prints</button>'+
		   '<button type="button" class="menuleft" id="events">Events</button>'+
		   '<button type="button" class="menuleft" id="portraits">Portraits</button>'+
		   '<button type="button" class="menuleft" id="contact">Contact</button>'+
		   '</div>'
			addContent();
		pickdiv = 'right'
			content =  '<div id="righttext"><h3> Monoprinting </h3></div>'+
		   '<div id="rightbuttons">'+
		   '<button type="button" class="menu" id="gallerymono">Gallery</button>'+
		   '<button type="button" class="menu" id="ordermono">Order Artworks</button>'+
		   '<button type="button" class="menu" id="commission">Commission</button>'+
		   '<button type="button" class="menu" id="workshops">Workshops</button>'+
		   '<button type="button" class="menu" id="contact2">Contact</button>'+
		   '</div>'
			addContent();
	// titlebutton event
	$('#titlebutton').on('click', function(){
		titlebutton();
	});
	// galleryphot event
	$('#galleryphot').on('click', function(){
   	galleryphot();
	});
	// gallerymono event
	$('#gallerymono').on('click', function(){
   	gallerymono();
	});
	// ordermono event
	$('#ordermono').on('click', function(){
   	ordermono();
	});
	// commission event
	$('#commission').on('click', function(){
   	commission();
	});
	// workshops event
	$('#workshops').on('click', function(){
   	workshops();
	});
	// orderphot event
	$('#orderphot').on('click', function(){
   	orderphot();
	});
	// events event
	$('#events').on('click', function(){
   	events();
	});
	// portraits event
	$('#portraits').on('click', function(){
   	portraits();
	});
	// contact event
	$('#contact').on('click', function(){
   	contact();
	});
	// contact2 event
	$('#contact2').on('click', function(){
   	contact();
	});
	} 	
	
// galleryphot function
	function galleryphot(){
		clearAllDivs();
			pickdiv = 'left'
			newclass = 'info'
			content=
			'<div class="cardleft">'+
			'<div class="card-inner">'+
			'<div class="card-front"><button type="button" class="button" id="photos"><img src="images/photographing.jpg", width=100%></img></button></div>'+
			'<div class="card-back">Photography</div>'+
			'</div>'+
			'</div>'
			addContent();
		pickdiv = 'right'
		content =   '<div id="righttext"><h3> Photography </h3></div>'+
					'<div id ="rightcollection">';
		for(coll = 0; coll < lenphotcol; coll++){
			content += '<button type="button" class="menu" id="collection' + coll +'">'+ csvphot[coll].collection.toString()+ '</button>';
		};
		content += '<BR>'+'<BR>'+'<BR>'+'</div>';
		addContent();
		pickdiv = 'centernav'
		newclass = 'links'
			content = '<button type="button" class="back" id="back">Back</button>'
		addContent();	
		//Collection event
		$('.menu').on('click', function(){
			let buttontext = document.getElementById(this.id).innerHTML.toString();
			clearAllDivs();
			pickdiv = 'center'
				content = '';
			let colindex = csvphot.findIndex(o => o.collection === buttontext);
			let photlen = csvphot[colindex].title.length;
			for(phot = 0; phot < photlen; phot++){
				content += 	'<input type="radio" id= "item' + phot+1 +'" name="items">'
			}
			content +=	'<nav>'
			for(phot = 0; phot < photlen; phot++){
				content += '<label for="item' + phot+1 +'"><img src="images/photos/thumb/'+ csvphot[colindex].filename[phot] +'.jpg" alt="'+ csvphot[colindex].title[phot] +'" checked></label>'
			}
			content +=	'</nav>'+
						'<section id="grid" class="grid">'
			for(phot = 0; phot < photlen; phot++){
				content +=	'<div data-title="' + csvphot[colindex].title[phot] + '">'+
							'<img src="images/photos/web/'+ csvphot[colindex].filename[phot] + '.jpg">'+
						'</div>'
			}
			content +=	'</section>'
			addContent();
		pickdiv = 'centernav'
			newclass = 'links'
			content = '<button type="button" class="back" id="back">Back</button>'
		addContent();	
		// Back event
		$('#back').on('click', function(){
		galleryphot();
		});
	});
	// Back event
	$('#back').on('click', function(){
   	back();
	});
	}


	
// gallerymono function
	function gallerymono(){
		clearAllDivs();
		pickdiv = 'right'
			newclass = 'info'
			content=
			'<div class="cardright">'+
			'<div class="card-inner">'+
			'<div class="card-front"><button type="button" class="button" id="prints"><img src="images/printing.JPG", width=100%></img></button></div>'+
			'<div class="card-back">Monoprinting</div>'+
			'</div>'+
			'</div>'
			addContent();
		pickdiv = 'left'
		content =  '<div id="lefttext"><h3> Monoprinting </h3></div>'+
		           '<div id = "leftcollection">';
		for(coll=0; coll < lenprintcol; coll++){
			content += '<button type="button" class="menuleft" id="collection' + coll +'">'+ csvprint[coll].collection.toString()+ '</button>';
		};
		content += '<BR>'+'<BR>'+'<BR>'+'</div>';
		addContent();
	pickdiv = 'centernav'
	newclass = 'links'
		content = '<button type="button" class="back" id="back">Back</button>'
	addContent();	
		//Collection event
		$('.menuleft').on('click', function(){
			let buttontext = document.getElementById(this.id).innerHTML.toString();
			console.log(buttontext)
			clearAllDivs();
			pickdiv = 'center'
				content = '';
			let colindex = csvprint.findIndex(o => o.collection === buttontext);
			let printlen = csvprint[colindex].title.length;
			for(print = 0; print < printlen; print++){
				content += 	'<input type="radio" id= "item' + print+1 +'" name="items">'
			}
			content +=	'<nav>'
			for(print = 0; print < printlen; print++){
				content += '<label for="item' + print+1 +'"><img src="images/prints/thumb/'+ csvprint[colindex].filename[print] +'.jpg" alt="'+ csvprint[colindex].title[print] + '-' + csvprint[colindex].size[print] +'" checked></label>'
			}
			content +=	'</nav>'+
						'<section id="grid" class="grid">'
			for(print = 0; print < printlen; print++){
				content +=	'<div data-title="' + csvprint[colindex].title[print] + '-' + csvprint[colindex].size[print]+ '">'+
							'<img src="images/prints/web/'+ csvprint[colindex].filename[print] + '.jpg">'+
						'</div>'
			}
			content +=	'</section>'
			addContent();
		pickdiv = 'centernav'
			newclass = 'links'
			content = '<button type="button" class="back" id="back">Back</button>'
		addContent();	
		// Back event
		$('#back').on('click', function(){
		gallerymono();
		});
	});
	// Back event
	$('#back').on('click', function(){
   	back();
	});
	}

//titlebutton function
	function titlebutton(){
		clearAllDivs();
			pickdiv = 'left'
			content = '<img src = "images/GPApres.png", width="80%"></img>'+
			'<p>&emsp;President of the &emsp; <BR> &emsp; <a href="https://svommen.shinyapps.io/PoolTournamentGeneva/">Geneva Pool Association (GPA)</a>&emsp;</p>'			
			addContent();
			pickdiv = 'right'
			content = '<img src = "images/modelevivant.PNG", width = "80%"></img>'+
			'<p>&emsp; Live model &emsp; <BR> &emsp; for ateliers and art projects &emsp;</p>'
			addContent();
		$('#centernav').empty();
		$('#centernav').removeAttr("class");
		pickdiv = 'centernav'
		newclass = 'links'
		content = '<button type="button" class="back" id="back">Back</button>'
		addContent();
	// Back event
	$('#back').on('click', function(){
   	back();
	});
	}
// Back function
	function back(){
		clearAllDivs();
		defaultpage();	
	}		
	
// Contact function
	function contact(){
		clearAllDivs();
		pickdiv = 'center'
		content = '<div id="info">'+
		'<h3> Contact </h3><BR>'+
		'<p>e-mail: info@sandrienvisualarts.com</p>'+
		'<p>phone: +33 (FR) 0768753192</p>'+
		'<p>instagram: @sandrienvo</p>'+
		'</div>'
		addContent();
		pickdiv = 'centernav'
		newclass = 'links'
		content = '<button type="button" class="back" id="back">Back</button>'
		addContent();
	// Back event
	$('#back').on('click', function(){
   	back();
	});
	}	

// Order prints function
	function ordermono(){
		clearAllDivs();
		pickdiv = 'center'
		content = '<div id="info">'+
		'<h3> Order Monoprints </h3><BR>'+
		'<p>Contact me (info@sandrienvisualarts.com) for information about monoprints for sale, including</p>'+
		'<p>- Sizes</p>'+
		'<p>- Material</p>'+
		'<p>- Framing</p>'+
		'<p>- Pricing</p>'+
		'<p>- Shipping</p>'+
		'</div>'
		addContent();
		pickdiv = 'centernav'
		newclass = 'links'
		content = '<button type="button" class="back" id="back">Back</button>'
		addContent();
	// Back event
	$('#back').on('click', function(){
   	back();
	});
	}		
			
	// Commission prints function
	function commission(){
		clearAllDivs();
		pickdiv = 'center'
		content = '<div id="info">'+
		'<h3> Commission Monoprints </h3><BR>'+
		'<p>I offer the possibility to commission monoprints.</p>'+
		'<p>Contact me (info@sandrienvisualarts.com) to discuss the specifics about your commission. This includes the design, which can be based on existing prints, a photo in your possession, or a new idea for a print (vague or concrete). Additionally, the material can be tailored to your preference, such as a specific type or quality of paper, or even textile.</p>'+
		'<p>Feel free to start the conversation and we will find the project together.</p>'+ 
		'</div>'
		addContent();
		pickdiv = 'centernav'
		newclass = 'links'
		content = '<button type="button" class="back" id="back">Back</button>'
		addContent();
	// Back event
	$('#back').on('click', function(){
   	back();
	});
	}		
	
	// workshops function
	function workshops(){
		clearAllDivs();
		pickdiv = 'center'
		content = '<div id="info">'+
		'<h3> Book a Workshop </h3><BR>'+
		'<p>I offer the opportunity to learn the specifics of monoprinting using a gelplate.</p>'+
		'<p>We will get into the possibilities and the techniques I have developed for myself and we will discuss technical topics such as color, as well as creative topics of freedom and purposeful limitation. At the end of the workshop, the participant takes home their own print(s) which may be based on preconceived projects</p>'+
		'<p>Contact me (info@sandrienvisualarts.com) for the organization of a course, the desired duration and location, as well as language (English, Dutch, French, Italian or German).</p>'+
		'</div>'
		addContent();
		pickdiv = 'centernav'
		newclass = 'links'
		content = '<button type="button" class="back" id="back">Back</button>'
		addContent();
	// Back event
	$('#back').on('click', function(){
   	back();
	});
	}		

	// Photo order function
	function orderphot(){
		clearAllDivs();
		pickdiv = 'center'
		content = '<div id="info">'+
		'<h3> Order Photos </h3><BR>'+
		'<p>Contact me (info@sandrienvisualarts.com) for information about ordering photos, including</p>'+
		'<p>- Sizes</p>'+
		'<p>- Material</p>'+
		'<p>- Framing</p>'+
		'<p>- Pricing</p>'+
		'<p>- Shipping</p>'+
		'</div>'
		addContent();
		pickdiv = 'centernav'
		newclass = 'links'
		content = '<button type="button" class="back" id="back">Back</button>'
		addContent();
	// Back event
	$('#back').on('click', function(){
   	back();
	});
	}		
	// Events function
	function events(){
		clearAllDivs();
		pickdiv = 'center'
		content = '<div id="info">'+
		'<h3> Cover your Event </h3><BR>'+
		'<p>I am available to take photos of your event, such as your graduation, anniversary, reception or conference.</p>'+
		'<p>Contact me (info@sandrienvisualarts.com) to discuss the specifics of your event, your expectations of the spread and my rates.</p>'+
		'</div>'
		addContent();
		pickdiv = 'centernav'
		newclass = 'links'
		content = '<button type="button" class="back" id="back">Back</button>'
		addContent();
	// Back event
	$('#back').on('click', function(){
   	back();
	});
	}		
	// portraits function
	function portraits(){
		clearAllDivs();
		pickdiv = 'center'
		content = '<div id="info">'+
		'<h3> Portraits </h3><BR>'+
		'<p>I propose to take authentic portraits of you and your loved ones, including your pets.</p>'+
		'<p>Contact me (info@sandrienvisualarts.com) about your ideas and expectations.</p>'+
		'</div>'
		addContent();
		pickdiv = 'centernav'
		newclass = 'links'
		content = '<button type="button" class="back" id="back">Back</button>'
		addContent();
	// Back event
	$('#back').on('click', function(){
   	back();
	});
	}		

	