// 🍀 Celtic Motors - JavaScript con Programación Funcional
// Base de datos de vehículos con toque irlandés

const irishCars = [
    {
        id: 1,
        brand: "Ford",
        model: "Focus",
        year: 2023,
        price: 450000,
        mileage: 15000,
        fuel: "Híbrido",
        transmission: "Automática",
        color: "Verde Irlandés",
        description: "Un Focus con la suerte irlandesa incorporada",
        image: "🚗"
    },
    {
        id: 2,
        brand: "BMW",
        model: "X5",
        year: 2022,
        price: 810000,
        mileage: 25000,
        fuel: "Gasolina",
        transmission: "Automática",
        color: "Azul Celta",
        description: "Lujo alemán con alma irlandesa",
        image: "🚙"
    },
    {
        id: 3,
        brand: "Audi",
        model: "A4",
        year: 2023,
        price: 630000,
        mileage: 8000,
        fuel: "Diésel",
        transmission: "Manual",
        color: "Naranja Celta",
        description: "Elegancia irlandesa en cada detalle",
        image: "🚘"
    },
    {
        id: 4,
        brand: "Mercedes",
        model: "C-Class",
        year: 2021,
        price: 720000,
        mileage: 30000,
        fuel: "Híbrido",
        transmission: "Automática",
        color: "Verde Esmeralda",
        description: "Clase y tradición irlandesa",
        image: "🚗"
    },
    {
        id: 5,
        brand: "Volkswagen",
        model: "Golf",
        year: 2023,
        price: 504000,
        mileage: 12000,
        fuel: "Gasolina",
        transmission: "Manual",
        color: "Blanco Irlandés",
        description: "Confiabilidad con toque celta",
        image: "🚙"
    },
    {
        id: 6,
        brand: "Toyota",
        model: "Corolla",
        year: 2022,
        price: 396000,
        mileage: 20000,
        fuel: "Híbrido",
        transmission: "CVT",
        color: "Gris Irlandés",
        description: "Eficiencia con suerte irlandesa",
        image: "🚘"
    },
    {
        id: 7,
        brand: "Honda",
        model: "Civic",
        year: 2023,
        price: 468000,
        mileage: 5000,
        fuel: "Gasolina",
        transmission: "Manual",
        color: "Rojo Celta",
        description: "Deportividad con alma irlandesa",
        image: "🚗"
    },
    {
        id: 8,
        brand: "Nissan",
        model: "Qashqai",
        year: 2022,
        price: 540000,
        mileage: 18000,
        fuel: "Diésel",
        transmission: "Automática",
        color: "Azul Irlandés",
        description: "Aventura con espíritu celta",
        image: "🚙"
    },
    {
        id: 9,
        brand: "Hyundai",
        model: "Tucson",
        year: 2023,
        price: 576000,
        mileage: 10000,
        fuel: "Híbrido",
        transmission: "Automática",
        color: "Verde Bosque",
        description: "Tecnología con tradición irlandesa",
        image: "🚘"
    },
    {
        id: 10,
        brand: "Kia",
        model: "Sportage",
        year: 2022,
        price: 522000,
        mileage: 22000,
        fuel: "Gasolina",
        transmission: "Automática",
        color: "Naranja Irlandés",
        description: "Estilo con suerte irlandesa",
        image: "🚗"
    }
];

// 🍀 Funciones de Programación Funcional

// Función para buscar vehículos por texto (marca o modelo)
const searchCarsByText = (cars, searchText) => {
    if (!searchText || searchText.trim() === '') return cars;
    
    const normalizedSearch = searchText.toLowerCase().trim();
    
    return cars.filter(car => 
        car.brand.toLowerCase().includes(normalizedSearch) ||
        car.model.toLowerCase().includes(normalizedSearch) ||
        car.color.toLowerCase().includes(normalizedSearch) ||
        car.description.toLowerCase().includes(normalizedSearch)
    );
};

// Función para filtrar por rango de precios
const filterCarsByPriceRange = (cars, minPrice, maxPrice) => {
    return cars.filter(car => {
        const price = car.price;
        const min = minPrice ? parseInt(minPrice) : 0;
        const max = maxPrice ? parseInt(maxPrice) : Infinity;
        
        return price >= min && price <= max;
    });
};

// Función para encontrar un vehículo por ID
const findCarById = (cars, id) => {
    return cars.find(car => car.id === id);
};

// Función para mapear vehículos a elementos HTML
const mapCarsToHTML = (cars) => {
    if (cars.length === 0) {
        return `
            <div class="no-results">
                <h3>🍀 No se encontraron vehículos</h3>
                <p>Intenta ajustar tus filtros de búsqueda o explora nuestra selección completa</p>
            </div>
        `;
    }
    
    return cars.map(car => `
        <div class="car-card" data-id="${car.id}">
            <div class="car-image">
                ${car.image}
            </div>
            <div class="car-info">
                <h3 class="car-title">${car.brand} ${car.model}</h3>
                <p class="car-model">${car.year} • ${car.color}</p>
                <div class="car-details">
                    <div class="car-detail">
                        <span>⛽</span>
                        <span>${car.fuel}</span>
                    </div>
                    <div class="car-detail">
                        <span>⚙️</span>
                        <span>${car.transmission}</span>
                    </div>
                    <div class="car-detail">
                        <span>🛣️</span>
                        <span>${car.mileage.toLocaleString()} km</span>
                    </div>
                    <div class="car-detail">
                        <span>🍀</span>
                        <span>${car.description}</span>
                    </div>
                </div>
                <div class="car-price">$${car.price.toLocaleString()}</div>
            </div>
        </div>
    `).join('');
};

// Función para obtener estadísticas de los vehículos
const getCarStatistics = (cars) => {
    if (cars.length === 0) return { count: 0, avgPrice: 0, minPrice: 0, maxPrice: 0 };
    
    const prices = cars.map(car => car.price);
    const totalPrice = prices.reduce((sum, price) => sum + price, 0);
    
    return {
        count: cars.length,
        avgPrice: Math.round(totalPrice / cars.length),
        minPrice: Math.min(...prices),
        maxPrice: Math.max(...prices)
    };
};

// Función para ordenar vehículos
const sortCars = (cars, sortBy = 'price', order = 'asc') => {
    return [...cars].sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];
        
        if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }
        
        if (order === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });
};

// Función para agrupar vehículos por marca
const groupCarsByBrand = (cars) => {
    return cars.reduce((groups, car) => {
        const brand = car.brand;
        if (!groups[brand]) {
            groups[brand] = [];
        }
        groups[brand].push(car);
        return groups;
    }, {});
};

// Función principal de búsqueda que combina todos los filtros
const searchCars = (searchText, minPrice, maxPrice) => {
    let filteredCars = [...irishCars];
    
    // Aplicar filtro de texto
    filteredCars = searchCarsByText(filteredCars, searchText);
    
    // Aplicar filtro de precio
    filteredCars = filterCarsByPriceRange(filteredCars, minPrice, maxPrice);
    
    return filteredCars;
};

// Función para mostrar resultados
const displayResults = (cars) => {
    const resultsContainer = document.getElementById('results-container');
    const resultsCount = document.getElementById('results-count');
    const resultsTitle = document.getElementById('results-title');
    
    const stats = getCarStatistics(cars);
    
    // Actualizar contador de resultados
    resultsCount.textContent = `${stats.count} vehículo${stats.count !== 1 ? 's' : ''} encontrado${stats.count !== 1 ? 's' : ''}`;
    
    // Actualizar título
    if (stats.count === 0) {
        resultsTitle.textContent = "🍀 No se encontraron vehículos";
    } else if (stats.count === irishCars.length) {
        resultsTitle.textContent = "Nuestros Vehículos Disponibles";
    } else {
        resultsTitle.textContent = `Resultados de Búsqueda (${stats.count} vehículo${stats.count !== 1 ? 's' : ''})`;
    }
    
    // Mostrar vehículos
    resultsContainer.innerHTML = mapCarsToHTML(cars);
    
    // Agregar animación de entrada
    const carCards = resultsContainer.querySelectorAll('.car-card');
    carCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
};

// Función para limpiar filtros
const clearFilters = () => {
    document.getElementById('search-input').value = '';
    document.getElementById('price-min').value = '';
    document.getElementById('price-max').value = '';
    displayResults(irishCars);
};

// Función para mostrar todos los vehículos inicialmente
const showAllCars = () => {
    displayResults(irishCars);
};

// 🍀 Event Listeners y Inicialización

document.addEventListener('DOMContentLoaded', () => {
    // Mostrar todos los vehículos al cargar la página
    showAllCars();
    
    // Event listener para el botón de búsqueda
    document.getElementById('search-btn').addEventListener('click', () => {
        const searchText = document.getElementById('search-input').value;
        const minPrice = document.getElementById('price-min').value;
        const maxPrice = document.getElementById('price-max').value;
        
        const results = searchCars(searchText, minPrice, maxPrice);
        displayResults(results);
    });
    
    // Event listener para el botón de limpiar
    document.getElementById('clear-btn').addEventListener('click', clearFilters);
    
    // Event listener para búsqueda en tiempo real (opcional)
    document.getElementById('search-input').addEventListener('input', (e) => {
        const searchText = e.target.value;
        const minPrice = document.getElementById('price-min').value;
        const maxPrice = document.getElementById('price-max').value;
        
        if (searchText.length >= 2 || searchText.length === 0) {
            const results = searchCars(searchText, minPrice, maxPrice);
            displayResults(results);
        }
    });
    
    // Event listeners para filtros de precio
    document.getElementById('price-min').addEventListener('input', () => {
        const searchText = document.getElementById('search-input').value;
        const minPrice = document.getElementById('price-min').value;
        const maxPrice = document.getElementById('price-max').value;
        
        const results = searchCars(searchText, minPrice, maxPrice);
        displayResults(results);
    });
    
    document.getElementById('price-max').addEventListener('input', () => {
        const searchText = document.getElementById('search-input').value;
        const minPrice = document.getElementById('price-min').value;
        const maxPrice = document.getElementById('price-max').value;
        
        const results = searchCars(searchText, minPrice, maxPrice);
        displayResults(results);
    });
    
    // Event listener para navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// 🍀 Funciones adicionales de utilidad

// Función para obtener vehículos por marca específica
const getCarsByBrand = (brand) => {
    return irishCars.filter(car => 
        car.brand.toLowerCase() === brand.toLowerCase()
    );
};

// Función para obtener vehículos por rango de años
const getCarsByYearRange = (startYear, endYear) => {
    return irishCars.filter(car => 
        car.year >= startYear && car.year <= endYear
    );
};

// Función para obtener vehículos híbridos
const getHybridCars = () => {
    return irishCars.filter(car => 
        car.fuel.toLowerCase().includes('híbrido')
    );
};

// Función para obtener el vehículo más caro
const getMostExpensiveCar = () => {
    return irishCars.reduce((max, car) => 
        car.price > max.price ? car : max
    );
};

// Función para obtener el vehículo más barato
const getCheapestCar = () => {
    return irishCars.reduce((min, car) => 
        car.price < min.price ? car : min
    );
};

// Función para obtener estadísticas por marca
const getBrandStatistics = () => {
    const brandGroups = groupCarsByBrand(irishCars);
    return Object.keys(brandGroups).map(brand => ({
        brand,
        count: brandGroups[brand].length,
        avgPrice: Math.round(
            brandGroups[brand].reduce((sum, car) => sum + car.price, 0) / 
            brandGroups[brand].length
        )
    }));
};

// Exportar funciones para uso en consola (desarrollo)
window.CelticMotors = {
    searchCars,
    searchCarsByText,
    filterCarsByPriceRange,
    findCarById,
    getCarStatistics,
    sortCars,
    groupCarsByBrand,
    getCarsByBrand,
    getCarsByYearRange,
    getHybridCars,
    getMostExpensiveCar,
    getCheapestCar,
    getBrandStatistics,
    irishCars
};

console.log('🍀 Celtic Motors - Sistema cargado con suerte irlandesa!');
console.log('💡 Tip: Usa CelticMotors en la consola para explorar las funciones disponibles');
