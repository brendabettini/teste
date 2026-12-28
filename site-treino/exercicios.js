// Catálogo: "Aparelho|Como fazer" (vazio = descrição já está no app.js)
const CAT={
 "Quadríceps": {
  "Agachamento goblet": "",
  "Leg press": "",
  "Cadeira extensora": "",
  "Agachamento Smith ou goblet": "",
  "Passada estática (por perna)": "",
  "Step-up (por perna)": "",
  "Agachamento livre": "Barra e suporte|Barra no alto das costas. Desça o quadril com a coluna neutra e suba empurrando o chão.",
  "Hack machine": "Máquina hack|Costas apoiadas, pés à frente. Desça controlando e empurre sem travar os joelhos.",
  "Agachamento búlgaro": "Banco e halteres|Pé de trás no banco. Desça na vertical e suba com a perna da frente.",
  "Agachamento sumô": "Halter|Pés afastados, pontas para fora. Desça com os joelhos na direção dos pés.",
  "Passada andando": "Halteres|Dê um passo largo, desça o joelho de trás e avance."
 },
 "Posteriores e glúteos": {
  "Mesa flexora": "",
  "Flexora": "",
  "Terra romeno com halteres": "",
  "Elevação pélvica": "",
  "Coice na polia (por perna)": "",
  "Cadeira abdutora": "",
  "Terra romeno com barra": "Barra|Quadril para trás, barra rente às pernas, coluna neutra. Suba contraindo os glúteos.",
  "Stiff": "Barra ou halteres|Pernas quase estendidas, leve o quadril para trás sem curvar a coluna.",
  "Cadeira flexora": "Cadeira flexora|Apoio acima das coxas. Dobre os joelhos e volte devagar.",
  "Ponte de glúteos": "Colchonete|Deitado, joelhos dobrados. Suba o quadril, contraia e desça.",
  "Abdução na polia": "Polia baixa com tornozeleira|Em pé, abra a perna para o lado sem inclinar o tronco.",
  "Cadeira adutora": "Cadeira adutora|Apoios por dentro dos joelhos. Feche as pernas e volte controlando."
 },
 "Panturrilhas": {
  "Panturrilha em pé": "",
  "Panturrilha sentado": "",
  "Panturrilha no leg press": ""
 },
 "Peito": {
  "Supino máquina ou halteres": "",
  "Supino inclinado halteres": "",
  "Crucifixo máquina": "",
  "Supino reto com barra": "Banco reto e barra|Desça a barra ao meio do peito e empurre. Peça ajuda de alguém.",
  "Supino inclinado com barra": "Banco inclinado e barra|Desça a barra ao alto do peito e empurre.",
  "Crucifixo com halteres": "Banco e halteres|Cotovelos levemente dobrados, abra até a linha do peito e feche.",
  "Crossover": "Polias|Um passo à frente, junte as mãos diante do corpo e volte devagar.",
  "Flexão de braços": "Colchonete|Corpo alinhado, desça o peito e empurre. Apoie os joelhos se precisar."
 },
 "Costas": {
  "Puxada frontal": "",
  "Puxada pegada neutra": "",
  "Remada baixa": "",
  "Remada apoiada": "",
  "Remada curvada com barra": "Barra|Tronco inclinado, coluna neutra. Puxe a barra ao abdômen.",
  "Remada unilateral": "Halter e banco|Apoie mão e joelho no banco. Puxe o halter em direção ao quadril.",
  "Pulldown com braços estendidos": "Polia alta|Braços quase estendidos, leve a barra até as coxas.",
  "Barra fixa assistida": "Graviton|Puxe até o queixo passar da barra e desça por completo."
 },
 "Ombros": {
  "Desenvolvimento sentado": "",
  "Elevação lateral": "",
  "Face pull": "",
  "Desenvolvimento na máquina": "Máquina de desenvolvimento|Costas apoiadas, empurre para cima sem arquear a lombar.",
  "Elevação frontal": "Halteres|Suba os braços à frente até a altura dos ombros.",
  "Crucifixo inverso": "Máquina peck deck invertida|Peito no apoio, abra os braços para trás.",
  "Encolhimento": "Halteres|Suba os ombros em direção às orelhas e desça devagar."
 },
 "Braços": {
  "Rosca direta": "",
  "Rosca martelo": "",
  "Tríceps na polia": "",
  "Tríceps corda": "",
  "Rosca alternada": "Halteres|Dobre um braço de cada vez, cotovelo junto ao corpo.",
  "Rosca Scott": "Banco Scott|Braços apoiados, suba a barra e desça sem soltar o peso.",
  "Tríceps francês": "Halter|Halter atrás da cabeça, cotovelos apontados para cima. Estenda os braços.",
  "Tríceps testa": "Barra W e banco|Deitado, dobre os cotovelos levando a barra à testa e estenda.",
  "Tríceps no banco": "Banco|Mãos na borda, desça o quadril dobrando os cotovelos e suba."
 },
 "Abdômen": {
  "Prancha (segundos)": "",
  "Dead bug (por lado)": "",
  "Abdominal supra": "Colchonete|Joelhos dobrados, eleve os ombros sem puxar o pescoço.",
  "Abdominal infra": "Colchonete|Eleve o quadril e as pernas sem balançar.",
  "Abdominal na máquina": "Máquina abdominal|Flexione o tronco contraindo o abdômen e volte devagar.",
  "Prancha lateral (segundos)": "Colchonete|Apoie um antebraço e mantenha o quadril elevado."
 }
};
const TODOS=Object.assign({},...Object.values(CAT));
