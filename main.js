import { createClient } from '@supabase/supabase-js'

// 1. Pobieranie danych z .env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 2. Inicjalizacja klienta
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// 3. Funkcja pobierająca i wyświetlająca dane
async function fetchProdukty() {
    const statusEl = document.getElementById('status');
    const listaUI = document.getElementById('lista-produktow');

    statusEl.innerText = "Pobieranie danych z bazy...";

    const { data, error } = await supabase
        .from('produkty')
        .select('*');

    if (error) {
        console.error("Błąd:", error);
        statusEl.innerText = "❌ Błąd: " + error.message;
        return;
    }

    console.log("Pobrane rekordy:", data);

    if (data.length === 0) {
        statusEl.innerText = "✅ Połączono, ale tabela jest pusta.";
        listaUI.innerHTML = "<li>Brak produktów w bazie.</li>";
    } else {
        statusEl.innerText = `✅ Pomyślnie pobrano ${data.length} rekordów.`;
        
        // Mapowanie danych na elementy HTML
        listaUI.innerHTML = data.map(p => `
            <li class="item">
                <strong>${p.nazwa}</strong><br>
                Ilość: ${p.ilosc} | SKU: ${p.sku || 'Brak'}
            </li>
        `).join('');
    }
}

// 4. URUCHOMIENIE FUNKCJI
// Wywołujemy ją od razu po załadowaniu skryptu
fetchProdukty();
