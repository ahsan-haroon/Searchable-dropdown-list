
const countries = [
    { name: "Afghanistan", code: "af" }, { name: "Albania", code: "al" }, { name: "Algeria", code: "dz" },
    { name: "Andorra", code: "ad" }, { name: "Angola", code: "ao" }, { name: "Argentina", code: "ar" },
    { name: "Armenia", code: "am" }, { name: "Australia", code: "au" }, { name: "Austria", code: "at" },
    { name: "Azerbaijan", code: "az" }, { name: "Bahamas", code: "bs" }, { name: "Bahrain", code: "bh" },
    { name: "Bangladesh", code: "bd" }, { name: "Barbados", code: "bb" }, { name: "Belarus", code: "by" },
    { name: "Belgium", code: "be" }, { name: "Belize", code: "bz" }, { name: "Benin", code: "bj" },
    { name: "Bhutan", code: "bt" }, { name: "Bolivia", code: "bo" }, { name: "Bosnia", code: "ba" },
    { name: "Botswana", code: "bw" }, { name: "Brazil", code: "br" }, { name: "Bulgaria", code: "bg" },
    { name: "Cambodia", code: "kh" }, { name: "Cameroon", code: "cm" }, { name: "Canada", code: "ca" },
    { name: "Chile", code: "cl" }, { name: "China", code: "cn" }, { name: "Colombia", code: "co" },
    { name: "Croatia", code: "hr" }, { name: "Cuba", code: "cu" }, { name: "Cyprus", code: "cy" },
    { name: "Czech Republic", code: "cz" }, { name: "Denmark", code: "dk" }, { name: "Djibouti", code: "dj" },
    { name: "Egypt", code: "eg" }, { name: "Estonia", code: "ee" }, { name: "Ethiopia", code: "et" },
    { name: "Fiji", code: "fj" }, { name: "Finland", code: "fi" }, { name: "France", code: "fr" },
    { name: "Georgia", code: "ge" }, { name: "Germany", code: "de" }, { name: "Ghana", code: "gh" },
    { name: "Greece", code: "gr" }, { name: "Greenland", code: "gl" }, { name: "Haiti", code: "ht" },
    { name: "Honduras", code: "hn" }, { name: "Hungary", code: "hu" }, { name: "Iceland", code: "is" },
    { name: "India", code: "in" }, { name: "Indonesia", code: "id" }, { name: "Iran", code: "ir" },
    { name: "Iraq", code: "iq" }, { name: "Ireland", code: "ie" }, { name: "Israel", code: "il" },
    { name: "Italy", code: "it" }, { name: "Jamaica", code: "jm" }, { name: "Japan", code: "jp" },
    { name: "Jordan", code: "jo" }, { name: "Kazakhstan", code: "kz" }, { name: "Kenya", code: "ke" },
    { name: "Kuwait", code: "kw" }, { name: "Kyrgyzstan", code: "kg" }, { name: "Latvia", code: "lv" },
    { name: "Lebanon", code: "lb" }, { name: "Libya", code: "ly" }, { name: "Lithuania", code: "lt" },
    { name: "Luxembourg", code: "lu" }, { name: "Malaysia", code: "my" }, { name: "Maldives", code: "mv" },
    { name: "Mexico", code: "mx" }, { name: "Monaco", code: "mc" }, { name: "Mongolia", code: "mn" },
    { name: "Morocco", code: "ma" }, { name: "Nepal", code: "np" }, { name: "Netherlands", code: "nl" },
    { name: "New Zealand", code: "nz" }, { name: "Nigeria", code: "ng" }, { name: "Norway", code: "no" },
    { name: "Oman", code: "om" }, { name: "Pakistan", code: "pk" }, { name: "Palestine", code: "ps" },
    { name: "Panama", code: "pa" }, { name: "Paraguay", code: "py" }, { name: "Peru", code: "pe" },
    { name: "Philippines", code: "ph" }, { name: "Poland", code: "pl" }, { name: "Portugal", code: "pt" },
    { name: "Qatar", code: "qa" }, { name: "Romania", code: "ro" }, { name: "Russia", code: "ru" },
    { name: "Saudi Arabia", code: "sa" }, { name: "Singapore", code: "sg" }, { name: "South Africa", code: "za" },
    { name: "South Korea", code: "kr" }, { name: "Spain", code: "es" }, { name: "Sri Lanka", code: "lk" },
    { name: "Sweden", code: "se" }, { name: "Switzerland", code: "ch" }, { name: "Syria", code: "sy" },
    { name: "Thailand", code: "th" }, { name: "Tunisia", code: "tn" }, { name: "Turkey", code: "tr" },
    { name: "Ukraine", code: "ua" }, { name: "United Arab Emirates", code: "ae" }, { name: "United Kingdom", code: "gb" },
    { name: "United States", code: "us" }, { name: "Uruguay", code: "uy" }, { name: "Uzbekistan", code: "uz" },
    { name: "Vietnam", code: "vn" }, { name: "Yemen", code: "ye" }, { name: "Zimbabwe", code: "zw" }
];



const container = document.querySelector(".container");
const selectBtn = document.querySelector(".select-option");
const searchInput = document.querySelector("#search");
const list = document.querySelector(".list");
let selectedCountry = "";

function updateList(filteredArray) {
    list.innerHTML = "";
    
    if (filteredArray.length === 0) {
        list.innerHTML = `<li class="no-result">Oops! Country not found</li>`;
        return;
    }

    filteredArray.forEach(country => {
        const isSelected = country.name === selectedCountry ? "selected" : "";
        
        const li = `
            <li onclick="selectCountry('${country.name}', '${country.code}')" class="${isSelected}">
                <img src="https://flagcdn.com/w40/${country.code.toLowerCase()}.png" alt="${country.name}">
                <span>${country.name}</span>
            </li>`;
        list.insertAdjacentHTML("beforeend", li);
    });
}

// Initial render
updateList(countries);

selectBtn.addEventListener("click", () => {
    container.classList.toggle("active");
    if(container.classList.contains("active")) searchInput.focus();
});

function selectCountry(name, code) {
    selectedCountry = name;
    // Button ke andar flag aur naam dono dikhane ke liye
    selectBtn.querySelector("span").innerHTML = `
        <img src="https://flagcdn.com/w40/${code.toLowerCase()}.png" style="width:20px; border-radius:2px;">
        ${name}`;
    
    container.classList.remove("active");
    searchInput.value = "";
    updateList(countries);
}

searchInput.addEventListener("keyup", () => {
    let searchValue = searchInput.value.toLowerCase();
    let filtered = countries.filter(data => 
        data.name.toLowerCase().includes(searchValue)
    );
    updateList(filtered);
});

// Click outside to close
document.addEventListener("click", (e) => {
    if (!container.contains(e.target)) container.classList.remove("active");
});