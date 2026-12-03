const dificilDiv = document.querySelectorAll("#dificil");
const botaoInicial = document.getElementById("botaoInicio");
const main_text = document.getElementById("main_text");
const main = document.getElementById("main");

// Partes do site (2 e 3 começam 'hidden');
const parte_1 = document.getElementById("parte-1a");
const parte_2 = document.getElementById("parte-2");
const parte_3 = document.getElementById("parte-3");

// Botões correspondentes às partes do PC
const partesPC = document.querySelectorAll(".botoesComponentesPC");
const botaoParteCPU = document.querySelector("#divComponenteCPU input");
const botaoParteGPU = document.querySelector("#divComponenteGC input");
const botaoPartePM = document.querySelector("#divComponentePlacaMae input");
const botaoParteRAM = document.querySelector("#divComponenteRAM input");
const botaoParteDISC = document.querySelector("#divComponenteHDD input");
const botaoParteGAB = document.querySelector("#divComponenteServer input");

// Div que segura a tela de peças e o forms que filtra por marcas
const frameComponentes = document.getElementById("frame-componentes");
const marcaComponentes = document.getElementById("marca-componentes");

// Slider do 'Valor Mínimo' e 'Valor Máximo'
const inputMin = document.getElementById('preco-min');
const inputMax = document.getElementById('preco-max');
const textoMin = document.getElementById('texto-min');
const textoMax = document.getElementById('texto-max');
const trilhaAtiva = document.getElementById('trilha-ativa');

const diferencaMinima = 0;
const valorMaximoTotal = parseInt(inputMax.max);

const timesButton = document.getElementById('hide-frame-componentes');
const nameComponent = document.getElementById('frame-componentes-nome-categoria');

const flashbang = document.getElementById('flashbang');

// Animação de montagem do PC
// As imagens se movem para o centro
const areaMontagem = document.getElementById('divComponentesPC');
const botaoMontarPC = document.getElementById('montarPC');

const mensagens = ['Boa, cara.', 'Parabéns,', 'Congratulations,','Então...','Muita massa, mano:', 'Selton diz:', 'Juan diz:', 'Lucas diz:', 'Luiz diz:', 'Pedro diz:', 'Leandro diz(???):', 'AÍD03---FNEBUOUSOO7X45//////////////////////////////////////']
const mensagem = mensagens[Math.floor(Math.random() * mensagens.length)]
let pcMontado = false;

function alternarMontagemPC() {
    const componentesMontagem = areaMontagem.querySelectorAll('.botoesComponentesPC');

    if (!pcMontado) {
        // Assegura que os itens voltem ao centro da tela
        const centroX = window.innerWidth / 2;
        const centroY = window.innerHeight / 2;

        componentesMontagem.forEach((componente, indice) => {
            const componenteRect = componente.getBoundingClientRect();
            const componenteX = componenteRect.left + componenteRect.width / 2;
            const componenteY = componenteRect.top + componenteRect.height / 2;

            componente.style.setProperty('--move-x', `${centroX - componenteX}px`);
            componente.style.setProperty('--move-y', `${centroY - componenteY}px`);
            componente.style.setProperty('--delay', `${indice * 650}ms`);
            componente.style.setProperty('--rotation', `${indice % 2 === 0 ? 12 : -12}deg`);
            componente.classList.add('assembled');
        });

        areaMontagem.classList.add('montado');
        botaoMontarPC.className = 'botaoKaboom';
        partesPC.forEach((p) => {
            p.classList.add("botoesComponentesPCKaboom");
        });
        botaoMontarPC.setAttribute('aria-pressed', 'true');
        pcMontado = true;
        setTimeout(() => {
            flashbang.hidden = false;
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    flashbang.innerHTML = `
                    <div>
                        <h1>${mensagem}</h1>
                        <h1>Você montou seu PC</h1>
                    </div>
                    `
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            flashbang.className = "flashbangOut";
                        });
                    });
                });
            });
        }, 4000);
        return;
    }

    componentesMontagem.forEach((componente) => { componente.classList.remove('assembled'); });

    areaMontagem.classList.remove('montado');
    botaoMontarPC.textContent = 'Montar PC';
    botaoMontarPC.setAttribute('aria-pressed', 'false');
    pcMontado = false;
}


botaoMontarPC.addEventListener('click', alternarMontagemPC);

// Troca a fonte do "DIFÍCIL"
let fontName = 0;
const fonts = [
    'Courier New', 'monospace',
    'Comic Sans MS', 'tecnologico', 'Times New Roman', 'Helvetica', 'Impact'
];
function trocaFonte() {
    dificilDiv.forEach(e => {

        let lastFontName = fontName;
        do {
            fontName = Math.floor(Math.random() * fonts.length)
        } while (lastFontName === fontName);
        e.style.fontFamily = fonts[fontName];
        // console.log(fonts[fontName])
    });
}
// Impede que a fonte se repita uma depois da outra
if (main_text && main_text.className === "main-text") {
    setInterval(() => {
        if (main_text.className === "main-text")
            trocaFonte();
    }, 500);
}

// Lógica do slider de 'Valor Mínimo' e 'Valor Máximo' no 'frame-componentes'
function atualizarSlider(evento) {
    let valMin = parseInt(inputMin.value);
    let valMax = parseInt(inputMax.value);

    if (valMax - valMin < diferencaMinima) {
        if (evento && evento.target === inputMin) {
            inputMin.value = valMax - diferencaMinima;
            valMin = parseInt(inputMin.value);
        } else {
            inputMax.value = valMin + diferencaMinima;
            valMax = parseInt(inputMax.value);
        }
    }

    textoMin.textContent = valMin.toLocaleString('pt-BR');
    textoMax.textContent = valMax.toLocaleString('pt-BR');

    const porcMin = (valMin / valorMaximoTotal) * 100;
    const porcMax = (valMax / valorMaximoTotal) * 100;

    inputMin.style.zIndex = (valMin >= valorMaximoTotal - 500) ? "4" : "3";
    trilhaAtiva.style.left = porcMin + '%';
    trilhaAtiva.style.width = (porcMax - porcMin) + '%';
}

inputMin.addEventListener('input', atualizarSlider);
inputMax.addEventListener('input', atualizarSlider);

atualizarSlider();


// Muda o conteúdo de dentro das checkboxes de 'Marcas' dependendo do componente escolhido
function componentes() {
    botaoParteCPU.addEventListener("click", function () { // Abaixo é a parte que muda o conteúdo
        nameComponent.innerHTML = 'CPU'; // Define o nome que aparece na janela de componentes
        marcaComponentes.innerHTML = `
        <div>
            <input type="checkbox" name="marca" id="amd" value="amd">
            <label for="amd">AMD</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="intel" value="intel">
            <label for="intel">Intel</label>
        </div>`
        partesPC.forEach((p) => { // Deixa todos os botões transparentes, deixando o botão (nesse caso) CPU menos transparentes do que os outros
            if (p.id !== botaoParteCPU.id)
                p.className = "botoesComponentesPCSelecionado";
        });
        frameComponentes.hidden = false;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                frameComponentes.className = "is-visible";
            });
        });
    });
    botaoParteDISC.addEventListener("click", function () { // Armazenamento
        nameComponent.innerHTML = 'SSD/HDD';
        marcaComponentes.innerHTML = `
        <div>
            <input type="checkbox" name="marca" id="samsung" value="samsung">
            <label for="samsung">Samsung</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="sandisk" value="sandisk">
            <label for="sandisk">SanDisk</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="kingston" value="kingston">
            <label for="kingston">Kingston</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="toshiba" value="toshiba">
            <label for="toshiba">Toshiba</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="adata" value="adata">
            <label for="adata">ADATA</label>
        </div>
        `
        partesPC.forEach((p) => {
            if (p.id !== botaoParteDISC.id)
                p.className = "botoesComponentesPCSelecionado";
        });
        frameComponentes.hidden = false;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                frameComponentes.className = "is-visible";
            });
        });
    });
    botaoParteGAB.addEventListener("click", function () { // Gabinete
        nameComponent.innerHTML = 'Gabinete';
        marcaComponentes.innerHTML = `
        <div>
            <input type="checkbox" name="marca" id="corsair" value="corsair">
            <label for="corsair">Corsair</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="redragon" value="redragon">
            <label for="redragon">Redragon</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="pichau" value="pichau">
            <label for="pichau">Pichau</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="lenovo" value="lenovo">
            <label for="lenovo">Lenovo</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="dell" value="dell">
            <label for="dell">Dell</label>
        </div>
        `
        partesPC.forEach((p) => {
            if (p.id !== botaoParteGAB.id)
                p.className = "botoesComponentesPCSelecionado";
        });
        frameComponentes.hidden = false;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                frameComponentes.className = "is-visible";
            });
        });
    });
    botaoParteGPU.addEventListener("click", function () { // GPU
        nameComponent.innerHTML = 'Placa de Vídeo';
        marcaComponentes.innerHTML = `
        <div>
            <input type="checkbox" name="marca" id="nvidia" value="nvidia">
            <label for="nvidia">NVIDIA</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="amd" value="amd">
            <label for="amd">AMD</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="intel" value="intel">
            <label for="intel">Intel</label>
        </div>
        `
        partesPC.forEach((p) => {
            if (p.id !== botaoParteGPU.id)
                p.className = "botoesComponentesPCSelecionado";
        });
        frameComponentes.hidden = false;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                frameComponentes.className = "is-visible";
            });
        });
    });
    botaoPartePM.addEventListener("click", function () { // Placa-mãe
        nameComponent.innerHTML = 'Placa-mãe';
        marcaComponentes.innerHTML = `
        <div>
            <input type="checkbox" name="marca" id="gigabyte" value="gigabyte">
            <label for="gigabyte">GIGABYTE</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="asus" value="asus">
            <label for="asus">ASUS</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="msi" value="msi">
            <label for="msi">MSI</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="asrock" value="asrock">
            <label for="asrock">ASROCK</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="nzxt" value="nzxt">
            <label for="nzxt">NZXT</label>
        </div>
        `
        partesPC.forEach((p) => {
            if (p.id !== botaoPartePM.id)
                p.className = "botoesComponentesPCSelecionado";
        });
        frameComponentes.hidden = false;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                frameComponentes.className = "is-visible";
            });
        });
    });
    botaoParteRAM.addEventListener("click", function () { // Memória RAM
        nameComponent.innerHTML = 'RAM';
        marcaComponentes.innerHTML = `
        <div>
            <input type="checkbox" name="marca" id="samsung" value="samsung">
            <label for="samsung">Samsung</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="crucial" value="crucial">
            <label for="crucial">Crucial</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="kingston" value="kingston">
            <label for="kingston">Kingston</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="toshiba" value="toshiba">
            <label for="toshiba">Toshiba</label>
        </div>
        <div>
            <input type="checkbox" name="marca" id="adata" value="adata">
            <label for="adata">ADATA</label>
        </div>
        `
        partesPC.forEach((p) => {
            if (p.id !== botaoParteRAM.id)
                p.className = "botoesComponentesPCSelecionado";
        });
        frameComponentes.hidden = false;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                frameComponentes.className = "is-visible";
            });
        });
    });
    timesButton.addEventListener('click', function () { // Botão '× (&times;)' de sair
        frameComponentes.classList.remove("is-visible");
        frameComponentes.hidden = true;
        partesPC.forEach((p) => {
            p.className = "botoesComponentesPC";
        });
    });
    document.addEventListener('click', (event) => { // Sai da tela ao clicar fora dela
        if (!frameComponentes.contains(event.target) && frameComponentes.classList.contains("is-visible")) {
            frameComponentes.classList.remove("is-visible");
            frameComponentes.hidden = true;
            partesPC.forEach((p) => {
                p.className = "botoesComponentesPC";
            });
        }
    });
    document.addEventListener('keydown', (event) => { // Sai da tela com o botão 'ESCAPE'
        if (event.key === "Escape" && frameComponentes.classList.contains("is-visible")) {
            frameComponentes.classList.remove("is-visible");
            frameComponentes.hidden = true;
            partesPC.forEach((p) => {
                p.className = "botoesComponentesPC";
            });
        }
    });
}

// Animação inicial da escolha de cores
class TrocaFundo {
    constructor() {
        let clickedButton = false;
        var butlaranja = document.getElementById("butlaranja");
        var butvermelho = document.getElementById("butvermelho");
        var butverde = document.getElementById("butverde");
        var butbranco = document.getElementById("butbranco");
        var butciano = document.getElementById("butciano");

        butvermelho.addEventListener("mouseenter", function () {
            document.body.style.backgroundImage = "url('./IMAGENS/vermelho.png')"
        });
        butverde.addEventListener("mouseenter", function () {
            document.body.style.backgroundImage = "url('./IMAGENS/verde.png')"
        });
        butlaranja.addEventListener("mouseenter", function () {
            document.body.style.backgroundImage = "url('./IMAGENS/laranja.png')"
        });
        butciano.addEventListener("mouseenter", function () {
            document.body.style.backgroundImage = "url('./IMAGENS/ciano.png')"
        });
        butvermelho.addEventListener("click", function () {
            document.body.style.backgroundImage = "url('./IMAGENS/vermelho.png')"
            clickedButton = true;
        });
        butverde.addEventListener("click", function () {
            document.body.style.backgroundImage = "url('./IMAGENS/verde.png')"
            clickedButton = true;
        });
        butlaranja.addEventListener("click", function () {
            document.body.style.backgroundImage = "url('./IMAGENS/laranja.png')"
            clickedButton = true;
        });
        butciano.addEventListener("click", function () {
            document.body.style.backgroundImage = "url('./IMAGENS/ciano.png')"
            clickedButton = true;
        });
        butbranco.addEventListener("mouseenter", function () {
            document.body.style.backgroundImage = "url('./IMAGENS/branco.png')"
        });
        butvermelho.addEventListener("mouseleave", function () {
            if (clickedButton == false)
                document.body.style.backgroundImage = "url('./IMAGENS/preto.png')"
        });
        butverde.addEventListener("mouseleave", function () {
            if (clickedButton == false)
                document.body.style.backgroundImage = "url('./IMAGENS/preto.png')"
        });
        butlaranja.addEventListener("mouseleave", function () {
            if (clickedButton == false)
                document.body.style.backgroundImage = "url('./IMAGENS/preto.png')"
        });
        butciano.addEventListener("mouseleave", function () {
            if (clickedButton == false)
                document.body.style.backgroundImage = "url('./IMAGENS/preto.png')"
        });
        butbranco.addEventListener("mouseleave", function () {
            if (clickedButton == false)
                document.body.style.backgroundImage = "url('./IMAGENS/preto.png')"
        });

        const menuMontador = new MenuMontador();
    }
}

class MenuMontador { // Utilizar classes foi o jeito encontrado para evitar erros de código com tags ainda não existentes,
    constructor() {  // assim essa parte do código só carrega quando necessário.
        const butcores = document.querySelectorAll(".butcores")
        butcores.forEach(element => {
            element.addEventListener("click", function () {
                main.className = "MenuMontador";
                main_text.className = "MenuMontador";
                parte_2.hidden = true;
                parte_3.hidden = false;
                componentes();
            });
        });
    }
}

botaoInicial.addEventListener("click", function () {
    main_text.className = "colors-theme-text";
    main.className = "colors-theme-text";
    // main_text.innerHTML = ``
    botaoInicial.hidden = true;
    parte_1.hidden = true;
    parte_2.hidden = false;
    botaoInicial.remove()
    const trocaFundo = new TrocaFundo();
});