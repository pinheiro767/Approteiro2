const BANCO_INICIAL = {
  roteiro2: {
    titulo: "Roteiro 2 — Drenagem venosa e linfonodos",
    subtitulo: "Drenagem venosa superficial, profunda e linfonodos dos MMSS.",
    itens: [
      {
        nome: "vv. digitais dorsais",
        ondePassa: "Passam no dorso dos dedos e drenam para as veias metacarpais dorsais.",
        ondeEncontrar: "Procure no dorso dos dedos, antes da região metacarpal."
      },
      {
        nome: "vv. metacarpais dorsais",
        ondePassa: "Passam entre os metacarpos no dorso da mão.",
        ondeEncontrar: "No dorso da mão, entre os ossos metacarpais, convergindo para a rede/arco venoso dorsal."
      },
      {
        nome: "Arco venoso dorsal",
        ondePassa: "Recebe veias dorsais da mão e origina a cefálica e a basílica.",
        ondeEncontrar: "No dorso da mão, como arco superficial transversal."
      },
      {
        nome: "Rede venosa dorsal",
        ondePassa: "Malha venosa superficial do dorso da mão.",
        ondeEncontrar: "Na face dorsal da mão; é a região mais fácil para reconhecer veias superficiais."
      },
      {
        nome: "v. cefálica do antebraço",
        ondePassa: "Sobe no lado lateral/radial do antebraço, lado do polegar.",
        ondeEncontrar: "Procure no lado lateral do antebraço; lembre: cefálica = lado do polegar."
      },
      {
        nome: "v. basílica do antebraço",
        ondePassa: "Sobe no lado medial/ulnar do antebraço, lado do dedo mínimo.",
        ondeEncontrar: "Procure no lado medial do antebraço; lembre: basílica = lado do mínimo."
      },
      {
        nome: "v. intermédia do antebraço",
        ondePassa: "Pode subir pela região anterior central do antebraço.",
        ondeEncontrar: "Na linha média anterior do antebraço, quando presente."
      },
      {
        nome: "v. intermédia do cotovelo",
        ondePassa: "Liga a veia cefálica à veia basílica na fossa cubital.",
        ondeEncontrar: "Na prega anterior do cotovelo; local clássico de punção venosa."
      },
      {
        nome: "v. cefálica",
        ondePassa: "Continua lateralmente no braço, em direção ao sulco deltopeitoral.",
        ondeEncontrar: "No lado lateral do braço e região deltopeitoral."
      },
      {
        nome: "v. basílica",
        ondePassa: "Sobe medialmente no braço e aprofunda para contribuir com a veia axilar.",
        ondeEncontrar: "No lado medial do braço; acompanha o trajeto superficial antes de perfurar a fáscia."
      },
      {
        nome: "vv. digitais palmares próprias",
        ondePassa: "Passam nos dedos pela face palmar.",
        ondeEncontrar: "Na palma dos dedos, acompanhando as artérias digitais."
      },
      {
        nome: "vv. digitais palmares comuns",
        ondePassa: "Recebem as próprias e drenam em direção ao arco palmar venoso.",
        ondeEncontrar: "Na palma, entre os dedos/metacarpos."
      },
      {
        nome: "Arco palmar venoso superficial",
        ondePassa: "Acompanha o arco arterial palmar superficial.",
        ondeEncontrar: "Na palma, mais superficial, próximo à aponeurose palmar."
      },
      {
        nome: "vv. metacarpais palmares",
        ondePassa: "Passam entre os metacarpos pela face palmar.",
        ondeEncontrar: "Entre os metacarpos, na palma."
      },
      {
        nome: "Arco palmar venoso profundo",
        ondePassa: "Acompanha o arco arterial palmar profundo.",
        ondeEncontrar: "Mais profundo na palma, próximo às bases dos metacarpos."
      },
      {
        nome: "vv. radiais",
        ondePassa: "Acompanham a artéria radial no lado lateral do antebraço.",
        ondeEncontrar: "Lado do polegar, profundas, junto da artéria radial."
      },
      {
        nome: "vv. ulnares",
        ondePassa: "Acompanham a artéria ulnar no lado medial do antebraço.",
        ondeEncontrar: "Lado do dedo mínimo, profundas, junto da artéria ulnar."
      },
      {
        nome: "vv. interósseas anteriores",
        ondePassa: "Passam na face anterior da membrana interóssea.",
        ondeEncontrar: "Entre rádio e ulna, anteriormente."
      },
      {
        nome: "vv. interósseas posteriores",
        ondePassa: "Passam na face posterior da membrana interóssea.",
        ondeEncontrar: "Entre rádio e ulna, posteriormente."
      },
      {
        nome: "vv. braquiais",
        ondePassa: "Acompanham a artéria braquial no braço.",
        ondeEncontrar: "Profundas, próximas à artéria braquial na face medial/anterior do braço."
      },
      {
        nome: "v. braquial profunda",
        ondePassa: "Relaciona-se com o trajeto profundo posterior do braço.",
        ondeEncontrar: "No compartimento posterior/profundo, associada à artéria braquial profunda."
      },
      {
        nome: "v. axilar",
        ondePassa: "Continuação das veias braquiais e basílica; passa pela axila.",
        ondeEncontrar: "Na axila, medial/anterior à artéria axilar."
      },
      {
        nome: "v. subclávia",
        ondePassa: "Continuação da veia axilar após a borda lateral da primeira costela.",
        ondeEncontrar: "Abaixo da clavícula, na saída venosa do membro superior."
      },
      {
        nome: "Linfonodos cubitais / epitrocleares",
        ondePassa: "Recebem drenagem superficial da mão e antebraço medial.",
        ondeEncontrar: "Região medial do cotovelo, perto do epicôndilo medial."
      },
      {
        nome: "Linfonodos umerais / laterais",
        ondePassa: "Recebem a maior parte da linfa do membro superior.",
        ondeEncontrar: "Na axila, ao longo da veia axilar, parede lateral."
      },
      {
        nome: "Linfonodos centrais",
        ondePassa: "Recebem linfa dos grupos axilares periféricos.",
        ondeEncontrar: "Centro da axila, em tecido adiposo axilar."
      },
      {
        nome: "Linfonodos subescapulares / posteriores",
        ondePassa: "Drenam parede posterior da axila, região escapular e dorso superior.",
        ondeEncontrar: "Parede posterior da axila, próximos aos vasos subescapulares."
      },
      {
        nome: "Linfonodos peitorais / anteriores",
        ondePassa: "Drenam parede torácica anterior e mama.",
        ondeEncontrar: "Parede anterior da axila, próximos à borda inferior do peitoral menor/maior."
      },
      {
        nome: "Linfonodos apicais",
        ondePassa: "Recebem drenagem final dos grupos axilares.",
        ondeEncontrar: "Ápice da axila, próximo à clavícula."
      },
      {
        nome: "Vasos eferentes",
        ondePassa: "Saem dos linfonodos e conduzem a linfa para troncos linfáticos.",
        ondeEncontrar: "Após os linfonodos, seguindo para o ápice axilar."
      },
      {
        nome: "Tronco subclávio direito",
        ondePassa: "Recebe linfa do membro superior direito.",
        ondeEncontrar: "Região supraclavicular direita, drenando para ducto linfático direito ou ângulo venoso."
      },
      {
        nome: "Tronco subclávio esquerdo",
        ondePassa: "Recebe linfa do membro superior esquerdo.",
        ondeEncontrar: "Região supraclavicular esquerda, drenando para ducto torácico ou ângulo venoso."
      },
      {
        nome: "Linfonodos supraclaviculares",
        ondePassa: "Recebem drenagem de regiões cervicais e podem relacionar-se à drenagem linfática terminal.",
        ondeEncontrar: "Acima da clavícula."
      },
      {
        nome: "Tronco jugular direito",
        ondePassa: "Drena linfa da cabeça e pescoço direitos.",
        ondeEncontrar: "Região cervical profunda direita."
      },
      {
        nome: "Tronco jugular esquerdo",
        ondePassa: "Drena linfa da cabeça e pescoço esquerdos.",
        ondeEncontrar: "Região cervical profunda esquerda."
      },
      {
        nome: "Tronco broncomediastinal direito",
        ondePassa: "Drena estruturas torácicas direitas.",
        ondeEncontrar: "Mediastino superior direito."
      },
      {
        nome: "Tronco broncomediastinal esquerdo",
        ondePassa: "Drena estruturas torácicas esquerdas.",
        ondeEncontrar: "Mediastino superior esquerdo."
      },
      {
        nome: "Ducto linfático direito",
        ondePassa: "Drena quadrante superior direito do corpo.",
        ondeEncontrar: "Próximo ao ângulo venoso direito."
      },
      {
        nome: "Ducto torácico",
        ondePassa: "Drena a maior parte do corpo, incluindo membro superior esquerdo.",
        ondeEncontrar: "Ascende no tórax e desemboca próximo ao ângulo venoso esquerdo."
      }
    ]
  },
  roteiro1: {
    titulo: "Roteiro 1 — Fáscias e regiões",
    subtitulo: "Regiões e estruturas fasciais do membro superior.",
    itens: [
      { nome: "Fáscia peitoral", ondePassa: "Recobre o músculo peitoral maior.", ondeEncontrar: "Região anterior do tórax, superficial ao peitoral maior." },
      { nome: "Fáscia clavipeitoral", ondePassa: "Profunda ao peitoral maior; envolve subclávio e peitoral menor.", ondeEncontrar: "Entre clavícula, peitoral menor e região axilar anterior." },
      { nome: "Membrana costocoracoide", ondePassa: "Espessamento da fáscia clavipeitoral.", ondeEncontrar: "Entre primeira costela/clavícula e processo coracoide." },
      { nome: "Ligamento suspensor da axila", ondePassa: "Continuação inferior da fáscia clavipeitoral.", ondeEncontrar: "Base da axila, puxando a fáscia axilar." },
      { nome: "Fáscia axilar", ondePassa: "Forma a base/assoalho da axila.", ondeEncontrar: "Região inferior da axila." },
      { nome: "Fáscia deltóidea", ondePassa: "Recobre o músculo deltoide.", ondeEncontrar: "Região lateral do ombro." },
      { nome: "Fáscia supraespinal", ondePassa: "Cobre a fossa supraespinal.", ondeEncontrar: "Acima da espinha da escápula." },
      { nome: "Fáscia infraespinal", ondePassa: "Cobre a fossa infraespinal.", ondeEncontrar: "Abaixo da espinha da escápula." },
      { nome: "Fáscia subescapular", ondePassa: "Cobre o músculo subescapular.", ondeEncontrar: "Face anterior/costal da escápula." },
      { nome: "Fáscia do braço", ondePassa: "Envolve o braço e forma compartimentos.", ondeEncontrar: "Ao redor do braço, superficial aos músculos." },
      { nome: "Septos intermusculares medial e lateral", ondePassa: "Separam compartimentos anterior e posterior do braço.", ondeEncontrar: "Lâminas fibrosas entre bíceps/braquial e tríceps." },
      { nome: "Compartimento anterior do braço", ondePassa: "Contém flexores do cotovelo.", ondeEncontrar: "Face anterior do braço: bíceps, braquial, coracobraquial." },
      { nome: "Compartimento posterior do braço", ondePassa: "Contém extensores do cotovelo.", ondeEncontrar: "Face posterior do braço: tríceps." },
      { nome: "Fáscia do antebraço", ondePassa: "Envolve músculos do antebraço.", ondeEncontrar: "Ao redor do antebraço." },
      { nome: "Membrana interóssea", ondePassa: "Entre rádio e ulna.", ondeEncontrar: "Lâmina fibrosa entre os dois ossos do antebraço." },
      { nome: "Retináculo dos flexores", ondePassa: "Fecha o túnel do carpo.", ondeEncontrar: "Punho anterior, entre tubérculos do carpo." },
      { nome: "Aponeurose palmar", ondePassa: "Expansão fibrosa central da palma.", ondeEncontrar: "Centro da palma, triangular, branca e espessa." },
      { nome: "Retináculo dos extensores", ondePassa: "Prende tendões extensores no dorso do punho.", ondeEncontrar: "Punho dorsal." },
      { nome: "Fáscia dorsal da mão", ondePassa: "Cobre o dorso da mão.", ondeEncontrar: "Face dorsal da mão." }
    ]
  },
  roteiro3: {
    titulo: "Roteiro 3 — Axila, vasos axilares e artérias",
    subtitulo: "Axila, artéria axilar, braço e antebraço.",
    itens: [
      { nome: "Axila", ondePassa: "Espaço entre tórax e membro superior.", ondeEncontrar: "Região inferior ao ombro, entre parede torácica e braço." },
      { nome: "Artéria axilar", ondePassa: "Continuação da subclávia; torna-se braquial após o redondo maior.", ondeEncontrar: "No feixe vasculonervoso da axila." },
      { nome: "Veia axilar", ondePassa: "Acompanha a artéria axilar, geralmente medial/anterior.", ondeEncontrar: "Na axila, parede fina e colabada." },
      { nome: "Artéria torácica superior", ondePassa: "Ramo da 1ª parte da axilar.", ondeEncontrar: "Parte superior/anterior da axila." },
      { nome: "Artéria toracoacromial", ondePassa: "Ramo da 2ª parte da axilar.", ondeEncontrar: "Perfura fáscia clavipeitoral; ramos peitoral, deltóideo, acromial e clavicular." },
      { nome: "Artéria torácica lateral", ondePassa: "Desce na parede lateral do tórax.", ondeEncontrar: "Próxima ao serrátil anterior e parede torácica lateral." },
      { nome: "Artéria subescapular", ondePassa: "Ramo da 3ª parte da axilar.", ondeEncontrar: "Parede posterior da axila, perto do subescapular." },
      { nome: "Artérias circunflexas do úmero", ondePassa: "Contornam o colo cirúrgico do úmero.", ondeEncontrar: "Região posterior/lateral do ombro." },
      { nome: "Artéria braquial", ondePassa: "Continuação da axilar no braço.", ondeEncontrar: "Face medial/anterior do braço, junto ao nervo mediano." },
      { nome: "Artéria braquial profunda", ondePassa: "Vai para o compartimento posterior com o nervo radial.", ondeEncontrar: "Sulco do nervo radial no úmero." },
      { nome: "Artéria radial", ondePassa: "Ramo lateral da braquial; lado do polegar.", ondeEncontrar: "Antebraço lateral e punho radial." },
      { nome: "Artéria ulnar", ondePassa: "Ramo medial da braquial; lado do dedo mínimo.", ondeEncontrar: "Antebraço medial, profundamente aos flexores." },
      { nome: "Artéria interóssea comum", ondePassa: "Ramo da ulnar.", ondeEncontrar: "Próxima à membrana interóssea, dividindo-se em anterior e posterior." }
    ]
  }
};