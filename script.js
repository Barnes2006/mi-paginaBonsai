// Estado Global
let isAdmin = false;
let editModes = {
    servicios: false,
    menu: false,
    novedades: false,
    ubicacion: false
};

// Calendario
let currentDate = new Date();
let selectedDate = null;
let selectedHorario = null;

let siteData = {
    nombre: 'Bonsai Coworking',
    slogan: 'Un espacio para crecer, trabajar... y disfrutar juntos',
    servicios: [
        { id: 1, titulo: 'Internet de Alta Velocidad', descripcion: 'Conexión fibra óptica 500 Mbps' },
        { id: 2, titulo: 'Café Premium', descripcion: 'Bebidas ilimitadas incluidas' },
        { id: 3, titulo: 'Salas de Reuniones', descripcion: 'Espacios privados equipados' },
        { id: 4, titulo: 'Restaurante', descripcion: 'Menú variado y saludable' }
    ],
    menu: [
        { id: 1, categoria: 'Desayunos', nombre: 'Croissant & Café', precio: '15.000', descripcion: 'Croissant recién horneado con café de especialidad' },
        { id: 2, categoria: 'Almuerzos', nombre: 'Bowl Ejecutivo', precio: '25.000', descripcion: 'Proteína, vegetales y carbohidratos balanceados' },
        { id: 3, categoria: 'Bebidas', nombre: 'Smoothie Energía', precio: '12.000', descripcion: 'Frutas frescas, espinaca y proteína' }
    ],
    espacios: [
        { id: 1, nombre: 'Escritorio Individual', capacidad: 1 },
        { id: 2, nombre: 'Sala Reuniones Pequeña', capacidad: 4 },
        { id: 3, nombre: 'Sala Reuniones Grande', capacidad: 10 },
        { id: 4, nombre: 'Área Común', capacidad: 20 }
    ],
    disponibilidad: {
        [new Date().toISOString().split('T')[0]]: {
            1: [
                { inicio: '08:00', fin: '10:00', disponibles: 5 },
                { inicio: '10:00', fin: '12:00', disponibles: 3 },
                { inicio: '14:00', fin: '16:00', disponibles: 0 },
                { inicio: '16:00', fin: '18:00', disponibles: 8 }
            ],
            2: [
                { inicio: '09:00', fin: '11:00', disponibles: 2 },
                { inicio: '14:00', fin: '17:00', disponibles: 1 }
            ]
        }
    },
    galeria: [
        { id: 1, url: 'https://via.placeholder.com/400x300/90c356/ffffff?text=Area+de+Coworking', titulo: 'Área de Coworking' },
        { id: 2, url: 'https://via.placeholder.com/400x300/6b9e3d/ffffff?text=Restaurante', titulo: 'Restaurante' },
        { id: 3, url: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=Sala+de+Reuniones', titulo: 'Sala de Reuniones' }
    ],
    ubicacion: {
        direccion: 'Cra. 24W #16A, Montería, Córdoba',
        telefono: '+57 310 3788533',
        email: 'bonsaicoworking.mtr@gmail.com',
        horario: 'Lun-Vie: 7:00 AM - 8:00 PM | Sáb: 8:00 AM - 6:00 PM',
        mapa: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.3009447075665!2d-75.90699192632994!3d8.757729593179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e5a25002cf3b29f%3A0xfe305af08977896c!2sBonsai%20Coworking!5e0!3m2!1ses-419!2sco!4v1762642205317!5m2!1ses-419!2sco'
    },
    novedades: [
        { id: 1, titulo: 'Nuevo Menú de Temporada', fecha: '2024-11-01', descripcion: 'Descubre nuestros nuevos platos especiales' },
        { id: 2, titulo: 'Evento Networking', fecha: '2024-11-15', descripcion: 'Conéctate con emprendedores locales' }
    ]
};

function showSection(sectionName) {
    const sections = document.querySelectorAll('.section');
    const navBtns = document.querySelectorAll('.nav-btn');
    
    sections.forEach(section => section.classList.remove('active'));
    navBtns.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(sectionName).classList.add('active');
    
    navBtns.forEach(btn => {
        if(btn.textContent.toLowerCase().includes(sectionName)) {
            btn.classList.add('active');
        }
    });

    if(sectionName === 'reservar') {
        renderCalendar();
    }
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    
    if(mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        menuIcon.setAttribute('data-lucide', 'menu');
    } else {
        mobileMenu.classList.add('active');
        menuIcon.setAttribute('data-lucide', 'x');
    }
    if(window.refreshIcons) window.refreshIcons();
}

function toggleLogin() {
    const modal = document.getElementById('loginModal');
    if(isAdmin) {
        isAdmin = false;
        updateAdminUI();
        alert('Sesión cerrada');
    } else {
        modal.classList.toggle('active');
    }
}

function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    if(username === 'bonsaicoworking.mtr@gmail.com' && password === 'BONSAICOWORKINGUCC') {
        isAdmin = true;
        document.getElementById('loginModal').classList.remove('active');
        updateAdminUI();
        alert('¡Bienvenido, Administrador!');
        document.getElementById('loginUsername').value = '';
        document.getElementById('loginPassword').value = '';
        
        if(document.getElementById('reservar').classList.contains('active')) {
            if(selectedDate) {
                renderHorarios(selectedDate);
            }
        }
    } else {
        alert('Credenciales incorrectas');
    }
}

function updateAdminUI() {
    const adminBtnText = document.getElementById('adminBtnText');
    const adminButtons = document.querySelectorAll('.admin-buttons');
    
    if(isAdmin) {
        adminBtnText.textContent = 'Salir';
        adminButtons.forEach(btn => btn.style.display = 'flex');
    } else {
        adminBtnText.textContent = 'Admin';
        adminButtons.forEach(btn => btn.style.display = 'none');
    }
}

function renderCalendar() {
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    document.getElementById('currentMonthYear').textContent = `${monthNames[month]} ${year}`;
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const grid = document.getElementById('calendarGrid');
    grid.innerHTML = '';
    
    dayNames.forEach(day => {
        const header = document.createElement('div');
        header.className = 'calendar-day-header';
        header.textContent = day;
        grid.appendChild(header);
    });
    
    for(let i = 0; i < startingDayOfWeek; i++) {
        const empty = document.createElement('div');
        empty.className = 'calendar-day empty';
        grid.appendChild(empty);
    }
    
    const today = new Date();
    today.setHours(0,0,0,0);
    
    for(let day = 1; day <= daysInMonth; day++) {
        const dayDate = new Date(year, month, day);
        const dayStr = dayDate.toISOString().split('T')[0];
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day current-month';
        dayElement.textContent = day;
        
        if(dayDate.getTime() === today.getTime()) {
            dayElement.classList.add('today');
        }
        
        if(dayDate < today) {
            dayElement.classList.add('past');
        } else {
            dayElement.onclick = () => selectDate(dayStr);
        }
        
        if(siteData.disponibilidad[dayStr]) {
            dayElement.classList.add('has-availability');
        }
        
        if(selectedDate === dayStr) {
            dayElement.classList.add('selected');
        }
        
        grid.appendChild(dayElement);
    }
    
    lucide.createIcons();
}

function changeMonth(delta) {
    currentDate.setMonth(currentDate.getMonth() + delta);
    renderCalendar();
}

function selectDate(dateStr) {
    selectedDate = dateStr;
    selectedHorario = null;
    renderCalendar();
    renderHorarios(dateStr);
    
    document.getElementById('horariosSection').style.display = 'block';
    document.getElementById('bookingFormSection').style.display = 'none';
    
    const date = new Date(dateStr + 'T00:00:00');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('selectedDateText').textContent = date.toLocaleDateString('es-ES', options);
}

function renderHorarios(dateStr) {
    const container = document.getElementById('espaciosYHorarios');
    const adminPanel = document.getElementById('adminHorariosPanel');
    const espacioSelect = document.getElementById('espacioSelect');
    
    container.innerHTML = '';
    
    if(isAdmin) {
        adminPanel.style.display = 'block';
        
        espacioSelect.innerHTML = '<option value="">Seleccionar Espacio</option>';
        siteData.espacios.forEach(espacio => {
            const option = document.createElement('option');
            option.value = espacio.id;
            option.textContent = espacio.nombre;
            espacioSelect.appendChild(option);
        });
    } else {
        adminPanel.style.display = 'none';
    }
    
    const disponibilidadDia = siteData.disponibilidad[dateStr] || {};
    
    if(Object.keys(disponibilidadDia).length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">No hay horarios disponibles para esta fecha.</p>';
        return;
    }
    
    if(isAdmin) {
        const deleteDay = document.createElement('button');
        deleteDay.className = 'btn-secondary';
        deleteDay.style.marginBottom = '1.5rem';
        deleteDay.innerHTML = '<i data-lucide="trash-2" class="icon-small"></i> Eliminar día completo';
        deleteDay.onclick = () => eliminarDiaCompleto(dateStr);
        container.appendChild(deleteDay);
    }
    
    siteData.espacios.forEach(espacio => {
        const horarios = disponibilidadDia[espacio.id];
        if(!horarios || horarios.length === 0) return;
        
        const espacioDiv = document.createElement('div');
        espacioDiv.className = 'espacio-horarios';
        
        const title = document.createElement('h4');
        title.textContent = `${espacio.nombre} (Capacidad: ${espacio.capacidad})`;
        espacioDiv.appendChild(title);
        
        const horariosGrid = document.createElement('div');
        horariosGrid.className = 'horarios-grid';
        
        horarios.forEach((horario, index) => {
            const slot = document.createElement('div');
            slot.className = 'horario-slot';
            
            if(horario.disponibles === 0) {
                slot.classList.add('ocupado');
            } else {
                slot.onclick = () => selectHorario(espacio, horario);
            }
            
            slot.innerHTML = `
                <div class="horario-time">${horario.inicio} - ${horario.fin}</div>
                <div class="horario-disponibles">${horario.disponibles > 0 ? `${horario.disponibles} disponibles` : 'Ocupado'}</div>
            `;
            
            if(isAdmin) {
                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'delete-horario';
                deleteBtn.innerHTML = '×';
                deleteBtn.onclick = (e) => {
                    e.stopPropagation();
                    eliminarHorario(dateStr, espacio.id, index);
                };
                slot.appendChild(deleteBtn);
            }
            
            horariosGrid.appendChild(slot);
        });
        
        espacioDiv.appendChild(horariosGrid);
        container.appendChild(espacioDiv);
    });
    
    lucide.createIcons();
}

function selectHorario(espacio, horario) {
    if(horario.disponibles === 0) return;
    
    selectedHorario = { espacio, horario };
    
    document.getElementById('selectedEspacio').value = espacio.nombre;
    document.getElementById('selectedFecha').value = selectedDate;
    document.getElementById('selectedHorario').value = `${horario.inicio} - ${horario.fin}`;
    
    document.getElementById('bookingFormSection').style.display = 'block';
    
    document.getElementById('bookingFormSection').scrollIntoView({ behavior: 'smooth' });
    
    document.querySelectorAll('.horario-slot').forEach(slot => {
        slot.classList.remove('selected');
    });
    event.target.closest('.horario-slot').classList.add('selected');
}

function agregarHorario() {
    const espacioId = parseInt(document.getElementById('espacioSelect').value);
    const inicio = document.getElementById('horarioInicio').value;
    const fin = document.getElementById('horarioFin').value;
    const disponibles = parseInt(document.getElementById('cantidadDisponible').value);
    
    if(!espacioId || !inicio || !fin || !disponibles) {
        alert('Por favor completa todos los campos');
        return;
    }
    
    if(inicio >= fin) {
        alert('La hora de inicio debe ser menor que la hora de fin');
        return;
    }
    
    if(!selectedDate) {
        alert('Primero selecciona una fecha en el calendario');
        return;
    }
    
    if(!siteData.disponibilidad[selectedDate]) {
        siteData.disponibilidad[selectedDate] = {};
    }
    
    if(!siteData.disponibilidad[selectedDate][espacioId]) {
        siteData.disponibilidad[selectedDate][espacioId] = [];
    }
    
    siteData.disponibilidad[selectedDate][espacioId].push({
        inicio,
        fin,
        disponibles
    });
    
    document.getElementById('horarioInicio').value = '';
    document.getElementById('horarioFin').value = '';
    document.getElementById('cantidadDisponible').value = '1';
    
    renderCalendar();
    renderHorarios(selectedDate);
    
    alert('Horario agregado exitosamente');
}

function eliminarHorario(dateStr, espacioId, index) {
    if(!confirm('¿Eliminar este horario?')) return;
    
    siteData.disponibilidad[dateStr][espacioId].splice(index, 1);
    
    if(siteData.disponibilidad[dateStr][espacioId].length === 0) {
        delete siteData.disponibilidad[dateStr][espacioId];
    }
    
    if(Object.keys(siteData.disponibilidad[dateStr]).length === 0) {
        delete siteData.disponibilidad[dateStr];
    }
    
    renderCalendar();
    renderHorarios(dateStr);
}

function eliminarDiaCompleto(dateStr) {
    if(!confirm('¿Eliminar TODOS los horarios de este día?')) return;
    
    delete siteData.disponibilidad[dateStr];
    
    if(selectedDate === dateStr) {
        selectedDate = null;
        document.getElementById('horariosSection').style.display = 'none';
        document.getElementById('bookingFormSection').style.display = 'none';
    }
    
    renderCalendar();
    alert('Día eliminado exitosamente');
}

function handleBooking(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    const mensaje = `*Nueva Reserva*%0A%0A` +
        `Nombre: ${data.nombre}%0A` +
        `Email: ${data.email}%0A` +
        `Teléfono: ${data.telefono}%0A` +
        `Espacio: ${data.espacio}%0A` +
        `Fecha: ${data.fecha}%0A` +
        `Horario: ${data.horario}%0A` +
        `Personas: ${data.personas}`;
    
    window.open(`https://api.whatsapp.com/send/?phone=573103788533&text=${mensaje}&type=phone_number&app_absent=0`, '_blank');
    
    event.target.reset();
    document.getElementById('bookingFormSection').style.display = 'none';
    alert('Solicitud enviada a WhatsApp. Espera confirmación del recepcionista.');
}

function renderServicios() {
    const container = document.getElementById('serviciosContainer');
    container.innerHTML = '';
    
    siteData.servicios.forEach(servicio => {
        const card = document.createElement('div');
        card.className = 'service-card';
        
        if(editModes.servicios) {
            card.innerHTML = `
                <div class="edit-form">
                    <input type="text" value="${servicio.titulo}" onchange="updateServicio(${servicio.id}, 'titulo', this.value)">
                    <textarea onchange="updateServicio(${servicio.id}, 'descripcion', this.value)">${servicio.descripcion}</textarea>
                    <button class="delete-btn" onclick="deleteItem('servicios', ${servicio.id})">
                        <i data-lucide="trash-2" class="icon-small"></i> Eliminar
                    </button>
                </div>
            `;
        } else {
            card.innerHTML = `
                <h3>${servicio.titulo}</h3>
                <p>${servicio.descripcion}</p>
            `;
        }
        
        container.appendChild(card);
    });
    
    lucide.createIcons();
}

function renderMenu() {
    const container = document.getElementById('menuContainer');
    container.innerHTML = '';
    
    siteData.menu.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        
        if(editModes.menu) {
            card.innerHTML = `
                <div class="edit-form">
                    <input type="text" placeholder="Categoría" value="${item.categoria}" onchange="updateMenuItem(${item.id}, 'categoria', this.value)">
                    <input type="text" value="${item.nombre}" onchange="updateMenuItem(${item.id}, 'nombre', this.value)">
                    <input type="text" value="${item.precio}" onchange="updateMenuItem(${item.id}, 'precio', this.value)">
                    <textarea onchange="updateMenuItem(${item.id}, 'descripcion', this.value)">${item.descripcion}</textarea>
                    <button class="delete-btn" onclick="deleteItem('menu', ${item.id})">
                        <i data-lucide="trash-2" class="icon-small"></i> Eliminar
                    </button>
                </div>
            `;
        } else {
            card.innerHTML = `
                <span class="menu-category">${item.categoria}</span>
                <h3>${item.nombre}</h3>
                <p class="menu-price">$${item.precio}</p>
                <p>${item.descripcion}</p>
            `;
        }
        
        container.appendChild(card);
    });
    
    lucide.createIcons();
}

function renderNovedades() {
    const container = document.getElementById('novedadesContainer');
    container.innerHTML = '';
    
    siteData.novedades.forEach(novedad => {
        const card = document.createElement('div');
        card.className = 'novedad-card';
        
        if(editModes.novedades) {
            card.innerHTML = `
                <div class="edit-form">
                    <input type="date" value="${novedad.fecha}" onchange="updateNovedad(${novedad.id}, 'fecha', this.value)">
                    <input type="text" value="${novedad.titulo}" onchange="updateNovedad(${novedad.id}, 'titulo', this.value)">
                    <textarea onchange="updateNovedad(${novedad.id}, 'descripcion', this.value)">${novedad.descripcion}</textarea>
                    <button class="delete-btn" onclick="deleteItem('novedades', ${novedad.id})">
                        <i data-lucide="trash-2" class="icon-small"></i> Eliminar
                    </button>
                </div>
            `;
        } else {
            card.innerHTML = `
                <span class="novedad-date">${novedad.fecha}</span>
                <h3>${novedad.titulo}</h3>
                <p>${novedad.descripcion}</p>
            `;
        }
        
        container.appendChild(card);
    });
    
    lucide.createIcons();
}

function renderGaleria() {
    const container = document.getElementById('galeriaContainer');
    container.innerHTML = '';
    
    siteData.galeria.forEach(foto => {
        const item = document.createElement('div');
        item.className = 'galeria-item';
        item.innerHTML = `
            <img src="${foto.url}" alt="${foto.titulo}">
            <div class="galeria-overlay">
                <p>${foto.titulo}</p>
            </div>
        `;
        container.appendChild(item);
    });
}

function renderUbicacion() {
    const contactoInfo = document.getElementById('contactoInfo');
    const mapaIframe = document.getElementById('mapaIframe');
    
    if(editModes.ubicacion) {
        contactoInfo.innerHTML = `
            <div class="edit-form">
                <label>Dirección</label>
                <input type="text" value="${siteData.ubicacion.direccion}" onchange="updateUbicacion('direccion', this.value)">
                <label>Teléfono</label>
                <input type="text" value="${siteData.ubicacion.telefono}" onchange="updateUbicacion('telefono', this.value)">
                <label>Email</label>
                <input type="email" value="${siteData.ubicacion.email}" onchange="updateUbicacion('email', this.value)">
                <label>Horario</label>
                <textarea onchange="updateUbicacion('horario', this.value)">${siteData.ubicacion.horario}</textarea>
                <label>URL del Mapa</label>
                <input type="text" value="${siteData.ubicacion.mapa}" onchange="updateUbicacion('mapa', this.value)">
            </div>
        `;
    } else {
        contactoInfo.innerHTML = `
            <div class="contacto-item">
                <i data-lucide="map-pin"></i>
                <p>${siteData.ubicacion.direccion}</p>
            </div>
            <div class="contacto-item">
                <i data-lucide="phone"></i>
                <p>${siteData.ubicacion.telefono}</p>
            </div>
            <div class="contacto-item">
                <i data-lucide="mail"></i>
                <p>${siteData.ubicacion.email}</p>
            </div>
            <div class="contacto-item">
                <i data-lucide="clock"></i>
                <p>${siteData.ubicacion.horario}</p>
            </div>
        `;
    }
    
    mapaIframe.src = siteData.ubicacion.mapa;
    lucide.createIcons();
}

function toggleEditMode(section) {
    editModes[section] = !editModes[section];
    const editText = document.getElementById(`${section}EditText`);
    editText.textContent = editModes[section] ? 'Guardar' : 'Editar';
    
    switch(section) {
        case 'servicios': renderServicios(); break;
        case 'menu': renderMenu(); break;
        case 'novedades': renderNovedades(); break;
        case 'ubicacion': renderUbicacion(); break;
    }
}

function updateServicio(id, field, value) {
    const servicio = siteData.servicios.find(s => s.id === id);
    if(servicio) servicio[field] = value;
}

function updateMenuItem(id, field, value) {
    const item = siteData.menu.find(m => m.id === id);
    if(item) item[field] = value;
}

function updateNovedad(id, field, value) {
    const novedad = siteData.novedades.find(n => n.id === id);
    if(novedad) novedad[field] = value;
}

function updateUbicacion(field, value) {
    siteData.ubicacion[field] = value;
    if(field === 'mapa') {
        document.getElementById('mapaIframe').src = value;
    }
}

function addItem(section) {
    const newItem = { id: Date.now() };
    
    switch(section) {
        case 'servicios':
            Object.assign(newItem, { titulo: 'Nuevo Servicio', descripcion: 'Descripción' });
            siteData.servicios.push(newItem);
            renderServicios();
            break;
        case 'menu':
            Object.assign(newItem, { categoria: 'Categoría', nombre: 'Nuevo Plato', precio: '0', descripcion: 'Descripción' });
            siteData.menu.push(newItem);
            renderMenu();
            break;
        case 'novedades':
            Object.assign(newItem, { titulo: 'Nueva Novedad', fecha: new Date().toISOString().split('T')[0], descripcion: 'Descripción' });
            siteData.novedades.push(newItem);
            renderNovedades();
            break;
    }
}

function deleteItem(section, id) {
    if(confirm('¿Eliminar este elemento?')) {
        siteData[section] = siteData[section].filter(item => item.id !== id);
        switch(section) {
            case 'servicios': renderServicios(); break;
            case 'menu': renderMenu(); break;
            case 'novedades': renderNovedades(); break;
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    renderServicios();
    renderMenu();
    renderNovedades();
    renderGaleria();
    renderUbicacion();
    renderCalendar();
    showSection('inicio');
});