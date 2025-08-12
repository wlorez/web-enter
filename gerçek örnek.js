function girisBtn(){
    const ad = document.getElementById("ad").value.trim()
    const password = document.getElementById("password").value.trim()

    if(ad === "" && password === ""){
        document.getElementById("metin").textContent = "Adınızı Soyadınızı Ve Şifrenizi Giriniz"

    }
    else if(ad === "özgür" && password === ""){
        document.getElementById("metin").textContent = "Lütfen Şifrenizi Giriniz"
    }
    else if (ad === "" && password === "123"){
        document.getElementById("metin").textContent = "Lütfen İsminizi Giriniz"
    }
    else if(ad === "özgür" && password === "123"){
        document.getElementById("metin").textContent = `Hoşgeldin ${ad}!`
    }
    else{
        document.getElementById("metin").textContent = "Kulancıcı Veya Şifre Hatalı"
    }
}
document.getElementById("girisBtn").addEventListener("click", girisBtn);
