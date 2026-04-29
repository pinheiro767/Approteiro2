const STORAGE_KEY = "guia_anatomico_pwa_v1";
let roteiroAtual = "roteiro2";
let banco = carregarBanco();

const listaItens = document.getElementById("listaItens");
const tituloRoteiro = document.getElementById("tituloRoteiro");
const subtituloRoteiro = document.getElementById("subtituloRoteiro");
const busca = document.getElementById("busca");

function carregarBanco() {
  const salvo = localStorage.getItem(STORAGE_KEY);
  if (salvo) return JSON.parse(salvo);

  const inicial = structuredClone(BANCO_INICIAL);
  Object.keys(inicial).forEach(r => {
    inicial[r].itens = inicial[r].itens.map((item, idx) => ({
      id: `${r}_${Date.now()}_${idx}`,
      imagens: [],
      ...item
    }));
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(inicial));
  return inicial;
}

function salvar() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(banco));
}

function renderizar() {
  const roteiro = banco[roteiroAtual];
  tituloRoteiro.textContent = roteiro.titulo;
  subtituloRoteiro.textContent = roteiro.subtitulo;

  const termo = busca.value.trim().toLowerCase();
  listaItens.innerHTML = "";

  roteiro.itens
    .filter(item => item.nome.toLowerCase().includes(termo))
    .forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="card-header">
          <div>
            <span class="badge">${index + 1}</span>
            <h3 contenteditable="true" data-campo="nome">${escapeHtml(item.nome)}</h3>
          </div>
          <button class="btn small danger-btn no-print" data-acao="excluir">Excluir</button>
        </div>

        <div class="info-grid">
          <div>
            <label>Onde passa a estrutura</label>
            <textarea data-campo="ondePassa">${escapeHtml(item.ondePassa || "")}</textarea>
          </div>
          <div>
            <label>Local para encontrar na peça</label>
            <textarea data-campo="ondeEncontrar">${escapeHtml(item.ondeEncontrar || "")}</textarea>
          </div>
        </div>

        <div class="image-actions no-print">
          <label class="btn file-label">
            Incluir imagem
            <input type="file" accept="image/*" multiple hidden data-acao="imagem">
          </label>
          <small>${item.imagens.length} imagem(ns) salva(s)</small>
        </div>

        <div class="galeria">
          ${item.imagens.map((img, i) => `
            <figure>
              <img src="${img}" data-img="${img}" alt="Imagem de ${escapeHtml(item.nome)}">
              <button class="remove-img no-print" data-acao="removerImagem" data-index="${i}">×</button>
            </figure>
          `).join("")}
        </div>
      `;

      card.querySelectorAll("[contenteditable], textarea").forEach(el => {
        el.addEventListener("input", () => {
          item[el.dataset.campo] = el.innerText || el.value;
          salvar();
        });
      });

      card.querySelector("[data-acao='imagem']").addEventListener("change", async (e) => {
        const arquivos = Array.from(e.target.files || []);
        for (const arquivo of arquivos) {
          const base64 = await reduzirImagem(arquivo, 1400, 0.82);
          item.imagens.push(base64);
        }
        salvar();
        renderizar();
      });

      card.querySelector("[data-acao='excluir']").addEventListener("click", () => {
        if (confirm("Excluir este item?")) {
          roteiro.itens = roteiro.itens.filter(x => x.id !== item.id);
          salvar();
          renderizar();
        }
      });

      card.querySelectorAll("[data-acao='removerImagem']").forEach(btn => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.index);
          item.imagens.splice(i, 1);
          salvar();
          renderizar();
        });
      });

      card.querySelectorAll(".galeria img").forEach(img => {
        img.addEventListener("click", () => abrirImagem(img.src));
      });

      listaItens.appendChild(card);
    });
}

function reduzirImagem(file, maxSize = 1400, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        const ratio = Math.min(maxSize / width, maxSize / height, 1);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function abrirImagem(src) {
  document.getElementById("imagemAmpliada").src = src;
  document.getElementById("modalImagem").classList.add("show");
}

document.getElementById("fecharModal").addEventListener("click", () => {
  document.getElementById("modalImagem").classList.remove("show");
});

document.getElementById("modalImagem").addEventListener("click", e => {
  if (e.target.id === "modalImagem") e.currentTarget.classList.remove("show");
});

document.querySelectorAll(".roteiro-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    roteiroAtual = btn.dataset.roteiro;
    document.querySelectorAll(".roteiro-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    busca.value = "";
    renderizar();
  });
});

document.getElementById("btnAdicionar").addEventListener("click", () => {
  const nome = document.getElementById("novoNome").value.trim();
  if (!nome) return alert("Digite o nome da estrutura.");

  banco[roteiroAtual].itens.push({
    id: `${roteiroAtual}_${Date.now()}`,
    nome,
    ondePassa: document.getElementById("novoOndePassa").value.trim(),
    ondeEncontrar: document.getElementById("novoOndeEncontrar").value.trim(),
    imagens: []
  });

  document.getElementById("novoNome").value = "";
  document.getElementById("novoOndePassa").value = "";
  document.getElementById("novoOndeEncontrar").value = "";
  salvar();
  renderizar();
});

busca.addEventListener("input", renderizar);

document.getElementById("btnPdf").addEventListener("click", () => {
  window.print();
});

document.getElementById("btnExportar").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(banco, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "guia-anatomico-dados.json";
  a.click();
  URL.revokeObjectURL(a.href);
});

document.getElementById("importarJson").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      banco = JSON.parse(reader.result);
      salvar();
      renderizar();
      alert("Dados importados com sucesso.");
    } catch {
      alert("Arquivo inválido.");
    }
  };
  reader.readAsText(file);
});

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}

renderizar();
