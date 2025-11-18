document.addEventListener("DOMContentLoaded", () => {
    
    const buttons = document.querySelectorAll(".btn-models");
    const img = document.getElementById("preview-img");

    
    const tabModel = document.getElementById("tab-model");
    const tabYear = document.getElementById("tab-year");
    const tabPower = document.getElementById("tab-power");
    const tabConsumption = document.getElementById("tab-consumption");

    
    const defaultImg = "./Assets/img1.jpg";
    const defaultKey = "img1.jpg";  

    img.src = defaultImg;
    img.style.opacity = 1;

    tabModel.textContent = carData[defaultKey].model;
    tabYear.textContent = carData[defaultKey].year;
    tabPower.textContent = carData[defaultKey].power;
    tabConsumption.textContent = carData[defaultKey].consumption;


    
    buttons.forEach(button => {
        button.addEventListener("click", () => {

            
            buttons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            
            img.style.opacity = 0;

            setTimeout(() => {

                
                img.src = button.dataset.img;
                img.style.opacity = 1;

                
                const key = button.dataset.img.split("/").pop();

                
                tabModel.textContent = carData[key].model;
                tabYear.textContent = carData[key].year;
                tabPower.textContent = carData[key].power;
                tabConsumption.textContent = carData[key].consumption;

            }, 200);
        });
    });

});


const carData = {
    "img1.jpg": {
        model: "SUV - Audi Q5",
        year: "2022",
        power: "320 CV",
        consumption: "12 L/100km",
    },
    "img2.jpg": {
        model: "UV Off-road - Toyota Land Cruiser",
        year: "1998",
        power: "150 CV",
        consumption: "8 L/100km",
    },
    "img3.jpg": {
        model: "Economy - Ford Focus",
        year: "2024",
        power: "210 CV",
        consumption: "0 L/100km",
    },
    "img4.jpg": {
        model: "SUV - Ford Puma",
        year: "2020",
        power: "280 CV",
        consumption: "10 L/100km",
    }
};

$(document).on("mouseover",".card-body",function(){
    $(this).closest(".card-body").css("background-color", "rgba(219, 141, 68, 1)");
    $(this).closest(".card-header").css("background-color", "rgb(250, 126, 3)");
    $(this).closest(".card").find(".mt-3 li").css("color", "rgba(10, 62, 235, 1)");
})
$(document).on("mouseout", ".card-body", function () {
    $(this).closest(".card-body").css("background-color", "");
    $(this).closest(".py-3").css("background-color", "");
     $(this).closest(".card").find(".mt-3 li").css("color", "");
});

document.getElementById("registerBtn").addEventListener("click", function () {
    const password = document.getElementById("password").value;
    const repeat = document.getElementById("repeatPassword").value;

    if (password !== repeat) {
      alert("The passwords do not match.");
      return;
    }
    alert("Registration successful!");
  });