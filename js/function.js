/* -------------------------------------------- */
/* Funzioni che si applicano a tutte le pagine */
/* -------------------------------------------- */

//Crea i link di collegamento ai file Css, ai link CDN di Google Fonts e Bootstrap Icon e il tag meta per scoraggiare i browser
function creaLink() {
    let headTag = document.querySelector("head");

    let metaTag = document.createElement("meta");
    metaTag.name = "robots";
    metaTag.setAttribute("content", "noindex,nofollow");
    headTag.append(metaTag);
    
    let favicon = {
        rel: "icon",
        type: "image/x-icon",
        href: "img/pittogramma.svg",
    }

    let link = [{
            rel: "preconnect",
            href: "https://fonts.gstatic.com",
        },
        {
            rel: "preconnect",
            href: "https://fonts.gstatic.com",
        },
        {
            rel: "stylesheet",
            href: "https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700;1,400;1,700&display=swap",
        }
    ];

    let linkTag = document.createElement("link");
    linkTag.rel = favicon.rel;
    linkTag.type = favicon.type;
    linkTag.href = favicon.href;
    headTag.append(linkTag);

    linkTag = document.createElement("link");
    linkTag.rel = link.rel;
    linkTag.href = link.href;
    headTag.append(linkTag);

    link = [{
            rel: "stylesheet",
            href: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css",
        },
        {
            rel: "stylesheet",
            href: "css/bootstrap.css",
        },
        {
            rel: "stylesheet",
            href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css",
        },
        {
            rel: "stylesheet",
            href: "css/style.css",
        }
    ]

    for(let elem of link) {
        linkTag = document.createElement("link");
        linkTag.rel = elem.rel;
        linkTag.href = elem.href;
        headTag.append(linkTag);
    }
}

//Crea il bottone per tornare in cima alla pagina
function backToTop() {
    let btnTag = document.createElement("btn");
    btnTag.id = "back-top";
    btnTag.classList = "btn btn-primary bi bi-chevron-up position-fixed z-3 bottom-0 end-0 rounded-3 m-3";
    btnTag.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    });


    //Se supero i 500px di scroll aggiungi il bottone, altrimenti mi seleziono tutti i bottoni creati e li elimino
    if(window.scrollY >= 500) {
        document.body.prepend(btnTag);
    } else if(window.scrollY < 500) {
        let btnSearch = document.querySelectorAll("#back-top");
        if(btnSearch) {
            btnSearch.forEach(elem => {
                elem.remove();
            });
        }
    }
}

//Mi creo l'header
function creaHeader() {
    let headerTag = document.createElement("header");
    headerTag.classList = "container-fluid p-0 position-sticky top-0 z-3";
    document.body.prepend(headerTag);

    let navTag = document.createElement("nav");
    navTag.classList = "navbar navbar-expand-lg bg-white py-3";
    headerTag.append(navTag);

    let divTag = document.createElement("div");
    divTag.classList = "container my-0 justify-content-lg-between px-md-0";
    navTag.append(divTag);

    //mi creo il logo
    let aTag = document.createElement("a");
    aTag.href = "index.html";
    aTag.classList = "navbar-brand me-0 logo-responsive";
    divTag.append(aTag);

    imgTag = document.createElement("img");
    imgTag.src = "img/Logo.svg";
    imgTag.classList = "w-100";
    aTag.append(imgTag);

    //mi creo l'hamburger
    let buttonTag = document.createElement("button");
    buttonTag.classList = "navbar-toggle border-0 bg-white d-lg-none";
    buttonTag.type = "button";
    buttonTag.setAttribute("data-bs-toggle","offcanvas");
    buttonTag.setAttribute("data-bs-target","#navigation");
    divTag.append(buttonTag);

    let spanTag = document.createElement("span");
    spanTag.classList = "navbar-toggler-icon";
    buttonTag.append(spanTag);

    //mi creo il menu da desktop
    let barTag = document.createElement("div");
    barTag.classList = "collapse navbar-collapse d-none d-lg-block w-100 justify-content-center";
    barTag.id = "navbarSupportedContent";
    divTag.append(barTag);

    let ulTag = document.createElement("ul");
    ulTag.classList = "navbar-nav ";
    barTag.append(ulTag);

    link = [{
            liTag: "li",
            liClass: "nav-item",
            aTag: "a",
            aClass: "nav-link text-primary border-0 p-1 m-2",
            aClassOff: "nav-link text-secondary border-0 py-3 px-4",
            aHref: "index.html",
            aText: "Home",
        },
        {
            liTag: "li",
            liClass: "nav-item",
            aTag: "a",
            aClass: "nav-link text-primary border-0 p-1 m-2",
            aClassOff: "nav-link text-secondary border-0 py-3 px-4",
            aHref: "stand.html",
            aText: "Stand",
        },
        {
            liTag: "li",
            liClass: "nav-item",
            aTag: "a",
            aClass: "nav-link text-primary border-0 p-1 m-2",
            aClassOff: "nav-link text-secondary border-0 py-3 px-4",
            aHref: "aosta.html",
            aText: "Aosta",
        },
        {
            liTag: "li",
            liClass: "nav-item",
            aTag: "a",
            aClass: "nav-link text-primary border-0 p-1 m-2",
            aClassOff: "nav-link text-secondary border-0 py-3 px-4",
            aHref: "storia.html",
            aText: "Storia",
        },
        {
            liTag: "li",
            liClass: "nav-item",
            aTag: "a",
            aClass: "nav-link text-primary border-0 p-1 m-2",
            aClassOff: "nav-link text-secondary border-0 py-3 px-4",
            aHref: "contatti.html",
            aText: "Contatti",
        },
    ];
    
    //controllo su che pagina mi trovo e assegno la classe active a link nell'header
    let paginaCorrente = document.location.pathname.split("/").pop();

    for(let elem of link) {
        let liTag = document.createElement(elem.liTag);
        liTag.classList = elem.liClass;
        ulTag.append(liTag);
        
        aTag = document.createElement(elem.aTag);
        aTag.classList = elem.aClass;
        aTag.href = elem.aHref;
        aTag.textContent = elem.aText;
        liTag.append(aTag);

        if(paginaCorrente == "index.html" && elem.aText == "Home") {
            aTag.classList += " active";
        } else if (paginaCorrente == "stand.html" && elem.aText == "Stand") {
            aTag.classList += " active";
        } else if(paginaCorrente == "aosta.html" && elem.aText == "Aosta") {
            aTag.classList += " active";
        } else if(paginaCorrente == "storia.html" && elem.aText == "Storia") {
            aTag.classList += " active";
        } else if(paginaCorrente == "contatti.html" && elem.aText == "Contatti") {
            aTag.classList += " active";
        }
    }

    //mi creo le cta
    let ctaTag = document.createElement("div");
    ctaTag.classList = "gap-3 d-none d-lg-flex";
    divTag.append(ctaTag);

    let cta = [{
            aTag: "a",
            aHref: "accedi.html",
            aClass: "btn btn-outline-primary",
            aClassOff: "btn btn-outline-secondary col-6",
            aText: "Accedi",
        }, 
        {
            aTag: "a",
            aHref: "registrati.html",
            aClass: "btn btn-primary",
            aClassOff: "btn btn-secondary col-6",
            aText: "Registrati",
        }
    ];

    for(let elem of cta) {

        //Se sono loggato vedro il pulsante del profilo, da cui posso accedere all'area riservata o posso fare il log out
        if(sessionStorage.getItem("logged") == "true") { //tutte le variabili passate al sessionStorage diventano stringhe, anche se vengono passate in formato diverso
            ctaTag.classList.remove("gap-3");
            ctaTag.classList += " dropdown align-items-center justify-content-end" ;
            let btnTag = document.createElement("button");
            btnTag.classList = "btn text-primary bi bi-person-circle p-0 dropdown-toggle";
            btnTag.setAttribute("data-bs-toggle","dropdown");
            btnTag.type = "button";
            ctaTag.append(btnTag);

            ulTag = document.createElement("ul");
            ulTag.classList = "dropdown-menu dropdown-menu-end border-0 bg-secondary";
            ctaTag.append(ulTag); 

            let liTag = document.createElement("li");
            liTag.classList = "dropdown-item d-flex gap-2 flex-row-reverse justify-content-end";
            ulTag.append(liTag);

            let aTag = document.createElement("a");
            aTag.href = "area-riservata.html";
            aTag.textContent = "Area riservata";
            aTag.classList = "text-primary";
            liTag.append(aTag);

            let iTag = document.createElement("i");
            iTag.classList = "bi bi-lock text-primary";
            liTag.append(iTag);

            liTag = document.createElement("li");
            liTag.classList = "dropdown-item d-flex gap-2 flex-row-reverse justify-content-end";
            ulTag.append(liTag);

            aTag = document.createElement("a");
            aTag.href = "#";
            aTag.textContent = "Log out";
            aTag.classList = "text-primary";
            aTag.addEventListener("click", () => { 
                sessionStorage.setItem("logged",false);
                document.location.reload()
            } );
            liTag.append(aTag);

            iTag = document.createElement("i");
            iTag.classList = "bi bi-box-arrow-left text-primary";
            liTag.append(iTag);

            break;
        } else if(sessionStorage.getItem("logged") != "true"){ // Se non sono loggato vedrò le due cta
            ctaTag.classList.remove("dropdown");
            aTag = document.createElement(elem.aTag);
            aTag.href = elem.aHref;
            aTag.classList = elem.aClass;
            aTag.textContent = elem.aText;
            ctaTag.append(aTag);
        }
    }

    //mi creo il menu da mobile
    let offcanvasTag = document.createElement("div");
    offcanvasTag.classList = "offcanvas offcanvas-start d-lg-none w-100";
    offcanvasTag.tabIndex = -1;
    offcanvasTag.id = "navigation";
    divTag.append(offcanvasTag);

    let offcanvasHeader = document.createElement("div");
    offcanvasHeader.classList = "offcanvas-header px-4 align-items-center";
    offcanvasTag.append(offcanvasHeader);

    aTag = document.createElement("a");
    aTag.href = "index.html";
    aTag.classList = "logo-responsive navbar-brand";
    offcanvasHeader.append(aTag);

    //mi creo il logo
    imgTag = document.createElement("img");
    imgTag.classList = "w-100";
    imgTag.src = "img/Logo-negativo.svg";
    aTag.append(imgTag);

    buttonTag = document.createElement("button");
    buttonTag.classList = "btn-close";
    buttonTag.type = "button";
    buttonTag.setAttribute("data-bs-dismiss","offcanvas");
    offcanvasHeader.append(buttonTag);

    let offcanvasFooter = document.createElement("div");
    offcanvasFooter.classList = "offcanvas-body px-0";
    offcanvasTag.append(offcanvasFooter);

    ulTag = document.createElement("ul");
    ulTag.classList = "ps-0";
    ulTag.id = "offcanvas-menu";
    offcanvasFooter.append(ulTag);

    for(let elem of link) {
        let liTag = document.createElement(elem.liTag);
        liTag.classList = elem.liClass;
        ulTag.append(liTag);
        
        aTag = document.createElement(elem.aTag);
        aTag.classList = elem.aClassOff;
        aTag.href = elem.aHref;
        aTag.textContent = elem.aText;
        liTag.append(aTag);

        if(paginaCorrente == "index.html" && elem.aText == "Home") {
            aTag.classList += " active";
        } else if (paginaCorrente == "stand.html" && elem.aText == "Stand") {
            aTag.classList += " active";
        } else if(paginaCorrente == "aosta.html" && elem.aText == "Aosta") {
            aTag.classList += " active";
        } else if(paginaCorrente == "storia.html" && elem.aText == "Storia") {
            aTag.classList += " active";
        } else if(paginaCorrente == "contatti.html" && elem.aText == "Contatti") {
            aTag.classList += " active";
        }
    }

    //mi creo le cta
    ctaTag = document.createElement("div");
    ctaTag.classList = "row mx-0 py-3 px-4 justify-content-between";
    ulTag.append(ctaTag);

    for(let elem of cta) {
        if(sessionStorage.getItem("logged") == "true") {
            ctaTag.classList += " dropdown" ;
            let btnTag = document.createElement("button");
            btnTag.classList = "btn text-secondary text-start bi bi-person-circle p-0 dropdown-toggle";
            btnTag.setAttribute("data-bs-toggle","dropdown");
            btnTag.textContent = "Profilo";
            btnTag.addEventListener("click", (btnTag) => {
                btnTag.classList.toggle("rotate-180");
            });
            btnTag.type = "button";
            ctaTag.append(btnTag);

            ulTag = document.createElement("ul");
            ulTag.classList = "dropdown-menu rounded-0 m-0 p-0 dropdown-menu-end border-0";
            ctaTag.append(ulTag); 

            let liTag = document.createElement("li");
            liTag.classList = "dropdown-item d-flex gap-2 py-3 px-4 flex-row-reverse justify-content-end";
            ulTag.append(liTag);

            let aTag = document.createElement("a");
            aTag.href = "area-riservata.html";
            aTag.textContent = "Area riservata";
            aTag.classList = "text-secondary";
            liTag.append(aTag);

            let iTag = document.createElement("i");
            iTag.classList = "bi bi-lock text-secondary";
            liTag.append(iTag);

            liTag = document.createElement("li");
            liTag.classList = "dropdown-item d-flex py-3 px-4 gap-2 flex-row-reverse justify-content-end";
            ulTag.append(liTag);

            aTag = document.createElement("a");
            aTag.href = "#";
            aTag.textContent = "Log out";
            aTag.classList = "text-secondary";
            aTag.addEventListener("click", () => { 
                sessionStorage.setItem("logged",false);
                document.location.reload()
            } );
            liTag.append(aTag);

            iTag = document.createElement("i");
            iTag.classList = "bi bi-box-arrow-left text-secondary";
            liTag.append(iTag);

            break;

        } else if(sessionStorage.getItem("logged") != "true") {

            aTag = document.createElement(elem.aTag);
            aTag.href = elem.aHref;
            aTag.classList = elem.aClassOff;
            aTag.textContent = elem.aText;
            ctaTag.append(aTag);
        }
    }
}

//Controllo se l'utente ha inserito correttamente l'email nella newsletter
function controlloEmailNewsletter() {
    let inputTag = document.querySelector("#newsletter-input");
    let emailRegex = /^[a-zA-z][a-zA-z0-9]+[@]{1}[a-zA-Z]{2,}[.]{1}[a-zA-Z]+[a-zA-Z]$/;
    let emailFlag = false;

    if(inputTag.value.trim() != "") {
        if(emailRegex.test(inputTag.value.trim())) {
            emailFlag = true;
        }
    }

    return emailFlag;
}

//Controllo se l'utente ha accetatto la checkbox sulla privacy
function controlloCheckNewsletter() {
    let divCheckTag = document.querySelector("#newsletter-check");
    let checkedTag = document.querySelectorAll("#newsletter-check input:checked");
    let checkFlag = false;
    
    if(checkedTag.length > 0) {
        checkFlag = true;
    }

    return checkFlag;
}

//Controllo se l'utente ha sia inserito correttamente l'email e sia se ha accettato la privacy
function controlloNewsletter() {
    let inputTag = document.querySelector("#newsletter-input");
    let checkedTag = document.querySelector("#newsletter-check span");
    let formTag = document.querySelector("#newsletter-div");

    let pTag = document.createElement("p");
    pTag.classList = "text-success position-absolute bottom-0 mb-0";
    pTag.textContent = "";
    formTag.append(pTag);

    //Se l'utente ha sia inserito correttamente l'email e sia se ha accettato la privacy
    if(controlloEmailNewsletter() && controlloCheckNewsletter()) {
       pTag.textContent = "Ti sei iscritto alla newsletter";
    //    pTag.classList += " bi bi-check";

       window.setTimeout( () => { pTag.textContent = ""; pTag.classList.remove("bi"); pTag.classList.remove("bi-check");}, 2000);
    } else if(controlloCheckNewsletter() == false && controlloEmailNewsletter()) { //se l'utente ha inserito correttamente l'email ma non ha accettato la privacy
        let popover = new bootstrap.Popover(checkedTag, {
            title: "",
            content: "Devi accettare la privacy policy",
            trigger: "manual",
            placement: "right",
            customClass: "popover-error",
        });
        popover.show();

        window.setTimeout( () => { popover.hide(); }, 1000);
        pTag.textContent = "";

    } else if(controlloCheckNewsletter() && controlloEmailNewsletter() == false) { //se l'utente non ha inserito correttamente l'email ma ha accettato la privacy
        let popover = new bootstrap.Popover(inputTag, {
            title: "",
            content: "Inserisci correttamente la tua email",
            trigger: "manual",
            placement: "bottom",
            customClass: "popover-error",
        });
        popover.show();

        window.setTimeout( () => { popover.hide(); }, 1000);
        pTag.textContent = "";

    } else if(controlloCheckNewsletter() == false && controlloEmailNewsletter() == false) { //se l'utente non ha ne inserito correttamente l'email ne ha accettato la privacy
        let popover = new bootstrap.Popover(inputTag, {
            title: "",
            content: "Inserisci correttamente la tua email",
            trigger: "manual",
            placement: "bottom",
            customClass: "popover-error",
        });
        popover.show();
        window.setTimeout( () => { popover.hide(); }, 1000);
        pTag.textContent = "";
    }
}

//mi creo il footer
function creaFooter() {
    let scriptTag = document.querySelector("script");

    let footerTag = document.createElement("footer");
    footerTag.classList = "container-fluid px-0 pt-7 pb-4";
    scriptTag.before(footerTag);

    let containerTag = document.createElement("div");
    containerTag.classList = "container px-md-0";
    footerTag.append(containerTag);

    let footerTop = document.createElement("div");
    footerTop.classList = "row mx-0 justify-content-between";
    containerTag.append(footerTop);

    //mi creo il lato sinistro del footer
    let footerLeft = document.createElement("div");
    footerLeft.classList = "col-6 col-md-4 col-lg-3 order-1 order-md-0 px-0";
    footerLeft.id = "contacts";
    footerTop.append(footerLeft);

    aTag = document.createElement("a");
    aTag.href = "index.html";
    aTag.classList = "logo-responsive navbar-brand";
    footerLeft.append(aTag);

    imgTag = document.createElement("img");
    imgTag.classList = "w-100";
    imgTag.src = "img/Logo-negativo.svg";
    aTag.append(imgTag);

    let footerLink = [{
            aTag: "a",
            aHref: "#",
            aClass: "btn-link text-secondary",
            iText: "+39 339 674 4316",
            iTag: "i",
            iClass: "bi bi-telephone d-block pt-3 pb-2",
        },
        {
            aTag: "a",
            aHref: "#",
            aClass: "btn-link text-secondary",
            iText: "Via Tirino 99, Aosta",
            iTag: "i",
            iClass: "bi bi-geo-alt d-block py-2",
        },
        {
            aTag: "a",
            aHref: "#",
            aClass: "btn-link text-secondary",
            iText: "info@nataleadaosta.it",
            iTag: "i",
            iClass: "bi bi-envelope d-block py-2",
        }
    ];

    for(let elem of footerLink) {
        aTag = document.createElement(elem.aTag)
        aTag.href = elem.aHref;
        aTag.classList = elem.aClass;
        footerLeft.append(aTag);

        let iTag = document.createElement(elem.iTag);
        iTag.classList = elem.iClass;
        iTag.textContent = elem.iText;
        aTag.append(iTag);
    }

    let socialLink = [{
            aTag: "a",
            aHref: "#",
            aClass: "btn-link text-secondary ",
            iTag: "i",
            iClass: "bi bi-instagram text-secondary d-block py-2 py-lg-0",
            iText: "@nataleadaosta",
        },
        {
            aTag: "a",
            aHref: "#",
            aClass: "btn-link text-secondary",
            iTag: "i",
            iClass: "bi bi-facebook text-secondary d-block py-2 py-lg-0",
            iText: "Natale ad Aosta",
        },
        {
            aTag: "a",
            aHref: "#",
            aClass: "btn-link text-secondary",
            iTag: "i",
            iClass: "bi bi-tiktok text-secondary d-block py-2 py-lg-0",
            iText: "@nataleadaosta",
        }
    ];

    let divTag = document.createElement("div");
    divTag.id = "social";
    divTag.classList = "d-flex flex-column d-lg-none";
    footerLeft.append(divTag);

    for(let elem of socialLink) {
        aTag = document.createElement(elem.aTag)
        aTag.href = elem.aHref;
        aTag.classList = elem.aClass;
        divTag.append(aTag);

        let iTag = document.createElement(elem.iTag);
        iTag.classList = elem.iClass;
        iTag.textContent = elem.iText;
        aTag.append(iTag);
    }

    //mi creo il lato destro del footer
    let footerRight = document.createElement("div");
    footerRight.classList = "col-12 col-md-6 order-0 order-md-1 px-0 pb-5 pb-lg-0";
    footerRight.id = "newsletter";
    footerTop.append(footerRight);

    let pTag = document.createElement("p");
    pTag.classList = "fs-4 text-secondary text-uppercase fw-semibold";
    pTag.textContent = "Iscriviti alla newsletter"
    footerRight.append(pTag);

    let formTag = document.createElement("form");
    formTag.classList = "row mx-0";
    formTag.action = "#";
    formTag.method = "#";
    formTag.classList = "position-relative pb-4";
    formTag.id = "newsletter-div";
    footerRight.append(formTag);

    divTag = document.createElement("div");
    divTag.classList = "col-12 px-0";
    formTag.append(divTag);

    let labelTag = document.createElement("label");
    labelTag.textContent = "Email";
    labelTag.classList = "text-secondary pb-2";
    divTag.append(labelTag);

    let inputTag = document.createElement("input");
    inputTag.id = "newsletter-input";
    inputTag.type = "text";
    inputTag.classList = "form-control";
    inputTag.placeholder = "name@example.com";
    inputTag.addEventListener("input",controlloEmailNewsletter);
    divTag.append(inputTag);

    divTag = document.createElement("div");
    divTag.classList = "col-12 px-0";
    formTag.append(divTag);

    divCheck = document.createElement("div");
    divCheck.id = "newsletter-check";
    divCheck.classList = "form-check ";
    divTag.append(divCheck);

    inputTag = document.createElement("input");
    inputTag.type = "checkbox";
    inputTag.classList = "form-check-input";
    inputTag.id = "checkbox";
    inputTag.addEventListener("change",controlloCheckNewsletter);
    divCheck.append(inputTag);

    labelTag = document.createElement("label");
    labelTag.textContent = "Accetto la ";
    labelTag.htmlFor = "checkbox";
    labelTag.classList = "text-secondary form-check-label pt-2";
    divCheck.append(labelTag);

    aTag = document.createElement("a");
    aTag.textContent = "privacy policy";
    aTag.classList = "btn-link text-secondary ms-1";
    aTag.href = "#";
    labelTag.after(aTag);

    let spanTag = document.createElement("span");
    spanTag.textContent = "*";
    spanTag.classList = "text-secondary ms-1";
    aTag.after(spanTag);
    
    let btnTag = document.createElement("button");
    btnTag.type = "button";
    btnTag.classList = "btn btn-secondary mt-3 w-max-content";
    btnTag.textContent = "Iscriviti";
    btnTag.id = "btn-newsletter";
    btnTag.addEventListener("click",controlloNewsletter);
    formTag.append(btnTag);

    //mi creo il bottom footer
    let footerBottom = document.createElement("div");
    footerBottom.classList = "container text-secondary px-0 row mx-0 justify-content-between align-items-end";
    containerTag.append(footerBottom);

    let link = [
        {
            pTag: "p",
            pText: "Copyright © 2024 Natale ad Aosta",
            pClass: "mb-0",
        },
        {
            pTag: "p",
            pText: "CF. 00120680079",
            pClass: "mb-0",
        },
        {
            pTag: "p",
            pText: "P.Iva 00368440079",
            pClass: "mb-0",
        },
        {
            pTag: "a",
            pHref: "#",
            pClass: "btn-link text-secondary d-block",
            pText: "Privacy policy",
        },
        {
            pTag: "a",
            pHref: "#",
            pClass: "btn-link text-secondary d-block",
            pText: "Cookie",
        },
    ];

    divTag = document.createElement("div");
    divTag.id = "footer-testo";
    divTag.classList = "col-12 px-0 col-lg-9 pt-2 pt-6 d-flex justify-content-center justify-content-lg-start flex-wrap";
    footerBottom.append(divTag);

    for(let elem of link){
        pTag = document.createElement(elem.pTag);
        pTag.classList = elem.pClass;
        pTag.href = elem.pHref;
        pTag.textContent = elem.pText;
        divTag.append(pTag);
    }

    divTag = document.createElement("div");
    divTag.classList = "d-none d-lg-flex col-1 px-0 justify-content-between";
    divTag.id = "social-lg";
    footerBottom.append(divTag);

    for(let elem of socialLink) {
        aTag = document.createElement(elem.aTag)
        aTag.href = elem.aHref;
        aTag.classList = elem.aClass;
        divTag.append(aTag);

        let iTag = document.createElement(elem.iTag);
        iTag.classList = elem.iClass;
        iTag.textContent = "";
        iTag.title = elem.iText;
        aTag.append(iTag);
    }
}

/* -------------------------------------------- */
/* Funzioni della Home Page */
/* -------------------------------------------- */

//mi creo la hero section
function creaHero() {
    let headerTag = document.querySelector("header");
    
    let divTag = document.createElement("div");
    divTag.classList = "hero-section container-fluid px-0 position-relative";
    headerTag.after(divTag);

    let videoTag = document.createElement("video");
    videoTag.classList = "w-100";
    videoTag.setAttribute("loop","");
    videoTag.muted = "true"; //essenziale per permettere l'autoplay del video
    videoTag.playsInline = "true";
    videoTag.autoplay = "true";
    divTag.append(videoTag);
    videoTag.play().catch(err => console.error("Video non disponibile:", err)); //Errore visibile nel caso il video non dovesse venir riprodotto
    
    let srcTag = document.createElement("source");
    srcTag.src = "img/hero-video.mp4";
    srcTag.type = "video/mp4";
    videoTag.append(srcTag);

    //mi creo il claim
    let claimTag = document.createElement("div");
    claimTag.classList = "claim position-absolute top-50 start-50 ";
    divTag.append(claimTag);

    let hTag = document.createElement("p");
    hTag.classList = "claim-head text-primary text-uppercase";
    hTag.textContent = "Vivi la Magia del Natale ad Aosta";
    claimTag.append(hTag);

    let pTag = document.createElement("p");
    pTag.classList = "claim-text text-dark mb-lg-0";
    pTag.textContent = "Scopri l' incanto dei Mercatini di Natale nel cuore delle Alpi.";
    claimTag.append(pTag);

    pTag = document.createElement("p");
    pTag.classList = "claim-text text-dark d-none d-md-block";
    pTag.textContent = "Passeggia tra luci scintillanti, assapora delizie locali e ritrova la gioia di condividere momenti speciali con chi ami.";
    claimTag.append(pTag);

    let ctaTag = document.createElement("div");
    ctaTag.classList = "d-flex claim-cta";
    claimTag.append(ctaTag);

    let link = [{
            aTag: "a",
            aHref: "#come-raggiungerci", //anchor link
            aClass: "btn btn-outline-primary",
            aText: "Come raggiungerci",
        },
        {
            aTag: "a",
            aHref: "stand.html",
            aClass: "btn btn-primary",
            aText: "Scopri gli stand",
        },
    ];

    for(let elem of link) {
        let aTag = document.createElement(elem.aTag);
        aTag.href = elem.aHref;
        aTag.classList = elem.aClass;
        aTag.textContent = elem.aText;
        ctaTag.append(aTag);
    }
}

//mi creo la barra sotto l'header
function creaBar() {
    let heroTag = document.querySelector(".hero-section");

    let sectionTag = document.createElement("section");
    sectionTag.classList = "container-fluid px-md-0 text-center bg-primary text-secondary";
    heroTag.before(sectionTag);

    let pTag = document.createElement("p");
    pTag.textContent = "Dal 23 novembre 2024 al 6 gennaio 2025";
    pTag.classList = "mb-0 py-1";
    sectionTag.append(pTag);

}

//mi creo le card della home page
function creaCardHome() {
    let hero = document.querySelector(".hero-section");
    
    let divTag = document.createElement("section");
    divTag.classList = "container px-md-0 my-9";
    hero.after(divTag);

    let pTag = document.createElement("p");
    pTag.classList = "fw-semibold text-primary fs-3 text-uppercase mb-6 mx-auto mx-md-0 w-max-content"; 
    pTag.textContent = "I settori presenti";
    divTag.append(pTag);

    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 justify-content-center justify-content-md-between"; 
    divTag.append(rowTag);

    let cards = [{
            aTag: "a",
            aHref: "stand.html?category=enogastronomia",
            aClass: "col-10 col-md-6 col-lg-3 card-home px-0",
            imgTag: "img",
            imgAlt: "Immagine enogastronomia",
            imgSrc: "img/enogastronomia.webp",
            divTag: "div",
            divText: "Enogastronomia",
        },
        {
            aTag: "a",
            aHref: "stand.html?category=addobbi",
            aClass: "col-10 col-md-6 col-lg-3 card-home px-0 mt-6 mt-md-0",
            imgTag: "img",
            imgAlt: "Immagine addobbi",
            imgSrc: "img/addobbi.jpg",
            divTag: "div",
            divText: "Addobbi",
        },
        {
            aTag: "a",
            aHref: "stand.html?category=artigianato",
            aClass: "col-10 col-md-6 col-lg-3 card-home px-0 mt-6 mt-lg-0",
            aText: "Artigianato",
            imgTag: "img",
            imgAlt: "Immagine artigianato",
            imgSrc: "img/artigianato.jpg",
            divTag: "div",
            divText: "Artigianato",
        },
        {
            aTag: "a",
            aHref: "stand.html?category=accessori",
            aClass: "col-10 col-md-6 col-lg-3 card-home px-0 mt-6 mt-lg-0",
            imgTag: "img",
            imgAlt: "Immagine accessori",
            imgSrc: "img/accessori.jpg",
            divTag: "div",
            divText: "Accessori",
        },
    ];

    for(let elem of cards) {
        let aTag = document.createElement(elem.aTag);
        aTag.href = elem.aHref;
        aTag.classList = elem.aClass;
        rowTag.append(aTag);

        let imgTag = document.createElement(elem.imgTag);
        imgTag.alt = elem.imgAlt;
        imgTag.src = elem.imgSrc;
        aTag.append(imgTag);

        let divTag = document.createElement(elem.divTag);
        divTag.textContent = elem.divText;
        imgTag.after(divTag);
    }
}

//mi creo la sezione delle info
function creaInfo() {
    let cards = document.querySelector("section:last-of-type");

    let containerTag = document.createElement("div");
    containerTag.classList = "container px-md-0";
    containerTag.id = "info-square";
    cards.after(containerTag);

    let pTag = document.createElement("p");
    pTag.classList = "fw-semibold text-primary fs-3 text-uppercase mb-6"; 
    pTag.textContent = "Informazioni sui mercatini";
    containerTag.append(pTag);

    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 justify-content-center justify-content-md-between";
    containerTag.append(rowTag);

    let info = [{
            divTag: "div",
            divClass: "col-11 col-md-4 bg-primary text-secondary d-flex flex-column rounded-3 py-5 px-4 text-center",
            iTag: "i",
            iClass: "bi bi-geo fs-5 text-uppercase fw-semibold",
            iText: "Dove",
            pText: "Piazza Chanoux, Aosta",
            pClass: " mb-0",
            pText2: "(nel centro della città)",
            pClass2: "mb-0",
        },
        {
            divTag: "div",
            divClass: "col-11 col-md-4 bg-primary text-secondary d-flex flex-column rounded-3 py-5 px-4 text-center mt-6 mt-md-0",
            iTag: "i",
            iClass: "bi bi-calendar-week fs-5 text-uppercase fw-semibold",
            iText: "Quando",
            pText: "Dal 23 novembre 2024",
            pClass: "mb-0",
            pText2: "al 6 gennaio 2025",
            pClass2: "mb-0",
        },
        {
            divTag: "div",
            divClass: "col-11 col-md-4 bg-primary text-secondary d-flex flex-column rounded-3 py-5 px-4 text-center mt-6 mt-md-0",
            iTag: "i",
            iClass: "bi bi-clock fs-5 text-uppercase fw-semibold",
            iText: "Orari",
            pText: "Da lunedì al venerdi: 9:00 - 20:00",
            pClass: "mb-0",
            pText2: "Sabato, domenica e festivi: 10:00 - 20:00",
            pClass2: "mb-0",
        },
    ];

    for(let elem of info) 
    {
        let divTag = document.createElement(elem.divTag);
        divTag.classList = elem.divClass;
        rowTag.append(divTag);

        let iTag = document.createElement(elem.iTag);
        iTag.classList = elem.iClass;
        iTag.textContent = elem.iText;
        divTag.append(iTag);

        let pTag = document.createElement("p");
        pTag.textContent = elem.pText;
        pTag.classList = elem.pClass;
        iTag.after(pTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.pText2;
        pTag.classList = elem.pClass2;
        divTag.append(pTag);
    }
}

//mi creo la sezione come raggiungere
function creaComeRaggiungere() {
    let footer = document.querySelector("footer");

    let sectionTag = document.createElement("section");
    sectionTag.classList = "container-fluid bg-primary px-0 my-9 p-6";
    sectionTag.id = "come-raggiungerci";
    footer.before(sectionTag);

    let containerTag = document.createElement("div");
    containerTag.classList = "container px-md-0";
    sectionTag.append(containerTag);

    let pTag = document.createElement("p");
    pTag.classList = "fw-semibold text-secondary fs-3 text-uppercase mb-6"; 
    pTag.textContent = "come raggiungerci";
    containerTag.append(pTag);

    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 justify-content-lg-between";
    containerTag.append(rowTag);

    let leftTag = document.createElement("div");
    leftTag.classList = "col-12 col-lg-6 px-0 pe-lg-3";
    rowTag.append(leftTag);

    let p = [
        {
            pTag: "p",
            pText: "Torino è collegata direttamente con l' autostrada A5 e dista solo 55 km da Pont-Saint-Martin - porta “Est” della Valle d'Aosta e primo comune che si incontra entrando in Valle d' Aosta - 98 km dal capoluogo regionale Aosta (uscita Aosta Est) e 136 da Courmayeur.",
            pClass: "text-secondary",
        },
        {
            pTag: "p",
            pText: "Provenendo da Milano (164 Km), lungo l'autostrada A4 occorre imboccare il raccordo a Santhià, in direzione Aosta. Limitato anche il tempo di percorrenza per chi proviene da Genova (226 km).",
            pClass: "text-secondary",
        },
        {
            pTag: "p",
            pText: "Si può giungere in Valle d'Aosta anche dal versante francese o svizzero attraverso i due trafori del Monte Bianco e del Gran San Bernardo, percorrendo rispettivamente le statali n°26 e n°27.",
            pClass: "text-secondary mb-0 mb-lg-3",
        }
    ]; 

    for(let elem of p) {
        pTag = document.createElement(elem.pTag);
        pTag.textContent = elem.pText;
        pTag.classList = elem.pClass;
        leftTag.append(pTag);
    }

    let rightTag = document.createElement("div");
    rightTag.classList = "col-12 col-lg-6 px-0 mt-6 mt-lg-0 ps-lg-3";
    rowTag.append(rightTag);

    creaAccordion(rightTag);

}

//mi creo l'accordion
//rightTag rappresenta la sezione a destra dove verrà inserito l'accordion e alla sua sinistra sta il paragrafo su come raggiungere Aosta  
function creaAccordion(rightTag) {
    let accordionTag = document.createElement("div");
    accordionTag.id = "accordionPanelsStayOpenExample"; 
    accordionTag.classList = "accordion";
    rightTag.append(accordionTag); // Aggiunge l'accordion al body o a un container specifico

    let accordionData = [
        {
            itemTag: "div",
            itemClass: "accordion-item",
            headTag: "p",
            headClass: "accordion-header",
            buttonTag: "button",
            buttonClass: "accordion-button",
            buttonType: "button",
            headText: "In auto",
            buttonToggleAttribute: "data-bs-toggle",
            buttonToggle: "collapse",
            buttonTargetAttribute: "data-bs-target",
            buttonTarget: "#panelsStayOpen-collapseOne",
            buttonExpandedAttribute: "aria-expanded",
            buttonExpanded: true,
            buttonControlsAttribute: "aria-controls",
            buttonControls: "panelsStayOpen-collapseOne",
            collapseTag: "div",
            collapseClass: "accordion-collapse collapse show",
            collapseId: "panelsStayOpen-collapseOne",
            bodyTag: "div",
            bodyClass: "accordion-body",
            bodyText: "L' area dei mercatini si trova all' interno di una Zona a Traffico Limitato. Oltre alla sosta su strada a pagamento negli stalli blu nelle vie e piazze del centro, non lontano sono presenti i parcheggi gratuiti di via Mazzini e di piazza Ducler.",
        },
        {
            itemTag: "div",
            itemClass: "accordion-item",
            headTag: "p",
            headClass: "accordion-header",
            buttonTag: "button",
            buttonClass: "accordion-button collapsed",
            buttonType: "button",
            headText: "A piedi",
            buttonToggleAttribute: "data-bs-toggle",
            buttonToggle: "collapse",
            buttonTargetAttribute: "data-bs-target",
            buttonTarget: "#panelsStayOpen-collapseTwo",
            buttonExpandedAttribute: "aria-expanded",
            buttonExpanded: false,
            buttonControlsAttribute: "aria-controls",
            buttonControls: "panelsStayOpen-collapseTwo",
            collapseTag: "div",
            collapseClass: "accordion-collapse collapse",
            collapseId: "panelsStayOpen-collapseTwo",
            bodyTag: "div",
            bodyClass: "accordion-body",
            bodyText: "L' area dei mercatini è facilmente raggiungibile a piedi dai limiti del centro cittadino (piazza della Repubblica a Ovest e piazza Arco d' \ a Est) con una passeggiata di 7-9 minuti.",
        },
        {
            itemTag: "div",
            itemClass: "accordion-item",
            headTag: "p",
            headClass: "accordion-header",
            buttonTag: "button",
            buttonClass: "accordion-button collapsed",
            buttonType: "button",
            headText: "In autobus",
            buttonToggleAttribute: "data-bs-toggle",
            buttonToggle: "collapse",
            buttonTargetAttribute: "data-bs-target",
            buttonTarget: "#panelsStayOpen-collapseThree",
            buttonExpandedAttribute: "aria-expanded",
            buttonExpanded: false,
            buttonControlsAttribute: "aria-controls",
            buttonControls: "panelsStayOpen-collapseThree",
            collapseTag: "div",
            collapseClass: "accordion-collapse collapse",
            collapseId: "panelsStayOpen-collapseThree",
            bodyTag: "div",
            bodyClass: "accordion-body",
            bodyText: "L' autostazione di via Carrel, a 200 metri dalla stazione FS, è meta e punto di partenza di numerose autolinee da e per le principali località valdostane, per Milano, Torino, e alcuni centri delle vicine Francia e Svizzera.",
        },
        {
            itemTag: "div",
            itemClass: "accordion-item",
            headTag: "p",
            headClass: "accordion-header",
            buttonTag: "button",
            buttonClass: "accordion-button collapsed",
            buttonType: "button",
            headText: "Parcheggi",
            buttonToggleAttribute: "data-bs-toggle",
            buttonToggle: "collapse",
            buttonTargetAttribute: "data-bs-target",
            buttonTarget: "#panelsStayOpen-collapseFour",
            buttonExpandedAttribute: "aria-expanded",
            buttonExpanded: false,
            buttonControlsAttribute: "aria-controls",
            buttonControls: "panelsStayOpen-collapseFour",
            collapseTag: "div",
            collapseClass: "accordion-collapse collapse",
            collapseId: "panelsStayOpen-collapseFour",
            bodyTag: "div",
            bodyClass: "accordion-body",
            bodyText: "I parcheggi a pagamento in struttura di riferimento sono il parking della Consolata, quello di via Carrel adiacente all' autostazione, il parcheggio dell' ospedale “Parini” e il parking de la Ville che garantisce le tariffe più convenienti.",
        },
    ];

    for (let elem of accordionData) {
        let divTag = document.createElement(elem.itemTag);
        divTag.classList = elem.itemClass;
        accordionTag.append(divTag);

        let pTag = document.createElement(elem.headTag);
        pTag.classList = elem.headClass;
        divTag.append(pTag);

        let btnTag = document.createElement(elem.buttonTag);
        btnTag.classList = elem.buttonClass;
        btnTag.type = elem.buttonType;
        btnTag.textContent = elem.headText;
        btnTag.setAttribute(elem.buttonToggleAttribute, elem.buttonToggle);
        btnTag.setAttribute(elem.buttonTargetAttribute, elem.buttonTarget);
        btnTag.setAttribute(elem.buttonExpandedAttribute, elem.buttonExpanded.toString());
        btnTag.setAttribute(elem.buttonControlsAttribute, elem.buttonControls);
        pTag.append(btnTag);

        let collapseTag = document.createElement(elem.collapseTag);
        collapseTag.classList = elem.collapseClass;
        collapseTag.id = elem.collapseId;
        divTag.append(collapseTag);

        let bodyTag = document.createElement(elem.bodyTag);
        bodyTag.classList = elem.bodyClass;
        bodyTag.textContent = elem.bodyText;
        collapseTag.append(bodyTag);
    }
}

//mi creo l'accordion con le immagini
function creaImgeAccordion() {
    let footer = document.querySelector("footer");

    let containerTag = document.createElement("div");
    containerTag.classList = "container px-md-0 mb-9";
    containerTag.id = "accordion-image";
    footer.before(containerTag);

    let pTag = document.createElement("p");
    pTag.classList = "fw-semibold text-primary fs-3 mx-lg-0 text-uppercase mb-6"; 
    pTag.textContent = "Alla scoperta di Aosta";
    containerTag.append(pTag);

    let accordionImg = document.createElement("div");
    accordionImg.classList = "d-flex flex-wrap mx-0";
    accordionImg.id = "accordion-row";
    containerTag.append(accordionImg);

    let img = [{
            dClass: "img-container position-relative collassato",
            imgTag: "img",
            imgId: "img-monumenti",
            imgAlt: "Immagine dell' Arco di Augusto ad Aosta",
            imgSrc: "img/Arco_Augusto_Aosta.jpg",
            imgClass: "img-accordion",
            divTag: "div",
            divClass: "claim position-absolute",
            headTag: "p",
            headText: "Monumenti di interesse",
            headClass: "claim-head text-secondary fs-5 fw-semibold text-uppercase",
            textTag: "Monumenti storici, panorami alpini mozzafiato e cultura millenaria ti aspettano per un viaggio indimenticabile!",
            textClass: "claim-text text-secondary d-none d-md-block",
            ctaTag: "a",
            ctaHref: "aosta.html?category=monumenti",
            ctaClass: "claim-cta btn btn-secondary",
            ctaText: "Scopri di più",
            btnTag: "button",
            btnType: "button",
            btnId: "btn-monumenti",
            btnClass: "btn btn-outline-secondary minus position-absolute",
        },
        {
            dClass: "img-container position-relative",
            imgTag: "img",
            imgAlt: "Immagine dell' interno di una trattoria ad Aosta",
            imgSrc: "img/trattorie-aosta.jpg",
            imgId: "img-trattorie",
            imgClass: "img-accordion",
            divTag: "div",
            divClass: "claim position-absolute",
            headTag: "p",
            headText: "Dove mangiare",
            headClass: "claim-head  text-secondary fs-5 fw-semibold text-uppercase",
            textTag: "Sapori autentici, piatti tipici e accoglienza calorosa per un' esperienza culinaria indimenticabile!",
            textClass: "claim-text text-secondary d-none d-md-block",
            ctaTag: "a",
            ctaHref: "aosta.html?category=dove-mangiare",
            ctaClass: "claim-cta btn btn-secondary",
            ctaText: "Scopri di più",
            btnTag: "button",
            btnType: "button",
            btnId: "btn-trattorie",
            btnClass: "btn btn-primary plus position-absolute",
        },
        {
            dClass: "img-container position-relative",
            imgTag: "img",
            imgAlt: "Immagine dell' interno di un hotel ad Aosta e sullo sfondo un paesaggio alpino",
            imgSrc: "img/hotel-aosta.jpg",
            imgId: "img-hotel",
            imgClass: "img-accordion",
            divTag: "div",
            divClass: "claim position-absolute",
            headTag: "p",
            headText: "Dove alloggiare",
            headClass: "claim-head text-secondary fs-5 fw-semibold text-uppercase",
            textTag: "Comfort, vista mozzafiato sulle Alpi e vicinanza ai magici Mercatini di Natale!",
            textClass: "claim-text text-secondary d-none d-md-block",
            ctaTag: "a",
            ctaHref: "aosta.html?category=dove-alloggiare",
            ctaClass: "claim-cta btn btn-secondary",
            ctaText: "Scopri di più",
            btnTag: "button",
            btnType: "button",
            btnId: "btn-hotel",
            btnClass: "btn btn-primary plus position-absolute",
        },
    ];

    for(let elem of img) {
        let divTag = document.createElement("div");
        divTag.classList = elem.dClass;
        divTag.id = elem.imgId;
        accordionImg.append(divTag);

        let imgTag = document.createElement(elem.imgTag);
        imgTag.alt = elem.imgAlt;
        imgTag.src = elem.imgSrc;
        imgTag.classList = elem.imgClass;
        divTag.append(imgTag);

        let claimTag = document.createElement(elem.divTag);
        claimTag.classList = elem.divClass;
        divTag.append(claimTag);

        let pTag = document.createElement(elem.headTag);
        pTag.classList = elem.headClass;
        pTag.textContent = elem.headText;
        claimTag.append(pTag);

        pTag = document.createElement(elem.headTag);
        pTag.textContent = elem.textTag;
        pTag.classList = elem.textClass;
        claimTag.append(pTag);

        let aTag = document.createElement(elem.ctaTag);
        aTag.classList = elem.ctaClass;
        aTag.href = elem.ctaHref;
        aTag.textContent = elem.ctaText;
        claimTag.append(aTag);

        let btnTag = document.createElement(elem.btnTag);
        btnTag.id = elem.btnId;
        btnTag.classList = elem.btnClass;
        btnTag.type = elem.btnType;
        btnTag.onclick = collassaAccordion.bind(undefined, elem.btnId);
        divTag.append(btnTag);

    }
}

//mi creo la funzione che attiva l'accordion di immagini
//btnId è l'id del bottone che ha attivato l'azione
function collassaAccordion(btnId) {
    let divList = document.querySelectorAll("#accordion-row > div"); //mi prendo tutti i div nell'accordion
    let btnList = document.querySelectorAll("#accordion-row button"); //mi prendo tutti i bottoni nell'accordion
    let btnTag = document.querySelector("#" + btnId); //mi prendo il bottone che ha attivato l'azione
    let divTag = document.querySelector("#accordion-row " + "#img-" + btnId.split("-").pop()); //mi prendo il div in cui c'è il bottone che ha attivato la funzione grazie all'id del bottone
    
    if(divTag.classList.contains("collassato")) { //se il div è già collassato, allora lo faccio chiudere
        divTag.classList.remove("collassato"); //tolgo le classi collassato e gli aggiungo le classi di chiusura
        btnTag.classList.remove("minus"); 
        btnTag.classList.remove("btn-outline-secondary"); //lo stesso faccio con i bottoni
        btnTag.classList.add("plus");
        btnTag.classList.add("btn-primary");
    } else { //se il div non è collassato, faccio chiudere tutti i div e faccio collassare quello che contiene il bottone che ha attivato la funzione
        for(let elem of divList) {
            elem.classList.remove("collassato"); //tolgo prima a tutti i div la classe collassato
        }
        for(let elem of btnList) 
        {
            elem.classList.remove("minus"); //i bottoni tornano primary con il +, che indica che il div è chiuso
            elem.classList.remove("btn-outline-secondary");
            elem.classList.add("plus");
            elem.classList.add("btn-primary");
        }
        divTag.classList.add("collassato"); //al div che deve essere aperto, tolgo le classi di standardizzazione che ho messo prima e gli aggiungo sia ad esso che al bottone le classe che indica che è stato aperto
        btnTag.classList.add("minus");
        btnTag.classList.add("btn-outline-secondary");
        btnTag.classList.remove("plus");
        btnTag.classList.remove("btn-primary");
    }
}

//mi creo il banner sulla storia nella home page
function creaBanner(bannerObj) {
    let footer = document.querySelector("footer");

    let sectionTag = document.createElement(bannerObj.divTag);
    sectionTag.classList = bannerObj.divClass;
    sectionTag.id = bannerObj.divId;
    footer.before(sectionTag);

    let imgTag = document.createElement(bannerObj.imgTag);
    imgTag.classList = bannerObj.imgClass;
    imgTag.src = bannerObj.imgSrc;
    imgTag.alt = bannerObj.imgAlt;
    sectionTag.append(imgTag);

    let divTag = document.createElement(bannerObj.claimTag);
    divTag.classList = bannerObj.claimClass;
    sectionTag.append(divTag);

    let pTag = document.createElement(bannerObj.headTag);
    pTag.textContent = bannerObj.headText;
    pTag.classList = bannerObj.headClass;
    divTag.append(pTag);

    pTag = document.createElement(bannerObj.pTag);
    pTag.textContent = bannerObj.pText;
    pTag.classList = bannerObj.pClass;
    divTag.append(pTag);

    let aTag = document.createElement(bannerObj.aTag);
    aTag.classList = bannerObj.aClass;
    aTag.textContent = bannerObj.aText;
    aTag.href = bannerObj.aHref;
    divTag.append(aTag);

}

/* -------------------------------------------- */
/* Funzioni della pagina degli stand */
/* -------------------------------------------- */

//mi creo la sezione principale degli stand
function creaStand() {
    let footer = document.querySelector("footer");
    let categoria = document.location.href.split("=").pop(); //mi prendo la categoria dall'url
    if(categoria != "enogastronomia" && categoria != "addobbi" && categoria != "accessori" && categoria != "artigianato") {
        categoria = "tutte"; //se non c'è nessuna categoria, questa diventa "tutte"
    }

    let sectionTag = document.createElement("section");
    sectionTag.classList = "container px-md-0";
    sectionTag.id = "chip-stand";
    footer.before(sectionTag);
    
    let pTag = document.createElement("p");
    pTag.classList = "text-primary fs-3 text-center text-md-start text-uppercase fw-semibold mb-6";
    pTag.textContent = "Gli stand presenti";
    sectionTag.append(pTag);

    let chipObj = [
        {
            btnTag: "button",
            btnType: "button",
            btnText: "Tutti (8)",
            btnClass: "btn btn-outline-primary rounded-pill",
            btnId: "tutte",
        },
        {
            btnTag: "button",
            btnType: "button",
            btnText: "Enogastronomia",
            btnClass: "btn btn-outline-primary rounded-pill",
            btnId: "enogastronomia",
        },
        {
            btnTag: "button",
            btnType: "button",
            btnText: "Addobbi",
            btnClass: "btn btn-outline-primary rounded-pill",
            btnId: "addobbi",
        },
        {
            btnTag: "button",
            btnType: "button",
            btnText: "Artigianato",
            btnClass: "btn btn-outline-primary rounded-pill",
            btnId: "artigianato",
        },
        {
            btnTag: "button",
            btnType: "button",
            btnText: "Accessori",
            btnClass: "btn btn-outline-primary rounded-pill",
            btnId: "accessori",
        },
    ];

    //crea le chip
    creaChip(chipObj, "chip-stand", categoria); // gli passo l'oggetto chipObj in modo che le crei dinamicamente, gli passo l'id della select in modo che la stessa funzione possa essere usate in altri contesti, gli passo la categoria in base a cosa filtrerà
}

//mi creo le chip
function creaChip(chipObj, selectId, categoria) {
    let select = document.querySelector("#" + selectId);
    let btnList = [];

    let divTag = document.createElement("div");
    divTag.classList = "d-flex flex-wrap justify-content-center justify-content-md-start gap-3 mb-6";
    divTag.id = "chip-div";
    select.append(divTag);

    for(let elem of chipObj) {
        let btnTag = document.createElement(elem.btnTag);
        btnTag.type = elem.btnType;
        btnTag.textContent = elem.btnText;
        btnTag.classList = elem.btnClass;
        btnTag.id = elem.btnId;
        btnTag.addEventListener("click", filtra.bind(undefined ,divTag.id, btnTag)); //assegno ad ogni chip la funzione filtra
        divTag.append(btnTag);
        btnList.push(btnTag);
    }

    for(let elem of btnList) {
        if(elem.id == categoria){
            elem.classList.remove("btn-outline-primary");
            elem.classList.add("btn-primary");
        }
    }

    //siccome le chip sono usate sia dagli stand e sia dalle zone di aosta, eseguo degli if in base alla categoria
    if(categoria == "tutte" || categoria == "enogastronomia" || categoria == "addobbi" || categoria == "accessori" || categoria == "artigianato") {
        creaCardStand(divTag.id,categoria);
    }
    if(categoria == "tutti" || categoria == "monumenti" || categoria == "dove-mangiare" || categoria == "dove-alloggiare") {
        creaCardAosta(divTag.id,categoria);
    }
}

//filtra la card in base alle chip
//divId è l'id del div che contiene le chip
//categoria può essere sia fornito dall'id del bottone premuto oppure ricavato dall'url
function filtra(divId, categoria) {
    let btnList = document.querySelectorAll("#" + divId + " button");
    for(let elem of btnList) {
        elem.classList.remove("btn-primary");
        elem.classList.add("btn-outline-primary");
    }

    for(let elem of btnList)
    {
        if(elem.id == categoria || elem.id == categoria.id){
            elem.classList.remove("btn-outline-primary");
            elem.classList.add("btn-primary");
        }
    }

    if(categoria.id == "tutte" || categoria.id == "enogastronomia" || categoria.id == "addobbi" || categoria.id == "accessori" || categoria.id == "artigianato") {
        creaCardStand(divId,categoria);
    }
    if(categoria.id == "tutti" || categoria.id == "monumenti" || categoria.id == "dove-mangiare" || categoria.id == "dove-alloggiare") {
        creaCardAosta(divId,categoria);
    }
}

//mi creo le carte degli stand
//divId è l'id del div che contiene le chip
//categoria può essere sia fornito dall'id del bottone premuto oppure ricavato dall'url
function creaCardStand(divId, categoria) {
    let divTag = document.querySelector("#" + divId);
    let rowCheck = document.querySelectorAll("#row-stand");
    if(rowCheck) {
        for(let elem of rowCheck) {
            elem.remove(); //elimino i div precedenti, prima di crearne uno nuovo per evitare ripetizione
        }
    }

    let rowTag = document.createElement("div"); 
    rowTag.classList = "row mx-0 mb-9 justify-content-center justify-content-md-between";
    rowTag.id = "row-stand"; //id del div dello stand
    divTag.after(rowTag); //posiziona il div subito dopo il div delle chip

    let cardObj = [ 
        {
            divTag: "div",
            divClass: "card-stand col-11 col-md-6 col-lg-3 mb-6 px-0 d-flex flex-column",
            divCategory: "enogastronomia",
            divName: "Adam Ferrero",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/adam-ferrero.jpg",
            pTag: "Adam Ferrero",
            pClass: "fs-6 text-uppercase text-center text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
        },
        {
            divTag: "div",
            divClass: "card-stand col-11 col-md-6 col-lg-3 px-0 mb-6 d-flex flex-column",
            divCategory: "artigianato",
            divName: "Rava Artigianato",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/rava-artigianato.jpg",
            pTag: "Rava artigianato",
            pClass: "fs-6 text-uppercase text-center text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
        },
        {
            divTag: "div",
            divClass: "card-stand col-11 col-md-6 col-lg-3 px-0 mb-6 d-flex flex-column",
            divCategory: "addobbi",
            divName: "Fratelli Bisson",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/bisson.jpg",
            pTag: "Fratelli bisson",
            pClass: "fs-6 text-uppercase text-center text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
        },
        {
            divTag: "div",
            divClass: "card-stand col-11 col-md-6 col-lg-3 px-0 mb-6 d-flex flex-column",
            divCategory: "accessori",
            divName: "L'impronta Creativa",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/impronta.jpg",
            pTag: "L'impronta creativa",
            pClass: "fs-6 text-uppercase text-center text-secondary bg-primary w-100 py-3 px-1 fw-semibold mb-0",
        },
        {
            divTag: "div",
            divClass: "card-stand col-11 col-md-6 col-lg-3 px-0 mb-6 mb-lg-0 d-flex flex-column",
            divCategory: "aritigianato",
            divName: "Milazzo Luigi",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/milazzo-luigi.jpg",
            pTag: "Milazzo Luigi",
            pClass: "fs-6 text-uppercase text-center text-secondary bg-primary w-100 py-3 px-1 fw-semibold mb-0",
        },
        {
            divTag: "div",
            divClass: "card-stand col-11 col-md-6 col-lg-3 px-0 mb-6 mb-lg-0 d-flex flex-column",
            divCategory: "enogastronomia",
            divName: "La Cascina d'Orleans",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/musita.jpg",
            pTag: "La cascina d'orleans",
            pClass: "fs-6 text-uppercase text-center text-secondary bg-primary w-100 py-3 px-1 fw-semibold mb-0",
        },
        {
            divTag: "div",
            divClass: "card-stand col-11 col-md-6 col-lg-3 px-0 mb-6 mb-lg-0 d-flex flex-column",
            divCategory: "addobbi",
            divName: "Mercanti di Luce",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/mercanti-di-luce.jpg",
            pTag: "Mercanti di luce",
            pClass: "fs-6 text-uppercase text-center text-secondary bg-primary w-100 py-3 px-1 fw-semibold mb-0",
        },
        {
            divTag: "div",
            divClass: "card-stand col-11 col-md-6 col-lg-3 px-0 mb-6 mb-lg-0 d-flex flex-column",
            divName: "Gebr Weger",
            divCategory: "enogastronomia",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/gebr-weger.jpg",
            pTag: "gebr weger",
            pClass: "fs-6 text-uppercase text-center text-secondary bg-primary w-100 py-3 px-1 fw-semibold mb-0",
        },
    ];

    for(let elem of cardObj) {
        //scenario se la categoria è tutto o nell'url non c'è nessuna categoria specificata
        if(categoria.id == "tutte" || categoria == "tutte") { //categoria può essere o il bottone, da cui estrapolo l'id oppure provenire dall'url
            rowTag.classList.add("justify-content-lg-between");
            rowTag.classList.remove("justify-content-lg-start", "gap-lg-5");

            divTag = document.createElement(elem.divTag);
            divTag.classList = elem.divClass;
            divTag.classList.add("me-lg-3");
            divTag.setAttribute("data-categoria",elem.divCategory); //mi creo un attributo costum, che indica la categoria della card
            divTag.setAttribute("data-nome",elem.divName); //mi creo un attributo costum, che indica il nome dell'attività
            divTag.addEventListener("click", creaModale.bind(undefined, elem.divName));
            rowTag.append(divTag);

            let imgTag = document.createElement(elem.imgTag);
            imgTag.classList = elem.imgClass;
            imgTag.src = elem.imgSrc;
            divTag.append(imgTag);

            let pTag = document.createElement("p");
            pTag.textContent = elem.pTag;
            pTag.classList = elem.pClass;
            divTag.append(pTag);

        } else {
            //scenario se la categoria è definita
            if(elem.divCategory == categoria.id || elem.divCategory == categoria) {
                rowTag.classList.remove("justify-content-lg-between");
                rowTag.classList.add("justify-content-lg-start", "gap-lg-5");

                divTag = document.createElement(elem.divTag);
                divTag.classList = elem.divClass;
                divTag.classList.add("me-lg-3");
                divTag.setAttribute("data-categoria",elem.divCategory);
                divTag.setAttribute("data-nome",elem.divName);
                divTag.addEventListener("click", creaModale.bind(undefined, elem.divName));
                rowTag.append(divTag);

                let imgTag = document.createElement(elem.imgTag);
                imgTag.classList = elem.imgClass;
                imgTag.src = elem.imgSrc;
                divTag.append(imgTag);

                let pTag = document.createElement("p");
                pTag.textContent = elem.pTag;
                pTag.classList = elem.pClass;
                divTag.append(pTag);
            }
        }
    }
}

//mi creo la modale del dettaglio dello stand
//divname è il nome della card che sarà confrontato con l'oggetto
function creaModale(divName) {
    let modalList = [
        {
            divTag: "div",
            divClass: "col-12 col-lg-6 px-0",
            divSettore: "Rava Artigianato",
            divCategory: "artigianato",
            imgTag: "img",
            imgSrc: "img/rava-artigianato-modal.jpg",
            imgClass: "w-100 rounded-3",
            headTag: "p",
            headClass: "text-primary fs-5 fw-semibold text-uppercase mt-5 mt-lg-0",
            headText: "Rava artigianato",
            dCategoria: "div",
            dClass: "d-flex align-item-center",
            pTag: "p",
            pText: "Categoria: ",
            pClass: "text-dark",
            aTag: "a",
            aText: "Artigianato",
            aClass: "btn btn-link text-primary p-0",
            aHref: "stand.html?categoria=artigianato",
            storiaTag: "p",
            storiaText: "Rava Artigianato è un' azienda locale di Aosta con oltre 20 anni di esperienza nella lavorazione del legno. Nata dalla passione per l' artigianato tradizionale, crea sculture uniche che raccontano storie di montagna e tradizioni valdostane. Dalle figure decorative alle opere personalizzate, ogni pezzo è realizzato con cura e maestria.",
        },
        {
            divTag: "div",
            divClass: "col-12 col-lg-6 px-0",
            divSettore: "Adam Ferrero",
            divCategory: "enogastronomia",
            imgTag: "img",
            imgSrc: "img/modale-adam-ferrero.jpg",
            imgClass: "w-100 rounded-3",
            headTag: "p",
            headClass: "text-primary fs-5 fw-semibold text-uppercase mt-5 mt-lg-0",
            headText: "Azienda Agricola Adam Ferrero",
            dCategoria: "div",
            dClass: "d-flex align-item-center",
            pTag: "p",
            pText: "Categoria: ",
            pClass: "text-dark",
            aTag: "a",
            aText: "Enogastronomia",
            aClass: "btn btn-link text-primary p-0",
            aHref: "stand.html?categoria=enogastronomia",
            storiaTag: "p",
            storiaText: "L' Azienda Agricola Adam Ferrero è un' eccellenza locale di Aosta con oltre 15 anni di esperienza nella produzione artigianale di miele, formaggi e carne di alta qualità. Fondata sulla passione per la natura e il rispetto delle tradizioni, l' azienda combina metodi sostenibili con un' attenzione meticolosa al gusto.",
        },
        {
            divTag: "div",
            divClass: "col-12 col-lg-6 px-0",
            divSettore: "Fratelli Bisson",
            divCategory: "addobbi",
            imgTag: "img",
            imgSrc: "img/modal.fratelli-bisson.jpg",
            imgClass: "w-100 rounded-3",
            headTag: "p",
            headClass: "text-primary fs-5 fw-semibold text-uppercase mt-5 mt-lg-0",
            headText: "Fratelli Bisson Srl",
            dCategoria: "div",
            dClass: "d-flex align-item-center",
            pTag: "p",
            pText: "Categoria: ",
            pClass: "text-dark",
            aTag: "a",
            aText: "Addobbi",
            aClass: "btn btn-link text-primary p-0",
            aHref: "stand.html?categoria=addobbi",
            storiaTag: "p",
            storiaText: "Fratelli Bisson è un' azienda artigianale di Aosta con oltre 10 anni di esperienza nella creazione di addobbi natalizi unici. Specializzata nella lavorazione di fiori e candele, trasforma materiali naturali e profumati in decorazioni eleganti che catturano lo spirito del Natale. Nata dalla passione per la bellezza e le tradizioni, l' azienda unisce creatività e cura del dettaglio",
        },
        {
            divTag: "div",
            divClass: "col-12 col-lg-6 px-0",
            divSettore: "L'impronta Creativa",
            divCategory: "accessori",
            imgTag: "img",
            imgSrc: "img/modal-impronta-creativa.jpg",
            imgClass: "w-100 rounded-3",
            headTag: "p",
            headClass: "text-primary fs-5 fw-semibold text-uppercase mt-5 mt-lg-0",
            headText: "L'Impronta Creativa",
            dCategoria: "div",
            dClass: "d-flex align-item-center",
            pTag: "p",
            pText: "Categoria: ",
            pClass: "text-dark",
            aTag: "a",
            aText: "Accessori",
            aClass: "btn btn-link text-primary p-0",
            aHref: "stand.html?categoria=accessori",
            storiaTag: "p",
            storiaText: "L' Impronta Creativa è un negozio locale di abbigliamento ad Aosta, attivo da oltre 12 anni e specializzato in borse e portafogli di alta qualità. Con un' attenzione particolare al design e all' artigianalità, l' azienda propone accessori eleganti e funzionali, ideali per ogni occasione. Animati dalla passione per lo stile e la creatività, offrono prodotti che combinano praticità e unicità.",
        },
        {
            divTag: "div",
            divClass: "col-12 col-lg-6 px-0",
            divSettore: "Milazzo Luigi",
            divCategory: "artigianato",
            imgTag: "img",
            imgSrc: "img/modal-milazzo-luigi.jpg",
            imgClass: "w-100 rounded-3",
            headTag: "p",
            headClass: "text-primary fs-5 fw-semibold text-uppercase mt-5 mt-lg-0",
            headText: "Milazzo Luigi",
            dCategoria: "div",
            dClass: "d-flex align-item-center",
            pTag: "p",
            pText: "Categoria: ",
            pClass: "text-dark",
            aTag: "a",
            aText: "Artigianato",
            aClass: "btn btn-link text-primary p-0",
            aHref: "stand.html?categoria=artigianato",
            storiaTag: "p",
            storiaText: "Luigi Milazzo è un' artigiano locale di Aosta con oltre 20 anni di esperienza nella creazione di oggettistica in legno. Con passione e maestria, trasforma materiali naturali in decorazioni uniche, soprammobili, e oggetti utili per la casa, perfetti per aggiungere un tocco autentico e caldo agli ambienti. Spinto dall' amore per le tradizioni e la lavorazione manuale.",
        },
        {
            divTag: "div",
            divClass: "col-12 col-lg-6 px-0",
            divSettore: "La Cascina d'Orleans",
            divCategory: "artigianato",
            imgTag: "img",
            imgSrc: "img/modal-cascina-orleans.jpg",
            imgClass: "w-100 rounded-3",
            headTag: "p",
            headClass: "text-primary fs-5 fw-semibold text-uppercase mt-5 mt-lg-0",
            headText: "Azienda Agricola La Cascina d' Orleans",
            dCategoria: "div",
            dClass: "d-flex align-item-center",
            pTag: "p",
            pText: "Categoria: ",
            pClass: "text-dark",
            aTag: "a",
            aText: "Enogastronomia",
            aClass: "btn btn-link text-primary p-0",
            aHref: "stand.html?categoria=enogastronomia",
            storiaTag: "p",
            storiaText: "La Cascina d' Orleans è un agriturismo locale immerso nel cuore della Valle d' Aosta, con oltre 15 anni di esperienza nella produzione artigianale di vino e altri prodotti tipici. Fondato sulla passione per la terra e la valorizzazione delle tradizioni, offre vini di qualità che riflettono i sapori unici del territorio.",
        },
        {
            divTag: "div",
            divClass: "col-12 col-lg-6 px-0",
            divSettore: "Mercanti di Luce",
            divCategory: "addobbi",
            imgTag: "img",
            imgSrc: "img/modal-mercanti-di-luce.jpg",
            imgClass: "w-100 rounded-3",
            headTag: "p",
            headClass: "text-primary fs-5 fw-semibold text-uppercase mt-5 mt-lg-0",
            headText: "Mercanti di Luce",
            dCategoria: "div",
            dClass: "d-flex align-item-center",
            pTag: "p",
            pText: "Categoria: ",
            pClass: "text-dark",
            aTag: "a",
            aText: "Addobbi",
            aClass: "btn btn-link text-primary p-0",
            aHref: "stand.html?categoria=addobbi",
            storiaTag: "p",
            storiaText: "Mercanti di Luce è un' attività artigianale di Aosta, attiva da oltre 10 anni, specializzata nella creazione di candele profumate e profumiere uniche. Con un' attenta selezione di materiali naturali e fragranze raffinate, realizzano prodotti che trasformano ogni ambiente in un' oasi di calore e armonia. Animati dalla passione per la luce e i profumi, uniscono tradizione e design moderno.",
        },
        {
            divTag: "div",
            divClass: "col-12 col-lg-6 px-0",
            divSettore: "Gebr Weger",
            divCategory: "addobbi",
            imgTag: "img",
            imgSrc: "img/modal-gebr-weger.jpg",
            imgClass: "w-100 rounded-3",
            headTag: "p",
            headClass: "text-primary fs-5 fw-semibold text-uppercase mt-5 mt-lg-0",
            headText: "Gebr Weger",
            dCategoria: "div",
            dClass: "d-flex align-item-center",
            pTag: "p",
            pText: "Categoria: ",
            pClass: "text-dark",
            aTag: "a",
            aText: "Enogastronomia",
            aClass: "btn btn-link text-primary p-0",
            aHref: "stand.html?categoria=enogastronomia",
            storiaTag: "p",
            storiaText: "Gebr Weger è un forno locale con oltre 25 anni di esperienza, rinomato per i suoi brezel artigianali, realizzati secondo tradizione con ingredienti di alta qualità. Oltre al pane simbolo delle feste, producono marmellate genuine e birre artigianali che riflettono i sapori autentici del territorio. ",
        },
    ];

    let modalTag = document.createElement("div");
    modalTag.classList = "modal fade";
    modalTag.id = "staticBackdrop";
    modalTag.setAttribute("data-bs-backdrop","static");
    modalTag.setAttribute("data-bs-keyboard","false");
    modalTag.setAttribute("tabindex","-1");
    document.body.append(modalTag);

    let divTag = document.createElement("div");
    divTag.classList = "modal-dialog modal-dialog-centered modal-dialog-scrollable modal-xl mx-0 mx-md-auto rounded-3";
    modalTag.append(divTag);

    let contentTag = document.createElement("div");
    contentTag.classList = "modal-content bg-secondary p-5";
    divTag.append(contentTag);

    divTag = document.createElement("div");
    divTag.classList = "modal-header border-0 mb-6 p-0";
    contentTag.append(divTag);

    let btnTag = document.createElement("button");
    btnTag.type = "button";
    btnTag.classList = "btn-close p-0";
    btnTag.setAttribute("data-bs-dismiss","modal");
    divTag.append(btnTag);

    contentTag = document.createElement("div");
    contentTag.classList = "modal-body p-0";
    divTag.after(contentTag);

    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 justify-content-between";
    contentTag.append(rowTag);

    for(let elem of modalList) {
        if(elem.divSettore == divName) { //paragone tra il nome della card passato come parametro e il nome nell'oggetto
            divTag = document.createElement(elem.divTag);
            divTag.classList = elem.divClass;
            rowTag.append(divTag);

            let imgTag = document.createElement("img");
            imgTag.classList = elem.imgClass;
            imgTag.src = elem.imgSrc;
            divTag.append(imgTag);

            divTag = document.createElement(elem.divTag);
            divTag.classList = elem.divClass;
            rowTag.append(divTag);

            let pTag = document.createElement(elem.headTag);
            pTag.classList = elem.headClass;
            pTag.textContent = elem.headText;
            divTag.append(pTag);

            let dTag = document.createElement(elem.dCategoria);
            dTag.classList = elem.dClass;
            pTag.after(dTag);

            pTag = document.createElement(elem.pTag);
            pTag.textContent = elem.pText;
            dTag.append(pTag);

            //mi creo dei link che rimandandano alla pagina stand già filtrata per categoria scelta
            let aTag = document.createElement(elem.aTag);
            aTag.href = elem.aHref;
            aTag.classList = elem.aClass;
            aTag.textContent = elem.aText;
            dTag.append(aTag);

            pTag = document.createElement(elem.storiaTag);
            pTag.textContent = elem.storiaText;
            dTag.after(pTag);
        }
    }

    let modal = new bootstrap.Modal(modalTag); //mi creo una variabile modal
    modal.show(); //apro la modal

    modalTag.addEventListener("hidden.bs.modal", () => {
        modalTag.remove();});        //chiudo la modal nel caso venisse premuta la x
}

/* -------------------------------------------- */
/* Funzioni della pagina sulle zone di aosta */
/* -------------------------------------------- */

//mi creo la sezione principale sulle zone di aosta
function creaAosta() {
    let footer = document.querySelector("footer");
    let categoria = document.location.href.split("=").pop()
    if(categoria != "monumenti" && categoria != "dove-mangiare" && categoria != "dove-alloggiare") {
        categoria = "tutti";
    }

    let sectionTag = document.createElement("section");
    sectionTag.classList = "container px-md-0";
    sectionTag.id = "chip-aosta";
    footer.before(sectionTag);

    let chipObj = [
        {
            btnTag: "button",
            btnType: "button",
            btnText: "Tutti (12)",
            btnClass: "btn btn-outline-primary rounded-pill",
            btnId: "tutti",
        },
        {
            btnTag: "button",
            btnType: "button",
            btnText: "Monumenti di interesse",
            btnClass: "btn btn-outline-primary rounded-pill",
            btnId: "monumenti",
        },
        {
            btnTag: "button",
            btnType: "button",
            btnText: "Dove mangiare",
            btnClass: "btn btn-outline-primary rounded-pill",
            btnId: "dove-mangiare",
        },
        {
            btnTag: "button",
            btnType: "button",
            btnText: "Dove alloggiare",
            btnClass: "btn btn-outline-primary rounded-pill",
            btnId: "dove-alloggiare",
        },
    ];

    creaChip(chipObj, "chip-aosta", categoria);
}

//mi creo le carte di aosta
//divId è l'id del div che contiene le chip
//categoria può essere sia fornito dall'id del bottone premuto oppure ricavato dall'url
function creaCardAosta(divId, categoria) {
    let divTag = document.querySelector("#" + divId);
    
    let rowCheck = document.querySelectorAll("#row-aosta");
    if(rowCheck) {
        for(let elem of rowCheck) {
            elem.remove();
        }
    }

    if(categoria.id == "tutti" || categoria == "tutti") { //se categoria è tutti, verrann visualizzati tutti le card
        creaCardAlloggiare(divTag);
        creaCardMangiare(divTag);
        creaCardMonumenti(divTag);
    }  else if(categoria.id == "monumenti" || categoria == "monumenti") { //se la categoria è monumenti, verranno visualizzati tutte le card sui monumenti
        creaCardMonumenti(divTag);   
    } else if(categoria.id == "dove-mangiare" || categoria == "dove-mangiare") { //se la categoria è dove-mangiare, verranno visualizzati tutte le card su dove mangiare
        creaCardMangiare(divTag);
    } else if(categoria.id == "dove-alloggiare" || categoria == "dove-alloggiare") { //se la categoria è dove-alloggiare, verranno visualizzati tutte le card su dove alloggiare
        creaCardAlloggiare(divTag);
    }
    
}

//funzione che assegna o toglie la classe .flip-card
//gli passo come parametro la card da flippare
function flipCard(divTag) {
    divTag.classList.toggle("flip-card");
}

//crea la card dei monumenti di aosta
//gli passo il div che contiene le chip
function creaCardMonumenti(divTag) {
    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 mb-9 justify-content-center justify-content-md-between";
    rowTag.id = "row-aosta";
    divTag.after(rowTag);

    let pTag = document.createElement("p");
    pTag.classList = "text-primary fs-3 text-center text-md-start text-uppercase fw-semibold mb-5 ps-0 w-100";
    pTag.textContent = "Monumenti di interesse";
    rowTag.append(pTag);

    let monumentiObj = [{
            divTag: "div",
            divClass: "card-aosta col-11 col-md-6 col-lg-4 mb-3 px-0",
            divName: "Arco di Augusto",
            frontTag: "div",
            frontClass: "front-card d-flex flex-column h-100", 
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/Arco_Augusto_Aosta.jpg",
            pTag: "Arco di Augusto",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div",
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-secondary",
            btnText: "Mostra di più",
            btnId: "btn-arco-di-augusto",
            backTag: "div",
            backClass: "back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            text1: "Fu costruito nel 25 a.C. in occasione della vittoria dei Romani sui Salassi.",
            text2: "Denominato Saint-Voût da un crocifisso che vi era stata collocato.",
            text3: "Esso vi fu collocato come offerta contro le esondazioni del Buthier.",
        },
        {
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-3 px-0 d-flex flex-column",
            divName: "Porta Pretoria",
            frontTag: "div",
            frontClass: "position-absolute front-card d-flex flex-column h-100", 
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/porta.jpg",
            pTag: "Porta Pretoria",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div",
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-secondary",
            btnText: "Mostra di più",
            btnId: "btn-porta-pretoria",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            text1: "La Porta Pretoria è la porta cittadina di ingresso di Aosta.",
            text2: "Costruita nel 25 a.C. ed è formata da due serie di archi che racchiudono una piazza d'armi.",
            text3: "Nel 2012, il suolo è stato sostituito con dei ponti per permettere di vedere l'altezza originale.",
        },
        {
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-3 px-0 d-flex flex-column",
            divName: "Cattedrale di S. Maria",
            frontTag: "div",
            frontClass: "position-absolute front-card d-flex flex-column h-100", 
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/cattedrale.jpg",
            pTag: "Cattedrale di S. Maria",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 px-2 py-3 fw-semibold mb-0",
            ctaTag: "div", 
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-secondary",
            btnText: "Mostra di più",
            btnId: "btn-porta-pretoria",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            text1: "La cattedrale di Santa Maria Assunta è il principale luogo di culto di Aosta.",
            text2: "L'origine della Cattedrale risale alle fasi iniziali di diffusione del Cristianesimo in Valle d'Aosta.",
            text3: "",
        },
        {
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-3 px-0 d-flex flex-column",
            divName: "Colleggiata di S. Orso",
            frontTag: "div",
            frontClass: "position-absolute front-card d-flex flex-column h-100", 
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/collegiata.jpg",
            pTag: "Colleggiata di S. Orso",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div", 
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-secondary",
            btnText: "Mostra di più",
            btnId: "btn-colleggiata",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            text1: "La colleggiata dei Santi Pietro e Orso è un edificio religioso di Aosta.",
            text2: "Essa venne interamente ricostruita ed ingrandita nel IX secolo.",
            text3: "Fa parte del complesso anche la chiesa collegiata e  il campanile.",
        },
        {
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-3 px-0 d-flex flex-column",
            divName: "Museo Archeologico",
            frontTag: "div",
            frontClass: "position-absolute front-card d-flex flex-column h-100", 
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/museo-archeologico.jpg",
            pTag: "Museo Archeologico",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div", 
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-secondary",
            btnText: "Mostra di più",
            btnId: "btn-museo-archeologico",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            text1: "Nella prima sala sono esposte alcune tavolette sumere.",
            text2: "Nei sotterranei sono conservati i resti della torre orientale della Porta Principalis Sinistra.",
            text3: "Il Museo Archeologico si trova in Piazza Roncas 12.",
        },
        {
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-0 mb-md-3 px-0 d-flex flex-column",
            divName: "Piazza",
            frontTag: "div",
            frontClass: "position-absolute front-card d-flex flex-column h-100",  
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/piazza.jpg",
            pTag: "Piazza Émile Chanoux",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div", 
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-secondary",
            btnText: "Mostra di più",
            btnId: "btn-piazza",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex flex-column h-100 p-3 justify-content-center flex-wrap",
            text1: "Piazza Émile Chanoux è la piazza principale di Aosta.",
            text2: "Intitolata ad Émile Chanoux, capo della Resistenza valdostana.",
            text3: "È situata nella zona centrale della città e ha forma di rettangolo.",
        },
    ]; 

    for(let elem of monumentiObj) {
        /* // rowTag.classList.remove("justify-content-md-between");
        // rowTag.classList.add("justify-content-md-start"); */
        rowTag.classList.add("gap-5");

        divTag = document.createElement(elem.divTag);
        divTag.classList = elem.divClass;
        divTag.setAttribute("data-nome",elem.divName);
        rowTag.append(divTag);

        let frontTag = document.createElement(elem.frontTag);
        frontTag.classList = "position-absolute front-card d-flex flex-column h-100";
        divTag.append(frontTag);

        let imgTag = document.createElement(elem.imgTag);
        imgTag.classList = elem.imgClass;
        imgTag.src = elem.imgSrc;
        frontTag.append(imgTag);

        let pTag = document.createElement("p");
        pTag.textContent = elem.pTag;
        pTag.classList = elem.pClass;
        frontTag.append(pTag);

        let ctaTag = document.createElement(elem.ctaTag);
        ctaTag.classList = elem.ctaClass;
        frontTag.append(ctaTag);

        let btnTag = document.createElement(elem.btnTag);
        btnTag.classList = elem.btnClass;
        btnTag.id = elem.btnId;
        btnTag.type = elem.btnType;
        btnTag.textContent = elem.btnText;
        btnTag.addEventListener("click", flipCard.bind(undefined, divTag));
        ctaTag.append(btnTag);

        let backTag = document.createElement(elem.backTag);
        backTag.classList = "position-absolute back-card bg-primary text-secondary d-flex flex-column h-100 p-3 align-item-start align-item-md-start justify-content-md-center flex-wrap";
        divTag.append(backTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.pTag;
        pTag.classList = elem.pClass;
        backTag.append(pTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.text1;
        backTag.append(pTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.text2;
        backTag.append(pTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.text3;
        backTag.append(pTag);

        ctaTag = document.createElement(elem.ctaTag);
        ctaTag.classList = elem.ctaClass;
        backTag.append(ctaTag);

        btnTag = document.createElement(elem.btnTag);
        btnTag.classList = elem.btnClass;
        btnTag.id = elem.btnId;
        btnTag.type = elem.btnType;
        btnTag.textContent = "Mostra di meno";
        btnTag.addEventListener("click", flipCard.bind(undefined, divTag));
        ctaTag.append(btnTag);
    }
}

//crea la card su dove mangiare
//gli passo il div che contiene le chip
function creaCardMangiare(divTag) {
    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 mb-9 justify-content-center justify-content-md-between";
    rowTag.id = "row-aosta";
    rowTag.name = "dove-mangiare";
    divTag.after(rowTag);

    let pTag = document.createElement("p");
    pTag.classList = "text-primary fs-3 text-center text-md-start text-uppercase fw-semibold mb-5 px-0 w-100";
    pTag.textContent = "Dove mangiare";
    rowTag.append(pTag);

    let mangiareObj = [{
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-3 px-0 d-flex flex-column",
            divName: "Osteria dell'Oca",
            frontTag: "div",
            frontClass: "position-absolute front-card", 
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/osteria-oca.jpg",
            pTag: "Osteria dell'Oca",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div",
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0 gap-2 gap-md-3",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-outline-secondary flex-fill flex-lg-grow-0",
            btnText: "Mostra di più",
            btnId: "btn-osteria-oca",
            aTag: "a",
            aHref: "https://www.ristoranteosteriadelloca.com/",
            aTarget: "_blank",
            aClass: "btn btn-secondary flex-fill flex-lg-grow-0",
            aText: "Visita il sito",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            iClass1: "fa-regular fa-motorcycle",
            iText1: "Consegna a domicilio",
            iClass2: "bi bi-wifi",
            iText2: "WiFi gratuito",
            iClass3: "fa-regular fa-wheelchair-move",
            iText3: "Accessibile in sedia a rotelle",
            iClass4: "fa-regular fa-paw",
            iText4: "Animali consentiti",
            iClass5: "bi bi-telephone",
            iText5: " 0165 231419",
            iClass6: "bi bi-geo-alt",
            iText6: "Via Édouard Aubert 15, Aosta",
        },
        {
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-3 px-0 d-flex flex-column",
            divName: "Trattoria Praetoria",
            frontTag: "div",
            frontClass: "position-absolute front-card", 
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/trattoria-pretoria.jpg",
            pTag: "Trattoria Praetoria",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div",
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0 gap-2 gap-md-3",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-outline-secondary flex-fill flex-lg-grow-0",
            btnText: "Mostra di più",
            btnId: "btn-trattoria-pretoria",
            aTag: "a",
            aHref: "https://www.trattoriapraetoria.it/",
            aTarget: "_blank",
            aClass: "btn btn-secondary flex-fill flex-lg-grow-0",
            aText: "Visita il sito",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            iClass1: "fa-regular fa-motorcycle",
            iText1: "Consegna a domicilio",
            iClass2: "bi bi-wifi",
            iText2: "WiFi gratuito",
            iClass3: "fa-regular fa-wheelchair-move",
            iText3: "Accessibile in sedia a rotelle",
            iClass4: "fa-regular fa-leaf",
            iText4: "Prodotti per vegani",
            iClass5: "bi bi-telephone",
            iText5: "347 295 1337",
            iClass6: "bi bi-geo-alt",
            iText6: "Via Sant'Anselmo 9, Aosta AO",
        },
        {
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-0 mb-md-3 px-0 d-flex flex-column",
            frontTag: "div",
            frontClass: "position-absolute front-card", 
            divName: "Hostaria del Calvino",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/hostaria-calvino.jpg",
            pTag: "Hostaria del Calvino",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div",
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0 gap-2 gap-md-3",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-outline-secondary flex-fill flex-lg-grow-0",
            btnText: "Mostra di più",
            btnId: "btn-hostaria-calvino",
            aTag: "a",
            aHref: "https://hostariadelcalvino.com/",
            aTarget: "_blank",
            aClass: "btn btn-secondary flex-fill flex-lg-grow-0",
            aText: "Visita il sito",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            iClass1: "fa-regular fa-motorcycle",
            iText1: "Consegna a domicilio",
            iClass2: "bi bi-wifi",
            iText2: "WiFi gratuito",
            iClass3: "fa-regular fa-bowl-food",
            iText3: "Cibo tradizionale",
            iClass4: "fa-regular fa-leaf d-none d-sm-block",
            iText4: "Prodotti per vegani",
            iClass5: "bi bi-telephone",
            iText5: "349 705 1804",
            iClass6: "bi bi-geo-alt",
            iText6: "Via Croix de Ville 24, Aosta",
        },
    ]; 

    for(let elem of mangiareObj) {
        // rowTag.classList.remove("justify-content-md-between");
        // rowTag.classList.add("justify-content-md-start");
        rowTag.classList.add("gap-5");

        divTag = document.createElement(elem.divTag);
        divTag.classList = elem.divClass;
        divTag.setAttribute("data-nome",elem.divName);
        rowTag.append(divTag);

        let frontTag = document.createElement(elem.frontTag);
        frontTag.classList = "position-absolute front-card d-flex flex-column h-100";
        divTag.append(frontTag);

        let imgTag = document.createElement(elem.imgTag);
        imgTag.classList = elem.imgClass;
        imgTag.src = elem.imgSrc;
        frontTag.append(imgTag);

        let pTag = document.createElement("p");
        pTag.textContent = elem.pTag;
        pTag.classList = elem.pClass;
        frontTag.append(pTag);

        let ctaTag = document.createElement(elem.ctaTag);
        ctaTag.classList = elem.ctaClass;
        frontTag.append(ctaTag);

        let btnTag = document.createElement(elem.btnTag);
        btnTag.classList = elem.btnClass;
        btnTag.id = elem.btnId;
        btnTag.type = elem.btnType;
        btnTag.textContent = elem.btnText;
        btnTag.addEventListener("click", flipCard.bind(undefined, divTag));
        ctaTag.append(btnTag);

        let aTag = document.createElement(elem.aTag);
        aTag.href = elem.aHref;
        aTag.setAttribute("target",elem.aTarget);
        aTag.textContent = elem.aText;
        aTag.classList = elem.aClass;
        ctaTag.append(aTag);

        let backTag = document.createElement(elem.backTag);
        backTag.classList = "position-absolute back-card bg-primary text-secondary d-flex flex-column h-100 p-3 justify-content-center flex-wrap";
        divTag.append(backTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.pTag;
        pTag.classList = elem.pClass;
        backTag.append(pTag);

        let iTag = document.createElement("i");
        iTag.classList = elem.iClass1;
        backTag.append(iTag);
        
        pTag = document.createElement("p");
        pTag.textContent = elem.iText1
        iTag.append(pTag);

        iTag = document.createElement("i");
        iTag.classList = elem.iClass2;
        backTag.append(iTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.iText2;
        iTag.append(pTag);

        iTag = document.createElement("i");
        iTag.classList = elem.iClass3;
        backTag.append(iTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.iText3;
        iTag.append(pTag);

        iTag = document.createElement("i");
        iTag.classList = elem.iClass4;
        backTag.append(iTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.iText4;
        iTag.append(pTag);

        iTag = document.createElement("i");
        iTag.classList = elem.iClass5;
        backTag.append(iTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.iText5;
        iTag.append(pTag);

        iTag = document.createElement("i");
        iTag.classList = elem.iClass6;
        backTag.append(iTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.iText6;
        iTag.append(pTag);

        ctaTag = document.createElement(elem.ctaTag);
        ctaTag.classList = elem.ctaClass + " flex-wrap flex-sm-nowrap";
        backTag.append(ctaTag);

        btnTag = document.createElement(elem.btnTag);
        btnTag.classList = elem.btnClass;
        btnTag.id = elem.btnId;
        btnTag.type = elem.btnType;
        btnTag.textContent = "Mostra di meno";
        btnTag.addEventListener("click", flipCard.bind(undefined, divTag));
        ctaTag.append(btnTag);

        aTag = document.createElement(elem.aTag);
        aTag.href = elem.aHref;
        aTag.setAttribute("target",elem.aTarget);
        aTag.textContent = elem.aText;
        aTag.classList = elem.aClass;
        ctaTag.append(aTag);
    }
}

//crea la card su dove alloggiare
//gli passo il div che contiene le chip
function creaCardAlloggiare(divTag) {
    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 mb-9 justify-content-center justify-content-md-between";
    rowTag.id = "row-aosta";
    rowTag.name = "dove-alloggiare";
    divTag.after(rowTag);

    let pTag = document.createElement("p");
    pTag.classList = "text-primary fs-3 text-center text-md-start text-uppercase fw-semibold mb-3 ps-0 w-100";
    pTag.textContent = "Dove alloggiare";
    rowTag.append(pTag);

    let mangiareObj = [{
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-3 px-0 d-flex flex-column",
            divName: "Hotel Diana Jardin & Spa",
            frontTag: "div",
            frontClass: "position-absolute front-card", 
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/hotel-diana.jpg",
            pTag: "Hotel Diana Jardin",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div",
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0 gap-2 gap-md-3",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-outline-secondary flex-fill flex-lg-grow-0",
            btnText: "Mostra di più",
            btnId: "btn-hotel-diana",
            aTag: "a",
            aHref: "https://www.hoteldianaaosta.com/",
            aTarget: "_blank",
            aClass: "btn btn-secondary flex-fill flex-lg-grow-0",
            aText: "Visita il sito",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            iClass1: "bi bi-star",
            iText1: "Hotel a 3 stelle",
            iClass2: "bi bi-wifi d-none",
            iText2: "WiFi gratuito d-none",
            iClass3: "bi bi-p-square d-none d-sm-block",
            iText3: "Parcheggio gratuito",
            iClass4: "bi bi-tv d-none d-sm-block",
            iText4: "Smart TV",
            iClass5: "bi bi-telephone",
            iText5: "0165 53120",
            iClass6: "bi bi-geo-alt",
            iText6: "Via Saint Bénin 1, Aosta",
        },
        {
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-0 mb-md-3 px-0 d-flex flex-column",
            frontTag: "div",
            frontClass: "position-absolute front-card", 
            divName: "Express Hotel Aosta",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/hotel-express.jpg",
            pTag: "Express Hotel Aosta",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div",
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0 gap-2 gap-md-3",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-outline-secondary flex-fill flex-lg-grow-0",
            btnText: "Mostra di più",
            btnId: "btn-hotel-express",
            aTag: "a",
            aHref: "https://www.hotelexpressaosta.it/",
            aTarget: "_blank",
            aClass: "btn btn-secondary flex-fill flex-lg-grow-0",
            aText: "Visita il sito",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            iClass1: "bi bi-star",
            iText1: "Hotel a 3 stelle",
            iClass2: "bi bi-wifi d-none",
            iText2: "WiFi gratuito d-none",
            iClass3: "bi bi-p-square d-none d-sm-block",
            iText3: "Parcheggio gratuito",
            iClass4: "bi bi-snow",
            iText4: "Area condizionata",
            iClass5: "bi bi-telephone",
            iText5: "0165 45723",
            iClass6: "bi bi-geo-alt",
            iText6: "Località Autoporto 33, Aosta",
        },
        {
            divTag: "div",
            divClass: "position-relative card-aosta col-11 col-md-6 col-lg-4 mb-0 mb-md-3 px-0 d-flex flex-column",
            divName: "Hotel Monte Emilius",
            frontTag: "div",
            frontClass: "position-absolute front-card", 
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/hotel-monte-emilius.jpg",
            pTag: "Hotel Monte Emilius",
            pClass: "fs-6 text-uppercase text-secondary bg-primary w-100 p-3 fw-semibold mb-0",
            ctaTag: "div",
            ctaClass: "d-flex justify-content-start bg-primary p-3 pt-0 gap-2 gap-md-3",
            btnTag: "button",
            btnType: "button",
            btnClass: "btn btn-outline-secondary flex-fill flex-lg-grow-0",
            btnText: "Mostra di più",
            btnId: "btn-hotel-monte-emilius",
            aTag: "a",
            aHref: "https://hotelmonteemilius.com/",
            aTarget: "_blank",
            aClass: "btn btn-secondary flex-fill flex-lg-grow-0",
            aText: "Visita il sito",
            backTag: "div",
            backClass: "position-absolute back-card bg-primary text-secondary d-flex justify-content-between flex-wrap",
            iClass1: "bi bi-star",
            iText1: "Hotel a 3 stelle",
            iClass2: "bi bi-wifi",
            iText2: "WiFi gratuito d-none",
            iClass3: "bi bi-p-square d-none",
            iText3: "Parcheggio gratuito",
            iClass4: "bi bi-lock d-none d-sm-block",
            iText4: "Cassaforte",
            iClass5: "bi bi-telephone",
            iText5: "0165 32090",
            iClass6: "bi bi-geo-alt",
            iText6: "Fraz. Capoluogo 182, Aosta",
        },
    ]; 

    for(let elem of mangiareObj) {
        // rowTag.classList.remove("justify-content-md-between");
        // rowTag.classList.add("justify-content-md-start");
        rowTag.classList.add("gap-5");

        divTag = document.createElement(elem.divTag);
        divTag.classList = elem.divClass;
        divTag.setAttribute("data-nome",elem.divName);
        rowTag.append(divTag);

        let frontTag = document.createElement(elem.frontTag);
        frontTag.classList = "position-absolute front-card d-flex flex-column h-100";
        divTag.append(frontTag);

        let imgTag = document.createElement(elem.imgTag);
        imgTag.classList = elem.imgClass;
        imgTag.src = elem.imgSrc;
        frontTag.append(imgTag);

        let pTag = document.createElement("p");
        pTag.textContent = elem.pTag;
        pTag.classList = elem.pClass;
        frontTag.append(pTag);

        let ctaTag = document.createElement(elem.ctaTag);
        ctaTag.classList = elem.ctaClass;
        frontTag.append(ctaTag);

        let btnTag = document.createElement(elem.btnTag);
        btnTag.classList = elem.btnClass;
        btnTag.id = elem.btnId;
        btnTag.type = elem.btnType;
        btnTag.addEventListener("click", flipCard.bind(undefined, divTag));
        btnTag.textContent = elem.btnText;
        ctaTag.append(btnTag);

        let aTag = document.createElement(elem.aTag);
        aTag.href = elem.aHref;
        aTag.setAttribute("target",elem.aTarget);
        aTag.textContent = elem.aText;
        aTag.classList = elem.aClass;
        ctaTag.append(aTag);

        let backTag = document.createElement(elem.backTag);
        backTag.classList = "position-absolute back-card bg-primary text-secondary d-flex flex-column h-100 p-3 justify-content-center flex-wrap";
        divTag.append(backTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.pTag;
        pTag.classList = elem.pClass;
        backTag.append(pTag);

        let iTag = document.createElement("i");
        iTag.classList = elem.iClass1;
        backTag.append(iTag);
        
        pTag = document.createElement("p");
        pTag.textContent = elem.iText1
        iTag.append(pTag);

        iTag = document.createElement("i");
        iTag.classList = elem.iClass2;
        backTag.append(iTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.iText2;
        iTag.append(pTag);

        iTag = document.createElement("i");
        iTag.classList = elem.iClass3;
        backTag.append(iTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.iText3;
        iTag.append(pTag);

        iTag = document.createElement("i");
        iTag.classList = elem.iClass4;
        backTag.append(iTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.iText4;
        iTag.append(pTag);

        iTag = document.createElement("i");
        iTag.classList = elem.iClass5;
        backTag.append(iTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.iText5;
        iTag.append(pTag);

        iTag = document.createElement("i");
        iTag.classList = elem.iClass6;
        backTag.append(iTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.iText6;
        iTag.append(pTag);

        ctaTag = document.createElement(elem.ctaTag);
        ctaTag.classList = elem.ctaClass + " flex-wrap flex-sm-nowrap";
        backTag.append(ctaTag);

        btnTag = document.createElement(elem.btnTag);
        btnTag.classList = elem.btnClass;
        btnTag.id = elem.btnId;
        btnTag.type = elem.btnType;
        btnTag.textContent = "Mostra di meno";
        btnTag.addEventListener("click", flipCard.bind(undefined, divTag));
        ctaTag.append(btnTag);

        aTag = document.createElement(elem.aTag);
        aTag.href = elem.aHref;
        aTag.setAttribute("target",elem.aTarget);
        aTag.textContent = elem.aText;
        aTag.classList = elem.aClass;
        ctaTag.append(aTag);
    }
}

/* -------------------------------------------- */
/* Funzioni della pagina sulla pagina storia */
/* -------------------------------------------- */

//funzione sulla creazione della pagina storia
function creaStoria() {
    let footerTag = document.querySelector("footer");

    let sectionTag = document.createElement("section");
    sectionTag.classList = "container-fluid px-0 mt-9";
    footerTag.before(sectionTag);

    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0";
    sectionTag.append(rowTag);

    let obj = [
        {
            containerTag: "div",
            containerClass: "container-fluid px-0",
            rowTag: "div",
            rowClass: "container px-md-0 d-flex flex-wrap justify-content-lg-between",
            rowId: "passato",
            divTag: "div",
            divClass: "col-12 col-lg-6 order-0 mb-6 mb-lg-0",
            imgTag: "img",
            imgSrc: "img/idea.jpg",
            divClassP: "col-12 col-lg-6 order-1 mb-9",
            headText: "L' idea di creare dei mercatini",
            headClass: "fw-semibold fs-5 text-primary text-uppercase mt-lg-3",
            text1: "Natale ad Aosta è nato nel 2008 e l'idea era quella di creare un luogo magico che celebrasse il periodo delle festività con un'atmosfera unica, ispirandosi ai celebri mercatini del Nord Europa, ma arricchita dall' identità valdostana.",
            text2: "Gli obiettivi principali fin dall' inizio sono stati chiari: valorizzare le eccellenze artigianali e gastronomiche del territorio, promuovere la città come destinazione turistica invernale e creare uno spazio di condivisione dove residenti e visitatori potessero immergersi nello spirito natalizio.",
            text3: "L'area dei mercatini è contenuta in una cornice suggestiva nel cuore della città, tra le antiche mura romane e le vie storiche, per rendere ogni visita un' esperienza indimenticabile.",
        },
        {
            containerTag: "div",
            containerClass: "container-fluid px-0 bg-primary mb-9",
            rowTag: "div",
            rowClass: "container px-md-0 d-flex bg-primary text-secondary py-7 flex-wrap justify-content-lg-between",
            rowId: "presente",
            divTag: "div",
            divClass: "col-12 col-lg-6 order-0 order-lg-1 mb-6 mb-lg-0",
            imgTag: "img",
            imgSrc: "img/mercatini-presente.jpg",
            divClassP: "col-12 col-lg-6 order-1 order-lg-0",
            headText: "Il presente",
            headClass: "fw-semibold fs-5 text-uppercase mt-lg-3",
            text1: "I Mercatini di Natale di Aosta rappresentano oggi uno degli eventi più attesi e amati dell' anno nella regione. Giunti alla loro sedicesima edizione, si sono affermati come un appuntamento imperdibile per residenti e turisti, attirando ogni anno migliaia di visitatori.",
            text2: "Tra le antiche mura del Teatro Romano, le bancarelle addobbate a festa offrono prodotti tipici, artigianato locale e prelibatezze gastronomiche, regalando a ogni ospite un' esperienza autentica e coinvolgente.",
            text3: "Questa manifestazione è diventata un simbolo di convivialità e tradizione, unendo lo spirito natalizio all' unicità culturale della Valle d' Aosta. Il richiamo del mercatino è amplificato da una serie di eventi collaterali, come spettacoli, concerti e laboratori per i più piccoli, che contribuiscono a rendere l' atmosfera ancora più speciale.",
        },
        {
            containerTag: "div",
            containerClass: "container-fluid px-0 mb-9",
            rowTag: "div",
            rowClass: "container px-md-0 d-flex flex-wrap justify-content-lg-between",
            rowId: "futuro",
            divTag: "div",
            divClass: "col-12 col-lg-6 order-0 mb-6 mb-lg-0",
            imgTag: "img",
            imgSrc: "img/futuro.jpg",
            divClassP: "col-12 col-lg-6 order-1",
            headText: "gli obiettivi futuri",
            headClass: "fw-semibold fs-5 text-primary text-uppercase mt-lg-3",
            text1: "Uno degli obiettivi principali è quello di rafforzare la sostenibilità dell' evento, adottando pratiche eco-friendly, come l' eliminazione della plastica monouso e l' installazione di luci a basso consumo energetico, per far sì che i mercatini siano un esempio di responsabilità ambientale.",
            text2: "L'attenzione è già rivolta al 2028, un anno cruciale in cui si celebrerà il 20° anniversario dell' evento. Per questa occasione speciale, gli organizzatori desiderano creare un' edizione memorabile, che includa collaborazioni internazionali, esposizioni tematiche uniche e un allestimento scenografico spettacolare.",
            text3: "L'obiettivo ultimo è quello di consolidare i Mercatini di Natale di Aosta come uno degli appuntamenti natalizi più amati d' Europa, capaci di attrarre un pubblico sempre più vasto e di lasciare un segno indelebile nel cuore di ogni visitatore.",
        },
    ];

    for(let elem of obj) {
        let divTag = document.createElement(elem.containerTag);
        divTag.classList = elem.containerClass;
        sectionTag.append(divTag);

        let rowTag = document.createElement(elem.rowTag);
        rowTag.classList = elem.rowClass;
        rowTag.id = elem.rowId;
        divTag.append(rowTag);

        divTag = document.createElement(elem.divTag);
        divTag.classList = elem.divClass;
        rowTag.append(divTag);

        let imgTag = document.createElement(elem.imgTag);
        imgTag.src = elem.imgSrc;
        imgTag.classList = "w-100 object-fit-cover rounded-3";
        divTag.append(imgTag);

        divTag = document.createElement(elem.divTag);
        divTag.classList = elem.divClassP;
        rowTag.append(divTag);

        let pTag = document.createElement("p");
        pTag.classList = elem.headClass;
        pTag.textContent = elem.headText;
        divTag.append(pTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.text1;
        divTag.append(pTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.text2;
        divTag.append(pTag);

        pTag = document.createElement("p");
        pTag.textContent = elem.text3;
        pTag.classList = "mb-0 mb-xl-2"
        divTag.append(pTag);
    }
}

/* -------------------------------------------- */
/* Funzioni della pagina sulla pagina contatti */
/* -------------------------------------------- */

//crea la pagina del form di contatto
function creaContatti() {
    let footer = document.querySelector("footer");

    let sectionTag = document.createElement("section");
    sectionTag.classList = "container px-md-0 mb-7";
    sectionTag.id = "section-contatti";
    footer.before(sectionTag);

    let pTag = document.createElement("p");
    pTag.classList = "text-primary fs-3 text-center text-md-start text-uppercase fw-semibold mb-6";
    pTag.textContent = "Hai dei dubbi? Contattaci";
    sectionTag.append(pTag); 

    let formTag = document.createElement("form");
    formTag.action = "#";
    formTag.method = "post";
    formTag.id = "form-contatti";
    sectionTag.append(formTag);

    let inputObj = [
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0",
            rowId: "contatti-nome",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Nome",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "Marco",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0",
            rowId: "contatti-cognome",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Cognome",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "Polo",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0",
            rowId: "contatti-email",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Email",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "email@example.com",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0",
            rowId: "contatti-telefono",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Numero di telefono",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "3396744316",
        },
        {
            rowTag: "div",
            rowClass: "col-12 px-0",
            rowId: "contatti-messaggio",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Messaggio",
            inputTag: "textarea",
            inputClass: "form-control pb-8 rounded-3",
            inputPlaceholder: "Scrivi qui",
        },
        {
            rowTag: "div",
            rowClass: "col-12 px-0 form-check",
            rowId: "contatti-check",
            labelTag: "label",
            labelClass: "form-check-label ms-2",
            labelFor: "inlineFormCheck",
            labelText: "Acconsento la ",
            aTag: "a",
            aHref: "#",
            aText: "privacy policy.",
            aClass: "btn-link cursor-pointer",
            inputTag: "input",
            inputType: "checkbox",
            inputClass: "form-check-input border-dark ms-1",
            inputId: "inlineFormCheck",

        },
    ];

    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 gap-2 justify-content-between";
    formTag.append(rowTag);

    for(let elem of inputObj) {
        let divTag = document.createElement(elem.rowTag);
        divTag.classList = elem.rowClass + " position-relative pb-4";
        divTag.id = elem.rowId;
        rowTag.append(divTag);

        let labelTag = document.createElement(elem.labelTag);
        labelTag.classList = elem.labelClass;
        labelTag.textContent = elem.labelText;
        labelTag.htmlFor = elem.labelFor;
        divTag.append(labelTag);

        let aTag = document.createElement(elem.aTag);
        aTag.textContent = elem.aText;
        aTag.Href = elem.aHref;
        aTag.classList = elem.aClass;
        labelTag.append(aTag);

        let inputTag = document.createElement(elem.inputTag);
        inputTag.classList = elem.inputClass;
        inputTag.placeholder = elem.inputPlaceholder;
        inputTag.type = elem.inputType;
        inputTag.id = elem.inputId;
        divTag.append(inputTag);
        
        let pTag = document.createElement("p");
        pTag.classList = "mb-0 position-absolute bottom-0 start-0";
        divTag.append(pTag);

        //assegno ad ogni campo la funzione di controllo
        if(elem.rowId == "contatti-nome") {
            inputTag.addEventListener("input", controlloNomeContatti);
        } else if(elem.rowId == "contatti-cognome") {
            inputTag.addEventListener("input", controlloCognomeContatti);
        } else if(elem.rowId == "contatti-email") {
            inputTag.addEventListener("input", controlloEmailContatti);
        } else if(elem.rowId == "contatti-telefono") {
            inputTag.addEventListener("input", controlloTelefonoContatti);
        } else if(elem.rowId == "contatti-check") {
            inputTag.addEventListener("change", controlloCheckContatti);
        } else if(elem.rowId == "contatti-messaggio") {
            inputTag.addEventListener("input", controlloMessaggioContatti);
        }
    }

    let ctaTag = document.createElement("div");
    ctaTag.classList = "d-flex gap-3 mt-1 position-relative pb-5";
    ctaTag.id = "contatti-cta";
    formTag.append(ctaTag);

    btnTag = document.createElement("button");
    btnTag.type = "reset";
    btnTag.textContent = "Svuota";
    btnTag.classList = "btn btn-outline-primary flex-fill flex-sm-grow-0";
    ctaTag.append(btnTag);

    btnTag = document.createElement("button");
    btnTag.type = "button";
    btnTag.textContent = "Invia";
    btnTag.classList = "btn btn-primary flex-fill flex-sm-grow-0";
    btnTag.addEventListener("click", controlloContatti);
    ctaTag.append(btnTag);

    pTag = document.createElement("p");
    pTag.classList = "mb-0 w-100 position-absolute bottom-0 start-0";
    ctaTag.append(pTag);
}

//controllo nome
function controlloNomeContatti() {
    let divTag = document.querySelector("#contatti-nome");
    let inputTag = document.querySelector("#contatti-nome input");
    let nomeFlag = false;
    let nomeRegex = /^[a-zA-z][a-zA-z]+[a-zA-z]$/
    let pCheck = document.querySelector("#contatti-nome p");

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(nomeRegex.test(inputTag.value.trim())) {
        nomeFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Nome non valido";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return nomeFlag;
}

//controllo cognome
function controlloCognomeContatti() {
    let divTag = document.querySelector("#contatti-cognome");
    let inputTag = document.querySelector("#contatti-cognome input");
    let cognomeFlag = false;
    let cognomeRegex = /^[a-zA-z][a-zA-z]+[a-zA-z]$/
    let pCheck = document.querySelector("#contatti-cognome p");

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(cognomeRegex.test(inputTag.value.trim())) {
        cognomeFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Cognome non valido";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return cognomeFlag;
}

//controllo email
function controlloEmailContatti() {
    let divTag = document.querySelector("#contatti-email");
    let inputTag = document.querySelector("#contatti-email input");
    let emailFlag = false;
    let emailRegex = /^[a-zA-z][a-zA-z0-9]+[@]{1}[a-zA-Z]{2,}[.]{1}[a-zA-Z]+[a-zA-Z]$/;
    let pCheck = document.querySelector("#contatti-email p");

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(emailRegex.test(inputTag.value.trim())) {
        emailFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Email non valida";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return emailFlag;
}

//controllo telefono
function controlloTelefonoContatti() {
    let inputTag = document.querySelector("#contatti-telefono input");
    let telefonoFlag = false;
    let telefonoRegex = /^[0-9][0-9]{8}[0-9]$/;
    let pCheck = document.querySelector("#contatti-telefono p");

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(telefonoRegex.test(inputTag.value.trim())) {
        telefonoFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Telefono non valido";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return telefonoFlag;
}

//controllo check sulla privacy
function controlloCheckContatti() {
    let inputTag = document.querySelectorAll("#contatti-check input:checked");
    let checkFlag = false;
    let pCheck = document.querySelector("#contatti-check p");

    if(inputTag.length > 0) {
        checkFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
    } else {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
    }

    return checkFlag;
}

//controllo sulla textarea
function controlloMessaggioContatti() {
    let inputTag = document.querySelector("#contatti-messaggio textarea");
    let messaggioFlag = false;
    let pCheck = document.querySelector("#contatti-messaggio p");

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else {
        messaggioFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } 

    return messaggioFlag;
}

//controllo generale se tutti i controlli hanno dato esito positivo
function controlloContatti() {
    let pCheck = document.querySelector("#contatti-cta p");

    if(controlloNomeContatti() && controlloCognomeContatti() && controlloEmailContatti() && controlloMessaggioContatti() && controlloCheckContatti() && controlloTelefonoContatti())
    {
        pCheck.textContent = "Messaggio inviato correttamente";
        pCheck.classList.add("text-success");
        pCheck.classList.remove("text-danger");
    } else {
        pCheck.textContent = "Inserisci correttamente i tuoi dati";
        pCheck.classList.remove("text-success");
        pCheck.classList.add("text-danger");
        controlloCognomeContatti();
        controlloNomeContatti();
        controlloEmailContatti();
        controlloMessaggioContatti();
        controlloCheckContatti();
        controlloTelefonoContatti();
    }    
}

//aggiunta mappa responsive alla pagina contatti
function creaMappa() {
    let banner = document.querySelector("#section-contatti");

    let sectionTag = document.createElement("section");
    sectionTag.classList = "container px-md-0 mb-9";
    banner.after(sectionTag);

    let pTag = document.createElement("p");
    pTag.classList = "text-primary fs-3 text-center text-md-start text-uppercase fw-semibold mb-6";
    pTag.textContent = "Puoi trovarci qui";
    sectionTag.append(pTag);

    let iFrame = document.createElement("iframe");
    iFrame.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2338.70138369334!2d7.317708575494721!3d45.737385615170815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478920b092674883%3A0x76cd9ed3cff37fb4!2sPiazza%20%C3%89mile%20Chanoux%2C%2011100%20Aosta%20AO!5e1!3m2!1sit!2sit!4v1733933942756!5m2!1sit!2sit";
    iFrame.allowFullscreen = "true";
    iFrame.loading = "lazy";
    iFrame.classList = "w-100 h-100";
    iFrame.referrerPolicy = "no-referrer-when-downgrade";
    sectionTag.append(iFrame);

}

/* -------------------------------------------- */
/* Funzioni della pagina registrazione,login,recupera password */
/* -------------------------------------------- */

//crea la sezione in sottofondo con l'immagine
//il parametro è un oggetto con tutte le caratteristiche dell'immagine
function creaSfondo(sfondoObj) {
    let headerTag = document.querySelector("header");
    headerTag.remove();

    let footerTag = document.querySelector("footer");
    footerTag.remove();

    let sectionTag = document.createElement(sfondoObj.sectionTag);
    sectionTag.classList = sfondoObj.sectionClass + " modulo-container";
    sectionTag.id = sfondoObj.sectionId;
    document.body.prepend(sectionTag);

    let imgTag = document.createElement(sfondoObj.imgTag);
    imgTag.classList = sfondoObj.imgClass;
    imgTag.src = sfondoObj.imgSrc;
    sectionTag.append(imgTag);
}

//mostra o no la password nell'input
function mostraPassword() {
    let btnTag = document.querySelector("#passwordToggle");
    let inputTag = document.querySelector("#inputToggler");
    
    if (inputTag.type === 'password') {
        inputTag.type = 'text';
        btnTag.classList.remove('bi-eye');
        btnTag.classList.add('bi-eye-slash');
      } else {
        inputTag.type = 'password';
        btnTag.classList.remove('bi-eye-slash');
        btnTag.classList.add('bi-eye');
      }
}

//crea la pagina dell'accesso
// Parametro: contiene l'oggetto con tutti i campi che verranno creati
function creaAccesso(oggetto) {
    let paginaCorrente = document.location.pathname.split("/").pop();
    let sectionTag = document.querySelector("section");

    let divTag = document.createElement("div");
    divTag.classList = "modulo position-absolute top-0 start-0 bg-secondary z-1 rounded-3";
    sectionTag.append(divTag);

    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 p-3 p-md-5";
    divTag.append(rowTag) 

    let aTag = document.createElement("a");
    aTag.classList = "btn btn-link text-primary text-start cursor-pointer pb-0 mb-5 px-0";
    /* aTag.href = "javascript: history.go(-1)";
    aTag.textContent = "Torna indietro"; */
    aTag.href = "index.html";
    aTag.textContent = "Torna alla home";
    rowTag.append(aTag);

    let pTag = document.createElement("p");
    pTag.classList = "text-primary fs-3 text-start text-uppercase fw-semibold mb-6 px-0";
    rowTag.append(pTag);
    
    if(paginaCorrente == "accedi.html") {
        pTag.textContent = "Accedi a natale ad aosta";
    } else if(paginaCorrente == "registrati.html") {
        pTag.textContent = "Registrati a natale ad aosta";
    } else if(paginaCorrente == "recupera.html") {
        pTag.textContent = "Recupera la password";
    }

    let formTag = document.createElement("form");
    formTag.classList = "w-100 px-0";
    formTag.action = "#";
    formTag.method = "post";
    rowTag.append(formTag);

    rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 gap-2 justify-content-between";
    formTag.append(rowTag);

    for(let elem of oggetto) {
        let divTag = document.createElement(elem.rowTag);
        divTag.classList = elem.rowClass + " position-relative pb-4";
        divTag.id = elem.rowId;
        rowTag.append(divTag);

        let labelTag = document.createElement(elem.labelTag);
        labelTag.classList = elem.labelClass;
        labelTag.textContent = elem.labelText;
        labelTag.htmlFor = elem.labelFor;
        divTag.append(labelTag);

        let aTag = document.createElement(elem.aTag);
        aTag.textContent = elem.aText;
        aTag.Href = elem.aHref;
        aTag.classList = elem.aClass;
        labelTag.append(aTag);

        let inputTag = document.createElement(elem.inputTag);
        if(elem.inputTag == "input") {
            inputTag.classList = elem.inputClass;
            inputTag.placeholder = elem.inputPlaceholder;
            inputTag.type = elem.inputType;
            inputTag.id = elem.inputId;
            divTag.append(inputTag);

            if(elem.inputType == "password") {
                let btnTag = document.createElement("button");
                btnTag.type = "button";
                btnTag.classList = "btn text-dark bi bi-eye position-absolute end-0 top-30 fs-6";
                btnTag.id = "passwordToggle";
                btnTag.addEventListener("click", mostraPassword);
                inputTag.after(btnTag);
            }
        } else {
            inputTag.classList = elem.inputClass;
            inputTag.placeholder = elem.inputPlaceholder;
            divTag.append(inputTag);

            let optionTag = document.createElement(elem.optionTag);
            optionTag.setAttribute("selected", "");
            optionTag.textContent = elem.optionTag1;
            inputTag.append(optionTag);

            optionTag = document.createElement(elem.optionTag);
            optionTag.textContent = elem.optionTag2;
            inputTag.append(optionTag);
    
            optionTag = document.createElement(elem.optionTag);
            optionTag.textContent = elem.optionTag3;
            inputTag.append(optionTag);

            optionTag = document.createElement(elem.optionTag);
            optionTag.textContent = elem.optionTag4;
            inputTag.append(optionTag);
        }
        
        let pTag = document.createElement("p");
        pTag.classList = "mb-0 position-absolute bottom-0 start-0";
        divTag.append(pTag);

        //Assegnazione evento per ogni input dell'accesso
        if(elem.rowId == "accedi-username") {
            inputTag.addEventListener("input", controlloUsername.bind(undefined, elem.rowId));
        } else if(elem.rowId == "accedi-password") {
            inputTag.addEventListener("input", controlloPassword.bind(undefined, elem.rowId));
        } else if(elem.rowId == "accedi-check") {
            inputTag.addEventListener("change", controlloCheck.bind(undefined, elem.rowId));
        } 

        //Assegnazione evento per ogni input della registrazione
        if(elem.rowId == "registrati-email") {
            inputTag.addEventListener("input", controlloEmail.bind(undefined, elem.rowId));
        } else if(elem.rowId == "registrati-password") {
            inputTag.addEventListener("input", controlloPassword.bind(undefined, elem.rowId));
        } else if(elem.rowId == "registrati-check") {
            inputTag.addEventListener("change", controlloCheck.bind(undefined, elem.rowId));
        } else if(elem.rowId == "registrati-nome") {
            inputTag.addEventListener("input", controlloNome.bind(undefined, elem.rowId));
        } else if(elem.rowId == "registrati-ragione") {
            inputTag.addEventListener("change", controlloRagione.bind(undefined, elem.rowId));
        } else if(elem.rowId == "registrati-attivita") {
            inputTag.addEventListener("input", controlloAttivita.bind(undefined, elem.rowId));
        } else if(elem.rowId == "registrati-username") {
            inputTag.addEventListener("input", controlloUsername.bind(undefined, elem.rowId));
        } else if(elem.rowId == "registrati-provincia") {
            inputTag.addEventListener("change", controlloProvincia.bind(undefined, elem.rowId));
        } else if(elem.rowId == "registrati-citta") {
            inputTag.addEventListener("input", controlloCitta.bind(undefined, elem.rowId));
        } else if(elem.rowId == "registrati-settore") {
            inputTag.addEventListener("change", controlloSettore.bind(undefined, elem.rowId));
        } else if(elem.rowId == "registrati-telefono") {
            inputTag.addEventListener("input", controlloTelefono.bind(undefined, elem.rowId));
        }

        //Assegnazione evento per ogni input del recupero
        if(elem.rowId == "recupera-email") {
            inputTag.addEventListener("input", controlloEmail.bind(undefined, elem.rowId));
        } else if(elem.rowId == "recupera-check") {
            inputTag.addEventListener("change", controlloCheck.bind(undefined, elem.rowId));
        }
    }

    let ctaTag = document.createElement("div");
    ctaTag.classList = "d-flex flex-column mt-1 position-relative pb-5 gap-3";
    formTag.append(ctaTag);

    aTag = document.createElement("a");
    aTag.classList = "btn-link text-primary cursor-pointer w-100";

    aTag = document.createElement("a");
    aTag.classList = "btn-link text-primary cursor-pointer w-100";

    btnTag = document.createElement("button");
    btnTag.type = "button";
    btnTag.classList = "btn btn-primary w-max-content";

    if(paginaCorrente == "accedi.html") {
        ctaTag.id = "accedi-cta";

        aTag.href = "recupera.html";
        aTag.textContent = "Password dimenticata?";
        ctaTag.append(aTag);

        aTag = document.createElement("a");
        aTag.href = "registrati.html";
        aTag.classList = "btn-link text-primary cursor-pointer w-100";
        aTag.textContent = "Non hai un account? Registrati";
        ctaTag.append(aTag);

        btnTag.textContent = "Accedi";
        btnTag.addEventListener("click", controlloAccedi.bind(undefined, ctaTag.id, "accedi"));
        ctaTag.append(btnTag);
    } else if(paginaCorrente == "registrati.html") {
        ctaTag.id = "registrati-cta";

        aTag.href = "accedi.html";
        aTag.textContent = "Hai un account? Accedi";
        ctaTag.append(aTag);

        btnTag.textContent = "Registrati";
        btnTag.addEventListener("click", controlloRegistrati.bind(undefined, ctaTag.id, "registrati"));
        ctaTag.append(btnTag);
    } else if(paginaCorrente == "recupera.html") {
        ctaTag.id = "recupera-cta";

        aTag.href = "accedi.html";
        aTag.textContent = "Torna indietro";
        ctaTag.append(aTag);

        btnTag.textContent = "Recupera password";
        btnTag.addEventListener("click", controlloRecupera.bind(undefined, ctaTag.id, "recupera"));
        ctaTag.append(btnTag);
    }

    pTag = document.createElement("p");
    pTag.classList = "mb-0 w-100 position-absolute bottom-0 start-0";
    ctaTag.append(pTag);
}

//controllo sulla città
//il parametro è l'id della div che contiene il campo input
function controlloCitta(divId) {
    let inputTag = document.querySelector(`#${divId} input`);
    let cittaFlag = false;
    let cittaRegex = /^[a-zA-z][A-Za-zÀ-ÿ\s]+[A-Za-zÀ-ÿ\s]$/
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(cittaRegex.test(inputTag.value.trim())) {
        cittaFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Città non valida";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return {
        first: cittaFlag,
        second: inputTag.value,
    }; 
}

//controllo sull nome
//il parametro è l'id della div che contiene il campo input
function controlloNome(divId) {
    let inputTag = document.querySelector(`#${divId} input`);
    let nomeFlag = false;
    let nomeRegex = /^[a-zA-z][a-zA-z\s]+[a-zA-z]$/
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(nomeRegex.test(inputTag.value.trim())) {
        nomeFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger");
    } else {
        pCheck.textContent = "Nome non valido";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return {
        first: nomeFlag,
        second: inputTag.value,
    }; 
}

//controllo sullo username
//il parametro è l'id della div che contiene il campo input
function controlloUsername(divId) {
    let inputTag = document.querySelector(`#${divId} input`);
    let userFlag = false;
    let userRegex = /^[a-zA-z][a-zA-z0-9]+[a-zA-z0-9]$/
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(userRegex.test(inputTag.value.trim())) {
        userFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Username non valido";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return {
        first: userFlag,
        second: inputTag.value,
    };   
}

//controllo sulla ragione
//il parametro è l'id della div che contiene il campo select
function controlloRagione(divId) {
    let inputTag = document.querySelector(`#${divId} select`);
    let ragioneFlag = false;
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value == "Scegli") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else  {
        ragioneFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } 

    return {
        first:  ragioneFlag,
        second: inputTag.value,
    };   
}

//controllo sul settore
//il parametro è l'id della div che contiene il campo select
function controlloSettore(divId) {
    let inputTag = document.querySelector(`#${divId} select`);
    let settoreFlag = false;
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value == "Scegli") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else  {
        settoreFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } 

    return {
        first:  settoreFlag,
        second: inputTag.value,
    }; 
}

//controllo sull'attività
//il parametro è l'id della div che contiene il campo input
function controlloAttivita(divId) {
    let inputTag = document.querySelector(`#${divId} input`);
    let attivitaFlag = false;
    let attivitaRegex = /^[a-zA-z][a-zA-zÀ-ÿ0-9\s]+[a-zA-z0-9À-ÿ]$/
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(attivitaRegex.test(inputTag.value.trim())) {
        attivitaFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Attività non valida";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return {
      first: attivitaFlag,
      second: inputTag.value,
    }   
}

//controllo sulla password
//il parametro è l'id della div che contiene il campo input
function controlloPassword(divId) {
    let inputTag = document.querySelector(`#${divId} input`);
    let passwordFlag = false;
    let passwordRegex = /^[a-zA-z][a-zA-z0-9]+[a-zA-z0-9]$/
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(passwordRegex.test(inputTag.value.trim())) {
        passwordFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Password non valida";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return {
        first: passwordFlag,
        second: inputTag.value,
    }   
}

//controllo sulla provincia
//il parametro è l'id della div che contiene il campo select
function controlloProvincia(divId) {
    let inputTag = document.querySelector(`#${divId} select`);
    let provinciaFlag = false;
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value == "Scegli") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else  {
        provinciaFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } 

    return {
        first:  provinciaFlag,
        second: inputTag.value,
    }; 
}

//controllo sul telefono
//il parametro è l'id della div che contiene il campo input
function controlloTelefono(divId) {
    let inputTag = document.querySelector(`#${divId} input`);
    let telefonoFlag = false;
    let telefonoRegex = /^[0-9][0-9]{4,}[0-9]$/
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(telefonoRegex.test(inputTag.value.trim())) {
        telefonoFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Telefono non valido";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return {
        first: telefonoFlag,
        second: inputTag.value,
    };   
}

//controllo sull'email
//il parametro è l'id della div che contiene il campo input
function controlloEmail(divId) {
    let inputTag = document.querySelector(`#${divId} input`);
    let emailFlag = false;
    let emailRegex = /^[a-zA-z][a-zA-z0-9]+[@]{1}[a-zA-Z]{2,}[.]{1}[a-zA-Z]+[a-zA-Z]$/;
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(emailRegex.test(inputTag.value.trim())) {
        emailFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Email non valida";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return {
        first: emailFlag,
        second: inputTag.value,
    } 
}

//controllo se la checkbox è stata cliccata
//il parametro è l'id della div che contiene il campo input
function controlloCheck(divId) {
    let inputTag = document.querySelectorAll(`#${divId} input:checked`);
    let checkFlag = false;
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.length > 0) {
        checkFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
    } else {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
    }

    return checkFlag;
}

//controllo sull'accesso
//il parametro è l'id della div che contiene il campo input
//prefix indica se il campo è si trova nella pagina della login, della registrazioneo del recupero della password
function controlloAccedi(divId, prefix) {
    let pCheck = document.querySelector(`#${divId} p`);
    let btnTag = document.querySelector(`#${divId} button`);

    if(controlloUsername(`${prefix}-username`).first && controlloPassword(`${prefix}-password`).first && controlloCheck(`${prefix}-check`)) { //se tutti i campi sono corretti
        if(controlloUsername(`${prefix}-username`).second == sessionStorage.getItem("username") && controlloPassword(`${prefix}-password`).second == sessionStorage.getItem("password")) //se i dati combaciano con quelli inseriti nella registrazione
        {
            sessionStorage.setItem("logged",true); //logged diventa true
            apriModal("Hai effettuato l'accesso", "Vai all' area riservata", "area-riservata.html"); //si apre la modal
            pCheck.textContent = "";
        } else { //se i dati nocombaciano con quelli inseriti nella registrazione
            // controlloUsername(`${prefix}-username`).second.value == "";
            controlloPassword(`${prefix}-password`).second.value == "";
            controlloUsername(`${prefix}-username`);
            controlloPassword(`${prefix}-password`);
            pCheck.textContent = "Email e/o password errati";
            pCheck.classList.remove("text-success");
            pCheck.classList.add("text-danger");
        }
    } else { //se i campi non son corretti
        controlloUsername(`${prefix}-username`);
        controlloPassword(`${prefix}-password`);
        controlloCheck(`${prefix}-check`);
        pCheck.textContent = "Inserisci correttamente i tuoi dati";
        pCheck.classList.remove("text-success");
        pCheck.classList.add("text-danger");
    }

}

//controllo sulla registrazione
//il parametro è l'id della div che contiene il campo input
//prefix indica se il campo è si trova nella pagina della login, della registrazioneo del recupero della password
function controlloRegistrati(divId, prefix) {
    let pCheck = document.querySelector(`#${divId} p`);

    if(controlloNome(`${prefix}-nome`).first && controlloCheck(`${prefix}-check`) && controlloUsername(`${prefix}-username`).first && controlloEmail(`${prefix}-email`).first && controlloCitta(`${prefix}-citta`).first && controlloProvincia(`${prefix}-provincia`).first && controlloTelefono(`${prefix}-telefono`).first && controlloSettore(`${prefix}-settore`).first && controlloPassword(`${prefix}-password`).first && controlloAttivita(`${prefix}-attivita`).first && controlloRagione(`${prefix}-ragione`).first) // se tutti i campi sono stati compilati correttamente
    {
        apriModal("Ti sei registrato con successo", "Esegui l'accesso", "accedi.html"); //apre la modal che porta alla login
        pCheck.textContent = "";
        sessionStorage.setItem("nome", controlloNome(`${prefix}-nome`).second); //registra tutti i dati nella sessione
        sessionStorage.setItem("username", controlloUsername(`${prefix}-username`).second);
        sessionStorage.setItem("email", controlloEmail(`${prefix}-email`).second);
        sessionStorage.setItem("citta", controlloCitta(`${prefix}-citta`).second);
        sessionStorage.setItem("provincia", controlloProvincia(`${prefix}-provincia`).second);
        sessionStorage.setItem("telefono", controlloTelefono(`${prefix}-telefono`).second);
        sessionStorage.setItem("settore", controlloSettore(`${prefix}-settore`).second);
        sessionStorage.setItem("password", controlloPassword(`${prefix}-password`).second);
        sessionStorage.setItem("attivita", controlloAttivita(`${prefix}-attivita`).second);
        sessionStorage.setItem("ragione", controlloRagione(`${prefix}-ragione`).second);
    } else {
        pCheck.textContent = "Inserisci correttamente i tuoi dati";
        pCheck.classList.remove("text-success");
        pCheck.classList.add("text-danger");
        controlloNome(`${prefix}-nome`);
        controlloCheck(`${prefix}-check`);
        controlloUsername(`${prefix}-username`);
        controlloEmail(`${prefix}-email`);
        controlloCitta(`${prefix}-citta`);
        controlloProvincia(`${prefix}-provincia`);
        controlloTelefono(`${prefix}-telefono`);
        controlloSettore(`${prefix}-settore`);
        controlloPassword(`${prefix}-password`);
        controlloAttivita(`${prefix}-attivita`);
        controlloRagione(`${prefix}-ragione`)
    }    
}

//controllo se il codice inserito è un numero di 4 cifre
function controlloPin(divId) {
    let inputTag = document.querySelector(`#${divId} input`);
    let pinFlag = false;
    let pinRegex = /^[0-9][0-9]{2}[0-9]$/
    let pCheck = document.querySelector(`#${divId} p`);

    if(inputTag.value.trim() == "") {
        pCheck.textContent = "Campo obbligatorio";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    } else if(pinRegex.test(inputTag.value.trim())) {
        pinFlag = true;
        pCheck.textContent = "";
        pCheck.classList.remove("text-danger");
        inputTag.classList.remove("border-danger"); 
    } else {
        pCheck.textContent = "Telefono non valido";
        pCheck.classList.add("text-danger");
        inputTag.classList.add("border-danger"); 
    }

    return {
        first: pinFlag,
        second: inputTag.value,
    };
}

//controllo sulla registrazione
//il parametro è l'id della div che contiene il campo input
//prefix indica se il campo è si trova nella pagina della login, della registrazioneo del recupero della password
function controlloRecupera(divId, prefix) {
    let pCheck = document.querySelector(`#${divId} p`);
    let pinTag = document.querySelector("#recupera-pin");


    if(pinTag.classList.contains("d-none")) { //scenario in cui il pin non è ancora arrivato
        if(controlloEmail(`${prefix}-email`).first && controlloCheck(`${prefix}-check`))
        {
            if(controlloEmail(`${prefix}-email`).second == sessionStorage.getItem("email")) {
                apriModal("Ti è stato inviato un pin alla tua mail", "Ricevuto", "");
                pCheck.textContent = "";
                pinTag.addEventListener("input", controlloPin.bind(undefined, pinTag.id));
                pinTag.classList.remove("d-none");
            } else {
                pCheck.textContent = "Email non trovata";
                pCheck.classList.remove("text-success");
                pCheck.classList.add("text-danger");
                controlloEmail(`${prefix}-email`);
                controlloPin(`${prefix}-pin`);
                controlloCheck(`${prefix}-check`);
            }
        } else {
            pCheck.textContent = "Email non trovata";
            pCheck.classList.remove("text-success");
            pCheck.classList.add("text-danger");
            controlloEmail(`${prefix}-email`);
            controlloPin(`${prefix}-pin`);
            controlloCheck(`${prefix}-check`);
        }
    } else { //scenario in cui il pin è arrivato
        if(controlloEmail(`${prefix}-email`).first && controlloCheck(`${prefix}-check`) && controlloPin(`${prefix}-pin`).first) {
            if(controlloEmail(`${prefix}-email`).second == sessionStorage.getItem("email")) {
                apriModal("La password è stata cambiata con successo", "Torna alla login", "accedi.html");
                pinTag.classList.add("d-none");
                pCheck.textContent = "";
            } else {
                pCheck.textContent = "Inserisci correttamente i tuoi dati";
                pCheck.classList.remove("text-success");
                pCheck.classList.add("text-danger");
                controlloCheck(`${prefix}-check`);
                controlloEmail(`${prefix}-email`);
                controlloPin(`${prefix}-pin`);
            }
        } else {
            pCheck.textContent = "Inserisci correttamente i tuoi dati";
            pCheck.classList.remove("text-success");
            pCheck.classList.add("text-danger");
            controlloCheck(`${prefix}-check`);
            controlloEmail(`${prefix}-email`);
            controlloPin(`${prefix}-pin`);
        }
    }
}

//funzione che apre la modal
//headtext è il titolo della modal
//ctaText è il testo della cta
//ctaLink è il link a cui porta la cta
function apriModal(headText, ctaText, ctaLink) {
    let modalTag = document.createElement("div"); //mi creo la modal
    modalTag.classList = "modal fade";
    modalTag.id = "staticBackdrop";
    modalTag.setAttribute("data-bs-backdrop","static");
    modalTag.setAttribute("data-bs-keyboard","false");
    modalTag.setAttribute("tabindex","-1");
    document.body.append(modalTag);

    let divTag = document.createElement("div");
    divTag.classList = "modal-dialog modal-dialog-centered modal-dialog-scrollable mx-3 mx-md-auto rounded-3";
    modalTag.append(divTag);

    let contentTag = document.createElement("div");
    contentTag.classList = "modal-content bg-secondary p-5";
    divTag.append(contentTag);

    divTag = document.createElement("div");
    divTag.classList = "modal-header border-0 mb-6 p-0";
    contentTag.append(divTag);

    let btnTag = document.createElement("button");
    btnTag.type = "button";
    btnTag.classList = "btn-close p-0";
    btnTag.setAttribute("data-bs-dismiss","modal");
    divTag.append(btnTag);

    contentTag = document.createElement("div");
    contentTag.classList = "modal-body p-0";
    divTag.after(contentTag);

    let pTag = document.createElement("p");
    pTag.classList = "fs-5 text-primary w-100 text-uppercase fw-semibold";
    pTag.textContent = headText;
    contentTag.append(pTag);

    if(ctaLink != "") { //se il link della cta non è vuoto, mi crei il pulsante, altrimenti no
        let aTag = document.createElement("a");
        aTag.classList = "btn btn-primary w-max-content d-block mt-5";
        aTag.textContent = ctaText;
        aTag.href = ctaLink;
        contentTag.append(aTag);
    }

    let modal = new bootstrap.Modal(modalTag);
    modal.show();

    modalTag.addEventListener("hidden.bs.modal", () => {
        modalTag.remove();});      
}

/* -------------------------------------------- */
/* Funzioni della pagina area riservara */
/* -------------------------------------------- */

//crea l'area riservata
//oggettoDati è l'oggetto che contiene tutti i dati sulle generalità
//oggettoAttività è l'oggetto che contiene tutti i dati sull'attività 
function creaArea(oggettoDati, oggettoAttivita) {
    let footerTag = document.querySelector("footer");

    let sectionTag = document.createElement("section");
    sectionTag.classList = "container px-md-0 my-7";
    footerTag.before(sectionTag);

    let pTag = document.createElement("p");
    pTag.classList = "fs-3 text-primary fw-semibold text-uppercase mb-6";
    pTag.textContent = "Area riservata";
    sectionTag.append(pTag);

    let rowTag = document.createElement("div");
    rowTag.classList = "row mx-0 gap-5 justify-content-between";
    sectionTag.append(rowTag);

    pTag = document.createElement("p");
    pTag.classList = "fs-5 text-primary fw-semibold text-uppercase w-100 ps-0 mb-0";
    pTag.textContent = "I tuoi dati";
    rowTag.append(pTag);

    for(let elem of oggettoDati) {
        let divTag = document.createElement(elem.rowTag);
        divTag.classList = elem.rowClass;
        divTag.id = elem.rowId;
        rowTag.append(divTag);

        let labelTag = document.createElement(elem.labelTag);
        labelTag.classList = elem.labelClass;
        labelTag.textContent = elem.labelText;
        divTag.append(labelTag);

        let inputTag = document.createElement(elem.inputTag);
        inputTag.classList = elem.inputClass;
        inputTag.value = sessionStorage.getItem(elem.inputValue);
        inputTag.type = elem.inputType;
        inputTag.setAttribute("readonly", "");
        divTag.append(inputTag);
    }

    pTag = document.createElement("p");
    pTag.classList = "fs-5 text-primary fw-semibold text-uppercase w-100 ps-0 mb-0 mt-5";
    pTag.textContent = "La tua attività";
    rowTag.append(pTag);

    for(let elem of oggettoAttivita) {
        let divTag = document.createElement(elem.rowTag);
        divTag.classList = elem.rowClass;
        divTag.id = elem.rowId;
        rowTag.append(divTag);

        let labelTag = document.createElement(elem.labelTag);
        labelTag.classList = elem.labelClass;
        labelTag.textContent = elem.labelText;
        divTag.append(labelTag);

        let inputTag = document.createElement(elem.inputTag);
        inputTag.classList = elem.inputClass;
        inputTag.value = sessionStorage.getItem(elem.inputValue);
        inputTag.type = elem.inputType;
        inputTag.setAttribute("readonly", "");
        divTag.append(inputTag);
    }

    let formTag = document.createElement("form");
    formTag.classList = "mt-3 px-0 position-relative pb-5";
    rowTag.append(formTag);

    pTag = document.createElement("p");
    pTag.classList = "fs-5 text-primary fw-semibold text-uppercase w-100 ps-0 mb-5 mt-5";
    pTag.textContent = "Prenotazione prossimi mercatini";
    formTag.append(pTag);

    let data = new Date;
    pTag = document.createElement("p");
    pTag.classList = "w-100 ps-0 mb-2";
    pTag.textContent = `Vuoi prenotarti per i mercatini di Natale del ${data.getFullYear()+1} - ${data.getFullYear()+2} - ${data.getFullYear()+3} ?`;
    formTag.append(pTag);

    
    for(let i = 0; i < 2; i++) {
        let divTag = document.createElement("div");
        divTag.classList = "form-check";
        formTag.append(divTag);

        let labelTag = document.createElement("label");
        labelTag.classList = "form-check-label";
        labelTag.textContent = i == 0 ? labelTag.textContent = "Sì" : labelTag.textContent = "No" ;
        divTag.append(labelTag)
    
        let radioTag = document.createElement("input");
        radioTag.classList = "form-check-input border-dark";
        radioTag.type = "radio";
        //radioTag.addEventListener("change", () => {controlloRadio();} );
        radioTag.name = "prenotazioneMercatini";
        radioTag.id = i == 0 ? radioTag.id = "radioSi" : radioTag.id = "radioNo";
        radioTag.value = i == 0 ? radioTag.value = "Sì" : radioTag.value = "No";
        divTag.append(radioTag);
    }

    pTag = document.createElement("p");
    pTag.classList = "text-danger mt-5 mt-md-3 mb-3 position-absolute top-60 z-1";
    pTag.textContent = "";
    formTag.append(pTag);

    let btnTag = document.createElement("button");
    btnTag.type = "button";
    btnTag.textContent = "Conferma";
    btnTag.classList = "btn btn-primary mt-5";
    formTag.append(btnTag);

    pTag = document.createElement("p");
    pTag.classList = "text-success mt-3 mb-0 position-absolute bottom-0 z-1";
    formTag.append(pTag);
    
    btnTag.addEventListener("click", () => {
        controlloRadio().first && controlloRadio().second == "Sì" ? pTag.textContent = "Ti sei prenotato correttamente" : pTag.textContent = "";
    });

}

//controlla se la radio è stata selezionata
function controlloRadio() {
    let scelta = document.querySelectorAll("form input[type=radio]:checked");
    let radioFlag = false;
    let pErrore = document.querySelector("form .text-danger");
    let valore = "";

    if(scelta.length > 0) {
        radioFlag = true;
        valore = scelta[0].value;
        pErrore.textContent = "";
    } else {
        pErrore.textContent = "Selezionare un' opzione";
    }

    return {
        first: radioFlag,
        second: valore,
    };

}

function main() {
    let paginaCorrente = document.location.pathname.split("/").pop(); //si prende il nome della pagina

    /* ------Array con oggetto con tutti i campi della pagina accedi------ */
    // [0] - Input email
    // [1] - Input password 
    // [2] - Checkbox
    let accediObj = [
        {
            rowTag: "div",
            rowClass: "col-12 px-0",
            rowId: "accedi-username",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Username",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "User",
        },
        {
            rowTag: "div",
            rowClass: "col-12 px-0 position-relative",
            rowId: "accedi-password",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Password",
            inputTag: "input",
            inputId: "inputToggler",
            inputType: "password",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "*******",
        },
        {
            rowTag: "div",
            rowClass: "col-12 px-0 form-check",
            rowId: "accedi-check",
            labelTag: "label",
            labelClass: "form-check-label ms-2",
            labelFor: "inlineFormCheck",
            labelText: "Acconsento la ",
            aTag: "a",
            aHref: "#",
            aText: "privacy policy.",
            aClass: "btn-link cursor-pointer",
            inputTag: "input",
            inputType: "checkbox",
            inputClass: "form-check-input border-dark ms-1",
            inputId: "inlineFormCheck",
        },
    ];

    let recuperaObj = [
        {
            rowTag: "div",
            rowClass: "col-12 px-0",
            rowId: "recupera-email",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Email",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "email@example.com",
        },
        {
            rowTag: "div",
            rowClass: "col-12 px-0 d-none",
            rowId: "recupera-pin",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Pin",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "1245",
        },
        {
            rowTag: "div",
            rowClass: "col-12 px-0 form-check",
            rowId: "recupera-check",
            labelTag: "label",
            labelClass: "form-check-label ms-2",
            labelFor: "inlineFormCheck",
            labelText: "Acconsento la ",
            aTag: "a",
            aHref: "#",
            aText: "privacy policy.",
            aClass: "btn-link cursor-pointer",
            inputTag: "input",
            inputType: "checkbox",
            inputClass: "form-check-input border-dark ms-1",
            inputId: "inlineFormCheck",
        },
    ];

    let registratiObj = [
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0",
            rowId: "registrati-nome",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Nome e cognome",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "Marco Polo",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 form-check",
            rowId: "registrati-ragione",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Ragione sociale ",
            inputTag: "select",
            inputClass: "form-select",
            optionTag: "option",
            optionTag1: "Scegli",
            optionTag2: "Ditta individuale",
            optionTag3: "Srl",
            optionTag4: "Libero professionista",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0",
            rowId: "registrati-attivita",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Nome attività",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "Il Millione",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0",
            rowId: "registrati-username",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Nome utente",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "User",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0",
            rowId: "registrati-email",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Email",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "email@example.com",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 form-check",
            rowId: "registrati-provincia",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Provincia",
            inputTag: "select",
            inputClass: "form-select",
            optionTag: "option",
            optionTag1: "Scegli",
            optionTag2: "Aosta",
            optionTag3: "Torino",
            optionTag4: "Asti",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0",
            rowId: "registrati-citta",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Città",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "Aosta",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 form-check",
            rowId: "registrati-settore",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Settore",
            inputTag: "select",
            inputClass: "form-select",
            optionTag: "option",
            optionTag1: "Scegli",
            optionTag2: "Enogastronomia",
            optionTag3: "Addobbi",
            optionTag4: "Accessori",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0",
            rowId: "registrati-telefono",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Telefono",
            inputTag: "input",
            inputType: "text",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "Telefono",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 position-relative",
            rowId: "registrati-password",
            labelTag: "label",
            labelClass: "form-label",
            labelText: "Password",
            inputTag: "input",
            inputId: "inputToggler",
            inputType: "password",
            inputClass: "form-control rounded-3",
            inputPlaceholder: "*******",
        },
        {
            rowTag: "div",
            rowClass: "col-12 px-0 form-check",
            rowId: "registrati-check",
            labelTag: "label",
            labelClass: "form-check-label ms-2",
            labelFor: "inlineFormCheck",
            labelText: "Acconsento la ",
            aTag: "a",
            aHref: "#",
            aText: "privacy policy.",
            aClass: "btn-link cursor-pointer",
            inputTag: "input",
            inputType: "checkbox",
            inputClass: "form-check-input border-dark ms-1",
            inputId: "inlineFormCheck",
        },
    ];

    let datiObj = [
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 ",
            rowId: "area-nome",
            labelTag: "label",
            labelClass: "form-label text-primary fw-semibold",
            labelText: "Nome e cognome",
            inputTag: "input",
            inputType: "text",
            inputValue: "nome",
            inputClass: "form-control-plaintext rounded-3 py-0",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 ",
            rowId: "area-email",
            labelTag: "label",
            labelClass: "form-label text-primary fw-semibold",
            labelText: "Email",
            inputTag: "input",
            inputType: "text",
            inputValue: "email",
            inputClass: "form-control-plaintext rounded-3 py-0",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 ",
            rowId: "area-telefono",
            labelTag: "label",
            labelClass: "form-label text-primary fw-semibold",
            labelText: "Telefono",
            inputTag: "input",
            inputType: "text",
            inputValue: "telefono",
            inputClass: "form-control-plaintext rounded-3 py-0",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 ",
            rowId: "area-username",
            labelTag: "label",
            labelClass: "form-label text-primary fw-semibold",
            labelText: "Username",
            inputTag: "input",
            inputType: "text",
            inputValue: "username",
            inputClass: "form-control-plaintext rounded-3 py-0",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 ",
            rowId: "area-provincia",
            labelTag: "label",
            labelClass: "form-label text-primary fw-semibold",
            labelText: "Provincia",
            inputTag: "input",
            inputType: "text",
            inputValue: "provincia",
            inputClass: "form-control-plaintext rounded-3 py-0",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 ",
            rowId: "area-citta",
            labelTag: "label",
            labelClass: "form-label text-primary fw-semibold",
            labelText: "Città",
            inputTag: "input",
            inputType: "text",
            inputValue: "citta",
            inputClass: "form-control-plaintext rounded-3 py-0",
        },
    ];

    let attivitaObj = [
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 ",
            rowId: "area-attivita",
            labelTag: "label",
            labelClass: "form-label text-primary fw-semibold",
            labelText: "Nome attività",
            inputTag: "input",
            inputType: "text",
            inputValue: "attivita",
            inputClass: "form-control-plaintext rounded-3 py-0",
        },
        {
            rowTag: "div",
            rowClass: "col-12 col-lg-6 px-0 ",
            rowId: "area-ragione",
            labelTag: "label",
            labelClass: "form-label text-primary fw-semibold",
            labelText: "Ragione sociale",
            inputTag: "input",
            inputType: "text",
            inputValue: "ragione",
            inputClass: "form-control-plaintext rounded-3 py-0",
        }
    ];

    /*--- Array con oggetto banner per le varie pagine---*/
    // [0] - banner Home page sulla storia
    // [1] - banner per la pagina stand
    // [2] - banner per la pagina aosta
    // [3] - banner per la pagina storia
    // [4] - banner per la pagina contatti
    let bannerObj = [
        {
            divTag: "section",
            divClass: "container-fluid px-0 position-relative mb-9",
            divId: "banner-storia",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/storiach.jpg",
            imgAlt: "Immagine di Mercatini di natale",
            claimTag: "div",
            claimClass: "claim position-absolute z-1 bottom-10 start-25",
            headTag: "p",
            headText: "da 16 anni con la passione per il natale",
            headClass: "fs-5 fw-semibold text-uppercase text-center text-primary",
            pTag: "p",
            pText: "Lasciati trasportare nel passato e rivivi la magia delle tradizioni che hanno reso unico questo evento. Un viaggio tra cultura, artigianato e l' incanto del Natale in un luogo speciale.",
            pClass: "text-dark text-center d-none d-md-block",
            aTag: "a",
            aHref: "storia.html",
            aText: "Scopri la storia",
            aClass: "btn btn-primary text-center mt-2",
        },
        {
            divTag: "section",
            divClass: "container-fluid px-0 position-relative mb-9",
            divId: "banner-stand",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/espositori-red.jpg",
            imgAlt: "Immagine di una coppia che sta visitando dei Mercatini di natale",
            claimTag: "div",
            claimClass: "claim position-absolute z-1 bottom-40 start-10",
            headTag: "p",
            headText: "gli stand",
            headClass: "fs-3 fw-semibold text-uppercase text-center text-secondary",
        },
        {
            divTag: "section",
            divClass: "container-fluid px-0 position-relative mb-9",
            divId: "banner-aosta",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/aosta.jpg",
            imgAlt: "Immagine di una coppia che sta visitando dei Mercatini di natale",
            claimTag: "div",
            claimClass: "claim position-absolute z-1 bottom-40 start-10",
            headTag: "p",
            headText: "Alla Scoperta di Aosta",
            headClass: "fs-3 fw-semibold text-uppercase text-center text-secondary",
        },
        {
            divTag: "section",
            divClass: "container-fluid px-0 position-relative mb-9",
            divId: "banner-la-storia",
            imgTag: "img",
            imgClass: "w-100",
            imgSrc: "img/la-storia.jpg",
            imgAlt: "Immagine di una coppia che sta visitando dei Mercatini di natale",
            claimTag: "div",
            claimClass: "claim position-absolute z-1 bottom-40 start-10",
            headTag: "p",
            headText: "Storia dei mercatini",
            headClass: "fs-3 fw-semibold text-uppercase text-center text-secondary",
        },
        {
            divTag: "section",
            divClass: "container-fluid px-0 position-relative mb-9",
            divId: "banner-contatti",
            imgTag: "img",
            imgClass: "w-100 object-fit-cover",
            imgSrc: "img/contatti.jpg",
            imgAlt: "bambino che legge delle letterine di natale",
            claimTag: "div",
            claimClass: "claim position-absolute z-1 bottom-40 start-10",
            headTag: "p",
            headText: "Contatti",
            headClass: "fs-3 fw-semibold text-uppercase text-center text-secondary",
        },
    ];

    let sfondoObj = [
        {
            sectionTag: "section",
            sectionClass: "w-100 h-100 position-relative",
            sectionId: "accedi",
            imgTag: "img",
            imgSrc: "img/accedi.jpg",
            imgClass: "w-100 h-100 object-fit-cover filter-blur",
        },
        {
            sectionTag: "section",
            sectionClass: "w-100 h-100 position-relative",
            sectionId: "registrati",
            imgTag: "img",
            imgSrc: "img/registrati.jpg",
            imgClass: "w-100 h-100 object-fit-cover filter-blur",
        },
        {
            sectionTag: "section",
            sectionClass: "w-100 h-100 position-relative",
            sectionId: "recupera",
            imgTag: "img",
            imgSrc: "img/recupera.jpg",
            imgClass: "w-100 h-100 object-fit-cover filter-blur",
        },
    ];

    creaLink();
    // backToTop();
    creaHeader();
    creaFooter();

    switch (paginaCorrente) {
        case "index.html":
            creaHero();
            creaBar();
            creaCardHome();
            creaInfo();
            creaComeRaggiungere();
            creaImgeAccordion();
            creaBanner(bannerObj[0]);
            break;
        case "stand.html":
            creaBanner(bannerObj[1]);
            creaStand();
            break;
        case "aosta.html":
            creaBanner(bannerObj[2]);
            creaAosta();
        break;
        case "storia.html":
            creaBanner(bannerObj[3]);
            creaStoria();
            break;
        case "contatti.html":
            creaBanner(bannerObj[4]);
            creaContatti();
            creaMappa();
            break;
        case "area-riservata.html":
            creaArea(datiObj, attivitaObj);
        break;
        case "accedi.html":
            creaLink();
            creaSfondo(sfondoObj[0]);
            creaAccesso(accediObj);
        break;
        case "registrati.html":
            creaLink();
            creaSfondo(sfondoObj[1]);
            creaAccesso(registratiObj);
        break;
        case "recupera.html":
            creaLink();
            creaSfondo(sfondoObj[2]);
            creaAccesso(recuperaObj);
        break;
        default:
            creaHero();
            creaCardHome();
            creaInfo();
            creaComeRaggiungere();
            creaImgeAccordion();
            creaBanner(bannerObj[0]);
            break;
    }

}

document.addEventListener("DOMContentLoaded",main);
window.addEventListener("scroll", backToTop);
backToTop();