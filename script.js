
document.addEventListener('DOMContentLoaded', () => {

    const searchBtn = document.getElementById('btnBuscar');
    const searchInput = document.getElementById('busqueda');
    const resultadoDiv = document.getElementById('resultado');


    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.trim();

        if (query === "") {
            resultadoDiv.innerHTML = `
                <div class="msg-box">
 
                    <div class="msg-texto">Iingrese un nombre o ID</div>
                </div>
            `;
            return;
        }


        let url = '';
        if (!isNaN(query)) {

            url = `https://rickandmortyapi.com/api/character/${query}`;
        } else {

            url = `https://rickandmortyapi.com/api/character/?name=${query}`;
        }


        fetch(url)
            .then(response => {

                if (!response.ok) {
                    throw new Error('Personaje no encontrado');
                }
                return response.json();
            })
            .then(data => {
                let personaje;

                if (data.results) {
                    personaje = data.results[0];
                } else {
  
                    personaje = data;
                }

                mostrarPersonaje(personaje);
            })
            .catch(error => {
  
                resultadoDiv.innerHTML = `
                    <div class="msg-box">
                        <div class="msg-icon">👽</div>
                        <div class="msg-texto">Personaje no encontrado</div>
                    </div>
                `;
            });
    });


    function mostrarPersonaje(personaje) {

        let statusColor = '';
        if (personaje.status === 'Alive') {
            statusColor = '#97CE4C';
        } else if (personaje.status === 'Dead') {
            statusColor = '#E63946';
        } else {
            statusColor = '#868e96';
        }


        const cardHTML = `
            <div class="col-md-10 col-lg-8 mt-4">
                <div class="card personaje-card mx-auto shadow-lg" style="border-top-color: ${statusColor};">
                    <div class="row g-0">
                        <div class="col-md-5">
                            <img src="${personaje.image}" class="card-img-personaje" alt="${personaje.name}">
                        </div>
                        <div class="col-md-7">
                            <div class="card-body-rm">
                                <h2 class="card-nombre">${personaje.name}</h2>
                                
                                <div class="info-row mt-3">
                                    <div class="info-label">Estado</div>
                                    <div class="info-value">
                                        <span class="badge-estado" style="background-color: ${statusColor};">
                                            ${personaje.status}
                                        </span>
                                    </div>
                                </div>
                                
                                <div class="info-row">
                                    <div class="info-label">Especie</div>
                                    <div class="info-value">${personaje.species}</div>
                                </div>
                                
                                <div class="info-row">
                                    <div class="info-label">Última ubicación conocida</div>
                                    <div class="info-value">${personaje.location.name}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;


        resultadoDiv.innerHTML = cardHTML;
    }
});