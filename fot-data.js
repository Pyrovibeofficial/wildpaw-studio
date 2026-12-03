/*
	FOT-DATA.JS  —  contenuti di FRAGMENTS OF TIME mostrati sul sito
	(sta accanto a index.html, come la cartella "assets").

	Personaggi e update log sono stati RIMOSSI di proposito (spoiler):
	qui restano solo i dati del gioco e le mappe con le loro immagini.
*/
window.FOT_DATA = {
	game: {
		name: "Fragments of Time",
		placeId: "93590234692945",
		// USCITA UFFICIALE: fino a questa data il sito mostra il conto alla rovescia e "THE MOST ANTICIPATED",
		// dopo passa da solo a "OUT NOW" + "Play now". (ora italiana: +02:00 d'estate)
		releaseDate: "2027-06-27T00:00:00+02:00",
	},

	maps: [
		{ name: "Crossroads", desc: "The classiest.", image: "13224588218" },
		{ name: "Sword Fight on the Heights", desc: "Don't get PWNED.", image: "14536218171" },
		{ name: "Glass Houses", desc: "Destroy those houses.", image: "16785484389" },
	],
};
