var NIZ_FIGURA = ["top", "konj", "lovac", "dama", "kralj", "pesak"];

class Figura {
	constructor(x, y, tip, boja) {
		this.x = x;
		this.y = y;
		this.tip = tip;
		this.boja = boja;
	}
}

class Top extends Figura{
	constructor(x, y, tip, boja){
		super(x, y, tip, boja);
	}
	
	proveri_potez(novo_x, novo_y) {
		var pomeraj_x = novo_x - this.x;
		var pomeraj_y = novo_y - this.y;

		if ((pomeraj_x==0)||(pomeraj_y==0))return true;

		return false;
	}
	

	proveri_putanju(novo_x, novo_y) {
		var pomeraj_x = this.x - novo_x;
		var pomeraj_y = this.y - novo_y;

		var i = parseInt(this.x);
		var j = parseInt(this.y);
		var ne_sadrzi_figuru = true;
		
		if (pomeraj_x === 0) {
			
			for (;;) {				

			if (pomeraj_y < 0) j = j + 1;
			else j = j - 1;
				
				if (j == novo_y) break;
				
				$(".polje_div").each(function() {
				if ($(this).attr("data-pozicija_x") == i && $(this).attr("data-pozicija_y") == j) {
					if ($(this).hasClass("crni_tabor") || $(this).hasClass("beli_tabor")) {
						ne_sadrzi_figuru = false;
					}
					return;
				}
			});
			if (!ne_sadrzi_figuru) break;
			}
		}
		
		else{
			for (;;) {
				
				if (pomeraj_x < 0) i = i + 1;
				else i = i - 1;

				if (i == novo_x) break;

				$(".polje_div").each(function () {
					if ($(this).attr("data-pozicija_x") == i && $(this).attr("data-pozicija_y") == j) {
						if ($(this).hasClass("crni_tabor") || $(this).hasClass("beli_tabor")) {
							ne_sadrzi_figuru = false;
						}
						return;
					}
				});

				if (!ne_sadrzi_figuru) break;
			}
		}
		return ne_sadrzi_figuru;	
	}
		
}	

class Konj extends Figura{
	constructor(x, y, tip, boja) {
		super(x, y, tip, boja);
	}
	// Ako je konj na polju 33, moze da ode na polje 12, 14, 21, 25, 41, 45, 52, 54
	proveri_potez(novo_x, novo_y){
		var pomeraj_x = novo_x - this.x;
		var pomeraj_y = novo_y - this.y;

		var abs_pomeraj_x = Math.abs(pomeraj_x);
		var abs_pomeraj_y = Math.abs(pomeraj_y);

		if ((abs_pomeraj_x == 2 && abs_pomeraj_y == 1) || (abs_pomeraj_x == 1 && abs_pomeraj_y == 2)) {
			return true;
		} else {
			return false;
		}
	}

	// Uvek je true jer konj moze da preskace druge figure
	proveri_putanju() {
		return true;
	}
}



class Lovac extends Figura {
	constructor(x, y, tip, boja) {
		super(x, y, tip, boja);
	}

	proveri_potez(novo_x, novo_y) {
		var pomeraj_x = novo_x - this.x;
		var pomeraj_y = novo_y - this.y;

		if (Math.abs(pomeraj_x) == Math.abs(pomeraj_y)) return true;

		return false;
	}
	/*
	 * Metoda proverava da li se neka figura nalazi na putu
	 */
	proveri_putanju(novo_x, novo_y) {
		var pomeraj_x = this.x - novo_x;
		var pomeraj_y = this.y - novo_y;

		var i = parseInt(this.x);
		var j = parseInt(this.y);
		var ne_sadrzi_figuru = true;

		for (;;) {
			if (pomeraj_x < 0) i = i + 1;
			else i = i - 1;

			if (pomeraj_y < 0) j = j + 1;
			else j = j - 1;

			if (i == novo_x) break;

			$(".polje_div").each(function() {
				if ($(this).attr("data-pozicija_x") == i && $(this).attr("data-pozicija_y") == j) {
					if ($(this).hasClass("crni_tabor") || $(this).hasClass("beli_tabor")) {
						// postoji figura na polju
						ne_sadrzi_figuru = false;
					}
					return;
				}
			});
			if (!ne_sadrzi_figuru) break;
		}
		return ne_sadrzi_figuru;
	}
	
}


class Pesak extends Figura {
	constructor(x, y, tip, boja) {
		super(x, y, tip, boja);
		this.pocetnaPozicija = (boja === "beli_tabor" && this.y == 2) || (boja === "crni_tabor" && this.y == 7);
	}
	
	// Metoda proverava da li je potez validan za pesaka
	proveri_potez(novo_x, novo_y) {
		var pomeraj_x = novo_x - this.x;
		var pomeraj_y = novo_y - this.y;

		// Odredjivanja pravca kretanja na osnovu boje
		var direction = this.boja === "beli_tabor" ? 1 : -1;

		// Kretanje napred za jedno polje ako je polje prazno
		if (pomeraj_x == 0 && pomeraj_y == direction) {
			if (!this.zauzetoPolje(novo_x, novo_y)) {
				return true;
			}
		}

		// Kretanje napred za dva polja sa pocetne pozicije ako su oba polja prazna
		if (pomeraj_x == 0 && pomeraj_y == 2 * direction && this.pocetnaPozicija) {
			if (!this.zauzetoPolje(novo_x, novo_y) && !this.zauzetoPolje(this.x, this.y + direction)) {
				return true;
			}
		}
		// Zauzimanje protivnicke figure dijagonalno ako postoji na tom polju
		if (Math.abs(pomeraj_x) == 1 && pomeraj_y == direction) {
			if (this.isprotivnickaFigura(novo_x, novo_y)) {
				return true;
			}
		}

		return false;
	}

	// Metoda koja proverava da li je polje zauzeto nekom figurom
	zauzetoPolje(x, y) {
		let occupied = false;
		$(".polje_div").each(function () {
			if ($(this).attr("data-pozicija_x") == x && $(this).attr("data-pozicija_y") == y) {
				if ($(this).hasClass("crni_tabor") || $(this).hasClass("beli_tabor")) {
					occupied = true;
				}
			}
		});
		return occupied;
	}

	// Metoda koja proverava da li polje ima protivnicku figuru
	isprotivnickaFigura(x, y) {
		let protivnickaFigura = false;
		let self = this;
		$(".polje_div").each(function () {
			if ($(this).attr("data-pozicija_x") == x && $(this).attr("data-pozicija_y") == y) {
				if (($(this).hasClass("crni_tabor") || $(this).hasClass("beli_tabor")) && !$(this).hasClass(self.boja)) {
					protivnickaFigura = true;
				}
			}
		});
		return protivnickaFigura;
	}

	proveri_putanju(novo_x, novo_y) {
		var pomeraj_x = novo_x - this.x;
		var pomeraj_y = novo_y - this.y;

		// Ako se figura pomera dva polja unapred, proverava se da li su oba polja prazna
		if (pomeraj_x == 0 && Math.abs(pomeraj_y) == 2) {
			var cista_putanja = true;
			var mid_y = this.y + (pomeraj_y / 2);

			$(".polje_div").each(function () {
				if ($(this).attr("data-pozicija_x") == this.x && $(this).attr("data-pozicija_y") == mid_y) {
					if ($(this).hasClass("crni_tabor") || $(this).hasClass("beli_tabor")) {
						cista_putanja = false;
					}
				}
			});

			return cista_putanja;
		}

		return true;
	}
}

class Kralj extends Figura{
	constructor(x, y, tip, boja){
		super(x, y, tip, boja);
	}
	proveri_potez(novo_x,novo_y){
		var pomeraj_x = novo_x - this.x;
		var pomeraj_y = novo_y - this.y;
		if(novo_x<this.x || novo_x>this.x && novo_y<this.x || novo_y>this.x){
			if(Math.abs(pomeraj_x) == 1 && [Math.abs(pomeraj_y) == 1 || Math.abs(pomeraj_y) == 0])
				return true;
		}
		else if(novo_x==this.x){
			if(Math.abs(pomeraj_x) == 0 && Math.abs(pomeraj_y) == 1)
				return true;
		}
		return false;
	}
	proveri_putanju() {
		return true;
	}
}

$(document).ready(function () {
	var odabrana_figura = null;
	var na_potezu = "beli_tabor";

	function ponistavanje_odabira() {
		$(".belo_polje").css("border", "2px solid transparent");
		$(".crno_polje").css("border", "2px solid transparent");
	}

	function prikazi_nedozvoljen_potez() {
		alert("Potez nije dozvoljen");
		odabrana_figura = null;
		ponistavanje_odabira();
	}

	$(".polje_div").on("click", function () {
		var elem = $(this);

		ponistavanje_odabira();
		elem.parent().css("border", "2px solid red");

		if (odabrana_figura != null) {
			// u prethodnom koraku je odabrana neka figura
			// da li se na polju nalazi figura iste boje
			if (elem.hasClass(odabrana_figura.boja)) {
				// nalazi se figura iste boje
				prikazi_nedozvoljen_potez();
			}
			else if (!odabrana_figura.proveri_potez(elem.attr("data-pozicija_x"), elem.attr("data-pozicija_y"))) {
				// potez nije validan
				//prikazi_nedozvoljen_potez();
				alert("Pogresna putanja");
			}
			else if (!odabrana_figura.proveri_putanju(elem.attr("data-pozicija_x"), elem.attr("data-pozicija_y")) && odabrana_figura.tip === "lovac") {
				// figura je na putu
				prikazi_nedozvoljen_potez();
			}
			else if (!odabrana_figura.proveri_putanju(elem.attr("data-pozicija_x"), elem.attr("data-pozicija_y")) && odabrana_figura.tip === "top") {
				// figura je na putu
				prikazi_nedozvoljen_potez();
			}
			else {
				// pomeri figuru
				var prethodno_polje = null;

				$(".polje_div").each(function() {
					if ($(this).attr("data-pozicija_x") == odabrana_figura.x && $(this).attr("data-pozicija_y") == odabrana_figura.y) {
						prethodno_polje = $(this);

						return;
					}
				});

				var figura_img = prethodno_polje.find("img");

				prethodno_polje.removeClass(odabrana_figura.boja).removeClass(odabrana_figura.tip);
				figura_img.remove();

				var stara_figura_img = elem.find("img");

				stara_figura_img.remove();
				elem.removeClass().addClass("polje_div");

				elem.append(figura_img);
				elem.addClass(odabrana_figura.boja).addClass(odabrana_figura.tip);


				if (na_potezu == "beli_tabor") na_potezu = "crni_tabor";
				else na_potezu = "beli_tabor";

				odabrana_figura = null;
				ponistavanje_odabira();
			}

		}
		else {
			// nema odabrane figure
			// provera da li na odabranom polju postoji figura
			NIZ_FIGURA.forEach(function (item, index) {
				if (elem.hasClass(item)) {
					// nalazi se figura
					// da li je ta boja na potezu
					if (!elem.hasClass(na_potezu)) {
						alert("Niste na potezu");

						return;
					}

					var poz_x = elem.attr("data-pozicija_x");
					var poz_y = elem.attr("data-pozicija_y");

					switch (item) {
						case "top":
							odabrana_figura = new Top(poz_x, poz_y, "top", na_potezu);
							break;

						case "konj":

							odabrana_figura = new Konj(poz_x, poz_y, "konj", na_potezu);
							break;

						case "kralj":
							odabrana_figura = new Kralj(poz_x, poz_y, "kralj", na_potezu);
							break;

						case "lovac":
							odabrana_figura = new Lovac(poz_x, poz_y, "lovac", na_potezu);
							break;

						case "pesak":
							odabrana_figura = new Pesak(poz_x, poz_y, "pesak", na_potezu);
							break;

		//				case "dama":
		//					odabrana_figura = new Pesak(poz_x, poz_y, "dama", na_potezu);
		//					break;

						default:
						//
					}
					return;
				}
			});
		}
	});
});