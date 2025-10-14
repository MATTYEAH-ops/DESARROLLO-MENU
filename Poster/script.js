// Configuración de los copos de nieve
const snowflakesCount = 50;
const snowContainer = document.querySelector('.snow-container');

// Crear copos de nieve
for (let i = 0; i < snowflakesCount; i++) {
    createSnowflake();
}

function createSnowflake() {
    const snow = document.createElement('div');
    snow.className = 'snow';
    
    // Tamaño aleatorio entre 2px y 6px
    const size = Math.random() * 4 + 2;
    snow.style.width = `${size}px`;
    snow.style.height = `${size}px`;
    
    // Posición inicial aleatoria
    snow.style.left = `${Math.random() * 100}%`;
    snow.style.top = '-10px';
    
    // Animación
    const duration = Math.random() * 3 + 2; // Entre 2 y 5 segundos
    const delay = Math.random() * 5; // Retraso aleatorio
    
    snow.style.animation = `fall ${duration}s linear ${delay}s infinite`;
    
    snowContainer.appendChild(snow);
}

// Funciones para los botones
function jugar() {
    alert('¡Comenzando el juego!');
    // Aquí puedes agregar la lógica para iniciar el juego
}

function opciones() {
    alert('Menú de opciones');
    // Aquí puedes agregar la lógica para mostrar las opciones
}

function salir() {
    if(confirm('¿Estás seguro que deseas salir?')) {
        window.close();
    }
}

// Agregar keyframes para la animación de caída
const style = document.createElement('style');
style.textContent = `
@keyframes fall {
    0% {
        transform: translateY(0) translateX(0) rotate(0deg);
    }
    25% {
        transform: translateY(25vh) translateX(15px) rotate(45deg);
    }
    50% {
        transform: translateY(50vh) translateX(-15px) rotate(90deg);
    }
    75% {
        transform: translateY(75vh) translateX(15px) rotate(135deg);
    }
    100% {
        transform: translateY(100vh) translateX(-15px) rotate(180deg);
    }
}`;
document.head.appendChild(style);