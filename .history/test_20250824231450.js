// La función que queremos probar
function add(a, b) {
    return a + b;
}

// Las pruebas unitarias
function runTests() {
    const resultsDiv = document.getElementById('results');
    const statusDiv = document.getElementById('status');
    let allTestsPassed = true;

    // Test Case 1: Suma de dos números positivos
    console.log('Running Test 1: Positive numbers');
    let result1 = add(2, 3);
    if (result1 === 5) {
        resultsDiv.innerHTML += '<p class="text-green-600">&#10004; Test 1 Passed: 2 + 3 = 5</p>';
    } else {
        resultsDiv.innerHTML += `<p class="text-red-600">&#10006; Test 1 Failed: Expected 5, got ${result1}</p>`;
        allTestsPassed = false;
    }

    // Test Case 2: Suma con un número negativo
    console.log('Running Test 2: Negative number');
    let result2 = add(5, -2);
    if (result2 === 3) {
        resultsDiv.innerHTML += '<p class="text-green-600">&#10004; Test 2 Passed: 5 + (-2) = 3</p>';
    } else {
        resultsDiv.innerHTML += `<p class="text-red-600">&#10006; Test 2 Failed: Expected 3, got ${result2}</p>`;
        allTestsPassed = false;
    }

    // Mostrar el estado final
    if (allTestsPassed) {
        statusDiv.textContent = '¡Todas las pruebas pasaron!';
        statusDiv.classList.add('text-green-600');
    } else {
        statusDiv.textContent = '¡Falló al menos una prueba!';
        statusDiv.classList.add('text-red-600');
    }
}

// Ejecutar las pruebas cuando la página se cargue
window.onload = runTests;

