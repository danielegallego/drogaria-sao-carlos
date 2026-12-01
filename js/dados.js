/* Catálogo fictício gerado por tools/build.py */
window.SERENA = {
 "frete": 7.9,
 "departamentos": [
  {
   "id": "medicamentos",
   "nome": "Medicamentos",
   "descricao": "Remédios de uso contínuo e remédios para dor e febre.",
   "rotuloFiltro": "Para que serve",
   "categorias": [
    {
     "id": "pressao",
     "nome": "Pressão alta"
    },
    {
     "id": "diabetes",
     "nome": "Diabetes"
    },
    {
     "id": "tireoide",
     "nome": "Tireoide"
    },
    {
     "id": "colesterol",
     "nome": "Colesterol"
    },
    {
     "id": "dor-febre",
     "nome": "Dor e febre"
    }
   ]
  },
  {
   "id": "saude",
   "nome": "Saúde e bem-estar",
   "descricao": "Vitaminas, aparelhos de medição e itens de primeiros socorros.",
   "rotuloFiltro": "Tipo de produto",
   "categorias": [
    {
     "id": "vitaminas",
     "nome": "Vitaminas e suplementos"
    },
    {
     "id": "aparelhos",
     "nome": "Aparelhos de medição"
    },
    {
     "id": "primeiros-socorros",
     "nome": "Primeiros socorros"
    }
   ]
  },
  {
   "id": "higiene",
   "nome": "Higiene e cuidado pessoal",
   "descricao": "Produtos para o cabelo, para o banho e para a boca.",
   "rotuloFiltro": "Tipo de produto",
   "categorias": [
    {
     "id": "cabelo",
     "nome": "Cabelo"
    },
    {
     "id": "banho",
     "nome": "Banho"
    },
    {
     "id": "boca",
     "nome": "Saúde bucal"
    }
   ]
  },
  {
   "id": "beleza",
   "nome": "Beleza",
   "descricao": "Proteção solar e hidratação da pele.",
   "rotuloFiltro": "Tipo de produto",
   "categorias": [
    {
     "id": "protecao-solar",
     "nome": "Proteção solar"
    },
    {
     "id": "hidratacao",
     "nome": "Hidratação"
    }
   ]
  }
 ],
 "categorias": [
  {
   "id": "pressao",
   "nome": "Pressão alta",
   "departamento": "medicamentos"
  },
  {
   "id": "diabetes",
   "nome": "Diabetes",
   "departamento": "medicamentos"
  },
  {
   "id": "tireoide",
   "nome": "Tireoide",
   "departamento": "medicamentos"
  },
  {
   "id": "colesterol",
   "nome": "Colesterol",
   "departamento": "medicamentos"
  },
  {
   "id": "dor-febre",
   "nome": "Dor e febre",
   "departamento": "medicamentos"
  },
  {
   "id": "vitaminas",
   "nome": "Vitaminas e suplementos",
   "departamento": "saude"
  },
  {
   "id": "aparelhos",
   "nome": "Aparelhos de medição",
   "departamento": "saude"
  },
  {
   "id": "primeiros-socorros",
   "nome": "Primeiros socorros",
   "departamento": "saude"
  },
  {
   "id": "cabelo",
   "nome": "Cabelo",
   "departamento": "higiene"
  },
  {
   "id": "banho",
   "nome": "Banho",
   "departamento": "higiene"
  },
  {
   "id": "boca",
   "nome": "Saúde bucal",
   "departamento": "higiene"
  },
  {
   "id": "protecao-solar",
   "nome": "Proteção solar",
   "departamento": "beleza"
  },
  {
   "id": "hidratacao",
   "nome": "Hidratação",
   "departamento": "beleza"
  }
 ],
 "produtos": [
  {
   "id": "losartana",
   "nome": "Losartana Potássica",
   "dose": "50 mg",
   "departamento": "medicamentos",
   "categoria": "pressao",
   "receita": true,
   "tipo": "medicamento",
   "busca": "losartana losartan potassica pressao hipertensao",
   "resumo": "Ajuda a controlar a pressão alta.",
   "unidade": [
    "caixa",
    "caixas",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 30,
     "preco": 14.9,
     "rotulo": "30 comprimidos",
     "desc": "Caixa com 30 comprimidos"
    },
    {
     "qtd": 60,
     "preco": 26.9,
     "rotulo": "60 comprimidos",
     "desc": "Caixa com 60 comprimidos"
    }
   ],
   "imagem": "produto-losartana.svg",
   "alt": "Caixa de Losartana Potássica 50 mg com faixa verde-azulada, tarja amarela de genérico e tarja vermelha de venda sob prescrição, ao lado de uma cartela de comprimidos brancos e redondos."
  },
  {
   "id": "anlodipino",
   "nome": "Besilato de Anlodipino",
   "dose": "5 mg",
   "departamento": "medicamentos",
   "categoria": "pressao",
   "receita": true,
   "tipo": "medicamento",
   "busca": "anlodipino amlodipina besilato pressao hipertensao angina",
   "resumo": "Ajuda a controlar a pressão alta e a dor no peito (angina).",
   "unidade": [
    "caixa",
    "caixas",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 30,
     "preco": 12.5,
     "rotulo": "30 comprimidos",
     "desc": "Caixa com 30 comprimidos"
    },
    {
     "qtd": 60,
     "preco": 22.9,
     "rotulo": "60 comprimidos",
     "desc": "Caixa com 60 comprimidos"
    }
   ],
   "imagem": "produto-anlodipino.svg",
   "alt": "Caixa comprida de Besilato de Anlodipino 5 mg com faixa azul, na diagonal, com uma cartela de comprimidos pequenos e redondos atrás dela."
  },
  {
   "id": "hidroclorotiazida",
   "nome": "Hidroclorotiazida",
   "dose": "25 mg",
   "departamento": "medicamentos",
   "categoria": "pressao",
   "receita": true,
   "tipo": "medicamento",
   "busca": "hidroclorotiazida hctz diuretico pressao inchaco",
   "resumo": "Diurético que ajuda a baixar a pressão e a diminuir inchaços.",
   "unidade": [
    "caixa",
    "caixas",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 30,
     "preco": 8.9,
     "rotulo": "30 comprimidos",
     "desc": "Caixa com 30 comprimidos"
    },
    {
     "qtd": 60,
     "preco": 15.9,
     "rotulo": "60 comprimidos",
     "desc": "Caixa com 60 comprimidos"
    }
   ],
   "imagem": "produto-hidroclorotiazida.svg",
   "alt": "Caixa baixa e larga de Hidroclorotiazida 25 mg com faixa ocre, com uma cartela de comprimidos redondos que têm um risco no meio."
  },
  {
   "id": "metformina",
   "nome": "Cloridrato de Metformina",
   "dose": "850 mg",
   "departamento": "medicamentos",
   "categoria": "diabetes",
   "receita": true,
   "tipo": "medicamento",
   "busca": "metformina cloridrato diabetes glicose acucar",
   "resumo": "Ajuda a controlar o açúcar no sangue no diabetes tipo 2.",
   "unidade": [
    "caixa",
    "caixas",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 30,
     "preco": 11.9,
     "rotulo": "30 comprimidos",
     "desc": "Caixa com 30 comprimidos"
    },
    {
     "qtd": 60,
     "preco": 19.9,
     "rotulo": "60 comprimidos",
     "desc": "Caixa com 60 comprimidos"
    }
   ],
   "imagem": "produto-metformina.svg",
   "alt": "Caixa alta de Cloridrato de Metformina 850 mg com faixa verde, com uma cartela de comprimidos brancos e compridos, em formato de cápsula."
  },
  {
   "id": "levotiroxina",
   "nome": "Levotiroxina Sódica",
   "dose": "50 mcg",
   "departamento": "medicamentos",
   "categoria": "tireoide",
   "receita": true,
   "tipo": "medicamento",
   "busca": "levotiroxina sodica tireoide hipotireoidismo t4 hormonio",
   "resumo": "Repõe o hormônio da tireoide no hipotireoidismo.",
   "unidade": [
    "caixa",
    "caixas",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 30,
     "preco": 16.4,
     "rotulo": "30 comprimidos",
     "desc": "Caixa com 30 comprimidos"
    },
    {
     "qtd": 90,
     "preco": 39.9,
     "rotulo": "90 comprimidos",
     "desc": "Caixa com 90 comprimidos"
    }
   ],
   "imagem": "produto-levotiroxina.svg",
   "alt": "Caixa pequena de Levotiroxina Sódica 50 microgramas com faixa roxa, com uma cartela de comprimidos bem pequenos e lilás."
  },
  {
   "id": "atorvastatina",
   "nome": "Atorvastatina Cálcica",
   "dose": "20 mg",
   "departamento": "medicamentos",
   "categoria": "colesterol",
   "receita": true,
   "tipo": "medicamento",
   "busca": "atorvastatina calcica colesterol estatina ldl",
   "resumo": "Ajuda a baixar o colesterol LDL.",
   "unidade": [
    "caixa",
    "caixas",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 30,
     "preco": 24.9,
     "rotulo": "30 comprimidos",
     "desc": "Caixa com 30 comprimidos"
    },
    {
     "qtd": 60,
     "preco": 44.9,
     "rotulo": "60 comprimidos",
     "desc": "Caixa com 60 comprimidos"
    }
   ],
   "imagem": "produto-atorvastatina.svg",
   "alt": "Caixa de Atorvastatina Cálcica 20 mg com faixa cor de tijolo, em pé, com uma cartela de comprimidos ovais cor de pêssego."
  },
  {
   "id": "paracetamol",
   "nome": "Paracetamol",
   "dose": "750 mg",
   "departamento": "medicamentos",
   "categoria": "dor-febre",
   "receita": false,
   "tipo": "medicamento",
   "busca": "paracetamol acetaminofeno dor febre analgesico antitermico dor de cabeca",
   "resumo": "Alivia dores leves e moderadas e baixa a febre.",
   "unidade": [
    "caixa",
    "caixas",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 20,
     "preco": 7.9,
     "rotulo": "20 comprimidos",
     "desc": "Caixa com 20 comprimidos"
    }
   ],
   "imagem": "produto-paracetamol.svg",
   "alt": "Caixa de Paracetamol 750 mg com faixa cor de ameixa e tarja amarela de genérico, sem tarja vermelha, ao lado de uma cartela de comprimidos brancos, compridos e com um risco no meio."
  },
  {
   "id": "dipirona",
   "nome": "Dipirona Monoidratada",
   "dose": "500 mg",
   "departamento": "medicamentos",
   "categoria": "dor-febre",
   "receita": false,
   "tipo": "medicamento",
   "busca": "dipirona monoidratada metamizol dor febre analgesico antitermico colica",
   "resumo": "Alivia a dor e baixa a febre.",
   "unidade": [
    "caixa",
    "caixas",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 10,
     "preco": 4.9,
     "rotulo": "10 comprimidos",
     "desc": "Caixa com 10 comprimidos"
    },
    {
     "qtd": 30,
     "preco": 11.9,
     "rotulo": "30 comprimidos",
     "desc": "Caixa com 30 comprimidos"
    }
   ],
   "imagem": "produto-dipirona.svg",
   "alt": "Caixa de Dipirona Monoidratada 500 mg com faixa cinza-grafite e tarja amarela de genérico, sem tarja vermelha, deitada na frente de uma cartela de comprimidos brancos, redondos e grandes."
  },
  {
   "id": "vitamina-d3",
   "nome": "Vitamina D3",
   "dose": "1.000 UI",
   "departamento": "saude",
   "categoria": "vitaminas",
   "receita": false,
   "tipo": "suplemento",
   "busca": "vitamina d d3 colecalciferol suplemento ossos capsula",
   "resumo": "Suplemento de vitamina D3 em cápsulas moles.",
   "unidade": [
    "frasco",
    "frascos",
    "m"
   ],
   "apresentacoes": [
    {
     "qtd": 30,
     "rotulo": "30 cápsulas",
     "desc": "Frasco com 30 cápsulas",
     "preco": 19.9
    },
    {
     "qtd": 60,
     "rotulo": "60 cápsulas",
     "desc": "Frasco com 60 cápsulas",
     "preco": 34.9
    }
   ],
   "imagem": "produto-vitamina-d3.svg",
   "alt": "Frasco branco de Vitamina D3 com rótulo amarelo-ouro e tampa laranja, com algumas cápsulas amarelas e transparentes espalhadas na frente."
  },
  {
   "id": "aparelho-pressao",
   "nome": "Aparelho de Pressão Digital de Braço",
   "dose": "",
   "departamento": "saude",
   "categoria": "aparelhos",
   "receita": false,
   "tipo": "produto",
   "busca": "aparelho de pressao medidor esfigmomanometro digital braco monitor pressao arterial",
   "resumo": "Mede a pressão e os batimentos do coração em casa.",
   "unidade": [
    "aparelho",
    "aparelhos",
    "m"
   ],
   "apresentacoes": [
    {
     "qtd": 1,
     "rotulo": "1 aparelho",
     "desc": "Aparelho com braçadeira, 4 pilhas e estojo",
     "preco": 149.9
    }
   ],
   "imagem": "produto-aparelho-pressao.svg",
   "alt": "Aparelho de pressão digital branco, com tela grande mostrando 120 e 80 e um coração, ligado por um tubo cinza a uma braçadeira azul-marinho enrolada ao lado."
  },
  {
   "id": "curativos",
   "nome": "Curativos Adesivos",
   "dose": "",
   "departamento": "saude",
   "categoria": "primeiros-socorros",
   "receita": false,
   "tipo": "produto",
   "busca": "curativo adesivo bandagem machucado corte arranhao primeiros socorros",
   "resumo": "Protegem pequenos cortes e arranhões.",
   "unidade": [
    "caixa",
    "caixas",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 40,
     "rotulo": "40 unidades",
     "desc": "Caixa com 40 curativos",
     "preco": 9.9
    }
   ],
   "imagem": "produto-curativos.svg",
   "alt": "Caixinha verde-água de curativos, aberta, com três curativos cor de pele espalhados na frente, cada um com uma almofada branca no centro."
  },
  {
   "id": "shampoo",
   "nome": "Shampoo Neutro sem Perfume",
   "dose": "",
   "departamento": "higiene",
   "categoria": "cabelo",
   "receita": false,
   "tipo": "produto",
   "busca": "shampoo xampu neutro sem perfume sem cheiro cabelo couro cabeludo",
   "resumo": "Limpa o cabelo sem deixar cheiro forte.",
   "unidade": [
    "frasco",
    "frascos",
    "m"
   ],
   "apresentacoes": [
    {
     "qtd": 300,
     "rotulo": "300 ml",
     "desc": "Frasco de 300 ml",
     "preco": 16.9
    }
   ],
   "imagem": "produto-shampoo.svg",
   "alt": "Frasco alto de shampoo azul-acinzentado, com tampa de abrir com o dedo e rótulo branco com uma gota desenhada."
  },
  {
   "id": "sabonete-liquido",
   "nome": "Sabonete Líquido Hidratante",
   "dose": "",
   "departamento": "higiene",
   "categoria": "banho",
   "receita": false,
   "tipo": "produto",
   "busca": "sabonete liquido hidratante banho maos corpo pump valvula",
   "resumo": "Limpa a pele do corpo e das mãos.",
   "unidade": [
    "frasco",
    "frascos",
    "m"
   ],
   "apresentacoes": [
    {
     "qtd": 250,
     "rotulo": "250 ml",
     "desc": "Frasco de 250 ml com válvula",
     "preco": 12.9
    }
   ],
   "imagem": "produto-sabonete-liquido.svg",
   "alt": "Frasco arredondado verde-claro de sabonete líquido, com válvula pump branca no alto e bolhas de espuma desenhadas no rótulo."
  },
  {
   "id": "creme-dental",
   "nome": "Creme Dental com Flúor",
   "dose": "",
   "departamento": "higiene",
   "categoria": "boca",
   "receita": false,
   "tipo": "produto",
   "busca": "creme dental pasta de dente fluor dentes caries menta",
   "resumo": "Limpa os dentes e ajuda a prevenir cáries.",
   "unidade": [
    "tubo",
    "tubos",
    "m"
   ],
   "apresentacoes": [
    {
     "qtd": 90,
     "rotulo": "90 g",
     "desc": "Tubo de 90 g",
     "preco": 5.9
    }
   ],
   "imagem": "produto-creme-dental.svg",
   "alt": "Tubo de creme dental deitado, branco com listras verde-água, com a tampa branca ao lado e um pouco de pasta listrada saindo do bico."
  },
  {
   "id": "escova-dente",
   "nome": "Escova de Dente Macia",
   "dose": "",
   "departamento": "higiene",
   "categoria": "boca",
   "receita": false,
   "tipo": "produto",
   "busca": "escova de dente dental macia cerdas gengiva cabo",
   "resumo": "Cerdas macias e cabo largo, fácil de segurar.",
   "unidade": [
    "embalagem",
    "embalagens",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 1,
     "rotulo": "1 escova",
     "desc": "Embalagem com 1 escova",
     "preco": 8.9
    },
    {
     "qtd": 2,
     "rotulo": "2 escovas",
     "desc": "Embalagem com 2 escovas",
     "preco": 15.9
    }
   ],
   "imagem": "produto-escova-dente.svg",
   "alt": "Escova de dente na diagonal, com cabo largo laranja e azul e cerdas brancas e azul-claras."
  },
  {
   "id": "protetor-solar",
   "nome": "Protetor Solar FPS 50",
   "dose": "",
   "departamento": "beleza",
   "categoria": "protecao-solar",
   "receita": false,
   "tipo": "produto",
   "busca": "protetor solar filtro solar bloqueador fps 50 sol pele",
   "resumo": "Protege a pele do sol, no corpo e no rosto.",
   "unidade": [
    "frasco",
    "frascos",
    "m"
   ],
   "apresentacoes": [
    {
     "qtd": 120,
     "rotulo": "120 ml",
     "desc": "Frasco de 120 ml",
     "preco": 39.9
    },
    {
     "qtd": 200,
     "rotulo": "200 ml",
     "desc": "Frasco de 200 ml",
     "preco": 59.9
    }
   ],
   "imagem": "produto-protetor-solar.svg",
   "alt": "Frasco de protetor solar laranja e amarelo, em pé sobre a tampa, com um sol desenhado e o texto FPS 50."
  },
  {
   "id": "hidratante",
   "nome": "Creme Hidratante Corporal",
   "dose": "",
   "departamento": "beleza",
   "categoria": "hidratacao",
   "receita": false,
   "tipo": "produto",
   "busca": "creme hidratante corporal pele seca pote hidratacao",
   "resumo": "Hidrata a pele seca do corpo.",
   "unidade": [
    "pote",
    "potes",
    "m"
   ],
   "apresentacoes": [
    {
     "qtd": 200,
     "rotulo": "200 g",
     "desc": "Pote de 200 g",
     "preco": 24.9
    }
   ],
   "imagem": "produto-hidratante.svg",
   "alt": "Pote redondo e baixo de creme hidratante, cor lavanda, aberto, com a tampa encostada ao lado e o creme branco formando uma ondinha."
  },
  {
   "id": "protetor-labial",
   "nome": "Protetor Labial FPS 15",
   "dose": "",
   "departamento": "beleza",
   "categoria": "protecao-solar",
   "receita": false,
   "tipo": "produto",
   "busca": "protetor labial manteiga de cacau batom hidratante labios ressecados fps",
   "resumo": "Hidrata e protege os lábios do sol e do vento.",
   "unidade": [
    "unidade",
    "unidades",
    "f"
   ],
   "apresentacoes": [
    {
     "qtd": 1,
     "rotulo": "4,5 g",
     "desc": "Bastão de 4,5 g",
     "preco": 11.9
    }
   ],
   "imagem": "produto-protetor-labial.svg",
   "alt": "Bastão de protetor labial cor coral, destampado e com a ponta rosada à mostra, com a tampa deitada ao lado."
  }
 ]
};
