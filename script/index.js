const allBtnDiv = document.getElementById('all-btn');
const spinnerContainer = document.getElementById('spinner-container');
const cards = document.getElementById('cards');
const cartContainer = document.getElementById('cart-container');
const totalPrice = document.getElementById('total');


// empty array
let cart = [];

const removeCart = (id) => {
    const updatedCart = cart.filter(item => item.id != id);
    cart = updatedCart;

    updateCart();
};

// add to cart function
const addToCart = (id, name, price) => {
    const existItem = cart.find(item => item.id === id);
    if (existItem) {
        existItem.quantity += 1;
    }
    else {
        cart.push({
            id,
            price,
            name,
            quantity: 1
        });
    }

    updateCart();

};

const updateCart = () => {
    let price = 0;
    cartContainer.innerHTML = "";

    cart.forEach(item => {
        const div = document.createElement('div');
        div.classList = `flex justify-between items-center bg-[#F0FDF4] p-2 rounded-xl`;
        div.innerHTML = `
            <div>
                <h2 class="font-semibold text-[14px] leading-[20px] text-[#1F2937]">${item.name}</h2>
                <p class="text-[#1F2937]">৳${item.price} x ${item.quantity}</p>
            </div>
            <div>
                <button class="btn-ghost text-[#1F2937]" onclick="removeCart('${item.id}')">X</button>
            </div>
        `;

        cartContainer.append(div);
        price += item.price * item.quantity;
    });

    totalPrice.innerText = price;
};



// spinner function
const manageSpinner = (value) => {
    if (value === true) {
        spinnerContainer.classList.remove('hidden');
        cards.classList.add('hidden');
    }
    else {
        spinnerContainer.classList.add('hidden');
        cards.classList.remove('hidden');
    }
}

async function loadAllBtn() {
    const url = "https://openapi.programming-hero.com/api/categories";

    const res = await fetch(url);
    const data = await res.json();
    displayAllBtn(data.categories);
}

const displayAllBtn = (category => {
    category.forEach(element => {
        const Div = document.createElement('div');
        Div.innerHTML = `
            <button id="btn-${element.id}" onclick="activeBtn('${element.id}')" class="btn btn-outline btn-success w-full text-black mb-[6px]">${element.category_name}</button>
        `
        allBtnDiv.append(Div);
    });
});

const loadAllTrees = async () => {
    const url = `https://openapi.programming-hero.com/api/plants`;

    manageSpinner(true);

    const res = await fetch(url);
    const data = await res.json();
    displayAllCards(data.plants);
};

document.getElementById('btn-0').addEventListener('click', () => {
    document.getElementById('btn-0').classList.add('active');
    loadAllTrees();
});

// load category card
const loadAllCard = async (id) => {
    const url = `https://openapi.programming-hero.com/api/category/${id}`;
    manageSpinner(true);
    const res = await fetch(url);
    const data = await res.json();

    displayAllCards(data.plants);
};

// display category card
const displayAllCards = (element => {
    cards.innerHTML = '';

    element.forEach(Data => {

        const Div = document.createElement('div');

        Div.innerHTML = `
        <div id="card" class="p-3 bg-white rounded-xl">
            <div class="mb-3">
                <img class="h-40 w-full object-cover rounded-xl" src="${Data.image}" alt="">
            </div>
            <div class="">
                <h2 class="font-semibold text-[14px] leading-[20px] text-[#1F2937] mb-2">${Data.name}</h2>
                <p class="text-[12px] leading-[16px] text-[#1F2937] mb-2 line-clamp-2">${Data.description}</p>
            </div>
            <div class="flex justify-between items-center">
                <a class="text-[#15803D] bg-[#DCFCE7] px-[12px] py-[4px] rounded-full font-medium">${Data.category}</a>
                <p class="font-semibold text-[14px] leading-[20px] text-[#1F2937]">৳ ${Data.price}</p>
            </div>
            <div class="mt-3">
                <button class="text-[white] bg-[#15803D] py-[7px] rounded-full w-full font-medium" onclick="addToCart('${Data.id}' , '${Data.name}' , '${Data.price}')">Add to
                    Cart </button>
            </div>
        </div>
    `
        cards.append(Div);
    });

    manageSpinner(false);
});

// for button active functionality
const activeBtn = (id) => {
    const allBtn = document.querySelectorAll('.btn');

    for (const btn of allBtn) {
        btn.classList.remove('active');
    }

    const targetBtn = document.getElementById('btn-' + id);
    targetBtn.classList.add('active');


    // display card details
    loadAllCard(id);
};

loadAllBtn();
loadAllTrees()



{/* <div class="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div> */ }