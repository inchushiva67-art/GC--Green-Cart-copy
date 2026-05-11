alert("JS is working");
async function loadProducts() {
    const { data, error } = await window.supabaseClient
        .from('plants')   // <-- your table name
        .select('*');     // <-- get all rows

    if (error) {
        console.log(error);
        return;
    }

    const container = document.getElementById("products-container");

    data.forEach(product => {
        const div = document.createElement("div");
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <p>${product.medicinal_use}</p>
        `;
        container.appendChild(div);
    });
}

loadProducts();