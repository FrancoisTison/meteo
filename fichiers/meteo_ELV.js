
// Premiere solution les données definies dans le fichier
/*
        const data = {"coord":{"lon":2.3488,"lat":48.8534},
        "weather":[{"id":804,"main":"Clouds","description":"couvert","icon":"04n"}],
        "base":"stations",
        "main":{"temp":10.21,"feels_like":9.43,"temp_min":9.1,"temp_max":11.1,"pressure":1022,"humidity":84,"sea_level":1022,"grnd_level":1012},
        "visibility":10000,
        "wind":{"speed":6.69,"deg":230},
        "clouds":{"all":100},"dt":1771617921,
        "sys":{"type":2,"id":2012208,
        "country":"FR",
        "sunrise":1771570225,
        "sunset":1771607917},
        "timezone":3600,
        "id":2988507,
        "name":"Paris",
        "cod":200
    }
   
        document.getElementById("city").innerText = data.name;
        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerText = data.weather[0].description;
        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("wind").innerText = data.wind.speed + " km/h";
    
        // const iconCode = data.weather[0].icon; // 

        //document.getElementById("icon").src = `nuage_Couvert.png`;
      
*/

/*
 deuxieme solution les données definies dans un fichier js
Ajouter la ligne dans le head du fichier html
    <script src="data.js" defer></script>
*/
// troisieme solution les données definies dans un fichier json
async function chargerDonnees() {
  try {
    const response = await fetch("fichiers/data.json");
    if (!response.ok) throw new Error("Erreur HTTP " + response.status);
    const data = await response.json();
    console.log("données chargées :", data);

    // lien avec le DOM
        document.getElementById("city").innerText = data.name;
        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerText = data.weather[0].description;
        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("wind").innerText = data.wind.speed + " km/h";
        fichier_icon = "fichiers/" + data.weather[0].icon + "@2x.png";
               
        document.getElementById("icon").src = fichier_icon;
  } catch (erreur) {
    console.error("Impossible de charger les données :", erreur);
  }
}

chargerDonnees();

