document.addEventListener("DOMContentLoaded", function() {
    // Toggle مقاله‌ها
    const toggles = document.querySelectorAll("article h2");
    toggles.forEach(function(header) {
        header.style.cursor = "pointer";
        header.addEventListener("click", function() {
            const content = header.nextElementSibling;
            if(content.style.display === "none") {
                content.style.display = "block";
            } else {
                content.style.display = "none";
            }
        });
        const content = header.nextElementSibling;
        if(content) content.style.display = "block"; // "none" برای بسته بودن اولیه
    });

    // پیام خوش آمدگویی
    const welcomeDiv = document.createElement("div");
    welcomeDiv.id = "welcomeMessage";
    welcomeDiv.style.position = "fixed";
    welcomeDiv.style.bottom = "20px";
    welcomeDiv.style.right = "20px";
    welcomeDiv.style.padding = "15px 25px";
    welcomeDiv.style.backgroundColor = "#0073e6";
    welcomeDiv.style.color = "white";
    welcomeDiv.style.borderRadius = "8px";
    welcomeDiv.style.boxShadow = "0 2px 6px rgba(0,0,0,0.3)";
    welcomeDiv.style.fontSize = "16px";
    welcomeDiv.style.zIndex = "1000";
    welcomeDiv.innerHTML = 
       
    document.body.appendChild(welcomeDiv);

    document.getElementById("closeWelcome").addEventListener("click", function() {
        welcomeDiv.style.display = "none";
    });
    setTimeout(function() {
        welcomeDiv.style.display = "none";
    }, 10000);

    // دکمه Scroll به بالا
    const scrollBtn = document.createElement("button");
    scrollBtn.id = "scrollTopBtn";
    scrollBtn.textContent = "↑ بالای صفحه";
    scrollBtn.style.position = "fixed";
    scrollBtn.style.bottom = "80px";
    scrollBtn.style.right = "20px";
    scrollBtn.style.padding = "10px 15px";
    scrollBtn.style.backgroundColor = "#0073e6";
    scrollBtn.style.color = "white";
    scrollBtn.style.border = "none";
    scrollBtn.style.borderRadius = "5px";
    scrollBtn.style.cursor = "pointer";
    scrollBtn.style.display = "none";
    scrollBtn.style.zIndex = "1000";
    document.body.appendChild(scrollBtn);

    scrollBtn.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener("scroll", function() {
        if(window.scrollY > 200) {
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }
    });
});