🏅 Notas dos Atletas

Aplicação desenvolvida em **JavaScript** para calcular a média válida das notas atribuídas a atletas em uma competição de **ginástica artística**.

---

## 📋 Descrição do Projeto

Em uma competição de ginástica, cada atleta recebe **cinco notas** de diferentes jurados, variando de **1 a 10**.  
A **média final** é calculada considerando **apenas as três notas do meio**, ou seja, desconsiderando **a maior e a menor**.

O programa deve:
1. Receber o **nome** e as **notas** de cada atleta;
2. Calcular a **média válida**;
3. Exibir o nome do atleta, as notas e a média no console.

---

## 🧠 Lógica do Programa

1. As notas de cada atleta são armazenadas em um array de objetos;
2. As notas são **ordenadas em ordem crescente** usando `.sort()`;
3. As notas **mais alta e mais baixa** são **descartadas** com `.slice(1, 4)`;
4. A média é calculada pela soma das notas restantes dividida pelo número delas;
5. Os resultados são exibidos com `console.log()`.

---

## 💻 Exemplo de Entrada

```javascript
let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];
🧾 Saída Esperada
yaml
Copiar código
Atleta: Cesar Abascal
Notas Obtidas: 10,9.34,8.42,10,7.88
Média Válida: 9.253333333333332

Atleta: Fernando Puntel
Notas Obtidas: 8,10,10,7,9.33
Média Válida: 9.11

Atleta: Daiane Jelinsky
Notas Obtidas: 7,10,9.5,9.5,8
Média Válida: 9

Atleta: Bruno Castro
Notas Obtidas: 10,10,10,9,9.5
Média Válida: 9.833333333333334
🚀 Como Executar o Projeto
1. Pré-requisitos
Certifique-se de ter o Node.js instalado.
Para verificar, execute no terminal:

bash
Copiar código
node -v
Se não estiver instalado, baixe em:
👉 https://nodejs.org

2. Clonar o repositório
bash
Copiar código
git clone https://github.com/MacSano/notas-atletas.git
3. Acessar a pasta do projeto
bash
Copiar código
cd notas-atletas
4. Executar o programa
bash
Copiar código
node notas-atletas.js
🧑‍💻 Tecnologias Utilizadas
JavaScript (Node.js)

VS Code para desenvolvimento

Git/GitHub para versionamento e publicação

✨ Autor
Projeto desenvolvido por Hudson da Silva Fontenele 👩‍💻
📬 LinkedIn https://www.linkedin.com/public-profile/settings?trk=d_flagship3_profile_self_view_public_profile
📚 Projeto criado como parte de um desafio de programação para o curso DevStart.