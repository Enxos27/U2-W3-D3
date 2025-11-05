const URL = "https://striveschool-api.herokuapp.com/books";

const librery = function () {
  fetch(URL)
    //   controllo l'effettiva connessione riuscita
    .then((res) => {
      if (res.ok === true) {
        return res.json();
      } else {
        throw new Error();
      }
    })
    // elaboro i dati completi
    .then((data) => {
      const row = document.getElementById("row");
      let html = "";
      //   creo le card per i vari film
      data.forEach((element) => {
        html += `
      <div class="card m-md-2 m-xl-3" style="width: 18rem;">
       <img src="${element.img}" class="card-img-top" alt="...">
      <div class="card-body">
       <h5 class="card-title">${element.title}</h5>
       <p class="card-text">Price: ${element.price}$ </p>
      <button type="button" class="btn btn-danger btn-scarta">Scarta</button>
      <button type="button" class="btn btn-primary btn-aggiungi" >Compra ora</button>
      </div>
     </div>`;
      });
      //   assegno alla row tante card quanti i film esistenti
      row.innerHTML = html;

      row.addEventListener("click", (e) => {
        // Controllo che sia cliccato il btn giusto
        if (e.target.matches(".btn-scarta")) {
          //   prendo la card del btn con closest
          const card = e.target.closest(".card");
          //   rimuovo la card dalla window
          if (card) card.classList.add("d-none");
        }
      });
      row.addEventListener("click", (e) => {
        // Controllo che sia cliccato il btn giusto
        if (e.target.matches(".btn-aggiungi")) {
          const ul = document.getElementById("ul");
          const li = document.createElement("li");
          //   prendo la card del btn con closest
          const card = e.target.closest(".card");
          //   prendo il titolo ed il prezzo della card contenente il btn premuto
          const titolo = card.querySelector(".card-title");
          const prezzo = card.querySelector(".card-text");
          //   compongo l'item del carrello
          li.innerText = titolo.innerText + " --- " + prezzo.innerText;
          li.classList.add("list-group-item");
          //   creo btn per rimuovere item dal carrello
          const removeBtn = document.createElement("button");
          removeBtn.classList.add("btn", "btn-sm", "btn-danger", "ms-3");
          removeBtn.textContent = "Rimuovi";

          // evento per rimuovere l'elemento dal carrello
          removeBtn.addEventListener("click", () => {
            li.remove();
          });

          // aggiungiamo il bottone all'elemento <li>
          li.appendChild(removeBtn);

          ul.appendChild(li);
        }
      });
    })

    .catch((err) => {
      console.log("ERRORE!", err);
    });
};

librery();
