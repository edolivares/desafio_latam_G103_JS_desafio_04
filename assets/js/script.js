const cardTemplate = (propiedad) => {
  const costoFormateado = propiedad.costo.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  
  const smokeClass = propiedad.smoke ? 'text-success' : 'text-danger';
  const smokeIcon = propiedad.smoke ? 'fas fa-smoking' : 'fas fa-smoking-ban';
  const smokeText = propiedad.smoke ? 'Permitido fumar' : 'No se permite fumar';
  
  const petsClass = propiedad.pets ? 'text-success' : 'text-danger';
  const petsIcon = propiedad.pets ? 'fas fa-paw' : 'fa-solid fa-ban';
  const petsText = propiedad.pets ? 'Mascotas permitidas' : 'No se permiten mascotas';
  
  return `
    <div class="col-md-4 mb-4">
      <div class="card">
        <img
          src="${propiedad.src}"
          class="card-img-top"
          alt="Imagen del departamento"
        />
        <div class="card-body">
          <h5 class="card-title">${propiedad.nombre}</h5>
          <p class="card-text">${propiedad.descripcion}</p>
          <p>
            <i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}
          </p>
          <p>
            <i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones |
            <i class="fas fa-bath"></i> ${propiedad.banos} Baños
          </p>
          <p><i class="fas fa-dollar-sign"></i> ${costoFormateado}</p>
          <p class="${smokeClass}">
            <i class="${smokeIcon}"></i> ${smokeText}
          </p>
          <p class="${petsClass}">
            <i class="${petsIcon}"></i> ${petsText}
          </p>
        </div>
      </div>
    </div>
  `;
};

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const response = await fetch('assets/data/properties.json');
    const propiedades = await response.json();
    
    const contenedorVenta = document.querySelector('#venta .row');
    const contenedorAlquiler = document.querySelector('#alquiler .row');
    
    if (contenedorVenta && contenedorAlquiler) {
      const propiedades_venta = propiedades.filter(prop => prop.venta === true).slice(0, 3);
      const propiedades_alquiler = propiedades.filter(prop => prop.venta === false).slice(0, 3);
      
      contenedorVenta.innerHTML = propiedades_venta.map(prop => cardTemplate(prop)).join('');
      contenedorAlquiler.innerHTML = propiedades_alquiler.map(prop => cardTemplate(prop)).join('');
    } else if (contenedorVenta) {
      const propiedades_venta = propiedades.filter(prop => prop.venta === true);
      contenedorVenta.innerHTML = propiedades_venta.map(prop => cardTemplate(prop)).join('');
    } else if (contenedorAlquiler) {
      const propiedades_alquiler = propiedades.filter(prop => prop.venta === false);
      contenedorAlquiler.innerHTML = propiedades_alquiler.map(prop => cardTemplate(prop)).join('');
    }
    
  } catch (error) {
    console.error('Error al cargar las propiedades:', error);
  }
});

